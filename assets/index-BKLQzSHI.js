var Du=Object.defineProperty;var Gl=r=>{throw TypeError(r)};var Uu=(r,e,a)=>e in r?Du(r,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):r[e]=a;var Fe=(r,e,a)=>Uu(r,typeof e!="symbol"?e+"":e,a),Ho=(r,e,a)=>e.has(r)||Gl("Cannot "+a);var C=(r,e,a)=>(Ho(r,e,"read from private field"),a?a.call(r):e.get(r)),je=(r,e,a)=>e.has(r)?Gl("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(r):e.set(r,a),tr=(r,e,a,o)=>(Ho(r,e,"write to private field"),o?o.call(r,a):e.set(r,a),a),dn=(r,e,a)=>(Ho(r,e,"access private method"),a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const m of c.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&o(m)}).observe(document,{childList:!0,subtree:!0});function a(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function o(l){if(l.ep)return;l.ep=!0;const c=a(l);fetch(l.href,c)}})();const ki=!1;var Do=Array.isArray,qu=Array.prototype.indexOf,fs=Array.prototype.includes,Uo=Array.from,wi=Object.defineProperty,qa=Object.getOwnPropertyDescriptor,Bu=Object.getOwnPropertyDescriptors,ju=Object.prototype,Gu=Array.prototype,xi=Object.getPrototypeOf,Vl=Object.isExtensible;const Vu=()=>{};function Yu(r){for(var e=0;e<r.length;e++)r[e]()}function Ku(){var r,e,a=new Promise((o,l)=>{r=o,e=l});return{promise:a,resolve:r,reject:e}}function sl(r,e){if(Array.isArray(r))return r;if(!(Symbol.iterator in Object(r))){const o=Math.min(e,r.length);return Array.from({length:o},(l,c)=>r[c])}const a=[];for(const o of r)if(a.push(o),a.length===e)break;return a}const Rn=2,$a=4,Ml=8,Hu=1<<24,Xr=16,xr=32,ma=64,Si=128,Rl=256,Kt=512,zt=1024,Ut=2048,ir=4096,or=8192,Xt=16384,Oa=32768,Es=1<<25,za=65536,To=1<<17,$u=1<<18,ao=1<<19,zu=1<<20,sr=1<<25,us=1<<21,Ra=1<<22,Sr=1<<23,Wu=1<<27,Pr=1<<26,ts=Symbol("$state"),Ei=Symbol("component"),bo=Symbol("attributes"),ol=Symbol("class"),ll=Symbol("style"),gs=Symbol("text"),yo=Symbol("form reset"),im=Symbol("hmr anchor"),Xu=1,Ju=2,Ti=4,Qu=8,Zu=16,Mi=1,Ri={},rr=Symbol("uninitialized"),ed="http://www.w3.org/1999/xhtml";function nd(){console.warn("https://svelte.dev/e/derived_inert")}function td(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function rd(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Ai(r){return r===this.v}function ad(r,e){return r!=r?e==e:r!==e||r!==null&&typeof r=="object"||typeof r=="function"}function Li(r){return!ad(r,this.v)}function Ii(r){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function sd(r,e,a){throw new Error("https://svelte.dev/e/each_key_duplicate")}function od(r){throw new Error("https://svelte.dev/e/effect_in_teardown")}function ld(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function id(r){throw new Error("https://svelte.dev/e/effect_orphan")}function ud(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Oi(){throw new Error("https://svelte.dev/e/invalid_bundler_config")}function dd(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function cd(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function _d(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function fd(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let Ni=!1,pd=!1,Al=!1,Ba=[];function Ci(){var r=Ba;Ba=[],Yu(r)}function Ll(r){if(Ba.length===0&&!xs){var e=Ba;queueMicrotask(()=>{e===Ba&&Ci()})}Ba.push(r)}function md(){for(;Ba.length>0;)Ci()}const hd=-7169;function Fr(r,e){r.f=r.f&hd|e}function so(r){(r.f&Kt)!==0||r.edges===null?Fr(r,zt):Fr(r,ir)}let Jt=null;function Mo(r){Jt=r}function Dr(r,e=!1,a){Jt={p:Jt,i:!1,c:null,e:null,s:r,x:null,r:Jn,l:null}}function Ur(r){var e=Jt,a=e.e;if(a!==null){e.e=null;for(var o of a)tu(o)}return e.i=!0,Jt=e.p,Il(r)}function Il(r={}){return wi(r,Ei,{value:!0}),r}function Fi(){return!0}let Pi=null;function vd(r,e,a,o){var l=e.map(Ol);{o(l);return}}function gd(r){for(;r.merged!==null;)r=r.merged;return r}function Ol(r){var e=Rn|Ut;return Jn!==null&&(Jn.f|=ao),{ctx:Jt,deps:null,dv:null,edges:null,effects:null,equals:Ai,f:e,fn:r,reactions:null,rv:0,v:rr,wv:0,parent:Jn,ac:null}}const Yl=Symbol("obsolete");function J(r){const e=Ol(r);return cu(e),e}function bd(r){const e=Ol(r);return e.equals=Li,e}function yd(r){var e=r.effects;if(e!==null){r.effects=null;for(var a=0;a<e.length;a+=1)Jr(e[a])}}function qo(r){var e=Jn,a=r.parent;if(!va&&a!==null&&r.v!==rr&&(a.f&(Xt|or))!==0)return nd(),so(r),r.v;Ca(a);try{return yd(r),mu(r)}finally{Ca(e)}}function Ts(r){var e=r;if(Ul(e)){var a=yt==null?void 0:yt.records,o=a==null?void 0:a.get(e);o!==void 0&&Oo(o.deps,o.dv)?(a.delete(e),gu(e,o)):qo(e)}}function Ro(r){var h;var e=kr,a=e.get(r);if(a!==void 0||Wt!==null&&(r.f&Kt)===0&&(a=ic(r),a!==void 0))return a;var o=Ls,l=yt,c=hn.get(r),m=c??r,f=c===void 0?(r.f&Pr)!==0:c.assigned,v=l.get_record(r);return f&&!Dl((v??r).deps,m.wv)?a=m:v!==void 0&&Oo(v.deps,v.dv)?a=v:c===void 0&&!f&&r.dv!==null&&Oo(r.deps,r.dv)?a=r:(qo(r),a=((h=l.records)==null?void 0:h.get(r))??r),(r.f&Kt)!==0?e.set(r,a):Wt!==null&&uc(r,a,o),a}function kd(r){var e;if(r.effects!==null)for(const a of r.effects)(a.teardown||(a.f&Wu)!==0)&&((e=a.teardown)==null||e.call(a),a.fn!==null&&(a.teardown=Vu),ql(a),Cl(a))}function Di(r){if(r.effects!==null)for(const e of r.effects)e.teardown&&e.fn!==null&&Is(e)}let Aa=null,es=null,jn=null,po=null,Cn=null;function il(r){Cn=r}function Ao(r){var e=Cn={reverted_values:new Map(Cn==null?void 0:Cn.reverted_values),derived_cache:new Map,parent:Cn};for(const[a,o]of r??[])e.reverted_values.set(a,o);return e}function Ui(r){for(var e=Cn;e!==null;e=e.parent)e.reverted_values.delete(r),e.derived_cache.clear()}let hn=null,kr=null,yt=null,ul=null;var $o=new Set;let xs=!1,Ss=null,ko=null;var Kl=0,Da=null,zo=0;let wd=1,Wo=null;var Os,Ns,Nr,na,rs,Hr,$r,Sa,Ea,Sl,Co,Ge,dl,wo,qi,cl,Bi,xd,ji,Gi,Vi,_l,bs,Ua,Sd,fl,pl,ml,Ed,ys;const Fo=class Fo{constructor(){je(this,Ge);Fe(this,"id",wd++);Fe(this,"started",!1);Fe(this,"linked",!0);Fe(this,"prev",null);Fe(this,"next",null);Fe(this,"async_deriveds",new Map);Fe(this,"current",new Map);Fe(this,"previous",new Map);Fe(this,"records",null);Fe(this,"folded",[]);je(this,Os,new Map);je(this,Ns,new Map);je(this,Nr,new Map);je(this,na,[]);je(this,rs,null);je(this,Hr,new Map);je(this,$r,[]);je(this,Sa,new Set);je(this,Ea,new Set);Fe(this,"is_fork",!1);Fe(this,"merged",null);Fe(this,"merge_requests",new Set);je(this,Sl,!1);je(this,Co,!1);es===null?Aa=es=this:(es.next=this,this.prev=es),es=this}is_skipped(e){for(var a=e;a!==null;a=a.parent)if(dn(this,Ge,wo).call(this,a))return!0;return!1}is_blocked_by(e,a=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){C(this,Sa).add(e),C(this,Ea).delete(e)}unskip_effect(e){(C(this,Sa).delete(e)||!C(this,Ea).has(e)&&((e.f&sr)!==0||this.folded.some(a=>C(a,Sa).has(e))))&&this.revalidate_branch(e),C(this,Ea).add(e)}unskip_new_effect(e){C(this,Ea).add(e)}revalidate_branch(e){for(var a=e.first;a!==null;a=a.next){var o=a.f;(o&(Xt|or))===0&&!dn(this,Ge,wo).call(this,a)&&((o&(xr|ma|To))===0&&a.fn!==null&&this.schedule(a,ir),this.revalidate_branch(a))}}capture(e,a,o,l=!1,c=null){var m=this.previous.get(e),f=Ld(this,e);m===void 0&&(m=f==null?void 0:f.previous.get(e),m===void 0&&(e.v!==rr||(e.f&(Rn|Ra))===0)&&(m={v:e.v,wv:e.wv,e:(e.f&Sr)!==0,assigned:(e.f&Pr)!==0}),m!==void 0&&this.previous.set(e,m)),va?Ui(e):m!==void 0&&(Cn==null||Cn.reverted_values.set(e,m),Cn==null||Cn.derived_cache.clear());var v={v:a,wv:o?e.wv:Pl(),e:l,assigned:(e.f&Rn)!==0,async:(e.f&Ra)!==0};this.current.set(e,v),mo&&(wa??(wa=new Set)).add(e),hn==null||hn.set(e,v),o&&Fl(),kr==null||kr.delete(e),!this.is_fork&&f!==null&&f.previous.set(e,v),!this.is_fork&&!o&&f===null&&Id(e,v),o||(Da=null,zo=0,this.mark(e,Ut,c),Da=null)}deactivate(){jn=po=hn=kr=yt=null}flush(){var a;var e=Ao(this.previous);try{if(dn(this,Ge,cl).call(this),$o.size>0)for(const o of $o)$o.delete(o),o.linked&&!C(o,Co)&&dn(a=o,Ge,cl).call(a)}finally{Kl=0,ul=null,Ss=null,ko=null,Cn=e.parent,this.deactivate()}}discard(){var e;dn(this,Ge,fl).call(this,C(this,Ns));for(const a of this.async_deriveds.values())a.reject(Yl);dn(this,Ge,ys).call(this),(e=C(this,rs))==null||e.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){C(this,Os).set(e,Cr!=null&&Cr.size?Cr:null)}ondiscard(e){C(this,Ns).set(e,Cr!=null&&Cr.size?Cr:null)}settled(){return(C(this,rs)??tr(this,rs,Ku())).promise}static ensure(){if(jn===null){const e=jn=new Fo;po===null&&!xs&&Ll(()=>{e.started||e.flush()})}return jn}activate(){jn=this,yt=this,Wo!==this.id&&(Wo=null);{hn=kr=null;return}}get_record(e){var l,c;for(var a=(l=this.records)==null?void 0:l.get(e),o=this.folded.length;a===void 0&&o--;)a=(c=this.folded[o].records)==null?void 0:c.get(e);return a}mark(e,a,o=null){var l=e.reactions;if(l!==null){var c=l.length;if(zo+=c,zo>1e5&&Da===null&&(Da=new Set),Da!==null){if(Da.has(e))return;Da.add(e)}for(var m=0;m<c;m++){var f=l[m],v=f.f,h=(v&Ut)===0;if((v&Rn)!==0){h&&Fr(f,a);var g=f;kr==null||kr.delete(g),this.mark(g,ir,o)}else if(h){var M=f;(v&Xr)!==0&&yr!==null&&(Fr(M,a),yr.add(M)),o!==null?(Fr(M,a),o.push(M)):this.schedule(M,a)}}}}schedule(e,a){if(ul=e,yt!==null&&yt!==this&&e!==Mn){dn(this,Ge,bs).call(this,e,(e.f&us)!==0?a:ir);return}if(po!==this&&Mn===null){if(this.prev!==null||this.next!==null||this.is_fork){dn(this,Ge,bs).call(this,e,ir);return}a=ir}dn(this,Ge,pl).call(this,e,a)}};Os=new WeakMap,Ns=new WeakMap,Nr=new WeakMap,na=new WeakMap,rs=new WeakMap,Hr=new WeakMap,$r=new WeakMap,Sa=new WeakMap,Ea=new WeakMap,Sl=new WeakMap,Co=new WeakMap,Ge=new WeakSet,dl=function(){return!1},wo=function(e){return C(this,Sa).has(e)||(e.f&sr)!==0&&!C(this,Ea).has(e)},qi=function(){var e=[];for(const c of C(this,$r))if(!((c.f&Xt)!==0||(c.f&(Ut|ir))===0)){for(var a=c,o=!1;a.parent!==null;){a=a.parent;var l=a.f;if((l&(ma|xr))!==0){if((l&zt)===0){o=!0;break}a.f^=zt}}o||e.push(a)}return tr(this,$r,[]),e},cl=function(){var a;for(var e=this;e!==null;)e=dn(a=e,Ge,Bi).call(a)},Bi=function(){var F,be,Y,Ee;if(jn=po=this,C(this,na).length>0){for(const pe of C(this,na)){var e=C(this,Nr).get(pe)??0;e<=1?C(this,Nr).delete(pe):C(this,Nr).set(pe,e-1)}C(this,na).length=0}if(Cn==null||Cn.derived_cache.clear(),this.started=!0,Wo=this.id,C(this,Hr).size>0){for(const[pe,ee]of C(this,Hr))dn(this,Ge,pl).call(this,pe,ee);C(this,Hr).clear()}this.activate();for(var a=Ss=[],o=[],l=ko=[];C(this,$r).length>0;){Kl++>1e3&&(dn(this,Ge,ys).call(this),Rd());for(const pe of dn(this,Ge,qi).call(this))try{dn(this,Ge,ji).call(this,pe,a,o)}catch(ee){throw hl(pe,!0),dn(this,Ge,dl).call(this)||this.discard(),ee}if(C(this,$r).length>0){for(const pe of o)C(this,$r).push(pe);for(const pe of a)C(this,$r).push(pe);o.length=0,a.length=0}}if(jn=null,l.length>0){var c=Fo.ensure();for(const pe of l)(pe.f&zt)===0&&c.schedule(pe,ir)}if(Ss=null,ko=null,this.merge_requests.size>0){const pe=Array.from(this.merge_requests,gd).filter(ee=>ee!==this&&ee.linked&&!ee.is_fork).sort((ee,ie)=>ee.id-ie.id);if(this.merge_requests.clear(),pe.length>0){dn(this,Ge,Ua).call(this,o),dn(this,Ge,Ua).call(this,a);for(var m=this,f=pe.length;f--;){var v=pe[f];v!==m&&(dn(F=v,Ge,_l).call(F,m),m=v)}return m}}if(dn(this,Ge,dl).call(this)){dn(this,Ge,Ua).call(this,o),dn(this,Ge,Ua).call(this,a);for(const pe of C(this,Sa))hl(pe);return l.length>0?jn:null}const h=dn(this,Ge,Gi).call(this);if(h)return dn(this,Ge,Ua).call(this,o),dn(this,Ge,Ua).call(this,a),dn(be=h,Ge,_l).call(be,this),h;dn(this,Ge,ml).call(this,!0),dn(this,Ge,fl).call(this,C(this,Os));var g=mo,M=wa;try{mo=!0;var z=Hl(o);Hl(a,z)}finally{mo=g,wa=M}(Y=C(this,rs))==null||Y.resolve();var W=jn;if(C(this,Nr).size===0&&(C(this,$r).length===0||W!==null)&&dn(this,Ge,ys).call(this),W!==null&&Cn!==null)for(const[pe,ee]of Cn.reverted_values)((Ee=W.previous.get(pe))==null?void 0:Ee.wv)!==ee.wv&&Cn.reverted_values.delete(pe);return W},xd=function(e){},ji=function(e,a,o){e.f^=zt;for(var l=e.first;l!==null;){var c=l.f,m=(c&(xr|ma))!==0,f=m&&(c&zt)!==0,v=f||(c&(or|To))!==0||dn(this,Ge,wo).call(this,l);if(!v&&l.fn!==null){m?l.f^=zt:(c&$a)!==0?a.push(l):Ul(l)&&Is(l);var h=l.first;if(h!==null){l=h;continue}}for(;l!==null;){var g=l.next;if(g!==null){l=g;break}l=l.parent}}},Gi=function(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&dn(this,Ge,Vi).call(this,e))return e;return null},Vi=function(e){for(const a of this.current.keys())if(e.current.has(a))return!0;return!1},_l=function(e){var o,l,c;for(const m of e.merge_requests)this.merge_requests.add(m);e.merge_requests.clear();for(const[m,f]of e.current){if(!this.previous.has(m)){const v=e.previous.get(m);v&&this.previous.set(m,v)}this.current.set(m,f)}for(const[m,f]of e.async_deriveds){const v=this.async_deriveds.get(m);v&&v!==f&&f.promise.then(v.resolve,v.reject),this.async_deriveds.set(m,f)}for(const[m,f]of e.records??[])(m.f&Xr)===0&&((o=this.records)==null||o.get(m),(this.records??(this.records=new Map)).set(m,f),(l=e.records)==null||l.delete(m));if(e.async_deriveds.clear(),C(e,Nr).size>0){for(const[m,f]of C(e,Nr))C(this,Nr).set(m,(C(this,Nr).get(m)??0)+f);C(e,Nr).clear()}if(C(e,na).length>0){for(const m of C(e,na))C(this,na).push(m);C(e,na).length=0}if(C(e,Hr).size>0){for(const[m,f]of C(e,Hr))dn(this,Ge,bs).call(this,m,f);C(e,Hr).clear()}const a=()=>e.discard();this.oncommit(a),this.ondiscard(a),e.merged=this,dn(c=e,Ge,ys).call(c)},bs=function(e,a){(a===Ut||C(this,Hr).get(e)!==Ut)&&C(this,Hr).set(e,a)},Ua=function(e){for(var a=0;a<e.length;a+=1){var o=e[a],l=o.f&(Ut|ir);l!==0&&(dn(this,Ge,bs).call(this,o,o.dv===null?ir:l),Fr(o,zt))}},Sd=function(){},fl=function(e){io(()=>{for(const[o,l]of e){if(l===null){o(this);continue}var a=Ao();for(const[c,m]of l)a.reverted_values.has(c)&&a.reverted_values.set(c,m);try{o(this)}finally{Cn=a.parent}}}),e.clear()},pl=function(e,a){(e.f&Ut)===0&&Fr(e,a),C(this,$r).push(e)},ml=function(e=!1){var l,c;var a=this.records;if(a!==null){this.records=null;for(const[m,f]of a)if((m.f&(Rn|Xt))===0){var o=(m.f&Ra)!==0&&ei(f)&&!ei(m);if(e&&!o&&(gu(m,f),(m.f&Ra)!==0))for(let v=Aa;v!==null;v=v.next)v!==this&&!((l=v.records)!=null&&l.has(m))&&((c=v.async_deriveds.get(m))==null||c.reject(Yl));pc(m)}}},Ed=function(){},ys=function(){if(this.linked){var e=this.prev,a=this.next;e===null?Aa=a:e.next=a,a===null?es=e:a.prev=e,this.linked=!1,dn(this,Ge,ml).call(this)}};let Na=Fo,Td=null;function Md(r){var e=xs,a=yt!==jn?yt:null;xs=!0;try{for(var o;;){if(md(),jn===null)return o;jn.flush()}}finally{xs=e,yt=a}}function Rd(){try{ud()}catch(r){Go(r,ul)}}var mo=!1,wa=null;let yr=null,Cr=null;function Ad(r){if((r.f&($a|Oa))!==$a)return!1;for(var e=r.b;e!==null;e=e.parent)if(e.is_pending)return e.defer_effect(r),!0;return!1}function Hl(r,e=null){var a=r.length;if(a===0)return e;for(var o=0;o<a;){var l=r[o++];if((l.f&(Xt|or))===0&&!(jn!=null&&jn.is_skipped(l))&&!Ad(l)&&Ul(l)){yr=new Set;var c=As;if(Is(l),l.edges===null&&l.first===null&&l.nodes===null&&l.teardown===null&&l.ac===null&&su(l),(yr==null?void 0:yr.size)>0){var m=Cn;e!==null&&Ao(e);var f=Cr;Cr=new Map(e);try{for(const h of yr){if((h.f&(Xt|or))!==0||jn!=null&&jn.is_skipped(h))continue;const g=[h];let M=h.parent;for(;M!==null;)yr.has(M)&&(yr.delete(M),g.push(M)),M=M.parent;for(let z=g.length-1;z>=0;z--){const W=g[z];(W.f&(Xt|or))!==0||jn!=null&&jn.is_skipped(W)||Is(W)}}}finally{Cr=f,yr==null||yr.clear(),Cn=m}}if(As!==c&&jn!==null&&wa!==null)for(const h of wa){var v=jn.current.get(h);v!==void 0&&v.wv>c&&(e??(e=new Map)).set(h,v)}}wa==null||wa.clear()}return yr=null,e}function Ld(r,e){for(var a=r.next;a!==null&&(a.is_fork||!a.current.has(e));)a=a.next;return a}function Id(r,e){Fl(),r.v=e.v,r.wv=e.wv,r.f=e.e?r.f|Sr:r.f&~Sr,(r.f&Rn)!==0&&(r.f|=Pr,so(r))}function hl(r,e=!1){if(!(!e&&(r.f&xr)!==0&&(r.f&zt)!==0)){Fr(r,zt);for(var a=r.first;a!==null;)hl(a,e),a=a.next}}function Lo(r,e){var a={f:0,v:r,reactions:null,equals:Ai,rv:0,wv:0};return a}function Me(r,e){const a=Lo(r);return cu(a),a}function Od(r,e=!1,a=!0){const o=Lo(r);return e||(o.equals=Li),o}function xo(r){Mn!==null&&(!Wr||(Mn.f&To)!==0)&&Fi()&&(Mn.f&(Rn|Xr|Ra|To))!==0&&(la===null||!la.has(r))&&_d()}function P(r,e,a=!1){return xo(r),ya(r,e,a)}function ya(r,e,a=!1){let o=a?xa(e):e;return vl(r,o,ko)}function vl(r,e,a=null){var o=r.equals(e)&&(r.f&Sr)===0,l=hn==null?void 0:hn.get(r);if(!o||l!==void 0&&(l.e||!r.equals.call(l,e))){var c=Na.ensure();(r.f&(Rn|Ut|Pr))===(Rn|Ut)&&qo(r),c.capture(r,e,o,!1,a),Jn!==null&&(Jn.f&zt)!==0&&(Jn.f&(xr|ma))===0&&(Or===null?oc([r]):Or.push(r))}else va&&Ui(r);return e}function $l(r){ya(r,r.v+1)}function Xo(r){return((hn==null?void 0:hn.get(r))??r).v}function zl(r){var e=va&&r.wv<=Vo?Cn==null?void 0:Cn.reverted_values.get(r):void 0;return(e??(hn==null?void 0:hn.get(r))??r).v}function xa(r){if(typeof r!="object"||r===null||ts in r||Ei in r)return r;const e=xi(r);if(e!==ju&&e!==Gu)return r;var a=new Map,o=Do(r),l=Me(0),c=Ka,m=v=>{if(Ka===c)return v();var h=Mn,g=Ka;ua(null),Zl(c);var M=v();return ua(h),Zl(g),M};o&&a.set("length",Me(r.length));var f=(v,h)=>m(()=>{var g=h!=null&&h.writable?h.value:rr,M=Me(g);try{M.v=xa(g)}catch{}return M});return new Proxy(r,{defineProperty(v,h,g){(!("value"in g)||g.configurable===!1||g.enumerable===!1||g.writable===!1)&&dd(),xo(l);var M=a.get(h);return M===void 0?m(()=>{var z=Me(g.value);return a.set(h,z),z}):ya(M,g.value,!0),!0},deleteProperty(v,h){xo(l);var g=a.get(h);return g===void 0&&h in v&&(g=f(h,qa(v,h)),a.set(h,g)),g!==void 0&&(ya(g,rr),$l(l)),!0},get(v,h,g){var F;if(h===ts)return r;var M=a.get(h),z=h in v;if(M===void 0&&(!z||(F=qa(v,h))!=null&&F.writable)&&(M=m(()=>{var be=xa(z?v[h]:rr),Y=Me(be);return Y}),a.set(h,M)),M!==void 0){var W=t(M);return W===rr?void 0:W}return Reflect.get(v,h,g)},getOwnPropertyDescriptor(v,h){var W;(W=this.has)==null||W.call(this,v,h);var g=Reflect.getOwnPropertyDescriptor(v,h),M=a.get(h);if(M!==void 0){var z=t(M);if(z===rr)return;if(g&&"value"in g)g.value=z;else return{enumerable:!0,configurable:!0,value:z,writable:!0}}return g},has(v,h){var W;if(h===ts)return!0;var g=a.get(h),M=g===void 0&&Reflect.has(v,h);if(g!==void 0||(Jn!==null||Mn!==null)&&(!M||(W=qa(v,h))!=null&&W.writable)){g===void 0&&(g=m(()=>{var F=M?xa(v[h]):rr,be=Me(F);return be}),a.set(h,g));var z=t(g);return z!==rr}return M},set(v,h,g,M){xo(l);var z=a.get(h),W=h in v;if(o&&h==="length")for(var F=g;F<Xo(z);F+=1){var be=a.get(F+"");be===void 0&&F in v&&(be=f(F+"",qa(v,F)),a.set(F+"",be)),be!==void 0&&ya(be,rr)}var Y=qa(v,h);if(z===void 0)(!W||Y!=null&&Y.writable)&&(z=f(h,Y),ya(z,xa(g)),a.set(h,z));else{W=Xo(z)!==rr;var Ee=m(()=>xa(g));ya(z,Ee)}if(Y!=null&&Y.set&&Y.set.call(M,g),!W){if(o&&typeof h=="string"){var pe=a.get("length"),ee=Number(h);Number.isInteger(ee)&&ee>=Xo(pe)&&ya(pe,ee+1)}$l(l)}return!0},ownKeys(v){t(l);var h=Reflect.ownKeys(v).filter(z=>{var W=a.get(z);return W===void 0||zl(W)!==rr});for(var[g,M]of a)zl(M)!==rr&&!(g in v)&&h.push(g);return h},setPrototypeOf(){cd()}})}function Wl(r){try{if(r!==null&&typeof r=="object"&&ts in r)return r[ts]}catch{}return r}function Yi(r,e){return Object.is(Wl(r),Wl(e))}var Xl,Ki=Oi,Hi=Oi;function Nd(){if(Xl===void 0){Xl=window;var r=Element.prototype,e=Node.prototype,a=Text.prototype;Ki=qa(e,"firstChild").get,Hi=qa(e,"nextSibling").get,Vl(r)&&(r[ol]=void 0,r[bo]=null,r[ll]=void 0,r.__e=void 0),Vl(a)&&(a[gs]=void 0)}}function Cd(r){return document.createTextNode(r)}function ds(){return document.createTextNode("")}function oa(r){return Ki.call(r)}function oo(r){return Hi.call(r)}function k(r,e){return oa(r)}function qn(r,e=!1){{var a=oa(r);return Ud(a)&&Qi(a)===""?oo(a):a}}function H(r,e=!1){return oa(r)}function p(r,e=1,a=!1){let o=r;for(;e--;)o=oo(o);return o}function Fd(r){r.textContent=""}function $i(){if(Cr===null)return!1;var r=Jn.f;return(r&Oa)!==0}function Pd(r,e,a){return a?document.createElement(r,{is:a}):document.createElement(r)}function Ms(){return document.createDocumentFragment()}function Dd(r=""){return document.createComment(r)}function zi(r,e,a=""){if(e.startsWith("xlink:")){r.setAttributeNS("http://www.w3.org/1999/xlink",e,a);return}return r.setAttribute(e,a)}function Ud(r){return r instanceof Comment}function Wi(r){return r.nodeName}function Nl(r){return r.lastChild}function Xi(r){return r.parentNode}function ha(r,e){return r.appendChild(e)}function Bo(r,e){r.before(e)}function Ji(r){r.remove()}function qd(r,e){return r.removeChild(e)}function Bd(r,e){r.nodeValue=e}function Qi(r){return r.nodeValue}function jd(r,e){r.value=e??""}function Gd(r,e){return r.getAttribute(e)}function jo(r,e){r.removeAttribute(e)}function Vd(r,e){return r.hasAttribute(e)}function Yd(r,e){r.innerHTML=e}function Zi(r,e){return document.importNode(r,e)}function eu(r,e,a,o){r.addEventListener(e,a,o)}function Kd(r,e,a,o){r.removeEventListener(e,a,o)}function Hd(r,e,a,o){r.style.setProperty(e,a,o)}function $d(r,e){r.style.removeProperty(e)}function zd(r,e){r.style.cssText=e}function Wd(r,e,a){r.classList.toggle(e,a)}function Xd(r){var e=Jn;if(e===null)return r;if((e.f&Oa)===0&&(e.f&$a)===0)throw r;Go(r,e)}function Go(r,e){if(r===Ri)throw r;if(!(e!==null&&(e.f&Xt)!==0)){for(;e!==null;){if((e.f&Si)!==0&&(e.f&(Xt|Es))===0){if((e.f&Oa)===0)throw r;try{e.b.error(r);return}catch(a){r=a}}e=e.parent}throw r}}function Jd(r){Jn===null&&(Mn===null&&id(),ld()),va&&od()}function Qd(r,e){var a=e.last;a===null?e.last=e.first=r:(a.next=r,r.prev=a,e.last=r)}function Fa(r,e){var a=Jn;a!==null&&(a.f&or)!==0&&(r|=or);var o={ctx:Jt,deps:null,dv:null,edges:null,nodes:null,f:r|Ut|Kt,first:null,fn:e,last:null,next:null,parent:a,b:a&&a.b,prev:null,teardown:null,wv:0,ac:null,r:Pi},l=o;if((r&$a)!==0)Ss!==null?Ss.push(o):Na.ensure().schedule(o,Ut);else if(e!==null){try{Is(o)}catch(m){throw Jr(o),m}l.edges===null&&l.teardown===null&&l.nodes===null&&l.first===l.last&&(l.f&ao)===0&&(l=l.first,(r&Xr)!==0&&(r&za)!==0&&l!==null&&(l.f|=za))}if(l!==null&&(l.parent=a,a!==null&&Qd(l,a),Mn!==null&&(Mn.f&Rn)!==0&&(r&ma)===0)){var c=Mn;(c.effects??(c.effects=[])).push(l)}return o}function Zd(){return Mn!==null&&!Wr}function nu(r){const e=Fa(Ml,null);return Fr(e,zt),e.teardown=r,e}function Rs(r){Jd();var e=Jn.f,a=!Mn&&(e&xr)!==0&&Jt!==null&&!Jt.i;if(a){var o=Jt;(o.e??(o.e=[])).push(r)}else return tu(r)}function tu(r){return Fa($a|zu,r)}function ec(r){Na.ensure();const e=Fa(ma|ao,r);return(a={})=>new Promise(o=>{a.outro?cs(e,()=>{Jr(e),o(void 0)}):(Jr(e),o(void 0))})}function nc(r){return Fa($a,r)}function ru(r,e=0){return Fa(Ml|e,r)}function X(r,e=[],a=[],o=[]){vd(o,e,a,l=>{Fa(Ml,()=>{r(...l.map(t))})})}function lo(r,e=0){var a=Fa(Xr|e,r);return a}function La(r){return Fa(xr|ao,r)}function au(r){var e=r.teardown;if(e!==null){const a=va,o=Vo,l=Cn,c=Mn;Ql(!0),ua(null);try{e.call(null)}catch(m){Go(m,r.parent)}finally{Ql(a,o),il(l),ua(c)}}}function Cl(r,e=!1){var a=r.first;for(r.first=r.last=null;a!==null;){var o=a.next;(a.f&ma)!==0?a.parent=null:Jr(a,e),a=o}}function tc(r){for(var e=r.first;e!==null;){var a=e.next;(e.f&xr)===0&&Jr(e),e=a}}function Jr(r,e=!0){var a=!1;try{(e||(r.f&$u)!==0)&&r.nodes!==null&&r.nodes.end!==null&&(rc(r.nodes.start,r.nodes.end),a=!0),r.f|=Es,Cl(r,e&&!a),ql(r);var o=r.nodes&&r.nodes.t;if(o!==null)for(const c of o)c.stop();au(r)}finally{}r.f^=Es,r.f|=Xt;var l=r.parent;l!==null&&l.first!==null&&su(r),r.next=r.prev=r.teardown=r.ctx=r.deps=r.dv=r.edges=r.fn=r.nodes=r.ac=r.b=r.r=null}function rc(r,e){for(;r!==null;){var a=r===e?null:oo(r);Ji(r),r=a}}function su(r){var e=r.parent,a=r.prev,o=r.next;a!==null&&(a.next=o),o!==null&&(o.prev=a),e!==null&&(e.first===r&&(e.first=o),e.last===r&&(e.last=a))}function cs(r,e,a=!0){var o=[];r.f|=Rl,ou(r,o,!0);var l=()=>{a&&Jr(r),e&&e()},c=o.length;if(c>0){var m=Cn,f=()=>{if(!--c){var h=Cn;try{m&&(m.derived_cache.clear(),il(m)),l()}finally{m&&il(h)}}};for(var v of o)v.out(f)}else l()}function ou(r,e,a){if((r.f&or)===0){r.f^=or;var o=r.nodes&&r.nodes.t;if(o!==null)for(const f of o)(f.is_global||a)&&e.push(f);for(var l=r.first;l!==null;){var c=l.next;if((l.f&ma)===0){var m=(l.f&za)!==0||(l.f&xr)!==0&&(r.f&Xr)!==0;ou(l,e,m?a:!1)}l=c}}}function Io(r){r.f&=~Rl,lu(r,!0)}function lu(r,e){if((r.f&Rl)===0&&(r.f&or)!==0){r.f^=or;var a=Ni;((r.f&zt)===0||a)&&Na.ensure().schedule(r,ir);for(var o=r.first;o!==null;){var l=o.next,c=(o.f&za)!==0||(o.f&xr)!==0;lu(o,c?e:!1),o=l}var m=r.nodes&&r.nodes.t;if(m!==null)for(const f of m)(f.is_global||e)&&f.in()}}function iu(r,e){if(r.nodes)try{for(var a=r.nodes.start,o=r.nodes.end;a!==null;){var l=a===o?null:oo(a);ha(e,a),a=l}}finally{}}let Jl=!1;function ac(){Jl||(Jl=!0,eu(document,"reset",r=>{Promise.resolve().then(()=>{var e;if(!r.defaultPrevented)for(const a of r.target.elements)(e=a[yo])==null||e.call(a)})},{capture:!0}))}function uu(r){var e=Mn,a=Jn;ua(null),Ca(null);try{return r()}finally{ua(e),Ca(a)}}function sc(r,e,a,o=a){r.addEventListener(e,()=>uu(a));const l=r[yo];l?r[yo]=()=>{l(),o(!0)}:r[yo]=()=>o(!0),ac()}let va=!1,Vo=0;function Ql(r,e=As){va=r,Vo=e}let du={v:void 0,wv:0,e:!1,assigned:!1},Mn=null,Wr=!1;function ua(r){Mn=r}let Jn=null;function Ca(r){Jn=r}let la=null;function cu(r){Mn!==null&&((Mn.f&us)!==0||(Mn.f&Rn)!==0)&&(la??(la=new Set)).add(r)}let At=null,wr=0,Ia=null,Or=null;function oc(r){Or=r}let As=1,ja=0,Ka=ja;function Zl(r){Ka=r}let ia=0,Wt=null,Ls=0;function Fl(){ia!==0&&(Wt==null||Wt.clear(),Ls++)}function lc(){ia=0,Wt=null}function ic(r){if(Wt!==null){var e=Wt.get(r);if(e&&e.entry.wv===e.wv)return e.entry}}function uc(r,e,a){Wt!==null&&a===Ls&&Wt.set(r,{entry:e,wv:e.wv})}function Pl(r=!1){return r||Fl(),++As}function _u(r){return hn===null?(Ts(r),r.wv):(r.f&Rn)!==0?Ro(r).wv:(hn.get(r)??r).wv}function Oo(r,e){if(r!==null){ia!==0&&hn!==null&&(ia+=e.length,ia>1e5&&(Wt??(Wt=new Map)));for(var a=0;a<e.length;a++)if(_u(r[a])!==e[a])return!1}return!0}function Dl(r,e,a=null){if(r!==null)for(var o=0;o<r.length;o++){var l=r[o];if((l.f&Rn)===0){if(_u(l)>e)return!0;continue}var c=l;if(hn===null?Ts(l):c=Ro(l),c.wv>e){var m=c===l?(l.f&Pr)!==0:!("dv"in c);if(m)return!0;if(a===null)a=new Set;else if(a.has(c))continue;if(Dl(c.deps,e,a))return!0;a.add(c)}}return!1}function fu(r){return(r.f&(Xr|Ra))!==0&&(yt==null?void 0:yt.get_record(r))||r}function Ul(r){var e=r.f;if((e&(Ut|ir))===0)return!1;if((e&Pr)!==0){if(Dl(r.deps,r.wv))return!0}else{if((e&Ut)!==0)return!0;var a=fu(r),o=a.deps,l=a.dv;if(l===null)return!0;if(hn===null){var c=ia!==0,m=Ls;if(c&&(ia+=l.length,ia>1e5&&(Wt??(Wt=new Map),(e&Kt)===0&&Wt.get(r)===null)))return!1;for(var f=0,v=l.length;f<v;f++){var h=o[f];if(Ts(h),h.wv!==l[f])return!0}c&&(e&(Kt|Rn))===Rn&&m===Ls&&(Wt==null||Wt.set(r,null))}else if(!Oo(o,l))return!0}return(e&Kt)!==0&&Fr(r,zt),!1}function pu(r,e,a){var o=r.reactions;if(o!==null&&!(la!==null&&la.has(r)))for(var l=0;l<o.length;l++){var c=o[l];if((c.f&Rn)!==0){var m=c;if(a??(a=new Set),a.has(m))continue;a.add(m),pu(m,e,a)}else if(e===c){var f=jn;f.schedule(e,a===void 0?Ut:ir)}}}let ka=null;function ei({deps:r,dv:e}){return e===null||e.some((a,o)=>r[o].wv!==a)}function dc(r){return(r&Ra)===0&&(r&(Xr|Oa))!==(Xr|Oa)?!1:yt!==null&&yt===jn}function mu(r){var e=At,a=wr,o=Ia,l=Or,c=Mn,m=la,f=Jt,v=Wr,h=Ka,g=r.f;At=null,wr=0,Ia=null,Or=null,Mn=(g&(xr|ma))===0?r:null,la=null,Mo(r.ctx),Wr=!1,Ka=++ja;var M=ka;ka=null;try{r.f|=us;var z=r.fn,W=z();if(r.f|=Oa,ni(r,g,W,!1),Fi()&&Or!==null&&!Wr&&(At!==null||wr>0)&&(r.f&(Rn|ir|Ut))===0)for(var F=0;F<Or.length;F++)pu(Or[F],r);if(c!==null&&c!==r){if(ja++,c.deps!==null)for(let Y=0;Y<a;Y+=1)c.deps[Y].rv=ja;if(e!==null)for(const Y of e)Y.rv=ja;Or!==null&&(l===null?l=Or:l.push(...Or))}return W}catch(Y){var be=Y;try{be=Xd(Y)}finally{ni(r,g,be,be===Y)}return be}finally{ka==null||ka.signal,r.f^=us,At=e,wr=a,Ia=o,Or=l,Mn=c,la=m,Mo(f),Wr=v,Ka=h,ka=M}}function ni(r,e,a,o){var l=r.deps,c=wr+(At===null?0:At.length),m=r.dv;if((r.f&Xt)===0){if((e&Rn)!==0&&va){for(var f=0,v=0;v<c;v++){var h=v<wr?l[v]:At[v-wr];f=Math.max(f,xu(h))}du={v:a,wv:f,e:o,assigned:(e&Pr)!==0};return}if((e&Rn)!==0&&hn===null&&Aa!==null&&Aa.next!==null&&vu(r,e),At===null&&hn===null&&m!==null&&c===(l==null?void 0:l.length)&&r.edges===l&&(e&(Xr|Ra))===0){for(var g=0;g<c;g++)m[g]=l[g].wv;m.length!==c&&(m.length=c),(e&Rn)!==0&&hu(r,a,o);return}cc(r,e,c,a,o)}}function hu(r,e,a){var o=r.f&~Pr;(a||(o&Sr)!==0||!r.equals(e))&&(r.v=e,r.wv=Pl(!0),o=a?o|Sr:o&~Sr),r.f=o,so(r)}function cc(r,e,a,o,l){var ee,ie,Je;var c=dc(e);if(hn!==null&&(e&Rn)!==0){var m=hn.get(r);m!==void 0&&m.wv!==r.wv&&(c=!0)}var f=r.deps,v=f;(At!==null||wr!==(f==null?void 0:f.length))&&(v=wr===0?At:f.slice(0,wr).concat(At??[]));for(var h=!c&&hn===null&&r.dv!==null?r.dv:[],g=0;g<a;g++){var M=v[g];h[g]=_c(M),hn!==null&&(e&Rn)!==0&&(h[g]!==M.wv||(M.f&(Rn|zt))===Rn)&&(c=!0)}h.length!==a&&(h.length=a),!c&&hn!==null&&(e&Rn)!==0&&vu(r,e);var z=c||bu(r),W=Zd()&&(r.f&Kt)!==0,F=r.edges;if(c&&F!==null){if(At!==null){r.edges=F=F.slice();for(M of At)fs.call(F,M)||(F.push(M),W&&(M.reactions??(M.reactions=[])).push(r))}}else if(!z&&F===f){if(F!==null)for(g=wr;g<F.length;g++)No(r,F[g]);if(W&&At!==null)for(M of At)(M.reactions??(M.reactions=[])).push(r);r.edges=v}else{var be=new Set(v);if(z)for(var Y=Aa;Y!==null;Y=Y.next)for(M of((ie=(ee=Y.records)==null?void 0:ee.get(r))==null?void 0:ie.deps)??[])be.add(M);var Ee=z?Array.from(be):v;for(M of F??[])be.delete(M)||No(r,M);if(W)for(M of be)(M.reactions??(M.reactions=[])).push(r);r.edges=Ee}if(c){var pe=yt;(pe.records??(pe.records=new Map)).set(r,(e&Rn)!==0?{deps:v,dv:h,v:o,e:l,wv:fc(r,pe,o,l),ac:ka}:{deps:v,dv:h,ac:ka})}else r.deps=v,r.dv=h,(e&Rn)!==0&&(hu(r,o,l),(Je=yt==null?void 0:yt.records)==null||Je.delete(r))}function vu(r,e){var c;var a=r.dv;if(!(a===null||a.length===0||(e&Pr)!==0))for(var o,l=Aa;l!==null;l=l.next)l!==yt&&!((c=l.records)!=null&&c.has(r))&&(o??(o={deps:r.deps,dv:a.slice(),v:r.v,wv:r.wv,e:(e&Sr)!==0}),(l.records??(l.records=new Map)).set(r,o))}function _c(r){if(hn===null)return r.wv;if((r.f&Rn)!==0){var e=kr,a=e.get(r);return a!==void 0?a.wv:(Ia==null?void 0:Ia.get(r))??-1}return(hn.get(r)??r).wv}function fc(r,e,a,o){if(!o){var l=e.get_record(r);if(l!==void 0&&!l.e&&r.equals.call(l,a))return l.wv;if((r.f&Sr)===0&&r.equals(a))return r.wv}return Pl(!0)}function gu(r,e){if(r.deps=e.deps,r.dv=(r.f&Rn)!==0?e.dv.slice():e.dv,(r.f&Rn)!==0){var a=r;a.v=e.v,a.wv=e.wv,a.f=(e.e?a.f|Sr:a.f&~Sr)&~Pr,so(a)}r.ac=e.ac??null,e.ac=null}function bu(r){var a;for(var e=Aa;e!==null;e=e.next)if((a=e.records)!=null&&a.has(r))return!0;return!1}function pc(r){var e=r.edges,a=r.deps;if(!(e===a||bu(r))){for(var o of e)(a===null||!fs.call(a,o))&&No(r,o);r.edges=a}}function yu(r,e){var a=r.reactions??(r.reactions=[]);fs.call(a,e)||a.push(e)}function No(r,e){let a=e.reactions;if(a!==null){var o=qu.call(a,r);if(o!==-1){var l=a.length-1;l===0?a=e.reactions=null:(a[o]=a[l],a.pop())}}if(a===null&&(e.f&Rn)!==0&&(At===null||!fs.call(At,e))){var c=e;(c.f&Kt)!==0&&(c.f^=Kt,kr==null||kr.delete(c)),c.v!==rr&&so(c),kd(c),ql(c)}}function ql(r){var e=r.edges;if(e!==null)for(var a=0;a<e.length;a++)No(r,e[a])}function Is(r){var e=r.f;if((e&Xt)===0){Fr(r,zt);var a=Jn;Jn=r;try{(e&(Xr|Hu))!==0?tc(r):Cl(r),au(r);var o=mu(r);r.teardown=typeof o=="function"?o:null,r.wv=As;var l;ki&&pd&&(r.f&Ut)!==0&&r.edges}finally{Jn=a}}}async function mc(){await Promise.resolve(),Md()}function t(r){var e=r.f,a=(e&Rn)!==0,o=!1,l=null;if(Mn!==null&&!Wr){var c=Jn!==null&&(Jn.f&Xt)!==0;if(!c&&(la===null||!la.has(r))){o=a&&(r.f&Kt)===0&&(Mn.f&Kt)!==0;var m=Mn.deps;if((Mn.f&us)!==0)r.rv<ja&&(r.rv=ja,At===null&&m!==null&&m[wr]===r?wr++:At===null?At=[r]:At.push(r));else{l=Mn;var f=Mn.edges;(f===null||!fs.call(f,r))&&(Mn.edges=f===null?[r]:[...f,r]),yu(r,Mn)}}}if(va){var v=wu(r);if(v!==void 0){if(v.e)throw v.v;return v.v}}var h;if(a){var g=r,M=(g.f&Oa)===0;if(o&&(g.f|=Kt),(e&Kt)===0&&!M&&ia===0){ia=1;try{hn===null?Ts(g):h=Ro(g)}finally{lc()}}else hn===null?Ts(g):h=Ro(g);if(h!==void 0&&(g.f&Kt)===0&&Mn!==null&&!Wr&&(Mn.f&us)!==0){var z=(Ia??(Ia=new Map)).get(g);Ia.set(g,z===void 0||z===h.wv?h.wv:-1)}o&&!M&&(Di(g),ku(g))}else hn!==null&&(h=hn.get(r));if(l!==null&&hc(l,r,h===void 0?r.wv:h.wv),h!==void 0&&h!==r){if(h.e)throw h.v;return h.v}if((r.f&Sr)!==0)throw r.v;return r.v}function hc(r,e,a){var o=fu(r),l=o.deps;o.dv!==null&&(l===null||!fs.call(l,e))&&(o.deps=l===null?[e]:[...l,e],o.dv.push(a))}function ku(r){if(r.f|=Kt,r.edges!==null)for(const e of r.edges)yu(e,r),(e.f&Rn)!==0&&(e.f&Kt)===0&&(Di(e),ku(e))}function wu(r){var e=r.wv>Vo||Cn==null?void 0:Cn.reverted_values.get(r);if((r.f&Rn)===0)return e;var a=r,o=(Cn??Ao()).derived_cache,l=o.get(a);if(l!==void 0)return l;var c=e??(hn==null?void 0:hn.get(a)),m=c===void 0?(a.f&Pr)!==0:c.assigned,f=c===void 0&&!m?a.dv:null,v=a.deps??[],h=m||f!==null,g=(f==null?void 0:f.length)??v.length;c??(c={v:a.v,wv:a.wv,e:(a.f&Sr)!==0,assigned:(a.f&Pr)!==0});for(var M=0;h&&M<g;M++){var z=xu(v[M]);h=f===null?z<=c.wv:z===f[M]}return h?l=c:(qo(a),l=du,c.wv<l.wv&&!c.e&&!l.e&&a.equals.call(c,l.v)&&(l.wv=c.wv)),o.set(a,l),l}function xu(r){return(wu(r)??(hn==null?void 0:hn.get(r))??r).wv}function io(r){var e=Wr;try{return Wr=!0,r()}finally{Wr=e}}const vc=["touchstart","touchmove"];function gc(r){return vc.includes(r)}const Ga=Symbol("events"),So=Symbol("propagation stopped at"),Su=new Set,gl=new Set;function bc(r,e,a,o={}){function l(...c){var m=c[0];if(o.capture||bl.call(e,m),o.capture||m[So]!==e)return uu(()=>a==null?void 0:a.call(this,m))}return eu(e,r,l,o),l}function Ha(r,e,a,o,l){var c={capture:o,passive:l},m=bc(r,e,a,c);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&nu(()=>{Kd(e,r,m,c)})}function I(r,e,a){(e[Ga]??(e[Ga]={}))[r]=a}function da(r){for(var e=0;e<r.length;e++)Su.add(r[e]);for(var a of gl)a(r)}const ho=new Map;function yc(r){var e=new Set,a=o=>{for(var l=0;l<o.length;l++){var c=o[l];if(!e.has(c)){e.add(c);var m=gc(c);for(const h of[r,document]){var f=ho.get(h);f===void 0&&(f=new Map,ho.set(h,f));var v=f.get(c);v===void 0?(h.addEventListener(c,bl,{passive:m}),f.set(c,1)):f.set(c,v+1)}}}};return a(Uo(Su)),gl.add(a),()=>{for(var o of e)for(const m of[r,document]){var l=ho.get(m),c=l.get(o);--c==0?(m.removeEventListener(o,bl),l.delete(o),l.size===0&&ho.delete(m)):l.set(o,c)}gl.delete(a)}}let Jo=null,Qo=!1;function bl(r){var Y,Ee;var e=this,a=r.cancelBubble;if(!(a&&r[So]===e)){a||delete r[So];var o=e.ownerDocument,l=r.type,c=((Y=r.composedPath)==null?void 0:Y.call(r))||[],m=c[0]||r.target;Jo=r,Qo||(Qo=!0,setTimeout(()=>{Qo=!1,Jo=null}));var f=0,v=Jo===r&&r[Ga];if(v){var h=c.indexOf(v);if(h!==-1&&(e===document||e===window)){r[Ga]=e;return}var g=c.indexOf(e);if(g===-1)return;h<=g&&(f=h)}if(m=c[f]||r.target,m!==e){wi(r,"currentTarget",{configurable:!0,get(){return m||o}});var M=Mn,z=Jn;ua(null),Ca(null);try{for(var W,F=[];m!==null&&m!==e;){try{var be=(Ee=m[Ga])==null?void 0:Ee[l];be!=null&&(!m.disabled||r.target===m)&&be.call(m,r)}catch(pe){W?F.push(pe):W=pe}if(r.cancelBubble){a||(r[So]=e);break}f++,m=f<c.length?c[f]:null}if(W){for(let pe of F)queueMicrotask(()=>{throw pe});throw W}}finally{m=null,r[Ga]=e,delete r.currentTarget,ua(M),Ca(z)}}}}var bi;const Zo=((bi=globalThis==null?void 0:globalThis.window)==null?void 0:bi.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:r=>r});function kc(r){return(Zo==null?void 0:Zo.createHTML(r))??r}function Eu(r){var e=Pd("template");return Yd(e,kc(r.replaceAll("<!>","<!---->"))),e.content}function _s(r,e){var a=Jn;a.nodes===null&&(a.nodes={start:r,end:e,a:null,t:null})}function q(r,e){var a=(e&Mi)!==0,o,l=!r.startsWith("<!>");return()=>{o===void 0&&(o=Eu(l?r:"<!>"+r),a||(o=oa(o)));var c=Zi(o,!0);if(a){var m=oa(c),f=Nl(c);_s(m,f)}else _s(c,c);return c}}function wc(r,e,a="svg"){var o=!r.startsWith("<!>"),l=(e&Mi)!==0,c=`<${a}>${o?r:"<!>"+r}</${a}>`,m;return()=>{if(!m){var f=Eu(c),v=oa(f);if(l)for(m=Ms();oa(v);)ha(m,oa(v));else m=oa(v)}var h=Zi(m,!0);if(l){var g=oa(h),M=Nl(h);_s(g,M)}else _s(h,h);return h}}function Tu(r,e){return wc(r,e,"svg")}function Mu(r=""){{var e=Cd(r+"");return _s(e,e),e}}function Wa(){var r=Ms(),e=Dd(""),a=ds();return ha(r,e),ha(r,a),_s(e,a),r}function A(r,e){r!==null&&Bo(r,e)}var xc=za|ao,Ta,El,Ma,as,ta,ss,os,Va,ls,Tl,is,Qt,Ec,Tc,Ru,yl,Mc,kl,Au,Rc;class Sc{constructor(e,a,o,l){je(this,Qt);Fe(this,"parent");Fe(this,"is_pending",!1);Fe(this,"transform_error");je(this,Ta);je(this,El,null);je(this,Ma);je(this,as);je(this,ta);je(this,ss,null);je(this,os,null);je(this,Va,null);je(this,ls,null);Fe(this,"local_pending_count",0);je(this,Tl,!1);je(this,is,[]);Fe(this,"effect_pending",null);Fe(this,"effect_pending_subscriber",null);var c;tr(this,Ta,e),tr(this,Ma,a),tr(this,as,m=>{var f=Jn;f.b=this,f.f|=Si,o(m)}),this.parent=Jn.b,this.transform_error=l??((c=this.parent)==null?void 0:c.transform_error)??(m=>m),tr(this,ta,lo(()=>{dn(this,Qt,kl).call(this)},xc))}defer_effect(e){C(this,is).push(e)}is_ready(e){return e.is_boundary_ready(C(this,ss))}reveal(){if(this.is_pending=!1,C(this,os)&&cs(C(this,os),()=>{tr(this,os,null)}),C(this,ls))try{Bo(C(this,Ta),C(this,ls)),tr(this,ls,null)}finally{}}queue_effects(e){for(const a of C(this,is))Fr(a,Ut),e.push(a);C(this,is).length=0}update_effect_pending(e){}error(e){throw e}}Ta=new WeakMap,El=new WeakMap,Ma=new WeakMap,as=new WeakMap,ta=new WeakMap,ss=new WeakMap,os=new WeakMap,Va=new WeakMap,ls=new WeakMap,Tl=new WeakMap,is=new WeakMap,Qt=new WeakSet,Ec=function(){try{tr(this,ss,La(()=>C(this,as).call(this,C(this,Ta))))}catch(e){this.error(e)}},Tc=function(e){const a=C(this,Ma).failed,{reset:o,invoke_onerror:l}=dn(this,Qt,Ru).call(this,e);Ll(l),a&&tr(this,Va,La(()=>{a(C(this,Ta),()=>e,()=>o)}))},Ru=function(e){var a=!1,o=!1;const l=()=>{if(!dn(this,Qt,yl).call(this)){if(a){rd();return}a=!0,o&&fd(),C(this,Va)!==null&&cs(C(this,Va),()=>{tr(this,Va,null)}),dn(this,Qt,Au).call(this,()=>{dn(this,Qt,kl).call(this)})}};return{reset:l,invoke_onerror:()=>{var m,f;if(!dn(this,Qt,yl).call(this))try{o=!0,(f=(m=C(this,Ma)).onerror)==null||f.call(m,e,l),o=!1}catch(v){Go(v,C(this,ta)&&C(this,ta).parent)}}}},yl=function(){return(C(this,ta).f&(Xt|Es))!==0},Mc=function(){C(this,Ma).pending},kl=function(){try{this.local_pending_count=0,tr(this,ss,La(()=>{C(this,as).call(this,C(this,Ta))}));const o=Ni?C(this,Ma).pending:void 0;var e=Na.ensure(),a;o&&this.is_ready(e)}catch(o){this.error(o)}},Au=function(e){var a=Jn,o=Mn,l=Jt;Ca(C(this,ta)),ua(C(this,ta)),Mo(C(this,ta).ctx);try{return Na.ensure(),e()}finally{Ca(a),ua(o),Mo(l)}},Rc=function(e){};function j(r,e){var a=e==null?"":typeof e=="object"?`${e}`:e;a!==(r[gs]??(r[gs]=Qi(r)))&&(r[gs]=a,Bd(r,`${a}`))}function Ac(r,e){return Lc(r,e)}function Lc(r,e){return Ic(r,e)}function Ic(r,{target:e,anchor:a,props:o={},events:l,context:c,intro:m=!0,transformError:f,renderer:v}){var h=void 0,g=ec(()=>{var M=a??ha(e,ds());new Sc(M,{pending:()=>{}},W=>{Dr({});var F=Jt;c&&(F.c=c),l&&(o.$$events=l),h=r(W,o)||Il(),Ur()},f);var z=v?null:yc(e);return()=>{if(z==null||z(),M!==a){var W=Xi(M);W&&qd(W,M)}}});return Oc.set(h,g),h}let Oc=new WeakMap;var ra,aa,zr,Ya,Cs,Po,Fs,Ps;class Bl{constructor(e,a=!0){Fe(this,"anchor");je(this,ra,new Map);je(this,aa,new Map);je(this,zr,new Map);je(this,Ya,new Set);je(this,Cs,!0);je(this,Po,null);je(this,Fs,e=>{if(C(this,ra).has(e))try{var a=C(this,ra).get(e),o=C(this,aa).get(a);if(o)Io(o),C(this,Ya).delete(a);else{var l=C(this,zr).get(a);l&&(Io(l.effect),C(this,aa).set(a,l.effect),C(this,zr).delete(a),Ji(Nl(l.fragment)),Bo(this.anchor,l.fragment),o=l.effect,o.f&=~sr)}C(this,Ps).call(this,e);for(const[c,m]of C(this,aa)){if(c===a||C(this,Ya).has(c))continue;const f=()=>{if(Array.from(C(this,ra).values()).includes(c)){var h=Ms();iu(m,h),ha(h,ds()),C(this,zr).set(c,{effect:m,fragment:h})}else Jr(m);C(this,Ya).delete(c),C(this,aa).delete(c)};C(this,Cs)||!o?(C(this,Ya).add(c),cs(m,f,!1)):f()}}finally{}});je(this,Ps,e=>{for(const o of C(this,ra).keys())(o===e||!o.linked)&&C(this,ra).delete(o);const a=Array.from(C(this,ra).values());for(const[o,l]of C(this,zr))a.includes(o)||(Jr(l.effect),C(this,zr).delete(o))});this.anchor=e,tr(this,Cs,a),tr(this,Po,Pi)}ensure(e,a){var o=jn,l=$i();if(a&&!C(this,aa).has(e)&&!C(this,zr).has(e))if(l){var c=Ms(),m=ds();ha(c,m);var f=La(()=>a(m));f.f|=sr,o.unskip_new_effect(f),C(this,zr).set(e,{effect:f,fragment:c})}else C(this,aa).set(e,La(()=>a(this.anchor)));if(C(this,ra).set(o,e),l){for(const[v,h]of C(this,aa))v===e?o.unskip_effect(h):o.skip_effect(h);for(const[v,h]of C(this,zr))v===e?o.unskip_effect(h.effect):o.skip_effect(h.effect);o.oncommit(C(this,Fs)),o.ondiscard(C(this,Ps))}else C(this,Fs).call(this,o)}}ra=new WeakMap,aa=new WeakMap,zr=new WeakMap,Ya=new WeakMap,Cs=new WeakMap,Po=new WeakMap,Fs=new WeakMap,Ps=new WeakMap;function oe(r,e,a=!1){var o=new Bl(r),l=a?za:0;function c(m,f){o.ensure(m,f)}lo(()=>{var m=!1;e((f,v=0)=>{m=!0,c(v,f)}),m||c(-1,null)},l)}const Nc=Symbol("NaN");function Lu(r,e,a){var o=new Bl(r);lo(()=>{var l=e();l!==l&&(l=Nc),o.ensure(l,a)})}function Iu(r){var e,a,o="";if(typeof r=="string"||typeof r=="number")o+=r;else if(typeof r=="object")if(Array.isArray(r)){var l=r.length;for(e=0;e<l;e++)r[e]&&(a=Iu(r[e]))&&(o&&(o+=" "),o+=a)}else for(a in r)r[a]&&(o&&(o+=" "),o+=a);return o}function Cc(){for(var r,e,a=0,o="",l=arguments.length;a<l;a++)(r=arguments[a])&&(e=Iu(r))&&(o&&(o+=" "),o+=e);return o}function Fc(r){return typeof r=="object"?Cc(r):r??""}const ti=[...` 	
\r\f \v\uFEFF`];function Pc(r,e,a){var o=r==null?"":""+r;if(e&&(o=o?o+" "+e:e),a){for(var l of Object.keys(a))if(a[l])o=o?o+" "+l:l;else if(o.length)for(var c=l.length,m=0;(m=o.indexOf(l,m))>=0;){var f=m+c;(m===0||ti.includes(o[m-1]))&&(f===o.length||ti.includes(o[f]))?o=(m===0?"":o.substring(0,m))+o.substring(f+1):m=f}}return o===""?null:o}function ri(r,e=!1){var a=e?" !important;":";",o="";for(var l of Object.keys(r)){var c=r[l];c!=null&&c!==""&&(o+=" "+l+": "+c+a)}return o}function Dc(r,e){if(e){var a="",o,l;return Array.isArray(e)?(o=e[0],l=e[1]):o=e,o&&(a+=ri(o)),l&&(a+=ri(l,!0)),a=a.trim(),a===""?null:a}return String(r)}function Bn(r,e){return e}function Uc(r,e,a){for(var o=[],l=e.length,c,m=0;m<l;m++){let g=e[m];cs(g,()=>{if(c){if(c.pending.delete(g),c.done.add(g),c.pending.size===0){var M=r.outrogroups;wl(r,Uo(c.done)),M.delete(c),M.size===0&&(r.outrogroups=null)}}else o.push(g)},!1)}if(o.length===l){var f=a!==null&&r.pending.size===0;if(f){var v=a,h=Xi(v);Fd(h),ha(h,v),r.items.clear()}wl(r,e,!f)}else{c={pending:new Set(e),done:new Set(o)};for(const g of o)c.pending.delete(g);(r.outrogroups??(r.outrogroups=new Set)).add(c)}}function Ou(r){var e=new Set;for(const a of r.pending.values())for(const o of a)e.add(r.items.get(o).e);return e}function wl(r,e,a=!0){for(var o=r.pending.size>0?Ou(r):void 0,l=0;l<e.length;l++){var c=e[l];if(o!=null&&o.has(c)){c.f|=sr;const m=Ms();iu(c,m),c!==r.effect.last&&(Kr(r,c.prev,c.next),Kr(r,r.effect.last,c),Kr(r,c,null))}else Jr(e[l],a)}}function qc(r,e){if(r.outrogroups!==null){for(const a of r.outrogroups)if(a.pending.has(e)||a.done.has(e))return!0}return!1}var ai=new WeakMap,si={};function oi(){var r=ai.get(si);if(r)return r;var e=ds();return ai.set(si,e),e}function fn(r,e,a,o,l,c=null){var m=r,f=new Map,v=(e&Ti)!==0;if(v){var h=r;m=ha(h,ds())}var g=null,M=bd(()=>{var ee=a();return Do(ee)?ee:ee==null?[]:Uo(ee)}),z=new Map,W=!0;function F(ee){if((pe.effect.f&Xt)===0){try{pe.pending.delete(ee);var ie=t(M);pe.fallback=g,Bc(pe,ie,m,e,o),g!==null&&(ie.length===0?(g.f&sr)===0?Io(g):(g.f^=sr,ks(g,null,m)):cs(g,()=>{g=null}))}finally{}Y()}}function be(ee){pe.pending.delete(ee),(pe.effect.f&Xt)===0&&Y()}function Y(){for(var ee,ie=pe.effect.last;ie!==null;){var Je=ie.prev;if((ie.f&xr)!==0&&ie!==g){if((ie.f&sr)===0)break;ee??(ee=Ou(pe)),!ee.has(ie)&&!qc(pe,ie)&&Jr(ie)}ie=Je}}var Ee=lo(()=>{for(var ee=t(M),ie=ee.length,Je=new Set,Ye=jn,Xe=$i(),$e=0;$e<ie;$e+=1){var cn=ee[$e],de=o(cn,$e),U=W?null:f.get(de);U?(U.v&&vl(U.v,cn),U.i&&vl(U.i,$e),Xe&&Ye.unskip_effect(U.e)):(U=jc(f,W?m:oi(),cn,de,$e,l,e,a),W||(U.e.f|=sr,Xe&&Ye.unskip_new_effect(U.e)),f.set(de,U)),Je.add(de)}if(ie===0&&c&&!g&&(W?g=La(()=>c(m)):(g=La(()=>c(oi())),g.f|=sr,Xe&&Ye.unskip_new_effect(g))),Xe&&g!==null&&(ie===0?Ye.unskip_effect(g):Ye.skip_effect(g)),ie>Je.size&&sd(),!W)if(z.set(Ye,Je),Xe){for(const[Pe,vn]of f)Je.has(Pe)||Ye.skip_effect(vn.e);Ye.oncommit(F),Ye.ondiscard(be)}else F(Ye);t(M)}),pe={effect:Ee,flags:e,items:f,pending:z,outrogroups:null,fallback:g};W=!1}function ms(r){for(;r!==null&&(r.f&xr)===0;)r=r.next;return r}function Bc(r,e,a,o,l){var U,Pe,vn,En,Yn,Qn,Zn,Ze,te,Te;var c=(o&Qu)!==0,m=e.length,f=r.items,v=ms(r.effect.first),h,g=null,M,z=[],W=[],F,be,Y,Ee;if(c)for(Ee=0;Ee<m;Ee+=1)F=e[Ee],be=l(F,Ee),Y=f.get(be).e,(Y.f&sr)===0&&((Pe=(U=Y.nodes)==null?void 0:U.a)==null||Pe.measure(),(M??(M=new Set)).add(Y));for(Ee=0;Ee<m;Ee+=1){if(F=e[Ee],be=l(F,Ee),Y=f.get(be).e,r.outrogroups!==null)for(const Le of r.outrogroups)Le.pending.delete(Y),Le.done.delete(Y);if((Y.f&or)!==0&&(Io(Y),c&&((En=(vn=Y.nodes)==null?void 0:vn.a)==null||En.unfix(),(M??(M=new Set)).delete(Y))),(Y.f&sr)!==0)if(Y.f^=sr,Y===v)ks(Y,null,a);else{var pe=g?g.next:v;Y===r.effect.last&&(r.effect.last=Y.prev),Y.prev&&(Y.prev.next=Y.next),Y.next&&(Y.next.prev=Y.prev),Kr(r,g,Y),Kr(r,Y,pe),ks(Y,pe,a),g=Y,z=[],W=[],v=ms(g.next);continue}if(Y!==v){if(h!==void 0&&h.has(Y)){if(z.length<W.length){var ee=W[0],ie;g=ee.prev;var Je=z[0],Ye=z[z.length-1];for(ie=0;ie<z.length;ie+=1)ks(z[ie],ee,a);for(ie=0;ie<W.length;ie+=1)h.delete(W[ie]);Kr(r,Je.prev,Ye.next),Kr(r,g,Je),Kr(r,Ye,ee),v=ee,g=Ye,Ee-=1,z=[],W=[]}else h.delete(Y),ks(Y,v,a),Kr(r,Y.prev,Y.next),Kr(r,Y,g===null?r.effect.first:g.next),Kr(r,g,Y),g=Y;continue}for(z=[],W=[];v!==null&&v!==Y;)(h??(h=new Set)).add(v),W.push(v),v=ms(v.next);if(v===null)continue}(Y.f&sr)===0&&z.push(Y),g=Y,v=ms(Y.next)}if(r.outrogroups!==null){for(const Le of r.outrogroups)Le.pending.size===0&&(wl(r,Uo(Le.done)),(Yn=r.outrogroups)==null||Yn.delete(Le));r.outrogroups.size===0&&(r.outrogroups=null)}if(v!==null||h!==void 0){var Xe=[];if(h!==void 0)for(Y of h)(Y.f&or)===0&&Xe.push(Y);for(;v!==null;)(v.f&or)===0&&v!==r.fallback&&Xe.push(v),v=ms(v.next);var $e=Xe.length;if($e>0){var cn=(o&Ti)!==0&&m===0?a:null;if(c){for(Ee=0;Ee<$e;Ee+=1){var de=(Qn=Xe[Ee].nodes)==null?void 0:Qn.a;de==null||de.measure(),de==null||de.capture_size()}for(Ee=0;Ee<$e;Ee+=1)(Ze=(Zn=Xe[Ee].nodes)==null?void 0:Zn.a)==null||Ze.set_position();for(Ee=0;Ee<$e;Ee+=1)(Te=(te=Xe[Ee].nodes)==null?void 0:te.a)==null||Te.set_transform()}Uc(r,Xe,cn)}}c&&Ll(()=>{var Le,gn;if(M!==void 0)for(Y of M)(gn=(Le=Y.nodes)==null?void 0:Le.a)==null||gn.apply()})}function jc(r,e,a,o,l,c,m,f){var v=(m&Xu)!==0?(m&Zu)===0?Od(a,!1,!1):Lo(a):null,h=(m&Ju)!==0?Lo(l):null;return{v,i:h,e:La(()=>(c(e,v??a,h??l,f),()=>{r.delete(o)}))}}function ks(r,e,a){if(r.nodes)for(var o=r.nodes.start,l=r.nodes.end,c=e&&(e.f&sr)===0?e.nodes.start:a;o!==null;){var m=oo(o);if(Bo(c,o),o===l)return;o=m}}function Kr(r,e,a){e===null?r.effect.first=a:e.next=a,a===null?r.effect.last=e:a.prev=e}function Gc(r,e,...a){var o=new Bl(r);lo(()=>{const l=e()??null;o.ensure(l,l&&(c=>l(c,...a)))},za)}function ve(r,e,a,o,l,c){var m=r[ol];if(m!==a||m===void 0||Al){var f=Pc(a,o,c);f==null?jo(r,"class"):r.className=f,r[ol]=a}else if(c&&l!==c)for(var v in c){var h=!!c[v];(l==null||h!==!!l[v])&&Wd(r,v,h)}return c}function el(r,e={},a,o){for(var l in a){var c=a[l];e[l]!==c&&(a[l]==null?$d(r,l):Hd(r,l,c,o))}}function sa(r,e,a,o){var l=r[ll];if(l!==e||Al){var c=Dc(e,o);c==null?jo(r,"style"):zd(r,c),r[ll]=e}else o&&(Array.isArray(o)?(el(r,a==null?void 0:a[0],o[0]),el(r,a==null?void 0:a[1],o[1],"important")):el(r,a,o));return o}function Vc(r,e){e?Vd(r,"selected")||zi(r,"selected",""):jo(r,"selected")}function Yc(r,e){var a=r.__defaultValue,o=r.multiple,l=o?a??[]:null;if(!(o&&!Do(l))){r.selectedIndex;for(var c of r.options){var m=xl(c);Vc(c,o?l.includes(m):Yi(m,a))}}}function ar(r,e,a=!1){if(r.multiple){if(e==null)return;if(!Do(e))return td();for(var o of r.options)o.selected=e.includes(xl(o));return}for(o of r.options){var l=xl(o);if(Yi(l,e)){o.selected=!0;return}}(!a||e!==void 0)&&(r.selectedIndex=-1)}function ur(r){var e=new MutationObserver(a=>{a.every(Kc)||("__defaultValue"in r&&Yc(r),"__value"in r&&ar(r,r.__value))});e.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),nu(()=>{e.disconnect()})}function xl(r){return"__value"in r?r.__value:r.value}function Kc(r){if(r.target.closest("selectedcontent")!==null)return!0;if(r.type==="childList"){var e=[...r.addedNodes,...r.removedNodes];return e.length>0&&e.every(a=>a.nodeName==="SELECTEDCONTENT")}return!1}const Hc=Symbol("is custom element"),$c=Symbol("is html");function li(r,e){var a=Nu(r);a.value===(a.value=e??void 0)||typeof e=="string"&&r.value===e||jd(r,e)}function an(r,e,a,o){var l=Nu(r),c=l[e];c!==(l[e]=a)&&(a==null?jo(r,e):typeof a!="string"&&zc(r).has(e)?r[e]=a:zi(r,e,a))}function Nu(r){return r[bo]??(r[bo]={[Hc]:Wi(r).includes("-"),[$c]:r.namespaceURI===ed})}var ii=new Map;function zc(r){var e=Gd(r,"is"),a=e||Wi(r),o=ii.get(a);if(o)return o;o=new Set,(!customElements||!(e||a.includes("-"))||customElements.get(e||a.toLowerCase()))&&ii.set(a,o);for(var l,c=r,m=Element.prototype;m!==c;){l=Bu(c);for(var f in l)l[f].set&&f!=="innerHTML"&&f!=="textContent"&&f!=="innerText"&&o.add(f);c=xi(c)}return o}function Eo(r,e,a=e){var o=new WeakSet;sc(r,"input",async l=>{var c=l?r.defaultValue:r.value;if(c=nl(r)?tl(c):c,a(c),jn!==null&&o.add(jn),await mc(),c!==(c=e())){var m=r.selectionStart,f=r.selectionEnd,v=r.value.length;if(r.value=c??"",f!==null){var h=r.value.length;m===f&&f===v&&h>v?(r.selectionStart=h,r.selectionEnd=h):(r.selectionStart=m,r.selectionEnd=Math.min(f,h))}}}),io(e)==null&&r.value&&(a(nl(r)?tl(r.value):r.value),jn!==null&&o.add(jn)),ru(()=>{var l=e();r===document.activeElement&&o.has(yt)||nl(r)&&l===tl(r.value)||r.type==="date"&&!l&&!r.value||l!==r.value&&(r.value=l??"")})}function nl(r){var e=r.type;return e==="number"||e==="range"}function tl(r){return r===""?null:+r}function rl(r,e){return r===e||(r==null?void 0:r[ts])===e}function Cu(r=Il(),e,a,o){var l=Jt.r,c=Jn;return nc(()=>{var m,f;return ru(()=>{m=f,f=[],io(()=>{rl(a(...f),r)||(e(r,...f),m&&rl(a(...m),r)&&e(null,...m))})}),()=>{let v=c;for(;v!==l&&v.parent!==null&&v.parent.f&Es;)v=v.parent;const h=()=>{f&&rl(a(...f),r)&&e(null,...f)},g=v.teardown;v.teardown=()=>{h(),g==null||g()}}}),r}function dr(r,e,a,o){var l=o,c=!0,m=()=>(c&&(c=!1,l=o),l),f;f=r[e],f===void 0&&o!==void 0&&(f=m());var v;return v=()=>{var h=r[e];return h===void 0?m():(c=!0,h)},v}function Fu(r){Jt===null&&Ii(),Rs(()=>{const e=io(r);if(typeof e=="function")return e})}function Wc(r){Jt===null&&Ii(),Fu(()=>()=>io(r))}Nd();const Xc="5";var yi;typeof window<"u"&&((yi=globalThis.__svelte??(globalThis.__svelte={})).v??(yi.v=new Set)).add(Xc);const Jc="modulepreload",Qc=function(r){return"/greipr/"+r},ui={},Zc=function(e,a,o){let l=Promise.resolve();if(a&&a.length>0){let m=function(h){return Promise.all(h.map(g=>Promise.resolve(g).then(M=>({status:"fulfilled",value:M}),M=>({status:"rejected",reason:M}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),v=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));l=m(a.map(h=>{if(h=Qc(h),h in ui)return;ui[h]=!0;const g=h.endsWith(".css"),M=g?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${M}`))return;const z=document.createElement("link");if(z.rel=g?"stylesheet":Jc,g||(z.as="script"),z.crossOrigin="",z.href=h,v&&z.setAttribute("nonce",v),document.head.appendChild(z),g)return new Promise((W,F)=>{z.addEventListener("load",W),z.addEventListener("error",()=>F(new Error(`Unable to preload CSS for ${h}`)))})}))}function c(m){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=m,window.dispatchEvent(f),!f.defaultPrevented)throw m}return l.then(m=>{for(const f of m||[])f.status==="rejected"&&c(f.reason);return e().catch(c)})};function vo(r){throw new Error('Could not dynamically require "'+r+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ws={exports:{}},e_=ws.exports,di;function n_(){return di||(di=1,(function(r,e){(function(a,o){o(e)})(e_,(function(a){var o=typeof document<"u"?document.currentScript:null;a.LuaReturn=void 0,(function(V){V[V.Ok=0]="Ok",V[V.Yield=1]="Yield",V[V.ErrorRun=2]="ErrorRun",V[V.ErrorSyntax=3]="ErrorSyntax",V[V.ErrorMem=4]="ErrorMem",V[V.ErrorErr=5]="ErrorErr",V[V.ErrorFile=6]="ErrorFile"})(a.LuaReturn||(a.LuaReturn={}));const l=4,c=-1,m=1e6,f=-m-1e3;a.LuaType=void 0,(function(V){V[V.None=-1]="None",V[V.Nil=0]="Nil",V[V.Boolean=1]="Boolean",V[V.LightUserdata=2]="LightUserdata",V[V.Number=3]="Number",V[V.String=4]="String",V[V.Table=5]="Table",V[V.Function=6]="Function",V[V.Userdata=7]="Userdata",V[V.Thread=8]="Thread"})(a.LuaType||(a.LuaType={})),a.LuaEventCodes=void 0,(function(V){V[V.Call=0]="Call",V[V.Ret=1]="Ret",V[V.Line=2]="Line",V[V.Count=3]="Count",V[V.TailCall=4]="TailCall"})(a.LuaEventCodes||(a.LuaEventCodes={})),a.LuaEventMasks=void 0,(function(V){V[V.Call=1]="Call",V[V.Ret=2]="Ret",V[V.Line=4]="Line",V[V.Count=8]="Count"})(a.LuaEventMasks||(a.LuaEventMasks={})),a.LuaLibraries=void 0,(function(V){V.Base="_G",V.Coroutine="coroutine",V.Table="table",V.IO="io",V.OS="os",V.String="string",V.UTF8="utf8",V.Math="math",V.Debug="debug",V.Package="package"})(a.LuaLibraries||(a.LuaLibraries={}));class v extends Error{}class h{constructor(i,d){this.target=i,this.options=d}}function g(V,i){return new h(V,i)}class M extends Number{}class z extends Array{}const W=1e3;class F{constructor(i,d,x,S){this.closed=!1,this.lua=i,this.typeExtensions=d,this.address=x,this.parent=S}newThread(){const i=this.lua.lua_newthread(this.address);if(!i)throw new Error("lua_newthread returned a null pointer");return new F(this.lua,this.typeExtensions,i,this.parent||this)}resetThread(){this.assertOk(this.lua.lua_resetthread(this.address))}loadString(i,d){const x=this.lua.module.lengthBytesUTF8(i),S=x+1,$=this.lua.module._malloc(S);try{this.lua.module.stringToUTF8(i,$,S),this.assertOk(this.lua.luaL_loadbufferx(this.address,$,x,d??$,null))}finally{this.lua.module._free($)}}loadFile(i){this.assertOk(this.lua.luaL_loadfilex(this.address,i,null))}resume(i=0){const d=this.lua.module._malloc(l);try{return this.lua.module.setValue(d,0,"i32"),{result:this.lua.lua_resume(this.address,null,i,d),resultCount:this.lua.module.getValue(d,"i32")}}finally{this.lua.module._free(d)}}getTop(){return this.lua.lua_gettop(this.address)}setTop(i){this.lua.lua_settop(this.address,i)}remove(i){return this.lua.lua_remove(this.address,i)}setField(i,d,x){i=this.lua.lua_absindex(this.address,i),this.pushValue(x),this.lua.lua_setfield(this.address,i,d)}async run(i=0,d){const x=this.timeout;try{(d==null?void 0:d.timeout)!==void 0&&this.setTimeout(Date.now()+d.timeout);let S=this.resume(i);for(;S.result===a.LuaReturn.Yield;){if(this.timeout&&Date.now()>this.timeout)throw S.resultCount>0&&this.pop(S.resultCount),new v("thread timeout exceeded");if(S.resultCount>0){const $=this.getValue(-1);this.pop(S.resultCount),$===Promise.resolve($)?await $:await new Promise(N=>setImmediate(N))}else await new Promise($=>setImmediate($));S=this.resume(0)}return this.assertOk(S.result),this.getStackValues()}finally{(d==null?void 0:d.timeout)!==void 0&&this.setTimeout(x)}}runSync(i=0){const d=this.getTop()-i-1;return this.assertOk(this.lua.lua_pcallk(this.address,i,c,0,0,null)),this.getStackValues(d)}pop(i=1){this.lua.lua_pop(this.address,i)}call(i,...d){const x=this.lua.lua_getglobal(this.address,i);if(x!==a.LuaType.Function)throw new Error(`A function of type '${x}' was pushed, expected is ${a.LuaType.Function}`);for(const $ of d)this.pushValue($);const S=this.getTop()-d.length-1;return this.lua.lua_callk(this.address,d.length,c,0,null),this.getStackValues(S)}getStackValues(i=0){const d=this.getTop()-i,x=new z(d);for(let S=0;S<d;S++)x[S]=this.getValue(i+S+1);return x}stateToThread(i){var d;return i===((d=this.parent)===null||d===void 0?void 0:d.address)?this.parent:new F(this.lua,this.typeExtensions,i,this.parent||this)}pushValue(i,d){const x=this.getValueDecorations(i),S=x.target;if(S instanceof F){this.lua.lua_pushthread(S.address)===1||this.lua.lua_xmove(S.address,this.address,1);return}const $=this.getTop();switch(typeof S){case"undefined":this.lua.lua_pushnil(this.address);break;case"number":Number.isInteger(S)?this.lua.lua_pushinteger(this.address,BigInt(S)):this.lua.lua_pushnumber(this.address,S);break;case"string":this.lua.lua_pushstring(this.address,S);break;case"boolean":this.lua.lua_pushboolean(this.address,S?1:0);break;default:if(!this.typeExtensions.find(N=>N.extension.pushValue(this,x,d)))throw new Error(`The type '${typeof S}' is not supported by Lua`)}if(x.options.metatable&&this.setMetatable(-1,x.options.metatable),this.getTop()!==$+1)throw new Error(`pushValue expected stack size ${$+1}, got ${this.getTop()}`)}setMetatable(i,d){if(i=this.lua.lua_absindex(this.address,i),this.lua.lua_getmetatable(this.address,i)){this.pop(1);const x=this.getMetatableName(i);throw new Error(`data already has associated metatable: ${x||"unknown name"}`)}this.pushValue(d),this.lua.lua_setmetatable(this.address,i)}getMetatableName(i){const d=this.lua.luaL_getmetafield(this.address,i,"__name");if(d===a.LuaType.Nil)return;if(d!==a.LuaType.String){this.pop(1);return}const x=this.lua.lua_tolstring(this.address,-1,null);return this.pop(1),x}getValue(i,d,x){i=this.lua.lua_absindex(this.address,i);const S=d??this.lua.lua_type(this.address,i);switch(S){case a.LuaType.None:return;case a.LuaType.Nil:return null;case a.LuaType.Number:return this.lua.lua_tonumberx(this.address,i,null);case a.LuaType.String:return this.lua.lua_tolstring(this.address,i,null);case a.LuaType.Boolean:return!!this.lua.lua_toboolean(this.address,i);case a.LuaType.Thread:return this.stateToThread(this.lua.lua_tothread(this.address,i));default:{let $;(S===a.LuaType.Table||S===a.LuaType.Userdata)&&($=this.getMetatableName(i));const N=this.typeExtensions.find(ae=>ae.extension.isType(this,i,S,$));return N?N.extension.getValue(this,i,x):(console.warn(`The type '${this.lua.lua_typename(this.address,S)}' returned is not supported on JS`),new M(this.lua.lua_topointer(this.address,i)))}}}close(){this.isClosed()||(this.hookFunctionPointer&&this.lua.module.removeFunction(this.hookFunctionPointer),this.closed=!0)}setTimeout(i){i&&i>0?(this.hookFunctionPointer||(this.hookFunctionPointer=this.lua.module.addFunction(()=>{Date.now()>i&&(this.pushValue(new v("thread timeout exceeded")),this.lua.lua_error(this.address))},"vii")),this.lua.lua_sethook(this.address,this.hookFunctionPointer,a.LuaEventMasks.Count,W),this.timeout=i):this.hookFunctionPointer&&(this.hookFunctionPointer=void 0,this.timeout=void 0,this.lua.lua_sethook(this.address,null,0,0))}getTimeout(){return this.timeout}getPointer(i){return new M(this.lua.lua_topointer(this.address,i))}isClosed(){var i;return!this.address||this.closed||!!(!((i=this.parent)===null||i===void 0)&&i.isClosed())}indexToString(i){const d=this.lua.luaL_tolstring(this.address,i,null);return this.pop(),d}dumpStack(i=console.log){const d=this.getTop();for(let x=1;x<=d;x++){const S=this.lua.lua_type(this.address,x),$=this.lua.lua_typename(this.address,S),N=this.getPointer(x),ae=this.indexToString(x),Z=this.getValue(x,S);i(x,$,N,ae,Z)}}assertOk(i){if(i!==a.LuaReturn.Ok&&i!==a.LuaReturn.Yield){const d=a.LuaReturn[i],x=new Error(`Lua Error(${d}/${i})`);if(this.getTop()>0)if(i===a.LuaReturn.ErrorMem)x.message=this.lua.lua_tolstring(this.address,-1,null);else{const S=this.getValue(-1);S instanceof Error&&(x.stack=S.stack),x.message=this.indexToString(-1)}if(i!==a.LuaReturn.ErrorMem)try{this.lua.luaL_traceback(this.address,this.address,null,1);const S=this.lua.lua_tolstring(this.address,-1,null);S.trim()!=="stack traceback:"&&(x.message=`${x.message}
${S}`),this.pop(1)}catch(S){console.warn("Failed to generate stack trace",S)}throw x}}getValueDecorations(i){return i instanceof h?i:new h(i,{})}}class be extends F{constructor(i,d){if(d){const x={memoryUsed:0},S=i.module.addFunction((N,ae,Z,we)=>{if(we===0)return ae&&(x.memoryUsed-=Z,i.module._free(ae)),0;const B=ae?we-Z:we,se=x.memoryUsed+B;if(we>Z&&x.memoryMax&&se>x.memoryMax)return 0;const O=i.module._realloc(ae,we);return O&&(x.memoryUsed=se),O},"iiiii"),$=i.lua_newstate(S,null);if(!$)throw i.module.removeFunction(S),new Error("lua_newstate returned a null pointer");super(i,[],$),this.memoryStats=x,this.allocatorFunctionPointer=S}else super(i,[],i.luaL_newstate());if(this.isClosed())throw new Error("Global state could not be created (probably due to lack of memory)")}close(){if(!this.isClosed()){super.close(),this.lua.lua_close(this.address),this.allocatorFunctionPointer&&this.lua.module.removeFunction(this.allocatorFunctionPointer);for(const i of this.typeExtensions)i.extension.close()}}registerTypeExtension(i,d){this.typeExtensions.push({extension:d,priority:i}),this.typeExtensions.sort((x,S)=>S.priority-x.priority)}loadLibrary(i){switch(i){case a.LuaLibraries.Base:this.lua.luaopen_base(this.address);break;case a.LuaLibraries.Coroutine:this.lua.luaopen_coroutine(this.address);break;case a.LuaLibraries.Table:this.lua.luaopen_table(this.address);break;case a.LuaLibraries.IO:this.lua.luaopen_io(this.address);break;case a.LuaLibraries.OS:this.lua.luaopen_os(this.address);break;case a.LuaLibraries.String:this.lua.luaopen_string(this.address);break;case a.LuaLibraries.UTF8:this.lua.luaopen_string(this.address);break;case a.LuaLibraries.Math:this.lua.luaopen_math(this.address);break;case a.LuaLibraries.Debug:this.lua.luaopen_debug(this.address);break;case a.LuaLibraries.Package:this.lua.luaopen_package(this.address);break}this.lua.lua_setglobal(this.address,i)}get(i){const d=this.lua.lua_getglobal(this.address,i),x=this.getValue(-1,d);return this.pop(),x}set(i,d){this.pushValue(d),this.lua.lua_setglobal(this.address,i)}getTable(i,d){const x=this.getTop(),S=this.lua.lua_getglobal(this.address,i);try{if(S!==a.LuaType.Table)throw new TypeError(`Unexpected type in ${i}. Expected ${a.LuaType[a.LuaType.Table]}. Got ${a.LuaType[S]}.`);d(x+1)}finally{this.getTop()!==x+1&&console.warn(`getTable: expected stack size ${x} got ${this.getTop()}`),this.setTop(x)}}getMemoryUsed(){return this.getMemoryStatsRef().memoryUsed}getMemoryMax(){return this.getMemoryStatsRef().memoryMax}setMemoryMax(i){this.getMemoryStatsRef().memoryMax=i}getMemoryStatsRef(){if(!this.memoryStats)throw new Error("Memory allocations is not being traced, please build engine with { traceAllocations: true }");return this.memoryStats}}class Y{constructor(i,d){this.thread=i,this.name=d}isType(i,d,x,S){return x===a.LuaType.Userdata&&S===this.name}getValue(i,d,x){const S=i.lua.luaL_testudata(i.address,d,this.name);if(!S)throw new Error(`data does not have the expected metatable: ${this.name}`);const $=i.lua.module.getValue(S,"*");return i.lua.getRef($)}pushValue(i,d,x){const{target:S}=d,$=i.lua.ref(S),N=i.lua.lua_newuserdatauv(i.address,l,0);if(i.lua.module.setValue(N,$,"*"),a.LuaType.Nil===i.lua.luaL_getmetatable(i.address,this.name))throw i.pop(2),new Error(`metatable not found: ${this.name}`);return i.lua.lua_setmetatable(i.address,-2),!0}}class Ee extends Y{constructor(i,d){if(super(i,"js_error"),this.gcPointer=i.lua.module.addFunction(x=>{const S=i.lua.luaL_checkudata(x,1,this.name),$=i.lua.module.getValue(S,"*");return i.lua.unref($),a.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const x=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,x,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,x,"__gc"),i.pushValue((S,$)=>$==="message"?S.message:null),i.lua.lua_setfield(i.address,x,"__index"),i.pushValue(S=>S.message),i.lua.lua_setfield(i.address,x,"__tostring")}i.lua.lua_pop(i.address,1),d&&i.set("Error",{create:x=>{if(x&&typeof x!="string")throw new Error("message must be a string");return new Error(x)}})}pushValue(i,d){return d.target instanceof Error?super.pushValue(i,d):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function pe(V,i){return new Ee(V,i)}class ee{constructor(i){this.count=i}}function ie(V,i){return new h(V,i)}class Je extends Y{constructor(i,d){super(i,"js_function"),this.functionRegistry=typeof FinalizationRegistry<"u"?new FinalizationRegistry(x=>{this.thread.isClosed()||this.thread.lua.luaL_unref(this.thread.address,f,x)}):void 0,this.options=d,this.callbackContext=i.newThread(),this.callbackContextIndex=this.thread.lua.luaL_ref(i.address,f),this.functionRegistry||console.warn("FunctionTypeExtension: FinalizationRegistry not found. Memory leaks likely."),this.gcPointer=i.lua.module.addFunction(x=>{i.lua.luaL_checkudata(x,1,this.name);const S=i.lua.luaL_checkudata(x,1,this.name),$=i.lua.module.getValue(S,"*");return i.lua.unref($),a.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)&&(i.lua.lua_pushstring(i.address,"__gc"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_settable(i.address,-3),i.lua.lua_pushstring(i.address,"__metatable"),i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_settable(i.address,-3)),i.lua.lua_pop(i.address,1),this.functionWrapper=i.lua.module.addFunction(x=>{const S=i.stateToThread(x),$=i.lua.luaL_checkudata(x,i.lua.lua_upvalueindex(1),this.name),N=i.lua.module.getValue($,"*"),{target:ae,options:Z}=i.lua.getRef(N),we=S.getTop(),B=[];if(Z.receiveThread&&B.push(S),Z.receiveArgsQuantity)B.push(we);else for(let se=1;se<=we;se++){const O=S.getValue(se);(se!==1||!(Z!=null&&Z.self)||O!==Z.self)&&B.push(O)}try{const se=ae.apply(Z==null?void 0:Z.self,B);if(se===void 0)return 0;if(se instanceof ee)return se.count;if(se instanceof z){for(const O of se)S.pushValue(O);return se.length}else return S.pushValue(se),1}catch(se){if(se===1/0)throw se;return S.pushValue(se),S.lua.lua_error(S.address)}},"ii")}close(){this.thread.lua.module.removeFunction(this.gcPointer),this.thread.lua.module.removeFunction(this.functionWrapper),this.callbackContext.close(),this.callbackContext.lua.luaL_unref(this.callbackContext.address,f,this.callbackContextIndex)}isType(i,d,x){return x===a.LuaType.Function}pushValue(i,d){if(typeof d.target!="function")return!1;const x=i.lua.ref(d),S=i.lua.lua_newuserdatauv(i.address,l,0);if(i.lua.module.setValue(S,x,"*"),a.LuaType.Nil===i.lua.luaL_getmetatable(i.address,this.name))throw i.pop(1),i.lua.unref(x),new Error(`metatable not found: ${this.name}`);return i.lua.lua_setmetatable(i.address,-2),i.lua.lua_pushcclosure(i.address,this.functionWrapper,1),!0}getValue(i,d){var x;i.lua.lua_pushvalue(i.address,d);const S=i.lua.luaL_ref(i.address,f),$=(...N)=>{var ae;if(this.callbackContext.isClosed()){console.warn("Tried to call a function after closing lua state");return}const Z=this.callbackContext.newThread();try{const we=Z.lua.lua_rawgeti(Z.address,f,BigInt(S));if(we!==a.LuaType.Function){const se=Z.lua.luaL_getmetafield(Z.address,-1,"__call");if(Z.pop(),se!==a.LuaType.Function)throw new Error(`A value of type '${we}' was pushed but it is not callable`)}for(const se of N)Z.pushValue(se);!((ae=this.options)===null||ae===void 0)&&ae.functionTimeout&&Z.setTimeout(Date.now()+this.options.functionTimeout);const B=Z.lua.lua_pcallk(Z.address,N.length,1,0,0,null);if(B===a.LuaReturn.Yield)throw new Error("cannot yield in callbacks from javascript");return Z.assertOk(B),Z.getTop()>0?Z.getValue(-1):void 0}finally{Z.close(),this.callbackContext.pop()}};return(x=this.functionRegistry)===null||x===void 0||x.register($,S),$}}function Ye(V,i){return new Je(V,i)}class Xe extends Y{constructor(i){if(super(i,"js_null"),this.gcPointer=i.lua.module.addFunction(d=>{const x=i.lua.luaL_checkudata(d,1,this.name),S=i.lua.module.getValue(x,"*");return i.lua.unref(S),a.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const d=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,d,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,d,"__gc"),i.pushValue(()=>null),i.lua.lua_setfield(i.address,d,"__index"),i.pushValue(()=>"null"),i.lua.lua_setfield(i.address,d,"__tostring"),i.pushValue((x,S)=>x===S),i.lua.lua_setfield(i.address,d,"__eq")}i.lua.lua_pop(i.address,1),super.pushValue(i,new h({},{})),i.lua.lua_setglobal(i.address,"null")}getValue(i,d){if(!i.lua.luaL_testudata(i.address,d,this.name))throw new Error(`data does not have the expected metatable: ${this.name}`);return null}pushValue(i,d){return(d==null?void 0:d.target)!==null?!1:(i.lua.lua_getglobal(i.address,"null"),!0)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function $e(V){return new Xe(V)}class cn extends Y{constructor(i,d){if(super(i,"js_promise"),this.gcPointer=i.lua.module.addFunction(x=>{const S=i.lua.luaL_checkudata(x,1,this.name),$=i.lua.module.getValue(S,"*");return i.lua.unref($),a.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const x=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,x,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,x,"__gc");const S=$=>{if(Promise.resolve($)!==$&&typeof $.then!="function")throw new Error("promise method called without self instance");return!0};i.pushValue({next:($,...N)=>S($)&&$.then(...N),catch:($,...N)=>S($)&&$.catch(...N),finally:($,...N)=>S($)&&$.finally(...N),await:ie(($,N)=>{if(S(N),$.address===i.address)throw new Error("cannot await in the main thread");let ae;const Z=N.then(B=>{ae={status:"fulfilled",value:B}}).catch(B=>{ae={status:"rejected",value:B}}),we=this.thread.lua.module.addFunction(B=>{if(!ae)return i.lua.lua_yieldk($.address,0,0,we);this.thread.lua.module.removeFunction(we);const se=i.stateToThread(B);if(ae.status==="rejected")return se.pushValue(ae.value||new Error("promise rejected with no error")),this.thread.lua.lua_error(B);if(ae.value instanceof ee)return ae.value.count;if(ae.value instanceof z){for(const O of ae.value)se.pushValue(O);return ae.value.length}else return se.pushValue(ae.value),1},"iiii");return $.pushValue(Z),new ee(i.lua.lua_yieldk($.address,1,0,we))},{receiveThread:!0})}),i.lua.lua_setfield(i.address,x,"__index"),i.pushValue(($,N)=>$===N),i.lua.lua_setfield(i.address,x,"__eq")}i.lua.lua_pop(i.address,1),d&&i.set("Promise",{create:x=>new Promise(x),all:x=>{if(!Array.isArray(x))throw new Error("argument must be an array of promises");return Promise.all(x.map(S=>Promise.resolve(S)))},resolve:x=>Promise.resolve(x)})}close(){this.thread.lua.module.removeFunction(this.gcPointer)}pushValue(i,d){return Promise.resolve(d.target)!==d.target&&typeof d.target.then!="function"?!1:super.pushValue(i,d)}}function de(V,i){return new cn(V,i)}function U(V,i){return new h(V,i||{})}class Pe extends Y{constructor(i){if(super(i,"js_proxy"),this.gcPointer=i.lua.module.addFunction(d=>{const x=i.lua.luaL_checkudata(d,1,this.name),S=i.lua.module.getValue(x,"*");return i.lua.unref(S),a.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const d=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,d,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,d,"__gc"),i.pushValue((x,S)=>{switch(typeof S){case"number":S=S-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}const $=x[S];return typeof $=="function"?ie($,{self:x}):$}),i.lua.lua_setfield(i.address,d,"__index"),i.pushValue((x,S,$)=>{switch(typeof S){case"number":S=S-1;case"string":break;default:throw new Error("Only strings or numbers can index js objects")}x[S]=$}),i.lua.lua_setfield(i.address,d,"__newindex"),i.pushValue(x=>{var S,$;return($=(S=x.toString)===null||S===void 0?void 0:S.call(x))!==null&&$!==void 0?$:typeof x}),i.lua.lua_setfield(i.address,d,"__tostring"),i.pushValue(x=>x.length||0),i.lua.lua_setfield(i.address,d,"__len"),i.pushValue(x=>{const S=Object.getOwnPropertyNames(x);let $=0;return z.of(()=>{const N=z.of(S[$],x[S[$]]);return $++,N},x,null)}),i.lua.lua_setfield(i.address,d,"__pairs"),i.pushValue((x,S)=>x===S),i.lua.lua_setfield(i.address,d,"__eq"),i.pushValue((x,...S)=>(S[0]===x&&S.shift(),x(...S))),i.lua.lua_setfield(i.address,d,"__call")}i.lua.lua_pop(i.address,1)}isType(i,d,x,S){return x===a.LuaType.Userdata&&S===this.name}getValue(i,d){const x=i.lua.lua_touserdata(i.address,d),S=i.lua.module.getValue(x,"*");return i.lua.getRef(S)}pushValue(i,d){var x;const{target:S,options:$}=d;if($.proxy===void 0){if(S==null||typeof S!="object"&&!(typeof S=="function"&&((x=S.prototype)===null||x===void 0?void 0:x.constructor)===S&&S.toString().startsWith("class "))||Promise.resolve(S)===S||typeof S.then=="function")return!1}else if($.proxy===!1)return!1;return $.metatable&&!($.metatable instanceof h)?(d.options.metatable=U($.metatable,{proxy:!1}),!1):super.pushValue(i,d)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function vn(V){return new Pe(V)}class En extends Y{constructor(i){super(i,"js_table")}close(){}isType(i,d,x){return x===a.LuaType.Table}getValue(i,d,x){const S=x||new Map,$=i.lua.lua_topointer(i.address,d);let N=S.get($);if(!N){const ae=this.readTableKeys(i,d);N=ae.length>0&&ae.every((we,B)=>we===String(B+1))?[]:{},S.set($,N),this.readTableValues(i,d,S,N)}return N}pushValue(i,{target:d},x){if(typeof d!="object"||d===null)return!1;const S=x||new Map,$=S.get(d);if($!==void 0)return i.lua.lua_rawgeti(i.address,f,BigInt($)),!0;try{const N=i.getTop()+1,ae=(Z,we)=>{i.lua.lua_createtable(i.address,Z,we);const B=i.lua.luaL_ref(i.address,f);S.set(d,B),i.lua.lua_rawgeti(i.address,f,BigInt(B))};if(Array.isArray(d)){ae(d.length,0);for(let Z=0;Z<d.length;Z++)i.pushValue(Z+1,S),i.pushValue(d[Z],S),i.lua.lua_settable(i.address,N)}else{ae(0,Object.getOwnPropertyNames(d).length);for(const Z in d)i.pushValue(Z,S),i.pushValue(d[Z],S),i.lua.lua_settable(i.address,N)}}finally{if(x===void 0)for(const N of S.values())i.lua.luaL_unref(i.address,f,N)}return!0}readTableKeys(i,d){const x=[];for(i.lua.lua_pushnil(i.address);i.lua.lua_next(i.address,d);){const S=i.indexToString(-2);x.push(S),i.pop()}return x}readTableValues(i,d,x,S){const $=Array.isArray(S);for(i.lua.lua_pushnil(i.address);i.lua.lua_next(i.address,d);){const N=i.indexToString(-2),ae=i.getValue(-1,void 0,x);$?S.push(ae):S[N]=ae,i.pop()}}}function Yn(V){return new En(V)}function Qn(V){return new h(V,{reference:!0})}class Zn extends Y{constructor(i){if(super(i,"js_userdata"),this.gcPointer=i.lua.module.addFunction(d=>{const x=i.lua.luaL_checkudata(d,1,this.name),S=i.lua.module.getValue(x,"*");return i.lua.unref(S),a.LuaReturn.Ok},"ii"),i.lua.luaL_newmetatable(i.address,this.name)){const d=i.lua.lua_gettop(i.address);i.lua.lua_pushstring(i.address,"protected metatable"),i.lua.lua_setfield(i.address,d,"__metatable"),i.lua.lua_pushcclosure(i.address,this.gcPointer,0),i.lua.lua_setfield(i.address,d,"__gc")}i.lua.lua_pop(i.address,1)}isType(i,d,x,S){return x===a.LuaType.Userdata&&S===this.name}getValue(i,d){const x=i.lua.lua_touserdata(i.address,d),S=i.lua.module.getValue(x,"*");return i.lua.getRef(S)}pushValue(i,d){return d.options.reference?super.pushValue(i,d):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function Ze(V){return new Zn(V)}class te{constructor(i,{openStandardLibs:d=!0,injectObjects:x=!1,enableProxy:S=!0,traceAllocations:$=!1,functionTimeout:N=void 0}={}){this.cmodule=i,this.global=new be(this.cmodule,$),this.global.registerTypeExtension(0,Yn(this.global)),this.global.registerTypeExtension(0,Ye(this.global,{functionTimeout:N})),this.global.registerTypeExtension(1,de(this.global,x)),x&&this.global.registerTypeExtension(5,$e(this.global)),S?this.global.registerTypeExtension(3,vn(this.global)):this.global.registerTypeExtension(1,pe(this.global,x)),this.global.registerTypeExtension(4,Ze(this.global)),d&&this.cmodule.luaL_openlibs(this.global.address)}doString(i){return this.callByteCode(d=>d.loadString(i))}doFile(i){return this.callByteCode(d=>d.loadFile(i))}doStringSync(i){return this.global.loadString(i),this.global.runSync()[0]}doFileSync(i){return this.global.loadFile(i),this.global.runSync()[0]}async callByteCode(i){const d=this.global.newThread(),x=this.global.getTop();try{i(d);const S=await d.run(0);return S.length>0?(this.cmodule.lua_xmove(d.address,this.global.address,S.length),this.global.getValue(this.global.getTop()-S.length+1)):void 0}finally{this.global.remove(x)}}}var Te=(()=>{var V=typeof document>"u"&&typeof location>"u"?vo("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href;return(async function(i={}){var d=i,x,S;d.ready=new Promise((n,s)=>{x=n,S=s}),"_malloc _free _realloc _luaL_checkversion_ _luaL_getmetafield _luaL_callmeta _luaL_tolstring _luaL_argerror _luaL_typeerror _luaL_checklstring _luaL_optlstring _luaL_checknumber _luaL_optnumber _luaL_checkinteger _luaL_optinteger _luaL_checkstack _luaL_checktype _luaL_checkany _luaL_newmetatable _luaL_setmetatable _luaL_testudata _luaL_checkudata _luaL_where _luaL_fileresult _luaL_execresult _luaL_ref _luaL_unref _luaL_loadfilex _luaL_loadbufferx _luaL_loadstring _luaL_newstate _luaL_len _luaL_addgsub _luaL_gsub _luaL_setfuncs _luaL_getsubtable _luaL_traceback _luaL_requiref _luaL_buffinit _luaL_prepbuffsize _luaL_addlstring _luaL_addstring _luaL_addvalue _luaL_pushresult _luaL_pushresultsize _luaL_buffinitsize _lua_newstate _lua_close _lua_newthread _lua_resetthread _lua_atpanic _lua_version _lua_absindex _lua_gettop _lua_settop _lua_pushvalue _lua_rotate _lua_copy _lua_checkstack _lua_xmove _lua_isnumber _lua_isstring _lua_iscfunction _lua_isinteger _lua_isuserdata _lua_type _lua_typename _lua_tonumberx _lua_tointegerx _lua_toboolean _lua_tolstring _lua_rawlen _lua_tocfunction _lua_touserdata _lua_tothread _lua_topointer _lua_arith _lua_rawequal _lua_compare _lua_pushnil _lua_pushnumber _lua_pushinteger _lua_pushlstring _lua_pushstring _lua_pushcclosure _lua_pushboolean _lua_pushlightuserdata _lua_pushthread _lua_getglobal _lua_gettable _lua_getfield _lua_geti _lua_rawget _lua_rawgeti _lua_rawgetp _lua_createtable _lua_newuserdatauv _lua_getmetatable _lua_getiuservalue _lua_setglobal _lua_settable _lua_setfield _lua_seti _lua_rawset _lua_rawseti _lua_rawsetp _lua_setmetatable _lua_setiuservalue _lua_callk _lua_pcallk _lua_load _lua_dump _lua_yieldk _lua_resume _lua_status _lua_isyieldable _lua_setwarnf _lua_warning _lua_error _lua_next _lua_concat _lua_len _lua_stringtonumber _lua_getallocf _lua_setallocf _lua_toclose _lua_closeslot _lua_getstack _lua_getinfo _lua_getlocal _lua_setlocal _lua_getupvalue _lua_setupvalue _lua_upvalueid _lua_upvaluejoin _lua_sethook _lua_gethook _lua_gethookmask _lua_gethookcount _lua_setcstacklimit _luaopen_base _luaopen_coroutine _luaopen_table _luaopen_io _luaopen_os _luaopen_string _luaopen_utf8 _luaopen_math _luaopen_debug _luaopen_package _luaL_openlibs _memory ___indirect_function_table _fflush onRuntimeInitialized".split(" ").forEach(n=>{Object.getOwnPropertyDescriptor(d.ready,n)||Object.defineProperty(d.ready,n,{get:()=>he("You are getting "+n+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js"),set:()=>he("You are setting "+n+" on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js")})});var $=Object.assign({},d),N="./this.program",ae=(n,s)=>{throw s},Z=typeof window=="object",we=typeof importScripts=="function",B=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",se=!Z&&!B&&!we;if(d.ENVIRONMENT)throw Error("Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");var O="",ne,Ve,xe;if(B){if(typeof process>"u"||!process.release||process.release.name!=="node")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var Fn=process.versions.node,Oe=Fn.split(".").slice(0,3);if(Oe=1e4*Oe[0]+100*Oe[1]+1*Oe[2].split("-")[0],16e4>Oe)throw Error("This emscripten-generated code requires node v16.0.0 (detected v"+Fn+")");const{createRequire:n}=await Zc(async()=>{const{createRequire:s}=await Promise.resolve().then(()=>om);return{createRequire:s}},void 0);var Ue=n(typeof document>"u"&&typeof location>"u"?vo("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href),Re=Ue("fs"),_n=Ue("path");we?O=_n.dirname(O)+"/":O=Ue("url").fileURLToPath(new URL("./",typeof document>"u"&&typeof location>"u"?vo("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href)),ne=(s,u)=>(s=nn(s)?new URL(s):_n.normalize(s),Re.readFileSync(s,u?void 0:"utf8")),xe=s=>(s=ne(s,!0),s.buffer||(s=new Uint8Array(s)),re(s.buffer),s),Ve=(s,u,_,b=!0)=>{s=nn(s)?new URL(s):_n.normalize(s),Re.readFile(s,b?void 0:"utf8",(T,D)=>{T?_(T):u(b?D.buffer:D)})},!d.thisProgram&&1<process.argv.length&&(N=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),ae=(s,u)=>{throw process.exitCode=s,u},d.inspect=()=>"[Emscripten Module object]"}else if(se){if(typeof process=="object"&&typeof Ue=="function"||typeof window=="object"||typeof importScripts=="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");typeof read<"u"&&(ne=read),xe=n=>typeof readbuffer=="function"?new Uint8Array(readbuffer(n)):(n=read(n,"binary"),re(typeof n=="object"),n),Ve=(n,s)=>{setTimeout(()=>s(xe(n)))},typeof clearTimeout>"u"&&(globalThis.clearTimeout=()=>{}),typeof setTimeout>"u"&&(globalThis.setTimeout=n=>typeof n=="function"?n():he()),typeof quit=="function"&&(ae=(n,s)=>{throw setTimeout(()=>{if(!(s instanceof sn)){let u=s;s&&typeof s=="object"&&s.stack&&(u=[s,s.stack]),ze(`exiting due to exception: ${u}`)}quit(n)}),s}),typeof print<"u"&&(typeof console>"u"&&(console={}),console.log=print,console.warn=console.error=typeof printErr<"u"?printErr:print)}else if(Z||we){if(we?O=self.location.href:typeof document<"u"&&document.currentScript&&(O=document.currentScript.src),V&&(O=V),O.indexOf("blob:")!==0?O=O.substr(0,O.replace(/[?#].*/,"").lastIndexOf("/")+1):O="",typeof window!="object"&&typeof importScripts!="function")throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");ne=n=>{var s=new XMLHttpRequest;return s.open("GET",n,!1),s.send(null),s.responseText},we&&(xe=n=>{var s=new XMLHttpRequest;return s.open("GET",n,!1),s.responseType="arraybuffer",s.send(null),new Uint8Array(s.response)}),Ve=(n,s,u)=>{var _=new XMLHttpRequest;_.open("GET",n,!0),_.responseType="arraybuffer",_.onload=()=>{_.status==200||_.status==0&&_.response?s(_.response):u()},_.onerror=u,_.send(null)}}else throw Error("environment detection error");var bn=console.log.bind(console),ze=console.error.bind(console);Object.assign(d,$),$=null,fe("ENVIRONMENT"),fe("GL_MAX_TEXTURE_IMAGE_UNITS"),fe("SDL_canPlayWithWebAudio"),fe("SDL_numSimultaneouslyQueuedBuffers"),fe("INITIAL_MEMORY"),fe("wasmMemory"),fe("arguments"),fe("buffer"),fe("canvas"),fe("doNotCaptureKeyboard"),fe("dynamicLibraries"),fe("elementPointerLock"),fe("extraStackTrace"),fe("forcedAspectRatio"),fe("instantiateWasm"),fe("keyboardListeningElement"),fe("freePreloadedMediaOnUse"),fe("loadSplitModule"),fe("logReadFiles"),fe("mainScriptUrlOrBlob"),fe("mem"),fe("monitorRunDependencies"),fe("noExitRuntime"),fe("noInitialRun"),fe("onAbort"),fe("onCustomMessage"),fe("onExit"),fe("onFree"),fe("onFullScreen"),fe("onMalloc"),fe("onRealloc"),fe("onRuntimeInitialized"),fe("postMainLoop"),fe("postRun"),fe("preInit"),fe("preMainLoop"),fe("preinitializedWebGLContext"),fe("memoryInitializerRequest"),fe("preloadPlugins"),fe("print"),fe("printErr"),fe("quit"),fe("setStatus"),fe("statusMessage"),fe("stderr"),fe("stdin"),fe("stdout"),fe("thisProgram"),fe("wasm"),fe("wasmBinary"),fe("websocket"),fe("fetchSettings"),xt("arguments","arguments_"),xt("thisProgram","thisProgram"),xt("quit","quit_"),re(typeof d.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),re(typeof d.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),re(typeof d.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),re(typeof d.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),re(typeof d.read>"u","Module.read option was removed (modify read_ in JS)"),re(typeof d.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),re(typeof d.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),re(typeof d.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),re(typeof d.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),xt("asm","wasmExports"),xt("read","read_"),xt("readAsync","readAsync"),xt("readBinary","readBinary"),xt("setWindowTitle","setWindowTitle"),re(!se,"shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable."),xt("wasmBinary","wasmBinary"),typeof WebAssembly!="object"&&he("no native wasm support detected");var Kn,Hn=!1;function re(n,s){n||he("Assertion failed"+(s?": "+s:""))}var rn,Wn,An,_e,en,R,K,G;function ue(){var n=Kn.buffer;d.HEAP8=rn=new Int8Array(n),d.HEAP16=An=new Int16Array(n),d.HEAPU8=Wn=new Uint8Array(n),d.HEAPU16=new Uint16Array(n),d.HEAP32=_e=new Int32Array(n),d.HEAPU32=en=new Uint32Array(n),d.HEAPF32=R=new Float32Array(n),d.HEAPF64=G=new Float64Array(n),d.HEAP64=K=new BigInt64Array(n),d.HEAPU64=new BigUint64Array(n)}re(!d.STACK_SIZE,"STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),re(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support"),re(!d.wasmMemory,"Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),re(!d.INITIAL_MEMORY,"Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");function ye(){if(!Hn){var n=dt();n==0&&(n+=4);var s=en[n>>2],u=en[n+4>>2];s==34821223&&u==2310721022||he(`Stack overflow! Stack cookie has been overwritten at ${Ln(n)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ln(u)} ${Ln(s)}`),en[0]!=1668509029&&he("Runtime error: The application has corrupted its heap memory area (address zero)!")}}var Ce=new Int16Array(1),Q=new Int8Array(Ce.buffer);if(Ce[0]=25459,Q[0]!==115||Q[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)";var ce=[],yn=[],Pn=[],xn=!1;re(Math.imul,"This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),re(Math.fround,"This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),re(Math.clz32,"This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill"),re(Math.trunc,"This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");var Ne=0,Ke=null,pn=null,Se={};function Qe(n){for(var s=n;;){if(!Se[n])return n;n=s+Math.random()}}function mn(n){Ne++,n?(re(!Se[n]),Se[n]=1,Ke===null&&typeof setInterval<"u"&&(Ke=setInterval(()=>{if(Hn)clearInterval(Ke),Ke=null;else{var s=!1,u;for(u in Se)s||(s=!0,ze("still waiting on run dependencies:")),ze(`dependency: ${u}`);s&&ze("(end of list)")}},1e4))):ze("warning: run dependency added without ID")}function Dn(n){Ne--,n?(re(Se[n]),delete Se[n]):ze("warning: run dependency removed without ID"),Ne==0&&(Ke!==null&&(clearInterval(Ke),Ke=null),pn&&(n=pn,pn=null,n()))}function he(n){throw n="Aborted("+n+")",ze(n),Hn=!0,n=new WebAssembly.RuntimeError(n),S(n),n}var He=n=>n.startsWith("data:application/octet-stream;base64,"),nn=n=>n.startsWith("file://");function E(n){return function(){re(xn,`native function \`${n}\` called before runtime initialization`);var s=wn[n];return re(s,`exported native function \`${n}\` not found`),s.apply(null,arguments)}}var tn;if(d.locateFile){if(tn="glue.wasm",!He(tn)){var $n=tn;tn=d.locateFile?d.locateFile($n,O):O+$n}}else tn=new URL("glue.wasm",typeof document>"u"&&typeof location>"u"?vo("url").pathToFileURL(__filename).href:typeof document>"u"?location.href:o&&o.src||new URL("index.js",document.baseURI).href).href;function kt(n){if(xe)return xe(n);throw"both async and sync fetching of the wasm failed"}function wt(n){if(Z||we){if(typeof fetch=="function"&&!nn(n))return fetch(n,{credentials:"same-origin"}).then(s=>{if(!s.ok)throw"failed to load wasm binary file at '"+n+"'";return s.arrayBuffer()}).catch(()=>kt(n));if(Ve)return new Promise((s,u)=>{Ve(n,_=>s(new Uint8Array(_)),u)})}return Promise.resolve().then(()=>kt(n))}function Zt(n,s,u){return wt(n).then(_=>WebAssembly.instantiate(_,s)).then(_=>_).then(u,_=>{ze(`failed to asynchronously prepare wasm: ${_}`),nn(tn)&&ze(`warning: Loading from a file URI (${tn}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),he(_)})}function Ht(n,s){var u=tn;return typeof WebAssembly.instantiateStreaming!="function"||He(u)||nn(u)||B||typeof fetch!="function"?Zt(u,n,s):fetch(u,{credentials:"same-origin"}).then(_=>WebAssembly.instantiateStreaming(_,n).then(s,function(b){return ze(`wasm streaming compile failed: ${b}`),ze("falling back to ArrayBuffer instantiation"),Zt(u,n,s)}))}function xt(n,s){Object.getOwnPropertyDescriptor(d,n)||Object.defineProperty(d,n,{configurable:!0,get(){he(`\`Module.${n}\` has been replaced by \`${s}\` (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)`)}})}function fe(n){Object.getOwnPropertyDescriptor(d,n)&&he(`\`Module.${n}\` was supplied but \`${n}\` not included in INCOMING_MODULE_JS_API`)}function mt(n){return n==="FS_createPath"||n==="FS_createDataFile"||n==="FS_createPreloadedFile"||n==="FS_unlink"||n==="addRunDependency"||n==="FS_createLazyFile"||n==="FS_createDevice"||n==="removeRunDependency"}function St(n,s){typeof globalThis<"u"&&Object.defineProperty(globalThis,n,{configurable:!0,get(){Tn(`\`${n}\` is not longer defined by emscripten. ${s}`)}})}St("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),St("asm","Please use wasmExports instead");function at(n){Object.getOwnPropertyDescriptor(d,n)||Object.defineProperty(d,n,{configurable:!0,get(){var s=`'${n}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;mt(n)&&(s+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),he(s)}})}function sn(n){this.name="ExitStatus",this.message=`Program terminated with exit(${n})`,this.status=n}var Ln=n=>(re(typeof n=="number"),"0x"+(n>>>0).toString(16).padStart(8,"0")),Tn=n=>{Gn||(Gn={}),Gn[n]||(Gn[n]=1,B&&(n="warning: "+n),ze(n))},Gn,et=(n,s)=>{for(var u=0,_=n.length-1;0<=_;_--){var b=n[_];b==="."?n.splice(_,1):b===".."?(n.splice(_,1),u++):u&&(n.splice(_,1),u--)}if(s)for(;u;u--)n.unshift("..");return n},nt=n=>{var s=n.charAt(0)==="/",u=n.substr(-1)==="/";return(n=et(n.split("/").filter(_=>!!_),!s).join("/"))||s||(n="."),n&&u&&(n+="/"),(s?"/":"")+n},Ct=n=>{var s=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(n).slice(1);return n=s[0],s=s[1],!n&&!s?".":(s&&(s=s.substr(0,s.length-1)),n+s)},$t=n=>{if(n==="/")return"/";n=nt(n),n=n.replace(/\/$/,"");var s=n.lastIndexOf("/");return s===-1?n:n.substr(s+1)},qr=(n,s)=>nt(n+"/"+s),ca=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return u=>crypto.getRandomValues(u);if(B)try{var n=Ue("crypto");if(n.randomFillSync)return u=>n.randomFillSync(u);var s=n.randomBytes;return u=>(u.set(s(u.byteLength)),u)}catch{}he("no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };")},Er=n=>(Er=ca())(n);function cr(){for(var n="",s=!1,u=arguments.length-1;-1<=u&&!s;u--){if(s=0<=u?arguments[u]:y.cwd(),typeof s!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!s)return"";n=s+"/"+n,s=s.charAt(0)==="/"}return n=et(n.split("/").filter(_=>!!_),!s).join("/"),(s?"/":"")+n||"."}var ga=(n,s)=>{function u(D){for(var le=0;le<D.length&&D[le]==="";le++);for(var ke=D.length-1;0<=ke&&D[ke]==="";ke--);return le>ke?[]:D.slice(le,ke-le+1)}n=cr(n).substr(1),s=cr(s).substr(1),n=u(n.split("/")),s=u(s.split("/"));for(var _=Math.min(n.length,s.length),b=_,T=0;T<_;T++)if(n[T]!==s[T]){b=T;break}for(_=[],T=b;T<n.length;T++)_.push("..");return _=_.concat(s.slice(b)),_.join("/")},ba=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,Tr=(n,s)=>{for(var u=s+NaN,_=s;n[_]&&!(_>=u);)++_;if(16<_-s&&n.buffer&&ba)return ba.decode(n.subarray(s,_));for(u="";s<_;){var b=n[s++];if(b&128){var T=n[s++]&63;if((b&224)==192)u+=String.fromCharCode((b&31)<<6|T);else{var D=n[s++]&63;(b&240)==224?b=(b&15)<<12|T<<6|D:((b&248)!=240&&Tn("Invalid UTF-8 leading byte "+Ln(b)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),b=(b&7)<<18|T<<12|D<<6|n[s++]&63),65536>b?u+=String.fromCharCode(b):(b-=65536,u+=String.fromCharCode(55296|b>>10,56320|b&1023))}}else u+=String.fromCharCode(b)}return u},Mr=[],_r=n=>{for(var s=0,u=0;u<n.length;++u){var _=n.charCodeAt(u);127>=_?s++:2047>=_?s+=2:55296<=_&&57343>=_?(s+=4,++u):s+=3}return s},_a=(n,s,u,_)=>{if(re(typeof n=="string",`stringToUTF8Array expects a string (got ${typeof n})`),!(0<_))return 0;var b=u;_=u+_-1;for(var T=0;T<n.length;++T){var D=n.charCodeAt(T);if(55296<=D&&57343>=D){var le=n.charCodeAt(++T);D=65536+((D&1023)<<10)|le&1023}if(127>=D){if(u>=_)break;s[u++]=D}else{if(2047>=D){if(u+1>=_)break;s[u++]=192|D>>6}else{if(65535>=D){if(u+2>=_)break;s[u++]=224|D>>12}else{if(u+3>=_)break;1114111<D&&Tn("Invalid Unicode code point "+Ln(D)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),s[u++]=240|D>>18,s[u++]=128|D>>12&63}s[u++]=128|D>>6&63}s[u++]=128|D&63}}return s[u]=0,u-b};function Qr(n,s){var u=Array(_r(n)+1);return n=_a(n,u,0,u.length),s&&(u.length=n),u}var on=[];function In(n,s){on[n]={input:[],output:[],K:s},Qa(n,On)}var On={open(n){var s=on[n.node.rdev];if(!s)throw new y.g(43);n.tty=s,n.seekable=!1},close(n){n.tty.K.fsync(n.tty)},fsync(n){n.tty.K.fsync(n.tty)},read(n,s,u,_){if(!n.tty||!n.tty.K.ra)throw new y.g(60);for(var b=0,T=0;T<_;T++){try{var D=n.tty.K.ra(n.tty)}catch{throw new y.g(29)}if(D===void 0&&b===0)throw new y.g(6);if(D==null)break;b++,s[u+T]=D}return b&&(n.node.timestamp=Date.now()),b},write(n,s,u,_){if(!n.tty||!n.tty.K.ia)throw new y.g(60);try{for(var b=0;b<_;b++)n.tty.K.ia(n.tty,s[u+b])}catch{throw new y.g(29)}return _&&(n.node.timestamp=Date.now()),b}},Xn={ra(){e:{if(!Mr.length){var n=null;if(B){var s=Buffer.alloc(256),u=0,_=process.stdin.fd;try{u=Re.readSync(_,s)}catch(b){if(b.toString().includes("EOF"))u=0;else throw b}0<u?n=s.slice(0,u).toString("utf-8"):n=null}else typeof window<"u"&&typeof window.prompt=="function"?(n=window.prompt("Input: "),n!==null&&(n+=`
`)):typeof readline=="function"&&(n=readline(),n!==null&&(n+=`
`));if(!n){n=null;break e}Mr=Qr(n,!0)}n=Mr.shift()}return n},ia(n,s){s===null||s===10?(bn(Tr(n.output,0)),n.output=[]):s!=0&&n.output.push(s)},fsync(n){n.output&&0<n.output.length&&(bn(Tr(n.output,0)),n.output=[])},Ia(){return{ab:25856,cb:5,$a:191,bb:35387,Za:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Ja(){return 0},Ka(){return[24,80]}},Ft={ia(n,s){s===null||s===10?(ze(Tr(n.output,0)),n.output=[]):s!=0&&n.output.push(s)},fsync(n){n.output&&0<n.output.length&&(ze(Tr(n.output,0)),n.output=[])}},qt=()=>{he("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")};function Lt(n,s){var u=n.m?n.m.length:0;u>=s||(s=Math.max(s,u*(1048576>u?2:1.125)>>>0),u!=0&&(s=Math.max(s,256)),u=n.m,n.m=new Uint8Array(s),0<n.o&&n.m.set(u.subarray(0,n.o),0))}var De={G:null,s(){return De.createNode(null,"/",16895,0)},createNode(n,s,u,_){if((u&61440)===24576||y.isFIFO(u))throw new y.g(63);return De.G||(De.G={dir:{node:{C:De.h.C,v:De.h.v,lookup:De.h.lookup,J:De.h.J,rename:De.h.rename,unlink:De.h.unlink,rmdir:De.h.rmdir,readdir:De.h.readdir,symlink:De.h.symlink},stream:{D:De.l.D}},file:{node:{C:De.h.C,v:De.h.v},stream:{D:De.l.D,read:De.l.read,write:De.l.write,T:De.l.T,S:De.l.S,V:De.l.V}},link:{node:{C:De.h.C,v:De.h.v,readlink:De.h.readlink},stream:{}},na:{node:{C:De.h.C,v:De.h.v},stream:y.Da}}),u=y.createNode(n,s,u,_),Bt(u.mode)?(u.h=De.G.dir.node,u.l=De.G.dir.stream,u.m={}):y.isFile(u.mode)?(u.h=De.G.file.node,u.l=De.G.file.stream,u.o=0,u.m=null):(u.mode&61440)===40960?(u.h=De.G.link.node,u.l=De.G.link.stream):(u.mode&61440)===8192&&(u.h=De.G.na.node,u.l=De.G.na.stream),u.timestamp=Date.now(),n&&(n.m[s]=u,n.timestamp=u.timestamp),u},lb(n){return n.m?n.m.subarray?n.m.subarray(0,n.o):new Uint8Array(n.m):new Uint8Array(0)},h:{C(n){var s={};return s.dev=(n.mode&61440)===8192?n.id:1,s.ino=n.id,s.mode=n.mode,s.nlink=1,s.uid=0,s.gid=0,s.rdev=n.rdev,Bt(n.mode)?s.size=4096:y.isFile(n.mode)?s.size=n.o:(n.mode&61440)===40960?s.size=n.link.length:s.size=0,s.atime=new Date(n.timestamp),s.mtime=new Date(n.timestamp),s.ctime=new Date(n.timestamp),s.Ba=4096,s.blocks=Math.ceil(s.size/s.Ba),s},v(n,s){if(s.mode!==void 0&&(n.mode=s.mode),s.timestamp!==void 0&&(n.timestamp=s.timestamp),s.size!==void 0&&(s=s.size,n.o!=s))if(s==0)n.m=null,n.o=0;else{var u=n.m;n.m=new Uint8Array(s),u&&n.m.set(u.subarray(0,Math.min(s,n.o))),n.o=s}},lookup(){throw y.da[44]},J(n,s,u,_){return De.createNode(n,s,u,_)},rename(n,s,u){if(Bt(n.mode)){try{var _=Br(s,u)}catch{}if(_)for(var b in _.m)throw new y.g(55)}delete n.parent.m[n.name],n.parent.timestamp=Date.now(),n.name=u,s.m[u]=n,s.timestamp=n.parent.timestamp,n.parent=s},unlink(n,s){delete n.m[s],n.timestamp=Date.now()},rmdir(n,s){var u=Br(n,s),_;for(_ in u.m)throw new y.g(55);delete n.m[s],n.timestamp=Date.now()},readdir(n){var s=[".",".."],u;for(u in n.m)n.m.hasOwnProperty(u)&&s.push(u);return s},symlink(n,s,u){return n=De.createNode(n,s,41471,0),n.link=u,n},readlink(n){if((n.mode&61440)!==40960)throw new y.g(28);return n.link}},l:{read(n,s,u,_,b){var T=n.node.m;if(b>=n.node.o)return 0;if(n=Math.min(n.node.o-b,_),re(0<=n),8<n&&T.subarray)s.set(T.subarray(b,b+n),u);else for(_=0;_<n;_++)s[u+_]=T[b+_];return n},write(n,s,u,_,b,T){if(re(!(s instanceof ArrayBuffer)),s.buffer===rn.buffer&&(T=!1),!_)return 0;if(n=n.node,n.timestamp=Date.now(),s.subarray&&(!n.m||n.m.subarray)){if(T)return re(b===0,"canOwn must imply no weird position inside the file"),n.m=s.subarray(u,u+_),n.o=_;if(n.o===0&&b===0)return n.m=s.slice(u,u+_),n.o=_;if(b+_<=n.o)return n.m.set(s.subarray(u,u+_),b),_}if(Lt(n,b+_),n.m.subarray&&s.subarray)n.m.set(s.subarray(u,u+_),b);else for(T=0;T<_;T++)n.m[b+T]=s[u+T];return n.o=Math.max(n.o,b+_),_},D(n,s,u){if(u===1?s+=n.position:u===2&&y.isFile(n.node.mode)&&(s+=n.node.o),0>s)throw new y.g(28);return s},T(n,s,u){Lt(n.node,s+u),n.node.o=Math.max(n.node.o,s+u)},S(n,s,u,_,b){if(!y.isFile(n.node.mode))throw new y.g(43);if(n=n.node.m,b&2||n.buffer!==rn.buffer){if((0<u||u+s<n.length)&&(n.subarray?n=n.subarray(u,u+s):n=Array.prototype.slice.call(n,u,u+s)),u=!0,s=qt(),!s)throw new y.g(48);rn.set(n,s)}else u=!1,s=n.byteOffset;return{Ra:s,Aa:u}},V(n,s,u,_){return De.l.write(n,s,0,_,u,!1),0}}},fr=(n,s,u)=>{var _=Qe(`al ${n}`);Ve(n,b=>{re(b,`Loading data file "${n}" failed (no arrayBuffer).`),s(new Uint8Array(b)),_&&Dn(_)},()=>{if(u)u();else throw`Loading data file "${n}" failed.`}),_&&mn(_)},er=[],Xa=(n,s,u,_)=>{typeof Browser<"u"&&Browser.R();var b=!1;return er.forEach(T=>{!b&&T.canHandle(s)&&(T.handle(n,s,u,_),b=!0)}),b},Ja=(n,s)=>{var u=0;return n&&(u|=365),s&&(u|=146),u},Yo={0:"Success",1:"Arg list too long",2:"Permission denied",3:"Address already in use",4:"Address not available",5:"Address family not supported by protocol family",6:"No more processes",7:"Socket already connected",8:"Bad file number",9:"Trying to read unreadable message",10:"Mount device busy",11:"Operation canceled",12:"No children",13:"Connection aborted",14:"Connection refused",15:"Connection reset by peer",16:"File locking deadlock error",17:"Destination address required",18:"Math arg out of domain of func",19:"Quota exceeded",20:"File exists",21:"Bad address",22:"File too large",23:"Host is unreachable",24:"Identifier removed",25:"Illegal byte sequence",26:"Connection already in progress",27:"Interrupted system call",28:"Invalid argument",29:"I/O error",30:"Socket is already connected",31:"Is a directory",32:"Too many symbolic links",33:"Too many open files",34:"Too many links",35:"Message too long",36:"Multihop attempted",37:"File or path name too long",38:"Network interface is not configured",39:"Connection reset by network",40:"Network is unreachable",41:"Too many open files in system",42:"No buffer space available",43:"No such device",44:"No such file or directory",45:"Exec format error",46:"No record locks available",47:"The link has been severed",48:"Not enough core",49:"No message of desired type",50:"Protocol not available",51:"No space left on device",52:"Function not implemented",53:"Socket is not connected",54:"Not a directory",55:"Directory not empty",56:"State not recoverable",57:"Socket operation on non-socket",59:"Not a typewriter",60:"No such device or address",61:"Value too large for defined data type",62:"Previous owner died",63:"Not super-user",64:"Broken pipe",65:"Protocol error",66:"Unknown protocol",67:"Protocol wrong type for socket",68:"Math result not representable",69:"Read only file system",70:"Illegal seek",71:"No such process",72:"Stale file handle",73:"Connection timed out",74:"Text file busy",75:"Cross-device link",100:"Device not a stream",101:"Bad font file fmt",102:"Invalid slot",103:"Invalid request code",104:"No anode",105:"Block device required",106:"Channel number out of range",107:"Level 3 halted",108:"Level 3 reset",109:"Link number out of range",110:"Protocol driver not attached",111:"No CSI structure available",112:"Level 2 halted",113:"Invalid exchange",114:"Invalid request descriptor",115:"Exchange full",116:"No data (for no delay io)",117:"Timer expired",118:"Out of streams resources",119:"Machine is not on the network",120:"Package not installed",121:"The object is remote",122:"Advertise error",123:"Srmount error",124:"Communication error on send",125:"Cross mount point (not really error)",126:"Given log. name not unique",127:"f.d. invalid for this operation",128:"Remote address changed",129:"Can   access a needed shared lib",130:"Accessing a corrupted shared lib",131:".lib section in a.out corrupted",132:"Attempting to link in too many libs",133:"Attempting to exec a shared library",135:"Streams pipe error",136:"Too many users",137:"Socket type not supported",138:"Not supported",139:"Protocol family not supported",140:"Can't send after socket shutdown",141:"Too many references",142:"Host is down",148:"No medium (in tape drive)",156:"Level 2 not synchronized"},uo={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},co=n=>n.replace(/\b_Z[\w\d_]+/g,function(s){return Tn("warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling"),s===s?s:s+" ["+s+"]"});function Qa(n,s){y.pa[n]={l:s}}function Bt(n){return(n&61440)===16384}function Br(n,s){var u;if(u=(u=ot(n,"x"))?u:n.h.lookup?0:2)throw new y.g(u,n);for(u=y.F[qe(n.id,s)];u;u=u.N){var _=u.name;if(u.parent.id===n.id&&_===s)return u}return y.lookup(n,s)}function ct(n,s={}){if(n=cr(n),!n)return{path:"",node:null};if(s=Object.assign({ba:!0,ka:0},s),8<s.ka)throw new y.g(32);n=n.split("/").filter(D=>!!D);for(var u=y.root,_="/",b=0;b<n.length;b++){var T=b===n.length-1;if(T&&s.parent)break;if(u=Br(u,n[b]),_=nt(_+"/"+n[b]),u.A&&(!T||T&&s.ba)&&(u=u.A.root),!T||s.B){for(T=0;(u.mode&61440)===40960;)if(u=y.readlink(_),_=cr(Ct(_),u),u=ct(_,{ka:s.ka+1}).node,40<T++)throw new y.g(32)}}return{path:_,node:u}}function fa(n){for(var s;;){if(y.Z(n))return n=n.s.ua,s?n[n.length-1]!=="/"?`${n}/${s}`:n+s:n;s=s?`${n.name}/${s}`:n.name,n=n.parent}}function qe(n,s){for(var u=0,_=0;_<s.length;_++)u=(u<<5)-u+s.charCodeAt(_)|0;return(n+u>>>0)%y.F.length}function We(n){var s=qe(n.parent.id,n.name);n.N=y.F[s],y.F[s]=n}function Sn(n){var s=qe(n.parent.id,n.name);if(y.F[s]===n)y.F[s]=n.N;else for(s=y.F[s];s;){if(s.N===n){s.N=n.N;break}s=s.N}}function zn(n){var s=["r","w","rw"][n&3];return n&512&&(s+="w"),s}function ot(n,s){if(y.ta)return 0;if(!s.includes("r")||n.mode&292){if(s.includes("w")&&!(n.mode&146)||s.includes("x")&&!(n.mode&73))return 2}else return 2;return 0}function Nt(n,s){try{return Br(n,s),20}catch{}return ot(n,"wx")}function Pt(n,s,u){try{var _=Br(n,s)}catch(b){return b.u}if(n=ot(n,"wx"))return n;if(u){if(!Bt(_.mode))return 54;if(y.Z(_)||fa(_)===y.cwd())return 10}else if(Bt(_.mode))return 31;return 0}function pr(){for(var n=0;n<=y.xa;n++)if(!y.streams[n])return n;throw new y.g(33)}function _t(n){if(n=y.qa(n),!n)throw new y.g(8);return n}function mr(n,s=-1){return y.X||(y.X=function(){this.I={}},y.X.prototype={},Object.defineProperties(y.X.prototype,{object:{get(){return this.node},set(u){this.node=u}},flags:{get(){return this.I.flags},set(u){this.I.flags=u}},position:{get(){return this.I.position},set(u){this.I.position=u}}})),n=Object.assign(new y.X,n),s==-1&&(s=pr()),n.fd=s,y.streams[s]=n}function hr(n){var s=[];for(n=[n];n.length;){var u=n.pop();s.push(u),n.push.apply(n,u.U)}return s}function vr(n,s,u){return typeof u>"u"&&(u=s,s=438),y.J(n,s|8192,u)}function Za(){y.g||(y.g=function(n,s){this.name="ErrnoError",this.node=s,this.Sa=function(u){this.u=u;for(var _ in uo)if(uo[_]===u){this.code=_;break}},this.Sa(n),this.message=Yo[n],this.stack&&(Object.defineProperty(this,"stack",{value:Error().stack,writable:!0}),this.stack=co(this.stack))},y.g.prototype=Error(),y.g.prototype.constructor=y.g,[44].forEach(n=>{y.da[n]=new y.g(n),y.da[n].stack="<generic error, no stack>"}))}function pa(n,s){try{var u=ct(n,{B:!s});n=u.path}catch{}var _={Z:!1,exists:!1,error:0,name:null,path:null,object:null,Oa:!1,Qa:null,Pa:null};try{u=ct(n,{parent:!0}),_.Oa=!0,_.Qa=u.path,_.Pa=u.node,_.name=$t(n),u=ct(n,{B:!s}),_.exists=!0,_.path=u.path,_.object=u.node,_.name=u.node.name,_.Z=u.path==="/"}catch(b){_.error=b.u}return _}function ps(n,s,u,_){return n=typeof n=="string"?n:fa(n),s=nt(n+"/"+s),y.create(s,Ja(u,_))}function jt(n){if(!(n.La||n.Ma||n.link||n.m)){if(typeof XMLHttpRequest<"u")throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");if(ne)try{n.m=Qr(ne(n.url),!0),n.o=n.m.length}catch{throw new y.g(29)}else throw Error("Cannot load without read() or XMLHttpRequest.")}}var y={root:null,U:[],pa:{},streams:[],Na:1,F:null,oa:"/",Y:!1,ta:!0,g:null,da:{},Fa:null,W:0,createNode(n,s,u,_){return re(typeof n=="object"),n=new y.wa(n,s,u,_),We(n),n},Z(n){return n===n.parent},isFile(n){return(n&61440)===32768},isFIFO(n){return(n&61440)===4096},isSocket(n){return(n&49152)===49152},xa:4096,qa:n=>y.streams[n],Da:{open(n){n.l=y.Ga(n.node.rdev).l,n.l.open&&n.l.open(n)},D(){throw new y.g(70)}},ha:n=>n>>8,nb:n=>n&255,M:(n,s)=>n<<8|s,Ga:n=>y.pa[n],va(n,s){function u(D){return re(0<y.W),y.W--,s(D)}function _(D){if(D){if(!_.Ea)return _.Ea=!0,u(D)}else++T>=b.length&&u(null)}typeof n=="function"&&(s=n,n=!1),y.W++,1<y.W&&ze(`warning: ${y.W} FS.syncfs operations in flight at once, probably just doing extra work`);var b=hr(y.root.s),T=0;b.forEach(D=>{if(!D.type.va)return _(null);D.type.va(D,n,_)})},s(n,s,u){if(typeof n=="string")throw n;var _=u==="/",b=!u;if(_&&y.root)throw new y.g(10);if(!_&&!b){var T=ct(u,{ba:!1});if(u=T.path,T=T.node,T.A)throw new y.g(10);if(!Bt(T.mode))throw new y.g(54)}return s={type:n,rb:s,ua:u,U:[]},n=n.s(s),n.s=s,s.root=n,_?y.root=n:T&&(T.A=s,T.s&&T.s.U.push(s)),n},xb(n){if(n=ct(n,{ba:!1}),!n.node.A)throw new y.g(28);n=n.node;var s=n.A,u=hr(s);Object.keys(y.F).forEach(_=>{for(_=y.F[_];_;){var b=_.N;u.includes(_.s)&&Sn(_),_=b}}),n.A=null,s=n.s.U.indexOf(s),re(s!==-1),n.s.U.splice(s,1)},lookup(n,s){return n.h.lookup(n,s)},J(n,s,u){var _=ct(n,{parent:!0}).node;if(n=$t(n),!n||n==="."||n==="..")throw new y.g(28);var b=Nt(_,n);if(b)throw new y.g(b);if(!_.h.J)throw new y.g(63);return _.h.J(_,n,s,u)},create(n,s){return y.J(n,(s!==void 0?s:438)&4095|32768,0)},mkdir(n,s){return y.J(n,(s!==void 0?s:511)&1023|16384,0)},ob(n,s){n=n.split("/");for(var u="",_=0;_<n.length;++_)if(n[_]){u+="/"+n[_];try{y.mkdir(u,s)}catch(b){if(b.u!=20)throw b}}},symlink(n,s){if(!cr(n))throw new y.g(44);var u=ct(s,{parent:!0}).node;if(!u)throw new y.g(44);s=$t(s);var _=Nt(u,s);if(_)throw new y.g(_);if(!u.h.symlink)throw new y.g(63);return u.h.symlink(u,s,n)},rename(n,s){var u=Ct(n),_=Ct(s),b=$t(n),T=$t(s),D=ct(n,{parent:!0}),le=D.node;if(D=ct(s,{parent:!0}),D=D.node,!le||!D)throw new y.g(44);if(le.s!==D.s)throw new y.g(75);var ke=Br(le,b);if(n=ga(n,_),n.charAt(0)!==".")throw new y.g(28);if(n=ga(s,u),n.charAt(0)!==".")throw new y.g(55);try{var me=Br(D,T)}catch{}if(ke!==me){if(s=Bt(ke.mode),b=Pt(le,b,s))throw new y.g(b);if(b=me?Pt(D,T,s):Nt(D,T))throw new y.g(b);if(!le.h.rename)throw new y.g(63);if(ke.A||me&&me.A)throw new y.g(10);if(D!==le&&(b=ot(le,"w")))throw new y.g(b);Sn(ke);try{le.h.rename(ke,D,T)}catch(Ae){throw Ae}finally{We(ke)}}},rmdir(n){var s=ct(n,{parent:!0}).node;n=$t(n);var u=Br(s,n),_=Pt(s,n,!0);if(_)throw new y.g(_);if(!s.h.rmdir)throw new y.g(63);if(u.A)throw new y.g(10);s.h.rmdir(s,n),Sn(u)},readdir(n){if(n=ct(n,{B:!0}).node,!n.h.readdir)throw new y.g(54);return n.h.readdir(n)},unlink(n){var s=ct(n,{parent:!0}).node;if(!s)throw new y.g(44);n=$t(n);var u=Br(s,n),_=Pt(s,n,!1);if(_)throw new y.g(_);if(!s.h.unlink)throw new y.g(63);if(u.A)throw new y.g(10);s.h.unlink(s,n),Sn(u)},readlink(n){if(n=ct(n).node,!n)throw new y.g(44);if(!n.h.readlink)throw new y.g(28);return cr(fa(n.parent),n.h.readlink(n))},stat(n,s){if(n=ct(n,{B:!s}).node,!n)throw new y.g(44);if(!n.h.C)throw new y.g(63);return n.h.C(n)},lstat(n){return y.stat(n,!0)},chmod(n,s,u){if(n=typeof n=="string"?ct(n,{B:!u}).node:n,!n.h.v)throw new y.g(63);n.h.v(n,{mode:s&4095|n.mode&-4096,timestamp:Date.now()})},lchmod(n,s){y.chmod(n,s,!0)},fchmod(n,s){n=_t(n),y.chmod(n.node,s)},chown(n,s,u,_){if(n=typeof n=="string"?ct(n,{B:!_}).node:n,!n.h.v)throw new y.g(63);n.h.v(n,{timestamp:Date.now()})},lchown(n,s,u){y.chown(n,s,u,!0)},fchown(n,s,u){n=_t(n),y.chown(n.node,s,u)},truncate(n,s){if(0>s)throw new y.g(28);if(n=typeof n=="string"?ct(n,{B:!0}).node:n,!n.h.v)throw new y.g(63);if(Bt(n.mode))throw new y.g(31);if(!y.isFile(n.mode))throw new y.g(28);var u=ot(n,"w");if(u)throw new y.g(u);n.h.v(n,{size:s,timestamp:Date.now()})},kb(n,s){if(n=_t(n),(n.flags&2097155)===0)throw new y.g(28);y.truncate(n.node,s)},yb(n,s,u){n=ct(n,{B:!0}).node,n.h.v(n,{timestamp:Math.max(s,u)})},open(n,s,u){if(n==="")throw new y.g(44);if(typeof s=="string"){var _={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[s];if(typeof _>"u")throw Error(`Unknown file open mode: ${s}`);s=_}if(u=s&64?(typeof u>"u"?438:u)&4095|32768:0,typeof n=="object")var b=n;else{n=nt(n);try{b=ct(n,{B:!(s&131072)}).node}catch{}}if(_=!1,s&64)if(b){if(s&128)throw new y.g(20)}else b=y.J(n,u,0),_=!0;if(!b)throw new y.g(44);if((b.mode&61440)===8192&&(s&=-513),s&65536&&!Bt(b.mode))throw new y.g(54);if(!_&&(u=b?(b.mode&61440)===40960?32:Bt(b.mode)&&(zn(s)!=="r"||s&512)?31:ot(b,zn(s)):44))throw new y.g(u);return s&512&&!_&&y.truncate(b,0),s&=-131713,b=mr({node:b,path:fa(b),flags:s,seekable:!0,position:0,l:b.l,Xa:[],error:!1}),b.l.open&&b.l.open(b),!d.logReadFiles||s&1||(y.ja||(y.ja={}),n in y.ja||(y.ja[n]=1)),b},close(n){if(n.fd===null)throw new y.g(8);n.ea&&(n.ea=null);try{n.l.close&&n.l.close(n)}catch(s){throw s}finally{y.streams[n.fd]=null}n.fd=null},D(n,s,u){if(n.fd===null)throw new y.g(8);if(!n.seekable||!n.l.D)throw new y.g(70);if(u!=0&&u!=1&&u!=2)throw new y.g(28);return n.position=n.l.D(n,s,u),n.Xa=[],n.position},read(n,s,u,_,b){if(re(0<=u),0>_||0>b)throw new y.g(28);if(n.fd===null)throw new y.g(8);if((n.flags&2097155)===1)throw new y.g(8);if(Bt(n.node.mode))throw new y.g(31);if(!n.l.read)throw new y.g(28);var T=typeof b<"u";if(!T)b=n.position;else if(!n.seekable)throw new y.g(70);return s=n.l.read(n,s,u,_,b),T||(n.position+=s),s},write(n,s,u,_,b,T){if(re(0<=u),0>_||0>b)throw new y.g(28);if(n.fd===null)throw new y.g(8);if((n.flags&2097155)===0)throw new y.g(8);if(Bt(n.node.mode))throw new y.g(31);if(!n.l.write)throw new y.g(28);n.seekable&&n.flags&1024&&y.D(n,0,2);var D=typeof b<"u";if(!D)b=n.position;else if(!n.seekable)throw new y.g(70);return s=n.l.write(n,s,u,_,b,T),D||(n.position+=s),s},T(n,s,u){if(n.fd===null)throw new y.g(8);if(0>s||0>=u)throw new y.g(28);if((n.flags&2097155)===0)throw new y.g(8);if(!y.isFile(n.node.mode)&&!Bt(n.node.mode))throw new y.g(43);if(!n.l.T)throw new y.g(138);n.l.T(n,s,u)},S(n,s,u,_,b){if((_&2)!==0&&(b&2)===0&&(n.flags&2097155)!==2)throw new y.g(2);if((n.flags&2097155)===1)throw new y.g(2);if(!n.l.S)throw new y.g(43);return n.l.S(n,s,u,_,b)},V(n,s,u,_,b){return re(0<=u),n.l.V?n.l.V(n,s,u,_,b):0},qb:()=>0,fa(n,s,u){if(!n.l.fa)throw new y.g(59);return n.l.fa(n,s,u)},readFile(n,s={}){if(s.flags=s.flags||0,s.encoding=s.encoding||"binary",s.encoding!=="utf8"&&s.encoding!=="binary")throw Error(`Invalid encoding type "${s.encoding}"`);var u,_=y.open(n,s.flags);n=y.stat(n).size;var b=new Uint8Array(n);return y.read(_,b,0,n,0),s.encoding==="utf8"?u=Tr(b,0):s.encoding==="binary"&&(u=b),y.close(_),u},writeFile(n,s,u={}){if(u.flags=u.flags||577,n=y.open(n,u.flags,u.mode),typeof s=="string"){var _=new Uint8Array(_r(s)+1);s=_a(s,_,0,_.length),y.write(n,_,0,s,void 0,u.Ca)}else if(ArrayBuffer.isView(s))y.write(n,s,0,s.byteLength,void 0,u.Ca);else throw Error("Unsupported data type");y.close(n)},cwd:()=>y.oa,chdir(n){if(n=ct(n,{B:!0}),n.node===null)throw new y.g(44);if(!Bt(n.node.mode))throw new y.g(54);var s=ot(n.node,"x");if(s)throw new y.g(s);y.oa=n.path},R(n,s,u){re(!y.R.Y,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),y.R.Y=!0,Za(),d.stdin=n||d.stdin,d.stdout=s||d.stdout,d.stderr=u||d.stderr,d.stdin?y.L("/dev","stdin",d.stdin):y.symlink("/dev/tty","/dev/stdin"),d.stdout?y.L("/dev","stdout",null,d.stdout):y.symlink("/dev/tty","/dev/stdout"),d.stderr?y.L("/dev","stderr",null,d.stderr):y.symlink("/dev/tty1","/dev/stderr"),n=y.open("/dev/stdin",0),s=y.open("/dev/stdout",1),u=y.open("/dev/stderr",1),re(n.fd===0,`invalid handle for stdin (${n.fd})`),re(s.fd===1,`invalid handle for stdout (${s.fd})`),re(u.fd===2,`invalid handle for stderr (${u.fd})`)},sb(){y.R.Y=!1,rt(0);for(var n=0;n<y.streams.length;n++){var s=y.streams[n];s&&y.close(s)}},jb(n,s){return n=pa(n,s),n.exists?n.object:null},hb(n,s){for(n=typeof n=="string"?n:fa(n),s=s.split("/").reverse();s.length;){var u=s.pop();if(u){var _=nt(n+"/"+u);try{y.mkdir(_)}catch{}n=_}}return _},L(n,s,u,_){n=qr(typeof n=="string"?n:fa(n),s),s=Ja(!!u,!!_),y.L.ha||(y.L.ha=64);var b=y.M(y.L.ha++,0);return Qa(b,{open(T){T.seekable=!1},close(){_&&_.buffer&&_.buffer.length&&_(10)},read(T,D,le,ke){for(var me=0,Ae=0;Ae<ke;Ae++){try{var ge=u()}catch{throw new y.g(29)}if(ge===void 0&&me===0)throw new y.g(6);if(ge==null)break;me++,D[le+Ae]=ge}return me&&(T.node.timestamp=Date.now()),me},write(T,D,le,ke){for(var me=0;me<ke;me++)try{_(D[le+me])}catch{throw new y.g(29)}return ke&&(T.node.timestamp=Date.now()),me}}),vr(n,s,b)},fb(n,s,u,_,b){function T(){this.ga=!1,this.I=[]}function D(ge,ln,L,Ie,Be){if(ge=ge.node.m,Be>=ge.length)return 0;if(Ie=Math.min(ge.length-Be,Ie),re(0<=Ie),ge.slice)for(var un=0;un<Ie;un++)ln[L+un]=ge[Be+un];else for(un=0;un<Ie;un++)ln[L+un]=ge.get(Be+un);return Ie}if(T.prototype.get=function(ge){if(!(ge>this.length-1||0>ge)){var ln=ge%this.chunkSize;return this.sa(ge/this.chunkSize|0)[ln]}},T.prototype.Ha=function(ge){this.sa=ge},T.prototype.ma=function(){var ge=new XMLHttpRequest;if(ge.open("HEAD",u,!1),ge.send(null),!(200<=ge.status&&300>ge.status||ge.status===304))throw Error("Couldn't load "+u+". Status: "+ge.status);var ln=Number(ge.getResponseHeader("Content-length")),L,Ie=(L=ge.getResponseHeader("Accept-Ranges"))&&L==="bytes";ge=(L=ge.getResponseHeader("Content-Encoding"))&&L==="gzip";var Be=1048576;Ie||(Be=ln);var un=this;un.Ha(Ot=>{var Vr=Ot*Be,Yr=(Ot+1)*Be-1;if(Yr=Math.min(Yr,ln-1),typeof un.I[Ot]>"u"){var Ko=un.I;if(Vr>Yr)throw Error("invalid range ("+Vr+", "+Yr+") or no bytes requested!");if(Yr>ln-1)throw Error("only "+ln+" bytes available! programmer error!");var br=new XMLHttpRequest;if(br.open("GET",u,!1),ln!==Be&&br.setRequestHeader("Range","bytes="+Vr+"-"+Yr),br.responseType="arraybuffer",br.overrideMimeType&&br.overrideMimeType("text/plain; charset=x-user-defined"),br.send(null),!(200<=br.status&&300>br.status||br.status===304))throw Error("Couldn't load "+u+". Status: "+br.status);Vr=br.response!==void 0?new Uint8Array(br.response||[]):Qr(br.responseText||"",!0),Ko[Ot]=Vr}if(typeof un.I[Ot]>"u")throw Error("doXHR failed!");return un.I[Ot]}),(ge||!ln)&&(Be=ln=1,Be=ln=this.sa(0).length,bn("LazyFiles on gzip forces download of the whole file when length is accessed")),this.za=ln,this.ya=Be,this.ga=!0},typeof XMLHttpRequest<"u"){if(!we)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var le=new T;Object.defineProperties(le,{length:{get:function(){return this.ga||this.ma(),this.za}},chunkSize:{get:function(){return this.ga||this.ma(),this.ya}}});var ke=void 0}else ke=u,le=void 0;var me=ps(n,s,_,b);le?me.m=le:ke&&(me.m=null,me.url=ke),Object.defineProperties(me,{o:{get:function(){return this.m.length}}});var Ae={};return Object.keys(me.l).forEach(ge=>{var ln=me.l[ge];Ae[ge]=function(){return jt(me),ln.apply(null,arguments)}}),Ae.read=(ge,ln,L,Ie,Be)=>(jt(me),D(ge,ln,L,Ie,Be)),Ae.S=(ge,ln,L)=>{jt(me);var Ie=qt();if(!Ie)throw new y.g(48);return D(ge,rn,Ie,ln,L),{Ra:Ie,Aa:!0}},me.l=Ae,me},Ya(){he("FS.absolutePath has been removed; use PATH_FS.resolve instead")},eb(){he("FS.createFolder has been removed; use FS.mkdir instead")},gb(){he("FS.createLink has been removed; use FS.symlink instead")},mb(){he("FS.joinPath has been removed; use PATH.join instead")},pb(){he("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},vb(){he("FS.standardizePath has been removed; use PATH.normalize instead")}},ht=n=>(re(typeof n=="number",`UTF8ToString expects a number (got ${typeof n})`),n?Tr(Wn,n):"");function nr(n,s){if(s.charAt(0)==="/")return s;if(n=n===-100?y.cwd():_t(n).path,s.length==0)throw new y.g(44);return nt(n+"/"+s)}var Gt=void 0;function kn(){re(Gt!=null);var n=_e[+Gt>>2];return Gt+=4,n}var lt=(n,s,u)=>(re(typeof u=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),_a(n,Wn,s,u)),Un=n=>n%4===0&&(n%100!==0||n%400===0),Et=[0,31,60,91,121,152,182,213,244,274,305,335],It=[0,31,59,90,120,151,181,212,243,273,304,334],vt=n=>{var s=_r(n)+1,u=ut(s);return u&&lt(n,u,s),u},st={},Rr=()=>{if(!Vt){var n={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:N||"./this.program"},s;for(s in st)st[s]===void 0?delete n[s]:n[s]=st[s];var u=[];for(s in n)u.push(`${s}=${n[s]}`);Vt=u}return Vt},Vt,Ar=[31,29,31,30,31,30,31,31,30,31,30,31],gt=[31,28,31,30,31,30,31,31,30,31,30,31],ft=(n,s)=>{re(0<=n.length,"writeArrayToMemory array must have a length (should be an array or typed array)"),rn.set(n,s)},bt=[],tt,jr=n=>{var s=bt[n];return s||(n>=bt.length&&(bt.length=n+1),bt[n]=s=tt.get(n)),re(tt.get(n)==s,"JavaScript-side Wasm function table mirror is out of date!"),s},Gr=n=>{var s=d["_"+n];return re(s,"Cannot call unknown function "+n+", make sure it is exported"),s},gr,Tt=[];function Vn(n,s,u,_){n||(n=this),this.parent=n,this.s=n.s,this.A=null,this.id=y.Na++,this.name=s,this.mode=u,this.h={},this.l={},this.rdev=_}Object.defineProperties(Vn.prototype,{read:{get:function(){return(this.mode&365)===365},set:function(n){n?this.mode|=365:this.mode&=-366}},write:{get:function(){return(this.mode&146)===146},set:function(n){n?this.mode|=146:this.mode&=-147}},Ma:{get:function(){return Bt(this.mode)}},La:{get:function(){return(this.mode&61440)===8192}}}),y.wa=Vn,y.ib=(n,s,u,_,b,T,D,le,ke,me)=>{function Ae(L){function Ie(Be){if(me&&me(),!le){var un=n,Ot=s;if(un&&(un=typeof un=="string"?un:fa(un),Ot=s?nt(un+"/"+s):un),un=Ja(_,b),Ot=y.create(Ot,un),Be){if(typeof Be=="string"){for(var Vr=Array(Be.length),Yr=0,Ko=Be.length;Yr<Ko;++Yr)Vr[Yr]=Be.charCodeAt(Yr);Be=Vr}y.chmod(Ot,un|146),Vr=y.open(Ot,577),y.write(Vr,Be,0,Be.length,0,ke),y.close(Vr),y.chmod(Ot,un)}}T&&T(),Dn(ln)}Xa(L,ge,Ie,()=>{D&&D(),Dn(ln)})||Ie(L)}var ge=s?cr(nt(n+"/"+s)):n,ln=Qe(`cp ${ge}`);mn(ln),typeof u=="string"?fr(u,L=>Ae(L),D):Ae(u)},Za(),y.F=Array(4096),y.s(De,{},"/"),y.mkdir("/tmp"),y.mkdir("/home"),y.mkdir("/home/web_user"),(function(){y.mkdir("/dev"),Qa(y.M(1,3),{read:()=>0,write:(_,b,T,D)=>D}),vr("/dev/null",y.M(1,3)),In(y.M(5,0),Xn),In(y.M(6,0),Ft),vr("/dev/tty",y.M(5,0)),vr("/dev/tty1",y.M(6,0));var n=new Uint8Array(1024),s=0,u=()=>(s===0&&(s=Er(n).byteLength),n[--s]);y.L("/dev","random",u),y.L("/dev","urandom",u),y.mkdir("/dev/shm"),y.mkdir("/dev/shm/tmp")})(),(function(){y.mkdir("/proc");var n=y.mkdir("/proc/self");y.mkdir("/proc/self/fd"),y.s({s(){var s=y.createNode(n,"fd",16895,73);return s.h={lookup(u,_){var b=_t(+_);return u={parent:null,s:{ua:"fake"},h:{readlink:()=>b.path}},u.parent=u}},s}},{},"/proc/self/fd")})(),y.Fa={MEMFS:De};var Nn={__syscall_dup3:function(n,s,u){try{var _=_t(n);if(re(!u),_.fd===s)return-28;var b=y.qa(s);return b&&y.close(b),mr(_,s).fd}catch(T){if(typeof y>"u"||T.name!=="ErrnoError")throw T;return-T.u}},__syscall_fcntl64:function(n,s,u){Gt=u;try{var _=_t(n);switch(s){case 0:var b=kn();if(0>b)return-28;for(;y.streams[b];)b++;return mr(_,b).fd;case 1:case 2:return 0;case 3:return _.flags;case 4:return b=kn(),_.flags|=b,0;case 5:return b=kn(),An[b+0>>1]=2,0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return _e[it()>>2]=28,-1;default:return-28}}catch(T){if(typeof y>"u"||T.name!=="ErrnoError")throw T;return-T.u}},__syscall_ioctl:function(n,s,u){Gt=u;try{var _=_t(n);switch(s){case 21509:return _.tty?0:-59;case 21505:if(!_.tty)return-59;if(_.tty.K.Ia){n=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var b=kn();_e[b>>2]=25856,_e[b+4>>2]=5,_e[b+8>>2]=191,_e[b+12>>2]=35387;for(var T=0;32>T;T++)rn[b+T+17>>0]=n[T]||0}return 0;case 21510:case 21511:case 21512:return _.tty?0:-59;case 21506:case 21507:case 21508:if(!_.tty)return-59;if(_.tty.K.Ja)for(b=kn(),n=[],T=0;32>T;T++)n.push(rn[b+T+17>>0]);return 0;case 21519:return _.tty?(b=kn(),_e[b>>2]=0):-59;case 21520:return _.tty?-28:-59;case 21531:return b=kn(),y.fa(_,s,b);case 21523:return _.tty?(_.tty.K.Ka&&(T=[24,80],b=kn(),An[b>>1]=T[0],An[b+2>>1]=T[1]),0):-59;case 21524:return _.tty?0:-59;case 21515:return _.tty?0:-59;default:return-28}}catch(D){if(typeof y>"u"||D.name!=="ErrnoError")throw D;return-D.u}},__syscall_openat:function(n,s,u,_){Gt=_;try{s=ht(s),s=nr(n,s);var b=_?kn():0;return y.open(s,u,b).fd}catch(T){if(typeof y>"u"||T.name!=="ErrnoError")throw T;return-T.u}},__syscall_readlinkat:function(n,s,u,_){try{if(s=ht(s),s=nr(n,s),0>=_)return-28;var b=y.readlink(s),T=Math.min(_,_r(b)),D=rn[u+T];return lt(b,u,_+1),rn[u+T]=D,T}catch(le){if(typeof y>"u"||le.name!=="ErrnoError")throw le;return-le.u}},__syscall_renameat:function(n,s,u,_){try{return s=ht(s),_=ht(_),s=nr(n,s),_=nr(u,_),y.rename(s,_),0}catch(b){if(typeof y>"u"||b.name!=="ErrnoError")throw b;return-b.u}},__syscall_rmdir:function(n){try{return n=ht(n),y.rmdir(n),0}catch(s){if(typeof y>"u"||s.name!=="ErrnoError")throw s;return-s.u}},__syscall_unlinkat:function(n,s,u){try{return s=ht(s),s=nr(n,s),u===0?y.unlink(s):u===512?y.rmdir(s):he("Invalid flags passed to unlinkat"),0}catch(_){if(typeof y>"u"||_.name!=="ErrnoError")throw _;return-_.u}},_emscripten_get_now_is_monotonic:()=>1,_emscripten_throw_longjmp:()=>{throw 1/0},_gmtime_js:function(n,s){n=-9007199254740992>n||9007199254740992<n?NaN:Number(n),n=new Date(1e3*n),_e[s>>2]=n.getUTCSeconds(),_e[s+4>>2]=n.getUTCMinutes(),_e[s+8>>2]=n.getUTCHours(),_e[s+12>>2]=n.getUTCDate(),_e[s+16>>2]=n.getUTCMonth(),_e[s+20>>2]=n.getUTCFullYear()-1900,_e[s+24>>2]=n.getUTCDay(),_e[s+28>>2]=(n.getTime()-Date.UTC(n.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(n,s){n=-9007199254740992>n||9007199254740992<n?NaN:Number(n),n=new Date(1e3*n),_e[s>>2]=n.getSeconds(),_e[s+4>>2]=n.getMinutes(),_e[s+8>>2]=n.getHours(),_e[s+12>>2]=n.getDate(),_e[s+16>>2]=n.getMonth(),_e[s+20>>2]=n.getFullYear()-1900,_e[s+24>>2]=n.getDay(),_e[s+28>>2]=(Un(n.getFullYear())?Et:It)[n.getMonth()]+n.getDate()-1|0,_e[s+36>>2]=-(60*n.getTimezoneOffset());var u=new Date(n.getFullYear(),6,1).getTimezoneOffset(),_=new Date(n.getFullYear(),0,1).getTimezoneOffset();_e[s+32>>2]=(u!=_&&n.getTimezoneOffset()==Math.min(_,u))|0},_mktime_js:function(n){var s=new Date(_e[n+20>>2]+1900,_e[n+16>>2],_e[n+12>>2],_e[n+8>>2],_e[n+4>>2],_e[n>>2],0),u=_e[n+32>>2],_=s.getTimezoneOffset(),b=new Date(s.getFullYear(),6,1).getTimezoneOffset(),T=new Date(s.getFullYear(),0,1).getTimezoneOffset(),D=Math.min(T,b);return 0>u?_e[n+32>>2]=+(b!=T&&D==_):0<u!=(D==_)&&(b=Math.max(T,b),s.setTime(s.getTime()+6e4*((0<u?D:b)-_))),_e[n+24>>2]=s.getDay(),_e[n+28>>2]=(Un(s.getFullYear())?Et:It)[s.getMonth()]+s.getDate()-1|0,_e[n>>2]=s.getSeconds(),_e[n+4>>2]=s.getMinutes(),_e[n+8>>2]=s.getHours(),_e[n+12>>2]=s.getDate(),_e[n+16>>2]=s.getMonth(),_e[n+20>>2]=s.getYear(),n=s.getTime(),isNaN(n)?(_e[it()>>2]=61,n=-1):n/=1e3,BigInt(n)},_tzset_js:(n,s,u)=>{function _(ke){return(ke=ke.toTimeString().match(/\(([A-Za-z ]+)\)$/))?ke[1]:"GMT"}var b=new Date().getFullYear(),T=new Date(b,0,1),D=new Date(b,6,1);b=T.getTimezoneOffset();var le=D.getTimezoneOffset();en[n>>2]=60*Math.max(b,le),_e[s>>2]=+(b!=le),n=_(T),s=_(D),n=vt(n),s=vt(s),le<b?(en[u>>2]=n,en[u+4>>2]=s):(en[u>>2]=s,en[u+4>>2]=n)},abort:()=>{he("native code called abort()")},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_resize_heap:n=>{var s=Wn.length;if(n>>>=0,re(n>s),2147483648<n)return ze(`Cannot enlarge memory, requested ${n} bytes, but the limit is ${2147483648} bytes!`),!1;for(var u=1;4>=u;u*=2){var _=s*(1+.2/u);_=Math.min(_,n+100663296);var b=Math;_=Math.max(n,_),b=b.min.call(b,2147483648,_+(65536-_%65536)%65536);e:{_=b;var T=Kn.buffer,D=(_-T.byteLength+65535)/65536;try{Kn.grow(D),ue();var le=1;break e}catch(ke){ze(`growMemory: Attempted to grow heap from ${T.byteLength} bytes to ${_} bytes, but got error: ${ke}`)}le=void 0}if(le)return!0}return ze(`Failed to grow the heap from ${s} bytes to ${b} bytes, not enough memory!`),!1},environ_get:(n,s)=>{var u=0;return Rr().forEach((_,b)=>{var T=s+u;for(b=en[n+4*b>>2]=T,T=0;T<_.length;++T)re(_.charCodeAt(T)===(_.charCodeAt(T)&255)),rn[b++>>0]=_.charCodeAt(T);rn[b>>0]=0,u+=_.length+1}),0},environ_sizes_get:(n,s)=>{var u=Rr();en[n>>2]=u.length;var _=0;return u.forEach(b=>_+=b.length+1),en[s>>2]=_,0},exit:n=>{fo(),Hn=!0,ae(n,new sn(n))},fd_close:function(n){try{var s=_t(n);return y.close(s),0}catch(u){if(typeof y>"u"||u.name!=="ErrnoError")throw u;return u.u}},fd_read:function(n,s,u,_){try{e:{var b=_t(n);n=s;for(var T,D=s=0;D<u;D++){var le=en[n>>2],ke=en[n+4>>2];n+=8;var me=y.read(b,rn,le,ke,T);if(0>me){var Ae=-1;break e}if(s+=me,me<ke)break;typeof T<"u"&&(T+=me)}Ae=s}return en[_>>2]=Ae,0}catch(ge){if(typeof y>"u"||ge.name!=="ErrnoError")throw ge;return ge.u}},fd_seek:function(n,s,u,_){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s);try{if(isNaN(s))return 61;var b=_t(n);return y.D(b,s,u),K[_>>3]=BigInt(b.position),b.ea&&s===0&&u===0&&(b.ea=null),0}catch(T){if(typeof y>"u"||T.name!=="ErrnoError")throw T;return T.u}},fd_write:function(n,s,u,_){try{e:{var b=_t(n);n=s;for(var T,D=s=0;D<u;D++){var le=en[n>>2],ke=en[n+4>>2];n+=8;var me=y.write(b,rn,le,ke,T);if(0>me){var Ae=-1;break e}s+=me,typeof T<"u"&&(T+=me)}Ae=s}return en[_>>2]=Ae,0}catch(ge){if(typeof y>"u"||ge.name!=="ErrnoError")throw ge;return ge.u}},invoke_vii:Ir,strftime:(n,s,u,_)=>{function b(L,Ie,Be){for(L=typeof L=="number"?L.toString():L||"";L.length<Ie;)L=Be[0]+L;return L}function T(L,Ie){return b(L,Ie,"0")}function D(L,Ie){function Be(Ot){return 0>Ot?-1:0<Ot?1:0}var un;return(un=Be(L.getFullYear()-Ie.getFullYear()))===0&&(un=Be(L.getMonth()-Ie.getMonth()))===0&&(un=Be(L.getDate()-Ie.getDate())),un}function le(L){switch(L.getDay()){case 0:return new Date(L.getFullYear()-1,11,29);case 1:return L;case 2:return new Date(L.getFullYear(),0,3);case 3:return new Date(L.getFullYear(),0,2);case 4:return new Date(L.getFullYear(),0,1);case 5:return new Date(L.getFullYear()-1,11,31);case 6:return new Date(L.getFullYear()-1,11,30)}}function ke(L){var Ie=L.O;for(L=new Date(new Date(L.P+1900,0,1).getTime());0<Ie;){var Be=L.getMonth(),un=(Un(L.getFullYear())?Ar:gt)[Be];if(Ie>un-L.getDate())Ie-=un-L.getDate()+1,L.setDate(1),11>Be?L.setMonth(Be+1):(L.setMonth(0),L.setFullYear(L.getFullYear()+1));else{L.setDate(L.getDate()+Ie);break}}return Be=new Date(L.getFullYear()+1,0,4),Ie=le(new Date(L.getFullYear(),0,4)),Be=le(Be),0>=D(Ie,L)?0>=D(Be,L)?L.getFullYear()+1:L.getFullYear():L.getFullYear()-1}var me=en[_+40>>2];_={Va:_e[_>>2],Ua:_e[_+4>>2],$:_e[_+8>>2],la:_e[_+12>>2],aa:_e[_+16>>2],P:_e[_+20>>2],H:_e[_+24>>2],O:_e[_+28>>2],wb:_e[_+32>>2],Ta:_e[_+36>>2],Wa:me?ht(me):""},u=ht(u),me={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var Ae in me)u=u.replace(new RegExp(Ae,"g"),me[Ae]);var ge="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),ln="January February March April May June July August September October November December".split(" ");me={"%a":L=>ge[L.H].substring(0,3),"%A":L=>ge[L.H],"%b":L=>ln[L.aa].substring(0,3),"%B":L=>ln[L.aa],"%C":L=>T((L.P+1900)/100|0,2),"%d":L=>T(L.la,2),"%e":L=>b(L.la,2," "),"%g":L=>ke(L).toString().substring(2),"%G":L=>ke(L),"%H":L=>T(L.$,2),"%I":L=>(L=L.$,L==0?L=12:12<L&&(L-=12),T(L,2)),"%j":L=>{for(var Ie=0,Be=0;Be<=L.aa-1;Ie+=(Un(L.P+1900)?Ar:gt)[Be++]);return T(L.la+Ie,3)},"%m":L=>T(L.aa+1,2),"%M":L=>T(L.Ua,2),"%n":()=>`
`,"%p":L=>0<=L.$&&12>L.$?"AM":"PM","%S":L=>T(L.Va,2),"%t":()=>"	","%u":L=>L.H||7,"%U":L=>T(Math.floor((L.O+7-L.H)/7),2),"%V":L=>{var Ie=Math.floor((L.O+7-(L.H+6)%7)/7);if(2>=(L.H+371-L.O-2)%7&&Ie++,Ie)Ie==53&&(Be=(L.H+371-L.O)%7,Be==4||Be==3&&Un(L.P)||(Ie=1));else{Ie=52;var Be=(L.H+7-L.O-1)%7;(Be==4||Be==5&&Un(L.P%400-1))&&Ie++}return T(Ie,2)},"%w":L=>L.H,"%W":L=>T(Math.floor((L.O+7-(L.H+6)%7)/7),2),"%y":L=>(L.P+1900).toString().substring(2),"%Y":L=>L.P+1900,"%z":L=>{L=L.Ta;var Ie=0<=L;return L=Math.abs(L)/60,(Ie?"+":"-")+("0000"+(L/60*100+L%60)).slice(-4)},"%Z":L=>L.Wa,"%%":()=>"%"},u=u.replace(/%%/g,"\0\0");for(Ae in me)u.includes(Ae)&&(u=u.replace(new RegExp(Ae,"g"),me[Ae](_)));return u=u.replace(/\0\0/g,"%"),Ae=Qr(u,!1),Ae.length>s?0:(ft(Ae,n),Ae.length-1)},system:n=>{if(B){if(!n)return 1;if(n=ht(n),!n.length)return 0;n=Ue("child_process").ub(n,[],{tb:!0,stdio:"inherit"});var s=(u,_)=>u<<8|_;return n.status===null?s(0,(u=>{switch(u){case"SIGHUP":return 1;case"SIGQUIT":return 3;case"SIGFPE":return 8;case"SIGKILL":return 9;case"SIGALRM":return 14;case"SIGTERM":return 15}return 2})(n.signal)):n.status<<8|0}return n?(_e[it()>>2]=52,-1):0}},wn=(function(){var n={env:Nn,wasi_snapshot_preview1:Nn};mn("wasm-instantiate");var s=d;return Ht(n,function(u){re(d===s,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),s=null,wn=u.instance.exports,Kn=wn.memory,re(Kn,"memory not found in wasm exports"),ue(),tt=wn.__indirect_function_table,re(tt,"table not found in wasm exports"),yn.unshift(wn.__wasm_call_ctors),Dn("wasm-instantiate")}).catch(S),{}})();d._lua_checkstack=E("lua_checkstack"),d._lua_xmove=E("lua_xmove"),d._lua_atpanic=E("lua_atpanic"),d._lua_version=E("lua_version"),d._lua_absindex=E("lua_absindex"),d._lua_gettop=E("lua_gettop"),d._lua_settop=E("lua_settop"),d._lua_closeslot=E("lua_closeslot"),d._lua_rotate=E("lua_rotate"),d._lua_copy=E("lua_copy"),d._lua_pushvalue=E("lua_pushvalue"),d._lua_type=E("lua_type"),d._lua_typename=E("lua_typename"),d._lua_iscfunction=E("lua_iscfunction"),d._lua_isinteger=E("lua_isinteger"),d._lua_isnumber=E("lua_isnumber"),d._lua_isstring=E("lua_isstring"),d._lua_isuserdata=E("lua_isuserdata"),d._lua_rawequal=E("lua_rawequal"),d._lua_arith=E("lua_arith"),d._lua_compare=E("lua_compare"),d._lua_stringtonumber=E("lua_stringtonumber"),d._lua_tonumberx=E("lua_tonumberx"),d._lua_tointegerx=E("lua_tointegerx"),d._lua_toboolean=E("lua_toboolean"),d._lua_tolstring=E("lua_tolstring"),d._lua_rawlen=E("lua_rawlen"),d._lua_tocfunction=E("lua_tocfunction"),d._lua_touserdata=E("lua_touserdata"),d._lua_tothread=E("lua_tothread"),d._lua_topointer=E("lua_topointer"),d._lua_pushnil=E("lua_pushnil"),d._lua_pushnumber=E("lua_pushnumber"),d._lua_pushinteger=E("lua_pushinteger"),d._lua_pushlstring=E("lua_pushlstring"),d._lua_pushstring=E("lua_pushstring"),d._lua_pushcclosure=E("lua_pushcclosure"),d._lua_pushboolean=E("lua_pushboolean"),d._lua_pushlightuserdata=E("lua_pushlightuserdata"),d._lua_pushthread=E("lua_pushthread"),d._lua_getglobal=E("lua_getglobal"),d._lua_gettable=E("lua_gettable"),d._lua_getfield=E("lua_getfield"),d._lua_geti=E("lua_geti"),d._lua_rawget=E("lua_rawget"),d._lua_rawgeti=E("lua_rawgeti"),d._lua_rawgetp=E("lua_rawgetp"),d._lua_createtable=E("lua_createtable"),d._lua_getmetatable=E("lua_getmetatable"),d._lua_getiuservalue=E("lua_getiuservalue"),d._lua_setglobal=E("lua_setglobal"),d._lua_settable=E("lua_settable"),d._lua_setfield=E("lua_setfield"),d._lua_seti=E("lua_seti"),d._lua_rawset=E("lua_rawset"),d._lua_rawsetp=E("lua_rawsetp"),d._lua_rawseti=E("lua_rawseti"),d._lua_setmetatable=E("lua_setmetatable"),d._lua_setiuservalue=E("lua_setiuservalue"),d._lua_callk=E("lua_callk"),d._lua_pcallk=E("lua_pcallk"),d._lua_load=E("lua_load"),d._lua_dump=E("lua_dump"),d._lua_status=E("lua_status"),d._lua_error=E("lua_error"),d._lua_next=E("lua_next"),d._lua_toclose=E("lua_toclose"),d._lua_concat=E("lua_concat"),d._lua_len=E("lua_len"),d._lua_getallocf=E("lua_getallocf"),d._lua_setallocf=E("lua_setallocf"),d._lua_setwarnf=E("lua_setwarnf"),d._lua_warning=E("lua_warning"),d._lua_newuserdatauv=E("lua_newuserdatauv"),d._lua_getupvalue=E("lua_getupvalue"),d._lua_setupvalue=E("lua_setupvalue"),d._lua_upvalueid=E("lua_upvalueid"),d._lua_upvaluejoin=E("lua_upvaluejoin"),d._luaL_traceback=E("luaL_traceback"),d._lua_getstack=E("lua_getstack"),d._lua_getinfo=E("lua_getinfo"),d._luaL_buffinit=E("luaL_buffinit"),d._luaL_addstring=E("luaL_addstring"),d._luaL_prepbuffsize=E("luaL_prepbuffsize"),d._luaL_addvalue=E("luaL_addvalue"),d._luaL_pushresult=E("luaL_pushresult"),d._luaL_argerror=E("luaL_argerror"),d._luaL_typeerror=E("luaL_typeerror"),d._luaL_getmetafield=E("luaL_getmetafield"),d._luaL_where=E("luaL_where"),d._luaL_fileresult=E("luaL_fileresult");var it=E("__errno_location");d._luaL_execresult=E("luaL_execresult"),d._luaL_newmetatable=E("luaL_newmetatable"),d._luaL_setmetatable=E("luaL_setmetatable"),d._luaL_testudata=E("luaL_testudata"),d._luaL_checkudata=E("luaL_checkudata"),d._luaL_optlstring=E("luaL_optlstring"),d._luaL_checklstring=E("luaL_checklstring"),d._luaL_checkstack=E("luaL_checkstack"),d._luaL_checktype=E("luaL_checktype"),d._luaL_checkany=E("luaL_checkany"),d._luaL_checknumber=E("luaL_checknumber"),d._luaL_optnumber=E("luaL_optnumber"),d._luaL_checkinteger=E("luaL_checkinteger"),d._luaL_optinteger=E("luaL_optinteger"),d._luaL_setfuncs=E("luaL_setfuncs"),d._luaL_addlstring=E("luaL_addlstring"),d._luaL_pushresultsize=E("luaL_pushresultsize"),d._luaL_buffinitsize=E("luaL_buffinitsize"),d._luaL_ref=E("luaL_ref"),d._luaL_unref=E("luaL_unref"),d._luaL_loadfilex=E("luaL_loadfilex"),d._luaL_loadbufferx=E("luaL_loadbufferx"),d._luaL_loadstring=E("luaL_loadstring"),d._luaL_callmeta=E("luaL_callmeta"),d._luaL_len=E("luaL_len"),d._luaL_tolstring=E("luaL_tolstring"),d._luaL_getsubtable=E("luaL_getsubtable"),d._luaL_requiref=E("luaL_requiref"),d._luaL_addgsub=E("luaL_addgsub"),d._luaL_gsub=E("luaL_gsub"),d._luaL_newstate=E("luaL_newstate"),d._lua_newstate=E("lua_newstate"),d._free=E("free"),d._realloc=E("realloc");var rt=d._fflush=E("fflush");d._luaL_checkversion_=E("luaL_checkversion_"),d._luaopen_base=E("luaopen_base"),d._luaopen_coroutine=E("luaopen_coroutine"),d._lua_newthread=E("lua_newthread"),d._lua_yieldk=E("lua_yieldk"),d._lua_isyieldable=E("lua_isyieldable"),d._lua_resetthread=E("lua_resetthread"),d._lua_resume=E("lua_resume"),d._luaopen_debug=E("luaopen_debug"),d._lua_gethookmask=E("lua_gethookmask"),d._lua_gethook=E("lua_gethook"),d._lua_gethookcount=E("lua_gethookcount"),d._lua_getlocal=E("lua_getlocal"),d._lua_sethook=E("lua_sethook"),d._lua_setlocal=E("lua_setlocal"),d._lua_setcstacklimit=E("lua_setcstacklimit");var ut=d._malloc=E("malloc");d._luaL_openlibs=E("luaL_openlibs"),d._luaopen_package=E("luaopen_package"),d._luaopen_table=E("luaopen_table"),d._luaopen_io=E("luaopen_io"),d._luaopen_os=E("luaopen_os"),d._luaopen_string=E("luaopen_string"),d._luaopen_math=E("luaopen_math"),d._luaopen_utf8=E("luaopen_utf8"),d._lua_close=E("lua_close");var Mt=E("setThrew"),Dt=()=>(Dt=wn.emscripten_stack_init)(),dt=()=>(dt=wn.emscripten_stack_get_end)(),Yt=E("stackSave"),lr=E("stackRestore"),Lr=E("stackAlloc");function Ir(n,s,u){var _=Yt();try{jr(n)(s,u)}catch(b){if(lr(_),b!==b+0)throw b;Mt(1,0)}}d.ENV=st,d.ccall=(n,s,u,_)=>{var b={string:me=>{var Ae=0;if(me!=null&&me!==0){Ae=_r(me)+1;var ge=Lr(Ae);lt(me,ge,Ae),Ae=ge}return Ae},array:me=>{var Ae=Lr(me.length);return ft(me,Ae),Ae}};n=Gr(n);var T=[],D=0;if(re(s!=="array",'Return type should not be "array".'),_)for(var le=0;le<_.length;le++){var ke=b[u[le]];ke?(D===0&&(D=Yt()),T[le]=ke(_[le])):T[le]=_[le]}return u=n.apply(null,T),u=(function(me){return D!==0&&lr(D),s==="string"?ht(me):s==="boolean"?!!me:me})(u)},d.addFunction=(n,s)=>{if(re(typeof n<"u"),!gr){gr=new WeakMap;var u=tt.length;if(gr)for(var _=0;_<0+u;_++){var b=jr(_);b&&gr.set(b,_)}}if(u=gr.get(n)||0)return u;if(Tt.length)u=Tt.pop();else{try{tt.grow(1)}catch(le){throw le instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":le}u=tt.length-1}try{_=u,tt.set(_,n),bt[_]=tt.get(_)}catch(le){if(!(le instanceof TypeError))throw le;if(re(typeof s<"u","Missing signature argument to addFunction: "+n),typeof WebAssembly.Function=="function"){_=WebAssembly.Function,b={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"};for(var T={parameters:[],results:s[0]=="v"?[]:[b[s[0]]]},D=1;D<s.length;++D)re(s[D]in b,"invalid signature char: "+s[D]),T.parameters.push(b[s[D]]);s=new _(T,n)}else{for(_=[1],b=s.slice(0,1),s=s.slice(1),T={i:127,p:127,j:126,f:125,d:124,e:111},_.push(96),D=s.length,re(16384>D),128>D?_.push(D):_.push(D%128|128,D>>7),D=0;D<s.length;++D)re(s[D]in T,"invalid signature char: "+s[D]),_.push(T[s[D]]);b=="v"?_.push(0):_.push(1,T[b]),s=[0,97,115,109,1,0,0,0,1],b=_.length,re(16384>b),128>b?s.push(b):s.push(b%128|128,b>>7),s.push.apply(s,_),s.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),s=new WebAssembly.Module(new Uint8Array(s)),s=new WebAssembly.Instance(s,{e:{f:n}}).exports.f}_=u,tt.set(_,s),bt[_]=tt.get(_)}return gr.set(n,u),u},d.removeFunction=n=>{gr.delete(jr(n)),tt.set(n,null),bt[n]=tt.get(n),Tt.push(n)},d.setValue=function(n,s,u="i8"){switch(u.endsWith("*")&&(u="*"),u){case"i1":rn[n>>0]=s;break;case"i8":rn[n>>0]=s;break;case"i16":An[n>>1]=s;break;case"i32":_e[n>>2]=s;break;case"i64":K[n>>3]=BigInt(s);break;case"float":R[n>>2]=s;break;case"double":G[n>>3]=s;break;case"*":en[n>>2]=s;break;default:he(`invalid type for setValue: ${u}`)}},d.getValue=function(n,s="i8"){switch(s.endsWith("*")&&(s="*"),s){case"i1":return rn[n>>0];case"i8":return rn[n>>0];case"i16":return An[n>>1];case"i32":return _e[n>>2];case"i64":return K[n>>3];case"float":return R[n>>2];case"double":return G[n>>3];case"*":return en[n>>2];default:he(`invalid type for getValue: ${s}`)}},d.stringToUTF8=lt,d.lengthBytesUTF8=_r,d.stringToNewUTF8=vt,d.FS=y,"writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 inetPton4 inetNtop4 inetPton6 inetNtop6 readSockaddr writeSockaddr getHostByName getCallstack emscriptenLog convertPCtoSourceLocation readEmAsmArgs jstoi_q jstoi_s listenOnce autoResumeAudioContext getDynCaller dynCall handleException runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asmjsMangle handleAllocatorInit HandleAllocator getNativeTypeSize STACK_SIZE STACK_ALIGN POINTER_SIZE ASSERTIONS cwrap reallyNegative unSign strLen reSign formatString intArrayToString AsciiToString UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 registerKeyEventCallback maybeCStringToJsString findEventTarget findCanvasEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData battery registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace stackTrace checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags createDyncallWrapper safeSetTimeout setImmediateWrapped clearImmediateWrapped polyfillSetImmediate getPromise makePromise idsToPromises makePromiseCallback setMainLoop getSocketFromFD getSocketAddress FS_unlink FS_mkdirTree _setNetworkCallback".split(" ").forEach(function(n){typeof globalThis>"u"||Object.getOwnPropertyDescriptor(globalThis,n)||Object.defineProperty(globalThis,n,{configurable:!0,get(){var s=`\`${n}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,u=n;u.startsWith("_")||(u="$"+n),s+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${u}')`,mt(n)&&(s+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Tn(s)}}),at(n)}),"run addOnPreRun addOnInit addOnPreMain addOnExit addOnPostRun addRunDependency removeRunDependency FS_createFolder FS_createPath FS_createLazyFile FS_createLink FS_createDevice FS_readFile out err callMain abort wasmMemory wasmExports stackAlloc stackSave stackRestore getTempRet0 setTempRet0 writeStackCookie checkStackCookie MAX_INT53 MIN_INT53 bigintToI53Checked ptrToString zeroMemory exitJS getHeapMax growMemory MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE isLeapYear ydayFromDate arraySum addDays ERRNO_CODES ERRNO_MESSAGES setErrNo DNS Protocols Sockets initRandomFill randomFill timers warnOnce UNWIND_CACHE readEmAsmArgsArray getExecutableName keepRuntimeAlive asyncLoad alignMemory mmapAlloc wasmTable noExitRuntime getCFunc uleb128Encode sigToWasmTypes generateFuncType convertJsFunctionToWasm freeTableIndexes functionsInTableMap getEmptyTableSlot updateTableMap getFunctionAddress PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array intArrayFromString stringToAscii UTF16Decoder stringToUTF8OnStack writeArrayToMemory JSEvents specialHTMLTargets currentFullscreenStrategy restoreOldWindowedStyle demangle demangleAll ExitStatus getEnvStrings doReadv doWritev promiseMap Browser wget SYSCALLS preloadPlugins FS_createPreloadedFile FS_modeStringToFlags FS_getMode FS_stdin_getChar_buffer FS_stdin_getChar FS_createDataFile MEMFS TTY PIPEFS SOCKFS".split(" ").forEach(at);var Pa;pn=function n(){Pa||_o(),Pa||(pn=n)};function _o(){if(!(0<Ne)){Dt();var n=dt();if(re((n&3)==0),n==0&&(n+=4),en[n>>2]=34821223,en[n+4>>2]=2310721022,en[0]=1668509029,d.preRun)for(typeof d.preRun=="function"&&(d.preRun=[d.preRun]);d.preRun.length;)n=d.preRun.shift(),ce.unshift(n);for(;0<ce.length;)ce.shift()(d);if(!(0<Ne)){if(!Pa&&(Pa=!0,d.calledRun=!0,!Hn)){for(re(!xn),xn=!0,ye(),d.noFSInit||y.R.Y||y.R(),y.ta=!1;0<yn.length;)yn.shift()(d);for(x(d),re(!d._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),ye();0<Pn.length;)Pn.shift()(d)}ye()}}}function fo(){var n=bn,s=ze,u=!1;bn=ze=()=>{u=!0};try{rt(0),["stdout","stderr"].forEach(function(_){(_=pa("/dev/"+_))&&(_=on[_.object.rdev])&&_.output&&_.output.length&&(u=!0)})}catch{}bn=n,ze=s,u&&Tn("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}return _o(),i.ready})})();class Le{static async initialize(i,d){const x=await Te({locateFile:(S,$)=>i||$+S,preRun:S=>{typeof d=="object"&&Object.entries(d).forEach(([$,N])=>S.ENV[$]=N)}});return new Le(x)}constructor(i){this.referenceTracker=new WeakMap,this.referenceMap=new Map,this.availableReferences=[],this.module=i,this.luaL_checkversion_=this.cwrap("luaL_checkversion_",null,["number","number","number"]),this.luaL_getmetafield=this.cwrap("luaL_getmetafield","number",["number","number","string"]),this.luaL_callmeta=this.cwrap("luaL_callmeta","number",["number","number","string"]),this.luaL_tolstring=this.cwrap("luaL_tolstring","string",["number","number","number"]),this.luaL_argerror=this.cwrap("luaL_argerror","number",["number","number","string"]),this.luaL_typeerror=this.cwrap("luaL_typeerror","number",["number","number","string"]),this.luaL_checklstring=this.cwrap("luaL_checklstring","string",["number","number","number"]),this.luaL_optlstring=this.cwrap("luaL_optlstring","string",["number","number","string","number"]),this.luaL_checknumber=this.cwrap("luaL_checknumber","number",["number","number"]),this.luaL_optnumber=this.cwrap("luaL_optnumber","number",["number","number","number"]),this.luaL_checkinteger=this.cwrap("luaL_checkinteger","number",["number","number"]),this.luaL_optinteger=this.cwrap("luaL_optinteger","number",["number","number","number"]),this.luaL_checkstack=this.cwrap("luaL_checkstack",null,["number","number","string"]),this.luaL_checktype=this.cwrap("luaL_checktype",null,["number","number","number"]),this.luaL_checkany=this.cwrap("luaL_checkany",null,["number","number"]),this.luaL_newmetatable=this.cwrap("luaL_newmetatable","number",["number","string"]),this.luaL_setmetatable=this.cwrap("luaL_setmetatable",null,["number","string"]),this.luaL_testudata=this.cwrap("luaL_testudata","number",["number","number","string"]),this.luaL_checkudata=this.cwrap("luaL_checkudata","number",["number","number","string"]),this.luaL_where=this.cwrap("luaL_where",null,["number","number"]),this.luaL_fileresult=this.cwrap("luaL_fileresult","number",["number","number","string"]),this.luaL_execresult=this.cwrap("luaL_execresult","number",["number","number"]),this.luaL_ref=this.cwrap("luaL_ref","number",["number","number"]),this.luaL_unref=this.cwrap("luaL_unref",null,["number","number","number"]),this.luaL_loadfilex=this.cwrap("luaL_loadfilex","number",["number","string","string"]),this.luaL_loadbufferx=this.cwrap("luaL_loadbufferx","number",["number","string|number","number","string|number","string"]),this.luaL_loadstring=this.cwrap("luaL_loadstring","number",["number","string"]),this.luaL_newstate=this.cwrap("luaL_newstate","number",[]),this.luaL_len=this.cwrap("luaL_len","number",["number","number"]),this.luaL_addgsub=this.cwrap("luaL_addgsub",null,["number","string","string","string"]),this.luaL_gsub=this.cwrap("luaL_gsub","string",["number","string","string","string"]),this.luaL_setfuncs=this.cwrap("luaL_setfuncs",null,["number","number","number"]),this.luaL_getsubtable=this.cwrap("luaL_getsubtable","number",["number","number","string"]),this.luaL_traceback=this.cwrap("luaL_traceback",null,["number","number","string","number"]),this.luaL_requiref=this.cwrap("luaL_requiref",null,["number","string","number","number"]),this.luaL_buffinit=this.cwrap("luaL_buffinit",null,["number","number"]),this.luaL_prepbuffsize=this.cwrap("luaL_prepbuffsize","string",["number","number"]),this.luaL_addlstring=this.cwrap("luaL_addlstring",null,["number","string","number"]),this.luaL_addstring=this.cwrap("luaL_addstring",null,["number","string"]),this.luaL_addvalue=this.cwrap("luaL_addvalue",null,["number"]),this.luaL_pushresult=this.cwrap("luaL_pushresult",null,["number"]),this.luaL_pushresultsize=this.cwrap("luaL_pushresultsize",null,["number","number"]),this.luaL_buffinitsize=this.cwrap("luaL_buffinitsize","string",["number","number","number"]),this.lua_newstate=this.cwrap("lua_newstate","number",["number","number"]),this.lua_close=this.cwrap("lua_close",null,["number"]),this.lua_newthread=this.cwrap("lua_newthread","number",["number"]),this.lua_resetthread=this.cwrap("lua_resetthread","number",["number"]),this.lua_atpanic=this.cwrap("lua_atpanic","number",["number","number"]),this.lua_version=this.cwrap("lua_version","number",["number"]),this.lua_absindex=this.cwrap("lua_absindex","number",["number","number"]),this.lua_gettop=this.cwrap("lua_gettop","number",["number"]),this.lua_settop=this.cwrap("lua_settop",null,["number","number"]),this.lua_pushvalue=this.cwrap("lua_pushvalue",null,["number","number"]),this.lua_rotate=this.cwrap("lua_rotate",null,["number","number","number"]),this.lua_copy=this.cwrap("lua_copy",null,["number","number","number"]),this.lua_checkstack=this.cwrap("lua_checkstack","number",["number","number"]),this.lua_xmove=this.cwrap("lua_xmove",null,["number","number","number"]),this.lua_isnumber=this.cwrap("lua_isnumber","number",["number","number"]),this.lua_isstring=this.cwrap("lua_isstring","number",["number","number"]),this.lua_iscfunction=this.cwrap("lua_iscfunction","number",["number","number"]),this.lua_isinteger=this.cwrap("lua_isinteger","number",["number","number"]),this.lua_isuserdata=this.cwrap("lua_isuserdata","number",["number","number"]),this.lua_type=this.cwrap("lua_type","number",["number","number"]),this.lua_typename=this.cwrap("lua_typename","string",["number","number"]),this.lua_tonumberx=this.cwrap("lua_tonumberx","number",["number","number","number"]),this.lua_tointegerx=this.cwrap("lua_tointegerx","number",["number","number","number"]),this.lua_toboolean=this.cwrap("lua_toboolean","number",["number","number"]),this.lua_tolstring=this.cwrap("lua_tolstring","string",["number","number","number"]),this.lua_rawlen=this.cwrap("lua_rawlen","number",["number","number"]),this.lua_tocfunction=this.cwrap("lua_tocfunction","number",["number","number"]),this.lua_touserdata=this.cwrap("lua_touserdata","number",["number","number"]),this.lua_tothread=this.cwrap("lua_tothread","number",["number","number"]),this.lua_topointer=this.cwrap("lua_topointer","number",["number","number"]),this.lua_arith=this.cwrap("lua_arith",null,["number","number"]),this.lua_rawequal=this.cwrap("lua_rawequal","number",["number","number","number"]),this.lua_compare=this.cwrap("lua_compare","number",["number","number","number","number"]),this.lua_pushnil=this.cwrap("lua_pushnil",null,["number"]),this.lua_pushnumber=this.cwrap("lua_pushnumber",null,["number","number"]),this.lua_pushinteger=this.cwrap("lua_pushinteger",null,["number","number"]),this.lua_pushlstring=this.cwrap("lua_pushlstring","string",["number","string|number","number"]),this.lua_pushstring=this.cwrap("lua_pushstring","string",["number","string|number"]),this.lua_pushcclosure=this.cwrap("lua_pushcclosure",null,["number","number","number"]),this.lua_pushboolean=this.cwrap("lua_pushboolean",null,["number","number"]),this.lua_pushlightuserdata=this.cwrap("lua_pushlightuserdata",null,["number","number"]),this.lua_pushthread=this.cwrap("lua_pushthread","number",["number"]),this.lua_getglobal=this.cwrap("lua_getglobal","number",["number","string"]),this.lua_gettable=this.cwrap("lua_gettable","number",["number","number"]),this.lua_getfield=this.cwrap("lua_getfield","number",["number","number","string"]),this.lua_geti=this.cwrap("lua_geti","number",["number","number","number"]),this.lua_rawget=this.cwrap("lua_rawget","number",["number","number"]),this.lua_rawgeti=this.cwrap("lua_rawgeti","number",["number","number","number"]),this.lua_rawgetp=this.cwrap("lua_rawgetp","number",["number","number","number"]),this.lua_createtable=this.cwrap("lua_createtable",null,["number","number","number"]),this.lua_newuserdatauv=this.cwrap("lua_newuserdatauv","number",["number","number","number"]),this.lua_getmetatable=this.cwrap("lua_getmetatable","number",["number","number"]),this.lua_getiuservalue=this.cwrap("lua_getiuservalue","number",["number","number","number"]),this.lua_setglobal=this.cwrap("lua_setglobal",null,["number","string"]),this.lua_settable=this.cwrap("lua_settable",null,["number","number"]),this.lua_setfield=this.cwrap("lua_setfield",null,["number","number","string"]),this.lua_seti=this.cwrap("lua_seti",null,["number","number","number"]),this.lua_rawset=this.cwrap("lua_rawset",null,["number","number"]),this.lua_rawseti=this.cwrap("lua_rawseti",null,["number","number","number"]),this.lua_rawsetp=this.cwrap("lua_rawsetp",null,["number","number","number"]),this.lua_setmetatable=this.cwrap("lua_setmetatable","number",["number","number"]),this.lua_setiuservalue=this.cwrap("lua_setiuservalue","number",["number","number","number"]),this.lua_callk=this.cwrap("lua_callk",null,["number","number","number","number","number"]),this.lua_pcallk=this.cwrap("lua_pcallk","number",["number","number","number","number","number","number"]),this.lua_load=this.cwrap("lua_load","number",["number","number","number","string","string"]),this.lua_dump=this.cwrap("lua_dump","number",["number","number","number","number"]),this.lua_yieldk=this.cwrap("lua_yieldk","number",["number","number","number","number"]),this.lua_resume=this.cwrap("lua_resume","number",["number","number","number","number"]),this.lua_status=this.cwrap("lua_status","number",["number"]),this.lua_isyieldable=this.cwrap("lua_isyieldable","number",["number"]),this.lua_setwarnf=this.cwrap("lua_setwarnf",null,["number","number","number"]),this.lua_warning=this.cwrap("lua_warning",null,["number","string","number"]),this.lua_error=this.cwrap("lua_error","number",["number"]),this.lua_next=this.cwrap("lua_next","number",["number","number"]),this.lua_concat=this.cwrap("lua_concat",null,["number","number"]),this.lua_len=this.cwrap("lua_len",null,["number","number"]),this.lua_stringtonumber=this.cwrap("lua_stringtonumber","number",["number","string"]),this.lua_getallocf=this.cwrap("lua_getallocf","number",["number","number"]),this.lua_setallocf=this.cwrap("lua_setallocf",null,["number","number","number"]),this.lua_toclose=this.cwrap("lua_toclose",null,["number","number"]),this.lua_closeslot=this.cwrap("lua_closeslot",null,["number","number"]),this.lua_getstack=this.cwrap("lua_getstack","number",["number","number","number"]),this.lua_getinfo=this.cwrap("lua_getinfo","number",["number","string","number"]),this.lua_getlocal=this.cwrap("lua_getlocal","string",["number","number","number"]),this.lua_setlocal=this.cwrap("lua_setlocal","string",["number","number","number"]),this.lua_getupvalue=this.cwrap("lua_getupvalue","string",["number","number","number"]),this.lua_setupvalue=this.cwrap("lua_setupvalue","string",["number","number","number"]),this.lua_upvalueid=this.cwrap("lua_upvalueid","number",["number","number","number"]),this.lua_upvaluejoin=this.cwrap("lua_upvaluejoin",null,["number","number","number","number","number"]),this.lua_sethook=this.cwrap("lua_sethook",null,["number","number","number","number"]),this.lua_gethook=this.cwrap("lua_gethook","number",["number"]),this.lua_gethookmask=this.cwrap("lua_gethookmask","number",["number"]),this.lua_gethookcount=this.cwrap("lua_gethookcount","number",["number"]),this.lua_setcstacklimit=this.cwrap("lua_setcstacklimit","number",["number","number"]),this.luaopen_base=this.cwrap("luaopen_base","number",["number"]),this.luaopen_coroutine=this.cwrap("luaopen_coroutine","number",["number"]),this.luaopen_table=this.cwrap("luaopen_table","number",["number"]),this.luaopen_io=this.cwrap("luaopen_io","number",["number"]),this.luaopen_os=this.cwrap("luaopen_os","number",["number"]),this.luaopen_string=this.cwrap("luaopen_string","number",["number"]),this.luaopen_utf8=this.cwrap("luaopen_utf8","number",["number"]),this.luaopen_math=this.cwrap("luaopen_math","number",["number"]),this.luaopen_debug=this.cwrap("luaopen_debug","number",["number"]),this.luaopen_package=this.cwrap("luaopen_package","number",["number"]),this.luaL_openlibs=this.cwrap("luaL_openlibs",null,["number"])}lua_remove(i,d){this.lua_rotate(i,d,-1),this.lua_pop(i,1)}lua_pop(i,d){this.lua_settop(i,-d-1)}luaL_getmetatable(i,d){return this.lua_getfield(i,f,d)}lua_yield(i,d){return this.lua_yieldk(i,d,0,null)}lua_upvalueindex(i){return f-i}ref(i){const d=this.referenceTracker.get(i);if(d)return d.refCount++,d.index;const x=this.availableReferences.pop(),S=x===void 0?this.referenceMap.size+1:x;return this.referenceMap.set(S,i),this.referenceTracker.set(i,{refCount:1,index:S}),this.lastRefIndex=S,S}unref(i){const d=this.referenceMap.get(i);if(d===void 0)return;const x=this.referenceTracker.get(d);if(x===void 0){this.referenceTracker.delete(d),this.availableReferences.push(i);return}x.refCount--,x.refCount<=0&&(this.referenceTracker.delete(d),this.referenceMap.delete(i),this.availableReferences.push(i))}getRef(i){return this.referenceMap.get(i)}getLastRefIndex(){return this.lastRefIndex}printRefs(){for(const[i,d]of this.referenceMap.entries())console.log(i,d)}cwrap(i,d,x){return x.some($=>$==="string|number")?(...$)=>{const N=[],ae=x.map((Z,we)=>{var B;if(Z==="string|number"){if(typeof $[we]=="number")return"number";if(((B=$[we])===null||B===void 0?void 0:B.length)>1024){const se=this.module.stringToNewUTF8($[we]);return $[we]=se,N.push(se),"number"}else return"string"}return Z});try{return this.module.ccall(i,d,ae,$)}finally{for(const Z of N)this.module._free(Z)}}:(...$)=>this.module.ccall(i,d,x,$)}}var gn="1.16.0";class pt{constructor(i,d){var x;i===void 0&&(typeof window=="object"&&typeof window.document<"u"||typeof self=="object"&&((x=self==null?void 0:self.constructor)===null||x===void 0?void 0:x.name)==="DedicatedWorkerGlobalScope")&&(i=`https://unpkg.com/wasmoon@${gn}/dist/glue.wasm`),this.luaWasmPromise=Le.initialize(i,d)}async mountFile(i,d){this.mountFileSync(await this.getLuaModule(),i,d)}mountFileSync(i,d,x){const S=d.lastIndexOf("/"),$=d.substring(S+1),N=d.substring(0,d.length-$.length-1);if(N.length>0){const ae=N.split("/").reverse();let Z="";for(;ae.length;){const we=ae.pop();if(!we)continue;const B=`${Z}/${we}`;try{i.module.FS.mkdir(B)}catch{}Z=B}}i.module.FS.writeFile(d,x)}async createEngine(i={}){return new te(await this.getLuaModule(),i)}async getLuaModule(){return this.luaWasmPromise}}a.Decoration=h,a.LUAI_MAXSTACK=m,a.LUA_MULTRET=c,a.LUA_REGISTRYINDEX=f,a.LuaEngine=te,a.LuaFactory=pt,a.LuaGlobal=be,a.LuaMultiReturn=z,a.LuaRawResult=ee,a.LuaThread=F,a.LuaTimeoutError=v,a.LuaTypeExtension=Y,a.LuaWasm=Le,a.PointerSize=l,a.decorate=g,a.decorateFunction=ie,a.decorateProxy=U,a.decorateUserdata=Qn}))})(ws,ws.exports)),ws.exports}var t_=n_();const r_="/greipr/assets/glue-Dlydm7r2.wasm",a_=`-- Verified Digitakt II MIDI CC / SysEx parameter catalog.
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
`,s_=`-- Pure MIDI parsing, NRPN decoding, relative encoder math, curves, and feedback builders.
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
`,o_=`-- Read-only Elektron Digitakt II SysEx protocol & dump decoder.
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
`,l_=`-- Deterministic half-duplex SysEx transport channel for Elektron Digitakt II.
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
`,i_=`-- High-level Digitakt II sync orchestrator built on top of lib/sync_channel.lua.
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
`,u_=`-- Digitakt II SysEx synchronization, API identity, and 0x54 MIDI diagnostics for greipr.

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
`,d_=`-- Feedback & echo-guard engine for greipr.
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
`,c_=`-- Mapping mode evaluation & glide engine for greipr.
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
`,__=`-- System meta-action engine & observable system states for greipr.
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
`,f_=`-- Declarative profile validator for greipr.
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
    err("Profile must be a Lua table")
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
                    if sk and not snap_keys[sk] then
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
`,p_=`-- Core routing engine: MIDI Learn, multi-port controller routing,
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
    mru_seq_counter = 0,
    snapshots = {}, -- [0]=LSTSNC auto full-sync, [1..4]=user scene snapshots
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

function Router:count_snapshot_keys(override_mapping, replace_idx)
  local keys = {}
  local count = 0
  local function add_mapping(m)
    if not m or m.enabled == false or m.snap_include == false then return end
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
`,m_=`-- Web / PWA Runtime Adapter for Greipr (runs inside Lua 5.4 WASM via wasmoon).
-- Bridges the unmodified norns core (\`lib/*.lua\`) to JavaScript via deterministic JSON
-- snapshots/commands and zero-allocation fast paths for MIDI TX/RX.

local dt2_params = require("lib.dt2_params")
local midi_core = require("lib.midi_core")
local sysex = require("lib.sysex")
local router_mod = require("lib.router")
local meta_engine = require("lib.meta_engine")
local profile_validator = require("lib.profile_validator")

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

-- =============================================================================
-- Lua table serializer matching \`lib/storage.lua\` for 100% norns profile export
-- =============================================================================

local function serialize_lua_value(v, indent)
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
        parts[#parts + 1] = next_indent .. serialize_lua_value(v[i], next_indent) .. ",\\n"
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
        key_str = "[" .. serialize_lua_value(k) .. "]"
      end
      parts[#parts + 1] = next_indent .. key_str .. " = " .. serialize_lua_value(v[k], next_indent) .. ",\\n"
    end
    parts[#parts + 1] = indent .. "}"
    return table.concat(parts)
  end
  return "nil"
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
        label = sec.label,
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

  local function get_mapping_telemetry(m)
    local t1 = m.targets and m.targets[1] or nil
    local pkey = tostring(m.id) .. ":1"
    local gate_open = router.gate_state and router.gate_state[m.id] == true or false
    local ps = router.pickup_state and router.pickup_state[pkey] or nil
    local waiting_pickup = false
    local anchor_norm = nil
    local raw_val = nil
    local formatted = "--"
    local norm = nil
    local bipolar = false

    if t1 then
      if meta_engine.is_meta_target(t1) then
        formatted = meta_engine.format_target(t1)
        if t1.parameter_id == "meta.morph" and router.morph then
          norm = router.morph.pos or 0
          formatted = string.format("%d%%", math.floor(norm * 100 + 0.5))
        elseif t1.parameter_id == "meta.arm" then
          raw_val = router.config.armed and 1 or 0
          norm = raw_val
          formatted = router.config.armed and "ARM" or "SAFE"
        elseif t1.parameter_id == "meta.snap_slot" then
          raw_val = router.active_snap_slot or 1
          norm = (raw_val - 1) / 3
          formatted = "S" .. tostring(raw_val)
        end
      else
        local key = router:state_key(t1)
        local p = dt2_params.BY_ID[t1.parameter_id]
        if key and router.param_state then
          raw_val = router.param_state[key]
        end
        if p then
          bipolar = (p.display_offset or 0) ~= 0
          if raw_val ~= nil then
            formatted = dt2_params.format_short(p, raw_val)
            norm = dt2_params.normalize(p, raw_val)
          end
        elseif raw_val ~= nil then
          formatted = tostring(raw_val)
          norm = raw_val / 127
        end
        if ps and t1.mode == "pickup" and ps.armed == false and raw_val ~= nil then
          waiting_pickup = true
          anchor_norm = norm
          if ps.last_phys ~= nil then
            norm = ps.last_phys
          end
        end
      end
    end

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
      local mru_hit = nil
      for _, me in ipairs(router.mru_mappings or {}) do
        if me.mapping_id == m.id then
          mru_hit = me.last_hit_ms
          break
        end
      end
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

    -- Build MRU-12 list (prefer recent MRU entries, fill remaining slots from enabled mappings)
    local mru_out = as_array({})
    local seen_ids = {}
    local function push_mru_mapping(m, hit_ms)
      if #mru_out >= 12 or seen_ids[m.id] then return end
      seen_ids[m.id] = true
      local raw_val, formatted, norm, bipolar, waiting_pickup, anchor_norm = get_mapping_telemetry(m)
      local t1 = m.targets and m.targets[1] or nil
      local tcount = #(m.targets or {})
      local t_labels = {}
      for ti, t in ipairs(m.targets or {}) do
        t_labels[ti] = format_target_short(t)
      end
      mru_out[#mru_out + 1] = {
        mapping_id = m.id,
        mapping_index = idx_by_id[m.id] or 0,
        name = m.name or "",
        label = (t1 and format_target_short(t1)) or (m.name or ("M" .. tostring(m.id))),
        formatted_val = formatted,
        raw_val = raw_val,
        norm = norm,
        bipolar = bipolar,
        waiting_pickup = waiting_pickup,
        anchor_norm = anchor_norm,
        is_macro = tcount > 1,
        macro_count = tcount,
        target_preview = table.concat(t_labels, " + "),
        last_hit_ms = hit_ms or 0,
        source_compact = midi_core.format_source_compact(m.source),
        track = t1 and t1.track or nil,
        param_id = t1 and t1.parameter_id or nil,
      }
    end

    local by_id = {}
    for _, m in ipairs(router.mappings or {}) do by_id[m.id] = m end
    for _, entry in ipairs(router.mru_mappings or {}) do
      local m = by_id[entry.mapping_id]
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
      snaps_out[slot + 1] = {
        slot = slot,
        label = (slot == 0) and "LS" or ("S" .. tostring(slot)),
        filled = (s ~= nil),
        count = (s and s.count) or 0,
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

    local sync_active = (router.pending_sync ~= nil and not router.pending_sync.silent)
      or ((router.sync_pending_until or 0) > now)
    local sync_fsm = (router.sync_channel and router.sync_channel.fsm) or "IDLE"

    local port_activity = as_object({})
    for p, ts in pairs(router.port_activity or {}) do
      port_activity[tostring(p)] = ts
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
    return encode_json(m)
  end

  function api.replace_mapping_json(index0, spec_json)
    local spec = decode_json(spec_json)
    local idx1 = (tonumber(index0) or 0) + 1
    local m = router:replace_mapping(idx1, spec or {})
    return encode_json(m)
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
      copy.name = router:build_mapping_name(copy.targets)
    else
      copy.name = (copy.name or "Map") .. " Copy"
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
  -- Commands: Profiles (.lua parse/serialize + JSON load/export + validate)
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

  function api.parse_lua_profile(lua_source)
    if type(lua_source) ~= "string" then
      return encode_json({
        ok = false,
        errors = as_array({ "Empty Lua source" }),
        warnings = as_array({}),
      })
    end
    local chunk, load_err = load(lua_source, "profile.lua", "t", {})
    if not chunk then
      return encode_json({
        ok = false,
        errors = as_array({ "Lua syntax error: " .. tostring(load_err) }),
        warnings = as_array({}),
      })
    end
    local ok_run, res = pcall(chunk)
    if not ok_run or type(res) ~= "table" then
      return encode_json({
        ok = false,
        errors = as_array({ "Profile did not return a valid Lua table: " .. tostring(res) }),
        warnings = as_array({}),
      })
    end
    local report = router:validate_profile_data(res)
    res.mappings = as_array(res.mappings or {})
    res.feedback_rules = as_array(res.feedback_rules or {})
    res.snapshots = as_object(res.snapshots or {})
    return encode_json({
      ok = report.ok == true,
      errors = as_array(report.errors or {}),
      warnings = as_array(report.warnings or {}),
      data = res,
    })
  end

  function api.serialize_lua_profile(profile_json)
    local raw = decode_json(profile_json)
    local data = normalize_profile_from_json(raw)
    return "return " .. serialize_lua_value(data) .. "\\n"
  end

  return api
end

return M
`,h_=[["lib.dt2_params",a_],["lib.midi_core",s_],["lib.sysex",o_],["lib.sync_channel",l_],["lib.sync_engine",i_],["lib.dt2_sync",u_],["lib.feedback_engine",d_],["lib.mode_engine",c_],["lib.meta_engine",__],["lib.profile_validator",f_],["lib.router",p_],["web_runtime",m_]],v_=Array.from({length:256},(r,e)=>e.toString(16).padStart(2,"0").toUpperCase());function g_(r){const e=new Array(r.length);for(let a=0;a<r.length;a++)e[a]=v_[r[a]];return e.join("")}function b_(r){const e=Math.floor(r.length/2),a=new Uint8Array(e);for(let o=0;o<e;o++)a[o]=parseInt(r.slice(o*2,o*2+2),16)&255;return a}class jl{constructor(e,a){Fe(this,"lua");Fe(this,"api");Fe(this,"catalogCache",null);this.lua=e,this.api=a}static async create(e){const a=typeof window<"u"?r_:void 0,l=await new t_.LuaFactory(a).createEngine();for(const[m,f]of h_)l.global.set("__mod_src",f),l.doStringSync(`
        local src = __mod_src
        package.preload[${JSON.stringify(m)}] = function()
          local fn, err = load(src, ${JSON.stringify(m)})
          if not fn then error("Failed compiling " .. ${JSON.stringify(m)} .. ": " .. tostring(err)) end
          return fn()
        end
      `);l.doStringSync("__mod_src = nil"),l.global.set("__greipr_host",{send_midi_short:(m,f,v,h,g)=>{e.sendMidiShort(m,f,v,h,g)},send_midi_hex:(m,f)=>{e.sendMidiBytes(m,b_(f))},port_name:m=>e.portName(m),find_dt2_port:()=>e.findDt2Port()??void 0,now_ms:()=>e.nowMs(),get_bpm:()=>e.getBpm(),on_change:m=>e.onChange(m),on_learn_capture:m=>{try{e.onLearnCapture(JSON.parse(m))}catch(f){console.error("Failed parsing learn capture",f)}}}),l.doStringSync(`
      local web_runtime = require("web_runtime")
      __greipr_api = web_runtime.create(__greipr_host)
    `);const c=l.global.get("__greipr_api");return new jl(l,c)}destroy(){this.lua.global.close()}getCatalog(){if(!this.catalogCache){const e=this.api.get_catalog_json();this.catalogCache=JSON.parse(e)}return this.catalogCache}getSnapshot(){const e=this.api.get_snapshot_json();return JSON.parse(e)}formatParamValue(e,a,o){return this.api.format_param_value(e,a??void 0,o??"")}onMidi(e,a){return a.length===0?!1:a.length<=3?!!this.api.on_midi_short(e,a[0]??0,a[1]??0,a[2]??0,a.length):!!this.api.on_midi_hex(e,g_(a))}tick(){this.api.tick()}applyConfig(e){this.api.apply_config_json(JSON.stringify(e))}exportConfig(){return JSON.parse(this.api.export_config_json())}setArmed(e){this.api.set_armed(e)}setActiveSnapSlot(e){this.api.set_active_snap_slot(e)}captureSnapshot(e){return Number(this.api.capture_snapshot(e)??0)}recallSnapshot(e){return Number(this.api.recall_snapshot(e)??0)}clearSnapshot(e){this.api.clear_snapshot(e)}setMorph(e,a){this.api.set_morph(e,a??void 0)}resetMorph(){this.api.reset_morph()}panicReset(){this.api.panic_reset()}requestIdentify(){this.api.request_identify()}requestSettings(e=!1){this.api.request_settings(e)}requestSnapshot(e){this.api.request_snapshot(e??"")}runStartupCheck(){this.api.run_startup_check()}onPortsChanged(){this.api.on_ports_changed()}touchSetMappingNorm(e,a){return!!this.api.touch_set_mapping_norm(e,a)}addMapping(e){return JSON.parse(this.api.add_mapping_json(JSON.stringify(e)))}replaceMapping(e,a){return JSON.parse(this.api.replace_mapping_json(e,JSON.stringify(a)))}deleteMapping(e){return!!this.api.delete_mapping(e)}toggleMapping(e){return!!this.api.toggle_mapping(e)}reorderMapping(e,a){return!!this.api.reorder_mapping(e,a)}dupMappingNextTrack(e){const a=this.api.dup_mapping_next_track(e);return a?JSON.parse(a):null}mirrorMappingToFdbk(e){const a=this.api.mirror_mapping_to_fdbk(e);return a?JSON.parse(a):null}addFeedback(e){return JSON.parse(this.api.add_feedback_json(JSON.stringify(e)))}replaceFeedback(e,a){return JSON.parse(this.api.replace_feedback_json(e,JSON.stringify(a)))}deleteFeedback(e){return!!this.api.delete_feedback(e)}toggleFeedback(e){return!!this.api.toggle_feedback(e)}previewFeedback(e,a=127){this.api.preview_feedback_json(JSON.stringify(e),a)}refreshAllFeedback(){return Number(this.api.refresh_all_feedback()??0)}startLearn(e){this.api.start_learn(e)}stopLearn(){this.api.stop_learn()}loadProfile(e,a,o=!1){this.api.load_profile_json(JSON.stringify(e),a??"",o)}exportProfile(){return JSON.parse(this.api.export_profile_json())}clearDirty(){this.api.clear_dirty()}setActiveProfileName(e){this.api.set_active_profile_name(e??"")}validateProfile(e){return JSON.parse(this.api.validate_profile_json(JSON.stringify(e)))}parseLuaProfile(e){return JSON.parse(this.api.parse_lua_profile(e))}serializeLuaProfile(e){return this.api.serialize_lua_profile(JSON.stringify(e))}}function ci(r){return r.toLowerCase().includes("digitakt")}function _i(r){const e=(r??"").trim();return e?e.replace(/\s+(in|out|input|output|midi\s*in|midi\s*out)$/i,"").trim()||e:"Unnamed MIDI"}class y_{constructor(e){Fe(this,"access",null);Fe(this,"status","idle");Fe(this,"errorMessage",null);Fe(this,"callbacks");Fe(this,"slotMap",new Map);Fe(this,"inputBySlot",new Map);Fe(this,"outputBySlot",new Map);Fe(this,"savedNameToSlot",new Map);this.callbacks=e}getStatus(){return{status:this.status,error:this.errorMessage}}isSupported(){return typeof navigator<"u"&&typeof navigator.requestMIDIAccess=="function"}loadSavedBindings(e){if(this.savedNameToSlot.clear(),!!e)for(const[a,o]of Object.entries(e))o>=1&&o<=16&&this.savedNameToSlot.set(a,o)}exportSavedBindings(){const e={};for(const[a,o]of this.savedNameToSlot.entries())e[a]=o;return e}async connect(){if(!this.isSupported())return this.setStatus("unsupported","Web MIDI API is not available in this browser. Use Chrome/Edge/Brave (Desktop or Android USB-OTG) or Web MIDI Browser on iOS/iPadOS."),!1;this.setStatus("connecting");try{return this.access=await navigator.requestMIDIAccess({sysex:!0}),this.access.onstatechange=()=>{this.rescanPorts()},this.setStatus("ready"),this.rescanPorts(),!0}catch(e){const a=e instanceof Error?e.message:String(e),o=e instanceof DOMException&&(e.name==="SecurityError"||e.name==="NotAllowedError");return this.setStatus(o?"denied":"error",a),!1}}attachAccess(e){this.access=e,this.access.onstatechange=()=>this.rescanPorts(),this.setStatus("ready"),this.rescanPorts()}setStatus(e,a){this.status=e,this.errorMessage=a??null,this.callbacks.onStatusChanged(e,a)}rescanPorts(){if(!this.access)return;for(const f of this.inputBySlot.values())f.onmidimessage=null;this.inputBySlot.clear(),this.outputBySlot.clear();const e=new Map;for(const f of this.access.inputs.values()){if(f.state!=="connected")continue;const v=_i(f.name),h=e.get(v)??{name:v,input:null,output:null,isDt2:ci(v)};h.input||(h.input=f),e.set(v,h)}for(const f of this.access.outputs.values()){if(f.state!=="connected")continue;const v=_i(f.name),h=e.get(v)??{name:v,input:null,output:null,isDt2:ci(v)};h.output||(h.output=f),e.set(v,h)}const a=new Set,o=new Map,l=(f,v)=>{var g,M;a.add(v),this.savedNameToSlot.set(f.name,v);const h=this.slotMap.get(v);o.set(v,{slot:v,name:f.name,inputId:((g=f.input)==null?void 0:g.id)??null,outputId:((M=f.output)==null?void 0:M.id)??null,connected:!0,isDt2:f.isDt2,lastActivityMs:(h==null?void 0:h.lastActivityMs)??0}),f.input&&(this.inputBySlot.set(v,f.input),f.input.onmidimessage=z=>{const W=z.data;if(!W||W.length===0)return;if(W.length===1&&W[0]===248){this.callbacks.onClockTick(performance.now());return}if(W.length===1&&W[0]===254)return;const F=this.slotMap.get(v);F&&(F.lastActivityMs=performance.now()),this.callbacks.onMidiMessage(v,W)}),f.output&&this.outputBySlot.set(v,f.output)},c=Array.from(e.values()).sort((f,v)=>f.isDt2!==v.isDt2?f.isDt2?-1:1:f.name.localeCompare(v.name)),m=[];for(const f of c){const v=this.savedNameToSlot.get(f.name);f.isDt2&&!a.has(1)?l(f,1):v&&v>=1&&v<=16&&!a.has(v)?l(f,v):m.push(f)}for(const f of m){const v=f.isDt2?1:2;let h=null;for(let g=v;g<=16;g++)if(!a.has(g)){h=g;break}h===null&&!a.has(1)&&(h=1),h!==null&&l(f,h)}this.slotMap=o,this.callbacks.onPortsChanged(this.getSlots())}reassignSlot(e,a){if(a<1||a>16)return;const o=this.slotMap.get(a),l=this.savedNameToSlot.get(e);this.savedNameToSlot.set(e,a),o&&o.name!==e&&l&&this.savedNameToSlot.set(o.name,l),this.rescanPorts()}getSlots(){return Array.from(this.slotMap.values()).sort((e,a)=>e.slot-a.slot)}getPortName(e){var a;return((a=this.slotMap.get(e))==null?void 0:a.name)??"none"}findDt2Slot(){for(const e of this.slotMap.values())if(e.isDt2&&e.connected)return e.slot;return null}sendShort(e,a,o,l,c){const m=this.outputBySlot.get(e);if(!m)return;const f=c===1?[a]:c===2?[a,o]:[a,o,l];try{m.send(f);const v=this.slotMap.get(e);v&&(v.lastActivityMs=performance.now())}catch(v){console.warn(`MIDI TX short failed on slot ${e}`,v)}}sendBytes(e,a){const o=this.outputBySlot.get(e);if(o)try{o.send(a);const l=this.slotMap.get(e);l&&(l.lastActivityMs=performance.now())}catch(l){console.warn(`MIDI TX sysex failed on slot ${e}`,l)}}destroy(){for(const e of this.inputBySlot.values())e.onmidimessage=null;this.access&&(this.access.onstatechange=null),this.inputBySlot.clear(),this.outputBySlot.clear(),this.slotMap.clear()}}class k_{constructor(){Fe(this,"manualBpm",120);Fe(this,"clockBpm",null);Fe(this,"lastTickMs",null);Fe(this,"smoothedDeltaMs",null);Fe(this,"tickCount",0);Fe(this,"tapTimes",[]);Fe(this,"source","auto")}getSource(){return this.source}setSource(e){this.source=e}setManualBpm(e){const a=Math.max(30,Math.min(300,Math.round(e*10)/10));this.manualBpm=a}getManualBpm(){return this.manualBpm}isClockLocked(e){return this.source==="auto"&&this.clockBpm!==null&&this.lastTickMs!==null&&e-this.lastTickMs<1e3}getBpm(e=performance.now()){return this.isClockLocked(e)&&this.clockBpm!==null?this.clockBpm:this.manualBpm}onClockTick(e){if(this.lastTickMs!==null){const a=e-this.lastTickMs;if(a>=5&&a<=200){if(this.smoothedDeltaMs===null?this.smoothedDeltaMs=a:this.smoothedDeltaMs=this.smoothedDeltaMs*.92+a*.08,this.tickCount+=1,this.tickCount>=6&&this.smoothedDeltaMs>0){const o=6e4/(this.smoothedDeltaMs*24);o>=30&&o<=300&&(this.clockBpm=Math.round(o*10)/10)}}else this.smoothedDeltaMs=null,this.tickCount=0}this.lastTickMs=e}tap(e=performance.now()){if(this.tapTimes.length>0&&e-this.tapTimes[this.tapTimes.length-1]>2e3&&(this.tapTimes=[]),this.tapTimes.push(e),this.tapTimes.length>6&&this.tapTimes.shift(),this.tapTimes.length>=2){let a=0;for(let l=1;l<this.tapTimes.length;l++)a+=this.tapTimes[l]-this.tapTimes[l-1];const o=a/(this.tapTimes.length-1);o>150&&o<2500&&this.setManualBpm(6e4/o)}return this.manualBpm}}class w_{constructor(){Fe(this,"sentinel",null);Fe(this,"wanted",!1);Fe(this,"boundVis");this.boundVis=()=>{document.visibilityState==="visible"&&this.wanted&&this.acquire()},typeof document<"u"&&document.addEventListener("visibilitychange",this.boundVis)}get isSupported(){return typeof navigator<"u"&&"wakeLock"in navigator}get isActive(){return this.sentinel!==null&&!this.sentinel.released}async setWanted(e){this.wanted=e,e?await this.acquire():await this.release()}async acquire(){if(!(!this.isSupported||this.isActive))try{this.sentinel=await navigator.wakeLock.request("screen"),this.sentinel.addEventListener("release",()=>{this.sentinel=null})}catch{}}async release(){if(this.sentinel){try{await this.sentinel.release()}catch{}this.sentinel=null}}destroy(){typeof document<"u"&&document.removeEventListener("visibilitychange",this.boundVis),this.release()}}const x_="greipr-pwa-db",S_=1,ns="kv",Zr="profiles";class E_{constructor(){Fe(this,"dbPromise",null);Fe(this,"memoryKv",new Map);Fe(this,"memoryProfiles",new Map)}get hasIdb(){return typeof indexedDB<"u"}openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=new Promise((e,a)=>{const o=indexedDB.open(x_,S_);o.onupgradeneeded=()=>{const l=o.result;l.objectStoreNames.contains(ns)||l.createObjectStore(ns),l.objectStoreNames.contains(Zr)||l.createObjectStore(Zr,{keyPath:"name"})},o.onsuccess=()=>e(o.result),o.onerror=()=>a(o.error)}),this.dbPromise)}async kvGet(e){if(!this.hasIdb)return this.memoryKv.get(e)??null;const a=await this.openDb();return new Promise((o,l)=>{const m=a.transaction(ns,"readonly").objectStore(ns).get(e);m.onsuccess=()=>o(m.result??null),m.onerror=()=>l(m.error)})}async kvSet(e,a){if(!this.hasIdb){this.memoryKv.set(e,structuredClone(a));return}const o=await this.openDb();return new Promise((l,c)=>{const m=o.transaction(ns,"readwrite");m.objectStore(ns).put(a,e),m.oncomplete=()=>l(),m.onerror=()=>c(m.error)})}async loadConfig(){return this.kvGet("config")}async saveConfig(e){await this.kvSet("config",e)}async loadSession(){return this.kvGet("session")}async saveSession(e){await this.kvSet("session",e)}sanitizeName(e){return(e||"profile").replace(/[^a-zA-Z0-9_-]/g,"_").slice(0,40)||"profile"}async saveProfile(e,a){const o=this.sanitizeName(e),l=Math.floor(Date.now()/1e3),c={name:o,updated_at:l,data:{...a,updated_at:l}};if(!this.hasIdb)return this.memoryProfiles.set(o,structuredClone(c)),o;const m=await this.openDb();return await new Promise((f,v)=>{const h=m.transaction(Zr,"readwrite");h.objectStore(Zr).put(c),h.oncomplete=()=>f(),h.onerror=()=>v(h.error)}),o}async loadProfile(e){var c;const a=this.sanitizeName(e);if(!this.hasIdb)return structuredClone(((c=this.memoryProfiles.get(a))==null?void 0:c.data)??null);const o=await this.openDb(),l=await new Promise((m,f)=>{const h=o.transaction(Zr,"readonly").objectStore(Zr).get(a);h.onsuccess=()=>m(h.result),h.onerror=()=>f(h.error)});return(l==null?void 0:l.data)??null}async deleteProfile(e){const a=this.sanitizeName(e);if(!this.hasIdb)return this.memoryProfiles.delete(a);const o=await this.openDb();return await new Promise((l,c)=>{const m=o.transaction(Zr,"readwrite");m.objectStore(Zr).delete(a),m.oncomplete=()=>l(),m.onerror=()=>c(m.error)}),!0}async listProfiles(e="date_desc"){let a;if(!this.hasIdb)a=Array.from(this.memoryProfiles.values());else{const l=await this.openDb();a=await new Promise((c,m)=>{const v=l.transaction(Zr,"readonly").objectStore(Zr).getAll();v.onsuccess=()=>c(v.result??[]),v.onerror=()=>m(v.error)})}const o=a.map(l=>{var c,m,f,v,h,g;return{name:l.name,updated_at:l.updated_at||((c=l.data)==null?void 0:c.updated_at)||0,mapping_count:((f=(m=l.data)==null?void 0:m.mappings)==null?void 0:f.length)??0,feedback_count:((h=(v=l.data)==null?void 0:v.feedback_rules)==null?void 0:h.length)??0,snapshot_count:Object.keys(((g=l.data)==null?void 0:g.snapshots)??{}).length}});return o.sort((l,c)=>e==="date_desc"?c.updated_at-l.updated_at||c.name.localeCompare(l.name):e==="date_asc"?l.updated_at-c.updated_at||l.name.localeCompare(c.name):e==="name_desc"?c.name.localeCompare(l.name):l.name.localeCompare(c.name)),o}async generateProfileName(){const e=new Date,a=m=>String(m).padStart(2,"0"),o=String(e.getFullYear()).slice(-2)+a(e.getMonth()+1)+a(e.getDate())+a(e.getHours())+a(e.getMinutes()),l=new Set((await this.listProfiles()).map(m=>m.name));if(!l.has(o))return o;let c=2;for(;l.has(`${o}_${c}`);)c++;return`${o}_${c}`}async exportBackupBundle(){const e=await this.loadConfig(),a=await this.listProfiles("name_asc"),o={};for(const l of a){const c=await this.loadProfile(l.name);c&&(o[l.name]=c)}return JSON.stringify({app:"greipr-web",schema:1,exported_at:new Date().toISOString(),config:e,profiles:o},null,2)}}function T_(r){return new Worker("/greipr/assets/ticker.worker-CZmLURYL.js",{name:r==null?void 0:r.name})}var Ds,Us,qs,Bs,js,Gs,Vs,Ys,Ks,Hs,$s,zs,Ws,Xs,Js,Qs,Zs,eo,no,to,ro;class M_{constructor(){je(this,Ds,Me(!1));je(this,Us,Me(null));je(this,qs,Me(null));je(this,Bs,Me(null));je(this,js,Me("idle"));je(this,Gs,Me(null));je(this,Vs,Me(xa([])));je(this,Ys,Me(120));je(this,Ks,Me(!1));je(this,Hs,Me("auto"));je(this,$s,Me(!1));je(this,zs,Me("LIVE"));je(this,Ws,Me(!1));je(this,Xs,Me(!1));je(this,Js,Me(!1));je(this,Qs,Me(xa([])));je(this,Zs,Me("date_desc"));je(this,eo,Me(null));je(this,no,Me(null));je(this,to,Me(null));je(this,ro,Me(null));Fe(this,"engine",null);Fe(this,"midi",null);Fe(this,"clock",new k_);Fe(this,"wakeLock",new w_);Fe(this,"storage",new E_);Fe(this,"worker",null);Fe(this,"fallbackTimer",null);Fe(this,"rafPending",!1);Fe(this,"saveTimer",null);Fe(this,"toastTimer",null);Fe(this,"toastSeq",0);Fe(this,"learnHandler",null);Fe(this,"lastMetaSeq",0)}get ready(){return t(C(this,Ds))}set ready(e){P(C(this,Ds),e,!0)}get bootError(){return t(C(this,Us))}set bootError(e){P(C(this,Us),e,!0)}get catalog(){return t(C(this,qs))}set catalog(e){P(C(this,qs),e,!0)}get snapshot(){return t(C(this,Bs))}set snapshot(e){P(C(this,Bs),e,!0)}get midiStatus(){return t(C(this,js))}set midiStatus(e){P(C(this,js),e,!0)}get midiError(){return t(C(this,Gs))}set midiError(e){P(C(this,Gs),e,!0)}get ports(){return t(C(this,Vs))}set ports(e){P(C(this,Vs),e,!0)}get bpm(){return t(C(this,Ys))}set bpm(e){P(C(this,Ys),e,!0)}get clockLocked(){return t(C(this,Ks))}set clockLocked(e){P(C(this,Ks),e,!0)}get clockSource(){return t(C(this,Hs))}set clockSource(e){P(C(this,Hs),e,!0)}get wakeLockActive(){return t(C(this,$s))}set wakeLockActive(e){P(C(this,$s),e,!0)}get activeTab(){return t(C(this,zs))}set activeTab(e){P(C(this,zs),e,!0)}get settingsOpen(){return t(C(this,Ws))}set settingsOpen(e){P(C(this,Ws),e,!0)}get liveTouchMode(){return t(C(this,Xs))}set liveTouchMode(e){P(C(this,Xs),e,!0)}get morphStripOpen(){return t(C(this,Js))}set morphStripOpen(e){P(C(this,Js),e,!0)}get profiles(){return t(C(this,Qs))}set profiles(e){P(C(this,Qs),e,!0)}get profileSort(){return t(C(this,Zs))}set profileSort(e){P(C(this,Zs),e,!0)}get selectedMappingIdx(){return t(C(this,eo))}set selectedMappingIdx(e){P(C(this,eo),e,!0)}get selectedFeedbackIdx(){return t(C(this,no))}set selectedFeedbackIdx(e){P(C(this,no),e,!0)}get toast(){return t(C(this,to))}set toast(e){P(C(this,to),e,!0)}get confirmDialog(){return t(C(this,ro))}set confirmDialog(e){P(C(this,ro),e,!0)}async init(){var e,a,o;if(!this.engine)try{this.midi=new y_({onMidiMessage:(f,v)=>{var h;(h=this.engine)==null||h.onMidi(f,v)},onClockTick:f=>{this.clock.onClockTick(f)},onPortsChanged:f=>{var v;this.ports=f,(v=this.engine)==null||v.onPortsChanged(),this.scheduleSnapshot(),this.scheduleSave()},onStatusChanged:(f,v)=>{this.midiStatus=f,this.midiError=v??null}}),this.engine=await jl.create({sendMidiShort:(f,v,h,g,M)=>{var z;(z=this.midi)==null||z.sendShort(f,v,h,g,M)},sendMidiBytes:(f,v)=>{var h;(h=this.midi)==null||h.sendBytes(f,v)},portName:f=>{var v;return((v=this.midi)==null?void 0:v.getPortName(f))??"none"},findDt2Port:()=>{var f;return((f=this.midi)==null?void 0:f.findDt2Slot())??null},nowMs:()=>Math.floor(performance.now()),getBpm:()=>this.clock.getBpm(performance.now()),onChange:f=>{this.scheduleSnapshot(),(f==="sync_ok"||f==="mapping_added"||f==="mapping_replaced"||f==="mapping_deleted"||f==="mapping_toggled"||f==="mapping_reordered"||f==="feedback_added"||f==="feedback_replaced"||f==="feedback_deleted"||f==="feedback_toggled"||f==="snapshot_captured"||f==="snapshot_cleared"||f==="config_applied"||f==="profile_loaded")&&this.scheduleSave()},onLearnCapture:f=>{this.learnHandler&&this.learnHandler(f),this.scheduleSnapshot()}}),this.catalog=this.engine.getCatalog();const[l,c]=await Promise.all([this.storage.loadConfig(),this.storage.loadSession()]);c!=null&&c.port_bindings&&this.midi.loadSavedBindings(c.port_bindings),l&&this.engine.applyConfig(l);let m=await this.storage.listProfiles(this.profileSort);if(m.length===0&&!(c!=null&&c.profile_data)){const f=await this.storage.generateProfileName(),v={schema:2,mappings:[],feedback_rules:[],snapshots:{}},h=await this.storage.saveProfile(f,v);this.engine.loadProfile(v,h,!1),m=await this.storage.listProfiles(this.profileSort),await this.persistSession()}this.profiles=m,c!=null&&c.profile_data&&(this.engine.loadProfile(c.profile_data,c.active_profile,c.dirty),(e=c.ui)!=null&&e.tab&&["LIVE","CTRL","FBCK","PRFL"].includes(c.ui.tab)&&(this.activeTab=c.ui.tab),typeof((a=c.ui)==null?void 0:a.touchMode)=="boolean"&&(this.liveTouchMode=c.ui.touchMode)),await this.midi.connect(),this.ports=this.midi.getSlots(),this.engine.onPortsChanged(),this.startTicker(),this.refreshSnapshotNow(),(o=this.snapshot)!=null&&o.dt2_connected&&this.engine.runStartupCheck(),this.syncWakeLock(),this.ready=!0}catch(l){this.bootError=l instanceof Error?l.message:String(l),console.error("Greipr Web boot failed:",l)}}startTicker(){let e=0;const a=()=>{var o,l;if((o=this.engine)==null||o.tick(),e++,e>=8){e=0;const c=performance.now();this.bpm=this.clock.getBpm(c),this.clockLocked=this.clock.isClockLocked(c),this.wakeLockActive=this.wakeLock.isActive,((l=this.snapshot)!=null&&l.sync.active||this.activeTab==="LIVE")&&this.scheduleSnapshot()}};try{this.worker=new T_,this.worker.onmessage=a,this.worker.postMessage({type:"start",intervalMs:25})}catch{this.fallbackTimer=setInterval(a,25)}}scheduleSnapshot(){this.rafPending||(this.rafPending=!0,typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>{this.rafPending=!1,this.refreshSnapshotNow()}):setTimeout(()=>{this.rafPending=!1,this.refreshSnapshotNow()},16))}refreshSnapshotNow(){var a;if(!this.engine)return;const e=this.engine.getSnapshot();this.snapshot=e,e.last_meta_seq>this.lastMetaSeq&&(this.lastMetaSeq=e.last_meta_seq,(a=e.last_meta_event)!=null&&a.toast&&this.showToast(e.last_meta_event.toast,e.last_meta_event.ok===!1?"warn":"ok"))}scheduleSave(){this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.persistSession()},400)}async persistSession(){var o,l;if(!this.engine)return;const e=this.engine.exportConfig(),a=this.engine.exportProfile();await this.storage.saveConfig(e),await this.storage.saveSession({schema:1,active_profile:e.active_profile,dirty:((o=this.snapshot)==null?void 0:o.dirty)??!1,profile_data:a,port_bindings:(l=this.midi)==null?void 0:l.exportSavedBindings(),ui:{tab:this.activeTab,touchMode:this.liveTouchMode}})}async syncWakeLock(){var a;const e=((a=this.snapshot)==null?void 0:a.config.armed)??!1;await this.wakeLock.setWanted(e),this.wakeLockActive=this.wakeLock.isActive}showToast(e,a="info",o=2200){this.toastSeq+=1,this.toast={id:this.toastSeq,text:e,tone:a},this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null},o)}askConfirm(e){this.confirmDialog=e}closeConfirm(){this.confirmDialog=null}setTab(e){this.activeTab=e,this.scheduleSave()}toggleSettings(){this.settingsOpen=!this.settingsOpen}setLiveTouchMode(e){this.liveTouchMode=e,this.scheduleSave()}async reconnectMidi(){var a;if(!this.midi)return;await this.midi.connect()?(this.ports=this.midi.getSlots(),(a=this.engine)==null||a.onPortsChanged(),this.refreshSnapshotNow(),this.showToast("MIDI Connected","ok")):this.showToast(this.midiError||"MIDI access unavailable","err",3500)}reassignPortSlot(e,a){var o;(o=this.midi)==null||o.reassignSlot(e,a),this.scheduleSave()}setClockSource(e){this.clock.setSource(e),this.clockSource=e,this.bpm=this.clock.getBpm(performance.now()),this.clockLocked=this.clock.isClockLocked(performance.now())}setManualBpm(e){this.clock.setManualBpm(e),this.bpm=this.clock.getBpm(performance.now())}tapTempo(){const e=this.clock.tap(performance.now());this.clock.setSource("manual"),this.clockSource="manual",this.bpm=e,this.clockLocked=!1}setArmed(e){var a;(a=this.engine)==null||a.setArmed(e),this.refreshSnapshotNow(),this.syncWakeLock(),this.scheduleSave(),this.showToast(e?"OUTPUT ARMED":"SAFE MODE (MUTED)",e?"ok":"warn")}updateConfig(e){var a;(a=this.engine)==null||a.applyConfig(e),this.refreshSnapshotNow(),this.scheduleSave()}requestIdentify(){var e;(e=this.engine)==null||e.requestIdentify(),this.showToast("Identifying Digitakt II...","info")}requestSettings(e=!1){var a;(a=this.engine)==null||a.requestSettings(e),this.showToast("Reading DT2 0x54 Settings...","info")}requestSync(e){var a,o;if(!((a=this.snapshot)!=null&&a.dt2_connected)){this.showToast("Digitakt II not connected","warn");return}(o=this.engine)==null||o.requestSnapshot(e),this.refreshSnapshotNow()}panicReset(){var e;(e=this.engine)==null||e.panicReset(),this.refreshSnapshotNow(),this.showToast("PANIC RESET","warn")}selectSnapSlot(e){var a;(a=this.engine)==null||a.setActiveSnapSlot(e),this.refreshSnapshotNow()}recallSnapshot(e){if(!this.engine)return;const a=this.engine.recallSnapshot(e);this.refreshSnapshotNow();const o=e===0?"LS":`S${e}`;a>0?this.showToast(`LOAD ${o} (${a})`,"ok"):this.showToast(`${o} empty`,"warn")}captureSnapshot(e){if(!this.engine||e<1||e>4)return;const a=this.engine.captureSnapshot(e);this.refreshSnapshotNow(),this.scheduleSave(),this.showToast(`SAVED S${e} (${a} params)`,"ok")}clearSnapshot(e){!this.engine||e<1||e>4||(this.engine.clearSnapshot(e),this.refreshSnapshotNow(),this.scheduleSave(),this.showToast(`CLEARED S${e}`,"info"))}setMorph(e,a){var o,l;(l=this.engine)==null||l.setMorph(e,a??((o=this.snapshot)==null?void 0:o.active_snap_slot)??1),this.scheduleSnapshot()}resetMorph(){var e;(e=this.engine)==null||e.resetMorph(),this.refreshSnapshotNow()}touchSetMappingNorm(e,a){var o;(o=this.engine)==null||o.touchSetMappingNorm(e,a),this.scheduleSnapshot()}formatParamValue(e,a,o){var l;return((l=this.engine)==null?void 0:l.formatParamValue(e,a,o))??String(a??"--")}addMapping(e){var o;if(!this.engine)return null;const a=this.engine.addMapping(e);return this.refreshSnapshotNow(),this.selectedMappingIdx=(((o=this.snapshot)==null?void 0:o.mappings.length)??1)-1,this.scheduleSave(),a}replaceMapping(e,a){if(!this.engine)return null;const o=this.engine.replaceMapping(e,a);return this.refreshSnapshotNow(),this.scheduleSave(),o}deleteMapping(e){var o;if(!this.engine)return;this.engine.deleteMapping(e),this.refreshSnapshotNow();const a=((o=this.snapshot)==null?void 0:o.mappings.length)??0;a===0?this.selectedMappingIdx=null:this.selectedMappingIdx!==null&&this.selectedMappingIdx>=a&&(this.selectedMappingIdx=a-1),this.scheduleSave(),this.showToast("Mapping deleted","info")}toggleMapping(e){var a;(a=this.engine)==null||a.toggleMapping(e),this.refreshSnapshotNow(),this.scheduleSave()}reorderMapping(e,a){this.engine&&this.engine.reorderMapping(e,a)&&(this.selectedMappingIdx===e&&(this.selectedMappingIdx=a),this.refreshSnapshotNow(),this.scheduleSave())}dupMappingNextTrack(e){var o;if(!this.engine)return;const a=this.engine.dupMappingNextTrack(e);a&&(this.refreshSnapshotNow(),this.selectedMappingIdx=(((o=this.snapshot)==null?void 0:o.mappings.length)??1)-1,this.scheduleSave(),this.showToast(`Duplicated: ${a.name}`,"ok"))}mirrorMappingToFdbk(e){var o;if(!this.engine)return;const a=this.engine.mirrorMappingToFdbk(e);a?(this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((o=this.snapshot)==null?void 0:o.feedback_rules.length)??1)-1,this.scheduleSave(),this.showToast(`Mirrored to FDBK: ${a.name}`,"ok")):this.showToast("Cannot mirror this mapping to FDBK","warn")}addFeedback(e){var o;if(!this.engine)return null;const a=this.engine.addFeedback(e);return this.refreshSnapshotNow(),this.selectedFeedbackIdx=(((o=this.snapshot)==null?void 0:o.feedback_rules.length)??1)-1,this.scheduleSave(),a}replaceFeedback(e,a){if(!this.engine)return null;const o=this.engine.replaceFeedback(e,a);return this.refreshSnapshotNow(),this.scheduleSave(),o}deleteFeedback(e){var o;if(!this.engine)return;this.engine.deleteFeedback(e),this.refreshSnapshotNow();const a=((o=this.snapshot)==null?void 0:o.feedback_rules.length)??0;a===0?this.selectedFeedbackIdx=null:this.selectedFeedbackIdx!==null&&this.selectedFeedbackIdx>=a&&(this.selectedFeedbackIdx=a-1),this.scheduleSave(),this.showToast("Feedback rule deleted","info")}toggleFeedback(e){var a;(a=this.engine)==null||a.toggleFeedback(e),this.refreshSnapshotNow(),this.scheduleSave()}previewFeedback(e,a=127){var o;(o=this.engine)==null||o.previewFeedback(e,a)}pushAllFeedback(){if(!this.engine)return;const e=this.engine.refreshAllFeedback();this.showToast(`PUSHED ${e} LEDs`,"ok")}startLearn(e,a){var o;this.learnHandler=a,(o=this.engine)==null||o.startLearn(e),this.refreshSnapshotNow()}stopLearn(){var e;this.learnHandler=null,(e=this.engine)==null||e.stopLearn(),this.refreshSnapshotNow()}async refreshProfilesList(){this.profiles=await this.storage.listProfiles(this.profileSort)}async setProfileSort(e){this.profileSort=e,await this.refreshProfilesList()}async createNewProfile(e){if(!this.engine)return;const a=e!=null&&e.trim()?this.storage.sanitizeName(e.trim()):await this.storage.generateProfileName(),o={schema:2,mappings:[],feedback_rules:[],snapshots:{}},l=await this.storage.saveProfile(a,o);this.engine.loadProfile(o,l,!1),this.selectedMappingIdx=null,this.selectedFeedbackIdx=null,await this.refreshProfilesList(),this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Created ${l}`,"ok")}async loadProfileByName(e){if(!this.engine)return;const a=await this.storage.loadProfile(e);if(!a){this.showToast(`Profile "${e}" not found`,"err");return}this.engine.loadProfile(a,e,!1),this.selectedMappingIdx=a.mappings.length>0?0:null,this.selectedFeedbackIdx=a.feedback_rules.length>0?0:null,this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Loaded ${e}`,"ok")}async saveActiveProfile(){var l;if(!this.engine)return;const e=((l=this.snapshot)==null?void 0:l.config.active_profile)||await this.storage.generateProfileName(),a=this.engine.exportProfile(),o=await this.storage.saveProfile(e,a);this.engine.setActiveProfileName(o),this.engine.clearDirty(),await this.refreshProfilesList(),this.refreshSnapshotNow(),await this.persistSession(),this.showToast(`Saved ${o}`,"ok")}async cloneProfile(e,a){if(!this.engine)return;const o=e?await this.storage.loadProfile(e):this.engine.exportProfile();if(!o)return;const l=a!=null&&a.trim()?this.storage.sanitizeName(a.trim()):await this.storage.generateProfileName(),c=await this.storage.saveProfile(l,o);await this.refreshProfilesList(),this.showToast(`Cloned -> ${c}`,"ok")}async renameProfile(e,a){var c;if(!this.engine)return;const o=this.storage.sanitizeName(a.trim());if(!o||o===e)return;const l=await this.storage.loadProfile(e);l&&(await this.storage.saveProfile(o,l),await this.storage.deleteProfile(e),((c=this.snapshot)==null?void 0:c.config.active_profile)===e&&(this.engine.setActiveProfileName(o),this.refreshSnapshotNow(),await this.persistSession()),await this.refreshProfilesList(),this.showToast(`Renamed -> ${o}`,"ok"))}async deleteProfileByName(e){var a;if(((a=this.snapshot)==null?void 0:a.config.active_profile)===e){this.showToast("Active profile is locked","warn");return}await this.storage.deleteProfile(e),await this.refreshProfilesList(),this.showToast(`Deleted ${e}`,"info")}async importLuaProfile(e,a){if(!this.engine)return{ok:!1,errors:["Engine not ready"],warnings:[]};const o=this.engine.parseLuaProfile(a);if(!o.ok||!o.data)return{ok:!1,errors:o.errors,warnings:o.warnings};const l=e.replace(/\.lua$/i,""),c=await this.storage.saveProfile(l,o.data);return await this.refreshProfilesList(),this.showToast(`Imported ${c}.lua`,"ok"),{ok:!0,errors:[],warnings:o.warnings,savedName:c}}async exportProfileAsLua(e){var c;if(!this.engine)return null;const a=e||((c=this.snapshot)==null?void 0:c.config.active_profile)||"greipr_profile",o=e?await this.storage.loadProfile(e):this.engine.exportProfile();if(!o)return null;const l=this.engine.serializeLuaProfile(o);return{filename:`${this.storage.sanitizeName(a)}.lua`,content:l}}async exportFullBackup(){return this.storage.exportBackupBundle()}injectDemoMidi(e,a){var o;(o=this.engine)==null||o.onMidi(e,new Uint8Array(a)),this.refreshSnapshotNow()}destroy(){var e,a;this.worker&&(this.worker.postMessage({type:"stop"}),this.worker.terminate(),this.worker=null),this.fallbackTimer&&(clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.wakeLock.destroy(),(e=this.midi)==null||e.destroy(),(a=this.engine)==null||a.destroy(),this.engine=null}}Ds=new WeakMap,Us=new WeakMap,qs=new WeakMap,Bs=new WeakMap,js=new WeakMap,Gs=new WeakMap,Vs=new WeakMap,Ys=new WeakMap,Ks=new WeakMap,Hs=new WeakMap,$s=new WeakMap,zs=new WeakMap,Ws=new WeakMap,Xs=new WeakMap,Js=new WeakMap,Qs=new WeakMap,Zs=new WeakMap,eo=new WeakMap,no=new WeakMap,to=new WeakMap,ro=new WeakMap;const w=new M_;var R_=q('<span class="hold-fill svelte-a9bmwz"></span>'),A_=q('<button type="button"><!> <span class="hold-content svelte-a9bmwz"><!></span></button>');function Pu(r,e){Dr(e,!0);let a=dr(e,"holdMs",3,360),o=dr(e,"class",3,""),l=dr(e,"disabled",3,!1),c=dr(e,"title",3,""),m=Me(!1),f=Me(0),v=0,h=0,g=!1;function M(){if(!t(m))return;const ee=performance.now()-v;if(P(f,Math.min(1,ee/a()),!0),t(f)>=1){P(m,!1),g=!0,P(f,0),e.onTrigger();return}h=requestAnimationFrame(M)}function z(ee){l()||(ee.preventDefault(),P(m,!0),g=!1,P(f,0),v=performance.now(),h=requestAnimationFrame(M))}function W(){h&&cancelAnimationFrame(h),t(m)&&!g&&e.onTap&&e.onTap(),P(m,!1),P(f,0)}var F=A_(),be=k(F);{var Y=ee=>{var ie=R_();let Je;X(()=>Je=sa(ie,"",Je,{width:`${t(f)*100}%`})),A(ee,ie)};oe(be,ee=>{t(f)>0&&ee(Y)})}var Ee=p(be,2),pe=k(Ee);Gc(pe,()=>e.children),X(()=>{ve(F,1,`hold-btn ${o()??""}`,"svelte-a9bmwz"),F.disabled=l(),an(F,"title",c())}),I("pointerdown",F,z),I("pointerup",F,W),Ha("pointerleave",F,W),Ha("pointercancel",F,W),A(r,F),Ur()}da(["pointerdown","pointerup"]);var L_=q('<div class="modal-backdrop svelte-1efofyg" role="dialog" aria-modal="true"><div class="modal-card svelte-1efofyg"><div class="modal-title svelte-1efofyg"> </div> <div class="modal-msg svelte-1efofyg"> </div> <div class="modal-actions svelte-1efofyg"><button type="button">CANCEL</button> <button type="button"> </button></div></div></div>');function I_(r,e){Dr(e,!0);const a=J(()=>w.confirmDialog);async function o(){if(!t(a))return;const f=t(a).onConfirm;w.closeConfirm(),await f()}var l=Wa(),c=qn(l);{var m=f=>{var v=L_(),h=k(v),g=k(h),M=H(g,!0),z=p(g,2),W=H(z,!0),F=p(z,2),be=k(F),Y=p(be,2),Ee=H(Y,!0);X(()=>{an(v,"aria-label",t(a).title),j(M,t(a).title),j(W,t(a).message),ve(Y,1,Fc(t(a).danger?"danger":"primary")),j(Ee,t(a).confirmLabel??"CONFIRM")}),I("click",be,()=>w.closeConfirm()),I("click",Y,o),A(f,v)};oe(c,f=>{t(a)&&f(m)})}A(r,l),Ur()}da(["click"]);var O_=q('<div class="sync-scrim svelte-1h196cd" role="status" aria-live="polite"><div class="sync-badge svelte-1h196cd"><span class="spinner svelte-1h196cd"></span> <span> </span></div></div>');function N_(r,e){Dr(e,!0);var a=Wa(),o=qn(a);{var l=c=>{var m=O_(),f=k(m),v=p(k(f),2),h=H(v,!0);X(g=>j(h,g),[()=>e.status?e.status.toUpperCase():"SYNCING DT2..."]),A(c,m)};oe(o,c=>{e.active&&c(l)})}A(r,a),Ur()}var C_=q('<span class="fine-tag svelte-rdowpl">FINE</span>'),F_=q('<div class="pslider-head svelte-rdowpl"><span class="section-label"> </span> <span class="pslider-val tabular svelte-rdowpl"><!> </span></div>'),P_=q('<button type="button" class="step-btn svelte-rdowpl" aria-label="Decrease">−</button>'),D_=q('<div class="center-tick svelte-rdowpl"></div> <div class="fill svelte-rdowpl"></div>',1),U_=q('<div class="fill svelte-rdowpl"></div>'),q_=q('<button type="button" class="step-btn svelte-rdowpl" aria-label="Increase">+</button>'),B_=q('<div><!> <div class="pslider-row svelte-rdowpl"><!> <div class="track svelte-rdowpl" role="slider" tabindex="0"><div class="rail svelte-rdowpl"></div> <!> <div class="thumb svelte-rdowpl"></div></div> <!></div></div>');function Rt(r,e){Dr(e,!0);let a=dr(e,"label",3,""),o=dr(e,"step",3,1),l=dr(e,"bipolar",3,!1),c=dr(e,"showSteppers",3,!0),m=dr(e,"disabled",3,!1),f=Me(null),v=Me(!1),h=Me(!1),g=0,M=0,z=0;const W=J(()=>Math.max(1e-6,e.max-e.min)),F=J(()=>Math.max(0,Math.min(1,(e.value-e.min)/t(W))));function be(te){const Te=Math.round((te-e.min)/o())*o()+e.min;return Math.max(e.min,Math.min(e.max,Te))}function Y(te){m()||!t(f)||(te.preventDefault(),t(f).setPointerCapture(te.pointerId),P(v,!0),P(h,!1),g=te.clientX,M=te.clientY,z=e.value)}function Ee(te){if(!t(v)||!t(f))return;const Te=t(f).getBoundingClientRect(),Le=Math.max(40,Te.width),gn=te.clientX-g,V=Math.abs(te.clientY-M)>36;P(h,V);const i=V?.25:1,d=gn/Le*t(W)*i,x=be(z+d);x!==e.value&&e.onchange(x)}function pe(te){var Te;if(t(v)){P(v,!1),P(h,!1);try{(Te=t(f))==null||Te.releasePointerCapture(te.pointerId)}catch{}}}function ee(te){if(m())return;const Te=be(e.value+te*o());Te!==e.value&&e.onchange(Te)}var ie=B_();let Je;var Ye=k(ie);{var Xe=te=>{var Te=F_(),Le=k(Te),gn=H(Le,!0),pt=p(Le,2),V=k(pt);{var i=x=>{var S=C_();A(x,S)};oe(V,x=>{t(h)&&x(i)})}var d=p(V);X(()=>{j(gn,a()),j(d,` ${e.displayValue??e.value??""}`)}),A(te,Te)};oe(Ye,te=>{(a()||e.displayValue!==void 0)&&te(Xe)})}var $e=p(Ye,2),cn=k($e);{var de=te=>{var Te=P_();X(()=>Te.disabled=m()||e.value<=e.min),I("click",Te,()=>ee(-1)),A(te,Te)};oe(cn,te=>{c()&&te(de)})}var U=p(cn,2),Pe=p(k(U),2);{var vn=te=>{var Te=D_(),Le=p(qn(Te),2);let gn;X((pt,V)=>gn=sa(Le,"",gn,{left:pt,width:V}),[()=>`${Math.min(.5,t(F))*100}%`,()=>`${Math.abs(t(F)-.5)*100}%`]),A(te,Te)},En=te=>{var Te=U_();let Le;X(()=>Le=sa(Te,"",Le,{left:"0%",width:`${t(F)*100}%`})),A(te,Te)};oe(Pe,te=>{l()?te(vn):te(En,-1)})}var Yn=p(Pe,2);let Qn;Cu(U,te=>P(f,te),()=>t(f));var Zn=p(U,2);{var Ze=te=>{var Te=q_();X(()=>Te.disabled=m()||e.value>=e.max),I("click",Te,()=>ee(1)),A(te,Te)};oe(Zn,te=>{c()&&te(Ze)})}X(()=>{Je=ve(ie,1,"pslider svelte-rdowpl",null,Je,{disabled:m(),dragging:t(v)}),an(U,"aria-label",a()),an(U,"aria-valuemin",e.min),an(U,"aria-valuemax",e.max),an(U,"aria-valuenow",e.value),Qn=sa(Yn,"",Qn,{left:`${t(F)*100}%`})}),I("pointerdown",U,Y),I("pointermove",U,Ee),I("pointerup",U,pe),Ha("pointercancel",U,pe),I("keydown",U,te=>{(te.key==="ArrowRight"||te.key==="ArrowUp")&&(te.preventDefault(),ee(1)),(te.key==="ArrowLeft"||te.key==="ArrowDown")&&(te.preventDefault(),ee(-1))}),A(r,ie),Ur()}da(["click","pointerdown","pointermove","pointerup","keydown"]);var j_=q('<span class="safe-txt svelte-1pme8qr">SAFE MODE</span>'),G_=q('<span class="amber-txt svelte-1pme8qr">TAP SLOT TO SAVE</span>'),V_=q('<span class="slot-lbl"> </span> <span></span>',1),Y_=q('<button type="button" class="compact ghost clear-slot-btn svelte-1pme8qr" title="Clear selected snapshot"> </button>'),K_=q('<div class="morph-panel svelte-1pme8qr"><div class="morph-row svelte-1pme8qr"><!> <button type="button" class="compact">RESET</button></div></div>'),H_=q('<div class="empty-live svelte-1pme8qr"><div class="empty-title svelte-1pme8qr">NO MAPPINGS YET</div> <div class="empty-sub svelte-1pme8qr">Create a mapping in <strong>CTRL</strong> using 2-Way MIDI Learn, or import a <code>.lua</code> profile in <strong>PRFL</strong>.</div> <div class="empty-actions svelte-1pme8qr"><button type="button" class="primary">+ NEW MAPPING</button> <button type="button">IMPORT .LUA</button></div></div>'),$_=q('<span class="macro-tag svelte-1pme8qr"> </span>'),z_=q('<span class="pck-q svelte-1pme8qr">?</span>'),fi=q('<div class="meter-bar svelte-1pme8qr"></div>'),W_=q('<div class="meter-center svelte-1pme8qr"></div> <!>',1),X_=q('<div class="anchor-tick svelte-1pme8qr"></div> <div class="tip-hollow svelte-1pme8qr"></div>',1),J_=q('<div class="tip-dot svelte-1pme8qr"></div>'),Q_=q('<span class="macro-preview truncate svelte-1pme8qr"> </span>'),Z_=q('<div role="button" tabindex="0"><div class="mru-top svelte-1pme8qr"><div class="mru-name svelte-1pme8qr"><!> <span class="truncate svelte-1pme8qr"> </span></div> <div><!> </div></div> <div class="meter svelte-1pme8qr"><div class="meter-dots svelte-1pme8qr"></div> <!> <!></div> <div class="mru-sub svelte-1pme8qr"><span class="src-tag svelte-1pme8qr"> </span> <!></div></div>'),ef=q('<div class="mru-grid svelte-1pme8qr"></div>'),nf=q('<footer class="focus-bar svelte-1pme8qr"><div class="focus-info svelte-1pme8qr"><span class="pill"> </span> <span class="focus-arrow svelte-1pme8qr">→</span> <span class="focus-target truncate svelte-1pme8qr"> </span></div> <div class="focus-actions svelte-1pme8qr"><span class="focus-val tabular svelte-1pme8qr"> </span> <button type="button" class="compact">EDIT</button></div></footer>'),tf=q('<div class="live-page svelte-1pme8qr"><section class="stage-strip svelte-1pme8qr"><div class="snap-bar svelte-1pme8qr"><div class="snap-header svelte-1pme8qr"><span class="section-label"><!></span> <div class="snap-tools svelte-1pme8qr"><button type="button"> </button> <button type="button">MORPH</button> <button type="button" title="Enable horizontal touch dragging on telemetry cards"> </button></div></div> <div class="snap-slots svelte-1pme8qr"><!> <!></div></div> <!></section> <section class="telemetry-wrap scroll-y svelte-1pme8qr"><!></section> <!></div>');function rf(r,e){Dr(e,!0);const a=J(()=>w.snapshot),o=J(()=>{var O;return((O=t(a))==null?void 0:O.mru)??[]}),l=J(()=>{var O;return((O=t(a))==null?void 0:O.snapshots)??[]}),c=J(()=>{var O;return((O=t(a))==null?void 0:O.active_snap_slot)??1}),m=J(()=>{var O;return((O=t(a))==null?void 0:O.config.armed)??!0});let f=Me(null),v=Me(!1),h=Me(0);const g=J(()=>{if(t(o).length===0)return null;if(t(f)!==null){const O=t(o).find(ne=>ne.mapping_id===t(f));if(O)return O}return t(o)[0]});function M(O,ne){if(O===0){w.recallSnapshot(0);return}w.selectSnapSlot(O),t(v)?ne?w.askConfirm({title:`OVERWRITE S${O}?`,message:`Replace stored snapshot S${O} with current Digitakt II parameter values?`,confirmLabel:"OVERWRITE",onConfirm:()=>{w.captureSnapshot(O),P(v,!1)}}):(w.captureSnapshot(O),P(v,!1)):w.recallSnapshot(O)}function z(O,ne){O!==0&&(w.selectSnapSlot(O),ne?w.askConfirm({title:`SNAPSHOT S${O}`,message:`Overwrite S${O} with current values?`,confirmLabel:"OVERWRITE",onConfirm:()=>w.captureSnapshot(O)}):w.captureSnapshot(O))}function W(O){O<1||O>4||w.askConfirm({title:`CLEAR S${O}?`,message:`Remove all stored values from snapshot S${O}?`,confirmLabel:"CLEAR",danger:!0,onConfirm:()=>w.clearSnapshot(O)})}let F=Me(null),be=0,Y=0;function Ee(O,ne){if(P(f,ne.mapping_id,!0),!w.liveTouchMode)return;O.currentTarget.setPointerCapture(O.pointerId),P(F,ne.mapping_index,!0),be=O.clientX,Y=ne.norm??.5}function pe(O,ne){if(!w.liveTouchMode||t(F)!==ne.mapping_index)return;const Ve=O.currentTarget,xe=Math.max(80,Ve.getBoundingClientRect().width),Fn=(O.clientX-be)/xe,Oe=Math.max(0,Math.min(1,Y+Fn));w.touchSetMappingNorm(ne.mapping_index,Oe)}function ee(O){if(t(F)!==null){P(F,null);try{O.currentTarget.releasePointerCapture(O.pointerId)}catch{}}}function ie(O){w.selectedMappingIdx=O.mapping_index,w.setTab("CTRL")}function Je(O){if(!t(a)||!O.last_hit_ms)return 0;const ne=Math.max(0,t(a).now_ms-O.last_hit_ms);return ne>1800?0:1-ne/1800}var Ye=tf(),Xe=k(Ye),$e=k(Xe),cn=k($e),de=k(cn),U=k(de);{var Pe=O=>{var ne=j_();A(O,ne)},vn=O=>{var ne=G_();A(O,ne)},En=O=>{var ne=Mu();X(()=>{var Ve,xe;return j(ne,`SNAPSHOTS (${((Ve=t(a))==null?void 0:Ve.snap_param_count)??0??""}/${((xe=t(a))==null?void 0:xe.max_snap_params)??24??""})`)}),A(O,ne)};oe(U,O=>{t(m)?t(v)?O(vn,1):O(En,-1):O(Pe)})}var Yn=p(de,2),Qn=k(Yn);let Zn;var Ze=H(Qn,!0),te=p(Qn,2);let Te;var Le=p(te,2);let gn;var pt=H(Le,!0),V=p(cn,2),i=k(V);fn(i,17,()=>t(l),O=>O.slot,(O,ne)=>{const Ve=J(()=>t(ne).slot===t(c));{let xe=J(()=>t(Ve)?"selected":""),Fn=J(()=>t(ne).filled?"filled":""),Oe=J(()=>t(v)&&t(ne).slot>0?"save-target":""),Ue=J(()=>t(ne).slot===0?"Last Sync snapshot (recall only)":"Tap: recall • Hold: save");Pu(O,{get class(){return`snap-pill ${t(xe)??""} ${t(Fn)??""} ${t(Oe)??""}`},holdMs:450,onTap:()=>M(t(ne).slot,t(ne).filled),onTrigger:()=>z(t(ne).slot,t(ne).filled),get title(){return t(Ue)},children:(Re,_n)=>{var bn=V_(),ze=qn(bn),Kn=H(ze,!0),Hn=p(ze,2);let re;X(()=>{j(Kn,t(ne).label),re=ve(Hn,1,"slot-dot svelte-1pme8qr",null,re,{on:t(ne).filled})}),A(Re,bn)},$$slots:{default:!0}})}});var d=p(i,2);{var x=O=>{var ne=Y_(),Ve=H(ne);X(()=>j(Ve,`CLR S${t(c)??""}`)),I("click",ne,()=>W(t(c))),A(O,ne)};oe(d,O=>{var ne;t(c)>0&&((ne=t(l)[t(c)])!=null&&ne.filled)&&O(x)})}var S=p($e,2);{var $=O=>{var ne=K_(),Ve=k(ne),xe=k(Ve);{let Oe=J(()=>{var Re;return Math.round(((Re=t(a))!=null&&Re.morph.active?t(a).morph.pos:t(h))*100)}),Ue=J(()=>{var Re;return Math.round(((Re=t(a))!=null&&Re.morph.active?t(a).morph.pos:t(h))*100)});Rt(xe,{get label(){return`MORPH -> S${t(c)??""}`},get value(){return t(Oe)},min:0,max:100,get displayValue(){return`${t(Ue)??""}%`},showSteppers:!1,onchange:Re=>{P(h,Re/100),w.setMorph(t(h),t(c))}})}var Fn=p(xe,2);I("click",Fn,()=>{P(h,0),w.resetMorph()}),A(O,ne)};oe(S,O=>{w.morphStripOpen&&O($)})}var N=p(Xe,2),ae=k(N);{var Z=O=>{var ne=H_(),Ve=p(k(ne),4),xe=k(Ve),Fn=p(xe,2);I("click",xe,()=>w.setTab("CTRL")),I("click",Fn,()=>w.setTab("PRFL")),A(O,ne)},we=O=>{var ne=ef();fn(ne,21,()=>t(o),Ve=>Ve.mapping_id,(Ve,xe)=>{const Fn=J(()=>Je(t(xe))),Oe=J(()=>{var Se;return((Se=t(g))==null?void 0:Se.mapping_id)===t(xe).mapping_id}),Ue=J(()=>t(xe).norm??0);var Re=Z_();let _n,bn;var ze=k(Re),Kn=k(ze),Hn=k(Kn);{var re=Se=>{var Qe=$_(),mn=H(Qe);X(()=>j(mn,`M${t(xe).macro_count??""}`)),A(Se,Qe)};oe(Hn,Se=>{t(xe).is_macro&&Se(re)})}var rn=p(Hn,2),Wn=H(rn,!0),An=p(Kn,2);let _e;var en=k(An);{var R=Se=>{var Qe=z_();A(Se,Qe)};oe(en,Se=>{t(xe).waiting_pickup&&Se(R)})}var K=p(en),G=p(ze,2),ue=p(k(G),2);{var ye=Se=>{var Qe=W_(),mn=p(qn(Qe),2);{var Dn=he=>{var He=fi();let nn;X((E,tn)=>nn=sa(He,"",nn,{left:E,width:tn}),[()=>`${Math.min(.5,t(Ue))*100}%`,()=>`${Math.abs(t(Ue)-.5)*100}%`]),A(he,He)};oe(mn,he=>{t(xe).norm!==null&&he(Dn)})}A(Se,Qe)},Ce=Se=>{var Qe=fi();let mn;X(()=>mn=sa(Qe,"",mn,{left:"0%",width:`${t(Ue)*100}%`})),A(Se,Qe)};oe(ue,Se=>{t(xe).bipolar?Se(ye):t(xe).norm!==null&&Se(Ce,1)})}var Q=p(ue,2);{var ce=Se=>{var Qe=X_(),mn=qn(Qe);let Dn;var he=p(mn,2);let He;X(()=>{Dn=sa(mn,"",Dn,{left:`${t(xe).anchor_norm*100}%`}),He=sa(he,"",He,{left:`${t(Ue)*100}%`})}),A(Se,Qe)},yn=Se=>{var Qe=J_();let mn;X(()=>mn=sa(Qe,"",mn,{left:`${t(Ue)*100}%`})),A(Se,Qe)};oe(Q,Se=>{t(xe).waiting_pickup&&t(xe).anchor_norm!==null?Se(ce):t(xe).norm!==null&&Se(yn,1)})}var Pn=p(G,2),xn=k(Pn),Ne=H(xn,!0),Ke=p(xn,2);{var pn=Se=>{var Qe=Q_(),mn=H(Qe,!0);X(()=>j(mn,t(xe).target_preview)),A(Se,Qe)};oe(Ke,Se=>{t(xe).is_macro&&Se(pn)})}X(Se=>{_n=ve(Re,1,"mru-card svelte-1pme8qr",null,_n,{focused:t(Oe),touchable:w.liveTouchMode,dragging:t(F)===t(xe).mapping_index}),bn=sa(Re,"",bn,{"--glow":Se}),j(Wn,t(xe).label),_e=ve(An,1,"mru-val tabular svelte-1pme8qr",null,_e,{"pickup-wait":t(xe).waiting_pickup}),j(K,` ${t(xe).formatted_val??""}`),j(Ne,t(xe).source_compact)},[()=>t(Fn).toFixed(2)]),I("pointerdown",Re,Se=>Ee(Se,t(xe))),I("pointermove",Re,Se=>pe(Se,t(xe))),I("pointerup",Re,ee),Ha("pointercancel",Re,ee),I("click",Re,()=>P(f,t(xe).mapping_id,!0)),I("keydown",Re,Se=>{Se.key==="Enter"&&ie(t(xe))}),A(Ve,Re)}),A(O,ne)};oe(ae,O=>{t(o).length===0?O(Z):O(we,-1)})}var B=p(N,2);{var se=O=>{var ne=nf(),Ve=k(ne),xe=k(Ve),Fn=H(xe,!0),Oe=p(xe,4),Ue=H(Oe,!0),Re=p(Ve,2),_n=k(Re),bn=H(_n,!0),ze=p(_n,2);X(()=>{j(Fn,t(g).source_compact),j(Ue,t(g).target_preview||t(g).label),j(bn,t(g).formatted_val)}),I("click",ze,()=>ie(t(g))),A(O,ne)};oe(B,O=>{t(g)&&O(se)})}X(()=>{Zn=ve(Qn,1,"compact",null,Zn,{amber:t(v)}),j(Ze,t(v)?"CANCEL SAVE":"SAVE"),Te=ve(te,1,"compact",null,Te,{cyan:w.morphStripOpen}),gn=ve(Le,1,"compact",null,gn,{amber:w.liveTouchMode}),j(pt,w.liveTouchMode?"TOUCH ON":"LOCKED")}),I("click",Qn,()=>P(v,!t(v))),I("click",te,()=>w.morphStripOpen=!w.morphStripOpen),I("click",Le,()=>w.setLiveTouchMode(!w.liveTouchMode)),A(r,Ye),Ur()}da(["click","pointerdown","pointermove","pointerup","keydown"]);var af=Tu('<line stroke="#3c4254" stroke-width="1"></line>'),sf=Tu('<line stroke="#38bdf8" stroke-opacity="0.35" stroke-width="1"></line><circle r="3.5" fill="#38bdf8"></circle>',1),of=q('<span class="inv svelte-152zii0">INV</span>'),lf=q('<span class="rel svelte-152zii0">REL Δ</span>'),uf=q('<div class="curve-box svelte-152zii0"><svg class="curve-svg svelte-152zii0" aria-label="Transfer curve preview"><rect fill="#08090d" stroke="#222530" stroke-width="1"></rect><line stroke="#1a1d26" stroke-dasharray="2 3"></line><line stroke="#1a1d26" stroke-dasharray="2 3"></line><!><circle r="2.8"></circle><circle r="2.8"></circle><path fill="none" stroke-width="2" stroke-linecap="round"></path><!></svg> <div class="curve-meta svelte-152zii0"><span> </span> <!> <!></div></div>');function df(r,e){let a=dr(e,"domainMin",3,0),o=dr(e,"domainMax",3,127),l=dr(e,"curve",3,"linear"),c=dr(e,"rangeRel",3,!1),m=dr(e,"liveNorm",3,null);const f=160,v=84,h=10;function g(Ze){const te=Math.max(0,Math.min(1,Ze));return l()==="exponential"?te*te:l()==="logarithmic"?Math.sqrt(te):te}function M(Ze){const te=c()?-(o()-a()):a(),Te=c()?o()-a():o(),Le=Math.max(1,Te-te),gn=Math.max(0,Math.min(1,(Ze-te)/Le));return v-h-gn*(v-h*2)}const z=J(()=>{const te=[];for(let Te=0;Te<=32;Te++){const Le=Te/32,gn=g(Le),pt=e.min+(e.max-e.min)*gn,V=h+Le*(f-h*2),i=M(pt);te.push(`${Te===0?"M":"L"}${V.toFixed(1)},${i.toFixed(1)}`)}return te.join(" ")}),W=J(()=>e.min>e.max),F=J(()=>c()?M(0):null);var be=uf(),Y=k(be);an(Y,"viewBox","0 0 160 84");var Ee=k(Y);an(Ee,"x",h),an(Ee,"y",h),an(Ee,"width",f-h*2),an(Ee,"height",v-h*2);var pe=p(Ee);an(pe,"x1",f/2),an(pe,"y1",h),an(pe,"x2",f/2),an(pe,"y2",v-h);var ee=p(pe);an(ee,"x1",h),an(ee,"y1",v/2),an(ee,"x2",f-h),an(ee,"y2",v/2);var ie=p(ee);{var Je=Ze=>{var te=af();an(te,"x1",h),an(te,"x2",f-h),X(()=>{an(te,"y1",t(F)),an(te,"y2",t(F))}),A(Ze,te)};oe(ie,Ze=>{t(F)!==null&&Ze(Je)})}var Ye=p(ie);an(Ye,"cx",h);var Xe=p(Ye);an(Xe,"cx",f-h);var $e=p(Xe),cn=p($e);{var de=Ze=>{const te=J(()=>v-h-Math.max(0,Math.min(1,m()))*(v-h*2));var Te=sf(),Le=qn(Te);an(Le,"x1",h),an(Le,"x2",f-h);var gn=p(Le);an(gn,"cx",f-h),X(()=>{an(Le,"y1",t(te)),an(Le,"y2",t(te)),an(gn,"cy",t(te))}),A(Ze,Te)};oe(cn,Ze=>{m()!==null&&Ze(de)})}var U=p(Y,2),Pe=k(U),vn=H(Pe,!0),En=p(Pe,2);{var Yn=Ze=>{var te=of();A(Ze,te)};oe(En,Ze=>{t(W)&&Ze(Yn)})}var Qn=p(En,2);{var Zn=Ze=>{var te=lf();A(Ze,te)};oe(Qn,Ze=>{c()&&Ze(Zn)})}X((Ze,te)=>{an(Ye,"cy",Ze),an(Ye,"fill",t(W)?"#f5a623":"#7e8496"),an(Xe,"cy",te),an(Xe,"fill",t(W)?"#f5a623":"#f6f7fa"),an($e,"d",t(z)),an($e,"stroke",t(W)?"#f5a623":"#f6f7fa"),j(vn,l()==="exponential"?"EXP":l()==="logarithmic"?"LOG":"LIN")},[()=>M(e.min),()=>M(e.max)]),A(r,be)}var pi=q('<button type="button"> </button>'),cf=q('<div class="machine-pills svelte-1yakqni"></div>'),_f=q('<div class="na-box svelte-1yakqni"> </div>'),ff=q('<div class="enum-grid svelte-1yakqni"></div>'),pf=q('<div class="machine-body svelte-1yakqni"><div class="machine-meta svelte-1yakqni"><strong> </strong> <span class="pill tabular"> </span></div> <!></div>'),mf=q('<div class="sheet-backdrop svelte-1yakqni" role="presentation"><div class="sheet-card svelte-1yakqni" role="dialog" aria-modal="true" aria-label="Guided Machine Editor"><div class="sheet-head svelte-1yakqni"><div><div class="sheet-title svelte-1yakqni"> </div> <div class="sheet-sub svelte-1yakqni"> </div></div> <button type="button" class="compact">ESC</button></div> <!> <!> <div class="sheet-actions svelte-1yakqni"><button type="button">CANCEL</button> <button type="button" class="primary"> </button></div></div></div>');function hf(r,e){Dr(e,!0);const a=J(()=>e.param.machines??[]);let o=Me(0),l=Me(0);Rs(()=>{P(l,e.value,!0)});const c=J(()=>t(a)[t(o)]??null),m=J(()=>t(c)?w.formatParamValue(e.param.id,t(l),t(c).machine):w.formatParamValue(e.param.id,t(l)));var f=mf(),v=k(f),h=k(v),g=k(h),M=k(g),z=H(M),W=p(M,2),F=H(W),be=p(g,2),Y=p(h,2);{var Ee=$e=>{var cn=cf();fn(cn,23,()=>t(a),de=>de.machine,(de,U,Pe)=>{var vn=pi();let En;var Yn=H(vn,!0);X(()=>{En=ve(vn,1,"compact",null,En,{primary:t(Pe)===t(o)}),j(Yn,t(U).machine_label)}),I("click",vn,()=>{P(o,t(Pe),!0),t(U).na||P(l,Math.max(t(U).min,Math.min(t(U).max,t(l))),!0)}),A(de,vn)}),A($e,cn)};oe(Y,$e=>{t(a).length>0&&$e(Ee)})}var pe=p(Y,2);{var ee=$e=>{var cn=pf(),de=k(cn),U=k(de),Pe=H(U,!0),vn=p(U,2),En=H(vn),Yn=p(de,2);{var Qn=te=>{var Te=_f(),Le=H(Te);X(()=>j(Le,`Not used on ${t(c).machine_label??""} machine.`)),A(te,Te)},Zn=te=>{var Te=ff();fn(Te,21,()=>t(c).values,Bn,(Le,gn,pt)=>{const V=J(()=>t(c).min+pt);var i=pi();let d;var x=H(i,!0);X(()=>{d=ve(i,1,"compact",null,d,{primary:t(l)===t(V)}),j(x,t(gn).label||t(gn).short)}),I("click",i,()=>P(l,t(V))),A(Le,i)}),A(te,Te)},Ze=te=>{{let Te=J(()=>Math.max(t(c).min,Math.min(t(c).max,t(l)))),Le=J(()=>t(c).display_offset!==0);Rt(te,{get label(){return t(c).label},get value(){return t(Te)},get min(){return t(c).min},get max(){return t(c).max},get displayValue(){return t(m)},get bipolar(){return t(Le)},onchange:gn=>P(l,gn,!0)})}};oe(Yn,te=>{t(c).na?te(Qn):t(c).values&&t(c).values.length>0?te(Zn,1):te(Ze,-1)})}X(()=>{j(Pe,t(c).label),j(En,`RAW ${t(l)??""}`)}),A($e,cn)};oe(pe,$e=>{t(c)&&$e(ee)})}var ie=p(pe,2),Je=k(ie),Ye=p(Je,2),Xe=H(Ye);X(()=>{j(z,`GUIDED EDITOR — ${e.fieldLabel??""}`),j(F,`${e.param.section??""} · ${e.param.label??""} (CC ${e.param.cc??""})`),j(Xe,`APPLY (${t(m)??""})`)}),I("click",f,$e=>{$e.target===$e.currentTarget&&e.onClose()}),I("click",be,function(...$e){var cn;(cn=e.onClose)==null||cn.apply(this,$e)}),I("click",Je,function(...$e){var cn;(cn=e.onClose)==null||cn.apply(this,$e)}),I("click",Ye,()=>{e.onApply(t(l)),e.onClose()}),A(r,f),Ur()}da(["click"]);var ea=q('<button type="button"> </button>'),vf=q('<div class="empty-list svelte-1l0tawc"> </div>'),gf=q('<span class="pill"> </span>'),bf=q('<div role="button" tabindex="0"><div class="map-row-top svelte-1l0tawc"><div class="map-title svelte-1l0tawc"><span class="map-idx svelte-1l0tawc"> </span> <!> <span class="truncate svelte-1l0tawc"> </span></div> <button type="button" title="Enable / Disable"> </button></div> <div class="map-row-sub svelte-1l0tawc"><span class="src-lbl svelte-1l0tawc"> </span> <span class="arrow svelte-1l0tawc">→</span> <span class="dst-lbl truncate svelte-1l0tawc"> </span> <span class="live-val tabular svelte-1l0tawc"> </span></div></div>'),yf=q('<div class="empty-detail svelte-1l0tawc"><div class="empty-title svelte-1l0tawc">SELECT OR CREATE A MAPPING</div> <button type="button" class="primary">+ NEW MAPPING</button></div>'),kf=q('<span class="pill amber">DRAFT</span>'),wf=q('<button type="button" class="compact">CANCEL</button> <button type="button" class="compact amber solid">SAVE</button>',1),xf=q('<button type="button" class="compact" title="Duplicate mapping shifted to next track (T+1)">DUP T+1</button> <button type="button" class="compact" title="Create matching LED feedback rule in FDBK">→ FDBK</button> <button type="button" class="compact danger">DEL</button>',1),hs=q("<option> </option>"),Sf=q('<div class="field svelte-1l0tawc"><span class="section-label">GATE CH</span> <input type="number"/></div>'),Ef=q('<div class="gate-fields svelte-1l0tawc"><div class="form-grid-2 svelte-1l0tawc"><div class="field svelte-1l0tawc"><span class="section-label">GATE TYPE</span> <select><option>NONE (Off)</option><option>TMO (Activity Timeout)</option><option>CC</option><option>Note</option><option>2CM Rel</option><option>BOF Rel</option><option>SMG Rel</option><option>PitchBend</option><option>Ch Pressure</option><option>Poly Pressure</option></select></div> <!></div> <!> <!></div>'),Tf=q('<div class="form-grid-2 svelte-1l0tawc"><!> <!></div> <div class="gate-box svelte-1l0tawc"><div class="block-head svelte-1l0tawc"><button type="button" class="compact ghost"> </button> <button type="button"> </button></div> <!></div>',1),Mf=q('<button type="button" class="compact danger" title="Remove selected destination"> </button>'),Rf=q('<div class="field svelte-1l0tawc"><span class="section-label">META ACTION</span> <select></select></div>'),Af=q("<optgroup></optgroup>"),Lf=q('<div class="field svelte-1l0tawc"><span class="section-label">PARAMETER</span> <select></select></div>'),If=q('<div class="info-strip svelte-1l0tawc">WATCH TARGET — captured into Snapshots S1..S4 without a MIDI controller input.</div>'),Of=q('<button type="button" title="Relative delta offset (dMIN/dMAX) anchored to current DT2 value"> </button>'),Nf=q('<div class="field svelte-1l0tawc"><span class="section-label">TARGET SLOT</span> <select><option>Current Slot</option><option>LS (Last Sync)</option><option>Slot 1</option><option>Slot 2</option><option>Slot 3</option><option>Slot 4</option></select></div>'),Cf=q('<div class="field svelte-1l0tawc"><span class="section-label">SAVE SLOT</span> <select><option>Current Slot</option><option>Slot 1</option><option>Slot 2</option><option>Slot 3</option><option>Slot 4</option></select></div>'),Ff=q('<div class="field svelte-1l0tawc"><span class="section-label">SELECT SLOT</span> <div class="seg-group"></div></div>'),Pf=q('<div class="form-grid-2 svelte-1l0tawc"><div class="field svelte-1l0tawc"><span class="section-label">SET VALUE</span> <div class="seg-group"><button type="button">ARM</button> <button type="button">SAFE</button></div></div> <div class="field svelte-1l0tawc"><span class="section-label">MOMENTARY</span> <button type="button"> </button></div></div>'),Df=q('<div class="field svelte-1l0tawc"><span class="section-label">SYNC MODE</span> <div class="seg-group"></div></div>'),Uf=q('<div class="meta-args svelte-1l0tawc"><!></div>'),al=q('<button type="button" class="compact cyan">GUIDED</button>'),qf=q('<div class="range-row svelte-1l0tawc"><!> <!></div>'),Bf=q('<div class="range-row svelte-1l0tawc"><!> <!></div> <div class="range-row svelte-1l0tawc"><!> <!></div>',1),jf=q('<div class="curve-side svelte-1l0tawc"><!> <button type="button" class="compact">⇄ INVERT</button></div>'),Gf=q('<div class="field svelte-1l0tawc"><span class="section-label">CURVE</span> <div class="seg-group"></div></div>'),Vf=q('<div class="field svelte-1l0tawc"><span class="section-label">GLIDE RATE</span> <div class="seg-group"></div></div>'),Yf=q('<div class="field svelte-1l0tawc"><span class="section-label">ON RELEASE (REL)</span> <div class="seg-group"><button type="button">STAY</button> <button type="button">BACK</button></div></div>'),Kf=q('<div class="field svelte-1l0tawc"><span class="section-label">ENCODER STEP</span> <div class="seg-group"></div></div> <button type="button"> </button>',1),Hf=q('<!> <div class="toggles-row svelte-1l0tawc"><button type="button"> </button> <button type="button"> </button></div>',1),$f=q('<div class="shaping-layout svelte-1l0tawc"><div class="shaping-sliders svelte-1l0tawc"><!></div> <!></div> <div class="secondary-controls svelte-1l0tawc"><!> <!> <!> <!> <!> <!> <!></div>',1),zf=q('<div class="field svelte-1l0tawc"><div class="mode-head svelte-1l0tawc"><span class="section-label">MODE</span> <!></div> <div class="seg-group"></div></div> <!>',1),Wf=q('<div class="form-grid-2 svelte-1l0tawc"><div class="field svelte-1l0tawc"><span class="section-label">TRACK</span> <select><option>CUR (Active Track)</option><option>AUT (Auto Ch)</option><option>FX (Global FX Ch)</option><option>SYS (Meta Action)</option><optgroup label="Tracks 1–16"></optgroup></select></div> <!></div> <!>',1),Xf=q('<header><div class="detail-head-left svelte-1l0tawc"><button type="button" class="compact back-btn svelte-1l0tawc">← LIST</button> <span class="detail-badge svelte-1l0tawc"> </span> <!></div> <div class="detail-head-right svelte-1l0tawc"><!></div></header> <div class="detail-body scroll-y svelte-1l0tawc"><div class="card identity-card svelte-1l0tawc"><div class="field grow svelte-1l0tawc"><label class="section-label" for="map-name">MAPPING NAME</label> <div class="name-row svelte-1l0tawc"><input id="map-name" type="text"/> <button type="button" class="compact" title="Auto-generate name from target(s)">AUTO</button></div></div> <div class="toggles-row svelte-1l0tawc"><button type="button"> </button> <button type="button" title="Include in S1..S4 snapshots"> </button></div></div> <div class="inspector-grid svelte-1l0tawc"><section class="card block-card svelte-1l0tawc"><div class="block-head svelte-1l0tawc"><span class="section-label">1. SOURCE (CONTROLLER)</span> <button type="button"> </button></div> <div class="form-grid-2 svelte-1l0tawc"><div class="field svelte-1l0tawc"><span class="section-label">PORT</span> <select><option>ANY CONTROLLER</option><!><!></select></div> <div class="field svelte-1l0tawc"><span class="section-label">TYPE</span> <select><option>CC (Absolute)</option><option>2CM (Rel 1/127)</option><option>BOF (Rel 65/63)</option><option>SMG (Rel 1/65)</option><option>Note</option><option>NRPN</option><option>PitchBend</option><option>Ch Pressure (CAT)</option><option>Poly Pressure (PAT)</option><option>Watch Only (None)</option></select></div></div> <!></section> <section class="card block-card svelte-1l0tawc"><div class="block-head svelte-1l0tawc"><span class="section-label"> </span> <div class="head-btns svelte-1l0tawc"><button type="button"> </button> <button type="button" class="compact">+ DEST</button></div></div> <div class="dest-tabs svelte-1l0tawc"><!> <!></div> <!></section></div></div>',1),Jf=q('<div><section class="list-pane svelte-1l0tawc"><div class="pane-head svelte-1l0tawc"><div class="pane-head-row svelte-1l0tawc"><span class="section-label"> </span> <div class="head-btns svelte-1l0tawc"><button type="button" title="Auto-select mapping when moving physical controller">AUTO</button> <button type="button" class="compact primary">+ NEW</button></div></div> <input type="text" placeholder="Filter by name, CC, track, param..."/> <div class="filter-chips svelte-1l0tawc"></div></div> <div class="list-body scroll-y svelte-1l0tawc"><!></div></section> <section class="detail-pane svelte-1l0tawc"><!></section></div> <!>',1);function Qf(r,e){Dr(e,!0);const a=J(()=>w.snapshot),o=J(()=>w.catalog),l=J(()=>{var R;return((R=t(a))==null?void 0:R.mappings)??[]}),c=J(()=>{var R;return(R=t(a))==null?void 0:R.learn});let m=Me(""),f=Me("all"),v=Me(!0),h=Me("list"),g=Me(null),M=Me(!1),z=Me(null),W=Me(!1),F=Me(0),be=Me(!1),Y=Me(null),Ee=0;Rs(()=>{if(!(!t(a)||!t(v)||t(W))&&t(a).last_routed_seq>Ee&&t(a).last_routed_mapping_id!==null){Ee=t(a).last_routed_seq;const R=t(l).findIndex(K=>K.id===t(a).last_routed_mapping_id);R>=0&&(w.selectedMappingIdx=R)}});let pe="";function ee(R){return JSON.stringify({id:R.id,name:R.name,enabled:R.enabled,snap_include:R.snap_include,source:R.source,targets:R.targets})}Rs(()=>{const R=w.selectedMappingIdx;if(!(t(W)||t(M)))if(R!==null&&t(l)[R]){const K=t(l)[R],G=ee(K),ue=t(g)!==null&&t(z)===R&&t(g).id===K.id;if(ue&&G===pe)return;Je(R,ue)}else t(l).length>0&&t(g)===null?(w.selectedMappingIdx=0,Je(0,!1)):t(l).length===0&&(P(g,null),P(z,null),pe="")});function ie(R){return JSON.parse(JSON.stringify({id:R.id,name:R.name,enabled:R.enabled,snap_include:R.snap_include,source:R.source,targets:R.targets}))}function Je(R,K=!1){const G=t(l)[R];if(!G)return;const ue=ie(G);pe=ee(G),P(g,ue,!0),P(M,!1),P(z,R,!0),P(W,!1),K?P(F,Math.max(0,Math.min(t(F),Math.max(0,ue.targets.length-1))),!0):(P(F,0),P(be,!!(ue.source.gate_type&&ue.source.gate_type!=="none"),!0))}function Ye(R){if(t(W)){w.askConfirm({title:"DISCARD DRAFT?",message:"You have unsaved edits in the current mapping draft. Discard changes?",confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{w.stopLearn(),P(W,!1),P(M,!1),w.selectedMappingIdx=R,Je(R),P(h,"detail")}});return}w.stopLearn(),w.selectedMappingIdx=R,Je(R),P(h,"detail")}function Xe(){var G,ue;if(t(W)){w.showToast("Save or Cancel current draft first","warn");return}const R=((G=w.ports.find(ye=>!ye.isDt2))==null?void 0:G.slot)??2,K=((ue=w.ports.find(ye=>ye.slot===R))==null?void 0:ue.name)??null;P(g,{id:0,name:"New Mapping",enabled:!0,snap_include:!0,source:{port:R,port_name:K,type:"cc",enc_fmt:null,channel:1,number:0,gate_type:"none",gate_timeout_ms:0},targets:[{track:1,parameter_id:"filter.frequency",mode:"pickup",min:0,max:127,range_rel:!1,curve:"linear",invert:!1,mom:!1,enc_scale:1,nudge_step:1,nudge_cycle:!1,attr_beats:8,attr_return:!1}]},!0),P(M,!0),P(z,null),P(W,!0),P(F,0),P(be,!1),P(h,"detail")}function $e(){w.stopLearn(),P(W,!1),P(M,!1),w.selectedMappingIdx!==null&&t(l)[w.selectedMappingIdx]?Je(w.selectedMappingIdx):t(l).length>0?(w.selectedMappingIdx=0,Je(0)):(P(g,null),P(h,"list")),w.showToast("Draft discarded","info")}function cn(){var R;if(t(g))if(w.stopLearn(),t(M)||t(z)===null){w.addMapping(t(g)),P(M,!1),P(W,!1);const K=(((R=w.snapshot)==null?void 0:R.mappings.length)??1)-1;P(z,K),w.selectedMappingIdx=K,Je(K),w.showToast("Mapping created","ok")}else w.replaceMapping(t(z),t(g)),P(W,!1),Je(t(z),!0),w.showToast("Mapping saved","ok")}function de(R){t(g)&&(R(t(g)),P(W,!0))}const U=J(()=>{var R,K;return((R=t(g))==null?void 0:R.targets[t(F)])??((K=t(g))==null?void 0:K.targets[0])??null}),Pe=J(()=>{if(!t(o)||!t(U)||t(U).track==="sys")return null;for(const R of t(o).dt2_sections){const K=R.params.find(G=>G.id===t(U).parameter_id);if(K)return K}return null}),vn=J(()=>!t(o)||!t(U)||t(U).track!=="sys"?null:t(o).meta_actions.find(R=>R.id===t(U).parameter_id)??null),En=J(()=>{var R,K;return!!(((R=t(g))==null?void 0:R.source.type)==="cc"&&((K=t(g))!=null&&K.source.enc_fmt))}),Yn=J(()=>{var R;return!!((R=t(g))!=null&&R.source.gate_type&&t(g).source.gate_type!=="none")});function Qn(R){if(R.type==="cc"&&R.enc_fmt){if(R.enc_fmt==="twos-complement"||R.enc_fmt==="relative-1")return"2cm";if(R.enc_fmt==="binary-offset")return"bof";if(R.enc_fmt==="sign-magnitude")return"smg"}return R.type}function Zn(R){de(K=>{R==="2cm"?(K.source.type="cc",K.source.enc_fmt="twos-complement"):R==="bof"?(K.source.type="cc",K.source.enc_fmt="binary-offset"):R==="smg"?(K.source.type="cc",K.source.enc_fmt="sign-magnitude"):(K.source.type=R,K.source.enc_fmt=null);for(const G of K.targets){if(G.track==="sys")continue;const ue=Ze(K.source,G);ue.includes(G.mode)||(G.mode=ue[0])}})}function Ze(R,K){var G;if(K.track==="sys"){const ue=(G=t(o))==null?void 0:G.meta_actions.find(ye=>ye.id===K.parameter_id);return(ue==null?void 0:ue.modes)??["trigger"]}return R.type==="none"?["absolute"]:R.type==="cc"&&R.enc_fmt?["absolute","toggle","nudge"]:R.type==="note"?["toggle","set","nudge","glide","absolute"]:["pickup","absolute","scale","glide","toggle","set","nudge"]}function te(R,K){return R==="absolute"?K.type==="note"?"VEL":K.type==="cc"&&K.enc_fmt?"REL":"ABS":{pickup:"PCK",scale:"SCL",glide:"GLD",toggle:"TOG",set:"SET",nudge:"NDG",trigger:"TRG"}[R]??R.toUpperCase()}function Te(R){var K;if((K=t(c))!=null&&K.active&&t(c).mode===R){w.stopLearn();return}w.startLearn(R,G=>{if(R==="src"){de(ye=>{if(ye.source.port=G.port??ye.source.port,ye.source.port_name=G.port_name??ye.source.port_name,ye.source.type=G.type??"cc",ye.source.enc_fmt=G.enc_fmt??null,ye.source.channel=G.channel??1,ye.source.number=G.number??0,G.gate_type){ye.source.gate_type=G.gate_type,ye.source.gate_channel=G.gate_channel??G.channel??1,ye.source.gate_number=G.gate_number??0,P(be,!0);for(const Ce of ye.targets)Ce.track!=="sys"&&(Ce.mode="scale")}else if(G.type==="note")for(const Ce of ye.targets)Ce.track!=="sys"&&(Ce.mode="toggle");else if(G.enc_fmt)for(const Ce of ye.targets)Ce.track!=="sys"&&(Ce.mode="absolute")});const ue=G.gate_type?"PAIRED POS+GATE":G.enc_fmt?`SRC: ${G.enc_fmt.toUpperCase()}`:`SRC LEARNED (CH${G.channel} #${G.number})`;w.showToast(ue,"ok")}else R==="gate"?(de(ue=>{const ye=G.type==="cc"&&G.enc_fmt==="twos-complement"?"2cm":G.type==="cc"&&G.enc_fmt==="binary-offset"?"bof":G.type==="cc"&&G.enc_fmt==="sign-magnitude"?"smg":G.type??"cc";ue.source.gate_type=ye,ue.source.gate_port=G.port??null,ue.source.gate_port_name=G.port_name??null,ue.source.gate_channel=G.channel??1,ue.source.gate_number=G.number??0,P(be,!0)}),w.showToast(`GATE LEARNED (CH${G.channel} #${G.number})`,"ok")):R==="dst"&&G.parameter_id&&(de(ue=>{const ye=ue.targets[t(F)];ye&&(ye.track=G.track??1,ye.parameter_id=G.parameter_id,Le(ye),t(M)&&(ue.name=gn(ue.targets)))}),w.showToast(`DST: ${G.track} ${G.parameter_id}`,"ok"))})}function Le(R){if(!t(o))return;if(R.track==="sys"){const G=t(o).meta_actions.find(ue=>ue.id===R.parameter_id)??t(o).meta_actions[0];G&&(R.parameter_id=G.id,R.mode=G.default_mode,R.meta_arg=G.default_arg,R.meta_arg2=G.default_arg2);return}let K;for(const G of t(o).dt2_sections)if(K=G.params.find(ue=>ue.id===R.parameter_id),K)break;K&&(R.range_rel=!1,R.min=K.min,R.max=K.max)}function gn(R){var ye;if(!R.length)return"Mapping";const K=R[0],G=K.track==="sys"?"SYS":K.track==="fx"?"FX":K.track==="auto"?"AUT":K.track==="current"?"CUR":`T${K.track}`;let ue=K.parameter_id;if(t(o))if(K.track==="sys")ue=((ye=t(o).meta_actions.find(Ce=>Ce.id===K.parameter_id))==null?void 0:ye.short)??ue;else for(const Ce of t(o).dt2_sections){const Q=Ce.params.find(ce=>ce.id===K.parameter_id);if(Q){ue=Q.short;break}}return R.length>1?`${G} ${ue} +${R.length-1}`:`${G} ${ue}`}function pt(){de(R=>{const K=R.targets[R.targets.length-1],G=K?JSON.parse(JSON.stringify(K)):{track:1,parameter_id:"filter.frequency",mode:"pickup",min:0,max:127,curve:"linear"};R.targets.push(G),P(F,R.targets.length-1)})}function V(R){!t(g)||t(g).targets.length<=1||de(K=>{K.targets.splice(R,1),P(F,Math.max(0,Math.min(t(F),K.targets.length-1)),!0)})}function i(R){de(K=>{var Q;const G=K.targets[t(F)];if(!G||!t(o))return;const ue=R==="fx"||R==="auto"||R==="current"||R==="sys"?R:Number(R),ye=G.track==="fx",Ce=G.track==="sys";if(G.track=ue,ue==="sys")G.parameter_id=((Q=t(o).meta_actions[0])==null?void 0:Q.id)??"meta.snap_load",Le(G);else if(ue==="fx"&&!ye){const ce=t(o).dt2_sections.find(yn=>yn.is_fx);ce!=null&&ce.params[0]&&(G.parameter_id=ce.params[0].id,Le(G))}else ue!=="fx"&&(ye||Ce)&&(G.parameter_id="filter.frequency",G.mode=Ze(K.source,G)[0],Le(G))})}function d(){de(R=>{const K=R.targets[t(F)];if(!K||!t(Pe))return;const G=Math.max(1,t(Pe).max-t(Pe).min);K.range_rel=!K.range_rel,K.range_rel?(K.min=0,K.max=Math.min(32,G)):(K.min=t(Pe).min,K.max=t(Pe).max)})}const x=J(()=>{const R=t(m).trim().toLowerCase();return t(l).map((K,G)=>({m:K,index:G})).filter(({m:K})=>t(f)==="macro"&&K.targets.length<=1||t(f)==="fx"&&!K.targets.some(G=>G.track==="fx")||t(f)==="sys"&&!K.targets.some(G=>G.track==="sys")||t(f)==="cur"&&!K.targets.some(G=>G.track==="current")?!1:R?K.name.toLowerCase().includes(R)||K.source_label.toLowerCase().includes(R)||K.target_labels.some(G=>G.toLowerCase().includes(R)):!0)}),S=J(()=>{if(!t(o)||!t(U))return[];const R=t(U).track==="fx";return t(o).dt2_sections.filter(K=>K.is_fx===R)}),$=J(()=>{if(!t(Pe)||!t(U))return{lo:0,hi:127};if(t(U).range_rel){const R=Math.max(1,t(Pe).max-t(Pe).min);return{lo:-R,hi:R}}return{lo:t(Pe).min,hi:t(Pe).max}});function N(R){return!t(U)||!t(Pe)?String(R):t(U).range_rel?R>0?`+${R}`:String(R):w.formatParamValue(t(Pe).id,R)}var ae=Jf(),Z=qn(ae);let we;var B=k(Z),se=k(B),O=k(se),ne=k(O),Ve=H(ne),xe=p(ne,2),Fn=k(xe);let Oe;var Ue=p(Fn,2),Re=p(O,2),_n=p(Re,2);fn(_n,20,()=>[["all","ALL"],["macro","MACRO"],["cur","CUR"],["fx","FX"],["sys","SYS"]],Bn,(R,K)=>{var G=J(()=>sl(K,2));let ue=()=>t(G)[0],ye=()=>t(G)[1];var Ce=ea();let Q;var ce=H(Ce,!0);X(()=>{Q=ve(Ce,1,"chip svelte-1l0tawc",null,Q,{active:t(f)===ue()}),j(ce,ye())}),I("click",Ce,()=>P(f,ue(),!0)),A(R,Ce)});var bn=p(se,2),ze=k(bn);{var Kn=R=>{var K=vf(),G=H(K,!0);X(()=>j(G,t(l).length===0?"No mappings yet. Tap + NEW to create one.":"No matches.")),A(R,K)},Hn=R=>{var K=Wa(),G=qn(K);fn(G,17,()=>t(x),({m:ue,index:ye})=>ue.id,(ue,ye)=>{let Ce=()=>t(ye).m,Q=()=>t(ye).index;const ce=J(()=>!t(M)&&t(z)===Q()),yn=J(()=>{var fe;return((fe=t(a))==null?void 0:fe.last_routed_mapping_id)===Ce().id&&t(a).now_ms-(Ce().last_hit_ms??0)<900});var Pn=bf();let xn;var Ne=k(Pn),Ke=k(Ne),pn=k(Ke),Se=H(pn),Qe=p(pn,2);{var mn=fe=>{var mt=gf(),St=H(mt);X(()=>j(St,`M${Ce().targets.length??""}`)),A(fe,mt)};oe(Qe,fe=>{Ce().targets.length>1&&fe(mn)})}var Dn=p(Qe,2),he=H(Dn,!0),He=p(Ke,2);let nn;var E=H(He,!0),tn=p(Ne,2),$n=k(tn),kt=H($n,!0),wt=p($n,4),Zt=H(wt,!0),Ht=p(wt,2),xt=H(Ht,!0);X(fe=>{xn=ve(Pn,1,"map-row svelte-1l0tawc",null,xn,{selected:t(ce),disabled:!Ce().enabled,hot:t(yn)}),j(Se,`M${Q()+1}`),j(he,Ce().name||Ce().target_labels[0]||"Untitled"),nn=ve(He,1,"en-toggle svelte-1l0tawc",null,nn,{on:Ce().enabled}),j(E,Ce().enabled?"ON":"OFF"),j(kt,Ce().source_compact),j(Zt,fe),j(xt,Ce().primary_formatted)},[()=>Ce().target_labels.join(" + ")]),I("click",Pn,()=>Ye(Q())),I("keydown",Pn,fe=>{fe.key==="Enter"&&Ye(Q())}),I("click",He,fe=>{fe.stopPropagation(),w.toggleMapping(Q())}),A(ue,Pn)}),A(R,K)};oe(ze,R=>{t(x).length===0?R(Kn):R(Hn,-1)})}var re=p(B,2),rn=k(re);{var Wn=R=>{var K=yf(),G=p(k(K),2);I("click",G,Xe),A(R,K)},An=R=>{var K=Xf(),G=qn(K);let ue;var ye=k(G),Ce=k(ye),Q=p(Ce,2),ce=H(Q,!0),yn=p(Q,2);{var Pn=qe=>{var We=kf();A(qe,We)};oe(yn,qe=>{t(W)&&qe(Pn)})}var xn=p(ye,2),Ne=k(xn);{var Ke=qe=>{var We=wf(),Sn=qn(We),zn=p(Sn,2);I("click",Sn,$e),I("click",zn,cn),A(qe,We)},pn=qe=>{var We=xf(),Sn=qn(We),zn=p(Sn,2),ot=p(zn,2);I("click",Sn,()=>w.dupMappingNextTrack(t(z))),I("click",zn,()=>w.mirrorMappingToFdbk(t(z))),I("click",ot,()=>{var Pt;const Nt=t(z);w.askConfirm({title:`DELETE M${Nt+1}?`,message:`Delete "${(Pt=t(g))==null?void 0:Pt.name}"?`,confirmLabel:"DELETE",danger:!0,onConfirm:()=>{w.deleteMapping(Nt),P(h,"list")}})}),A(qe,We)};oe(Ne,qe=>{t(W)?qe(Ke):t(z)!==null&&qe(pn,1)})}var Se=p(G,2),Qe=k(Se),mn=k(Qe),Dn=p(k(mn),2),he=k(Dn),He=p(he,2),nn=p(mn,2),E=k(nn);let tn;var $n=H(E,!0),kt=p(E,2);let wt;var Zt=H(kt),Ht=p(Qe,2),xt=k(Ht),fe=k(xt),mt=p(k(fe),2);let St;var at=H(mt,!0),sn=p(fe,2),Ln=k(sn),Tn=p(k(Ln),2),Gn=k(Tn);Gn.value=Gn.__value=0;var et=p(Gn);fn(et,17,()=>w.ports.filter(qe=>!qe.isDt2),Bn,(qe,We)=>{var Sn=hs(),zn=H(Sn),ot={};X(()=>{j(zn,`P${t(We).slot??""}: ${t(We).name??""}`),ot!==(ot=t(We).slot)&&(Sn.value=(Sn.__value=ot)??"")}),A(qe,Sn)});var nt=p(et);{var Ct=qe=>{var We=hs(),Sn=H(We),zn={};X(()=>{j(Sn,`P${t(g).source.port??""}: ${(t(g).source.port_name||"Offline")??""}`),zn!==(zn=t(g).source.port)&&(We.value=(We.__value=zn)??"")}),A(qe,We)},$t=J(()=>t(g).source.port&&!w.ports.some(qe=>{var We;return qe.slot===((We=t(g))==null?void 0:We.source.port)}));oe(nt,qe=>{t($t)&&qe(Ct)})}var qr;ur(Tn);var ca=p(Ln,2),Er=p(k(ca),2),cr=k(Er);cr.value=cr.__value="cc";var ga=p(cr);ga.value=ga.__value="2cm";var ba=p(ga);ba.value=ba.__value="bof";var Tr=p(ba);Tr.value=Tr.__value="smg";var Mr=p(Tr);Mr.value=Mr.__value="note";var _r=p(Mr);_r.value=_r.__value="nrpn";var _a=p(_r);_a.value=_a.__value="pitchbend";var Qr=p(_a);Qr.value=Qr.__value="channel-pressure";var on=p(Qr);on.value=on.__value="poly-pressure";var In=p(on);In.value=In.__value="none";var On;ur(Er);var Xn=p(sn,2);{var Ft=qe=>{var We=Tf(),Sn=qn(We),zn=k(Sn);{let jt=J(()=>t(g).source.channel||1);Rt(zn,{label:"CHANNEL",get value(){return t(jt)},min:1,max:16,onchange:y=>de(ht=>ht.source.channel=y)})}var ot=p(zn,2);{var Nt=jt=>{{let y=J(()=>t(g).source.type==="note"?"NOTE #":t(g).source.type==="nrpn"?"NRPN #":"CC #"),ht=J(()=>t(g).source.number||0),nr=J(()=>t(g).source.type==="nrpn"?16383:127);Rt(jt,{get label(){return t(y)},get value(){return t(ht)},min:0,get max(){return t(nr)},onchange:Gt=>de(kn=>kn.source.number=Gt)})}};oe(ot,jt=>{t(g).source.type!=="pitchbend"&&t(g).source.type!=="channel-pressure"&&jt(Nt)})}var Pt=p(Sn,2),pr=k(Pt),_t=k(pr),mr=H(_t),hr=p(_t,2);let vr;var Za=H(hr,!0),pa=p(pr,2);{var ps=jt=>{var y=Ef(),ht=k(y),nr=k(ht),Gt=p(k(nr),2),kn=k(Gt);kn.value=kn.__value="none";var lt=p(kn);lt.value=lt.__value="timeout";var Un=p(lt);Un.value=Un.__value="cc";var Et=p(Un);Et.value=Et.__value="note";var It=p(Et);It.value=It.__value="2cm";var vt=p(It);vt.value=vt.__value="bof";var st=p(vt);st.value=st.__value="smg";var Rr=p(st);Rr.value=Rr.__value="pitchbend";var Vt=p(Rr);Vt.value=Vt.__value="channel-pressure";var Ar=p(Vt);Ar.value=Ar.__value="poly-pressure";var gt;ur(Gt);var ft=p(nr,2);{var bt=Tt=>{var Vn=Sf(),Nn=p(k(Vn),2);an(Nn,"min",1),an(Nn,"max",16),X(()=>li(Nn,t(g).source.gate_channel??t(g).source.channel)),I("input",Nn,wn=>de(it=>it.source.gate_channel=Math.max(1,Math.min(16,Number(wn.target.value)||1)))),A(Tt,Vn)};oe(ft,Tt=>{t(g).source.gate_type&&t(g).source.gate_type!=="none"&&t(g).source.gate_type!=="timeout"&&Tt(bt)})}var tt=p(ht,2);{var jr=Tt=>{{let Vn=J(()=>t(g).source.gate_number??0);Rt(Tt,{label:"GATE CC / NOTE #",get value(){return t(Vn)},min:0,max:127,onchange:Nn=>de(wn=>wn.source.gate_number=Nn)})}};oe(tt,Tt=>{t(g).source.gate_type&&t(g).source.gate_type!=="none"&&t(g).source.gate_type!=="timeout"&&Tt(jr)})}var Gr=p(tt,2);{var gr=Tt=>{{let Vn=J(()=>t(g).source.gate_timeout_ms??(t(g).source.gate_type==="timeout"?300:0)),Nn=J(()=>t(g).source.gate_type==="timeout"?100:0),wn=J(()=>t(g).source.gate_timeout_ms??0);Rt(Tt,{label:"GATE TIMEOUT (MS)",get value(){return t(Vn)},get min(){return t(Nn)},max:1500,step:10,get displayValue(){return`${t(wn)??""} ms`},onchange:it=>de(rt=>rt.source.gate_timeout_ms=it)})}};oe(Gr,Tt=>{t(g).source.gate_type&&t(g).source.gate_type!=="none"&&Tt(gr)})}X(()=>{gt!==(gt=t(g).source.gate_type??"none")&&(Gt.value=(Gt.__value=gt)??"",ar(Gt,gt))}),I("change",Gt,Tt=>{const Vn=Tt.target.value;de(Nn=>{Nn.source.gate_type=Vn,Vn==="timeout"&&!(Nn.source.gate_timeout_ms&&Nn.source.gate_timeout_ms>0)&&(Nn.source.gate_timeout_ms=300)})}),A(jt,y)};oe(pa,jt=>{t(be)&&jt(ps)})}X(jt=>{var y,ht,nr;j(mr,`${t(be)?"▾":"▸"} VALUE + GATE (${jt??""})`),vr=ve(hr,1,"compact",null,vr,{amber:((y=t(c))==null?void 0:y.active)&&t(c).mode==="gate","pulse-amber":((ht=t(c))==null?void 0:ht.active)&&t(c).mode==="gate"}),j(Za,(nr=t(c))!=null&&nr.active&&t(c).mode==="gate"?"LISTENING...":"LEARN GATE")},[()=>(t(g).source.gate_type??"none").toUpperCase()]),I("click",_t,()=>P(be,!t(be))),I("click",hr,()=>Te("gate")),A(qe,We)};oe(Xn,qe=>{t(g).source.type!=="none"&&qe(Ft)})}var qt=p(xt,2),Lt=k(qt),De=k(Lt),fr=H(De),er=p(De,2),Xa=k(er);let Ja;var Yo=H(Xa,!0),uo=p(Xa,2),co=p(Lt,2),Qa=k(co);fn(Qa,17,()=>t(g).targets,Bn,(qe,We,Sn)=>{const zn=J(()=>t(We).track==="sys"?"SYS":t(We).track==="fx"?"FX":t(We).track==="current"?"CUR":t(We).track==="auto"?"AUT":`T${t(We).track}`),ot=J(()=>(()=>{var _t;if(!t(o))return"";if(t(We).track==="sys")return((_t=t(o).meta_actions.find(mr=>mr.id===t(We).parameter_id))==null?void 0:_t.short)??"";for(const mr of t(o).dt2_sections){const hr=mr.params.find(vr=>vr.id===t(We).parameter_id);if(hr)return hr.short}return""})());var Nt=ea();let Pt;var pr=H(Nt);X(()=>{Pt=ve(Nt,1,"compact dest-tab",null,Pt,{primary:Sn===t(F)}),j(pr,`D${Sn+1}: ${t(zn)??""}${t(ot)?` ${t(ot)}`:""}`)}),I("click",Nt,()=>P(F,Sn,!0)),A(qe,Nt)});var Bt=p(Qa,2);{var Br=qe=>{var We=Mf(),Sn=H(We);X(()=>j(Sn,`− D${t(F)+1}`)),I("click",We,()=>V(t(F))),A(qe,We)};oe(Bt,qe=>{t(g).targets.length>1&&qe(Br)})}var ct=p(co,2);{var fa=qe=>{var We=Wa(),Sn=qn(We);Lu(Sn,()=>`${t(g).id}-${t(F)}`,zn=>{var ot=Wf(),Nt=qn(ot),Pt=k(Nt),pr=p(k(Pt),2),_t=k(pr);_t.value=_t.__value="current";var mr=p(_t);mr.value=mr.__value="auto";var hr=p(mr);hr.value=hr.__value="fx";var vr=p(hr);vr.value=vr.__value="sys";var Za=p(vr);fn(Za,20,()=>Array.from({length:16},(kn,lt)=>lt+1),Bn,(kn,lt)=>{var Un=hs(),Et=H(Un),It={};X(vt=>{j(Et,`Track ${lt??""}`),It!==(It=vt)&&(Un.value=(Un.__value=It)??"")},[()=>String(lt)]),A(kn,Un)});var pa;ur(pr);var ps=p(Pt,2);{var jt=kn=>{var lt=Rf(),Un=p(k(lt),2);fn(Un,21,()=>t(o).meta_actions,Bn,(It,vt)=>{var st=hs(),Rr=H(st),Vt={};X(()=>{j(Rr,`${t(vt).short??""} — ${t(vt).label??""}`),Vt!==(Vt=t(vt).id)&&(st.value=(st.__value=Vt)??"")}),A(It,st)});var Et;ur(Un),X(()=>{Et!==(Et=t(U).parameter_id)&&(Un.value=(Un.__value=Et)??"",ar(Un,Et))}),I("change",Un,It=>de(vt=>{const st=vt.targets[t(F)];st.parameter_id=It.target.value,Le(st)})),A(kn,lt)},y=kn=>{var lt=Lf(),Un=p(k(lt),2);fn(Un,21,()=>t(S),Bn,(It,vt)=>{var st=Af();fn(st,21,()=>t(vt).params,Bn,(Rr,Vt)=>{var Ar=hs(),gt=H(Ar),ft={};X(()=>{j(gt,`${t(Vt).label??""} (CC ${t(Vt).cc??""})`),ft!==(ft=t(Vt).id)&&(Ar.value=(Ar.__value=ft)??"")}),A(Rr,Ar)}),X(()=>an(st,"label",t(vt).label)),A(It,st)});var Et;ur(Un),X(()=>{Et!==(Et=t(U).parameter_id)&&(Un.value=(Un.__value=Et)??"",ar(Un,Et))}),I("change",Un,It=>de(vt=>{const st=vt.targets[t(F)];st.parameter_id=It.target.value,Le(st)})),A(kn,lt)};oe(ps,kn=>{t(U).track==="sys"?kn(jt):kn(y,-1)})}var ht=p(Nt,2);{var nr=kn=>{var lt=If();A(kn,lt)},Gt=kn=>{var lt=zf(),Un=qn(lt),Et=k(Un),It=p(k(Et),2);{var vt=gt=>{var ft=Of();let bt;var tt=H(ft,!0);X(()=>{bt=ve(ft,1,"compact",null,bt,{cyan:t(U).range_rel}),j(tt,t(U).range_rel?"REL Δ ON":"ABS RANGE")}),I("click",ft,d),A(gt,ft)};oe(It,gt=>{t(U).track!=="sys"&&!t(En)&&t(U).mode!=="nudge"&&gt(vt)})}var st=p(Et,2);fn(st,21,()=>Ze(t(g).source,t(U)),Bn,(gt,ft)=>{var bt=ea();let tt;var jr=H(bt,!0);X(Gr=>{tt=ve(bt,1,"seg-btn",null,tt,{active:t(U).mode===t(ft)}),j(jr,Gr)},[()=>te(t(ft),t(g).source)]),I("click",bt,()=>de(Gr=>{Gr.targets[t(F)].mode=t(ft)})),A(gt,bt)});var Rr=p(Un,2);{var Vt=gt=>{var ft=Uf(),bt=k(ft);{var tt=Vn=>{var Nn=Nf(),wn=p(k(Nn),2),it=k(wn);it.value=it.__value="cur";var rt=p(it);rt.value=rt.__value="0";var ut=p(rt);ut.value=ut.__value="1";var Mt=p(ut);Mt.value=Mt.__value="2";var Dt=p(Mt);Dt.value=Dt.__value="3";var dt=p(Dt);dt.value=dt.__value="4";var Yt;ur(wn),X(lr=>{Yt!==(Yt=lr)&&(wn.value=(wn.__value=Yt)??"",ar(wn,Yt))},[()=>String(t(U).meta_arg??"cur")]),I("change",wn,lr=>{const Lr=lr.target.value;de(Ir=>{Ir.targets[t(F)].meta_arg=Lr==="cur"?"cur":Number(Lr)})}),A(Vn,Nn)},jr=Vn=>{var Nn=Cf(),wn=p(k(Nn),2),it=k(wn);it.value=it.__value="cur";var rt=p(it);rt.value=rt.__value="1";var ut=p(rt);ut.value=ut.__value="2";var Mt=p(ut);Mt.value=Mt.__value="3";var Dt=p(Mt);Dt.value=Dt.__value="4";var dt;ur(wn),X(Yt=>{dt!==(dt=Yt)&&(wn.value=(wn.__value=dt)??"",ar(wn,dt))},[()=>String(t(U).meta_arg??"cur")]),I("change",wn,Yt=>{const lr=Yt.target.value;de(Lr=>{Lr.targets[t(F)].meta_arg=lr==="cur"?"cur":Number(lr)})}),A(Vn,Nn)},Gr=Vn=>{var Nn=Ff(),wn=p(k(Nn),2);fn(wn,20,()=>[1,2,3,4],Bn,(it,rt)=>{var ut=ea();let Mt;var Dt=H(ut);X(dt=>{Mt=ve(ut,1,"seg-btn",null,Mt,{active:dt}),j(Dt,`S${rt??""}`)},[()=>Number(t(U).meta_arg)===rt]),I("click",ut,()=>de(dt=>dt.targets[t(F)].meta_arg=rt)),A(it,ut)}),A(Vn,Nn)},gr=Vn=>{var Nn=Pf(),wn=k(Nn),it=p(k(wn),2),rt=k(it);let ut;var Mt=p(rt,2);let Dt;var dt=p(wn,2),Yt=p(k(dt),2);let lr;var Lr=H(Yt);X(()=>{ut=ve(rt,1,"seg-btn",null,ut,{active:t(U).meta_arg==="arm"}),Dt=ve(Mt,1,"seg-btn",null,Dt,{active:t(U).meta_arg!=="arm"}),lr=ve(Yt,1,"",null,lr,{primary:t(U).mom}),j(Lr,`MOM: ${t(U).mom?"ON":"OFF"}`)}),I("click",rt,()=>de(Ir=>Ir.targets[t(F)].meta_arg="arm")),I("click",Mt,()=>de(Ir=>Ir.targets[t(F)].meta_arg="safe")),I("click",Yt,()=>de(Ir=>Ir.targets[t(F)].mom=!Ir.targets[t(F)].mom)),A(Vn,Nn)},Tt=Vn=>{var Nn=Df(),wn=p(k(Nn),2);fn(wn,20,()=>["cur","smart","active","full"],Bn,(it,rt)=>{var ut=ea();let Mt;var Dt=H(ut,!0);X(dt=>{Mt=ve(ut,1,"seg-btn",null,Mt,{active:(t(U).meta_arg??"cur")===rt}),j(Dt,dt)},[()=>rt.toUpperCase()]),I("click",ut,()=>de(dt=>dt.targets[t(F)].meta_arg=rt)),A(it,ut)}),A(Vn,Nn)};oe(bt,Vn=>{t(vn).id==="meta.snap_load"||t(vn).id==="meta.morph"?Vn(tt):t(vn).id==="meta.snap_save"?Vn(jr,1):t(vn).id==="meta.snap_slot"&&t(U).mode==="trigger"?Vn(Gr,2):t(vn).id==="meta.arm"&&t(U).mode==="set"?Vn(gr,3):t(vn).id==="meta.sync"&&Vn(Tt,4)})}A(gt,ft)},Ar=gt=>{var ft=$f(),bt=qn(ft),tt=k(bt),jr=k(tt);{var Gr=_=>{var b=qf(),T=k(b);{let ke=J(()=>t(U).range_rel?t(U).mode==="set"?"dVAL":"dTGT":t(U).mode==="set"?"VAL":"TARGET"),me=J(()=>N(t(U).max)),Ae=J(()=>t(U).range_rel||t(Pe).display_offset!==0);Rt(T,{get label(){return t(ke)},get value(){return t(U).max},get min(){return t($).lo},get max(){return t($).hi},get displayValue(){return t(me)},get bipolar(){return t(Ae)},onchange:ge=>de(ln=>ln.targets[t(F)].max=ge)})}var D=p(T,2);{var le=ke=>{var me=al();I("click",me,()=>P(Y,"max")),A(ke,me)};oe(D,ke=>{t(Pe).machines&&!t(U).range_rel&&ke(le)})}A(_,b)},gr=_=>{var b=Bf(),T=qn(b),D=k(T);{let L=J(()=>t(U).range_rel?"dMIN":"MIN"),Ie=J(()=>N(t(U).min)),Be=J(()=>t(U).range_rel||t(Pe).display_offset!==0);Rt(D,{get label(){return t(L)},get value(){return t(U).min},get min(){return t($).lo},get max(){return t($).hi},get displayValue(){return t(Ie)},get bipolar(){return t(Be)},onchange:un=>de(Ot=>Ot.targets[t(F)].min=un)})}var le=p(D,2);{var ke=L=>{var Ie=al();I("click",Ie,()=>P(Y,"min")),A(L,Ie)};oe(le,L=>{t(Pe).machines&&!t(U).range_rel&&L(ke)})}var me=p(T,2),Ae=k(me);{let L=J(()=>t(U).range_rel?"dMAX":"MAX"),Ie=J(()=>N(t(U).max)),Be=J(()=>t(U).range_rel||t(Pe).display_offset!==0);Rt(Ae,{get label(){return t(L)},get value(){return t(U).max},get min(){return t($).lo},get max(){return t($).hi},get displayValue(){return t(Ie)},get bipolar(){return t(Be)},onchange:un=>de(Ot=>Ot.targets[t(F)].max=un)})}var ge=p(Ae,2);{var ln=L=>{var Ie=al();I("click",Ie,()=>P(Y,"max")),A(L,Ie)};oe(ge,L=>{t(Pe).machines&&!t(U).range_rel&&L(ln)})}A(_,b)};oe(jr,_=>{t(U).mode==="set"||t(U).mode==="glide"&&(!t(Yn)||t(g).source.type==="note")?_(Gr):_(gr,-1)})}var Tt=p(tt,2);{var Vn=_=>{var b=jf(),T=k(b);{let le=J(()=>t(U).curve??"linear");df(T,{get min(){return t(U).min},get max(){return t(U).max},get domainMin(){return t(Pe).min},get domainMax(){return t(Pe).max},get curve(){return t(le)},get rangeRel(){return t(U).range_rel}})}var D=p(T,2);I("click",D,()=>de(le=>{const ke=le.targets[t(F)],me=ke.min;ke.min=ke.max,ke.max=me})),A(_,b)},Nn=J(()=>["pickup","absolute","scale"].includes(t(U).mode)&&!t(En));oe(Tt,_=>{t(Nn)&&_(Vn)})}var wn=p(bt,2),it=k(wn);{var rt=_=>{var b=Gf(),T=p(k(b),2);fn(T,20,()=>[["linear","LIN"],["exponential","EXP"],["logarithmic","LOG"]],Bn,(D,le)=>{var ke=J(()=>sl(le,2));let me=()=>t(ke)[0],Ae=()=>t(ke)[1];var ge=ea();let ln;var L=H(ge,!0);X(()=>{ln=ve(ge,1,"seg-btn",null,ln,{active:(t(U).curve??"linear")===me()}),j(L,Ae())}),I("click",ge,()=>de(Ie=>Ie.targets[t(F)].curve=me())),A(D,ge)}),A(_,b)},ut=J(()=>["pickup","absolute","scale"].includes(t(U).mode)&&!t(En)||t(U).mode==="glide"&&(!t(Yn)||t(g).source.type==="note"));oe(it,_=>{t(ut)&&_(rt)})}var Mt=p(it,2);{var Dt=_=>{var b=Vf(),T=p(k(b),2);fn(T,21,()=>t(o).glide_rates,Bn,(D,le)=>{var ke=ea();let me;var Ae=H(ke,!0);X(()=>{me=ve(ke,1,"seg-btn",null,me,{active:(t(U).attr_beats??8)===t(le).beats}),j(Ae,t(le).label)}),I("click",ke,()=>de(ge=>ge.targets[t(F)].attr_beats=t(le).beats)),A(D,ke)}),A(_,b)};oe(Mt,_=>{t(U).mode==="glide"&&_(Dt)})}var dt=p(Mt,2);{var Yt=_=>{var b=Yf(),T=p(k(b),2),D=k(T);let le;var ke=p(D,2);let me;X(()=>{le=ve(D,1,"seg-btn",null,le,{active:!t(U).attr_return}),me=ve(ke,1,"seg-btn",null,me,{active:t(U).attr_return})}),I("click",D,()=>de(Ae=>Ae.targets[t(F)].attr_return=!1)),I("click",ke,()=>de(Ae=>Ae.targets[t(F)].attr_return=!0)),A(_,b)},lr=J(()=>t(Yn)&&["pickup","absolute","scale","glide"].includes(t(U).mode)||t(U).mode==="glide");oe(dt,_=>{t(lr)&&_(Yt)})}var Lr=p(dt,2);{var Ir=_=>{var b=Kf(),T=qn(b),D=p(k(T),2);fn(D,21,()=>t(o).enc_scales,Bn,(Ae,ge)=>{var ln=ea();let L;var Ie=H(ln,!0);X(()=>{L=ve(ln,1,"seg-btn",null,L,{active:(t(U).enc_scale??1)===t(ge).scale}),j(Ie,t(ge).label)}),I("click",ln,()=>de(Be=>Be.targets[t(F)].enc_scale=t(ge).scale)),A(Ae,ln)});var le=p(T,2);let ke;var me=H(le);X(()=>{ke=ve(le,1,"compact",null,ke,{amber:t(U).invert}),j(me,`INVERT DIR: ${t(U).invert?"YES":"NO"}`)}),I("click",le,()=>de(Ae=>Ae.targets[t(F)].invert=!Ae.targets[t(F)].invert)),A(_,b)};oe(Lr,_=>{t(En)&&t(U).mode==="absolute"&&_(Ir)})}var Pa=p(Lr,2);{var _o=_=>{var b=ea();let T;var D=H(b);X(()=>{T=ve(b,1,"compact",null,T,{amber:t(U).invert}),j(D,`INVERT: ${t(U).invert?"YES":"NO"}`)}),I("click",b,()=>de(le=>le.targets[t(F)].invert=!le.targets[t(F)].invert)),A(_,b)};oe(Pa,_=>{t(U).mode==="toggle"&&_(_o)})}var fo=p(Pa,2);{var n=_=>{var b=ea();let T;var D=H(b);X(()=>{T=ve(b,1,"compact",null,T,{cyan:t(U).mom}),j(D,`MOMENTARY (RESTORE ON RELEASE): ${t(U).mom?"ON":"OFF"}`)}),I("click",b,()=>de(le=>le.targets[t(F)].mom=!le.targets[t(F)].mom)),A(_,b)};oe(fo,_=>{t(U).mode==="set"&&_(n)})}var s=p(fo,2);{var u=_=>{var b=Hf(),T=qn(b);{let L=J(()=>t(U).nudge_step??1),Ie=J(()=>Math.min(64,Math.max(1,t(Pe).max-t(Pe).min)));Rt(T,{label:"NUDGE STEP",get value(){return t(L)},min:1,get max(){return t(Ie)},onchange:Be=>de(un=>un.targets[t(F)].nudge_step=Be)})}var D=p(T,2),le=k(D);let ke;var me=H(le),Ae=p(le,2);let ge;var ln=H(Ae);X(()=>{ke=ve(le,1,"compact",null,ke,{cyan:t(U).nudge_cycle}),j(me,`CYCLE: ${t(U).nudge_cycle?"ON":"OFF"}`),ge=ve(Ae,1,"compact",null,ge,{amber:t(U).invert}),j(ln,`DIRECTION: ${t(U).invert?"DOWN (−)":"UP (+)"}`)}),I("click",le,()=>de(L=>L.targets[t(F)].nudge_cycle=!L.targets[t(F)].nudge_cycle)),I("click",Ae,()=>de(L=>L.targets[t(F)].invert=!L.targets[t(F)].invert)),A(_,b)};oe(s,_=>{t(U).mode==="nudge"&&_(u)})}A(gt,ft)};oe(Rr,gt=>{t(U).track==="sys"&&t(vn)?gt(Vt):t(Pe)&&gt(Ar,1)})}A(kn,lt)};oe(ht,kn=>{t(g).source.type==="none"?kn(nr):kn(Gt,-1)})}X(kn=>{pa!==(pa=kn)&&(pr.value=(pr.__value=pa)??"",ar(pr,pa))},[()=>String(t(U).track)]),I("change",pr,kn=>i(kn.target.value)),A(zn,ot)}),A(qe,We)};oe(ct,qe=>{t(U)&&t(o)&&qe(fa)})}X(qe=>{var We,Sn,zn,ot,Nt,Pt;ue=ve(G,1,"detail-head svelte-1l0tawc",null,ue,{"is-dirty":t(W)}),j(ce,t(M)?"NEW*":`M${(t(z)??0)+1}${t(W)?"*":""}`),li(he,t(g).name),tn=ve(E,1,"compact",null,tn,{primary:t(g).enabled}),j($n,t(g).enabled?"ENABLED":"MUTED"),wt=ve(kt,1,"compact",null,wt,{cyan:t(g).snap_include}),j(Zt,`SNAP: ${t(g).snap_include?"ON":"OFF"}`),St=ve(mt,1,"compact amber",null,St,{solid:((We=t(c))==null?void 0:We.active)&&t(c).mode==="src","pulse-amber":((Sn=t(c))==null?void 0:Sn.active)&&t(c).mode==="src"}),j(at,(zn=t(c))!=null&&zn.active&&t(c).mode==="src"?t(c).probing?"PROBING REL...":"LISTENING... (ESC)":"LEARN SRC"),qr!==(qr=t(g).source.port??0)&&(Tn.value=(Tn.__value=qr)??"",ar(Tn,qr)),On!==(On=qe)&&(Er.value=(Er.__value=On)??"",ar(Er,On)),j(fr,`2. DESTINATIONS (${t(g).targets.length??""} ${t(g).targets.length>1?"MACRO":"TARGET"})`),Ja=ve(Xa,1,"compact amber",null,Ja,{solid:((ot=t(c))==null?void 0:ot.active)&&t(c).mode==="dst","pulse-amber":((Nt=t(c))==null?void 0:Nt.active)&&t(c).mode==="dst"}),j(Yo,(Pt=t(c))!=null&&Pt.active&&t(c).mode==="dst"?"TURN DT2...":"LEARN DST")},[()=>Qn(t(g).source)]),I("click",Ce,()=>{t(W)?w.showToast("Save or Cancel draft first","warn"):P(h,"list")}),I("input",he,qe=>de(We=>We.name=qe.target.value)),I("click",He,()=>de(qe=>qe.name=gn(qe.targets))),I("click",E,()=>de(qe=>qe.enabled=!qe.enabled)),I("click",kt,()=>de(qe=>qe.snap_include=!qe.snap_include)),I("click",mt,()=>Te("src")),I("change",Tn,qe=>{const We=Number(qe.target.value),Sn=w.ports.find(zn=>zn.slot===We);de(zn=>{zn.source.port=We===0?null:We,zn.source.port_name=(Sn==null?void 0:Sn.name)??null})}),I("change",Er,qe=>Zn(qe.target.value)),I("click",Xa,()=>Te("dst")),I("click",uo,pt),A(R,K)};oe(rn,R=>{t(g)?R(An,-1):R(Wn)})}var _e=p(Z,2);{var en=R=>{{let K=J(()=>t(Y).toUpperCase()),G=J(()=>t(Y)==="min"?t(U).min:t(U).max);hf(R,{get param(){return t(Pe)},get fieldLabel(){return t(K)},get value(){return t(G)},onApply:ue=>{de(ye=>{const Ce=ye.targets[t(F)];t(Y)==="min"?Ce.min=ue:Ce.max=ue})},onClose:()=>P(Y,null)})}};oe(_e,R=>{t(Y)&&t(Pe)&&t(U)&&R(en)})}X(()=>{we=ve(Z,1,"ctrl-shell svelte-1l0tawc",null,we,{"show-detail":t(h)==="detail"}),j(Ve,`MAPPINGS (${t(l).length??""})`),Oe=ve(Fn,1,"compact",null,Oe,{cyan:t(v)})}),I("click",Fn,()=>P(v,!t(v))),I("click",Ue,Xe),Eo(Re,()=>t(m),R=>P(m,R)),A(r,ae),Ur()}da(["click","keydown","input","change"]);var Zf=q('<div class="empty-list svelte-1qq7y6g">No feedback rules yet. Tap + NEW or mirror from CTRL.</div>'),ep=q('<div role="button" tabindex="0"><div class="row-top svelte-1qq7y6g"><div class="row-title svelte-1qq7y6g"><span class="row-idx svelte-1qq7y6g"> </span> <span class="truncate svelte-1qq7y6g"> </span></div> <button type="button"> </button></div> <div class="row-sub svelte-1qq7y6g"><span class="tabular val-chip svelte-1qq7y6g"> </span> <span class="arrow svelte-1qq7y6g">→</span> <span class="truncate svelte-1qq7y6g"> </span></div></div>'),np=q('<div class="empty-detail svelte-1qq7y6g"><div class="empty-title svelte-1qq7y6g">SELECT OR CREATE A FEEDBACK RULE</div> <button type="button" class="primary">+ NEW RULE</button></div>'),tp=q('<span class="pill amber">DRAFT</span>'),rp=q('<button type="button" class="compact">CANCEL</button> <button type="button" class="compact amber solid">SAVE</button>',1),ap=q('<button type="button" class="compact cyan" title="Send test LED pulse to controller">TEST LED</button> <button type="button" class="compact danger">DEL</button>',1),vs=q("<option> </option>"),mi=q("<select></select>"),sp=q("<optgroup></optgroup>"),op=q('<div class="form-grid-2 svelte-1qq7y6g"><div class="field svelte-1qq7y6g"><span class="section-label">TRACK / SCOPE</span> <select><option>SYS (Greipr State)</option><option>CUR (Active Track)</option><option>AUT (Auto Ch)</option><option>FX (Global FX)</option><optgroup label="Tracks 1–16"></optgroup></select></div> <div class="field svelte-1qq7y6g"><span class="section-label">PARAMETER</span> <!></div></div>'),lp=q('<span class="pill cyan"> </span>'),hi=q('<button type="button"> </button>'),ip=q('<button type="button" class="compact danger"> </button>'),up=q('<div class="form-grid-2 svelte-1qq7y6g"><!> <!></div>'),dp=q('<!> <div class="form-grid-2 svelte-1qq7y6g"><!> <!></div>',1),cp=q('<div class="form-grid-2 svelte-1qq7y6g"><!> <!></div> <!>',1),_p=q('<div class="form-grid-2 svelte-1qq7y6g"><div class="field svelte-1qq7y6g"><span class="section-label">PORT</span> <select><option>NONE</option><!><!></select></div> <div class="field svelte-1qq7y6g"><span class="section-label">MIDI TYPE</span> <div class="seg-group"><button type="button">NOTE</button> <button type="button">CC</button></div></div></div> <div class="form-grid-2 svelte-1qq7y6g"><!> <!></div> <div class="field svelte-1qq7y6g"><span class="section-label">FEEDBACK MODE</span> <div class="seg-group"></div></div> <!> <div class="foot-actions svelte-1qq7y6g"><button type="button"> </button> <button type="button" class="compact cyan">PREVIEW ON LED</button></div>',1),fp=q('<header><div class="detail-head-left svelte-1qq7y6g"><button type="button" class="compact back-btn svelte-1qq7y6g">← LIST</button> <span class="detail-badge svelte-1qq7y6g"> </span> <!></div> <div class="detail-head-right svelte-1qq7y6g"><!></div></header> <div class="detail-body scroll-y svelte-1qq7y6g"><div class="inspector-grid svelte-1qq7y6g"><section class="card block-card svelte-1qq7y6g"><div class="block-head svelte-1qq7y6g"><span class="section-label">1. SOURCE (DIGITAKT II / SYS)</span> <button type="button"> </button></div> <!> <div class="src-domain-info svelte-1qq7y6g"><span> </span> <!></div></section> <section class="card block-card svelte-1qq7y6g"><div class="block-head svelte-1qq7y6g"><span class="section-label"> </span> <div class="head-btns svelte-1qq7y6g"><button type="button"> </button> <button type="button" class="compact">+ LED</button></div></div> <div class="dest-tabs svelte-1qq7y6g"><!> <!></div> <!></section></div></div>',1),pp=q('<div><section class="list-pane svelte-1qq7y6g"><div class="pane-head svelte-1qq7y6g"><div class="pane-head-row svelte-1qq7y6g"><span class="section-label"> </span> <div class="head-btns svelte-1qq7y6g"><button type="button" class="compact cyan">PUSH ALL</button> <button type="button" class="compact primary">+ NEW</button></div></div></div> <div class="list-body scroll-y svelte-1qq7y6g"><!></div></section> <section class="detail-pane svelte-1qq7y6g"><!></section></div>');function mp(r,e){Dr(e,!0);const a=J(()=>w.snapshot),o=J(()=>w.catalog),l=J(()=>{var N;return((N=t(a))==null?void 0:N.feedback_rules)??[]}),c=J(()=>{var N;return(N=t(a))==null?void 0:N.learn});let m=Me("list"),f=Me(null),v=Me(!1),h=Me(null),g=Me(!1),M=Me(0),z="";function W(N){return JSON.stringify({id:N.id,name:N.name,enabled:N.enabled,source:N.source,dests:N.dests})}Rs(()=>{const N=w.selectedFeedbackIdx;if(!(t(g)||t(v)))if(N!==null&&t(l)[N]){const ae=t(l)[N],Z=W(ae),we=t(f)!==null&&t(h)===N&&t(f).id===ae.id;if(we&&Z===z)return;F(N,we)}else t(l).length>0&&t(f)===null?(w.selectedFeedbackIdx=0,F(0,!1)):t(l).length===0&&(P(f,null),P(h,null),z="")});function F(N,ae=!1){const Z=t(l)[N];if(!Z)return;const we=JSON.parse(JSON.stringify({id:Z.id,name:Z.name,enabled:Z.enabled,source:Z.source,dests:Z.dests}));z=W(Z),P(f,we,!0),P(v,!1),P(h,N,!0),P(g,!1),ae?P(M,Math.max(0,Math.min(t(M),Math.max(0,we.dests.length-1))),!0):P(M,0)}function be(N){if(t(g)){w.askConfirm({title:"DISCARD DRAFT?",message:"Discard unsaved edits to this feedback rule?",confirmLabel:"DISCARD",danger:!0,onConfirm:()=>{w.stopLearn(),P(g,!1),P(v,!1),w.selectedFeedbackIdx=N,F(N),P(m,"detail")}});return}w.stopLearn(),w.selectedFeedbackIdx=N,F(N),P(m,"detail")}function Y(){var Z,we;if(t(g)){w.showToast("Save or Cancel current draft first","warn");return}const N=((Z=w.ports.find(B=>!B.isDt2))==null?void 0:Z.slot)??2,ae=((we=w.ports.find(B=>B.slot===N))==null?void 0:we.name)??null;P(f,{id:0,name:"New LED Rule",enabled:!0,source:{track:1,parameter_id:"track.mute"},dests:[{port:N,port_name:ae,type:"note",channel:15,number:36,mode:"gate",min:0,max:127,threshold:1,out_val:127,invert:!1}]},!0),P(v,!0),P(h,null),P(g,!0),P(M,0),P(m,"detail")}function Ee(){w.stopLearn(),P(g,!1),P(v,!1),w.selectedFeedbackIdx!==null&&t(l)[w.selectedFeedbackIdx]?F(w.selectedFeedbackIdx):t(l).length>0?(w.selectedFeedbackIdx=0,F(0)):(P(f,null),P(m,"list"))}function pe(){var N;if(t(f))if(w.stopLearn(),t(v)||t(h)===null){w.addFeedback(t(f)),P(v,!1),P(g,!1);const ae=(((N=w.snapshot)==null?void 0:N.feedback_rules.length)??1)-1;P(h,ae),w.selectedFeedbackIdx=ae,F(ae),w.showToast("Feedback rule created","ok")}else w.replaceFeedback(t(h),t(f)),P(g,!1),F(t(h),!0),w.showToast("Feedback rule saved","ok")}function ee(N){t(f)&&(N(t(f)),P(g,!0))}const ie=J(()=>{var N,ae;return((N=t(f))==null?void 0:N.dests[t(M)])??((ae=t(f))==null?void 0:ae.dests[0])??null}),Je=J(()=>{if(!t(o)||!t(f))return null;if(t(f).source.track==="sys")return t(o).sys_states.find(N=>N.id===t(f).source.parameter_id)??null;for(const N of t(o).dt2_sections){const ae=N.params.find(Z=>Z.id===t(f).source.parameter_id);if(ae)return ae}return null}),Ye=J(()=>{var N;return((N=t(Je))==null?void 0:N.min)??0}),Xe=J(()=>{var N;return((N=t(Je))==null?void 0:N.max)??127}),$e=J(()=>{if(!t(o)||!t(f))return[];const N=t(f).source.track==="fx";return t(o).dt2_sections.filter(ae=>ae.is_fx===N)});function cn(N){var ae;if((ae=t(c))!=null&&ae.active&&t(c).mode===N){w.stopLearn();return}w.startLearn(N,Z=>{N==="fdbk_src"&&Z.parameter_id?(ee(we=>{we.source.track=Z.track??1,we.source.parameter_id=Z.parameter_id}),w.showToast(`FDBK SRC: ${Z.track} ${Z.parameter_id}`,"ok")):N==="fdbk_dst"&&(ee(we=>{const B=we.dests[t(M)];B&&(B.port=Z.port??B.port,B.port_name=Z.port_name??B.port_name,B.type=Z.type==="note"?"note":"cc",B.channel=Z.channel??1,B.number=Z.number??0)}),w.showToast(`LED DST LEARNED (CH${Z.channel} #${Z.number})`,"ok"))})}function de(){ee(N=>{const ae=N.dests[N.dests.length-1];N.dests.push(ae?JSON.parse(JSON.stringify(ae)):{port:2,type:"note",channel:15,number:36,mode:"gate",min:0,max:127,threshold:1,out_val:127,invert:!1}),P(M,N.dests.length-1)})}function U(N){!t(f)||t(f).dests.length<=1||ee(ae=>{ae.dests.splice(N,1),P(M,Math.max(0,Math.min(t(M),ae.dests.length-1)),!0)})}var Pe=pp();let vn;var En=k(Pe),Yn=k(En),Qn=k(Yn),Zn=k(Qn),Ze=H(Zn),te=p(Zn,2),Te=k(te),Le=p(Te,2),gn=p(Yn,2),pt=k(gn);{var V=N=>{var ae=Zf();A(N,ae)},i=N=>{var ae=Wa(),Z=qn(ae);fn(Z,19,()=>t(l),we=>we.id,(we,B,se)=>{const O=J(()=>!t(v)&&t(h)===t(se));var ne=ep();let Ve;var xe=k(ne),Fn=k(xe),Oe=k(Fn),Ue=H(Oe),Re=p(Oe,2),_n=H(Re,!0),bn=p(Fn,2);let ze;var Kn=H(bn,!0),Hn=p(xe,2),re=k(Hn),rn=H(re,!0),Wn=p(re,4),An=H(Wn,!0);X(_e=>{Ve=ve(ne,1,"rule-row svelte-1qq7y6g",null,Ve,{selected:t(O),disabled:!t(B).enabled}),j(Ue,`F${t(se)+1}`),j(_n,t(B).src_label),ze=ve(bn,1,"en-toggle svelte-1qq7y6g",null,ze,{on:t(B).enabled}),j(Kn,t(B).enabled?"ON":"OFF"),j(rn,t(B).src_formatted),j(An,_e)},[()=>t(B).dst_labels.join(" + ")]),I("click",ne,()=>be(t(se))),I("keydown",ne,_e=>{_e.key==="Enter"&&be(t(se))}),I("click",bn,_e=>{_e.stopPropagation(),w.toggleFeedback(t(se))}),A(we,ne)}),A(N,ae)};oe(pt,N=>{t(l).length===0?N(V):N(i,-1)})}var d=p(En,2),x=k(d);{var S=N=>{var ae=np(),Z=p(k(ae),2);I("click",Z,Y),A(N,ae)},$=N=>{var ae=fp(),Z=qn(ae);let we;var B=k(Z),se=k(B),O=p(se,2),ne=H(O,!0),Ve=p(O,2);{var xe=he=>{var He=tp();A(he,He)};oe(Ve,he=>{t(g)&&he(xe)})}var Fn=p(B,2),Oe=k(Fn);{var Ue=he=>{var He=rp(),nn=qn(He),E=p(nn,2);I("click",nn,Ee),I("click",E,pe),A(he,He)},Re=he=>{var He=ap(),nn=qn(He),E=p(nn,2);I("click",nn,()=>w.previewFeedback(t(f),t(Xe))),I("click",E,()=>{const tn=t(h);w.askConfirm({title:`DELETE F${tn+1}?`,message:"Delete this feedback rule?",confirmLabel:"DELETE",danger:!0,onConfirm:()=>{w.deleteFeedback(tn),P(m,"list")}})}),A(he,He)};oe(Oe,he=>{t(g)?he(Ue):t(h)!==null&&he(Re,1)})}var _n=p(Z,2),bn=k(_n),ze=k(bn),Kn=k(ze),Hn=p(k(Kn),2);let re;var rn=H(Hn,!0),Wn=p(Kn,2);{var An=he=>{var He=op(),nn=k(He),E=p(k(nn),2),tn=k(E);tn.value=tn.__value="sys";var $n=p(tn);$n.value=$n.__value="current";var kt=p($n);kt.value=kt.__value="auto";var wt=p(kt);wt.value=wt.__value="fx";var Zt=p(wt);fn(Zt,20,()=>Array.from({length:16},(at,sn)=>sn+1),Bn,(at,sn)=>{var Ln=vs(),Tn=H(Ln),Gn={};X(et=>{j(Tn,`Track ${sn??""}`),Gn!==(Gn=et)&&(Ln.value=(Ln.__value=Gn)??"")},[()=>String(sn)]),A(at,Ln)});var Ht;ur(E);var xt=p(nn,2),fe=p(k(xt),2);{var mt=at=>{var sn=mi();fn(sn,21,()=>t(o).sys_states,Bn,(Tn,Gn)=>{var et=vs(),nt=H(et),Ct={};X(()=>{j(nt,`${t(Gn).short??""} — ${t(Gn).label??""}`),Ct!==(Ct=t(Gn).id)&&(et.value=(et.__value=Ct)??"")}),A(Tn,et)});var Ln;ur(sn),X(()=>{Ln!==(Ln=t(f).source.parameter_id)&&(sn.value=(sn.__value=Ln)??"",ar(sn,Ln))}),I("change",sn,Tn=>ee(Gn=>Gn.source.parameter_id=Tn.target.value)),A(at,sn)},St=at=>{var sn=mi();fn(sn,21,()=>t($e),Bn,(Tn,Gn)=>{var et=sp();fn(et,21,()=>t(Gn).params,Bn,(nt,Ct)=>{var $t=vs(),qr=H($t),ca={};X(()=>{j(qr,`${t(Ct).label??""} (CC ${t(Ct).cc??""})`),ca!==(ca=t(Ct).id)&&($t.value=($t.__value=ca)??"")}),A(nt,$t)}),X(()=>an(et,"label",t(Gn).label)),A(Tn,et)});var Ln;ur(sn),X(()=>{Ln!==(Ln=t(f).source.parameter_id)&&(sn.value=(sn.__value=Ln)??"",ar(sn,Ln))}),I("change",sn,Tn=>ee(Gn=>Gn.source.parameter_id=Tn.target.value)),A(at,sn)};oe(fe,at=>{t(f).source.track==="sys"?at(mt):at(St,-1)})}X(at=>{Ht!==(Ht=at)&&(E.value=(E.__value=Ht)??"",ar(E,Ht))},[()=>String(t(f).source.track)]),I("change",E,at=>{const sn=at.target.value,Ln=sn==="fx"||sn==="auto"||sn==="current"||sn==="sys"?sn:Number(sn);ee(Tn=>{var Gn;if(Tn.source.track=Ln,Ln==="sys")Tn.source.parameter_id=((Gn=t(o).sys_states[0])==null?void 0:Gn.id)??"sys.armed";else if(Ln==="fx"){const et=t(o).dt2_sections.find(nt=>nt.is_fx);et!=null&&et.params[0]&&(Tn.source.parameter_id=et.params[0].id)}else Tn.source.parameter_id.startsWith("sys.")&&(Tn.source.parameter_id="track.mute")})}),A(he,He)};oe(Wn,he=>{t(o)&&he(An)})}var _e=p(Wn,2),en=k(_e),R=H(en),K=p(en,2);{var G=he=>{var He=lp(),nn=H(He);X(()=>j(nn,`NOW: ${t(l)[t(h)].src_formatted??""}`)),A(he,He)};oe(K,he=>{!t(v)&&t(h)!==null&&t(l)[t(h)]&&he(G)})}var ue=p(ze,2),ye=k(ue),Ce=k(ye),Q=H(Ce),ce=p(Ce,2),yn=k(ce);let Pn;var xn=H(yn,!0),Ne=p(yn,2),Ke=p(ye,2),pn=k(Ke);fn(pn,17,()=>t(f).dests,Bn,(he,He,nn)=>{var E=hi();let tn;var $n=H(E);X(()=>{tn=ve(E,1,"compact",null,tn,{primary:nn===t(M)}),j($n,`L${nn+1}: ${t(He).type==="note"?"N":"CC"}${t(He).number??""}`)}),I("click",E,()=>P(M,nn,!0)),A(he,E)});var Se=p(pn,2);{var Qe=he=>{var He=ip(),nn=H(He);X(()=>j(nn,`− L${t(M)+1}`)),I("click",He,()=>U(t(M))),A(he,He)};oe(Se,he=>{t(f).dests.length>1&&he(Qe)})}var mn=p(Ke,2);{var Dn=he=>{var He=Wa(),nn=qn(He);Lu(nn,()=>`${t(f).id}-${t(M)}`,E=>{var tn=_p(),$n=qn(tn),kt=k($n),wt=p(k(kt),2),Zt=k(wt);Zt.value=Zt.__value=0;var Ht=p(Zt);fn(Ht,17,()=>w.ports.filter(on=>!on.isDt2),Bn,(on,In)=>{var On=vs(),Xn=H(On),Ft={};X(()=>{j(Xn,`P${t(In).slot??""}: ${t(In).name??""}`),Ft!==(Ft=t(In).slot)&&(On.value=(On.__value=Ft)??"")}),A(on,On)});var xt=p(Ht);{var fe=on=>{var In=vs(),On=H(In),Xn={};X(()=>{j(On,`P${t(ie).port??""}: ${(t(ie).port_name||"Offline")??""}`),Xn!==(Xn=t(ie).port)&&(In.value=(In.__value=Xn)??"")}),A(on,In)},mt=J(()=>t(ie).port&&!w.ports.some(on=>on.slot===t(ie).port));oe(xt,on=>{t(mt)&&on(fe)})}var St;ur(wt);var at=p(kt,2),sn=p(k(at),2),Ln=k(sn);let Tn;var Gn=p(Ln,2);let et;var nt=p($n,2),Ct=k(nt);{let on=J(()=>t(ie).channel||1);Rt(Ct,{label:"CHANNEL",get value(){return t(on)},min:1,max:16,onchange:In=>ee(On=>On.dests[t(M)].channel=In)})}var $t=p(Ct,2);{let on=J(()=>t(ie).type==="note"?"NOTE # (LED)":"CC # (RING)"),In=J(()=>t(ie).number||0);Rt($t,{get label(){return t(on)},get value(){return t(In)},min:0,max:127,onchange:On=>ee(Xn=>Xn.dests[t(M)].number=On)})}var qr=p(nt,2),ca=p(k(qr),2);fn(ca,20,()=>[["value","VAL (SCALE)"],["gate","GAT (THRESH)"],["range","RNG (WINDOW)"]],Bn,(on,In)=>{var On=J(()=>sl(In,2));let Xn=()=>t(On)[0],Ft=()=>t(On)[1];var qt=hi();let Lt;var De=H(qt,!0);X(()=>{Lt=ve(qt,1,"seg-btn",null,Lt,{active:t(ie).mode===Xn()}),j(De,Ft())}),I("click",qt,()=>ee(fr=>{const er=fr.dests[t(M)];er.mode=Xn(),Xn()==="range"?(er.min=t(Ye),er.max=t(Xe)):(er.min=0,er.max=127)})),A(on,qt)});var Er=p(qr,2);{var cr=on=>{var In=up(),On=k(In);Rt(On,{label:"OUT MIN (0..127)",get value(){return t(ie).min},min:0,max:127,onchange:Ft=>ee(qt=>qt.dests[t(M)].min=Ft)});var Xn=p(On,2);Rt(Xn,{label:"OUT MAX (0..127)",get value(){return t(ie).max},min:0,max:127,onchange:Ft=>ee(qt=>qt.dests[t(M)].max=Ft)}),A(on,In)},ga=on=>{var In=dp(),On=qn(In);{let Lt=J(()=>Math.max(t(Ye),Math.min(t(Xe),t(ie).threshold??1))),De=J(()=>w.formatParamValue(t(f).source.parameter_id,t(ie).threshold??1));Rt(On,{label:"THRESHOLD (SOURCE DOMAIN)",get value(){return t(Lt)},get min(){return t(Ye)},get max(){return t(Xe)},get displayValue(){return t(De)},onchange:fr=>ee(er=>er.dests[t(M)].threshold=fr)})}var Xn=p(On,2),Ft=k(Xn);Rt(Ft,{label:"OFF OUT (0..127)",get value(){return t(ie).min},min:0,max:127,onchange:Lt=>ee(De=>De.dests[t(M)].min=Lt)});var qt=p(Ft,2);Rt(qt,{label:"ON OUT (0..127)",get value(){return t(ie).max},min:0,max:127,onchange:Lt=>ee(De=>De.dests[t(M)].max=Lt)}),A(on,In)},ba=on=>{var In=cp(),On=qn(In),Xn=k(On);{let Lt=J(()=>Math.max(t(Ye),Math.min(t(Xe),t(ie).min))),De=J(()=>w.formatParamValue(t(f).source.parameter_id,t(ie).min));Rt(Xn,{label:"SRC RANGE MIN",get value(){return t(Lt)},get min(){return t(Ye)},get max(){return t(Xe)},get displayValue(){return t(De)},onchange:fr=>ee(er=>er.dests[t(M)].min=fr)})}var Ft=p(Xn,2);{let Lt=J(()=>Math.max(t(Ye),Math.min(t(Xe),t(ie).max))),De=J(()=>w.formatParamValue(t(f).source.parameter_id,t(ie).max));Rt(Ft,{label:"SRC RANGE MAX",get value(){return t(Lt)},get min(){return t(Ye)},get max(){return t(Xe)},get displayValue(){return t(De)},onchange:fr=>ee(er=>er.dests[t(M)].max=fr)})}var qt=p(On,2);{let Lt=J(()=>t(ie).out_val??127);Rt(qt,{label:"LIT VELOCITY / CC OUT",get value(){return t(Lt)},min:0,max:127,onchange:De=>ee(fr=>fr.dests[t(M)].out_val=De)})}A(on,In)};oe(Er,on=>{t(ie).mode==="value"?on(cr):t(ie).mode==="gate"?on(ga,1):t(ie).mode==="range"&&on(ba,2)})}var Tr=p(Er,2),Mr=k(Tr);let _r;var _a=H(Mr),Qr=p(Mr,2);X(()=>{St!==(St=t(ie).port??0)&&(wt.value=(wt.__value=St)??"",ar(wt,St)),Tn=ve(Ln,1,"seg-btn",null,Tn,{active:t(ie).type==="note"}),et=ve(Gn,1,"seg-btn",null,et,{active:t(ie).type==="cc"}),_r=ve(Mr,1,"compact",null,_r,{amber:t(ie).invert}),j(_a,`INVERT: ${t(ie).invert?"YES":"NO"}`)}),I("change",wt,on=>{const In=Number(on.target.value),On=w.ports.find(Xn=>Xn.slot===In);ee(Xn=>{Xn.dests[t(M)].port=In===0?null:In,Xn.dests[t(M)].port_name=(On==null?void 0:On.name)??null})}),I("click",Ln,()=>ee(on=>on.dests[t(M)].type="note")),I("click",Gn,()=>ee(on=>on.dests[t(M)].type="cc")),I("click",Mr,()=>ee(on=>on.dests[t(M)].invert=!on.dests[t(M)].invert)),I("click",Qr,()=>w.previewFeedback(t(f),t(ie).mode==="range"?t(ie).min:t(Xe))),A(E,tn)}),A(he,He)};oe(mn,he=>{t(ie)&&he(Dn)})}X(()=>{var he,He,nn,E,tn,$n;we=ve(Z,1,"detail-head svelte-1qq7y6g",null,we,{"is-dirty":t(g)}),j(ne,t(v)?"NEW*":`F${(t(h)??0)+1}${t(g)?"*":""}`),re=ve(Hn,1,"compact amber",null,re,{solid:((he=t(c))==null?void 0:he.active)&&t(c).mode==="fdbk_src","pulse-amber":((He=t(c))==null?void 0:He.active)&&t(c).mode==="fdbk_src"}),j(rn,(nn=t(c))!=null&&nn.active&&t(c).mode==="fdbk_src"?"TURN DT2...":"LEARN DT2"),j(R,`Domain: ${t(Ye)??""}..${t(Xe)??""}`),j(Q,`2. LED DESTINATIONS (${t(f).dests.length??""})`),Pn=ve(yn,1,"compact amber",null,Pn,{solid:((E=t(c))==null?void 0:E.active)&&t(c).mode==="fdbk_dst","pulse-amber":((tn=t(c))==null?void 0:tn.active)&&t(c).mode==="fdbk_dst"}),j(xn,($n=t(c))!=null&&$n.active&&t(c).mode==="fdbk_dst"?"PRESS CTRL...":"LEARN LED")}),I("click",se,()=>{t(g)?w.showToast("Save or Cancel draft first","warn"):P(m,"list")}),I("click",Hn,()=>cn("fdbk_src")),I("click",yn,()=>cn("fdbk_dst")),I("click",Ne,de),A(N,ae)};oe(x,N=>{t(f)?N($,-1):N(S)})}X(()=>{vn=ve(Pe,1,"fdbk-shell svelte-1qq7y6g",null,vn,{"show-detail":t(m)==="detail"}),j(Ze,`LED FEEDBACK (${t(l).length??""})`)}),I("click",Te,()=>w.pushAllFeedback()),I("click",Le,Y),A(r,Pe),Ur()}da(["click","keydown","change"]);var hp=q('<span class="pill amber">UNSAVED *</span>'),vp=q('<span class="pill green">SAVED</span>'),vi=q("<li> </li>"),gp=q('<ul class="report-list err-list svelte-1s9rvhp"></ul>'),bp=q('<ul class="report-list warn-list svelte-1s9rvhp"></ul>'),yp=q('<div><div class="report-head svelte-1s9rvhp"><strong> </strong> <button type="button" class="compact ghost">✕</button></div> <!> <!></div>'),kp=q('<div class="inline-row grow svelte-1s9rvhp"><input type="text"/> <button type="button" class="compact primary">OK</button></div>'),wp=q('<span class="pill green">ACTIVE</span>'),xp=q('<div class="pc-title svelte-1s9rvhp"><strong class="truncate svelte-1s9rvhp"> </strong> <!></div> <span class="pc-date svelte-1s9rvhp"> </span>',1),Sp=q('<button type="button" class="compact primary">LOAD</button>'),Ep=q('<div><div class="pc-top svelte-1s9rvhp"><!></div> <div class="pc-counts svelte-1s9rvhp"><span class="pill"> </span> <span class="pill"> </span> <span class="pill"> </span></div> <div class="pc-actions svelte-1s9rvhp"><!> <button type="button" class="compact">.LUA</button> <button type="button" class="compact">RENAME</button> <button type="button" class="compact">CLONE</button> <button type="button" class="compact danger">DEL</button></div></div>'),gi=q("<span> </span>"),Tp=q("<div><!></div>"),Mp=q('<aside class="lua-pane svelte-1s9rvhp"><div class="lua-head svelte-1s9rvhp"><div><div class="lua-title svelte-1s9rvhp">LUA PROFILE EDITOR</div> <div class="lua-sub svelte-1s9rvhp">Validated directly by Greipr\'s Lua `profile_validator.lua`</div></div> <div class="lua-btns svelte-1s9rvhp"><button type="button" class="compact">RELOAD</button> <button type="button" class="compact amber solid">VALIDATE & APPLY</button> <button type="button" class="compact ghost">✕</button></div></div> <!> <textarea class="lua-textarea svelte-1s9rvhp" spellcheck="false" aria-label="Lua profile source code"></textarea></aside>'),Rp=q('<div><section class="prfl-main scroll-y svelte-1s9rvhp"><div class="card active-banner svelte-1s9rvhp"><div class="active-info svelte-1s9rvhp"><span class="section-label">ACTIVE PROFILE</span> <div class="active-name-row svelte-1s9rvhp"><strong class="active-name svelte-1s9rvhp"> </strong> <!></div> <div class="active-stats svelte-1s9rvhp"><span> </span> <span>•</span> <span> </span> <span>•</span> <span> </span></div></div> <div class="active-actions svelte-1s9rvhp"><button type="button" class="compact primary">SAVE</button> <button type="button" class="compact">CLONE</button> <button type="button" class="compact cyan">EXPORT .LUA</button> <button type="button" title="Open raw .lua profile editor (validated by profile_validator.lua)"> </button></div></div> <div class="tools-grid svelte-1s9rvhp"><div class="card create-box svelte-1s9rvhp"><span class="section-label">CREATE NEW PROFILE</span> <div class="inline-row svelte-1s9rvhp"><input type="text" placeholder="Profile name (optional)..."/> <button type="button" class="primary">+ NEW</button></div></div> <div role="region" aria-label="Import Lua Profile"><span class="section-label">IMPORT NORNS .LUA PROFILE</span> <div class="drop-row svelte-1s9rvhp"><span class="drop-hint svelte-1s9rvhp">Drop <code>*.lua</code> here or pick a file</span> <div class="drop-btns svelte-1s9rvhp"><input type="file" accept=".lua,text/plain" class="hidden-input svelte-1s9rvhp"/> <button type="button" class="compact">IMPORT .LUA</button> <button type="button" class="compact">BACKUP ALL</button></div></div></div></div> <!> <section class="profiles-section svelte-1s9rvhp"><div class="list-head svelte-1s9rvhp"><span class="section-label"> </span> <div class="sort-row svelte-1s9rvhp"><select class="sort-select svelte-1s9rvhp" aria-label="Sort profiles"><option>Date ↓</option><option>Date ↑</option><option>Name A–Z</option><option>Name Z–A</option></select></div></div> <div class="profile-grid svelte-1s9rvhp"></div></section></section> <!></div>');function Ap(r,e){Dr(e,!0);const a=J(()=>w.snapshot),o=J(()=>{var Q;return((Q=t(a))==null?void 0:Q.config.active_profile)??null}),l=J(()=>{var Q;return((Q=t(a))==null?void 0:Q.dirty)??!1});let c=Me(""),m=Me(null),f=Me(""),v=Me(!1),h=Me(null),g=Me(!1),M=Me(""),z=Me(null),W=Me(null);function F(Q){return Q?new Date(Q*1e3).toLocaleDateString(void 0,{month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"}):"—"}function be(Q){t(l)?w.askConfirm({title:"UNSAVED CHANGES",message:`Current profile "${t(o)??"Untitled"}" has unsaved changes. Load "${Q}" anyway?`,confirmLabel:"LOAD",danger:!0,onConfirm:()=>w.loadProfileByName(Q)}):w.loadProfileByName(Q)}function Y(){const Q=async()=>{await w.createNewProfile(t(c)),P(c,"")};t(l)?w.askConfirm({title:"UNSAVED CHANGES",message:"Create a blank profile and discard unsaved changes in the active session?",confirmLabel:"CREATE NEW",danger:!0,onConfirm:Q}):Q()}function Ee(Q){if(Q===t(o)){w.showToast("Active profile is locked","warn");return}w.askConfirm({title:`DELETE "${Q}"?`,message:"This profile will be permanently removed from local browser storage.",confirmLabel:"DELETE",danger:!0,onConfirm:()=>w.deleteProfileByName(Q)})}function pe(Q,ce,yn="text/plain;charset=utf-8"){const Pn=new Blob([ce],{type:yn}),xn=URL.createObjectURL(Pn),Ne=document.createElement("a");Ne.href=xn,Ne.download=Q,Ne.click(),setTimeout(()=>URL.revokeObjectURL(xn),1e3)}async function ee(Q){const ce=await w.exportProfileAsLua(Q);ce&&(pe(ce.filename,ce.content),w.showToast(`Exported ${ce.filename}`,"ok"))}async function ie(){const Q=await w.exportFullBackup(),ce=new Date().toISOString().slice(0,10);pe(`greipr-backup-${ce}.json`,Q,"application/json"),w.showToast("Backup exported","ok")}async function Je(Q){if(!(!Q||Q.length===0)){P(h,null);for(const ce of Array.from(Q)){const yn=await ce.text(),Pn=await w.importLuaProfile(ce.name,yn);P(h,{file:ce.name,report:Pn},!0)}}}async function Ye(){const Q=await w.exportProfileAsLua();Q&&(P(M,Q.content,!0),P(z,null),P(g,!0))}async function Xe(){const Q=t(o)||"edited_profile",ce=await w.importLuaProfile(`${Q}.lua`,t(M));P(z,ce,!0),ce.ok&&ce.savedName&&(await w.loadProfileByName(ce.savedName),w.showToast("Lua profile validated & loaded","ok"))}var $e=Rp();let cn;var de=k($e),U=k(de),Pe=k(U),vn=p(k(Pe),2),En=k(vn),Yn=H(En,!0),Qn=p(En,2);{var Zn=Q=>{var ce=hp();A(Q,ce)},Ze=Q=>{var ce=vp();A(Q,ce)};oe(Qn,Q=>{t(l)?Q(Zn):Q(Ze,-1)})}var te=p(vn,2),Te=k(te),Le=H(Te),gn=p(Te,4),pt=H(gn),V=p(gn,4),i=H(V),d=p(Pe,2),x=k(d),S=p(x,2),$=p(S,2),N=p($,2);let ae;var Z=H(N,!0),we=p(U,2),B=k(we),se=p(k(B),2),O=k(se),ne=p(O,2),Ve=p(B,2);let xe;var Fn=p(k(Ve),2),Oe=p(k(Fn),2),Ue=k(Oe);Cu(Ue,Q=>P(W,Q),()=>t(W));var Re=p(Ue,2),_n=p(Re,2),bn=p(we,2);{var ze=Q=>{var ce=yp();let yn;var Pn=k(ce),xn=k(Pn),Ne=H(xn),Ke=p(xn,2),pn=p(Pn,2);{var Se=Dn=>{var he=gp();fn(he,21,()=>t(h).report.errors,Bn,(He,nn)=>{var E=vi(),tn=H(E,!0);X(()=>j(tn,t(nn))),A(He,E)}),A(Dn,he)};oe(pn,Dn=>{t(h).report.errors.length>0&&Dn(Se)})}var Qe=p(pn,2);{var mn=Dn=>{var he=bp();fn(he,21,()=>t(h).report.warnings,Bn,(He,nn)=>{var E=vi(),tn=H(E,!0);X(()=>j(tn,t(nn))),A(He,E)}),A(Dn,he)};oe(Qe,Dn=>{t(h).report.warnings.length>0&&Dn(mn)})}X(()=>{yn=ve(ce,1,"card report-card svelte-1s9rvhp",null,yn,{err:!t(h).report.ok}),j(Ne,`${t(h).report.ok?"IMPORTED:":"VALIDATION FAILED:"} ${t(h).file??""}`)}),I("click",Ke,()=>P(h,null)),A(Q,ce)};oe(bn,Q=>{t(h)&&Q(ze)})}var Kn=p(bn,2),Hn=k(Kn),re=k(Hn),rn=H(re),Wn=p(re,2),An=k(Wn),_e=k(An);_e.value=_e.__value="date_desc";var en=p(_e);en.value=en.__value="date_asc";var R=p(en);R.value=R.__value="name_asc";var K=p(R);K.value=K.__value="name_desc";var G;ur(An);var ue=p(Hn,2);fn(ue,21,()=>w.profiles,Q=>Q.name,(Q,ce)=>{const yn=J(()=>t(ce).name===t(o));var Pn=Ep();let xn;var Ne=k(Pn),Ke=k(Ne);{var pn=fe=>{var mt=kp(),St=k(mt),at=p(St,2);I("keydown",St,sn=>{sn.key==="Enter"?(w.renameProfile(t(ce).name,t(f)),P(m,null)):sn.key==="Escape"&&P(m,null)}),Eo(St,()=>t(f),sn=>P(f,sn)),I("click",at,()=>{w.renameProfile(t(ce).name,t(f)),P(m,null)}),A(fe,mt)},Se=fe=>{var mt=xp(),St=qn(mt),at=k(St),sn=H(at,!0),Ln=p(at,2);{var Tn=nt=>{var Ct=wp();A(nt,Ct)};oe(Ln,nt=>{t(yn)&&nt(Tn)})}var Gn=p(St,2),et=H(Gn,!0);X(nt=>{j(sn,t(ce).name),j(et,nt)},[()=>F(t(ce).updated_at)]),A(fe,mt)};oe(Ke,fe=>{t(m)===t(ce).name?fe(pn):fe(Se,-1)})}var Qe=p(Ne,2),mn=k(Qe),Dn=H(mn),he=p(mn,2),He=H(he),nn=p(he,2),E=H(nn),tn=p(Qe,2),$n=k(tn);{var kt=fe=>{var mt=Sp();I("click",mt,()=>be(t(ce).name)),A(fe,mt)};oe($n,fe=>{t(yn)||fe(kt)})}var wt=p($n,2),Zt=p(wt,2),Ht=p(Zt,2),xt=p(Ht,2);X(()=>{xn=ve(Pn,1,"card profile-card svelte-1s9rvhp",null,xn,{active:t(yn)}),j(Dn,`${t(ce).mapping_count??""} MAP`),j(He,`${t(ce).feedback_count??""} FDBK`),j(E,`${t(ce).snapshot_count??""} SNAP`),xt.disabled=t(yn)}),I("click",wt,()=>ee(t(ce).name)),I("click",Zt,()=>{P(m,t(ce).name,!0),P(f,t(ce).name,!0)}),I("click",Ht,()=>w.cloneProfile(t(ce).name)),I("click",xt,()=>Ee(t(ce).name)),A(Q,Pn)});var ye=p(de,2);{var Ce=Q=>{var ce=Mp(),yn=k(ce),Pn=p(k(yn),2),xn=k(Pn),Ne=p(xn,2),Ke=p(Ne,2),pn=p(yn,2);{var Se=mn=>{var Dn=Tp();let he;var He=k(Dn);{var nn=tn=>{var $n=gi(),kt=H($n);X(()=>j(kt,`✓ Valid profile (${t(z).warnings.length??""} warnings)`)),A(tn,$n)},E=tn=>{var $n=gi(),kt=H($n);X(()=>j(kt,`✕ ${t(z).errors[0]??""}`)),A(tn,$n)};oe(He,tn=>{t(z).ok?tn(nn):tn(E,-1)})}X(()=>he=ve(Dn,1,"lua-status svelte-1s9rvhp",null,he,{err:!t(z).ok})),A(mn,Dn)};oe(pn,mn=>{t(z)&&mn(Se)})}var Qe=p(pn,2);I("click",xn,Ye),I("click",Ne,Xe),I("click",Ke,()=>P(g,!1)),Eo(Qe,()=>t(M),mn=>P(M,mn)),A(Q,ce)};oe(ye,Q=>{t(g)&&Q(Ce)})}X(Q=>{var ce,yn;cn=ve($e,1,"prfl-shell svelte-1s9rvhp",null,cn,{"with-editor":t(g)}),j(Yn,t(o)??"Untitled Session"),j(Le,`${((ce=t(a))==null?void 0:ce.mappings.length)??0??""} mappings`),j(pt,`${((yn=t(a))==null?void 0:yn.feedback_rules.length)??0??""} feedback rules`),j(i,`${Q??""}/4 snapshots`),ae=ve(N,1,"compact",null,ae,{amber:t(g)}),j(Z,t(g)?"HIDE LUA EDITOR":"LUA EDITOR"),xe=ve(Ve,1,"card drop-zone svelte-1s9rvhp",null,xe,{dragover:t(v)}),j(rn,`SAVED PROFILES (${w.profiles.length??""})`),G!==(G=w.profileSort)&&(An.value=(An.__value=G)??"",ar(An,G))},[()=>{var Q;return((Q=t(a))==null?void 0:Q.snapshots.filter(ce=>ce.slot>0&&ce.filled).length)??0}]),I("click",x,()=>w.saveActiveProfile()),I("click",S,()=>w.cloneProfile()),I("click",$,()=>ee()),I("click",N,()=>t(g)?P(g,!1):Ye()),I("keydown",O,Q=>{Q.key==="Enter"&&Y()}),Eo(O,()=>t(c),Q=>P(c,Q)),I("click",ne,Y),Ha("dragover",Ve,Q=>{Q.preventDefault(),P(v,!0)}),Ha("dragleave",Ve,()=>P(v,!1)),Ha("drop",Ve,Q=>{var ce;Q.preventDefault(),P(v,!1),Je(((ce=Q.dataTransfer)==null?void 0:ce.files)??null)}),I("change",Ue,Q=>void Je(Q.target.files)),I("click",Re,()=>{var Q;return(Q=t(W))==null?void 0:Q.click()}),I("click",_n,ie),I("change",An,Q=>void w.setProfileSort(Q.target.value)),A(r,$e),Ur()}da(["click","keydown","change"]);var Lp=q('<div class="warn-box svelte-71v60x"><div class="warn-title svelte-71v60x"> </div> <p class="warn-txt svelte-71v60x"> </p> <button type="button" class="compact amber">RETRY MIDI ACCESS</button></div>'),Ip=q('<div class="id-banner svelte-71v60x"><span> </span> <span class="pill green"> </span></div>'),Op=q('<div class="empty-ports svelte-71v60x">No USB MIDI devices detected. Connect Digitakt II and your MIDI controller(s) via USB / USB-OTG hub.</div>'),Np=q('<span class="pill cyan">DT2</span>'),Cp=q('<span class="pill">IN</span>'),Fp=q('<span class="pill">OUT</span>'),Pp=q("<option> </option>"),Dp=q('<div class="port-row svelte-71v60x"><div class="port-meta svelte-71v60x"><span class="port-name svelte-71v60x"> </span> <div class="port-badges svelte-71v60x"><!> <!> <!></div></div> <select class="slot-select svelte-71v60x"></select></div>'),Up=q('<div class="ports-list svelte-71v60x"></div>'),qp=q('<div class="ok-box svelte-71v60x">DT2 MIDI OK — USB I/O, Encoder Dest, Trig Key Dest & Mute Dest verified.</div>'),Bp=q("<li> </li>"),jp=q('<div class="warn-box danger-box svelte-71v60x"><div class="warn-title svelte-71v60x"> </div> <ul class="issue-list svelte-71v60x"></ul> <div class="hint-txt svelte-71v60x">Check Digitakt II: <strong>SETTINGS → MIDI CONFIG → PORT CONFIG</strong></div></div>'),Gp=q('<div class="empty-ports svelte-71v60x">0x54 Project Settings not read yet. Press <strong>GET 0x54 + SYNC</strong> with Digitakt II connected.</div>'),Vp=q('<div class="trk-cell svelte-71v60x"><span class="trk-num svelte-71v60x"></span> <span class="trk-ch tabular svelte-71v60x"> </span></div>'),Yp=q('<div class="trk-grid svelte-71v60x"></div>'),Kp=q('<div class="meta-grid svelte-71v60x"><div class="meta-cell svelte-71v60x"><span class="section-label">AUTO CH</span> <strong class="tabular"> </strong></div> <div class="meta-cell svelte-71v60x"><span class="section-label">FX CH</span> <strong class="tabular"> </strong></div> <div class="meta-cell svelte-71v60x"><span class="section-label">OUT CH</span> <strong> </strong></div> <div class="meta-cell svelte-71v60x"><span class="section-label">USB I/O</span> <strong> </strong></div></div> <!>',1),Hp=q("<!> <!>",1),go=q('<button type="button"> </button>'),$p=q('<section class="st-block svelte-71v60x"><div class="st-head svelte-71v60x"><span class="section-label">GREIPR ENGINE</span> <button type="button" class="compact danger">PANIC RESET</button></div> <div class="setting-row svelte-71v60x"><span class="section-label">SYNC MODE</span> <div class="seg-group"></div></div> <div class="setting-row svelte-71v60x"><span class="section-label">BOOT SYNC</span> <div class="seg-group"></div></div> <div class="setting-row svelte-71v60x"><span class="section-label">SYNC ON PROGRAM CHANGE</span> <div class="seg-group"><button type="button">ON</button> <button type="button">OFF</button></div></div> <div class="setting-row svelte-71v60x"><span class="section-label">ACTIVE TRACK POLL (CUR / AUTO CH)</span> <div class="seg-group"></div></div> <div class="setting-row svelte-71v60x"><span class="section-label">RELATIVE ENCODER INIT</span> <div class="seg-group"><button type="button">CENTER (64)</button> <button type="button">WAIT SYNC</button></div></div> <div class="setting-row svelte-71v60x"><span class="section-label">UNMAPPED PASSTHROUGH</span> <div class="seg-group"></div></div></section>'),zp=q('<div class="drawer-backdrop svelte-71v60x" role="presentation"><div class="drawer svelte-71v60x" role="dialog" aria-modal="true" aria-label="Settings and Diagnostics"><header class="drawer-head svelte-71v60x"><div><div class="drawer-title svelte-71v60x">SETTINGS & DIAGNOSTICS</div> <div class="drawer-sub svelte-71v60x">Web MIDI • Sync • Digitakt II 0x54</div></div> <button type="button" class="compact">CLOSE</button></header> <div class="drawer-body scroll-y svelte-71v60x"><section class="st-block svelte-71v60x"><div class="st-head svelte-71v60x"><span class="section-label"> </span> <div class="st-actions svelte-71v60x"><button type="button" class="compact">RESCAN</button> <button type="button" class="compact cyan">IDENTIFY DT2</button></div></div> <!> <!> <!></section> <section class="st-block svelte-71v60x"><div class="st-head svelte-71v60x"><span class="section-label">DIGITAKT II MIDI CONFIG (0x54)</span> <div class="st-actions svelte-71v60x"><button type="button" class="compact primary"> </button></div></div> <!></section> <!> <section class="st-block svelte-71v60x"><div class="st-head svelte-71v60x"><span class="section-label">TEMPO / CLOCK (FOR GLIDE & POLL)</span> <span> </span></div> <div class="setting-row svelte-71v60x"><div class="seg-group"><button type="button">AUTO (0xF8)</button> <button type="button">MANUAL</button> <button type="button" class="seg-btn tap-btn svelte-71v60x">TAP</button></div></div> <!> <div class="sys-footer svelte-71v60x"><span> </span> <span> </span></div></section></div></div></div>');function Wp(r,e){Dr(e,!0);const a=J(()=>w.snapshot),o=J(()=>{var g;return(g=t(a))==null?void 0:g.config}),l=J(()=>{var g;return(g=t(a))==null?void 0:g.diagnostics}),c=J(()=>{var g;return(g=t(a))==null?void 0:g.dt2_device_info}),m=Array.from({length:16},(g,M)=>M+1);var f=Wa(),v=qn(f);{var h=g=>{var M=zp(),z=k(M),W=k(z),F=p(k(W),2),be=p(W,2),Y=k(be),Ee=k(Y),pe=k(Ee),ee=H(pe),ie=p(pe,2),Je=k(ie),Ye=p(Je,2),Xe=p(Ee,2);{var $e=Oe=>{var Ue=Lp(),Re=k(Ue),_n=H(Re),bn=p(Re,2),ze=H(bn,!0),Kn=p(bn,2);X(Hn=>{j(_n,`WEB MIDI: ${Hn??""}`),j(ze,w.midiError||"MIDI permissions required with SysEx enabled.")},[()=>w.midiStatus.toUpperCase()]),I("click",Kn,()=>w.reconnectMidi()),A(Oe,Ue)};oe(Xe,Oe=>{(w.midiStatus==="unsupported"||w.midiStatus==="denied"||w.midiStatus==="error")&&Oe($e)})}var cn=p(Xe,2);{var de=Oe=>{var Ue=Ip(),Re=k(Ue),_n=H(Re,!0),bn=p(Re,2),ze=H(bn);X(()=>{j(_n,t(c).name??"Digitakt II"),j(ze,`OS ${t(c).os??"?"??""} ${t(c).build?`(${t(c).build})`:""}`)}),A(Oe,Ue)};oe(cn,Oe=>{var Ue,Re;((Ue=t(c))!=null&&Ue.name||(Re=t(c))!=null&&Re.os)&&Oe(de)})}var U=p(cn,2);{var Pe=Oe=>{var Ue=Op();A(Oe,Ue)},vn=Oe=>{var Ue=Up();fn(Ue,21,()=>w.ports,Re=>Re.name,(Re,_n)=>{var bn=Dp(),ze=k(bn),Kn=k(ze),Hn=H(Kn,!0),re=p(Kn,2),rn=k(re);{var Wn=ue=>{var ye=Np();A(ue,ye)};oe(rn,ue=>{t(_n).isDt2&&ue(Wn)})}var An=p(rn,2);{var _e=ue=>{var ye=Cp();A(ue,ye)};oe(An,ue=>{t(_n).inputId&&ue(_e)})}var en=p(An,2);{var R=ue=>{var ye=Fp();A(ue,ye)};oe(en,ue=>{t(_n).outputId&&ue(R)})}var K=p(ze,2);fn(K,21,()=>m,Bn,(ue,ye)=>{var Ce=Pp(),Q=H(Ce),ce={};X(()=>{j(Q,`P${t(ye)??""}`),ce!==(ce=t(ye))&&(Ce.value=(Ce.__value=ce)??"")}),A(ue,Ce)});var G;ur(K),X(()=>{j(Hn,t(_n).name),an(K,"aria-label",`Port slot for ${t(_n).name??""}`),G!==(G=t(_n).slot)&&(K.value=(K.__value=G)??"",ar(K,G))}),I("change",K,ue=>w.reassignPortSlot(t(_n).name,Number(ue.target.value))),A(Re,bn)}),A(Oe,Ue)};oe(U,Oe=>{w.ports.length===0?Oe(Pe):Oe(vn,-1)})}var En=p(Y,2),Yn=k(En),Qn=p(k(Yn),2),Zn=k(Qn),Ze=H(Zn,!0),te=p(Yn,2);{var Te=Oe=>{var Ue=Hp(),Re=qn(Ue);{var _n=re=>{var rn=qp();A(re,rn)},bn=re=>{var rn=jp(),Wn=k(rn),An=H(Wn),_e=p(Wn,2);fn(_e,21,()=>t(l).issues,Bn,(en,R)=>{var K=Bp(),G=H(K,!0);X(()=>j(G,t(R))),A(en,K)}),X(()=>j(An,`DT2 MIDI CONFIG ISSUES (${t(l).issues.length??""})`)),A(re,rn)},ze=re=>{var rn=Gp();A(re,rn)};oe(Re,re=>{t(l).ready&&t(l).ok?re(_n):t(l).issues.length>0?re(bn,1):t(l).ready||re(ze,2)})}var Kn=p(Re,2);{var Hn=re=>{var rn=Kp(),Wn=qn(rn),An=k(Wn),_e=p(k(An),2),en=H(_e,!0),R=p(An,2),K=p(k(R),2),G=H(K,!0),ue=p(R,2),ye=p(k(ue),2),Ce=H(ye,!0),Q=p(ue,2),ce=p(k(Q),2),yn=H(ce,!0),Pn=p(Wn,2);{var xn=Ne=>{var Ke=Yp();fn(Ke,21,()=>t(o).track_channels,Bn,(pn,Se,Qe)=>{var mn=Vp(),Dn=k(mn);Dn.textContent=`T${Qe+1}`;var he=p(Dn,2),He=H(he,!0);X(nn=>j(He,nn),[()=>t(Se)>0?String(t(Se)).padStart(2,"0"):"--"]),A(pn,mn)}),A(Ne,Ke)};oe(Pn,Ne=>{var Ke;(Ke=t(o))!=null&&Ke.track_channels&&Ne(xn)})}X((Ne,Ke,pn,Se)=>{j(en,Ne),j(G,Ke),j(Ce,pn),j(yn,Se)},[()=>{var Ne;return(Ne=t(o))!=null&&Ne.auto_channel?String(t(o).auto_channel).padStart(2,"0"):"--"},()=>{var Ne;return(Ne=t(o))!=null&&Ne.fx_channel?String(t(o).fx_channel).padStart(2,"0"):"--"},()=>{var Ne;return(((Ne=t(l).port_config)==null?void 0:Ne.output_ch)??"--").toUpperCase()},()=>{var Ne;return(((Ne=t(l).port_config)==null?void 0:Ne.output_to)??"--").toUpperCase()}]),A(re,rn)};oe(Kn,re=>{(t(l).port_config||t(o))&&re(Hn)})}A(Oe,Ue)};oe(te,Oe=>{t(l)&&Oe(Te)})}var Le=p(En,2);{var gn=Oe=>{var Ue=$p(),Re=k(Ue),_n=p(k(Re),2),bn=p(Re,2),ze=p(k(bn),2);fn(ze,20,()=>["smart","active","full"],Bn,(xn,Ne)=>{var Ke=go();let pn;var Se=H(Ke,!0);X(Qe=>{pn=ve(Ke,1,"seg-btn",null,pn,{active:t(o).sync_mode===Ne}),j(Se,Qe)},[()=>Ne.toUpperCase()]),I("click",Ke,()=>w.updateConfig({sync_mode:Ne})),A(xn,Ke)});var Kn=p(bn,2),Hn=p(k(Kn),2);fn(Hn,20,()=>["needed","always","off"],Bn,(xn,Ne)=>{var Ke=go();let pn;var Se=H(Ke,!0);X(Qe=>{pn=ve(Ke,1,"seg-btn",null,pn,{active:t(o).startup_sync===Ne}),j(Se,Qe)},[()=>Ne.toUpperCase()]),I("click",Ke,()=>w.updateConfig({startup_sync:Ne})),A(xn,Ke)});var re=p(Kn,2),rn=p(k(re),2),Wn=k(rn);let An;var _e=p(Wn,2);let en;var R=p(re,2),K=p(k(R),2);fn(K,20,()=>["off","1/4","1/8","1/16"],Bn,(xn,Ne)=>{var Ke=go();let pn;var Se=H(Ke,!0);X(Qe=>{pn=ve(Ke,1,"seg-btn",null,pn,{active:t(o).active_track_poll===Ne}),j(Se,Qe)},[()=>Ne.toUpperCase()]),I("click",Ke,()=>w.updateConfig({active_track_poll:Ne})),A(xn,Ke)});var G=p(R,2),ue=p(k(G),2),ye=k(ue);let Ce;var Q=p(ye,2);let ce;var yn=p(G,2),Pn=p(k(yn),2);fn(Pn,20,()=>["off","notes","all"],Bn,(xn,Ne)=>{var Ke=go();let pn;var Se=H(Ke,!0);X(Qe=>{pn=ve(Ke,1,"seg-btn",null,pn,{active:t(o).passthrough===Ne}),j(Se,Qe)},[()=>Ne.toUpperCase()]),I("click",Ke,()=>w.updateConfig({passthrough:Ne})),A(xn,Ke)}),X(()=>{An=ve(Wn,1,"seg-btn",null,An,{active:t(o).sync_on_pc}),en=ve(_e,1,"seg-btn",null,en,{active:!t(o).sync_on_pc}),Ce=ve(ye,1,"seg-btn",null,Ce,{active:t(o).rel_fallback==="center"}),ce=ve(Q,1,"seg-btn",null,ce,{active:t(o).rel_fallback==="wait"})}),I("click",_n,()=>w.panicReset()),I("click",Wn,()=>w.updateConfig({sync_on_pc:!0})),I("click",_e,()=>w.updateConfig({sync_on_pc:!1})),I("click",ye,()=>w.updateConfig({rel_fallback:"center"})),I("click",Q,()=>w.updateConfig({rel_fallback:"wait"})),A(Oe,Ue)};oe(Le,Oe=>{t(o)&&Oe(gn)})}var pt=p(Le,2),V=k(pt),i=p(k(V),2);let d;var x=H(i,!0),S=p(V,2),$=k(S),N=k($);let ae;var Z=p(N,2);let we;var B=p(Z,2),se=p(S,2);{let Oe=J(()=>Math.round(w.bpm)),Ue=J(()=>w.bpm.toFixed(1));Rt(se,{label:"BPM",get value(){return t(Oe)},min:40,max:240,get displayValue(){return`${t(Ue)??""} BPM`},onchange:Re=>{w.setClockSource("manual"),w.setManualBpm(Re)}})}var O=p(se,2),ne=k(O),Ve=H(ne),xe=p(ne,2),Fn=H(xe);X(()=>{var Oe,Ue,Re,_n;j(ee,`MIDI PORTS (${w.ports.length??""})`),Ye.disabled=!((Oe=t(a))!=null&&Oe.dt2_connected),Zn.disabled=!((Ue=t(a))!=null&&Ue.dt2_connected),j(Ze,(Re=t(a))!=null&&Re.sync.reading_settings?"READING...":"GET 0x54 + SYNC"),d=ve(i,1,"pill",null,d,{green:w.clockLocked}),j(x,w.clockLocked?"MIDI CLOCK 0xF8":"MANUAL"),ae=ve(N,1,"seg-btn",null,ae,{active:w.clockSource==="auto"}),we=ve(Z,1,"seg-btn",null,we,{active:w.clockSource==="manual"}),j(Ve,`Screen Wake Lock: ${w.wakeLockActive?"ACTIVE":"OFF"}`),j(Fn,`Sync FSM: ${((_n=t(a))==null?void 0:_n.sync.fsm)??"IDLE"??""}`)}),I("click",M,Oe=>{Oe.target===Oe.currentTarget&&w.toggleSettings()}),I("click",F,()=>w.toggleSettings()),I("click",Je,()=>w.reconnectMidi()),I("click",Ye,()=>w.requestIdentify()),I("click",Zn,()=>w.requestSettings(!0)),I("click",N,()=>w.setClockSource("auto")),I("click",Z,()=>w.setClockSource("manual")),I("click",B,()=>w.tapTempo()),A(g,M)};oe(v,g=>{w.settingsOpen&&g(h)})}A(r,f),Ur()}da(["click","change"]);var Xp=q('<span class="dirty-dot svelte-1n46o8q">*</span>'),Jp=q('<button type="button"><span></span> <span> </span></button>'),Qp=q('<span class="diag-badge svelte-1n46o8q"> </span>'),Zp=q('<button type="button"><span class="rail-short svelte-1n46o8q"> </span> <span class="rail-lbl svelte-1n46o8q"> </span></button>'),em=q('<div class="boot-state err svelte-1n46o8q"><div class="boot-title svelte-1n46o8q">ENGINE BOOT ERROR</div> <p> </p></div>'),nm=q('<div class="boot-state svelte-1n46o8q"><div class="boot-title svelte-1n46o8q">LOADING GREIPR WASM CORE...</div></div>'),tm=q('<button type="button"><span class="bottom-lbl"> </span></button>'),rm=q('<div class="toast-wrap svelte-1n46o8q" role="status" aria-live="polite"><div> </div></div>'),am=q('<div class="app-shell svelte-1n46o8q"><header class="topbar svelte-1n46o8q"><div class="topbar-left svelte-1n46o8q"><div class="brand svelte-1n46o8q" title="Greipr Digitakt II MIDI Mediator"><span class="brand-mark svelte-1n46o8q">GR</span> <span class="brand-profile truncate svelte-1n46o8q"> <!></span></div> <div class="port-strip svelte-1n46o8q"><button type="button" title="Digitakt II USB MIDI status"><span></span> <span>DT2</span></button> <!></div></div> <div class="topbar-right svelte-1n46o8q"><button type="button" class="compact bpm-pill tabular svelte-1n46o8q" title="Tap tempo (auto-locks to MIDI Clock 0xF8 when received)"><span></span> </button> <button type="button" title="Read-only SysEx sync from Digitakt II"> </button> <!> <button type="button" aria-label="Settings and Diagnostics">STNG <!></button></div></header> <div class="workspace svelte-1n46o8q"><nav class="left-rail svelte-1n46o8q" aria-label="Primary navigation"></nav> <main class="screen-stage svelte-1n46o8q"><!></main></div> <nav class="bottom-bar svelte-1n46o8q" aria-label="Mobile navigation"></nav> <!> <!> <!> <!></div>');function sm(r,e){Dr(e,!0);const a=[{id:"LIVE",short:"L",label:"LIVE"},{id:"CTRL",short:"C",label:"CTRL"},{id:"FBCK",short:"F",label:"FDBK"},{id:"PRFL",short:"P",label:"PRFL"}],o=J(()=>w.snapshot),l=J(()=>{var B;return((B=t(o))==null?void 0:B.config.armed)??!0}),c=J(()=>{var B,se;return((se=(B=t(o))==null?void 0:B.diagnostics.issues)==null?void 0:se.length)??0});function m(B){var O,ne;const se=(O=B.target)==null?void 0:O.tagName;if(!(se==="INPUT"||se==="TEXTAREA"||se==="SELECT")){if(B.key==="Escape"){w.confirmDialog?w.closeConfirm():(ne=t(o))!=null&&ne.learn.active?w.stopLearn():w.settingsOpen&&w.toggleSettings();return}if((B.metaKey||B.ctrlKey)&&B.key.toLowerCase()==="s"){B.preventDefault(),w.saveActiveProfile();return}!B.metaKey&&!B.ctrlKey&&!B.altKey&&(B.key==="1"?w.setTab("LIVE"):B.key==="2"?w.setTab("CTRL"):B.key==="3"?w.setTab("FBCK"):B.key==="4"&&w.setTab("PRFL"))}}Fu(()=>{w.init(),window.addEventListener("keydown",m)}),Wc(()=>{window.removeEventListener("keydown",m)});var f=am(),v=k(f),h=k(v),g=k(h),M=p(k(g),2),z=k(M),W=p(z);{var F=B=>{var se=Xp();A(B,se)};oe(W,B=>{var se;(se=t(o))!=null&&se.dirty&&B(F)})}var be=p(g,2),Y=k(be);let Ee;var pe=k(Y);let ee;var ie=p(Y,2);fn(ie,17,()=>w.ports.filter(B=>!B.isDt2).slice(0,3),B=>B.slot,(B,se)=>{const O=J(()=>{var Re,_n;return(((Re=t(o))==null?void 0:Re.now_ms)??0)-(((_n=t(o))==null?void 0:_n.port_activity[t(se).slot])??0)<260});var ne=Jp();let Ve;var xe=k(ne);let Fn;var Oe=p(xe,2),Ue=H(Oe);X(()=>{Ve=ve(ne,1,"port-pill connected svelte-1n46o8q",null,Ve,{hot:t(O)}),an(ne,"title",`P${t(se).slot??""}: ${t(se).name??""}`),Fn=ve(xe,1,"led on svelte-1n46o8q",null,Fn,{hot:t(O)}),j(Ue,`P${t(se).slot??""}`)}),I("click",ne,()=>w.toggleSettings()),A(B,ne)});var Je=p(h,2),Ye=k(Je),Xe=k(Ye);let $e;var cn=p(Xe),de=p(Ye,2);let U;var Pe=H(de,!0),vn=p(de,2);{let B=J(()=>t(l)?"is-armed":"is-safe");Pu(vn,{get class(){return`compact arm-btn ${t(B)??""}`},holdMs:340,onTrigger:()=>w.setArmed(!t(l)),onTap:()=>w.showToast("Hold to toggle ARM / SAFE","info",1400),title:"Hold briefly to switch ARM / SAFE MODE",children:(se,O)=>{var ne=Mu();X(()=>j(ne,t(l)?"ARM":"SAFE")),A(se,ne)},$$slots:{default:!0}})}var En=p(vn,2);let Yn;var Qn=p(k(En));{var Zn=B=>{var se=Qp(),O=H(se,!0);X(()=>j(O,t(c))),A(B,se)};oe(Qn,B=>{t(c)>0&&B(Zn)})}var Ze=p(v,2),te=k(Ze);fn(te,21,()=>a,Bn,(B,se)=>{var O=Zp();let ne;var Ve=k(O),xe=H(Ve,!0),Fn=p(Ve,2),Oe=H(Fn,!0);X(()=>{ne=ve(O,1,"rail-btn svelte-1n46o8q",null,ne,{active:w.activeTab===t(se).id}),j(xe,t(se).short),j(Oe,t(se).label)}),I("click",O,()=>w.setTab(t(se).id)),A(B,O)});var Te=p(te,2),Le=k(Te);{var gn=B=>{var se=em(),O=p(k(se),2),ne=H(O,!0);X(()=>j(ne,w.bootError)),A(B,se)},pt=B=>{var se=nm();A(B,se)},V=B=>{rf(B,{})},i=B=>{Qf(B,{})},d=B=>{mp(B,{})},x=B=>{Ap(B,{})};oe(Le,B=>{w.bootError?B(gn):w.ready?w.activeTab==="LIVE"?B(V,2):w.activeTab==="CTRL"?B(i,3):w.activeTab==="FBCK"?B(d,4):w.activeTab==="PRFL"&&B(x,5):B(pt,1)})}var S=p(Ze,2);fn(S,21,()=>a,Bn,(B,se)=>{var O=tm();let ne;var Ve=k(O),xe=H(Ve,!0);X(()=>{ne=ve(O,1,"bottom-btn svelte-1n46o8q",null,ne,{active:w.activeTab===t(se).id}),j(xe,t(se).label)}),I("click",O,()=>w.setTab(t(se).id)),A(B,O)});var $=p(S,2);{var N=B=>{var se=rm(),O=k(se),ne=H(O,!0);X(()=>{ve(O,1,`toast ${w.toast.tone??""}`,"svelte-1n46o8q"),j(ne,w.toast.text)}),A(B,se)};oe($,B=>{w.toast&&B(N)})}var ae=p($,2);Wp(ae,{});var Z=p(ae,2);I_(Z,{});var we=p(Z,2);{let B=J(()=>{var O;return((O=t(o))==null?void 0:O.sync.active)??!1}),se=J(()=>{var O;return((O=t(o))==null?void 0:O.sync.status)??""});N_(we,{get active(){return t(B)},get status(){return t(se)}})}X(B=>{var se,O,ne,Ve,xe;j(z,((se=t(o))==null?void 0:se.config.active_profile)??"GREIPR"),Ee=ve(Y,1,"port-pill svelte-1n46o8q",null,Ee,{connected:(O=t(o))==null?void 0:O.dt2_connected}),ee=ve(pe,1,"led svelte-1n46o8q",null,ee,{on:(ne=t(o))==null?void 0:ne.dt2_connected}),$e=ve(Xe,1,"clk-dot svelte-1n46o8q",null,$e,{locked:w.clockLocked}),j(cn,` ${B??""}`),U=ve(de,1,"compact",null,U,{cyan:(Ve=t(o))==null?void 0:Ve.sync.active}),j(Pe,(xe=t(o))!=null&&xe.sync.active?"SYNC...":"SYNC"),Yn=ve(En,1,"compact stng-btn svelte-1n46o8q",null,Yn,{"has-warn":t(c)>0||w.midiStatus==="unsupported"||w.midiStatus==="denied"})},[()=>Math.round(w.bpm)]),I("click",Y,()=>w.toggleSettings()),I("click",Ye,()=>w.tapTempo()),I("click",de,()=>w.requestSync()),I("click",En,()=>w.toggleSettings()),A(r,f),Ur()}da(["click"]);Ac(sm,{target:document.getElementById("app")});const om=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));
