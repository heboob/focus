var lo=Object.defineProperty;var co=(n,t,i)=>t in n?lo(n,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):n[t]=i;var Le=(n,t,i)=>co(n,typeof t!="symbol"?t+"":t,i);import{u as ee,a as sn,p as uo,i as we,r as w,j as e,t as r,b as gn,c as E,d as Et,I as Jn,T as U,f as Y,e as Ie,g as ho,h as mo,k as V,w as bn,l as Kn,W as go,m as Ke,n as R,s as bo,o as fn,q as fo,v as pn,x as Vt,y as Lr,z as po,A as ke,B as ye,C as Jt,L as Gr,D as $e,E as Q,F as Z,G as X,H as $,J as Xt,K as wo,M as Re,N as Xn,S as ko,O as yo,P as Ao,Q as xo,R as vo,U as ae,V as Cr,X as Ir,Y as Kr,Z as $n,_ as $t,$ as Fr,a0 as Se,a1 as _t,a2 as _n,a3 as Pe,a4 as So,a5 as W,a6 as et,a7 as nt,a8 as jo,a9 as tt,aa as Wr,ab as zo,ac as Ae,ad as Bo,ae as No,af as To,ag as st,ah as Do,ai as Eo,aj as Or,ak as me,al as Ls,am as es,an as ns,ao as pt,ap as Tn,aq as Ro,ar as Po,as as Mo,at as Ho,au as Me,av as I,aw as ts,ax as rn,ay as wn,az as Ur,aA as kn,aB as ss,aC as rt,aD as Lo,aE as je,aF as Fn,aG as ie,aH as it,aI as Go,aJ as Co,aK as at,aL as rs,aM as is,aN as Io,aO as as,aP as _,aQ as Zr,aR as le,aS as Ko,aT as Fo,aU as Wo,aV as Yr,aW as os,aX as ls,aY as Qr,aZ as ot,a_ as yn,a$ as Oo,b0 as qr,b1 as Uo,b2 as Zo,b3 as Yo,b4 as Vr,b5 as Qo,b6 as An,b7 as Jr,b8 as Ce,b9 as qo,ba as xe,bb as Ln,bc as lt,bd as Vo,be as ds,bf as Gs,bg as Jo,bh as Xo,bi as $o,bj as Xr,bk as Ue,bl as _o,bm as el,bn as Wn,bo as cs,bp as $r,bq as nl,br as nn,bs as tl,bt as On,bu as _r,bv as sl,bw as dt,bx as ei,by as ni,bz as ti,bA as an,bB as si,bC as us,bD as ct,bE as ri,bF as xn,bG as ve,bH as ut,bI as rl,bJ as il,bK as al,bL as ii,bM as ol,bN as Cs,bO as ll,bP as Rt,bQ as vn,bR as dl,bS as cl,bT as ul,bU as ai,bV as L,bW as hl,bX as ml,bY as gl,bZ as Is,b_ as oi,b$ as bl,c0 as li,c1 as te,c2 as Un,c3 as fl,c4 as on,c5 as di,c6 as hs,c7 as ci,c8 as ui,c9 as hi,ca as Te,cb as mi,cc as Pt,cd as gi,ce as bi,cf as fi,cg as pl,ch as pi,ci as wl,cj as ne,ck as wi,cl as ms,cm as gs,cn as kl,co as yl,cp as bs,cq as ki,cr as yi,cs as Al,ct as Ai,cu as xi,cv as fs,cw as xl,cx as vl,cy as Ks,cz as Sl,cA as ze,cB as ht,cC as J,cD as vi,cE as Sn,cF as Si,cG as ji,cH as Mt,cI as jl,cJ as zi,cK as zl,cL as Fs,cM as Bl,cN as Nl,cO as Tl,cP as Bi,cQ as Ni,cR as Dl,cS as El,cT as Rl,cU as Pl,cV as Ml,cW as Ti,cX as Di,cY as Hl,cZ as Ll,c_ as Gl,c$ as Cl,d0 as Il,d1 as Ei,d2 as Kl,d3 as Fl,d4 as ps,d5 as Wl,d6 as wt,d7 as ln,d8 as Dn,d9 as Ws,da as Qe,db as Os,dc as Ol,dd as Ul,de as Zl,df as kt,dg as yt,dh as At,di as Ht,dj as Yl,dk as ws,dl as Us,dm as jn,dn as Ri,dp as Ql,dq as ql,dr as Lt,ds as Vl,dt as Gt,du as Jl,dv as Zs,dw as Ct,dx as Xl,dy as $l,dz as _l,dA as Pi,dB as ed,dC as Mi,dD as _e,dE as nd,dF as Hi,dG as td,dH as sd,dI as rd,dJ as id,dK as dn,dL as Li,dM as cn,dN as Gi,dO as ad,dP as Ys,dQ as od,dR as ld,dS as Ci,dT as dd,dU as cd,dV as ud,dW as hd,dX as md,dY as Zn,dZ as gd,d_ as bd,d$ as fd,e0 as pd,e1 as wd,e2 as kd,e3 as yd,e4 as Ad,e5 as Ii,e6 as xd,e7 as Ki,e8 as vd,e9 as Sd,ea as jd,eb as Fi,ec as zd,ed as Wi,ee as Oi,ef as Bd,eg as Nd,eh as Ui,ei as Td,ej as Dd,ek as Ed,el as Rd,em as Zi,en as Pd,eo as Yi,ep as Qi,eq as Md,er as qi,es as Vi,et as Ji,eu as Hd,ev as Xi,ew as Ld,ex as $i,ey as Gd,ez as Cd,eA as _i,eB as Id,eC as Kd,eD as ea,eE as Qs,eF as Fd,eG as na,eH as qs,eI as Wd,eJ as Vs,eK as Od,eL as ks,eM as Ud,eN as Zd,eO as ta,eP as sa,eQ as Yd,eR as Gn,eS as Js,eT as Qd,eU as Yn,eV as ra,eW as Xs,eX as qd,eY as Vd,eZ as Jd,e_ as ia,e$ as Xd,f0 as $d,f1 as $s,f2 as _s,f3 as _d,f4 as ec,f5 as nc,f6 as tc,f7 as sc,f8 as rc,f9 as aa,fa as oa,fb as la,fc as da,fd as ic,fe as ac,ff as oc,fg as lc,fh as dc,fi as cc,fj as uc,fk as hc,fl as mc,fm as gc,fn as bc,fo as fc,fp as pc,fq as wc,fr as kc,fs as yc}from"./index-HZaJ3asS.js";function ca(n,t){ee(i=>{const s=i.bodyweights.find(a=>a.date===t);s?s.kg=n:i.bodyweights.push({id:sn(),date:t,kg:n})}),uo("/api/device/weighed",{day:we(t)}).catch(()=>{})}function Ac(n){ee(t=>{t.bodyweights=t.bodyweights.filter(i=>i.id!==n)})}const xc=420,vc=95;function Qn({name:n,label:t,onStep:i,low:s=!1,high:a=!1,children:o}){const l=w.useRef({onStep:i,low:s,high:a});w.useLayoutEffect(()=>{l.current={onStep:i,low:s,high:a}});const d=w.useRef(void 0),c=w.useRef(!1),u=()=>clearTimeout(d.current);w.useEffect(()=>u,[]);const g=h=>{c.current=!1,u();const b=()=>{(h<0?l.current.low:l.current.high)||(c.current=!0,gn(),l.current.onStep(h),d.current=setTimeout(b,vc))};d.current=setTimeout(b,xc)},m=(h,b,f,y)=>e.jsx("button",{className:"adjust-btn","aria-label":f,disabled:y,onPointerDown:p=>p.button===0&&g(h),onPointerUp:u,onPointerCancel:u,onPointerLeave:u,onContextMenu:p=>p.preventDefault(),onClick:()=>{c.current||i(h),c.current=!1},children:b});return e.jsxs("div",{className:"adjust",role:"group","aria-label":n,children:[m(-1,"−",r("{name} verringern",{name:n}),s),e.jsxs("div",{className:"adjust-value",children:[o,t&&e.jsx("div",{className:"adjust-label",children:t})]}),m(1,"+",r("{name} erhöhen",{name:n}),a)]})}function C({label:n,onClick:t,children:i,tint:s=!1,disabled:a=!1,pressed:o}){const l=typeof i!="string";return e.jsx("button",{className:`glass-btn glass${l?" round":""}${s?" tint":""}`,"aria-label":l?n:void 0,"aria-pressed":o,disabled:a,onClick:t,children:i})}function M({title:n,heading:t,left:i,right:s,lateTitle:a=!1,children:o}){const l=E(),d=w.useRef(null),c=Et(4,d),u=Et(84,d)||!a;return e.jsxs("div",{ref:d,className:`push${c?" scrolled":""}${u?"":" untitled"}`,role:"dialog","aria-label":n,children:[e.jsxs("div",{className:"navbar",children:[e.jsx("div",{children:i!==void 0?i:e.jsx(C,{label:r("Zurück"),onClick:()=>l.pop(),children:e.jsx(Jn,{})})}),e.jsx("div",{className:"nav-title",children:t||n}),e.jsx("div",{className:"nav-right",children:s})]}),e.jsx("div",{className:"push-body",children:o})]})}function re({title:n,text:t}){return e.jsx(M,{title:n,children:e.jsx("p",{className:"sub center",children:t})})}function oe({options:n,value:t,onChange:i,label:s,small:a=!1}){const o=n.findIndex(([l])=>l===t);return e.jsxs("div",{className:`seg${a?" small":""}`,role:"tablist","aria-label":s,style:{"--n":n.length,"--at":o},children:[o>=0&&e.jsx("i",{className:"seg-thumb","aria-hidden":"true"}),n.map(([l,d])=>e.jsxs("button",{role:"tab","aria-selected":l===t,className:l===t?"on":"",onClick:()=>i(l),children:[d,e.jsx(U,{})]},l))]})}const xt=60;function ua(n,t=null){const[i,s]=w.useState({key:t,rows:xt}),a=i.key===t?i.rows:xt,o=n>a,l=w.useRef(null);return w.useEffect(()=>{const d=l.current;if(!o||!d)return;const c=new IntersectionObserver(u=>u.some(g=>g.isIntersecting)&&s({key:t,rows:a+xt}),{root:d.closest(".push"),rootMargin:"1500px"});return c.observe(d),()=>c.disconnect()},[o,t,a]),{rows:a,more:o,end:l}}function ha(n){const t=n.currentTarget;setTimeout(()=>t.setSelectionRange(0,t.value.length),0)}function ge(n){n.key==="Enter"&&(n.preventDefault(),n.currentTarget.blur())}function ys({value:n,onCommit:t,onType:i,decimal:s=!1,clock:a=!1,done:o=!1,big:l=!1,label:d}){const c=y=>y==null?"":a?Y(y):Ie(y),u=a?ho:mo,[g,m]=w.useState(c(n)),[h,b]=w.useState(!1);w.useEffect(()=>{h||m(c(n))},[n,h]);const f=e.jsx("input",{className:l?"num-big-input":`num${o?" done":""}`,inputMode:s||a?"decimal":"numeric",enterKeyHint:"done",value:g,placeholder:"–","aria-label":d,onFocus:y=>{b(!0),ha(y)},onChange:y=>{m(y.target.value),i==null||i(u(y.target.value))},onBlur:()=>{b(!1);const y=u(g);y!==n?t(y):m(c(n))},onKeyDown:ge});return l?e.jsxs("span",{className:"num-big",children:[e.jsx("span",{"aria-hidden":"true",children:g||"–"}),f]}):f}function As({value:n,onCommit:t,onType:i,...s}){const a=o=>o==null?null:Kn(o);return e.jsx(ys,{decimal:!0,...s,label:r("Gewicht in {unit}",{unit:bn()}),value:n==null?null:V(n),onCommit:o=>t(a(o)),onType:i&&(o=>i(a(o)))})}function ma({label:n,isOn:t,onPick:i}){return e.jsx("div",{className:"weekday-row",role:"group","aria-label":n,children:go.map(s=>e.jsx("button",{className:`day-chip${t(s)?" on":""}`,"aria-pressed":t(s),"aria-label":Ke[s],onClick:()=>i(s),children:Ke[s].slice(0,2)},s))})}function er(n){const t=V(Math.abs(n))*Math.sign(n);return Math.abs(t)<.05?"±0":`${t>0?"+":"−"}${ke(Math.abs(t))}`}function nr(n){X(n),$().settings.reminderEnabled&&Xt().catch(()=>{})}function Sc(){const n=R(),t=E(),i=n.settings.weighFrequency==="taeglich",s=w.useMemo(()=>bo(n.bodyweights),[n.bodyweights]),a=w.useMemo(()=>[...s].reverse(),[s]),o=w.useRef(null);fn(o,".push-body > *, .list > .row",s.length);const{rows:l,more:d,end:c}=ua(a.length),u=a[0],g=fo(n.bodyweights,28,i),m=pn(),[h,b]=w.useState((u==null?void 0:u.kg)??null),[f,y]=w.useState(null),p=f??we(m),[k,A]=w.useState(""),v=z=>{b(z==null?null:Kn(Math.round(V(z)*10)/10)),A("")},S=Vt(p),j=h!=null&&h>=20&&h<=400&&S!=null&&S<=m,x=w.useMemo(()=>s.map(z=>({x:z.date,y:V(z.kg)})),[s]),B=w.useMemo(()=>i?s.map(z=>({x:z.date,y:V(Lr(s,z.date)??z.kg)})):void 0,[s,i]),N=po(s,i);return e.jsxs(M,{title:r("Körpergewicht"),children:[e.jsxs("div",{className:"card bw-hero",children:[e.jsx("div",{className:"label",children:i?r("Durchschnitt 7 Tage"):r("Zuletzt gewogen")}),e.jsxs("div",{className:"big-num",children:[N!=null?ke(V(N)):"–",e.jsx("small",{children:ye()})]}),e.jsx("p",{className:"sub",children:u?g==null?r("Eingetragen {when}",{when:Jt(u.date)}):r("{change} in 4 Wochen",{change:`${er(g)} ${bn()}`}):r("Noch kein Eintrag")}),s.length>=2&&e.jsx(Gr,{points:x,avg:B,label:r("Verlauf des Körpergewichts")})]}),e.jsx("div",{className:"section-label",children:r("Eintragen")}),e.jsxs("div",{className:"card bw-add",children:[e.jsx(Qn,{name:r("Gewicht"),onStep:z=>v(Kn((h==null?70:V(h))+z*.1)),label:e.jsxs("label",{className:"day-pill",children:[S===m||S==null?r("Heute"):$e(S),e.jsx(Q,{}),e.jsx("input",{id:"bw-date",type:"date","aria-label":r("Datum"),value:p,max:we(m),onClick:z=>{var P,D;return(D=(P=z.currentTarget).showPicker)==null?void 0:D.call(P)},onChange:z=>{y(z.target.value),A("")}})]}),children:e.jsxs("div",{className:"metric",children:[e.jsx(As,{big:!0,value:h,onCommit:v,onType:v}),e.jsx("small",{children:ye()})]})}),e.jsx("button",{className:"btn btn-fill",disabled:!j,onClick:()=>{j&&(ca(h,S),A(S===m?r("Für heute eingetragen."):r("Für {date} eingetragen.",{date:$e(S)})))},children:r("Eintragen")}),k&&e.jsx("p",{className:"sub ok",children:k})]}),e.jsx("div",{className:"section-label",children:r("Wiegen")}),e.jsxs("div",{className:"list form",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Wie oft")}),e.jsx(oe,{small:!0,options:[["woechentlich",r("Wöchentlich")],["taeglich",r("Täglich")]],value:n.settings.weighFrequency,onChange:z=>nr({weighFrequency:z})})]}),!i&&e.jsx("div",{className:"row",children:e.jsx(ma,{label:r("Wiegetag"),isOn:z=>n.settings.weighDay===z,onPick:z=>nr({weighDay:z})})})]}),s.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:r("Einträge")}),e.jsx("div",{ref:o,className:"list",children:a.slice(0,l).map((z,P)=>{const D=a[P+1];return e.jsxs("button",{className:"row",onClick:()=>t.sheet({title:`${$e(z.date)}: ${Z(z.kg)}`,actions:[{label:r("Eintrag löschen"),destructive:!0,onClick:()=>Ac(z.id)}]}),children:[e.jsx("span",{className:"main title",children:$e(z.date)}),D&&e.jsx("span",{className:"row-meta",children:er(z.kg-D.kg)}),e.jsx("span",{className:"bw-value",children:Z(z.kg)})]},z.id)})}),d&&e.jsx("div",{ref:c})]})]})}const ga=340,jc=32,zc=ga+60,Bc=(n,t)=>Math.sign(n)*t*(1-1/(Math.abs(n)*.55/t+1));function Nc({at:n,before:t,after:i,below:s,onTurn:a,onRest:o,children:l}){const d=w.useRef(null),c=w.useRef(null),u=w.useRef(n),g=w.useRef(0),[m,h]=w.useState(null);w.useEffect(()=>{const j=setTimeout(()=>w.startTransition(()=>{h(n),o(n)}),zc);return()=>clearTimeout(j)},[n]);const b=()=>d.current.offsetWidth+jc,f=()=>new DOMMatrix(getComputedStyle(d.current).transform).m41,y=j=>{const x=z=>{var P;return(P=d.current.querySelector(`:scope > .${z}`))==null?void 0:P.offsetHeight},B=x("now"),N=Math.abs(j)/b()*((x(j>0?"before":"after")??B)-B);return[[d.current,`translate3d(${j}px, 0, 0)`],[s.current,N?`translate3d(0, ${N}px, 0)`:""]]},p=j=>{for(const[x,B]of y(j)){for(const N of x.getAnimations())N.cancel();x.style.transform=B}},k=j=>{for(const[x,B]of y(j)){for(const N of x.getAnimations())N.cancel();x.style.transform="",B&&!Re()&&x.animate([{transform:B},{transform:"none"}],{duration:ga,easing:Xn})}};w.useLayoutEffect(()=>{if(u.current===n)return;const j=n>u.current?b():-b();u.current=n,k(Math.max(-b(),Math.min(b(),f()+j)))},[n]);const A=j=>{const x=c.current;if((x==null?void 0:x.id)!==j.pointerId)return;if(!x.dragging){const N=Math.abs(j.clientX-x.x),z=Math.abs(j.clientY-x.y);if(Math.hypot(N,z)<ko)return;if(N<=z){c.current=null;return}const P=f();yo(x,j),x.x-=P}Ao(x,j);const B=j.clientX-x.x;p((B>0?t:i)==null?Bc(B,b()):Math.max(-b(),Math.min(b(),B)))},v=(j,x)=>{const B=c.current;if((B==null?void 0:B.id)!==j.pointerId||(c.current=null,!B.dragging))return;g.current=performance.now();const N=f(),z=xo(B,j)*Math.sign(N),P=z>vo||z>-.1&&Math.abs(N)>b()*.4,D=N>0?-1:1;!x&&P&&(D<0?t:i)!=null?a(D):k(N)},S=[[t,"before"],[n,"now"],[i,"after"]];return e.jsx("div",{ref:d,className:"pager",onPointerDown:j=>{!j.isPrimary||j.button!==0||(c.current=wo(j),h(n))},onPointerMove:A,onPointerUp:j=>v(j,!1),onPointerCancel:j=>v(j,!0),onClickCapture:j=>performance.now()-g.current<300&&j.stopPropagation(),children:S.map(([j,x])=>j!=null&&(x==="now"||m===n||m===j)&&e.jsx("div",{className:x,"aria-hidden":x!=="now",inert:x!=="now",children:l(j)},j))})}function Tc({a:n,day:t}){const i=[n.start!=null?t?ae(n.start):Cr(n.start):null,n.distanceKm?`${Ie(n.distanceKm)} km`:null,n.durationSec?Ir(n.durationSec):null,n.avgHr?r("Ø {n} bpm",{n:n.avgHr}):null,n.kcal?`${n.kcal} kcal`:null].filter(Boolean);return e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"watch-dot","aria-hidden":"true"}),e.jsxs("div",{className:"main",children:[e.jsx("div",{className:"title",children:Kr(n)}),e.jsx("div",{className:"sub",children:i.join(" · ")})]})]})}const xs=6e4,tr=5*xs,sr=n=>Math.floor(n/tr)*tr;function ba(n,t){const i=new Date(t),s=new Date(n);return i.setHours(s.getHours(),s.getMinutes(),0,0)}function Dc(n,t){const i=/^(\d{2}):(\d{2})/.exec(t);return i&&new Date(n).setHours(Number(i[1]),Number(i[2]),0,0)}function Ec(n,t,i,s=[],a=Date.now()){var u;const o=Math.max(5,Math.round(t/5)*5)*xs,l=s.find(g=>g.start!=null);if((l==null?void 0:l.start)!=null)return{startedAt:l.start,endedAt:l.end??l.start+(l.durationSec?l.durationSec*1e3:o)};const d=((u=Se(i)[0])==null?void 0:u.startedAt)??new Date(n).setHours(18,0,0,0);let c=sr(ba(d,n));return c+o>a&&(c=Math.max(_t(n),sr(a)-o)),{startedAt:c,endedAt:Math.min(a,c+o)}}const Rc=(n,t)=>({...structuredClone(n),id:t,of:n.id,endedAt:$t(n)});function Pc(n){const t=n.entries.flatMap(s=>s.sets),i=t.filter($n).length;return{filled:i,empty:t.length-i}}const Mc=(n,t=Date.now())=>(n.endedAt??n.startedAt)<=t+xs;function Hc({of:n,...t},i,s){const a=!!i&&i.startedAt===t.startedAt&&$t(i)===t.endedAt,o=t.entries.map(l=>({...l,sets:l.sets.filter($n).map(({doneAt:d,...c})=>({...c,done:!0,...a&&d?{doneAt:d}:{}}))})).filter(l=>l.sets.length>0);return Fr(o),{...t,id:n??t.id,title:t.title.trim()||s,entries:o,endedAt:a?i.endedAt:t.endedAt}}const Lc=(n,t)=>!!n&&!n.of&&we(n.startedAt)===we(t),Gc=60;function Cc(n,t,i=[]){var u;const s=$(),a=(u=s.plans.find(g=>g.id===(t==null?void 0:t.planId)))==null?void 0:u.days.find(g=>g.id===(t==null?void 0:t.dayId)),o=a?_n(a,g=>Pe(s,g),s.workouts).min:Gc,l=Ec(n,o,s.workouts,i),d=a?So(s,a,l.startedAt):[],c={id:sn(),title:a?W(a):"",...l,entries:d};a&&Object.assign(c,{...t,plannedSets:d.flatMap(g=>g.sets).length}),ee(g=>void(g.log=c))}function Ic(n){ee(t=>{const i=$().workouts.find(s=>s.id===n);i&&(t.log=Rc(i,sn()))})}const It=n=>ee(t=>{t.log&&n(t.log)}),Kc=()=>ee(n=>void delete n.log);function Fc(){ee(n=>{var o;const{log:t,workouts:i}=$();if(!t)return;const s=i.findIndex(l=>l.id===t.of),a=Hc(t,i[s],((o=i[s])==null?void 0:o.title)??r("Freies Training"));s<0?n.workouts.push(a):n.workouts[s]=a,delete n.log})}function Wc({day:n,activities:t}){const i=R(),s=E(),a=l=>{Cc(n,l,t),s.push({kind:"log"})},o=()=>{if(Lc(i.log,n))return s.push({kind:"log",resumed:!0});const l=new Date(n).getDay(),d=i.plans.flatMap(c=>c.days.filter(u=>u.items.length>0).map(u=>({p:c,d:u}))).sort((c,u)=>{var g,m;return+!!((g=u.d.weekdays)!=null&&g.includes(l))-+!!((m=c.d.weekdays)!=null&&m.includes(l))});if(d.length===0)return a(null);s.sheet({title:r("Was hast du trainiert?"),actions:[...d.map(({p:c,d:u})=>({label:i.plans.length>1?`${W(u)} · ${W(c)}`:W(u),onClick:()=>a({planId:c.id,dayId:u.id})})),{label:r("Freies Training"),onClick:()=>a(null)}]})};return e.jsx("div",{className:"list",children:e.jsx(et,{label:r("Training eintragen"),onClick:o})})}const Oc=w.memo(function({view:t,start:i,picked:s,today:a,workouts:o,watch:l,plans:d}){const c=E(),u=s!=null?[s]:nt(t,i).reverse(),g=u.flatMap(b=>o.get(b)??[]),m=u.flatMap(b=>l.get(b)??[]),h=s!=null&&s>=a&&!g.length&&jo(d,new Date(s).getDay());return e.jsxs("div",{className:"cal-list group",children:[s!=null&&e.jsx("div",{className:"section-label",children:s===a?r("Heute"):tt(s)}),g.length+m.length===0&&!h&&e.jsx("p",{className:"sub pad",children:r("Kein Training")}),g.length>0&&e.jsx(Wr,{workouts:g,when:b=>(s!=null?Cr:zo)(b.startedAt)}),m.length>0&&e.jsx("div",{className:"list",children:m.map(b=>e.jsx(Tc,{a:b,day:s==null},b.id))}),h&&e.jsx("div",{className:"list",children:e.jsx(Ae,{label:h.day.name,value:r("Geplant"),onClick:()=>c.push({kind:"day",planId:h.plan.id,dayId:h.day.id})})}),s!=null&&s<=a&&e.jsx(Wc,{day:s,activities:m})]},s??i)});function Uc(n,{from:t,to:i,whole:s}){const a=new Date(t);return n==="jahr"?s?String(a.getFullYear()):To(t,i):s&&n==="monat"?st[a.getMonth()]:Do(t,i)}function Zc({view:n,start:t,today:i,total:s,first:a,on:o}){const l=Bo(n,t,i),c=nt(n,l.from).filter(u=>u<=l.to).reduce((u,g)=>u+o(g),0);return a==null||a>l.to||c+s===0?null:e.jsx(No,{change:s-c,text:String,time:Uc(n,l)})}const Yc=6,Qc=w.memo(function({year:t,today:i,trained:s,onMonth:a}){return e.jsx("div",{className:"cal-year",children:st.map((o,l)=>{const d=new Date(t,l,1).getTime(),c=nt("monat",d),u=c.reduce((g,m)=>{var h;return g+(((h=s.get(m))==null?void 0:h.length)??0)},0);return e.jsxs("button",{className:"cal-month",disabled:d>i,"aria-label":`${Or(d)}, ${me(u,"Training")}`,onClick:()=>a(d),children:[e.jsxs("span",{className:`cal-month-head${c.includes(i)?" today":""}`,children:[e.jsx("b",{children:o.slice(0,3)}),u>0&&e.jsx("span",{children:u})]}),e.jsx(Eo,{days:c,rows:Yc,today:i,trained:s})]},o)})})}),rr=[["woche",r("Woche")],["monat",r("Monat")],["jahr",r("Jahr")]],qc={woche:r("Vorige Woche"),monat:r("Voriger Monat"),jahr:r("Voriges Jahr")},Vc={woche:r("Nächste Woche"),monat:r("Nächster Monat"),jahr:r("Nächstes Jahr")};function Jc({day:n}){var Ze;const t=R(),i=pn(),[s,a]=w.useState("monat"),[o,l]=w.useState(n??i),[d,c]=w.useState(n??null),[u,g]=w.useState(""),m=w.useRef(null),h=Se(t.workouts),b=w.useMemo(()=>Ls(h,H=>_t(H.startedAt)),[h]),f=es(),y=w.useMemo(()=>Ls([].filter(H=>!h.some(T=>ns(T,[H]))),H=>Vt(Ho(H)??"")),[f,h]),p=pt(s,o),k=w.useMemo(()=>nt(s,p),[s,p]),A=H=>{var T;return((T=b.get(H))==null?void 0:T.length)??0},v=k.reduce((H,T)=>H+A(T),0),S=Tn(s,p,1),j=S>i,[x,B]=w.useState(p),N=w.useCallback((H,T,O)=>{g(O),a(H),l(T),B(pt(H,T)),c(null)},[]),z=H=>{const T=O=>rr.findIndex(([q])=>q===O);N(H,Mo(s,p,d,i),`${T(H)>T(s)?"out":"in"}${H==="jahr"||s==="jahr"?" zoom":""}`)},P=w.useCallback(H=>N("monat",H,"in zoom"),[N]),D=w.useCallback(H=>c(T=>T===H?null:H),[]),G=H=>{B(H),c(T=>T!=null&&pt(s,T)===H?T:null)},K=new Date(o).getMonth(),{title:bt,year:Bn}=Xc(s,p);return e.jsxs(M,{title:r("Kalender"),right:(i<p||i>=S)&&e.jsx(C,{label:r("Heute"),onClick:()=>l(i),children:r("Heute")}),children:[e.jsx(oe,{options:rr,value:s,onChange:H=>z(H),label:r("Ansicht")}),e.jsxs("header",{className:"cal-head",children:[e.jsxs("h1",{children:[bt,Bn&&e.jsx("small",{children:Bn})]},p+s),e.jsxs("div",{children:[e.jsxs("p",{className:"metric","aria-live":"polite",children:[v,e.jsx("small",{children:v===1?r("Training"):r("Trainings")})]}),e.jsx("button",{className:"cal-turn","aria-label":qc[s],onClick:()=>l(Tn(s,p,-1)),children:e.jsx(Jn,{})}),e.jsx("button",{className:"cal-turn","aria-label":Vc[s],disabled:j,onClick:()=>l(S),children:e.jsx(Q,{})})]}),e.jsx(Zc,{view:s,start:p,today:i,total:v,first:(Ze=h.at(-1))==null?void 0:Ze.startedAt,on:A})]}),e.jsx("div",{className:`cal-body ${u}`,style:{"--x":K%3/2,"--y":Math.floor(K/3)/3},children:e.jsx(Nc,{at:p,before:Tn(s,p,-1),after:j?null:S,below:m,onTurn:H=>l(Tn(s,p,H)),onRest:G,children:H=>s==="jahr"?e.jsx(Qc,{year:new Date(H).getFullYear(),today:i,trained:b,onMonth:P}):e.jsx(Ro,{view:s,start:H,today:i,picked:d,workouts:b,plans:t.plans,watch:y,onPick:D})})},s),e.jsx("div",{ref:m,children:s!=="jahr"&&e.jsx(Oc,{view:s,start:x,picked:d,today:i,workouts:b,watch:y,plans:t.plans})})]})}function Xc(n,t){const i=new Date(t),s=i.getFullYear();return n==="jahr"?{title:String(s)}:{title:n==="woche"?Po(t):st[i.getMonth()],year:s===new Date().getFullYear()?void 0:s}}const $c=new Intl.Collator(kn,{numeric:!0}),vs=(n,t)=>$c.compare(n.name,t.name),fa={...ts,band:r("Widerstandsband"),zubehoer:r("Zubehör")},_c=[...Ur.filter(n=>n!=="koerpergewicht"),"band","koerpergewicht","zubehoer"],eu=/band\b/i,nu=/balls?\b|bosu|roller|rollout|wheel|\bropes?\b|\brings?\b|suspended|\bstraps?\b|\btire\b|sledge/i;function pa(n){if(n.equipment!=="koerpergewicht")return n.equipment;const t=`${n.alias??""} ${n.edbId?"":n.name}`;return eu.test(t)?"band":nu.test(t)?"zubehoer":"koerpergewicht"}const wa=n=>fa[pa(n)];function tu(n){return wn.map(t=>({muscle:t,items:n.filter(i=>i.muscle===t).sort(vs)})).filter(t=>t.items.length>0)}const ir=n=>tu(n).map(t=>({label:I[t.muscle],items:t.items,detail:"geraet"}));function ar(n){const t=new Map(_c.map(i=>[i,[]]));for(const i of n)t.get(pa(i)).push(i);return[...t].flatMap(([i,s])=>s.length?[{label:fa[i],items:s.sort(vs),detail:null}]:[])}function su(n,t){if(t==="dehnen")return ir(n);if(t==="ausdauer")return ar(n);const i=o=>n.filter(l=>Me(l)===o),s=t!==null&&t!=="gemerkt",a=(o,l)=>{const d=i(o).sort(vs);return d.length?[{label:rn[o],items:d,detail:l}]:[]};return[...(s?ar:ir)(i("kraft")),...a("dehnen",s?"geraet":"muskel"),...a("ausdauer","geraet")]}function ru(n){const t=Me(n);return t==="kraft"?n.muscle:t}function ka(n){return n.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g," ").trim()}const or=new WeakMap;function iu(n){const t=or.get(n);if(t)return t;const i=ka(`${n.name} ${n.alias??""} ${I[n.muscle]} ${wa(n)} ${rn[Me(n)]}`),s=`${i} ${i.replace(/ /g,"")}`;return or.set(n,s),s}function ya(n,t,i,s=""){const a=d=>ka(d).split(" ").filter(Boolean),o=a(t),l=a(s);return n.filter(d=>{if(i&&d.muscle!==i)return!1;if(o.length===0)return!0;const c=iu(d);return o.every(u=>c.includes(u))||l.length>0&&l.every(u=>c.includes(u))})}function au(n){const t=new Map;for(const i of Se(n))for(const s of i.entries){const a=ss(s.sets);a.length&&!t.has(s.exerciseId)&&t.set(s.exerciseId,rt(a))}return t}function Aa({label:n,onClear:t,input:i}){return e.jsx("button",{type:"button",className:"clear-btn","aria-label":n,onPointerDown:s=>s.preventDefault(),onClick:()=>{var s;t(),(s=i.current)==null||s.focus()},children:e.jsxs("svg",{viewBox:"0 0 20 20",width:"18",height:"18","aria-hidden":"true",children:[e.jsx("circle",{cx:"10",cy:"10",r:"9",fill:"currentColor"}),e.jsx("path",{d:"M7 7l6 6M13 7l-6 6",stroke:"#1c1c1e",strokeWidth:"1.8",strokeLinecap:"round"})]})})}function Ss({id:n,value:t,onChange:i,placeholder:s=r("Suchen")}){const a=w.useRef(null),[o,l]=w.useState(!1),d=o||t!=="";return e.jsxs("div",{className:`searchbar${d?" active":""}`,children:[e.jsxs("label",{className:"search-box",htmlFor:n,children:[e.jsx(Lo,{}),e.jsx("input",{ref:a,id:n,type:"text",inputMode:"search",enterKeyHint:"search",placeholder:s,autoComplete:"off",autoCorrect:"off",autoCapitalize:"none",spellCheck:!1,value:t,onChange:c=>i(c.target.value),onFocus:()=>l(!0),onBlur:()=>l(!1),onKeyDown:ge}),t!==""&&e.jsx(Aa,{label:r("Suchtext löschen"),onClear:()=>i(""),input:a})]}),d&&e.jsx("button",{type:"button",className:"search-close glass","aria-label":r("Suche beenden"),onPointerDown:c=>c.preventDefault(),onClick:()=>{var c;i(""),(c=a.current)==null||c.blur()},children:e.jsx(je,{})})]})}function xa(n,t){const{activeWorkoutId:i,plans:s}=$(),a=(c,u)=>{Fn(n),ie(c,g=>{var m;return void((m=g.days.find(h=>h.id===u))==null?void 0:m.items.push({exerciseId:n.id,sets:3}))}),t()},o=i&&{label:r("Laufendes Training"),onClick:()=>{Fn(n),it(i,n.id),t()}},l=s.flatMap(c=>c.days.map(u=>({label:s.length>1?`${W(c)} · ${W(u)}`:W(u),onClick:()=>a(c.id,u.id)}))),d={label:r("Neuer Plan"),onClick:()=>{const c=Go(r("Neuer Plan"),[{name:r("Tag {n}",{n:1}),items:[]}]);a(c.id,c.days[0].id)}};return{title:n.name,actions:[...o?[o]:[],...l.length?l:[d]]}}function js(...n){const t=w.useRef(null),i=w.useRef(!0);return w.useEffect(()=>{const s=t.current,a=s.querySelector(".on");a&&s.scrollTo({left:a.offsetLeft-s.offsetLeft-(s.clientWidth-a.offsetWidth)/2,behavior:i.current?"instant":"smooth"}),i.current=!1},n),t}function ou({options:n,value:t,onChange:i,label:s,all:a=r("Alle")}){const o=js(t),l=(d,c)=>e.jsx("button",{role:"tab","aria-selected":d===t,className:`chip-btn${d===t?" on":""}`,onClick:()=>i(d),children:c},d??"");return e.jsxs("div",{ref:o,className:"chips",role:"tablist","aria-label":s,children:[l(null,a),n.map(([d,c])=>l(d,c))]})}const lu=e.jsxs("span",{className:"chip-icon",children:[e.jsx(rs,{}),r("Gemerkt")]}),du=[["gemerkt",lu],...["dehnen","ausdauer"].map(n=>[n,rn[n]]),...wn.map(n=>[n,I[n]])];function va({value:n,onChange:t}){const i=Co();return e.jsx(ou,{label:r("Kategorie"),all:r("Alle {n}",{n:at(i)}),options:du,value:n,onChange:t})}function Sa({exercises:n,filter:t,marked:i,tops:s,loading:a,error:o,empty:l=r("Keine Übung gefunden"),onRetry:d,...c}){const u=w.useMemo(()=>su(n,t),[n,t]),{rows:g,more:m,end:h}=ua(n.length,t),b=is();let f=g;const y=u.flatMap(p=>{const k=p.items.slice(0,Math.max(0,f));return f-=k.length,k.length?[{...p,items:k}]:[]});return e.jsxs(e.Fragment,{children:[y.map(p=>e.jsxs("section",{className:"group",children:[e.jsx("div",{className:"section-label",children:p.label}),e.jsx("div",{className:"list",children:p.items.map(k=>e.jsx(cu,{ex:k,detail:p.detail,on:i.has(k.id),saved:b.includes(k.id),top:s==null?void 0:s.get(k.id),...c},k.id))})]},p.label)),m&&e.jsx("div",{ref:h}),!a&&!o&&n.length===0&&e.jsx("p",{className:"sub center",children:l}),!m&&o&&a&&e.jsxs("div",{className:"card",children:[e.jsx("p",{className:"sub",children:o}),e.jsx("button",{className:"btn btn-gray",onClick:d,children:r("Erneut laden")})]}),!m&&a&&!o&&e.jsx("div",{className:"list","aria-hidden":"true",children:e.jsx(Io,{})})]})}const cu=w.memo(function({ex:t,detail:i,on:s,saved:a,top:o,onOpen:l,onAdd:d}){const c=[i==="geraet"?wa(t):i==="muskel"?I[t.muscle]:null,t.custom&&!t.edbId?r("eigene"):null,o?Z(o):null].filter(Boolean).join(" · "),u=e.jsxs(e.Fragment,{children:[e.jsx(as,{exercise:t}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:t.name}),c&&e.jsx("span",{className:"sub",children:c})]})]});return d?e.jsxs("div",{className:"row with-thumb ex-row",children:[e.jsx("button",{className:"ex-main",onClick:()=>l(t),children:u}),e.jsx("button",{className:"ex-add ex-mark","aria-label":r("{name} merken",{name:t.name}),"aria-pressed":a,onClick:()=>Zr(t),children:e.jsx(rs,{})}),e.jsx("button",{className:"ex-add","aria-label":r("{name} hinzufügen",{name:t.name}),onClick:()=>d(t),children:e.jsx("span",{className:"add-pill",children:s?e.jsx(_,{}):e.jsx(le,{})})})]}):e.jsxs("button",{className:"row with-thumb ex-row","aria-pressed":s,onClick:()=>l(t),children:[u,e.jsx("span",{className:`pick${s?" on":""}`,children:s&&e.jsx(_,{})})]})});function ja(n=null){const{exercises:t}=R(),i=is(),[s,a]=w.useState(""),[o,l]=w.useState(n),d=o==="gemerkt",{items:c,loading:u,error:g,retry:m}=Ko(o,s),h=w.useMemo(()=>Fo(t,c),[t,c]),b=w.useMemo(()=>{const f=o&&o in I?o:null,y=d?h.filter(p=>i.includes(p.id)):f||!o?h:h.filter(p=>Me(p)===o);return ya(y,s,f,Wo(s))},[h,s,o,d,i]);return{all:h,found:b,q:s,setQ:a,filter:o,setFilter:l,loading:u&&!d,error:d?null:g,retry:m}}function uu({filter:n=null}){const{workouts:t}=R(),i=E(),s=ja(n),a=w.useMemo(()=>au(t),[t]),[o,l]=w.useState(new Set),d=n!==null&&n in I,c=w.useCallback(g=>i.push({kind:"exercise",id:g.id,draft:g}),[i]),u=w.useCallback(g=>i.sheet(xa(g,()=>l(m=>new Set(m).add(g.id)))),[i]);return e.jsxs(M,{title:d?I[n]:r("Übungen"),right:e.jsx(C,{label:r("Eigene Übung anlegen"),onClick:()=>i.push({kind:"exerciseedit",id:null}),children:e.jsx(le,{})}),children:[e.jsx(Ss,{id:"exercise-search",value:s.q,onChange:s.setQ}),!d&&e.jsx(va,{value:s.filter,onChange:s.setFilter}),e.jsx(Sa,{exercises:s.found,filter:s.filter,marked:o,tops:a,loading:s.loading,error:s.error,empty:s.filter==="gemerkt"&&!s.q?r("Noch nichts gemerkt"):void 0,onRetry:s.retry,onOpen:c,onAdd:u})]})}function ce({side:n,primary:t,secondary:i,box:s}){const a=w.useMemo(()=>Yr(t??[],i),[t,i]);return e.jsx(os,{side:n,fill:a,box:s})}function hu({primary:n,secondary:t}){return e.jsx("div",{className:"muscle-map",children:ls.map(i=>e.jsx(ce,{side:i,primary:n,secondary:t},i))})}function za({ex:n}){const{primary:t,secondary:i}=Oo(n),s=`${t}|${i}`,a=w.useMemo(()=>e.jsx(hu,{primary:t,secondary:i}),[s]);return e.jsxs("section",{className:"part",children:[e.jsx("h2",{children:Me(n)==="dehnen"?r("Gedehnte Muskeln"):r("Zielmuskeln")}),e.jsx("div",{className:"card",children:a}),e.jsxs("dl",{className:"part-names",children:[e.jsx(lr,{title:t.length===1?r("Hauptmuskel"):r("Hauptmuskeln"),parts:t}),e.jsx(lr,{title:i.length===1?r("Nebenmuskel"):r("Nebenmuskeln"),parts:i,helps:!0})]})]})}function lr({title:n,parts:t,helps:i}){return t.length===0?null:e.jsxs("div",{children:[e.jsxs("dt",{children:[e.jsx("i",{className:i?"helps":void 0}),n]}),e.jsx("dd",{children:t.map(s=>qr[s]).join(", ")})]})}function Ba({exercises:n,title:t=r("Trainierte Muskeln")}){const i=n.filter(Qr);if(i.length===0)return null;const s=ot(i),a=[...new Set(i.map(o=>o.muscle))];return e.jsxs("div",{className:"card muscles-card",children:[e.jsx("h2",{children:t}),e.jsx(yn,{fill:s}),e.jsx("div",{className:"muscle-legend",children:e.jsxs("span",{children:[e.jsx("i",{}),a.map(o=>I[o]).join(", ")]})})]})}function Kt({id:n,value:t,onChange:i,placeholder:s,autoFocus:a=!1,selectOnFocus:o=!1,label:l}){const d=w.useRef(null),[c,u]=w.useState(!1);return e.jsxs("div",{className:"row text-row",children:[e.jsx("input",{ref:d,id:n,className:"text-input","aria-label":l,value:t,placeholder:s,autoFocus:a,autoCapitalize:"sentences",autoCorrect:"on",enterKeyHint:"done",onChange:g=>i(g.target.value),onFocus:g=>{u(!0),o&&ha(g)},onBlur:()=>u(!1),onKeyDown:ge}),c&&t!==""&&e.jsx(Aa,{label:r("{name} löschen",{name:l}),onClear:()=>i(""),input:d})]})}function mu({from:n,to:t}){return e.jsxs("div",{className:"step-pair",children:[e.jsx(dr,{side:n}),e.jsx(Uo,{}),e.jsx(dr,{side:t})]})}const dr=({side:n})=>e.jsxs("div",{className:"step-side",children:[e.jsx("span",{className:"label",children:n.label}),e.jsx("b",{children:n.value}),n.sub&&e.jsx("span",{className:"sub",children:n.sub})]});function gu({draft:n,setDraft:t,lastWeight:i}){const{timed:s}=n,a=Zo(n,i),{from:o,to:l}=Yo(n,i),d=Vr(n.step),c=[...new Set([...Qo(),d])].sort((k,A)=>k-A),u=An(n),g=k=>xe(k,s),m=i?{label:r("Alle Sätze geschafft"),value:Z(i),sub:g(o)}:{label:r("Alle Sätze geschafft"),value:g(o)},h=a?{label:r("Nächstes Mal"),value:g(l)}:{label:r("Nächstes Mal"),value:i?Z(Jr(i,d)):`+${Z(d)}`,sub:g(l)},b=(k,A,v,S)=>{const j=x=>Math.max(0,Ln.filter(B=>B<=x).length-1);return e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:k}),s?e.jsx(Ce,{label:k,value:j(A),min:j(v),max:Ln.length-1,format:()=>lt(A),onChange:x=>S(Ln[x])}):e.jsx(Ce,{label:k,value:A,min:v,max:40,format:x=>xe(x),onChange:S})]})},f=k=>b(k,n.repMin,1,A=>t(v=>({...v,repMin:A,repMax:Math.max(A,v.repMax)}))),y=k=>b(k,n.repMax,n.repMin,A=>t(v=>({...v,repMax:A}))),p=e.jsx("div",{className:"list form",children:e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Pause")}),e.jsx(Ce,{label:r("Pause"),value:n.restSec,min:15,max:600,step:15,format:Y,onChange:k=>t(A=>({...A,restSec:k}))})]})});return!u&&s?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:r("Zeit")}),e.jsxs("div",{className:"list form",children:[f(r("Mindestens")),y(r("Höchstens"))]}),p]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:r("Steigern")}),e.jsx(oe,{label:r("Was zählt"),options:[["reps",r("Wiederholungen")],["time",r("Zeit")]],value:s?"time":"reps",onChange:k=>k==="time"!=!!s&&t(A=>({...A,...qo(k==="time")}))}),e.jsx("div",{className:"card",children:e.jsx(mu,{from:m,to:h})}),e.jsxs("div",{className:"list form",children:[f(r("Anfangen mit")),!a&&e.jsxs(e.Fragment,{children:[y(r("Mehr Gewicht ab")),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Erhöhen um")}),e.jsx(Ce,{label:r("Erhöhen um"),value:c.indexOf(d),min:0,max:c.length-1,format:k=>Z(c[k]),onChange:k=>t(A=>({...A,step:c[k]}))})]})]})]}),p]})}function bu({id:n,onSaved:t,draft:i}){const s=R(),a=E(),o=n?Pe(s,n):void 0,[l,d]=w.useState(()=>o?{...o,secondary:[...o.secondary]}:{...Vo(),...i}),[c,u]=w.useState(""),g=!o&&!(i!=null&&i.edbId),m=(f,y)=>d(p=>({...p,[f]:y})),h=o&&ds(s.workouts,o.id)[0],b=()=>{var A;const f=l.name.trim();if(!f){u(r("Gib der Übung einen Namen."));return}const y=(o==null?void 0:o.name)??(i==null?void 0:i.name),p=l.renamed||y!=null&&f!==y||void 0,k={...l,name:f,renamed:p,repMax:Math.max(l.repMin,l.repMax),note:((A=l.note)==null?void 0:A.trim())||void 0};$o(k),t?t(k.id):a.pop()};return e.jsxs(M,{title:g?r("Neue Übung"):l.name||r("Übung"),left:e.jsx(C,{label:r("Abbrechen"),onClick:()=>a.pop(),children:e.jsx(je,{})}),right:e.jsx(C,{label:r("Sichern"),tint:!0,onClick:b,children:e.jsx(_,{})}),children:[g&&e.jsx(za,{ex:l}),e.jsx("div",{className:"section-label",children:r("Name")}),e.jsx("div",{className:"list form",children:e.jsx(Kt,{id:"exercise-name",label:r("Name der Übung"),value:l.name,placeholder:r("z. B. Brustpresse Maschine 3"),autoFocus:g,onChange:f=>m("name",f)})}),e.jsx("div",{className:"section-label",children:r("Notiz")}),e.jsx("div",{className:"list form",children:e.jsx(Kt,{id:"exercise-note",label:r("Notiz"),value:l.note??"",placeholder:r("z. B. Sitz auf Stufe 4"),onChange:f=>m("note",f)})}),e.jsxs("div",{className:"list form",children:[e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title",children:r("Muskelgruppe")}),e.jsx("select",{id:"exercise-muscle",className:"field",value:l.muscle,onChange:f=>m("muscle",f.target.value),children:wn.map(f=>e.jsx("option",{value:f,children:I[f]},f))})]}),e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title",children:r("Gerät")}),e.jsx("select",{id:"exercise-equipment",className:"field",value:l.equipment,onChange:f=>{const y=f.target.value;d(p=>({...p,equipment:y,step:p.step===Gs[p.equipment]?Gs[y]:p.step}))},children:Ur.map(f=>e.jsx("option",{value:f,children:ts[f]},f))})]})]}),e.jsx(gu,{draft:l,setDraft:d,lastWeight:h?rt(h.sets):null}),c&&e.jsx("p",{className:"sub warn pad",children:c}),(o==null?void 0:o.custom)&&e.jsx("button",{className:"link-btn danger",onClick:()=>{if(Jo(s,o.id)){u(r("Diese Übung steckt schon in Trainings und kann nicht gelöscht werden."));return}a.confirm(r("„{name}“ löschen?",{name:o.name}),r("Übung löschen"),()=>{Xo(o.id)&&a.leave(f=>(f.kind==="exercise"||f.kind==="exerciseedit")&&f.id===o.id)})},children:r("Übung löschen")})]})}const fu=`
@*
stretch|yoga|mobility|toe touch|upward facing|sphinx|hug knees|\\bpose\\b
-
Eine Dehnung, die den Muskel lockert und dich beweglicher macht. | A stretch that loosens the muscle and keeps you mobile.
Dehn dich lieber nach dem Training als kurz vor schweren Sätzen. | Stretch after training rather than right before heavy sets.
Geh langsam in die Dehnung, bis du ein leichtes Ziehen spürst. | Move slowly into the stretch until you feel a light pull.
Halte 20 bis 30 Sekunden und atme ruhig weiter. | Hold for 20 to 30 seconds and keep breathing.
Geh ohne Ruck zurück und wechsle die Seite. | Ease out of it and switch sides.

@brust
\\bfl(y|yes|ies)\\b.*ball
-
Flys auf dem Gymnastikball. Die Brust arbeitet, Bauch und Po halten dich stabil. | Flys on an exercise ball. Your chest works while your abs and glutes keep you stable.
Stell die Füße breiter, wenn du wackelst. | Place your feet wider if you wobble.
Setz dich auf den Ball und roll nach vorn, bis Kopf und oberer Rücken aufliegen. | Sit on the ball and roll forward until your head and upper back rest on it.
Halte die Hanteln oder Griffe über der Brust, die Ellbogen sind leicht gebeugt. | Hold the dumbbells or handles above your chest with your elbows slightly bent.
Öffne die Arme langsam zur Seite und führ sie im Bogen wieder zusammen. | Open your arms slowly to the sides and bring them back together in an arc.

@brust @trizeps
^(?!.*french).*press.*(exercise|stability) ball
-
Drücken auf dem Gymnastikball. Brust und Trizeps arbeiten, Bauch und Po halten dich stabil. | Pressing on an exercise ball. Your chest and triceps work while your abs and glutes keep you stable.
Nimm weniger Gewicht als auf einer Bank. | Use less weight than on a bench.
Setz dich auf den Ball und roll nach vorn, bis der obere Rücken aufliegt. | Sit on the ball and roll forward until your upper back rests on it.
Halte das Gewicht neben der Brust, die Füße stehen breit. | Hold the weight beside your chest with your feet wide.
Drück es gerade nach oben und senk es langsam wieder ab. | Press it straight up and lower it slowly.

@brust @ruecken
pullover.*ball
-
Überzüge auf dem Gymnastikball. Brust und Rücken ziehen, der Po hält die Hüfte oben. | Pullovers on an exercise ball. Your chest and back pull while your glutes hold your hips up.
Geh nur so tief, wie die Rippen unten bleiben. | Only go as deep as you can with your ribs down.
Leg den oberen Rücken auf den Ball, die Füße stehen breit, die Hüfte ist oben. | Rest your upper back on the ball with your feet wide and your hips up.
Halte die Hantel mit fast gestreckten Armen über der Brust. | Hold the dumbbell above your chest with almost straight arms.
Senk sie langsam hinter den Kopf und zieh sie im Bogen zurück. | Lower it slowly behind your head and pull it back in an arc.

@trizeps
french press.*ball|(ball.*triceps|triceps.*) extension.*ball|ball.*triceps extension
-
Trizepsstrecken auf dem Gymnastikball. Der Bauch muss dich dabei ruhig halten. | A triceps extension on an exercise ball. Your abs have to keep you still.
Halte die Ellbogen eng, dann arbeitet der Trizeps mehr. | Keep your elbows in to work your triceps more.
Setz dich auf den Ball oder leg den oberen Rücken darauf. | Sit on the ball or rest your upper back on it.
Streck die Arme mit dem Gewicht nach oben. | Straighten your arms with the weight pointing up.
Beug nur die Ellbogen, bis das Gewicht neben oder hinter dem Kopf ist. | Bend only your elbows until the weight is beside or behind your head.
Streck die Arme wieder, die Oberarme bleiben ruhig. | Straighten your arms again and keep your upper arms still.

@bizeps
^(?!.*(preacher|concentration|prone|incline|overhead)).*curl.*ball
-
Curls im Sitzen auf dem Gymnastikball. Der Bizeps arbeitet, der Bauch hält dich im Gleichgewicht. | Seated curls on an exercise ball. Your biceps work while your abs keep you balanced.
Rutscht der Ball weg, stell ihn vor eine Wand. | If the ball rolls away, place it against a wall.
Setz dich aufrecht auf den Ball. Für die schwere Form hebst du ein Bein an. | Sit upright on the ball. Lift one leg for the harder version.
Beug die Arme, die Ellbogen bleiben neben dem Körper. | Bend your arms and keep your elbows beside your body.
Senk das Gewicht langsam, bis die Arme gestreckt sind. | Lower the weight slowly until your arms are straight.

@unterer-ruecken
ball.*back extension|(back |hyper)extension.*ball
-
Rückenstrecken auf dem Gymnastikball. Kräftigt den unteren Rücken und den Po. | Back extensions on an exercise ball. They strengthen your lower back and glutes.
Schau nach unten, dann bleibt der Nacken lang. | Look down to keep your neck long.
Leg dich mit dem Bauch auf den Ball und stell die Füße breit auf. | Lie on the ball with your stomach and place your feet wide.
Lass den Oberkörper rund über den Ball sinken. | Let your upper body round over the ball.
Heb die Brust, bis der Körper eine Linie bildet. | Lift your chest until your body forms a line.
Halte kurz und senk sie langsam wieder ab. | Hold briefly and lower it slowly.

@unterer-ruecken
ball prsingle-leg raise
-
Beinheben in Bauchlage auf dem Ball. Trainiert Po und unteren Rücken. | Leg raises face down on the ball. They train your glutes and lower back.
Heb das Bein nur so hoch, wie die Hüfte ruhig bleibt. | Only lift your leg as high as you can with your hips still.
Leg die Hüfte auf den Ball und stütz die Hände auf den Boden. | Rest your hips on the ball and put your hands on the floor.
Streck beide Beine nach hinten. | Stretch both legs out behind you.
Heb ein Bein gestreckt an, senk es langsam und wechsle. | Lift one straight leg, lower it slowly and switch.

@unterer-ruecken
ball hug
-
Eine ruhige Dehnung für den unteren Rücken. | A calm stretch for your lower back.
Atme tief in den Rücken. | Breathe deeply into your back.
Setz dich in den Schneidersitz und nimm den Ball vor dich. | Sit cross-legged with the ball in front of you.
Umarme ihn und roll den Rücken rund ein. | Hug it and round your back.
Halte 20 bis 30 Sekunden und atme ruhig weiter. | Hold for 20 to 30 seconds and keep breathing.

@ruecken
ball alternating arm ups
-
Du liegst auf dem Ball und hebst die Arme im Wechsel. Trainiert oberen Rücken und hintere Schultern. | You lie on the ball and lift your arms in turn. It trains your upper back and rear shoulders.
Halte den Bauch fest, damit der Ball nicht rollt. | Keep your abs tight so the ball doesn’t roll.
Leg dich mit dem Bauch auf den Ball, die Füße stehen breit. | Lie on the ball with your stomach and your feet wide.
Heb einen Arm gestreckt nach vorn, bis er auf Höhe des Kopfes ist. | Lift one straight arm to the front until it is level with your head.
Senk ihn langsam und wechsle den Arm. | Lower it slowly and switch arms.

@bauch
pull-in.*ball
-
Der Bauch zieht die Knie heran, während die Arme dich stützen. | Your abs pull your knees in while your arms support you.
Lass die Hüfte beim Strecken nicht durchhängen. | Don’t let your hips sag as you straighten your legs.
Geh in den Liegestütz, die Schienbeine liegen auf dem Ball. | Get into a push-up position with your shins on the ball.
Zieh die Knie zur Brust, der Ball rollt mit. | Pull your knees to your chest and let the ball roll along.
Streck die Beine langsam wieder aus. | Straighten your legs slowly.

@bauch
prone twist.*ball
-
Drehungen in Bauchlage auf dem Ball. Trainiert den seitlichen Bauch. | Twists face down on the ball. They train the sides of your abs.
Dreh dich aus dem Bauch, die Füße bleiben stehen. | Twist from your abs and keep your feet planted.
Leg die Brust auf den Ball und stell die Füße breit auf. | Rest your chest on the ball and place your feet wide.
Umfass den Ball mit beiden Armen. | Wrap both arms around the ball.
Dreh den Oberkörper langsam zu einer Seite, dann zur anderen. | Turn your upper body slowly to one side, then to the other.

@gesaess
ball.*lower body rotation
-
Du drehst die Hüfte über dem Ball. Das fordert Po und seitlichen Bauch. | You rotate your hips over the ball. It works your glutes and the sides of your abs.
Halte die Schultern ruhig, nur die Hüfte dreht. | Keep your shoulders still and only turn your hips.
Geh in den Liegestütz, ein Bein liegt auf dem Ball. | Get into a push-up position with one leg on the ball.
Dreh die Hüfte und führ das andere Knie unter dem Körper zur Seite. | Turn your hips and bring the other knee across under your body.
Dreh dich langsam zurück und wechsle nach dem Satz das Bein. | Turn back slowly and switch legs after the set.

@trizeps
ball supine chest throw
-
Werfen im Liegen. Trizeps und Brust arbeiten schnell und kräftig. | Throwing while you lie down. Your triceps and chest work fast and hard.
Schau immer zum Ball. | Always keep your eyes on the ball.
Leg dich auf den Rücken, die Knie sind angewinkelt. | Lie on your back with your knees bent.
Halte den Ball mit beiden Händen vor der Brust. | Hold the ball in front of your chest with both hands.
Wirf ihn gerade nach oben und fang ihn mit weichen Armen wieder auf. | Throw it straight up and catch it with soft arms.

@brust
medicine ball chest (pass|push)
-
Stoßen mit dem Medizinball. Trainiert schnelle Kraft in Brust, Schultern und Trizeps. | Pushing a medicine ball away. It trains explosive power in your chest, shoulders and triceps.
Nimm einen leichten Ball. Es zählt, wie schnell du stößt. | Use a light ball. What counts is how fast you push.
Halte den Ball mit beiden Händen vor der Brust. | Hold the ball in front of your chest with both hands.
Stoß ihn kräftig nach vorn, gegen eine Wand oder zu einem Partner. | Push it forward hard, against a wall or to a partner.
Fang ihn mit gebeugten Armen auf und wiederhole. | Catch it with bent arms and repeat.

@ruecken @bauch
(overhead|single-arm) slam
-
Du schleuderst den Ball auf den Boden. Rücken, Bauch und Schultern arbeiten schnell und kräftig. | You slam the ball onto the floor. Your back, abs and shoulders work fast and hard.
Nimm einen Ball, der nicht zurückspringt. | Use a ball that doesn’t bounce back.
Stell dich schulterbreit hin und heb den Ball über den Kopf. | Stand shoulder width apart and lift the ball overhead.
Spann den Bauch an und wirf ihn mit voller Kraft vor die Füße. | Tighten your abs and throw it down in front of your feet with full force.
Geh in die Knie und heb ihn mit geradem Rücken wieder auf. | Bend your knees and pick it up with a flat back.

@ruecken
catch and overhead throw
-
Werfen aus dem ganzen Körper. Rücken und Schultern geben den Schwung. | A throw from your whole body. Your back and shoulders provide the power.
Halte genug Abstand zu anderen. | Keep enough distance from other people.
Beug dich leicht vor und führ den Ball nach unten. | Lean forward slightly and bring the ball down.
Richte dich auf und wirf ihn über den Kopf zu einem Partner oder an eine Wand. | Stand up and throw it overhead to a partner or against a wall.
Fang ihn mit weichen Armen auf. | Catch it with soft arms.

@bizeps
cable overhead curl
-
Curls mit den Armen auf Schulterhöhe. Der Bizeps arbeitet, ohne dass du Schwung holen kannst. | Curls with your arms at shoulder height. Your biceps work without any momentum.
Nimm wenig Gewicht und halte die Oberarme still. | Go light and keep your upper arms still.
Stell beide Rollen auf Schulterhöhe oder höher und stell oder setz dich in die Mitte. | Set both pulleys to shoulder height or higher and stand or sit in the middle.
Streck die Arme zur Seite, die Handflächen zeigen nach oben. | Stretch your arms out to the sides with your palms up.
Zieh die Griffe zum Kopf und streck die Arme langsam wieder. | Pull the handles toward your head and straighten your arms slowly.

@bizeps
preacher curl.*ball
-
Curls mit den Oberarmen auf dem Ball. So kannst du keinen Schwung holen. | Curls with your upper arms on the ball. That way you can’t use momentum.
Geh unten nicht mit Gewalt in die Streckung. | Don’t force the stretch at the bottom.
Knie dich vor den Ball und leg die Oberarme darauf. | Kneel in front of the ball and rest your upper arms on it.
Beug die Arme, bis die Hanteln vor den Schultern sind. | Bend your arms until the dumbbells are in front of your shoulders.
Senk sie langsam, bis die Arme fast gestreckt sind. | Lower them slowly until your arms are almost straight.

@unterer-ruecken @gesaess
reverse hyper.*ball
-
Beinheben in Bauchlage auf dem Ball. Trainiert Po und unteren Rücken. | Leg raises face down on the ball. They train your glutes and lower back.
Heb die Beine nur so hoch, wie der Rücken ruhig bleibt. | Only lift your legs as high as you can with your back still.
Leg den Bauch auf den Ball und stütz die Hände auf den Boden. | Rest your stomach on the ball and put your hands on the floor.
Heb beide Beine gestreckt an, bis der Körper eine Linie bildet. | Lift both straight legs until your body forms a line.
Halte kurz und senk sie langsam wieder ab. | Hold briefly and lower them slowly.

mountain-climbers @*
mountain climber|bear crawl|crawl
-
Du stützt dich auf die Hände und bewegst die Beine im Wechsel. Das fordert den Bauch und bringt den Puls hoch. | You support yourself on your hands and move your legs in turn. It works your abs and gets your heart rate up.
Lieber langsam und sauber als schnell mit wippender Hüfte. | Slow and clean beats fast with bouncing hips.
Geh in den Liegestütz, die Hände sind unter den Schultern. | Get into a push-up position with your hands under your shoulders.
Zieh abwechselnd ein Knie nach vorn. | Drive one knee forward at a time.
Bauch fest, die Hüfte bleibt tief. | Keep your abs tight and your hips low.

@ganzkoerper
\\b(run|walk|walking|bike|elliptical|trainer|sprint|sprints)\\b|stepmill|treadmill|jump rope|ergometer
-
Ausdauertraining für Herz und Kreislauf. | Cardio for your heart and circulation.
In lockerem Tempo solltest du dich noch unterhalten können. | At an easy pace you should still be able to talk.
Fang locker an und steigere das Tempo langsam. | Start easy and build up your pace slowly.
Bleib aufrecht und atme gleichmäßig. | Stay upright and breathe evenly.
Werde am Ende wieder langsamer. | Slow down again at the end.

@ganzkoerper @waden @quadrizeps
jump|jack|hop|skater|star|quick feet
-
Sprünge machen die Beine schneller und bringen den Puls hoch. | Jumps make your legs faster and get your heart rate up.
Hör auf, sobald die Landungen laut und hart werden. | Stop as soon as your landings get loud and hard.
Geh leicht in die Knie und spann den Bauch an. | Bend your knees slightly and tighten your abs.
Spring kräftig ab. | Push off powerfully.
Lande weich mit gebeugten Knien. | Land softly with bent knees.

aussenrotation-kabel aussenrotation-kh @schultern
(external|internal).*rotation|cuban
-
Kräftigt die kleinen Muskeln, die das Schultergelenk führen. | Strengthens the small muscles that guide the shoulder joint.
Mach sie am Ende des Trainings, damit die Schultern beim Drücken nicht schon müde sind. | Do it at the end of your workout so your shoulders aren’t tired when you press.
Beug den Ellbogen im rechten Winkel und halte ihn ruhig. | Bend your elbow to a right angle and keep it still.
Dreh nur den Unterarm langsam nach außen oder innen. | Slowly rotate only your forearm outward or inward.
Geh ohne Ruck zurück und nimm wenig Gewicht. | Return without jerking and keep the weight light.

handgelenk-kreisen
wrist circle
-
Bewegt die Handgelenke in alle Richtungen, ganz ohne Gewicht. | Moves your wrists in every direction without any weight.
Mach die Kreise nur so groß, wie es angenehm ist. | Only make the circles as big as feels comfortable.
Halte die Unterarme ruhig vor dem Körper. | Keep your forearms still in front of your body.
Kreis die Hände langsam in eine Richtung. | Slowly circle your hands in one direction.
Wechsle nach der Hälfte die Richtung. | Change direction halfway through.

unterarm-eindrehen @unterarme
pronation|supination|rotate
-
Dreht den Unterarm unter Last und kräftigt Griff und Handgelenk. | Turns the forearm under load and strengthens your grip and wrist.
Beweg dich langsam. Schwung nimmt dem Unterarm die Arbeit ab. | Move slowly. Momentum takes the work off your forearm.
Stütz den Unterarm ab, nur die Hand ist frei. | Support your forearm so only your hand is free.
Dreh die Hand langsam nach innen und nach außen. | Slowly turn your hand inward and outward.
Der Ellbogen bleibt ruhig. | Keep your elbow still.

@unterarme
finger|squeeze|gripper
-
Trainiert die Fingerbeuger und damit deinen Griff. | Trains the finger flexors and with them your grip.
Ein fester Griff hilft dir auch beim Kreuzheben und bei Klimmzügen. | A strong grip also helps with deadlifts and pull-ups.
Halte das Gewicht oder den Griff locker in den Fingern. | Hold the weight or handle loosely in your fingers.
Schließ die Hand so fest wie möglich und halte kurz. | Close your hand as hard as you can and pause.
Öffne sie langsam wieder. | Open it again slowly.

floor-press-lh floor-press-kh
floor press|on (the )?floor.*press
-
Bankdrücken auf dem Boden. Der Weg ist kürzer, das schont die Schultern. | A bench press on the floor. The shorter range is easier on your shoulders.
Leg die Oberarme kurz ganz ab, bevor du drückst. So fällt der Schwung weg. | Rest your upper arms on the floor for a moment before you press. That kills the momentum.
Leg dich auf den Boden, die Knie angewinkelt. | Lie on the floor with your knees bent.
Halte das Gewicht über der Brust, die Arme sind fast gestreckt. | Hold the weight above your chest, arms almost straight.
Senk es ab, bis die Oberarme den Boden leicht berühren. | Lower it until your upper arms lightly touch the floor.
Drück es ohne Schwung wieder hoch. | Press it back up without momentum.

enges-bankdruecken enges-bankdruecken-mp jm-press
close.?grip.*(bench )?press|jm (bench )?press
bank
Bankdrücken mit engem Griff. Der Trizeps arbeitet stärker als beim breiten Griff. | A bench press with a narrow grip. Your triceps work harder than with a wide grip.
Greif nicht enger als schulterbreit, sonst knicken die Handgelenke ab. | Don’t grip narrower than shoulder width or your wrists will bend.
Leg dich auf die Bank und greif die Stange etwa schulterbreit. | Lie on the bench and grip the bar about shoulder-width apart.
Senk die Stange zur unteren Brust, die Ellbogen bleiben nah am Körper. | Lower the bar to your lower chest, elbows close to your body.
Drück sie hoch, bis die Arme fast gestreckt sind. | Press it up until your arms are almost straight.

schraegbank-lh schraegbank-mp
(barbell|smith).*incline.*(press|bench)|incline (barbell|smith).*press
schraegbank
Durch die schräge Bank arbeitet die obere Brust stärker mit. | The incline shifts more of the work to your upper chest.
Stell die Lehne nicht zu steil, sonst übernehmen die Schultern. | Don’t set the backrest too steep or your shoulders take over.
Stell die Lehne auf etwa 30 Grad. | Set the backrest to about 30 degrees.
Greif die Stange etwas weiter als schulterbreit und zieh die Schulterblätter zusammen. | Grip the bar a little wider than shoulder-width and pull your shoulder blades together.
Senk sie langsam zur oberen Brust. | Lower it slowly to your upper chest.
Drück sie gerade nach oben. | Press it straight up.

negativbank-lh negativbank-mp negativbank-kh
decline.*(bench|chest) press|decline (barbell|dumbbell|smith).*press
negativbank
Auf der nach unten geneigten Bank arbeitet vor allem die untere Brust. | The decline shifts the work to your lower chest.
Lass dir schwere Gewichte anreichen. Im Liegen kommst du schlecht an sie heran. | Have someone hand you heavy weights. They are hard to reach lying down.
Klemm die Füße fest unter die Polster und leg dich zurück. | Hook your feet firmly under the pads and lie back.
Senk das Gewicht langsam zur unteren Brust. | Lower the weight slowly to your lower chest.
Drück es gerade nach oben. | Press it straight up.

schraegbank-kh
dumbbell.*incline.*press|incline dumbbell.*press
schraegbank
Mit Kurzhanteln auf der Schrägbank trainierst du die obere Brust, jede Seite für sich. | Dumbbells on an incline train your upper chest, each side on its own.
Halte die Hanteln über den Ellbogen, dann drückst du gerade nach oben. | Keep the dumbbells above your elbows so you press straight up.
Stell die Lehne auf etwa 30 Grad und nimm die Hanteln auf die Oberschenkel. | Set the backrest to about 30 degrees and rest the dumbbells on your thighs.
Leg dich zurück und bring die Hanteln neben die Brust. | Lie back and bring the dumbbells beside your chest.
Drück sie hoch, bis die Arme fast gestreckt sind. | Press them up until your arms are almost straight.
Senk sie langsam, bis du eine Dehnung in der Brust spürst. | Lower them slowly until you feel a stretch in your chest.

bankdruecken-kh bankdruecken-kh-einarmig squeeze-press
dumbbell.*bench press|dumbbell.*(chest|squeeze) press
bank
Bankdrücken mit Kurzhanteln. Jede Seite trägt ihr eigenes Gewicht, und du kommst tiefer als mit der Stange. | A bench press with dumbbells. Each side carries its own weight and you can go deeper than with a bar.
Leg die Hanteln auf die Oberschenkel und nimm sie beim Hinlegen mit nach hinten. | Rest the dumbbells on your thighs and bring them back with you as you lie down.
Leg dich auf die Bank, die Füße stehen fest auf dem Boden. | Lie on the bench with your feet firmly on the floor.
Halte die Hanteln neben der Brust, die Ellbogen zeigen schräg nach unten. | Hold the dumbbells beside your chest, elbows angled down.
Drück sie hoch, bis die Arme fast gestreckt sind. | Press them up until your arms are almost straight.
Senk sie langsam wieder ab. | Lower them slowly.

bankdruecken bankdruecken-breit bankdruecken-pause bankdruecken-mp
bench press
bank
Die bekannteste Übung für die Brust. Schultern und Trizeps drücken mit. | The best-known chest exercise. Your shoulders and triceps help you press.
Mach schwere Sätze mit einem Partner oder in einem Gestell mit Ablage. | Do heavy sets with a spotter or inside a rack with safeties.
Leg dich so hin, dass die Augen unter der Stange sind. Die Füße stehen fest. | Lie down with your eyes under the bar and your feet planted.
Greif etwas weiter als schulterbreit und zieh die Schulterblätter zusammen. | Grip a little wider than shoulder-width and pull your shoulder blades together.
Senk die Stange langsam zur unteren Brust. | Lower the bar slowly to your lower chest.
Drück sie wieder hoch, der Po bleibt auf der Bank. | Press it back up, keeping your hips on the bench.

fliegende-kh fliegende-schraeg-kh
^(?!.*(rear|reverse)).*dumbbell.*\\bfl(y|yes|ies)\\b
bank
Öffnet die Arme weit und dehnt die Brust unter Last. Der Trizeps hilft kaum mit. | Opens your arms wide and stretches your chest under load. Your triceps barely help.
Stell dir vor, du umarmst einen Baum. Dann bleibt der Winkel im Ellbogen gleich. | Imagine hugging a tree. That keeps the angle in your elbows the same.
Leg dich auf die Bank und halte die Hanteln über der Brust, die Handflächen zeigen zueinander. | Lie on the bench and hold the dumbbells above your chest, palms facing each other.
Öffne die Arme weit zur Seite, die Ellbogen bleiben leicht gebeugt. | Open your arms wide to the sides, elbows slightly bent.
Führ sie im Bogen wieder zusammen. | Bring them back together in an arc.

pullover-kh @ruecken
(dumbbell|barbell|ez.?bar).*pullover
bank
Zieht das Gewicht von hinten über den Kopf nach vorn. Brust und Rücken arbeiten zusammen. | Pulls the weight from behind your head to the front. Your chest and back work together.
Halte die Rippen unten. Gehst du ins Hohlkreuz, bist du zu tief. | Keep your ribs down. If your back arches, you have gone too deep.
Leg dich auf die Bank und halte die Hantel mit beiden Händen über der Brust. | Lie on the bench and hold the dumbbell above your chest with both hands.
Senk sie mit leicht gebeugten Armen hinter den Kopf, bis du die Dehnung spürst. | Lower it behind your head with slightly bent arms until you feel the stretch.
Zieh sie im Bogen zurück über die Brust. | Pull it back over your chest in an arc.

kabel-brustdruecken
^(?!.*(shoulder|overhead|military|tricep)).*(cable|band).*press
-
Brustdrücken am Kabelzug. Der Bauch muss dich dabei stabil halten. | A chest press on the cable machine. Your abs have to keep you stable.
Stell einen Fuß weiter nach vorn, dann stehst du fester. | Put one foot further forward to stand more firmly.
Stell die Rollen auf Brusthöhe und mach einen Schritt nach vorn. | Set the pulleys to chest height and take a step forward.
Halte die Griffe neben der Brust, die Ellbogen sind auf halber Höhe. | Hold the handles beside your chest, elbows at mid height.
Drück sie nach vorn, bis die Arme fast gestreckt sind. | Press them forward until your arms are almost straight.
Lass sie langsam zurück, bis du die Dehnung spürst. | Return slowly until you feel the stretch.

brustpresse brustpresse-schraeg brustpresse-negativ brustpresse-scheiben
(chest|bench) press|(lever|machine).*(chest|incline|decline).*press
-
Drücken an der Maschine. Die Bahn ist vorgegeben, du kannst dich ganz auf die Brust konzentrieren. | Pressing on a machine. The path is fixed, so you can focus on your chest.
Lass die Schultern am Polster, auch wenn die Arme fast gestreckt sind. | Keep your shoulders against the pad, even when your arms are almost straight.
Stell den Sitz so ein, dass die Griffe auf Brusthöhe sind. | Adjust the seat so the handles are at chest height.
Lehn den Rücken an und zieh die Schulterblätter zusammen. | Lean back and pull your shoulder blades together.
Drück die Griffe nach vorn, bis die Arme fast gestreckt sind. | Press the handles forward until your arms are almost straight.
Lass sie langsam zurück, ohne das Gewicht abzusetzen. | Return slowly without letting the weight touch down.

reverse-butterfly @ruecken
(reverse|rear).*(machine|lever|pec deck|seated).*fly|(machine|lever|seated).*(reverse|rear).*fl(y|yes|ies)
-
Trainiert die hinteren Schultern, die beim Drücken zu kurz kommen. | Trains the rear shoulders, which get little work when you press.
Führ mit den Ellbogen, nicht mit den Händen. | Lead with your elbows, not your hands.
Setz dich mit der Brust ans Polster, die Griffe sind auf Schulterhöhe. | Sit with your chest against the pad, handles at shoulder height.
Zieh die Arme fast gestreckt nach hinten. | Pull your arms back, almost straight.
Halte kurz und lass sie langsam zurück. | Pause briefly and return slowly.

butterfly
(machine|lever|seated).*\\bfl(y|yes|ies)\\b|pec deck
-
Führt die Arme vor der Brust zusammen. Weil der Trizeps nicht hilft, arbeitet fast nur die Brust. | Brings your arms together in front of your chest. The triceps don’t help, so your chest does almost all the work.
Geh nur so weit zurück, wie es sich in der Schulter gut anfühlt. | Only go back as far as feels good in your shoulders.
Stell den Sitz so ein, dass die Griffe auf Brusthöhe sind. | Adjust the seat so the handles are at chest height.
Lehn den Rücken fest an, die Ellbogen bleiben leicht gebeugt. | Press your back against the pad, elbows slightly bent.
Führ die Griffe vor der Brust zusammen und halte kurz. | Bring the handles together in front of your chest and pause.
Lass sie langsam zurück, bis du die Dehnung spürst. | Return slowly until you feel the stretch.

reverse-flys-kabel @ruecken
cable.*(rear|reverse).*fl(y|yes|ies)|cable rear delt
-
Trainiert die hinteren Schultern am Kabel. Der Zug bleibt auf dem ganzen Weg gleich. | Trains the rear shoulders on the cable. The pull stays the same all the way.
Nimm weniger Gewicht, als du denkst. Sonst zieht der obere Rücken mit. | Use less weight than you think or your upper back takes over.
Stell beide Rollen etwas über Schulterhöhe und greif die Seile über Kreuz. | Set both pulleys slightly above shoulder height and grab the cables crosswise.
Zieh die Arme fast gestreckt zur Seite und nach hinten. | Pull your arms out and back, almost straight.
Lass sie langsam wieder nach vorn. | Return slowly to the front.

cable-fly-low
cable.*low.*fl(y|yes|ies)|low.*cable.*(fly|crossover)
-
Flys von unten nach oben treffen vor allem die obere Brust. | Flys from low to high mainly hit the upper chest.
Spann oben die Brust kurz an, bevor du die Arme zurücklässt. | Squeeze your chest briefly at the top before you let your arms back.
Stell beide Rollen nach unten und mach einen Schritt nach vorn. | Set both pulleys to the bottom and take a step forward.
Führ die Griffe im Bogen nach oben, bis sie sich vor der Brust treffen. | Bring the handles up in an arc until they meet in front of your chest.
Lass sie langsam zurück, die Ellbogen bleiben leicht gebeugt. | Return slowly, elbows slightly bent.

cable-crossover cable-fly-high cable-fly-einarmig
cable.*(fl(y|yes|ies)|crossover)
-
Flys am Kabel. Anders als mit Hanteln bleibt die Brust auch am Ende unter Zug. | Flys on the cable. Unlike with dumbbells, your chest stays under tension at the end.
Halte den Oberkörper ruhig. Wippst du mit, ist das Gewicht zu schwer. | Keep your torso still. If you rock, the weight is too heavy.
Stell die Rollen über Schulterhöhe und mach einen Schritt nach vorn. | Set the pulleys above shoulder height and take a step forward.
Beug die Ellbogen leicht und führ die Griffe vor dem Körper zusammen. | Bend your elbows slightly and bring the handles together in front of you.
Lass sie langsam zurück, bis du die Dehnung in der Brust spürst. | Return slowly until you feel the stretch in your chest.

bankdips
bench dip|dip.*bench|dips? floor
bank
Dips mit den Händen auf der Bank. Sie treffen vor allem den Trizeps. | Dips with your hands on a bench. They mainly hit your triceps.
Mit angewinkelten Beinen wird es leichter, mit gestreckten schwerer. | Bent legs make it easier, straight legs make it harder.
Stütz dich hinter dir auf die Bank, die Beine sind nach vorn gestreckt. | Support yourself on the bench behind you, legs extended forward.
Beug die Ellbogen, bis die Oberarme fast waagerecht sind. | Bend your elbows until your upper arms are almost level.
Drück dich wieder hoch, der Rücken bleibt nah an der Bank. | Push back up, keeping your back close to the bench.

dips-assistiert
assisted.*dip
-
Dips mit Gegengewicht. So lernst du die Bewegung, bis du dein Körpergewicht schaffst. | Dips with a counterweight. You learn the movement until you can handle your bodyweight.
Nimm alle paar Wochen etwas Gegengewicht weg. | Take off some counterweight every few weeks.
Stell das Gegengewicht ein. Mehr Gewicht macht es leichter. | Set the counterweight. More weight makes it easier.
Knie dich auf das Polster und stütz dich auf die Griffe. | Kneel on the pad and support yourself on the handles.
Senk dich ab, bis die Oberarme fast waagerecht sind. | Lower yourself until your upper arms are almost level.
Drück dich wieder hoch. | Push back up.

dipmaschine
(machine|lever).*dip
-
Dips im Sitzen. Das Gewicht stellst du selbst ein. | Seated dips with a weight you set yourself.
Lehn dich leicht vor für mehr Brust, bleib aufrecht für mehr Trizeps. | Lean forward slightly for more chest, stay upright for more triceps.
Setz dich hin und greif die Griffe neben dem Körper. | Sit down and grab the handles beside your body.
Drück sie nach unten, bis die Arme fast gestreckt sind. | Press them down until your arms are almost straight.
Lass sie langsam hoch, die Schultern bleiben tief. | Let them rise slowly, keeping your shoulders down.

dips ring-dips dips-trizeps
\\bdips?\\b
dip
Du drückst dein eigenes Körpergewicht hoch. Das trainiert Brust, Trizeps und Schultern. | You press up your own bodyweight. It trains your chest, triceps and shoulders.
Zwickt es vorn in der Schulter, geh weniger tief. | If the front of your shoulder pinches, don’t go as deep.
Stütz dich mit gestreckten Armen auf die Griffe. | Support yourself on the handles with straight arms.
Senk dich ab, bis die Oberarme fast waagerecht sind. | Lower yourself until your upper arms are almost level.
Für die Brust lehnst du dich vor, für den Trizeps bleibst du aufrecht. | Lean forward for the chest, stay upright for the triceps.
Drück dich wieder hoch. | Push back up.

handstand-push-ups
handstand push
-
Schulterdrücken mit dem ganzen Körpergewicht, kopfüber an der Wand. | A shoulder press with your full bodyweight, upside down against a wall.
Leg ein Kissen unter den Kopf, solange du noch übst. | Put a pillow under your head while you are still learning.
Geh vor einer Wand in den Handstand, die Hände schulterbreit. | Kick up into a handstand against a wall, hands shoulder-width apart.
Senk den Kopf langsam Richtung Boden. | Lower your head slowly toward the floor.
Drück dich hoch, der Körper bleibt gespannt. | Push back up, keeping your body tight.

pike-push-ups
pike push
-
Ein Liegestütz mit hoher Hüfte. Dadurch drücken vor allem die Schultern. | A push-up with high hips. It makes your shoulders do most of the pressing.
Stell die Füße erhöht, wenn es zu leicht wird. | Raise your feet when it gets too easy.
Geh in den Liegestütz und schieb den Po weit nach oben. | Get into a push-up position and push your hips up high.
Beug die Ellbogen und senk den Kopf Richtung Boden. | Bend your elbows and lower your head toward the floor.
Drück dich wieder hoch, der Po bleibt oben. | Push back up, keeping your hips high.

wand-liegestuetze
push.?up \\(wall\\)
-
Die leichteste Form des Liegestützes, gut für den Einstieg. | The easiest form of push-up and a good place to start.
Schaffst du drei Sätze mit 15, stütz dich als Nächstes auf einen Tisch. | Once you can do three sets of 15, move on to a table edge.
Stell dich einen Schritt vor die Wand, die Hände liegen auf Brusthöhe. | Stand one step from the wall with your hands at chest height.
Spann Bauch und Po an, der Körper bleibt eine Linie. | Tighten your abs and glutes so your body stays in one line.
Beug die Arme, bis die Nase fast die Wand berührt, und drück dich weg. | Bend your arms until your nose almost touches the wall, then push away.
Je weiter die Füße weg stehen, desto schwerer wird es. | The further back your feet are, the harder it gets.

liegestuetze-knie
kneeling push.?up
-
Liegestütze auf den Knien. Du drückst weniger Gewicht und übst die saubere Form. | Push-ups on your knees. You press less weight and learn clean form.
Leg eine Matte oder ein Handtuch unter die Knie. | Put a mat or a towel under your knees.
Geh auf die Knie und stütz dich mit den Händen unter den Schultern ab. | Kneel down with your hands under your shoulders.
Schieb die Hüfte nach vorn, Knie, Hüfte und Schultern bilden eine Linie. | Move your hips forward so knees, hips and shoulders form one line.
Senk die Brust bis kurz über den Boden und drück dich wieder hoch. | Lower your chest until just above the floor and push back up.

schwimmer
swimmer
-
Kräftigt den ganzen Rücken, den Po und die hinteren Schultern. | Strengthens your whole back, your glutes and your rear shoulders.
Schau auf den Boden, dann bleibt der Nacken lang. | Look at the floor to keep your neck long.
Leg dich auf den Bauch, die Arme sind nach vorn gestreckt. | Lie on your stomach with your arms stretched out in front.
Heb Brust und Beine leicht vom Boden. | Lift your chest and legs slightly off the floor.
Beweg abwechselnd den rechten Arm mit dem linken Bein und umgekehrt. | Alternate your right arm with your left leg and the other way round.

rueckenheben-boden
lower back curl
-
Rückenstrecken auf dem Boden. Kräftigt den unteren Rücken. | Back extensions on the floor. They strengthen your lower back.
Komm nur so hoch, wie es ohne Schwung geht. | Only come up as far as you can without momentum.
Leg dich auf den Bauch, die Arme liegen neben dem Körper. | Lie on your stomach with your arms beside your body.
Heb die Brust langsam vom Boden, der Blick bleibt nach unten. | Slowly lift your chest off the floor, looking down.
Halte kurz und leg dich langsam wieder ab. | Pause briefly, then lower yourself slowly.

boden-dips
dips? (on )?floor
-
Dips auf dem Boden. Sie treffen vor allem den Trizeps. | Dips on the floor. They mainly hit your triceps.
Lass die Finger zu den Füßen zeigen, das schont die Handgelenke. | Point your fingers toward your feet to spare your wrists.
Setz dich hin, stütz die Hände hinter dir ab und heb den Po an. | Sit down, place your hands behind you and lift your hips.
Beug die Ellbogen nach hinten, bis der Po fast den Boden berührt. | Bend your elbows backwards until your hips almost touch the floor.
Drück dich mit den Armen wieder hoch. | Push yourself back up with your arms.

adduktion-liegend
lying hip adduction
-
Trainiert die Innenseite der Oberschenkel, ganz ohne Gerät. | Trains your inner thighs without any equipment.
Halte das Bein oben kurz fest. Dann wird die kleine Bewegung schwerer. | Hold your leg at the top for a moment. It makes the small movement harder.
Leg dich auf die Seite, das obere Bein steht angewinkelt vor dem unteren. | Lie on your side with your top leg bent in front of the lower one.
Heb das untere Bein gestreckt an. | Lift your lower leg, keeping it straight.
Senk es langsam ab und wechsle nach dem Satz die Seite. | Lower it slowly and switch sides after the set.

band-brustdruecken
band.*(chest|bench) press
band
Brustdrücken mit dem Band. Je weiter du drückst, desto schwerer wird es. | A chest press with a band. The further you press, the harder it gets.
Greif das Band kürzer, wenn es zu leicht ist. | Grip the band shorter if it is too easy.
Leg das Band um den oberen Rücken und nimm die Enden in die Hände. | Put the band around your upper back and hold the ends.
Die Hände starten neben der Brust. | Start with your hands beside your chest.
Drück nach vorn, bis die Arme fast gestreckt sind, und geh langsam zurück. | Press forward until your arms are almost straight, then return slowly.

band-rudern
band.*\\brow\\b
band
Rudern mit dem Band für den oberen Rücken. | A row with a band for your upper back.
Schau vorher nach Rissen im Band. Unter Zug kann es reißen. | Check the band for tears first. It can snap under tension.
Setz dich hin, leg das Band um die Füße und halte die Enden. | Sit down, loop the band around your feet and hold the ends.
Halte den Rücken gerade und die Schultern tief. | Keep your back straight and your shoulders down.
Zieh die Ellbogen nah am Körper nach hinten und geh langsam zurück. | Pull your elbows back close to your body, then return slowly.

band-latzug
band.*pulldown
band
Latzug für zu Hause. Gut, solange du noch keinen Klimmzug schaffst. | A lat pulldown for home. Great while you can’t do a pull-up yet.
Zieh einmal kräftig am Band, bevor du anfängst. So merkst du, ob es fest sitzt. | Give the band one strong pull before you start to check that it holds.
Mach das Band oben fest, etwa an einer Klimmzugstange oder mit einem Türanker. | Fix the band up high, for example on a pull-up bar or with a door anchor.
Setz oder knie dich darunter, die Arme sind gestreckt. | Sit or kneel below it with your arms straight.
Zieh die Ellbogen nach unten zu den Rippen und geh langsam zurück. | Pull your elbows down to your ribs, then return slowly.

band-schulterdruecken
band.*(shoulder|overhead) press
band
Schulterdrücken mit dem Band. Oben ist der Widerstand am größten. | A shoulder press with a band. The resistance is highest at the top.
Stell dich breiter auf das Band, wenn es schwerer werden soll. | Stand wider on the band to make it harder.
Stell dich auf das Band und halte die Enden auf Schulterhöhe. | Stand on the band and hold the ends at shoulder height.
Spann den Bauch an und drück nach oben, bis die Arme fast gestreckt sind. | Tighten your abs and press up until your arms are almost straight.
Senk die Hände langsam wieder zu den Schultern. | Slowly lower your hands back to your shoulders.

band-seitheben
band.*lateral raise
band
Seitheben mit dem Band. Oben wird es am schwersten. | Lateral raises with a band. They are hardest at the top.
Ist es zu schwer, stell dich nur mit einem Fuß auf das Band. | If it is too hard, stand on the band with one foot only.
Stell dich auf das Band und halte es neben dem Körper. | Stand on the band and hold it beside your body.
Heb den Arm mit leicht gebeugtem Ellbogen bis auf Schulterhöhe. | Raise your arm to shoulder height with a slightly bent elbow.
Senk ihn langsam wieder ab. | Slowly lower it again.

band-reverse-flys @ruecken
band.*reverse fly
band
Trainiert die hinteren Schultern und den oberen Rücken. Ein guter Ausgleich zum Drücken. | Trains your rear shoulders and upper back. It balances out all the pressing.
Geh einen Schritt zurück, wenn das Band zu locker ist. | Take a step back if the band is too loose.
Mach das Band vor dir auf Brusthöhe fest und halte es mit gestreckten Armen. | Fix the band in front of you at chest height and hold it with straight arms.
Zieh die Arme zur Seite nach hinten, die Schultern bleiben tief. | Pull your arms out to the sides and back, shoulders down.
Geh langsam wieder nach vorn. | Return slowly to the front.

band-curls
band.*bicep.*curl
band
Curls mit dem Band für den Bizeps. | Curls with a band for your biceps.
Lass das Band beim Senken nicht zurückschnellen. | Don’t let the band snap back on the way down.
Stell dich auf das Band und halte die Enden mit gestreckten Armen. | Stand on the band and hold the ends with straight arms.
Die Ellbogen bleiben am Körper, die Hände gehen zu den Schultern. | Keep your elbows at your sides and bring your hands to your shoulders.
Senk sie langsam wieder ab. | Slowly lower them again.

band-trizeps
band.*triceps extension
band
Streckt den Arm gegen den Zug des Bandes und trainiert den Trizeps. | Straightens your arm against the band and trains your triceps.
Halte mit der freien Hand den Ellbogen fest, dann bleibt er ruhig. | Hold your elbow with your free hand to keep it still.
Mach das Band seitlich auf Kopfhöhe fest und halte es mit gebeugtem Arm. | Fix the band to your side at head height and hold it with a bent arm.
Streck den Arm, nur der Unterarm bewegt sich. | Straighten your arm, moving only your forearm.
Geh langsam zurück und wechsle nach dem Satz die Seite. | Return slowly and switch sides after the set.

band-kniebeugen
band squat$
band
Kniebeugen mit dem Band. Unten sind sie leichter, oben schwerer. | Squats with a band. They are easier at the bottom and harder at the top.
Drück die Knie leicht nach außen, sie folgen den Fußspitzen. | Push your knees out slightly so they follow your toes.
Stell dich schulterbreit auf das Band und halte die Enden an den Schultern. | Stand on the band shoulder-width apart and hold the ends at your shoulders.
Geh in die Knie, als würdest du dich hinsetzen. | Bend your knees as if you were sitting down.
Drück dich über den ganzen Fuß wieder hoch. | Push back up through your whole foot.

band-rdl
band.*deadlift
band
Kreuzheben mit dem Band. Trainiert die Beinrückseite und den Po. | A deadlift with a band. It trains your hamstrings and glutes.
Halte das Band nah an den Beinen. | Keep the band close to your legs.
Stell dich auf das Band und halte es vor den Beinen, die Knie sind leicht gebeugt. | Stand on the band and hold it in front of your legs, knees slightly bent.
Schieb die Hüfte nach hinten, der Rücken bleibt gerade. | Push your hips back and keep your back straight.
Richte dich auf, bis du gerade stehst, und spann den Po an. | Straighten up until you stand tall and squeeze your glutes.

wadenheben-kg wadenheben-kg-einbeinig
(bodyweight|floor).*calf raise
-
Trainiert die Waden, überall und ohne Gerät. | Trains your calves anywhere, without equipment.
Schaffst du mehr als 20, mach es auf einem Bein. | Once you can do more than 20, switch to one leg.
Stell dich aufrecht hin und halte dich an der Wand fest, wenn du willst. | Stand tall and hold on to a wall if you like.
Drück dich über die Fußballen so hoch wie möglich und halte kurz. | Push up onto the balls of your feet as high as you can and pause.
Senk die Fersen langsam ab. | Slowly lower your heels.
Auf einer Stufe wird der Weg länger und die Übung schwerer. | Standing on a step makes the movement longer and harder.

dead-bug
dead bug
-
Der Bauch hält den Rücken ruhig, während sich Arme und Beine bewegen. | Your abs keep your back still while your arms and legs move.
Hebt der Rücken ab, streck das Bein weniger weit aus. | If your back lifts off, don’t reach your leg out as far.
Leg dich auf den Rücken, die Arme zeigen nach oben, die Knie sind über der Hüfte. | Lie on your back with your arms up and your knees above your hips.
Drück den unteren Rücken fest in den Boden. | Press your lower back firmly into the floor.
Streck einen Arm und das Bein gegenüber aus, ohne den Boden zu berühren. | Reach out one arm and the opposite leg without touching the floor.
Komm zurück und wechsle die Seite. | Come back and switch sides.

diamond-liegestuetze
(diamond|close.?grip|narrow).*push.?up
-
Liegestütze mit engen Händen. Der Trizeps arbeitet deutlich mehr. | Push-ups with your hands close together. Your triceps work much harder.
Drückt es in den Handgelenken, stell die Hände etwas weiter auseinander. | If your wrists hurt, move your hands a little further apart.
Geh in den Liegestütz, die Hände liegen eng unter der Brust. | Get into a push-up position with your hands close together under your chest.
Senk die Brust zu den Händen, die Ellbogen bleiben nah am Körper. | Lower your chest to your hands, elbows close to your body.
Drück dich wieder hoch. | Push back up.

liegestuetze liegestuetze-fuesse-erhoeht liegestuetze-haende-erhoeht archer-liegestuetze ring-liegestuetze
push.?ups?\\b
-
Der Klassiker ohne Gerät. Trainiert Brust, Trizeps und Schultern, der Bauch hält dich gerade. | The classic without equipment. It trains your chest, triceps and shoulders while your abs keep you straight.
Zu schwer? Stell die Hände erhöht. Zu leicht? Stell die Füße erhöht. | Too hard? Raise your hands. Too easy? Raise your feet.
Geh in den Liegestütz, die Hände etwas weiter als schulterbreit. | Get into a push-up position, hands a little wider than your shoulders.
Spann Bauch und Po an, der Körper bildet eine Linie. | Tighten your abs and glutes so your body forms one line.
Senk die Brust bis kurz über den Boden. | Lower your chest until just above the floor.
Drück dich wieder hoch. | Push back up.

klimmzuege-assistiert
assisted.*(pull|chin).?up
-
Klimmzüge mit Gegengewicht. So arbeitest du dich zum ersten freien Klimmzug vor. | Pull-ups with a counterweight. They get you to your first free pull-up.
Nimm alle paar Wochen etwas Gegengewicht weg. | Take off some counterweight every few weeks.
Stell das Gegengewicht ein. Mehr Gewicht macht es leichter. | Set the counterweight. More weight makes it easier.
Knie dich auf das Polster und greif weiter als schulterbreit. | Kneel on the pad and grip wider than your shoulders.
Zieh dich hoch, bis das Kinn über den Griffen ist. | Pull yourself up until your chin is above the handles.
Lass dich langsam ab, bis die Arme gestreckt sind. | Lower yourself slowly until your arms are straight.

muscle-ups
muscle.?up
stange
Klimmzug und Dip in einer Bewegung. Eine Übung für Fortgeschrittene. | A pull-up and a dip in one movement. An advanced exercise.
Du solltest vorher zehn saubere Klimmzüge und zehn Dips schaffen. | You should be able to do ten clean pull-ups and ten dips first.
Häng dich an die Stange und zieh dich kräftig hoch. | Hang from the bar and pull yourself up explosively.
Dreh die Handgelenke über die Stange, sobald die Brust oben ist. | Roll your wrists over the bar as soon as your chest is up.
Drück dich nach oben, bis die Arme gestreckt sind. | Press up until your arms are straight.
Lass dich langsam wieder ab. | Lower yourself slowly.

klimmzuege chin-ups klimmzuege-neutral klimmzuege-breit
(pull|chin).?ups?\\b
stange
Du ziehst dein eigenes Körpergewicht hoch. Das trainiert den ganzen Rücken und den Bizeps. | You pull up your own bodyweight. It trains your whole back and your biceps.
Schaffst du noch keinen, spring hoch und lass dich langsam ab. | If you can’t do one yet, jump up and lower yourself slowly.
Häng dich mit gestreckten Armen an die Stange. | Hang from the bar with straight arms.
Zieh zuerst die Schultern nach unten, dann die Ellbogen zum Körper. | Pull your shoulders down first, then your elbows toward your body.
Zieh dich hoch, bis das Kinn über der Stange ist. | Pull up until your chin is above the bar.
Lass dich langsam und ganz wieder ab. | Lower yourself slowly all the way down.

pullover-kabel pullover-maschine
straight.?arm pull.?down|(lever|machine).*pullover|cable.*pullover|push.?down
-
Trainiert den Latissimus, ohne dass der Bizeps hilft. | Trains your lats without help from your biceps.
Zieh mit den Ellbogen, nicht mit den Händen. | Pull with your elbows, not your hands.
Greif die Stange oben und beug die Ellbogen nur leicht. | Grab the bar at the top with your elbows only slightly bent.
Zieh sie im Bogen bis zu den Oberschenkeln, die Arme bleiben lang. | Pull it in an arc down to your thighs, keeping your arms long.
Lass sie langsam zurück, bis du die Dehnung im Rücken spürst. | Return slowly until you feel the stretch in your back.

latzug latzug-untergriff latzug-eng latzug-einarmig latzug-maschine
pull.?down(?!.*tricep)
-
Der Klimmzug im Sitzen. Trainiert den Latissimus, der Bizeps hilft mit. | A pull-up sitting down. It trains your lats while your biceps help.
Zieh mit den Ellbogen, nicht mit den Händen. Dann spürst du den Rücken besser. | Pull with your elbows, not your hands. You will feel your back more.
Stell das Polster so ein, dass es die Oberschenkel festhält. | Adjust the pad so it holds your thighs down.
Greif die Stange und lehn dich leicht zurück. | Grab the bar and lean back slightly.
Zieh sie zur oberen Brust, die Ellbogen gehen nach unten. | Pull it to your upper chest, driving your elbows down.
Lass sie langsam hoch, bis die Arme gestreckt sind. | Let it rise slowly until your arms are straight.

inverted-row
inverted row|bodyweight.*row
rack
Rudern mit dem eigenen Körpergewicht. Ein guter Weg zum ersten Klimmzug. | A row with your own bodyweight. A good way to your first pull-up.
Je flacher du hängst, desto schwerer wird es. | The flatter you hang, the harder it gets.
Häng dich mit gestrecktem Körper unter eine hüfthohe Stange. | Hang under a hip-high bar with your body straight.
Zieh die Brust zur Stange, der Po bleibt oben. | Pull your chest to the bar, keeping your hips up.
Lass dich langsam wieder ab. | Lower yourself slowly.

aufrechtes-rudern aufrechtes-rudern-kh aufrechtes-rudern-kabel
upright row
-
Zieht das Gewicht am Körper hoch und trainiert seitliche Schultern und Nacken. | Pulls the weight up along your body and trains your side shoulders and traps.
Greif etwa schulterbreit. Ein sehr enger Griff belastet die Schultern mehr. | Grip about shoulder width. A very narrow grip is harder on your shoulders.
Steh aufrecht und halte das Gewicht vor den Oberschenkeln. | Stand tall and hold the weight in front of your thighs.
Zieh es nah am Körper hoch, die Ellbogen führen. | Pull it up close to your body, leading with your elbows.
Stopp, wenn die Oberarme waagerecht sind, und senk es langsam. | Stop when your upper arms are level, then lower slowly.

chest-supported-row-kh seal-row
(incline|chest.supported|prone|seal|lying).*row|row.*(incline|bench)
schraegbank
Rudern mit abgestützter Brust. Das schont den unteren Rücken. | A row with your chest supported. It spares your lower back.
Heb die Brust nicht vom Polster, sonst holst du Schwung. | Don’t lift your chest off the pad or you will use momentum.
Leg dich mit der Brust auf die Bank, die Arme hängen nach unten. | Lie chest-down on the bench with your arms hanging.
Zieh das Gewicht zur Hüfte und die Schulterblätter zusammen. | Pull the weight toward your hips and squeeze your shoulder blades together.
Senk es langsam ab. | Lower it slowly.

renegade-rows
renegade row
-
Rudern im Liegestütz. Der Rücken zieht, der Bauch hält dich ruhig. | A row in a push-up position. Your back pulls while your abs keep you still.
Nimm Hanteln mit Kanten, die nicht wegrollen. | Use dumbbells with flat edges that can’t roll away.
Geh in den Liegestütz, die Hände auf den Hanteln, die Füße breit. | Get into a push-up position with your hands on the dumbbells, feet wide.
Zieh eine Hantel zur Hüfte, ohne die Hüfte zu drehen. | Pull one dumbbell to your hip without rotating.
Setz sie ab und wechsle die Seite. | Put it down and switch sides.

kh-rudern kroc-rows
(one|single).?arm.*(dumbbell|kettlebell).*row|(dumbbell|kettlebell).*(one|single).?arm.*row
bank
Einarmiges Rudern. Du trainierst jede Seite für sich und kommst weit nach hinten. | A single-arm row. You train each side on its own and get a long range.
Fang mit der schwächeren Seite an und mach mit der anderen genauso viele. | Start with your weaker side and match the reps with the other.
Stütz Knie und Hand auf die Bank, der Rücken ist gerade. | Rest one knee and hand on the bench with your back flat.
Zieh die Hantel zur Hüfte, der Ellbogen bleibt nah am Körper. | Pull the dumbbell to your hip, elbow close to your body.
Senk sie langsam, bis der Arm gestreckt ist. | Lower it slowly until your arm is straight.

meadows-row t-bar-rudern
t.?bar.*row|landmine.*row|meadows
-
Rudern mit einer Stange, die an einem Ende fest ist. Trainiert den mittleren Rücken. | A row with a bar that is fixed at one end. It trains your mid back.
Kleine Scheiben geben dir einen längeren Weg. | Small plates give you a longer range.
Stell dich über die Stange und beug dich mit geradem Rücken vor. | Stand over the bar and hinge forward with a flat back.
Zieh den Griff zum Bauch. | Pull the handle to your stomach.
Senk ihn langsam, bis die Arme gestreckt sind. | Lower it slowly until your arms are straight.

lh-rudern lh-rudern-untergriff pendlay-row kh-rudern-beidarmig rudern-mp kb-rudern gorilla-rows @schultern
(barbell|dumbbell|smith|kettlebell|band|ez-bar).*row|(bent.?over|standing).*row
-
Vorgebeugtes Rudern für den ganzen oberen Rücken. Der untere Rücken hält dich stabil. | A bent-over row for your whole upper back. Your lower back keeps you stable.
Wird der Rücken rund, nimm weniger Gewicht. | If your back rounds, use less weight.
Beug dich mit geradem Rücken vor, die Knie sind leicht gebeugt. | Hinge forward with a flat back and slightly bent knees.
Zieh das Gewicht zum Bauch, die Ellbogen gehen nach hinten. | Pull the weight to your stomach, driving your elbows back.
Zieh die Schulterblätter kurz zusammen. | Squeeze your shoulder blades briefly.
Senk es langsam, ohne Schwung zu holen. | Lower it slowly without using momentum.

rudermaschine rudermaschine-einarmig high-row low-row kabelrudern kabelrudern-breit kabelrudern-einarmig
\\brow(s|ing)?\\b
-
Rudern im Sitzen. Trainiert den mittleren Rücken und den Latissimus. | A seated row. It trains your mid back and lats.
Zieh zuerst die Schultern zurück, dann die Arme. | Pull your shoulders back first, then your arms.
Setz dich aufrecht hin, die Brust am Polster oder die Füße an den Stützen. | Sit upright with your chest on the pad or your feet on the supports.
Zieh die Griffe zum Bauch, die Ellbogen gehen nach hinten. | Pull the handles to your stomach, driving your elbows back.
Zieh die Schulterblätter kurz zusammen. | Squeeze your shoulder blades briefly.
Lass sie langsam zurück, bis die Arme gestreckt sind. | Return slowly until your arms are straight.

rumaenisches-kreuzheben stiff-leg-kreuzheben rdl-kh rdl-einbeinig rdl-mp
romanian|stiff.?leg|straight.?leg.*deadlift|single.?leg.*deadlift
-
Kreuzheben mit fast gestreckten Beinen. Trainiert Beinrückseite und Po. | A deadlift with almost straight legs. It trains your hamstrings and glutes.
Die Bewegung kommt aus der Hüfte. Die Knie bleiben fast ruhig. | The movement comes from your hips. Your knees barely move.
Steh aufrecht, das Gewicht vor den Oberschenkeln, die Knie leicht gebeugt. | Stand tall with the weight in front of your thighs, knees slightly bent.
Schieb die Hüfte nach hinten, das Gewicht bleibt nah an den Beinen. | Push your hips back, keeping the weight close to your legs.
Geh so tief, wie der Rücken gerade bleibt und die Beinrückseite dehnt. | Go as low as you can with a flat back while the hamstrings stretch.
Schieb die Hüfte nach vorn, bis du wieder aufrecht stehst. | Drive your hips forward until you stand tall again.

kreuzheben kreuzheben-defizit sumo-kreuzheben trapbar-kreuzheben rack-pulls @gesaess
deadlift|rack pull
-
Du hebst das Gewicht vom Boden auf. Beine, Po und der ganze Rücken arbeiten zusammen. | You lift the weight off the floor. Your legs, glutes and whole back work together.
Bring die Stange erst auf Spannung, bevor du sie abhebst. | Take the slack out of the bar before you lift it.
Stell dich so hin, dass die Stange über der Mitte der Füße liegt. | Stand with the bar over the middle of your feet.
Greif sie, heb die Brust und mach den Rücken gerade. | Grip it, lift your chest and flatten your back.
Drück dich mit den Beinen hoch, die Stange bleibt am Körper. | Push up with your legs, keeping the bar against your body.
Senk sie kontrolliert, zuerst mit der Hüfte nach hinten. | Lower it under control, hips moving back first.

reverse-hyper
reverse hyper
-
Hebt die Beine statt des Oberkörpers. Trainiert Po und unteren Rücken. | Lifts your legs instead of your torso. It trains your glutes and lower back.
Spann den Po an, bevor du die Beine hebst. | Squeeze your glutes before you lift your legs.
Leg dich mit dem Bauch auf das Polster, die Beine hängen herunter. | Lie face down on the pad with your legs hanging.
Heb die Beine an, bis der Körper eine Linie bildet. | Raise your legs until your body forms one line.
Senk sie langsam, ohne zu schwingen. | Lower them slowly without swinging.

rueckenstrecker-maschine
(machine|lever).*back extension
-
Rückenstrecken an der Maschine, mit einstellbarem Gewicht. | Back extensions on a machine with adjustable weight.
Fang leicht an und steigere langsam. Der untere Rücken braucht Zeit. | Start light and build up slowly. Your lower back needs time.
Setz dich ganz nach hinten, das Polster liegt am oberen Rücken. | Sit all the way back with the pad on your upper back.
Drück den Oberkörper nach hinten, bis er eine Linie mit den Beinen bildet. | Push your torso back until it is in line with your legs.
Geh langsam wieder nach vorn. | Return slowly to the front.

hyperextensions
^(?!.*ball).*(hyper.?extension|back extension)
rueckenbank
Kräftigt den unteren Rücken, den Po und die Beinrückseite. | Strengthens your lower back, glutes and hamstrings.
Halte eine Scheibe vor die Brust, wenn es zu leicht wird. | Hold a plate in front of your chest when it gets too easy.
Stell das Polster knapp unter die Hüfte und klemm die Füße fest. | Set the pad just below your hips and lock your feet in.
Beug dich mit geradem Rücken nach unten. | Bend down with a flat back.
Komm hoch, bis der Körper eine Linie bildet, nicht weiter. | Come up until your body forms one line, no further.

good-mornings
good.?morning
-
Vorbeugen mit der Stange auf dem Rücken. Trainiert Beinrückseite und unteren Rücken. | Bending forward with the bar on your back. It trains your hamstrings and lower back.
Fang mit der leeren Stange an. | Start with the empty bar.
Leg die Stange auf den oberen Rücken, die Knie sind leicht gebeugt. | Rest the bar on your upper back, knees slightly bent.
Schieb die Hüfte nach hinten und beug dich mit geradem Rücken vor. | Push your hips back and hinge forward with a flat back.
Richte dich wieder auf, die Hüfte schiebt nach vorn. | Come back up by driving your hips forward.

superman
superman
-
Kräftigt die ganze Rückseite des Körpers, ohne Gerät. | Strengthens the whole back of your body without equipment.
Schau auf den Boden, dann bleibt der Nacken lang. | Look at the floor to keep your neck long.
Leg dich auf den Bauch, die Arme sind nach vorn gestreckt. | Lie face down with your arms stretched forward.
Heb Arme, Brust und Beine gleichzeitig an. | Lift your arms, chest and legs at the same time.
Halte kurz und senk alles langsam. | Pause briefly and lower slowly.

landmine-press
landmine.*press
-
Drückt schräg nach vorn statt senkrecht nach oben. Das ist für viele Schultern angenehmer. | Presses forward at an angle instead of straight up. Many shoulders like that better.
Lehn dich leicht nach vorn in die Stange. | Lean slightly forward into the bar.
Steck die Stange in die Halterung und halte das Ende vor der Schulter. | Place the bar in the landmine and hold the end in front of your shoulder.
Drück es schräg nach vorn oben. | Press it up and forward.
Senk es langsam zurück zur Schulter. | Lower it slowly back to your shoulder.

push-press
push press
-
Schulterdrücken mit Schwung aus den Beinen. So bewegst du mehr Gewicht. | A shoulder press with a push from your legs. It lets you move more weight.
Geh nur kurz und wenig in die Knie, es ist keine Kniebeuge. | Keep the dip short and shallow. It isn’t a squat.
Halte die Stange auf der Vorderseite der Schultern. | Hold the bar on the front of your shoulders.
Geh kurz in die Knie und streck die Beine schnell. | Dip your knees briefly and extend your legs fast.
Nutz den Schwung und drück die Stange über den Kopf. | Use the drive to press the bar overhead.

arnold-press
arnold
-
Schulterdrücken mit Drehung. Die vordere Schulter arbeitet besonders lange mit. | A shoulder press with a twist. It keeps your front shoulders working longer.
Dreh gleichmäßig auf dem ganzen Weg, nicht erst oben. | Rotate evenly all the way, not just at the top.
Halte die Hanteln vor den Schultern, die Handflächen zeigen zu dir. | Hold the dumbbells in front of your shoulders, palms facing you.
Drück sie hoch und dreh dabei die Handflächen nach vorn. | Press up while turning your palms forward.
Dreh sie beim Senken wieder zurück. | Turn them back as you lower.

schulterpresse schulterdruecken-mp
(machine|lever|smith).*(shoulder|overhead|military) press
-
Schulterdrücken mit fester Bahn. Gut, um sicher bis ans Limit zu gehen. | A shoulder press on a fixed path. A safe way to push to your limit.
Lass den unteren Rücken am Polster. | Keep your lower back against the pad.
Stell den Sitz so ein, dass die Griffe auf Schulterhöhe sind. | Adjust the seat so the handles are at shoulder height.
Lehn den Rücken an und spann den Bauch an. | Lean back and tighten your abs.
Drück nach oben, bis die Arme fast gestreckt sind. | Press up until your arms are almost straight.
Lass langsam wieder ab. | Lower slowly.

military-press schulterdruecken-lh-sitzend nackendruecken z-press schulterdruecken-kh schulterdruecken-kh-stehend schulterdruecken-kh-einarmig kb-schulterdruecken
(shoulder|overhead|military|behind.*neck).*\\bpress|(standing|seated) (barbell|dumbbell) press
-
Drückt das Gewicht über den Kopf. Trainiert die Schultern und den Trizeps. | Presses the weight overhead. It trains your shoulders and triceps.
Halte die Unterarme senkrecht, dann drückst du gerade nach oben. | Keep your forearms vertical so you press straight up.
Halte das Gewicht auf Schulterhöhe, Bauch und Po sind angespannt. | Hold the weight at shoulder height, abs and glutes tight.
Drück es gerade nach oben, bis die Arme gestreckt sind. | Press it straight up until your arms are extended.
Bleib aufrecht, ohne ins Hohlkreuz zu fallen. | Stay upright without arching your lower back.
Senk es langsam bis zu den Schultern. | Lower it slowly to your shoulders.

reverse-flys-kh @ruecken
(rear|reverse|bent.?over).*(delt|lateral|fly|raise)
-
Trainiert die hinteren Schultern und den oberen Rücken. | Trains your rear shoulders and upper back.
Nimm wenig Gewicht. Mit schweren Hanteln zieht der Rücken mit. | Go light. With heavy weights your back takes over.
Beug dich mit geradem Rücken vor, die Arme hängen nach unten. | Hinge forward with a flat back, arms hanging down.
Heb die Hanteln zur Seite, die Ellbogen sind leicht gebeugt. | Raise the dumbbells out to the sides, elbows slightly bent.
Senk sie langsam, ohne zu schwingen. | Lower them slowly without swinging.

seitheben-maschine
(machine|lever).*lateral raise
-
Seitheben an der Maschine. Der Widerstand bleibt auf dem ganzen Weg ähnlich. | Lateral raises on a machine. The resistance stays similar all the way.
Drück mit den Ellbogen, die Hände liegen nur locker auf. | Push with your elbows and keep your hands relaxed.
Stell den Sitz so ein, dass die Schultern auf Höhe der Drehachse sind. | Adjust the seat so your shoulders line up with the pivot.
Drück die Polster mit den Oberarmen zur Seite hoch. | Push the pads up and out with your upper arms.
Stopp auf Schulterhöhe und senk sie langsam. | Stop at shoulder height and lower slowly.

seitheben seitheben-sitzend seitheben-liegend seitheben-kabel lu-raises
(lateral|side) raise
-
Trainiert die seitliche Schulter. Sie lässt die Schultern breiter wirken. | Trains your side shoulders. They make your shoulders look wider.
Führ mit den Ellbogen. Die Hände bleiben etwas tiefer. | Lead with your elbows. Your hands stay a little lower.
Steh aufrecht und halte das Gewicht neben dem Körper. | Stand tall and hold the weight beside your body.
Heb die Arme zur Seite, die Ellbogen sind leicht gebeugt. | Raise your arms out to the sides, elbows slightly bent.
Stopp auf Schulterhöhe, die Schultern bleiben tief. | Stop at shoulder height, keeping your shoulders down.
Senk sie langsam, ohne Schwung zu holen. | Lower slowly without using momentum.

y-raises y-raises-kabel @ruecken
\\by.?raise
-
Kräftigt den unteren Trapezmuskel, der die Schulterblätter führt. | Strengthens the lower traps, which guide your shoulder blades.
Nimm sehr wenig Gewicht. Hier zählt die saubere Bewegung. | Use very little weight. Clean movement is what counts here.
Halte die Arme lang, die Daumen zeigen nach oben. | Keep your arms long with your thumbs pointing up.
Heb sie schräg nach vorn oben, sodass ein Y entsteht. | Raise them up and out so your body forms a Y.
Senk sie langsam wieder ab. | Lower them slowly.

frontheben frontheben-lh frontheben-kabel
front raise
-
Trainiert die vordere Schulter. | Trains your front shoulders.
Bei jedem Drücken arbeitet die vordere Schulter schon mit. Wenige Sätze reichen hier. | Your front shoulders already work in every press. A few sets are enough here.
Steh aufrecht und halte das Gewicht vor den Oberschenkeln. | Stand tall and hold the weight in front of your thighs.
Heb es mit fast gestreckten Armen bis auf Schulterhöhe. | Raise it to shoulder height with almost straight arms.
Senk es langsam, der Oberkörper bleibt ruhig. | Lower it slowly, keeping your torso still.

face-pulls
face pull
seil
Trainiert die hinteren Schultern und den oberen Rücken. Ein guter Ausgleich zum Drücken. | Trains your rear shoulders and upper back. It balances out all the pressing.
Zieh das Seil am Ende auseinander. | Pull the rope apart at the end.
Stell die Rolle auf Kopfhöhe und greif das Seil mit den Daumen nach hinten. | Set the pulley at head height and grab the rope with your thumbs pointing back.
Zieh es zum Gesicht, die Ellbogen bleiben hoch. | Pull it to your face, keeping your elbows high.
Halte kurz und lass es langsam zurück. | Pause briefly and return slowly.

kb-halo
halo
-
Lockert und kräftigt die Schultern, während der Bauch dich ruhig hält. | Loosens and strengthens your shoulders while your abs keep you still.
Halte die Rippen unten, damit du nicht ins Hohlkreuz gehst. | Keep your ribs down so your back doesn’t arch.
Halte die Kettlebell mit beiden Händen vor der Brust. | Hold the kettlebell in front of your chest with both hands.
Führ sie langsam einmal um den Kopf. | Move it slowly once around your head.
Bauch und Po bleiben fest. Wechsle nach jeder Runde die Richtung. | Keep abs and glutes tight. Switch direction after each circle.

shrugs shrugs-lh shrugs-mp shrugs-maschine shrugs-kabel
shrug
-
Zieht die Schultern hoch und trainiert den oberen Trapezmuskel. | Lifts your shoulders and trains your upper traps.
Zieh gerade nach oben. Kreisen bringt nichts. | Move straight up. Rolling your shoulders does nothing.
Steh aufrecht und halte das Gewicht mit gestreckten Armen. | Stand tall and hold the weight with straight arms.
Zieh die Schultern gerade nach oben. | Pull your shoulders straight up.
Halte kurz und senk sie langsam. | Pause briefly and lower slowly.

nackenmaschine
neck (machine|extension|flexion)|(machine|lever).*neck
-
Kräftigt die Muskeln, die den Kopf halten. | Strengthens the muscles that hold up your head.
Steigere das Gewicht nur in kleinen Schritten. | Only add weight in small steps.
Stell den Sitz so ein, dass das Polster am Kopf anliegt. | Adjust the seat so the pad rests against your head.
Beweg den Kopf langsam gegen das Polster. | Move your head slowly against the pad.
Geh ohne Ruck zurück und nimm wenig Gewicht. | Return without jerking and keep the weight light.

unterarm-curls-reverse-kh band-unterarm-reverse
(dumbbell|band) reverse wrist curl
-
Trainiert die Oberseite der Unterarme, die das Handgelenk streckt. | Trains the top of your forearms, which extends your wrist.
Fang sehr leicht an. Der Unterarm ermüdet schnell. | Start very light. Your forearm tires quickly.
Setz dich hin und leg den Unterarm auf den Oberschenkel, der Handrücken zeigt nach oben. | Sit down and rest your forearm on your thigh with the back of your hand facing up.
Heb nur das Handgelenk an. | Lift only your wrist.
Senk es langsam wieder ab. | Lower it slowly again.

unterarm-curls-reverse
reverse.*wrist curl
bank
Trainiert die Oberseite der Unterarme. | Trains the top of your forearms.
Nimm deutlich weniger Gewicht als bei normalen Unterarm-Curls. | Use much less weight than for regular wrist curls.
Leg die Unterarme auf die Bank, die Handflächen zeigen nach unten. | Rest your forearms on the bench, palms facing down.
Heb nur die Handgelenke an. | Lift only your wrists.
Senk das Gewicht langsam ab. | Lower the weight slowly.

unterarm-curls unterarm-curls-kh unterarm-curls-kabel
wrist curl
bank
Trainiert die Unterseite der Unterarme und den Griff. | Trains the underside of your forearms and your grip.
Mach hier ruhig 15 bis 20 Wiederholungen. | Feel free to do 15 to 20 reps here.
Leg die Unterarme auf die Bank, die Handflächen zeigen nach oben. | Rest your forearms on the bench, palms facing up.
Lass das Gewicht bis in die Finger rollen. | Let the weight roll down to your fingers.
Beug die Handgelenke so weit wie möglich. | Curl your wrists up as far as possible.

wrist-roller
wrist roller
unterarmroller
Rollt ein Gewicht am Seil auf und wieder ab. Das brennt schnell in den Unterarmen. | Rolls a weight up and down on a cord. Your forearms will burn quickly.
Werden die Schultern zuerst müde, stütz die Unterarme ab. | If your shoulders tire first, rest your forearms on something.
Halte den Roller mit gestreckten Armen vor dir. | Hold the roller in front of you with straight arms.
Dreh abwechselnd die Hände, bis das Gewicht oben ist. | Turn your hands alternately until the weight is up.
Lass es genauso langsam wieder ab. | Lower it just as slowly.

scott-curls scott-curls-kh scott-curls-maschine
preacher
scott
Curls mit aufgelegten Oberarmen. Schwung holen geht nicht, der Bizeps macht die Arbeit. | Curls with your upper arms on a pad. You can’t cheat, so your biceps do the work.
Streck die Arme unten nicht ruckartig durch. | Don’t snap your arms straight at the bottom.
Leg die Oberarme ganz auf das Polster. | Rest your upper arms fully on the pad.
Beug die Arme, ohne die Ellbogen anzuheben. | Curl up without lifting your elbows.
Senk langsam, bis die Arme fast gestreckt sind. | Lower slowly until your arms are almost straight.

konzentrations-curls
concentration
bank
Einarmiger Curl mit abgestütztem Ellbogen. Fast nur der Bizeps arbeitet. | A single-arm curl with your elbow braced. Your biceps do almost all the work.
Dreh die Handfläche beim Heben nach oben. | Turn your palm up as you lift.
Setz dich hin und stütz den Ellbogen innen am Oberschenkel ab. | Sit down and brace your elbow against your inner thigh.
Beug den Arm bis zur Schulter. | Curl your arm up to your shoulder.
Senk die Hantel langsam ganz ab. | Lower the dumbbell slowly all the way.

schraegbank-curls spider-curls
(incline|spider|prone).*curl
schraegbank
Curls auf der schrägen Bank. Die Arme hängen frei, so kannst du kaum schummeln. | Curls on an incline. Your arms hang free, so it is hard to cheat.
Zieh die Schultern nicht mit nach vorn. | Don’t let your shoulders roll forward.
Stell die Bank schräg und lass die Arme gerade nach unten hängen. | Set the bench to an incline and let your arms hang straight down.
Beug die Arme, die Oberarme bleiben ruhig. | Curl up, keeping your upper arms still.
Senk langsam, bis die Arme gestreckt sind. | Lower slowly until your arms are straight.

bizeps-maschine
(machine|lever).*(bicep|curl)(?!.*leg)
-
Curls an der Maschine. Der Widerstand bleibt auf dem ganzen Weg ähnlich. | Curls on a machine. The resistance stays similar all the way.
Lass die Oberarme auf dem Polster liegen. | Keep your upper arms on the pad.
Stell den Sitz so ein, dass die Ellbogen auf Höhe der Drehachse liegen. | Adjust the seat so your elbows line up with the pivot.
Zieh die Griffe zu den Schultern. | Pull the handles to your shoulders.
Lass sie langsam zurück, bis die Arme fast gestreckt sind. | Return slowly until your arms are almost straight.

beinbeuger-liegend beinbeuger-sitzend beinbeuger-stehend beinbeuger-kabel
^(?!.*(inverse|ball|dumbbell)).*(leg|hamstring) curl
-
Beugt die Knie gegen das Gewicht und trainiert die Beinrückseite. | Bends your knees against the weight and trains your hamstrings.
Lass dir beim Zurücklassen doppelt so viel Zeit wie beim Ziehen. | Take twice as long to let the weight back as to pull it.
Stell das Gerät so ein, dass die Knie auf Höhe der Drehachse sind. | Adjust the machine so your knees line up with the pivot.
Das Polster liegt knapp über der Ferse. | The pad sits just above your heels.
Zieh die Fersen Richtung Po, die Hüfte bleibt ruhig. | Pull your heels toward your glutes, keeping your hips still.
Lass das Gewicht langsam zurück. | Return the weight slowly.

lh-curls drag-curls curls-21 sz-curls reverse-curls kh-curls kh-curls-alternierend hammer-curls hammer-curls-kreuz zottman-curls kabel-curls bayesian-curls kabel-curls-ueberkopf hammer-curls-kabel kb-curls
curl(?!.*(leg|nordic|wrist))
-
Beugt die Arme gegen das Gewicht. Der Klassiker für den Bizeps. | Bends your arms against the weight. The classic for your biceps.
Wandern die Ellbogen nach vorn, ist das Gewicht zu schwer. | If your elbows drift forward, the weight is too heavy.
Steh aufrecht, die Ellbogen bleiben neben dem Körper. | Stand tall with your elbows beside your body.
Beug die Arme, bis das Gewicht auf Schulterhöhe ist. | Curl until the weight is at shoulder height.
Senk es langsam, bis die Arme gestreckt sind. | Lower it slowly until your arms are straight.
Hol keinen Schwung aus dem Rücken. | Don’t swing with your back.

trizeps-ueberkopf-kabel trizeps-ueberkopf-sz trizeps-ueberkopf-kh
^(?!.*bent over).*(overhead.*(tricep|extension)|(tricep|extension).*overhead|standing french)|^(?!.*(bent over|cable)).*(seated|standing).*tricep.*extension|dumbbell (seated|standing)(?!.*bent).*extension|dumbbell single.?arm triceps extension|olympic barbell triceps
-
Streckt die Arme über dem Kopf. Das dehnt den langen Kopf des Trizeps. | Straightens your arms overhead. It stretches the long head of your triceps.
Spann den Bauch an, damit du nicht ins Hohlkreuz gehst. | Tighten your abs so your back doesn’t arch.
Halte das Gewicht über dem Kopf, die Ellbogen zeigen nach vorn. | Hold the weight overhead with your elbows pointing forward.
Senk es hinter den Kopf, die Oberarme bleiben ruhig. | Lower it behind your head, keeping your upper arms still.
Streck die Arme wieder ganz nach oben. | Extend your arms fully upward again.

french-press french-press-kh
skull|lying.*tricep|tricep.*lying|^(?!.*standing).*french press|(lying|decline|incline|pronate).*extension
bank
Streckt die Arme im Liegen und trainiert den ganzen Trizeps. | Straightens your arms lying down and trains your whole triceps.
Kipp die Oberarme leicht nach hinten, dann bleibt der Trizeps auch oben unter Spannung. | Tilt your upper arms back slightly to keep tension on your triceps at the top.
Leg dich auf die Bank und halte das Gewicht über der Stirn. | Lie on the bench and hold the weight above your forehead.
Beug nur die Ellbogen und senk es bis kurz vor die Stirn. | Bend only your elbows and lower it to just above your forehead.
Streck die Arme wieder, die Ellbogen bleiben eng. | Extend your arms again, keeping your elbows in.

tate-press
tate press
bank
Trizepsstrecken mit den Ellbogen nach außen. | A triceps extension with your elbows pointing out.
Fang leicht an, die Bewegung ist ungewohnt. | Start light. The movement takes some getting used to.
Leg dich auf die Bank, die Hanteln über der Brust, die Ellbogen zeigen nach außen. | Lie on the bench with the dumbbells above your chest, elbows pointing out.
Senk die Hanteln zur Brust, indem du nur die Ellbogen beugst. | Lower the dumbbells to your chest by bending only your elbows.
Streck die Arme wieder. | Extend your arms again.

kickbacks-kabel kickbacks-kh
bent over.*tricep|tricep.*kickback|(dumbbell|cable).*kickback(?!.*(glute|hip|leg))
-
Streckt den Arm nach hinten. Am Ende ist der Trizeps voll angespannt. | Straightens your arm behind you. Your triceps are fully contracted at the end.
Halte den Oberarm waagerecht. Sinkt er ab, wird es zu leicht. | Keep your upper arm level. If it drops, it gets too easy.
Beug dich mit geradem Rücken vor, der Oberarm liegt am Körper. | Hinge forward with a flat back, upper arm against your body.
Streck den Unterarm nach hinten, bis der Arm gerade ist. | Extend your forearm back until your arm is straight.
Beug ihn langsam wieder. | Bend it slowly again.

trizeps-maschine
(machine|lever).*tricep
-
Trizepsstrecken mit fester Bahn. | A triceps extension on a fixed path.
Lass die Schultern unten. | Keep your shoulders down.
Stell den Sitz so ein, dass die Oberarme auf dem Polster liegen. | Adjust the seat so your upper arms rest on the pad.
Drück die Griffe weg, bis die Arme gestreckt sind. | Press the handles away until your arms are straight.
Lass sie langsam zurück, ohne das Gewicht abzusetzen. | Return slowly without letting the weight touch down.

trizepsdruecken-kabel trizepsdruecken-seil trizepsdruecken-untergriff trizepsdruecken-einarmig
push.?down|(cable|band).*tricep
-
Drückt den Griff nach unten und trainiert den Trizeps. Leicht zu lernen. | Pushes the handle down and trains your triceps. Easy to learn.
Bleib aufrecht. Lehnst du dich drauf, drückt der Körper statt der Arme. | Stay upright. If you lean on it, your body pushes instead of your arms.
Stell dich vor den Kabelzug, die Ellbogen liegen am Körper an. | Stand in front of the cable with your elbows against your body.
Drück den Griff nach unten, bis die Arme gestreckt sind. | Press the handle down until your arms are straight.
Lass ihn langsam hoch, nur die Unterarme bewegen sich. | Let it rise slowly, moving only your forearms.

bulgarian-split-squats bulgarian-mp split-squats
split squat|bulgarian
bank
Kniebeugen auf einem Bein, das andere stützt nur. Trainiert Oberschenkel und Po. | Squats on one leg while the other just supports you. They train your thighs and glutes.
Wackelst du, stell die Füße seitlich etwas weiter auseinander. | If you wobble, place your feet a little wider apart.
Stell einen Fuß weit nach vorn und den anderen nach hinten, bei der bulgarischen Form auf eine Bank. | Place one foot far forward and the other behind you, on a bench for the Bulgarian version.
Senk dich gerade nach unten, bis das hintere Knie fast den Boden berührt. | Lower straight down until your back knee almost touches the floor.
Drück dich über den vorderen Fuß wieder hoch. | Push back up through your front foot.

ausfallschritte ausfallschritte-kg ausfallschritte-lh walking-lunges reverse-lunges
lunge
-
Große Schritte unter Last. Trainiert Oberschenkel, Po und Gleichgewicht. | Big steps under load. They train your thighs, glutes and balance.
Ein langer Schritt fordert mehr den Po, ein kurzer mehr den Oberschenkel. | A long step works your glutes more, a short one your thighs.
Steh aufrecht und mach einen großen Schritt. | Stand tall and take a big step.
Senk dich, bis das hintere Knie fast den Boden berührt. | Lower until your back knee almost touches the floor.
Drück dich über den vorderen Fuß hoch und wechsle das Bein. | Push up through your front foot and switch legs.

step-ups
step.?up
kasten
Auf einen Kasten steigen. Trainiert Oberschenkel und Po, jedes Bein für sich. | Stepping onto a box. It trains your thighs and glutes, one leg at a time.
Drück dich nicht mit dem hinteren Fuß ab. | Don’t push off with your back foot.
Stell einen Fuß ganz auf den Kasten. | Place one whole foot on the box.
Drück dich nur mit diesem Bein hoch. | Push up using only that leg.
Steig langsam wieder ab. | Step down slowly.

sissy-squats reverse-nordic
sissy|reverse nordic
-
Eine Kniebeuge mit Rücklage. Trainiert fast nur die Vorderseite der Oberschenkel. | A squat leaning back. It trains almost only the front of your thighs.
Fang mit wenig Rücklage an. Die Knie müssen sich daran gewöhnen. | Start with a small lean. Your knees need to get used to it.
Halte dich fest oder knie dich hin, der Körper bleibt von den Knien bis zum Kopf gerade. | Hold on to something or kneel, keeping your body straight from knees to head.
Lehn dich langsam nach hinten, bis die Oberschenkel dehnen. | Lean back slowly until your thighs stretch.
Komm mit der Kraft der Oberschenkel zurück. | Come back up using your thighs.

pistol-squats
pistol|(single|one).?leg.*squat
-
Kniebeuge auf einem Bein. Braucht viel Kraft und Gleichgewicht. | A squat on one leg. It takes a lot of strength and balance.
Halte dich zuerst an einem Türrahmen fest oder setz dich auf einen Stuhl ab. | Hold on to a door frame at first or sit down onto a chair.
Steh auf einem Bein und streck das andere nach vorn. | Stand on one leg and extend the other forward.
Setz dich langsam nach unten, die Ferse bleibt am Boden. | Sit down slowly, keeping your heel on the floor.
Drück dich mit demselben Bein wieder hoch. | Push back up with the same leg.

jump-squats
jump.*squat|squat.*jump
-
Kniebeugen mit Sprung. Trainiert schnelle Kraft in den Beinen. | Squats with a jump. They train explosive leg power.
Mach wenige Wiederholungen und spring jedes Mal so hoch du kannst. | Do few reps and jump as high as you can every time.
Geh schulterbreit in die Hocke. | Squat down with your feet shoulder-width apart.
Spring kräftig nach oben. | Jump up powerfully.
Lande weich und geh direkt in die nächste Hocke. | Land softly and go straight into the next squat.

cossack-squats sumo-squats
cossack|sumo squat|plie
-
Kniebeugen in breitem Stand. Die Innenseite der Oberschenkel arbeitet stark mit. | Squats in a wide stance. Your inner thighs work hard too.
Geh nur so tief, wie die Fersen am Boden bleiben. | Only go as deep as you can with your heels on the floor.
Stell dich sehr breit hin, die Fußspitzen zeigen leicht nach außen. | Stand very wide with your toes pointing slightly out.
Geh tief, die Knie folgen den Fußspitzen. | Go low with your knees following your toes.
Drück dich über die ganze Fußsohle wieder hoch. | Push back up through your whole foot.

beinpresse beinpresse-einbeinig beinpresse-horizontal
leg press(?!.*calf)|sled 45|sled lying squat
-
Du drückst das Gewicht mit den Beinen weg, der Rücken ist abgestützt. | You push the weight away with your legs while your back is supported.
Löst sich der Po vom Polster, bist du zu tief. | If your hips lift off the pad, you have gone too deep.
Setz dich ganz nach hinten, der untere Rücken liegt fest am Polster. | Sit all the way back with your lower back firmly on the pad.
Stell die Füße schulterbreit in die Mitte der Platte. | Place your feet shoulder-width apart in the middle of the platform.
Senk das Gewicht, bis die Knie etwa im rechten Winkel sind. | Lower the weight until your knees are at about a right angle.
Drück es weg, ohne die Knie ganz durchzustrecken. | Press it away without locking your knees.

hackenschmidt pendulum-squat v-squat belt-squat
^(?!.*(barbell|smith)).*hack squat|pendulum|belt squat|v.?squat|(machine|lever).*squat
-
Kniebeugen in der Maschine. Du musst das Gewicht nicht ausbalancieren. | Squats in a machine. You don’t have to balance the weight.
Stehen die Füße tiefer, arbeitet der Oberschenkel mehr. Stehen sie höher, der Po. | Feet lower on the plate work your thighs more, feet higher your glutes.
Stell dich mittig auf die Platte, Rücken und Schultern liegen am Polster an. | Stand in the middle of the platform with your back and shoulders against the pads.
Lös die Sicherung und geh langsam in die Hocke. | Release the safety and squat down slowly.
Drück dich hoch, ohne die Knie ganz durchzustrecken. | Push up without locking your knees.
Sichere das Gewicht am Ende wieder. | Re-engage the safety when you’re done.

beinstrecker beinstrecker-einbeinig
leg extension
-
Streckt die Knie gegen das Gewicht. Trainiert nur die Vorderseite der Oberschenkel. | Straightens your knees against the weight. It trains only the front of your thighs.
Halte dich an den Griffen fest, damit der Po unten bleibt. | Hold the handles so your hips stay down.
Stell die Lehne so ein, dass die Knie auf Höhe der Drehachse sind. | Adjust the backrest so your knees line up with the pivot.
Das Polster liegt knapp über den Füßen. | The pad sits just above your feet.
Streck die Beine und halte kurz. | Extend your legs and pause briefly.
Lass das Gewicht langsam ab. | Lower the weight slowly.

goblet-squats goblet-squats-kb
goblet
-
Kniebeugen mit dem Gewicht vor der Brust. So lernst du die Kniebeuge am leichtesten. | Squats with the weight in front of your chest. The easiest way to learn the squat.
Die Ellbogen dürfen unten die Innenseite der Knie berühren. | Your elbows may touch the inside of your knees at the bottom.
Halte das Gewicht mit beiden Händen vor der Brust. | Hold the weight in front of your chest with both hands.
Geh tief in die Hocke, der Oberkörper bleibt aufrecht. | Squat low, keeping your torso upright.
Drück dich über die ganze Fußsohle wieder hoch. | Push back up through your whole foot.

frontkniebeugen zercher-squats
(front|zercher).*squat
rack
Kniebeugen mit der Stange vor dem Körper. Du bleibst aufrechter, die Oberschenkel arbeiten mehr. | Squats with the bar in front of you. You stay more upright and your thighs work harder.
Fällt dir der Griff schwer, kreuz die Arme über der Stange. | If the grip is hard for you, cross your arms over the bar.
Leg die Stange vorn auf die Schultern, die Ellbogen zeigen nach vorn. Beim Zercher liegt sie in den Armbeugen. | Rest the bar on the front of your shoulders, elbows forward. For Zerchers it sits in the crook of your arms.
Spann den Bauch an und geh mit aufrechtem Oberkörper in die Hocke. | Tighten your abs and squat with an upright torso.
Drück dich über die ganze Fußsohle wieder hoch. | Push back up through your whole foot.

air-squats @bauch
(bodyweight|dumbbell|weighted|band|potty|bosu|supported|curtsey).*squat|air squat|squat (to overhead|on)
-
Kniebeugen mit dem eigenen Körpergewicht oder wenig Last. Trainiert Oberschenkel und Po. | Squats with your bodyweight or a light load. They train your thighs and glutes.
Setz dich kurz auf einen Stuhl ab, solange du die Tiefe noch übst. | Touch down on a chair while you are still learning the depth.
Stell dich schulterbreit hin, die Brust ist aufrecht. | Stand shoulder-width apart with your chest up.
Schieb die Hüfte nach hinten und geh tief in die Hocke. | Push your hips back and squat low.
Drück dich über die ganze Fußsohle wieder hoch. | Push back up through your whole foot.

thrusters wall-balls
thruster|wall ball
-
Kniebeuge und Drücken in einem Zug. Fordert den ganzen Körper und den Puls. | A squat and a press in one go. It challenges your whole body and your heart.
Atme aus, wenn das Gewicht oben ist. | Breathe out when the weight is at the top.
Halte das Gewicht auf Schulterhöhe und geh tief in die Hocke. | Hold the weight at shoulder height and squat low.
Komm schnell hoch und nutz den Schwung. | Drive up fast and use the momentum.
Drück oder wirf das Gewicht direkt über den Kopf. | Press or throw the weight straight overhead.

kniebeugen kniebeugen-lowbar kniebeugen-pause box-squats kniebeugen-mp
^(?!.*(hack|bench|knees|overhead)).*(barbell|smith).*squat
rack
Die Grundübung für die Beine. Oberschenkel, Po und Rumpf arbeiten zusammen. | The basic leg exercise. Your thighs, glutes and core work together.
Stell die Ablagen im Ständer knapp unter deine tiefste Position. | Set the safeties in the rack just below your lowest position.
Leg die Stange auf den oberen Rücken, die Füße stehen schulterbreit. | Rest the bar on your upper back, feet shoulder-width apart.
Atme ein und spann den Bauch an. | Breathe in and tighten your abs.
Geh in die Hocke, die Knie folgen den Fußspitzen. | Squat down with your knees following your toes.
Drück dich über die ganze Fußsohle wieder hoch. | Push back up through your whole foot.

nordic-curls glute-ham-raise
nordic|glute.?ham|inverse leg curl
-
Die Beinrückseite bremst dein eigenes Körpergewicht. Sehr schwer, aber wirksam. | Your hamstrings brake your own bodyweight. Very hard but effective.
Lass dich am Anfang nur langsam ab und drück dich mit den Händen wieder hoch. | At first, just lower yourself slowly and push back up with your hands.
Knie dich hin und fixier die Füße. | Kneel and anchor your feet.
Lass dich langsam nach vorn sinken, der Körper bleibt gerade. | Lean forward slowly, keeping your body straight.
Fang dich mit den Händen ab und zieh dich mit der Beinrückseite hoch. | Catch yourself with your hands and pull back up with your hamstrings.

hip-thrust hip-thrust-mp hip-thrust-maschine
hip thrust|lifting \\(on hip\\)
bank
Drückt die Hüfte gegen das Gewicht nach oben und trainiert vor allem den Po. | Pushes your hips up against the weight and mainly trains your glutes.
Zieh das Kinn leicht zur Brust, dann bleibt der untere Rücken ruhig. | Tuck your chin slightly to keep your lower back still.
Lehn den oberen Rücken an die Bank, das Gewicht liegt auf der Hüfte. | Lean your upper back against the bench with the weight on your hips.
Stell die Füße so, dass die Schienbeine oben senkrecht sind. | Place your feet so your shins are vertical at the top.
Drück die Hüfte hoch und spann den Po fest an. | Drive your hips up and squeeze your glutes hard.
Senk sie langsam, ohne ins Hohlkreuz zu gehen. | Lower slowly without arching your lower back.

hip-thrust-einbeinig
single.?leg.*bridge
-
Beckenheben auf einem Bein. Auch ohne Gewicht schon recht schwer. | A bridge on one leg. Quite hard even without weight.
Sinkt eine Seite der Hüfte ab, üb noch mit beiden Beinen weiter. | If one side of your hips drops, keep practicing with both legs.
Leg dich auf den Rücken, ein Fuß steht auf, das andere Bein ist gestreckt. | Lie on your back with one foot on the floor and the other leg straight.
Drück die Hüfte hoch, bis Knie, Hüfte und Schultern eine Linie bilden. | Push your hips up until knee, hips and shoulders form one line.
Halte oben kurz, senk die Hüfte ab und wechsle nach dem Satz das Bein. | Pause at the top, lower your hips and switch legs after the set.

glute-bridge glute-bridge-kg
glute bridge|hip (raise|lift|bridge)(?!.*hang)|(into|decline) bridge
-
Beckenheben auf dem Boden. Trainiert vor allem den Po. | A bridge on the floor. It mainly trains your glutes.
Drück durch die Fersen, dann arbeitet der Po mehr. | Push through your heels to work your glutes more.
Leg dich auf den Rücken und stell die Füße nah am Po auf. | Lie on your back with your feet close to your glutes.
Drück die Hüfte hoch, bis der Körper eine Linie bildet. | Push your hips up until your body forms one line.
Halte kurz und senk sie langsam. | Pause briefly and lower slowly.

glute-kickback-kabel glute-kickback-maschine
^(?!.*push).*((glute|hip|leg|donkey).*(kickback|extension|kick)|kickback)
-
Schiebt das Bein nach hinten und trainiert den Po. | Pushes your leg back and trains your glutes.
Eine kleine, saubere Bewegung reicht. Mehr Weg kommt nur aus dem Rücken. | A small, clean movement is enough. Any more just comes from your back.
Halte dich fest und beug den Oberkörper leicht vor. | Hold on and lean your torso slightly forward.
Schieb ein Bein nach hinten, der untere Rücken bleibt ruhig. | Push one leg back, keeping your lower back still.
Spann den Po kurz an und geh langsam zurück. | Squeeze your glutes briefly and return slowly.

pull-through-kabel
pull.?through
seil
Streckt die Hüfte gegen den Kabelzug. Trainiert Po und Beinrückseite. | Extends your hips against the cable. It trains your glutes and hamstrings.
Zieh nicht mit den Armen, sie halten nur das Seil. | Don’t pull with your arms. They only hold the rope.
Stell dich mit dem Rücken zur tiefen Rolle und greif das Seil zwischen den Beinen. | Stand with your back to the low pulley and grab the rope between your legs.
Schieb die Hüfte nach hinten, der Rücken bleibt gerade. | Push your hips back, keeping your back flat.
Schieb sie kräftig nach vorn, bis du aufrecht stehst. | Drive them forward until you stand tall.

abduktoren abduktion-kabel
^(?!.*(side|lying|plank|straight)).*abduct
-
Drückt die Beine nach außen und trainiert den seitlichen Po. | Pushes your legs outward and trains the side of your glutes.
Lehn dich im Sitzen leicht vor, dann arbeitet der Po stärker mit. | When sitting, lean forward slightly to work your glutes more.
Setz dich aufrecht hin oder halte dich am Kabelzug fest. | Sit upright, or hold on to the cable station.
Drück das Bein oder beide Beine nach außen. | Push one or both legs outward.
Halte kurz und geh langsam zurück. | Pause briefly and return slowly.

adduktoren adduktion-kabel
^(?!.*(side|lying|plank)).*adduct
-
Zieht die Beine zusammen und trainiert die Innenseite der Oberschenkel. | Pulls your legs together and trains your inner thighs.
Steigere langsam. Die Innenseite zerrt man sich leicht. | Build up slowly. Inner thighs are easy to strain.
Setz dich aufrecht hin oder halte dich am Kabelzug fest. | Sit upright, or hold on to the cable station.
Zieh das Bein oder beide Beine zur Mitte. | Pull one or both legs inward.
Geh langsam zurück, bis du die Dehnung innen spürst. | Return slowly until you feel the stretch on the inside.

wadenheben-sitzend
seated.*calf|rotary calf
-
Wadenheben mit gebeugten Knien. Dabei arbeitet vor allem der tiefe Wadenmuskel. | Calf raises with bent knees. They mainly work the deep calf muscle.
Wipp nicht. Halte unten eine Sekunde die Dehnung. | Don’t bounce. Hold the stretch at the bottom for a second.
Setz dich hin, die Polster liegen auf den Oberschenkeln, die Fußballen auf der Kante. | Sit with the pads on your thighs and the balls of your feet on the edge.
Drück die Fersen so hoch wie möglich und halte kurz. | Raise your heels as high as possible and pause.
Senk sie langsam unter die Kante, bis die Waden dehnen. | Lower them slowly below the edge until your calves stretch.

wadenheben-stehend wadenheben-beinpresse wadenheben-mp wadenheben-einbeinig donkey-calf
calf (raise|press)|heel raise
-
Wadenheben mit gestreckten Knien. Trainiert den großen Wadenmuskel. | Calf raises with straight knees. They train the big calf muscle.
Nutz den ganzen Weg. Halbe Wiederholungen bringen weniger. | Use the full range. Half reps do less.
Stell die Fußballen auf die Kante, die Knie bleiben fast gestreckt. | Place the balls of your feet on the edge, knees almost straight.
Drück die Fersen so hoch wie möglich und halte kurz. | Raise your heels as high as possible and pause.
Senk sie langsam, bis du die Dehnung spürst. | Lower slowly until you feel the stretch.

tibialis-raises
tibialis|toe raise
-
Trainiert den Muskel vorn am Schienbein. Er fängt den Fuß beim Laufen ab. | Trains the muscle at the front of your shin. It controls your foot when you run.
Je weiter die Füße von der Wand weg stehen, desto schwerer wird es. | The further your feet are from the wall, the harder it gets.
Lehn dich mit dem Rücken an eine Wand, die Füße stehen ein Stück davor. | Lean your back against a wall with your feet a little in front.
Zieh die Fußspitzen so weit wie möglich hoch. | Pull your toes up as far as possible.
Senk sie langsam wieder ab. | Lower them slowly.

kabel-crunches
cable.*crunch
seil
Crunches am Kabelzug. Das Gewicht kannst du genau steigern. | Crunches on the cable machine. You can add weight in exact steps.
Zieh nicht mit den Armen. Der Bauch rollt dich ein. | Don’t pull with your arms. Your abs curl you down.
Knie dich vor den Kabelzug und halte das Seil neben dem Kopf. | Kneel in front of the cable and hold the rope beside your head.
Roll den Oberkörper ein, die Ellbogen gehen zu den Knien. | Curl your torso so your elbows move toward your knees.
Komm langsam hoch, die Hüfte bleibt ruhig. | Come up slowly, keeping your hips still.

bauchmaschine
(machine|lever).*crunch
-
Crunches an der Maschine, mit einstellbarem Gewicht. | Crunches on a machine with adjustable weight.
Halte die Arme locker, der Bauch macht die Arbeit. | Keep your arms relaxed and let your abs do the work.
Stell den Sitz so ein, dass das Polster an der Brust liegt. | Adjust the seat so the pad rests on your chest.
Roll den Oberkörper nach vorn und atme aus. | Curl your torso forward and breathe out.
Geh langsam zurück, ohne das Gewicht abzusetzen. | Return slowly without letting the weight touch down.

reverse-crunches
reverse crunch
-
Rollt das Becken zur Brust statt umgekehrt. Fordert vor allem den unteren Bauch. | Curls your hips toward your chest instead of the other way round. It mainly works your lower abs.
Hol keinen Schwung aus den Beinen. | Don’t swing your legs.
Leg dich auf den Rücken, die Knie sind angewinkelt. | Lie on your back with your knees bent.
Roll das Becken ein und zieh die Knie zur Brust. | Curl your pelvis and bring your knees to your chest.
Senk die Beine langsam, der Rücken bleibt am Boden. | Lower your legs slowly, keeping your back on the floor.

bicycle-crunches
bicycle|air bike
-
Crunches mit Drehung. Trainiert den geraden und den seitlichen Bauch. | Crunches with a twist. They train the front and sides of your abs.
Dreh die Schulter zum Knie, nicht nur den Ellbogen. | Turn your shoulder toward your knee, not just your elbow.
Leg dich auf den Rücken, die Hände liegen locker am Kopf. | Lie on your back with your hands lightly at your head.
Führ einen Ellbogen zum gegenüberliegenden Knie. | Bring one elbow to the opposite knee.
Wechsle langsam die Seite, die Beine berühren den Boden nicht. | Switch sides slowly without your legs touching the floor.

v-ups
v.?up|jackknife
-
Klappt den Körper wie ein Taschenmesser zusammen. Fordert den ganzen Bauch. | Folds your body like a pocket knife. It works all of your abs.
Zu schwer? Zieh die Knie an, statt die Beine zu strecken. | Too hard? Bend your knees instead of keeping your legs straight.
Leg dich lang auf den Rücken, die Arme sind über dem Kopf. | Lie flat on your back with your arms overhead.
Heb Beine und Oberkörper gleichzeitig, bis sich Hände und Füße treffen. | Lift your legs and torso together until hands and feet meet.
Senk beides langsam ab. | Lower both slowly.

crunches decline-crunches sit-ups
crunch|sit.?up|curl.?up|elbow.?to.?knee|otis|cocoon
-
Rollt den Oberkörper ein und trainiert den geraden Bauch. | Curls your torso and trains the front of your abs.
Halte zwischen Kinn und Brust eine Faust breit Platz. | Keep a fist of space between your chin and chest.
Leg dich auf den Rücken, die Füße stehen fest. | Lie on your back with your feet planted.
Roll den Oberkörper langsam ein und atme aus. | Curl your torso up slowly and breathe out.
Senk ihn langsam, ohne am Kopf zu ziehen. | Lower slowly without pulling on your head.

rotationsmaschine woodchopper
(torso|trunk).*(rotation|twist)|wood.?chop|(cable|seated|standing|kneeling|band).*twist|landmine 180|judo flip
-
Dreht den Oberkörper gegen Widerstand und trainiert den seitlichen Bauch. | Turns your torso against resistance and trains the sides of your abs.
Dreh dich langsam und ohne Ruck, das schont den Rücken. | Turn slowly and without jerking to spare your back.
Steh oder sitz aufrecht, die Hüfte zeigt nach vorn. | Stand or sit upright with your hips facing forward.
Dreh den Oberkörper aus dem Bauch heraus zur Seite. | Rotate your torso to the side using your abs.
Geh langsam zurück und wechsle nach dem Satz die Seite. | Return slowly and switch sides after the set.

beinheben-haengend knieheben-haengend beinheben-kapitaensstuhl toes-to-bar
(hanging|captain).*(leg|knee)|(leg|knee).*raise.*(hanging|captain)|toes to bar|hanging pike|wind sprint
stange
Hebt die Beine im Hängen oder im Stütz und trainiert den Bauch. | Lifts your legs while you hang or support yourself and trains your abs.
Zu schwer? Heb zuerst nur die angewinkelten Knie. | Too hard? Start by lifting just your bent knees.
Häng dich an die Stange oder stütz dich auf die Unterarme. | Hang from the bar or support yourself on your forearms.
Heb Beine oder Knie und roll am Ende das Becken ein. | Raise your legs or knees and curl your pelvis at the top.
Senk sie langsam, ohne zu schwingen. | Lower slowly without swinging.

beinheben-liegend dragon-flags
(leg|knee|leg.?hip) raise|dragon flag|flutter kick
-
Hebt die Beine im Liegen und trainiert den Bauch. | Lifts your legs lying down and trains your abs.
Hebt der Rücken ab, beug die Knie leicht. | If your back lifts off, bend your knees slightly.
Leg dich auf den Rücken und halte dich hinter dem Kopf fest. | Lie on your back and hold on behind your head.
Heb die Beine, der untere Rücken bleibt am Boden. | Raise your legs, keeping your lower back on the floor.
Senk sie langsam, kurz bevor sie den Boden berühren. | Lower them slowly to just above the floor.

ab-wheel
roll.?out|ab.?wheel|fallout|body saw
bauchroller
Der Bauch bremst das Vorrollen. Eine schwere Übung für den ganzen Rumpf. | Your abs brake the roll forward. A hard exercise for your whole core.
Roll am Anfang gegen eine Wand, sie stoppt dich rechtzeitig. | Roll toward a wall at first. It stops you in time.
Knie dich hin und halte den Roller unter den Schultern. | Kneel and hold the wheel under your shoulders.
Roll nach vorn, Bauch und Po bleiben fest. | Roll forward, keeping abs and glutes tight.
Geh nur so weit, wie der Rücken gerade bleibt, und zieh dich zurück. | Go only as far as your back stays flat, then pull back.

russian-twists
russian twist
-
Dreht den Oberkörper im Sitzen und trainiert den seitlichen Bauch. | Turns your torso while you sit and trains the sides of your abs.
Folge dem Gewicht mit der Brust, nicht nur mit den Armen. | Follow the weight with your chest, not just your arms.
Setz dich hin, lehn dich zurück und heb die Füße leicht an. | Sit down, lean back and lift your feet slightly.
Dreh den Oberkörper mit dem Gewicht von Seite zu Seite. | Rotate your torso with the weight from side to side.
Der Rücken bleibt gerade. | Keep your back straight.

side-bends
side bend
-
Beugt den Oberkörper zur Seite und trainiert den seitlichen Bauch. | Bends your torso to the side and trains the sides of your abs.
Nimm nur in eine Hand ein Gewicht. Zwei gleichen sich gegenseitig aus. | Hold a weight in one hand only. Two would cancel each other out.
Steh aufrecht und halte das Gewicht in einer Hand. | Stand tall and hold the weight in one hand.
Beug dich langsam zur Seite des Gewichts. | Bend slowly toward the side of the weight.
Richte dich mit den seitlichen Bauchmuskeln auf. | Come back up using your obliques.

pallof-press
pallof
-
Das Kabel will dich drehen, der Bauch hält dagegen. | The cable tries to turn you and your abs resist.
Ein Schritt weiter weg vom Kabelzug macht es schwerer. | One step further from the machine makes it harder.
Stell dich seitlich zum Kabelzug und halte den Griff vor der Brust. | Stand sideways to the cable and hold the handle at your chest.
Streck die Arme nach vorn, ohne dich zu drehen. | Extend your arms forward without rotating.
Halte kurz und zieh den Griff zurück. | Pause briefly and bring the handle back.

seitstuetz
side (plank|bridge)
-
Hält den Körper seitlich gerade und trainiert den seitlichen Bauch. | Holds your body straight on its side and trains the sides of your abs.
Zu schwer? Leg die Knie ab. | Too hard? Rest your knees on the floor.
Stütz dich seitlich auf den Unterarm, der Ellbogen ist unter der Schulter. | Support yourself sideways on your forearm, elbow under your shoulder.
Heb die Hüfte, bis der Körper eine Linie bildet. | Lift your hips until your body forms one line.
Halte die Spannung und atme ruhig weiter. | Hold the tension and keep breathing.

plank
plank
-
Hält den Körper gerade wie ein Brett. Trainiert den ganzen Rumpf. | Holds your body straight as a board. It trains your whole core.
Hör auf, sobald die Hüfte durchhängt. Kurz und sauber bringt mehr. | Stop as soon as your hips sag. Short and clean does more.
Stütz dich auf die Unterarme, die Ellbogen sind unter den Schultern. | Support yourself on your forearms, elbows under your shoulders.
Spann Bauch und Po an, der Körper bildet eine Linie. | Tighten your abs and glutes so your body forms one line.
Halte die Spannung und atme ruhig weiter. | Hold the tension and keep breathing.

hollow-hold
hollow
-
Eine Grundhaltung aus dem Turnen. Der ganze Bauch hält die Spannung. | A basic position from gymnastics. Your whole core holds the tension.
Zu schwer? Zieh die Knie an oder nimm die Arme nach vorn. | Too hard? Bend your knees or bring your arms forward.
Leg dich auf den Rücken und drück den unteren Rücken in den Boden. | Lie on your back and press your lower back into the floor.
Heb Schultern und Beine leicht an, die Arme sind über dem Kopf. | Lift your shoulders and legs slightly, arms overhead.
Halte die Spannung und atme ruhig weiter. | Hold the tension and keep breathing.

l-sit
l.?sit
-
Hält die Beine im Stütz waagerecht. Fordert Bauch, Hüfte und Trizeps. | Holds your legs level while you support yourself. It works your abs, hips and triceps.
Fang mit angezogenen Knien an und streck dann ein Bein nach dem anderen. | Start with your knees tucked, then straighten one leg at a time.
Stütz dich mit gestreckten Armen auf Boden oder Griffe. | Support yourself on the floor or handles with straight arms.
Drück die Schultern nach unten und heb die gestreckten Beine. | Push your shoulders down and lift your straight legs.
Halte die Beine waagerecht. | Hold your legs level.

handstand
handstand
-
Kopfüber auf den Händen stehen. Trainiert Schultern und Körperspannung. | Standing upside down on your hands. It trains your shoulders and body tension.
Üb auch mit dem Bauch zur Wand, dann bleibt der Rücken gerade. | Practice facing the wall too. It keeps your back straight.
Stell die Hände schulterbreit vor eine Wand. | Place your hands shoulder-width apart in front of a wall.
Schwing die Beine hoch, bis die Fersen die Wand berühren. | Kick your legs up until your heels touch the wall.
Drück dich aus den Schultern hoch und halte den Körper gerade. | Push up through your shoulders and keep your body straight.

dead-hang
dead hang
stange
Hängen an der Stange. Trainiert den Griff und dehnt den Rücken. | Hanging from a bar. It trains your grip and stretches your back.
Schaffst du eine Minute, häng dir ein Gewicht an. | Once you can hang for a minute, add some weight.
Greif die Stange schulterbreit. | Grip the bar shoulder-width apart.
Lass dich mit gestreckten Armen hängen. | Hang with straight arms.
Zieh die Schultern leicht nach unten und halte. | Pull your shoulders down slightly and hold.

wandsitz
wall sit
-
Sitzen ohne Stuhl. Die Oberschenkel halten dich die ganze Zeit. | Sitting without a chair. Your thighs hold you the whole time.
Atme weiter, auch wenn es brennt. | Keep breathing, even when it burns.
Lehn dich mit dem Rücken an eine Wand. | Lean your back against a wall.
Rutsch nach unten, bis die Knie im rechten Winkel sind. | Slide down until your knees are at a right angle.
Halte die Position, die Hände bleiben von den Beinen weg. | Hold the position with your hands off your legs.

kb-swings
swing
-
Schwingt das Gewicht mit der Kraft der Hüfte. Trainiert Po, Beinrückseite und Ausdauer. | Swings the weight with the power of your hips. It trains your glutes, hamstrings and stamina.
Es ist eine Bewegung der Hüfte, keine Kniebeuge. | It’s a hip movement, not a squat.
Stell dich schulterbreit hin, die Kettlebell steht vor dir. | Stand shoulder-width apart with the kettlebell in front of you.
Schwing sie zwischen den Beinen nach hinten, der Rücken bleibt gerade. | Swing it back between your legs, keeping your back flat.
Schieb die Hüfte schnell nach vorn, die Kettlebell fliegt auf Brusthöhe. | Snap your hips forward so the kettlebell floats to chest height.
Die Arme heben nicht mit. | Don’t lift with your arms.

turkish-get-up
get.?up
-
Aufstehen mit einem Gewicht über dem Kopf. Fordert Schultern, Bauch und Gleichgewicht. | Standing up with a weight overhead. It challenges your shoulders, abs and balance.
Üb den Ablauf zuerst ohne Gewicht. | Practice the sequence without weight first.
Leg dich auf den Rücken und halte die Kettlebell mit gestrecktem Arm über dir. | Lie on your back and hold the kettlebell above you with a straight arm.
Komm über Ellbogen und Hand zum Sitzen, dann über das Knie zum Stehen. | Rise through elbow and hand to sitting, then through the knee to standing.
Schau dabei immer zur Kettlebell und geh denselben Weg zurück. | Keep your eyes on the kettlebell and return the same way.

power-clean hang-clean clean-and-jerk kb-clean-press
clean|kettlebell.*jerk
-
Bringt das Gewicht in einem schnellen Zug auf die Schultern. Trainiert Kraft und Schnelligkeit. | Brings the weight to your shoulders in one fast pull. It trains strength and speed.
Lass dir die Technik am Anfang zeigen und fang leicht an. | Have someone show you the technique and start light.
Greif das Gewicht mit geradem Rücken wie beim Kreuzheben. | Grip the weight with a flat back as in a deadlift.
Zieh es schnell hoch, die Hüfte streckt sich kräftig. | Pull it up fast with a powerful hip extension.
Fang es auf den Schultern, die Ellbogen zeigen nach vorn. | Catch it on your shoulders with your elbows forward.
Beim Stoßen oder Drücken bringst du es danach über den Kopf. | For a jerk or press, then drive it overhead.

snatch kb-snatch
snatch
-
Bringt das Gewicht in einem einzigen Zug über den Kopf. Braucht Technik, Kraft und Beweglichkeit. | Brings the weight overhead in a single pull. It takes technique, strength and mobility.
Lass dir die Technik am Anfang zeigen. | Have someone show you the technique first.
Greif das Gewicht mit geradem Rücken. | Grip the weight with a flat back.
Zieh es in einem Zug nah am Körper nach oben. | Pull it up close to your body in one motion.
Fang es mit gestreckten Armen über dem Kopf. | Catch it overhead with straight arms.
Lern die Bewegung zuerst mit wenig Gewicht. | Learn the movement with light weight first.

farmers-walk
farmer|carry
-
Schwere Gewichte tragen. Trainiert Griff, Nacken und den ganzen Rumpf. | Carrying heavy weights. It trains your grip, traps and whole core.
Schau nach vorn und geh lieber kurz und schwer. | Look ahead and keep it short and heavy.
Heb die Gewichte mit geradem Rücken an. | Pick up the weights with a flat back.
Geh mit kleinen Schritten, Schultern tief und Bauch fest. | Walk with small steps, shoulders down and abs tight.
Stell sie kontrolliert wieder ab. | Put them down under control.

man-makers devil-press burpees
burpee|man maker|devil press
-
Liegestütz, Hocke und Aufstehen am Stück. Fordert den ganzen Körper und den Puls. | A push-up, a squat and standing up in one go. It challenges your whole body and your heart.
Zu anstrengend? Steig mit den Füßen zurück, statt zu springen. | Too hard? Step your feet back instead of jumping.
Geh in die Hocke und spring in den Liegestütz. | Squat down and jump into a push-up position.
Senk die Brust zum Boden und drück dich hoch. | Lower your chest to the floor and push up.
Spring mit den Füßen nach vorn und richte dich kräftig auf. | Jump your feet forward and drive up.

sled-push
sled push|prowler
-
Du schiebst einen Schlitten über den Boden. Trainiert Beine und Ausdauer, mit wenig Muskelkater. | You push a sled across the floor. It trains your legs and stamina without much soreness.
Mach kurze, kräftige Schritte und halte die Arme fest. | Take short, strong steps and keep your arms firm.
Greif die Stangen und lehn dich mit geradem Rücken nach vorn. | Grab the poles and lean forward with a flat back.
Drück den Schlitten mit kurzen, kräftigen Schritten. | Push the sled with short, powerful steps.
Halte den Bauch fest und den Kopf in Verlängerung des Rückens. | Keep your abs tight and your head in line with your back.

@bauch
heel touch
-
Kleine Bewegungen zur Seite im Crunch. Trainiert den seitlichen Bauch. | Small movements to the side in a crunch. They train the sides of your abs.
Halte die Schultern die ganze Zeit vom Boden weg. | Keep your shoulders off the floor the whole time.
Leg dich auf den Rücken, die Füße stehen nah am Po. | Lie on your back with your feet close to your hips.
Heb die Schultern leicht an, die Arme liegen neben dem Körper. | Lift your shoulders slightly with your arms beside your body.
Beug dich zur Seite und tipp abwechselnd an die Fersen. | Bend to the side and touch your heels in turn.

@bauch
incline shoulder raise
bank
Du schiebst nur die Schultern nach vorn. Das trainiert den Sägemuskel an den Rippen. | You only push your shoulders forward. It trains the serratus muscle on your ribs.
Der Weg ist kurz. Halte oben eine Sekunde. | The range is short. Hold for a second at the top.
Leg dich auf eine schräge Bank und halte das Gewicht mit gestreckten Armen über der Brust. | Lie on an incline bench and hold the weight above your chest with straight arms.
Schieb die Schultern nach oben, die Arme bleiben gestreckt. | Push your shoulders up and keep your arms straight.
Lass die Schulterblätter langsam wieder zusammen. | Let your shoulder blades come back together slowly.

schulterblatt-liegestuetze
scapula push
-
Ein Liegestütz nur mit den Schulterblättern. Trainiert den Sägemuskel und macht die Schultern stabil. | A push-up with just your shoulder blades. It trains the serratus and makes your shoulders stable.
Zu schwer? Stell die Hände erhöht oder geh auf die Knie. | Too hard? Raise your hands or go on your knees.
Geh in den Liegestütz, die Arme sind gestreckt. | Get into a push-up position with straight arms.
Lass die Brust sinken, bis sich die Schulterblätter nähern. | Let your chest sink until your shoulder blades come together.
Drück den oberen Rücken nach oben, ohne die Arme zu beugen. | Push your upper back up without bending your arms.

@nacken
scapula dips
bank
Dips nur mit den Schultern. Trainiert den unteren Trapezmuskel. | Dips with just your shoulders. They train your lower traps.
Die Ellbogen bleiben die ganze Zeit gestreckt. | Keep your elbows straight the whole time.
Stütz dich hinter dir mit gestreckten Armen auf eine Bank. | Support yourself on a bench behind you with straight arms.
Lass den Körper zwischen den Schultern sinken. | Let your body sink between your shoulders.
Drück die Schultern nach unten und schieb dich wieder hoch. | Push your shoulders down and lift yourself back up.

@bauch
barbell side bent
-
Seitbeugen mit der Stange. Trainiert den seitlichen Bauch. | Side bends with a bar. They train the sides of your abs.
Nimm wenig Gewicht und beug dich nicht nach vorn. | Go light and don’t lean forward.
Leg die Stange auf den oberen Rücken. | Rest the bar on your upper back.
Beug dich langsam zur Seite, die Hüfte bleibt ruhig. | Bend slowly to the side and keep your hips still.
Richte dich auf und wechsle die Seite. | Straighten up and switch sides.

@bauch
bottoms-up|leg pull in
-
Du ziehst die Beine zur Brust. Fordert vor allem den unteren Bauch. | You pull your legs to your chest. It mainly works your lower abs.
Lass den unteren Rücken unten, wenn du die Beine streckst. | Keep your lower back down as you straighten your legs.
Leg dich auf den Rücken, die Beine sind gestreckt. | Lie on your back with your legs straight.
Zieh die Knie zur Brust und roll das Becken leicht ein. | Pull your knees to your chest and curl your hips slightly.
Streck die Beine langsam wieder, ohne sie abzulegen. | Straighten your legs slowly without putting them down.

@bauch
hip raise
-
Der Bauch hebt die Hüfte vom Boden. Fordert vor allem den unteren Bauch. | Your abs lift your hips off the floor. It mainly works your lower abs.
Die Bewegung ist klein. Halte oben kurz an. | The movement is small. Pause briefly at the top.
Leg dich auf den Rücken, die Beine zeigen nach oben. | Lie on your back with your legs pointing up.
Roll das Becken ein und heb die Hüfte an. | Curl your pelvis and lift your hips.
Senk sie langsam ab, ohne Schwung zu holen. | Lower them slowly without using momentum.

@bauch
windshield wiper
-
Die Beine schwenken wie Scheibenwischer. Trainiert den ganzen Bauch, vor allem die Seiten. | Your legs move like windshield wipers. It trains all of your abs, especially the sides.
Zu schwer? Beug die Knie. | Too hard? Bend your knees.
Leg dich auf den Rücken und halte dich hinter dem Kopf fest, auch an einem Partner. | Lie on your back and hold on behind your head, for example to a partner.
Heb die gestreckten Beine senkrecht an. | Lift your straight legs until they point up.
Senk sie langsam zur Seite, heb sie zurück und wechsle. | Lower them slowly to one side, lift them back and switch.

@bauch
butt-ups
-
Aus dem Unterarmstütz schiebst du die Hüfte hoch. Trainiert den ganzen Bauch. | From a forearm plank you push your hips up. It trains all of your abs.
Lass die Hüfte unten nicht durchhängen. | Don’t let your hips sag at the bottom.
Stütz dich auf Unterarme und Zehen, der Körper bildet eine Linie. | Support yourself on your forearms and toes with your body in a line.
Schieb den Po nach oben und zieh den Bauch zusammen. | Push your hips up and squeeze your abs.
Senk die Hüfte langsam zurück in die Linie. | Lower your hips slowly back into line.

@bauch
cable standing lift
-
Du ziehst das Kabel schräg nach oben. Trainiert den seitlichen Bauch. | You pull the cable up at an angle. It trains the sides of your abs.
Die Arme bleiben fast gestreckt, die Drehung kommt aus dem Rumpf. | Keep your arms almost straight and turn from your core.
Stell die Rolle nach unten und stell dich seitlich daneben. | Set the pulley low and stand side-on to it.
Greif mit beiden Händen und zieh schräg nach oben zur anderen Seite. | Grip with both hands and pull up at an angle to the other side.
Geh langsam zurück und wechsle nach dem Satz die Seite. | Return slowly and switch sides after the set.

@bauch
lean planche
-
Ein Liegestütz mit Vorlage. Die Vorstufe zur Planche. | A push-up position leaning forward. The first step to a planche.
Wärm die Handgelenke vorher auf. | Warm up your wrists first.
Geh in den Liegestütz, die Finger zeigen leicht nach außen. | Get into a push-up position with your fingers pointing slightly outward.
Lehn dich mit gestreckten Armen nach vorn, bis die Schultern vor den Händen sind. | Lean forward with straight arms until your shoulders are in front of your hands.
Halte die Spannung und geh langsam zurück. | Hold the tension and move back slowly.

@bauch @ruecken
planche|maltese
-
Du hältst den ganzen Körper waagerecht in der Luft. Eine der schwersten Übungen mit dem eigenen Gewicht. | You hold your whole body level in the air. One of the hardest bodyweight exercises.
Fang mit angezogenen Knien an und streck die Beine erst nach und nach. | Start with your knees tucked and straighten your legs little by little.
Spann Bauch, Po und Schultern fest an. | Tighten your abs, glutes and shoulders.
Geh langsam in die Position, die Arme bleiben gestreckt. | Move slowly into position with straight arms.
Halte den Körper in einer Linie, aber nur, solange es sauber bleibt. | Hold your body in a line, but only as long as your form is clean.

@bauch
gorilla chin
stange
Ein Klimmzug mit angezogenen Knien. Trainiert Bauch und Rücken. | A pull-up with your knees tucked. It trains your abs and back.
Schaffst du noch keinen Klimmzug, zieh nur die Knie an. | If you can’t do a pull-up yet, just pull up your knees.
Häng dich im Untergriff an die Stange. | Hang from the bar with your palms facing you.
Zieh dich hoch und gleichzeitig die Knie zur Brust. | Pull yourself up and bring your knees to your chest at the same time.
Lass dich langsam wieder ab. | Lower yourself slowly.

@bauch
inchworm
-
Du läufst mit den Händen in den Liegestütz. Fordert Bauch und Schultern und dehnt die Beinrückseite. | You walk your hands out into a push-up position. It works your abs and shoulders and stretches your hamstrings.
Beug die Knie leicht, wenn es hinten zieht. | Bend your knees slightly if the back of your legs feels tight.
Beug dich vor und setz die Hände auf den Boden. | Bend forward and put your hands on the floor.
Lauf mit den Händen nach vorn bis in den Liegestütz. | Walk your hands forward into a push-up position.
Lauf mit den Füßen zu den Händen und richte dich auf. | Walk your feet to your hands and stand up.

@bauch
windmill|bent press
-
Du beugst dich zur Seite, das Gewicht bleibt über dem Kopf. Trainiert seitlichen Bauch und Schultern. | You bend to the side while the weight stays overhead. It trains the sides of your abs and your shoulders.
Üb den Ablauf zuerst ohne Gewicht. | Practice the movement without weight first.
Halte die Kettlebell mit gestrecktem Arm über dem Kopf. | Hold the kettlebell overhead with a straight arm.
Schieb die Hüfte zur Seite und beug dich, die freie Hand geht zum Fuß. | Push your hips to the side and bend, moving your free hand toward your foot.
Schau dabei zur Kettlebell und richte dich langsam wieder auf. | Keep your eyes on the kettlebell and straighten up slowly.

@bauch
figure 8
-
Die Kettlebell wandert in einer Acht um die Beine. Fordert Bauch, Rücken und Griff. | The kettlebell travels around your legs in a figure eight. It works your abs, back and grip.
Fang langsam an und wechsle nach der Hälfte die Richtung. | Start slowly and change direction halfway through.
Stell dich breit hin und beug dich mit geradem Rücken vor. | Stand wide and lean forward with a flat back.
Reich die Kettlebell zwischen den Beinen von Hand zu Hand. | Pass the kettlebell from hand to hand between your legs.
Führ sie außen herum und wieder durch, sodass eine Acht entsteht. | Bring it around the outside and through again to draw a figure eight.

@bauch
lunge with twist
-
Ein Ausfallschritt mit Drehung. Trainiert die Beine und den seitlichen Bauch. | A lunge with a twist. It trains your legs and the sides of your abs.
Das vordere Knie bleibt beim Drehen ruhig. | Keep your front knee still as you twist.
Mach einen großen Schritt nach vorn und senk dich ab. | Take a big step forward and lower yourself.
Dreh den Oberkörper über das vordere Bein. | Turn your upper body over your front leg.
Dreh zurück, drück dich hoch und wechsle das Bein. | Turn back, push up and switch legs.

@bauch @unterer-ruecken
^(standing )?pelvic tilt$
-
Eine kleine Bewegung, die den unteren Rücken lockert und den tiefen Bauch anspannt. | A small movement that loosens your lower back and engages your deep abs.
Atme aus, wenn du das Becken kippst. | Breathe out as you tilt your pelvis.
Leg dich auf den Rücken oder stell dich locker hin. | Lie on your back or stand relaxed.
Kipp das Becken nach hinten, bis der untere Rücken flach wird. | Tilt your pelvis back until your lower back flattens.
Halte kurz und lass wieder locker. | Hold briefly and relax again.

@bauch
overhead reach
-
Ein Schritt zurück mit gestreckten Armen. Öffnet Hüfte und Brust. | A step back with your arms stretched up. It opens your hips and chest.
Spann den Bauch an, damit du nicht ins Hohlkreuz gehst. | Tighten your abs so your back doesn’t arch.
Stell dich aufrecht hin. | Stand upright.
Mach einen Schritt zurück und streck beide Arme nach oben. | Take a step back and reach up with both arms.
Komm zurück und wechsle das Bein. | Come back and switch legs.

@bauch
shoulder tap
-
Im Liegestütz tippst du an die Schultern. Der Bauch hält dich dabei ruhig. | You tap your shoulders in a push-up position while your abs keep you still.
Je enger die Füße stehen, desto schwerer wird es. | The closer your feet, the harder it gets.
Geh in den Liegestütz, die Füße stehen breit. | Get into a push-up position with your feet wide.
Tipp mit einer Hand an die andere Schulter. | Tap your opposite shoulder with one hand.
Setz sie ab und wechsle, die Hüfte bleibt ruhig. | Put it down and switch, keeping your hips still.

@bauch
sledge hammer
-
Mit dem Hammer auf einen Reifen schlagen. Trainiert Bauch, Rücken und Ausdauer. | Hitting a tire with a hammer. It trains your abs, back and stamina.
Halte den Hammer gut fest, er springt zurück. | Hold the hammer tightly. It bounces back.
Stell dich vor den Reifen und greif den Hammer mit beiden Händen. | Stand in front of the tire and grip the hammer with both hands.
Hol über die Schulter aus und schlag kräftig auf den Reifen. | Swing over your shoulder and hit the tire hard.
Lass die obere Hand dabei nach unten rutschen und wechsle regelmäßig die Seite. | Let your top hand slide down as you swing and switch sides regularly.

@bauch
spell caster
-
Du schwingst die Hanteln von einer Seite zur anderen. Trainiert den seitlichen Bauch und die Schultern. | You swing the dumbbells from one side to the other. It trains the sides of your abs and your shoulders.
Nimm leichte Hanteln. | Use light dumbbells.
Stell dich breit hin und halte die Hanteln neben einer Hüfte. | Stand wide and hold the dumbbells beside one hip.
Dreh dich und schwing sie mit gestreckten Armen vor den Körper. | Turn and swing them up in front of you with straight arms.
Senk sie zur anderen Hüfte und wiederhole. | Lower them to the other hip and repeat.

@bauch
spine twist
-
Drehungen im Sitzen, ganz ohne Gewicht. Sie lockern den Rücken und trainieren den seitlichen Bauch. | Seated twists without any weight. They loosen your back and train the sides of your abs.
Bleib beim Drehen lang im Rücken. | Keep your back long as you twist.
Setz dich aufrecht hin, die Beine sind gestreckt. | Sit upright with your legs straight.
Verschränk die Arme vor der Brust. | Cross your arms in front of your chest.
Dreh den Oberkörper langsam zu einer Seite, dann zur anderen. | Turn your upper body slowly to one side, then to the other.

@gesaess
lying twist
-
Du senkst die Knie im Liegen zur Seite. Lockert den unteren Rücken und trainiert den seitlichen Bauch. | You lower your knees to the side while lying down. It loosens your lower back and trains the sides of your abs.
Beide Schultern bleiben am Boden. | Keep both shoulders on the floor.
Leg dich auf den Rücken, die Arme liegen zur Seite. | Lie on your back with your arms out to the sides.
Heb die gebeugten Beine an. | Lift your bent legs.
Senk die Knie langsam zu einer Seite, komm zurück und wechsle. | Lower your knees slowly to one side, come back and switch.

@bauch
v-sit on floor
-
Du hältst die gestreckten Beine steil vor dem Körper. Eine sehr schwere Übung aus dem Turnen. | You hold your straight legs up in front of your body. A very hard gymnastics exercise.
Üb zuerst den L-Sitz. | Practice the L-sit first.
Setz dich hin und stütz die Hände neben der Hüfte auf. | Sit down and place your hands beside your hips.
Drück dich hoch und heb die gestreckten Beine. | Push yourself up and lift your straight legs.
Zieh sie so nah wie möglich zum Oberkörper und halte. | Pull them as close to your body as you can and hold.

@beinbeuger
assisted prone hamstring
-
Beinbeugen gegen den Widerstand eines Partners. | A leg curl against the resistance of a partner.
Sag deinem Partner, wie stark der Druck sein soll. | Tell your partner how hard to push.
Leg dich auf den Bauch, dein Partner hält einen Fuß. | Lie face down while your partner holds one foot.
Zieh die Ferse gegen den Widerstand zum Po. | Pull your heel toward your hips against the resistance.
Streck das Bein langsam wieder und wechsle nach dem Satz die Seite. | Straighten your leg slowly and switch sides after the set.

@beinbeuger @gesaess
kick out sit|march sit
-
Ein Wandsitz, bei dem du die Beine im Wechsel hebst. Trainiert die Oberschenkel. | A wall sit where you lift your legs in turn. It trains your thighs.
Geh weniger tief, wenn es zu schwer ist. | Don’t go as low if it is too hard.
Lehn dich an eine Wand und rutsch nach unten, bis die Knie im rechten Winkel sind. | Lean against a wall and slide down until your knees are at a right angle.
Heb ein Knie an oder streck das Bein nach vorn. | Lift one knee or straighten that leg to the front.
Setz den Fuß ab und wechsle, der Rücken bleibt an der Wand. | Put your foot down and switch, keeping your back against the wall.

@beinbeuger
lying dumbbell leg curl
bank
Beinbeugen mit einer Hantel zwischen den Füßen. Trainiert die Beinrückseite. | A leg curl with a dumbbell between your feet. It trains your hamstrings.
Lass dir die Hantel geben und fang leicht an. | Have someone hand you the dumbbell and start light.
Leg dich mit dem Bauch auf die Bank, die Knie sind an der Kante. | Lie face down on the bench with your knees at the edge.
Klemm die Hantel zwischen die Füße. | Squeeze the dumbbell between your feet.
Zieh die Fersen zum Po und senk sie langsam. | Pull your heels toward your hips and lower them slowly.

@beinbeuger
platform slide
-
Du ziehst die Ferse über den Boden heran. Trainiert die Beinrückseite. | You pull your heel in across the floor. It trains your hamstrings.
Heb die Hüfte an, dann wird es schwerer. | Lift your hips to make it harder.
Leg dich auf den Rücken, eine Ferse liegt auf einem Gleiter oder Handtuch. | Lie on your back with one heel on a slider or a towel.
Zieh die Ferse langsam zum Po. | Pull your heel slowly toward your hips.
Schieb sie wieder weg und wechsle nach dem Satz das Bein. | Slide it back out and switch legs after the set.

@brust
floor fly
-
Flys im Liegestütz mit zwei Stangen, die nach außen rollen. Trainiert Brust und Bauch. | Flys in a push-up position with two bars that roll outward. They train your chest and abs.
Sehr schwer. Fang auf den Knien an. | Very hard. Start on your knees.
Stütz dich im Liegestütz auf zwei Langhanteln mit runden Scheiben. | Get into a push-up position on two barbells with round plates.
Roll sie langsam nach außen, die Brust sinkt ab. | Roll them outward slowly as your chest sinks.
Zieh sie wieder unter den Schultern zusammen. | Pull them back together under your shoulders.

@brust @trizeps
hands bike|ski ergometer
-
Ausdauertraining, bei dem vor allem der Oberkörper arbeitet. | Cardio that mainly works your upper body.
Wechsle zwischen kurzen schnellen und lockeren Abschnitten. | Alternate between short fast and easy intervals.
Stell das Gerät auf deine Größe ein und fang locker an. | Set the machine to your size and start easy.
Zieh und drück gleichmäßig, der Rücken bleibt gerade. | Pull and push evenly and keep your back straight.
Werde am Ende wieder langsamer. | Slow down again at the end.

@brust
chest squeeze
-
Du drückst die Hände gegeneinander. Spannt die Brust an, ganz ohne Gerät. | You press your hands together. It works your chest without any equipment.
Lass die Schultern unten. | Keep your shoulders down.
Leg die Handflächen vor der Brust aneinander. | Put your palms together in front of your chest.
Drück sie so fest wie möglich zusammen. | Press them together as hard as you can.
Halte 10 bis 20 Sekunden und atme weiter. | Hold for 10 to 20 seconds and keep breathing.

@brust
isometric wipers
-
Im tiefen Liegestütz schiebst du dich von Seite zu Seite. Trainiert Brust und Trizeps. | You shift from side to side at the bottom of a push-up. It trains your chest and triceps.
Zu schwer? Geh auf die Knie. | Too hard? Go on your knees.
Geh in den Liegestütz, die Hände sind weit auseinander. | Get into a push-up position with your hands wide.
Senk dich ab und verlager das Gewicht auf einen Arm. | Lower yourself and shift your weight onto one arm.
Schieb dich zur anderen Seite, ohne hochzukommen. | Shift to the other side without coming up.

@brust
push and pull bodyweight
-
Du führst die Arme vor der Brust zusammen und wieder nach hinten. Wärmt Brust und Schultern auf. | You bring your arms together in front of your chest and back again. It warms up your chest and shoulders.
Gut vor dem Bankdrücken. | Great before bench pressing.
Streck die Arme auf Schulterhöhe zur Seite. | Stretch your arms out to the sides at shoulder height.
Führ sie vor der Brust zusammen. | Bring them together in front of your chest.
Zieh sie weit zurück, bis sich die Schulterblätter nähern. | Pull them back until your shoulder blades come together.

@brust
\\broller\\b
-
Du stützt dich auf die Arme und rollst mit den Beinen vor und zurück. Trainiert Brust und Schultern. | You support yourself on your arms and roll back and forth on your legs. It trains your chest and shoulders.
Drück die Schultern weg von den Ohren. | Push your shoulders away from your ears.
Setz dich hin, die Beine liegen auf der Rolle, die Hände stützen hinter dir. | Sit down with your legs on the roller and your hands behind you.
Heb den Po leicht an und schieb die Hüfte nach vorn. | Lift your hips slightly and push them forward.
Roll langsam zurück, die Arme bleiben gestreckt. | Roll back slowly and keep your arms straight.

@brust
svend press
-
Du drückst eine Scheibe zwischen den Händen nach vorn. Die Brust bleibt die ganze Zeit angespannt. | You push a plate forward between your hands. Your chest stays tight the whole time.
Eine leichte Scheibe reicht, der Druck macht die Arbeit. | A light plate is enough. The squeeze does the work.
Klemm die Scheibe vor der Brust zwischen die Handflächen. | Squeeze the plate between your palms in front of your chest.
Drück die Hände fest zusammen und streck die Arme nach vorn. | Press your hands together and straighten your arms forward.
Zieh sie langsam zurück, ohne den Druck zu verlieren. | Pull them back slowly without losing the pressure.

@ganzkoerper
back and forth step|ski step|knee bends|high knee
-
Schnelle Schritte, die den Puls hochbringen. | Quick steps that get your heart rate up.
30 bis 60 Sekunden am Stück reichen zum Aufwärmen. | 30 to 60 seconds at a time is enough for a warm-up.
Geh leicht in die Knie und spann den Bauch an. | Bend your knees slightly and tighten your abs.
Beweg die Beine im Wechsel, die Arme arbeiten mit. | Move your legs in turn and use your arms too.
Halte ein gleichmäßiges Tempo und atme ruhig. | Keep an even pace and breathe calmly.

@ganzkoerper
swing 360
stange
Eine volle Umdrehung an der Stange aus dem Turnen. Nur für Geübte. | A full swing around the bar from gymnastics. For advanced athletes only.
Üb das nur mit Matten und jemandem, der dich sichert. | Only practice this with mats and a spotter.
Häng dich mit festem Griff an die Stange. | Hang from the bar with a firm grip.
Hol mit gestrecktem Körper Schwung. | Build up a swing with your body straight.
Schwing dich ganz um die Stange herum. | Swing all the way around the bar.

@gesaess
hip internal rotation
-
Dreht das Bein in der Hüfte nach innen. Kräftigt die kleinen Muskeln, die die Hüfte führen. | Turns your leg inward at the hip. It strengthens the small muscles that guide your hip.
Nimm ein leichtes Band. Die Bewegung ist klein. | Use a light band. The movement is small.
Mach das Band am Fuß fest und beug das Knie im rechten Winkel. | Attach the band to your foot and bend your knee to a right angle.
Dreh den Fuß gegen den Zug nach außen, das Knie bleibt an seinem Platz. | Turn your foot outward against the pull while your knee stays in place.
Geh langsam zurück und wechsle nach dem Satz die Seite. | Return slowly and switch sides after the set.

@gesaess
(barbell|smith) hack squat
-
Kniebeugen mit der Stange hinter den Beinen. Trainiert Oberschenkel und Po. | Squats with the bar behind your legs. They train your thighs and glutes.
Leg kleine Scheiben unter die Fersen, wenn sie abheben. | Put small plates under your heels if they lift off.
Stell dich vor die Stange und greif sie hinter den Beinen. | Stand in front of the bar and grip it behind your legs.
Drück dich mit geradem Rücken hoch, bis du aufrecht stehst. | Push up with a flat back until you stand upright.
Senk die Stange langsam hinter den Beinen ab. | Lower the bar slowly behind your legs.

@gesaess
flutter kicks
bank
Du hebst die Beine in Bauchlage im Wechsel. Trainiert Po und unteren Rücken. | You lift your legs in turn while lying face down. It trains your glutes and lower back.
Spann den Po an und halte die Bewegung klein. | Squeeze your glutes and keep the movement small.
Leg dich mit dem Bauch auf eine Bank, die Hüfte liegt an der Kante. | Lie face down on a bench with your hips at the edge.
Halte dich fest und streck die Beine. | Hold on and straighten your legs.
Heb und senk sie im Wechsel, ohne sie abzulegen. | Lift and lower them in turn without putting them down.

@gesaess
frankenstein squat
-
Eine Frontkniebeuge mit ausgestreckten Armen. So lernst du, die Stange richtig auf den Schultern zu tragen. | A front squat with your arms stretched out. It teaches you to carry the bar on your shoulders.
Nimm wenig Gewicht. Kippst du nach vorn, rollt die Stange weg. | Go light. If you tip forward, the bar rolls off.
Leg die Stange vorn auf die Schultern und streck die Arme nach vorn. | Rest the bar on the front of your shoulders and stretch your arms forward.
Geh mit aufrechtem Oberkörper in die Hocke. | Squat down with your torso upright.
Drück dich hoch, die Arme bleiben waagerecht. | Push back up and keep your arms level.

@gesaess
monster walk
-
Breite Schritte mit einem Band um die Beine. Trainiert den seitlichen Po. | Wide steps with a band around your legs. They train the side of your glutes.
Lass die Knie nicht nach innen kippen. | Don’t let your knees cave in.
Leg das Band um die Knöchel und geh leicht in die Knie. | Put the band around your ankles and bend your knees slightly.
Mach breite Schritte nach vorn oder zur Seite. | Take wide steps forward or to the side.
Halte das Band die ganze Zeit gespannt. | Keep the band tight the whole time.

@gesaess
(outside|inside) leg kick
-
Ein Liegestütz mit Drehung und gestrecktem Bein. Fordert Brust, Po und Bauch. | A push-up with a twist and a leg kick. It works your chest, glutes and abs.
Lern zuerst den normalen Liegestütz sauber. | Learn a clean regular push-up first.
Mach einen Liegestütz. | Do a push-up.
Dreh dich oben zur Seite und streck ein Bein aus. | At the top, turn to the side and kick one leg out.
Dreh dich zurück und wechsle nach jeder Wiederholung die Seite. | Turn back and switch sides after every rep.

@gesaess
pike-to-cobra
-
Ein fließender Wechsel zwischen hoher Hüfte und gestreckter Brust. Kräftigt die Schultern und lockert den Rücken. | A smooth flow between high hips and an open chest. It strengthens your shoulders and loosens your back.
Beweg dich langsam und ohne Pause. | Move slowly and without a break.
Geh in den Liegestütz und schieb den Po hoch. | Get into a push-up position and push your hips up.
Senk dich ab und schieb die Brust nah am Boden nach vorn. | Lower yourself and slide your chest forward close to the floor.
Streck die Arme, bis die Brust nach vorn zeigt, und geh zurück. | Straighten your arms until your chest faces forward, then go back.

@gesaess
side.*hip abduction
-
Du hebst in Seitlage das obere Bein. Trainiert den seitlichen Po. | You lift your top leg while lying on your side. It trains the side of your glutes.
Die Fußspitze zeigt nach vorn, nicht nach oben. | Point your toes forward, not up.
Leg dich auf die Seite. Schwerer wird es im Seitstütz. | Lie on your side. A side plank makes it harder.
Heb das obere Bein gestreckt an. | Lift your top leg while keeping it straight.
Senk es langsam und wechsle nach dem Satz die Seite. | Lower it slowly and switch sides after the set.

abduktion-stehend @gesaess
outer hip abductor
-
Du hebst das gestreckte Bein im Stehen zur Seite. Trainiert den seitlichen Po. | You lift your straight leg to the side while standing. It trains the side of your glutes.
Der Oberkörper bleibt gerade. | Keep your upper body straight.
Stell dich aufrecht hin und halte dich fest, wenn du willst. | Stand upright and hold on to something if you like.
Heb ein Bein gestreckt zur Seite. | Lift one straight leg to the side.
Senk es langsam und wechsle nach dem Satz die Seite. | Lower it slowly and switch sides after the set.

@gesaess
tire flip
-
Einen schweren Reifen umwerfen. Fordert Beine, Rücken und den ganzen Körper. | Flipping a heavy tire. It challenges your legs, back and whole body.
Heb mit den Beinen, nicht mit dem Rücken. | Lift with your legs, not your back.
Geh tief in die Hocke und greif unter den Reifen. | Squat down low and grip under the tire.
Drück dich mit den Beinen hoch, die Brust liegt am Reifen. | Push up with your legs and keep your chest against the tire.
Dreh die Hände um und stoß ihn nach vorn um. | Turn your hands around and push it over.

@nacken
sumo high pull
-
Aus breitem Stand ziehst du die Kettlebell bis zur Brust. Trainiert Beine, Nacken und Schultern. | From a wide stance you pull the kettlebell to your chest. It trains your legs, traps and shoulders.
Der Schwung kommt aus den Beinen. | The power comes from your legs.
Stell dich breit über die Kettlebell und greif sie mit beiden Händen. | Stand wide over the kettlebell and grip it with both hands.
Drück dich mit den Beinen kräftig hoch. | Push up hard with your legs.
Zieh sie bis zur Brust, die Ellbogen sind höher als die Hände. | Pull it to your chest with your elbows higher than your hands.

@quadrizeps
balance board
-
Du hältst dich auf einem wackligen Brett. Trainiert Beine und Gleichgewicht. | You balance on a wobbly board. It trains your legs and your balance.
Fang neben einer Wand an. | Start next to a wall.
Stell die Füße schulterbreit auf das Brett. | Place your feet shoulder width apart on the board.
Geh leicht in die Knie und spann den Bauch an. | Bend your knees slightly and tighten your abs.
Halte das Brett möglichst waagerecht. | Keep the board as level as you can.

@quadrizeps
barbell bench squat
bank
Kniebeugen bis auf eine Bank. So triffst du immer dieselbe Tiefe. | Squats down to a bench. You hit the same depth every time.
Lass dich nicht auf die Bank fallen. | Don’t drop onto the bench.
Leg die Stange auf den oberen Rücken, die Bank steht hinter dir. | Rest the bar on your upper back with the bench behind you.
Geh langsam in die Hocke, bis du die Bank berührst. | Squat down slowly until you touch the bench.
Drück dich hoch, ohne dich ganz abzusetzen. | Push back up without sitting down fully.

@quadrizeps
overhead squat
-
Kniebeugen mit der Stange über dem Kopf. Braucht Kraft, Gleichgewicht und Beweglichkeit. | Squats with the bar overhead. They take strength, balance and mobility.
Üb zuerst mit einem Besenstiel. | Practice with a broomstick first.
Greif die Stange breit und halte sie mit gestreckten Armen über dem Kopf. | Grip the bar wide and hold it overhead with straight arms.
Geh langsam in die Hocke, die Stange bleibt über den Füßen. | Squat down slowly and keep the bar over your feet.
Drück dich über die ganze Fußsohle wieder hoch. | Push back up through your whole foot.

@quadrizeps
squat \\(on knees\\)
-
Du senkst dich auf den Knien ab und richtest dich wieder auf. Trainiert Oberschenkel und Po. | You lower yourself on your knees and come back up. It trains your thighs and glutes.
Leg eine dicke Matte unter die Knie. | Put a thick mat under your knees.
Knie dich hin, die Stange liegt auf dem oberen Rücken. | Kneel down with the bar on your upper back.
Setz dich langsam in Richtung Fersen. | Sit back slowly toward your heels.
Schieb die Hüfte nach vorn, bis du aufrecht kniest. | Push your hips forward until you kneel upright.

@ganzkoerper
squat jerk
-
Du stößt die Stange aus den Beinen über den Kopf. Eine Technik aus dem Gewichtheben. | You drive the bar overhead with your legs. A technique from weightlifting.
Lass dir die Technik am Anfang zeigen. | Have someone show you the technique first.
Halte die Stange auf den Schultern. | Hold the bar on your shoulders.
Geh kurz in die Knie und stoß sie kräftig nach oben. | Dip your knees briefly and drive it up hard.
Tauch schnell darunter und fang sie mit gestreckten Armen. | Drop under it quickly and catch it with straight arms.

@ruecken
cable twisting pull
-
Einarmiges Ziehen mit Drehung. Trainiert den Rücken und den seitlichen Bauch. | A single-arm pull with a twist. It trains your back and the sides of your abs.
Stell die Füße breit, damit du fest stehst. | Place your feet wide to stand firmly.
Greif das Kabel mit einer Hand und geh in einen weiten Schritt. | Grip the cable with one hand and take a long stance.
Zieh den Griff zum Körper und dreh den Oberkörper mit. | Pull the handle to your body and turn your torso with it.
Geh langsam zurück und wechsle nach dem Satz die Seite. | Return slowly and switch sides after the set.

@ruecken
reverse push-up
bank
Du drückst dich mit den Ellbogen von zwei Bänken hoch. Trainiert den oberen Rücken. | You push yourself up from two benches with your elbows. It trains your upper back.
Halte den Körper gerade wie ein Brett. | Keep your body straight as a board.
Leg dich zwischen zwei Bänke und leg die Ellbogen darauf. | Lie between two benches and rest your elbows on them.
Drück die Ellbogen nach unten und heb den Körper an. | Push your elbows down and lift your body.
Senk dich langsam wieder ab. | Lower yourself slowly.

@ruecken
^elevator$
ringe
Kopfüber an den Ringen ziehst du dich hoch. Sehr schwer, nur für Geübte. | You pull yourself up upside down on the rings. Very hard and for advanced athletes only.
Üb nur mit Matte und jemandem, der dich sichert. | Only practice with a mat and a spotter.
Häng dich an die Ringe und dreh dich kopfüber. | Hang from the rings and turn upside down.
Zieh dich mit gestrecktem Körper nach oben. | Pull yourself up with your body straight.
Lass dich langsam wieder ab. | Lower yourself slowly.

@ruecken
london bridge|rope climb
seil
Du ziehst dich an einem Seil hoch. Trainiert Rücken, Bizeps und Griff. | You pull yourself up a rope. It trains your back, biceps and grip.
Rutsch nicht am Seil, das verbrennt die Hände. | Don’t slide down the rope. It burns your hands.
Greif das Seil mit beiden Händen übereinander. | Grip the rope with one hand above the other.
Zieh dich hoch und greif abwechselnd weiter nach oben. | Pull yourself up and reach higher hand over hand.
Klettere genauso kontrolliert wieder hinunter. | Climb back down with the same control.

@ruecken
side-to-side chin
stange
Klimmzüge von einer Hand zur anderen. Jede Seite muss mehr tragen. | Pull-ups from one hand to the other. Each side has to carry more.
Du solltest vorher zehn saubere Klimmzüge schaffen. | You should be able to do ten clean pull-ups first.
Häng dich mit breitem Griff an die Stange. | Hang from the bar with a wide grip.
Zieh dich schräg hoch zu einer Hand. | Pull yourself up toward one hand.
Lass dich langsam ab und wechsle die Seite. | Lower yourself slowly and switch sides.

@ruecken
single-arm against wall
-
Eine Dehnung für den seitlichen Rücken. | A stretch for the side of your back.
Atme ruhig weiter und zieh nicht ruckartig. | Keep breathing and don’t jerk.
Stell dich vor eine Wand und leg den Unterarm weit oben an. | Stand in front of a wall and place your forearm high up on it.
Lehn dich vor, bis du die Dehnung im Rücken spürst. | Lean in until you feel the stretch in your back.
Halte 20 bis 30 Sekunden und wechsle die Seite. | Hold for 20 to 30 seconds and switch sides.

@ruecken
standing archer
-
Drehungen im Stand wie beim Bogenschießen. Lockert Rücken und Brust. | Standing twists like drawing a bow. They loosen your back and chest.
Gut zum Aufwärmen. | Great for warming up.
Streck beide Arme auf Schulterhöhe zu einer Seite. | Stretch both arms to one side at shoulder height.
Zieh einen Arm zurück, als würdest du einen Bogen spannen. | Pull one arm back as if you were drawing a bow.
Dreh den Oberkörper mit und wechsle die Seite. | Turn your upper body with it and switch sides.

@ruecken
skin the cat
ringe
Eine Drehung rückwärts an den Ringen. Kräftigt und dehnt die Schultern. | A backward rotation on the rings. It strengthens and stretches your shoulders.
Häng die Ringe so tief, dass die Füße den Boden erreichen. | Hang the rings low enough for your feet to reach the floor.
Häng dich mit gestreckten Armen an die Ringe. | Hang from the rings with straight arms.
Zieh die Knie an und führ die Beine zwischen den Armen nach hinten. | Tuck your knees and bring your legs back between your arms.
Geh nur so weit, wie die Schultern es zulassen, und dreh zurück. | Only go as far as your shoulders allow and turn back.

@schultern
barbell skier
-
Du hebst die Stange hinter dem Körper an. Trainiert die hinteren Schultern. | You lift the bar behind your body. It trains your rear shoulders.
Nimm wenig Gewicht und hol keinen Schwung. | Go light and don’t swing.
Halte die Stange hinter dem Körper und beug dich mit geradem Rücken vor. | Hold the bar behind you and lean forward with a flat back.
Heb sie mit gestreckten Armen nach hinten oben. | Lift it up and back with straight arms.
Senk sie langsam wieder ab. | Lower it slowly.

@ganzkoerper
battling ropes
-
Wellen mit schweren Seilen. Trainiert Schultern, Arme und Ausdauer. | Waves with heavy ropes. They train your shoulders, arms and stamina.
20 bis 30 Sekunden reichen am Anfang. | 20 to 30 seconds is enough to start with.
Greif beide Enden und geh leicht in die Knie. | Grip both ends and bend your knees slightly.
Schlag die Arme abwechselnd schnell auf und ab. | Whip your arms up and down in turn.
Der Rücken bleibt gerade, der Bauch fest. | Keep your back flat and your abs tight.

@schultern
deltoid rear
bank
Trainiert die hintere Schulter, jede Seite für sich. | Trains your rear shoulder, one side at a time.
Die Brust bleibt auf der Bank. | Keep your chest on the bench.
Leg dich mit dem Bauch auf die Bank, ein Arm hängt nach unten. | Lie face down on the bench with one arm hanging down.
Heb die Hantel mit fast gestrecktem Arm zur Seite. | Lift the dumbbell to the side with your arm almost straight.
Senk sie langsam und wechsle nach dem Satz die Seite. | Lower it slowly and switch sides after the set.

@schultern
around world|round arm
-
Du führst das Gewicht in einem großen Bogen. Trainiert die ganze Schulter. | You move the weight in a big arc. It trains your whole shoulder.
Nimm wenig Gewicht und hol keinen Schwung. | Go light and don’t swing.
Halte das Gewicht vor dem Körper, die Arme sind fast gestreckt. | Hold the weight in front of you with your arms almost straight.
Führ es langsam im Bogen nach oben. | Move it up slowly in an arc.
Geh auf demselben Weg zurück und halte den Bauch fest. | Return the same way and keep your abs tight.

@ganzkoerper
boxing
-
Haken beim Schattenboxen. Fordert Schultern, Bauch und Ausdauer. | Hooks in shadow boxing. They work your shoulders, abs and stamina.
Die Kraft kommt aus der Drehung, nicht aus dem Arm. | The power comes from the turn, not from your arm.
Stell dich in die Boxstellung, die Fäuste schützen das Kinn. | Get into a boxing stance with your fists protecting your chin.
Dreh Hüfte und Schulter und schlag mit gebeugtem Arm zur Seite. | Turn your hips and shoulders and throw the punch with a bent arm.
Zieh die Faust sofort zurück ans Kinn. | Bring your fist straight back to your chin.

@schultern
kneeling step with swing
-
Vom Knien in den Ausfallschritt, die Arme schwingen mit nach oben. Fordert Beine und Schultern. | From kneeling into a lunge while your arms swing up. It works your legs and shoulders.
Leg eine Matte unter die Knie. | Put a mat under your knees.
Knie dich hin und halte das Gewicht vor dem Körper. | Kneel down and hold the weight in front of you.
Stell einen Fuß nach vorn und schwing das Gewicht über den Kopf. | Step one foot forward and swing the weight overhead.
Senk es, knie dich wieder hin und wechsle das Bein. | Lower it, kneel down again and switch legs.

@trizeps @unterarme
body-up|bodyweight kneeling triceps|push up to lower arms
-
Aus dem Unterarmstütz drückst du dich auf die Hände. Trainiert den Trizeps. | From your forearms you push up onto your hands. It trains your triceps.
Auf den Knien wird es leichter. | It gets easier on your knees.
Stütz dich auf die Unterarme, der Körper ist gerade. | Support yourself on your forearms with your body straight.
Drück dich mit beiden Armen hoch, bis sie gestreckt sind. | Push up with both arms until they are straight.
Senk dich langsam auf die Unterarme ab. | Lower yourself slowly onto your forearms.

@trizeps
cable (concentration extension|rear drive)
-
Einarmiges Strecken am Kabel. Trainiert den Trizeps, jede Seite für sich. | A single-arm extension on the cable. It trains your triceps, one side at a time.
Nur der Ellbogen bewegt sich. | Only your elbow moves.
Stell die Rolle nach oben und halte den Oberarm ruhig. | Set the pulley high and keep your upper arm still.
Streck den Unterarm gegen den Zug, bis der Arm gerade ist. | Straighten your forearm against the pull until your arm is straight.
Geh langsam zurück und wechsle nach dem Satz die Seite. | Return slowly and switch sides after the set.

@trizeps
lunge triceps extension
-
Ausfallschritt und Trizepsstrecken in einem. Fordert Beine, Arme und Gleichgewicht. | A lunge and a triceps extension in one. It works your legs, arms and balance.
Lern beide Teile zuerst einzeln. | Learn both parts separately first.
Halte die Hanteln hinter dem Kopf, die Ellbogen zeigen nach oben. | Hold the dumbbells behind your head with your elbows pointing up.
Mach einen großen Schritt nach vorn und senk dich ab. | Take a big step forward and lower yourself.
Streck die Arme nach oben, beug sie wieder und wechsle das Bein. | Straighten your arms up, bend them again and switch legs.

@trizeps
stalder press
-
Aus der Grätsche drückst du dich in den Handstand. Eine schwere Übung aus dem Turnen. | You press from a straddle into a handstand. A hard gymnastics exercise.
Du solltest den Handstand schon frei halten können. | You should already be able to hold a free handstand.
Stütz die Hände zwischen die gegrätschten Beine. | Place your hands between your straddled legs.
Heb die Hüfte und drück dich mit gestreckten Armen hoch. | Lift your hips and press up with straight arms.
Führ die Beine oben zusammen bis in den Handstand. | Bring your legs together at the top into a handstand.

@trizeps
^triceps press$
rack
Trizepsstrecken mit dem eigenen Körpergewicht an einer Stange. | A triceps extension with your own bodyweight on a bar.
Je höher die Stange, desto leichter wird es. | The higher the bar, the easier it gets.
Stütz dich mit gestreckten Armen auf eine hüfthohe Stange und geh mit den Füßen zurück. | Support yourself on a hip-high bar with straight arms and walk your feet back.
Beug nur die Ellbogen, bis der Kopf unter der Stange ist. | Bend only your elbows until your head is below the bar.
Streck die Arme wieder, der Körper bleibt gerade. | Straighten your arms again and keep your body straight.

@waden
ankle circle
-
Lockert das Sprunggelenk und wärmt die Waden auf. | Loosens your ankles and warms up your calves.
Gut vor dem Beintraining oder dem Laufen. | Great before leg training or running.
Stell dich aufrecht hin und heb einen Fuß leicht an. | Stand upright and lift one foot slightly.
Dreh den Fuß langsam im Kreis. | Move your foot slowly in a circle.
Wechsle nach zehn Kreisen die Richtung und dann den Fuß. | After ten circles change direction, then switch feet.

@waden
standing calves
-
Dehnt die Waden an einer Wand. | Stretches your calves against a wall.
Das hintere Knie bleibt gestreckt. | Keep your back knee straight.
Stütz dich an einer Wand ab und stell ein Bein weit nach hinten. | Lean against a wall and place one leg far behind you.
Drück die hintere Ferse in den Boden, bis die Wade zieht. | Press your back heel into the floor until you feel the pull in your calf.
Halte 20 bis 30 Sekunden und wechsle die Seite. | Hold for 20 to 30 seconds and switch sides.

@bauch
side hip
dip
Du hebst die Knie im Stütz zur Seite. Trainiert den seitlichen Bauch. | You lift your knees to the side while supporting yourself. It trains the sides of your abs.
Heb die Hüfte mit an, nicht nur die Knie. | Lift your hips too, not just your knees.
Stütz dich mit gestreckten Armen auf die Holme. | Support yourself on the bars with straight arms.
Zieh die Knie an und heb die Hüfte zu einer Seite. | Tuck your knees and lift your hips to one side.
Senk sie langsam und wechsle die Seite. | Lower them slowly and switch sides.

@bauch @ruecken
(front|back) lever|\\bflag\\b
stange
Du hältst dich an der Stange und streckst den ganzen Körper waagerecht aus. Fordert Bauch, Rücken und Griff. | You hold on to the bar and stretch your whole body out level. It works your abs, back and grip.
Fang mit angezogenen Knien an und streck die Beine erst nach und nach. | Start with your knees tucked and straighten your legs little by little.
Greif die Stange fest und streck die Arme. | Grip the bar firmly and straighten your arms.
Spann Bauch und Po an und heb den Körper in die Waagerechte. | Tighten your abs and glutes and lift your body until it is level.
Halte die Linie, solange es sauber bleibt, und lass dich langsam ab. | Hold the line as long as your form is clean and lower yourself slowly.
`,Na={brust:"druecken",schultern:"druecken",trizeps:"druecken",ruecken:"ziehen",bizeps:"ziehen",nacken:"ziehen",unterarme:"ziehen",quadrizeps:"beine",beinbeuger:"beine",gesaess:"beine",adduktoren:"beine","unterer-ruecken":"beine",ganzkoerper:"*"},pu=[["schultern",/press|jerk/,"schulterdruecken-kh"],["schultern",/(front|forward).*raise/,"frontheben"],["schultern",/raise|iron cross/,"seitheben"],["brust",/(dumbbell|kettlebell).*press/,"bankdruecken-kh"],["brust",/(barbell|smith).*press/,"bankdruecken"],["trizeps",/dumbbell.*press/,"bankdruecken-kh"],["trizeps",/(barbell|smith).*press/,"enges-bankdruecken"]];let wu=null;function vt(){return wu??(wu=fu.trim().split(`

`).map(n=>{const[t,i,s,...a]=n.split(`
`),o=g=>{const[m,h,...b]=a.map(f=>f.split(" | ")[g]);return{about:m,tip:h,steps:b,gear:s==="-"?null:s}},l=t.split(" "),d=l.filter(g=>g[0]!=="@"),c=d.map(g=>Xr.get(g).muscle),u=[...c,...c.map(g=>Na[g]??g),...l.filter(g=>g[0]==="@").map(g=>g.slice(1))];return{ids:new Set(d),fits:new Set(u),match:new RegExp(i,"i"),de:o(0),en:o(1)}}))}function Ta(n,t=kn){var d;const i=vt().find(c=>c.ids.has(n.id));if(i)return i[t];const s=n.edbId&&n.alias;if(!s)return null;const a=c=>["*",n.muscle,Na[n.muscle]??n.muscle].some(u=>c.fits.has(u)),o=vt().find(c=>a(c)&&c.match.test(s));if(o)return/ball|bosu/.test(s)&&o.en.steps.some(c=>/bench|backrest|seat\b/i.test(c))?null:o[t];const l=/ball/.test(s)?null:(d=pu.find(([c,u])=>c===n.muscle&&u.test(s)))==null?void 0:d[2];return l?vt().find(c=>c.ids.has(l))[t]:null}const ku={bank:r("Hantelbank"),schraegbank:r("Schrägbank"),negativbank:r("Negativbank"),rack:r("Kniebeugenständer"),stange:r("Klimmzugstange"),dip:r("Dip-Barren"),scott:r("Scott-Bank"),rueckenbank:r("Rückenstrecker-Bank"),kasten:r("Kasten"),seil:r("Seil"),bauchroller:r("Bauchroller"),unterarmroller:r("Unterarmroller"),band:r("Widerstandsband"),ball:r("Gymnastikball"),medizinball:r("Medizinball"),bosu:r("Bosu-Ball"),rolle:r("Faszienrolle"),ringe:r("Turnringe"),schlingen:r("Schlingentrainer"),scheibe:r("Hantelscheibe")},yu=[[/\bband\b/,"band"],[/medicine ball/,"medizinball"],[/(exercise|stability) ball/,"ball"],[/bosu/,"bosu"],[/^(seated )?roller\b/,"rolle"],[/rollout|wheel/,"bauchroller"],[/\brings?\b/,"ringe"],[/suspended/,"schlingen"],[/\brope\b/,"seil"],[/^weighted/,"scheibe"]];function Au(n){var a;const t=n.edbId&&yu.filter(([o])=>o.test(n.alias??"")).map(([,o])=>o)||[],i=t.some(o=>o==="ball"||o==="bosu")?null:(a=Ta(n))==null?void 0:a.gear,s=[...new Set([...i?[i]:[],...t])];return{main:n.equipment==="koerpergewicht"&&s.length>0?null:n.equipment,extras:s}}function xu({ex:n}){var u;const t=E(),i=R(),[s,a]=w.useState(!1),{main:o,extras:l}=Au(n),d=Ta(n),c=(u=Ue(i))==null?void 0:u.entries.some(g=>g.exerciseId===n.id);return e.jsxs(e.Fragment,{children:[d&&e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"part",children:[e.jsx("h2",{children:r("Beschreibung")}),e.jsx("p",{children:d.about})]}),e.jsx("ol",{className:"steps",children:d.steps.map(g=>e.jsx("li",{children:g},g))}),e.jsxs("section",{className:"part",children:[e.jsx("h2",{children:r("Tipp")}),e.jsx("p",{children:d.tip})]})]}),n.note&&e.jsxs("section",{className:"part",children:[e.jsx("h2",{children:r("Notiz")}),e.jsx("p",{children:n.note})]}),e.jsx(za,{ex:n}),e.jsxs("section",{className:"part",children:[e.jsx("h2",{children:r("Ausrüstung")}),e.jsxs("ul",{className:"card gear-list",children:[o&&e.jsx(cr,{art:_o[o],label:o==="koerpergewicht"?r("Keine Geräte"):ts[o]}),l.map(g=>e.jsx(cr,{art:el[g],label:ku[g]},g))]})]}),!c&&e.jsxs("button",{className:"btn btn-gray icon-text",onClick:()=>t.sheet(xa(n,()=>a(!0))),children:[s?e.jsx(_,{}):e.jsx(le,{}),s?r("Hinzugefügt"):r("Zum Training hinzufügen")]})]})}const cr=({art:n,label:t})=>e.jsxs("li",{children:[e.jsx("img",{src:n,alt:""}),t]});function vu({r:{bestSet:n,bestVolume:t,mostReps:i},timed:s}){if(!n||!t||!i)return null;const a=s?[{label:r("Längste Zeit"),value:lt(i.reps),date:i.date}]:[{label:r("1RM geschätzt"),value:Wn(n.e1rm),date:n.date},{label:r("Meistes Volumen"),value:Wn(t.volume),date:t.date}];return e.jsx("div",{className:"card record-pair",children:a.map(o=>e.jsxs("div",{children:[e.jsx("span",{className:"sub",children:o.label}),e.jsx("b",{children:o.value}),e.jsx("span",{className:"sub",children:ae(o.date)})]},o.label))})}const zs={kniebeugen:"beugen",bankdruecken:"bank",kreuzheben:"heben","sumo-kreuzheben":"heben"},Su=[0,18,36,60],ju={m:{beugen:[[1.32,1.52,1.67,1.8,1.92,2.04,2.16,2.3,2.5],[1.75,1.93,2.06,2.17,2.28,2.38,2.5,2.63,2.83],[1.48,1.67,1.81,1.92,2.03,2.13,2.24,2.38,2.58],[1.04,1.23,1.38,1.5,1.62,1.74,1.85,1.98,2.16]],bank:[[.85,.99,1.09,1.17,1.24,1.32,1.4,1.49,1.63],[1.19,1.31,1.4,1.48,1.56,1.63,1.71,1.81,1.96],[1.13,1.26,1.36,1.44,1.51,1.59,1.67,1.77,1.92],[.88,1,1.09,1.16,1.23,1.3,1.38,1.47,1.6]],heben:[[1.61,1.85,2.01,2.15,2.28,2.41,2.53,2.69,2.9],[2.03,2.24,2.4,2.51,2.63,2.75,2.87,3.03,3.25],[1.75,1.95,2.09,2.22,2.34,2.46,2.59,2.75,2.98],[1.42,1.61,1.75,1.89,2.02,2.14,2.27,2.44,2.64]]},w:{beugen:[[1.01,1.15,1.26,1.36,1.45,1.55,1.65,1.77,1.95],[1.23,1.4,1.52,1.62,1.72,1.82,1.93,2.07,2.26],[1.01,1.17,1.3,1.41,1.51,1.61,1.73,1.85,2.05],[.72,.87,.99,1.08,1.17,1.26,1.36,1.48,1.65]],bank:[[.56,.63,.7,.75,.81,.87,.94,1.02,1.14],[.67,.77,.84,.9,.96,1.03,1.1,1.2,1.35],[.62,.7,.77,.84,.9,.97,1.04,1.14,1.28],[.49,.56,.62,.67,.72,.77,.85,.93,1.04]],heben:[[1.26,1.43,1.55,1.66,1.76,1.87,1.98,2.11,2.3],[1.49,1.68,1.82,1.94,2.06,2.17,2.3,2.45,2.66],[1.32,1.5,1.64,1.76,1.88,2,2.13,2.28,2.51],[1.11,1.27,1.39,1.49,1.6,1.71,1.85,1.98,2.19]]}},zu=10;function Da(n,t,i){const s=nn(i,-180);let a;for(const o of ds(n.workouts,t))for(const{weight:l,reps:d}of o.date>=s?o.sets:[]){const c=tl(l,d);l>0&&d<=zu&&(!a||c>a.max)&&(a={max:c,lifted:d===1})}return a}function Bu(n,t,i=Date.now()){var s;return!zs[t]||!Da(n,t,i)?null:(s=n.profile)!=null&&s.sex?n.bodyweights.length===0?"gewicht":null:"geschlecht"}function Bs(n,t,i=Date.now()){var m,h;const s=zs[t],a=(m=n.profile)==null?void 0:m.sex,o=cs(n.bodyweights);if(!s||!a||!o)return null;const l=Da(n,t,i);if(!l)return null;const d=Lr(n.bodyweights,o.date)??o.kg,c=(h=n.profile)!=null&&h.birth?$r(n.profile.birth,i):null,u=ju[a][s][c==null?1:Su.filter(b=>c>=b).length-1],g=l.max/d;return{exerciseId:t,sex:a,ratio:g,...l,beats:u.filter(b=>g>=b).length*10,entry:u[0]*d,deciles:u,next:nl((Math.floor(g*4+1e-6)+1)*.25*d,2.5),byAge:c!=null}}const Nu=(n,t)=>Object.keys(zs).flatMap(i=>Bs(n,i,t)??[]),Ns=({share:n,color:t="var(--accent)"})=>e.jsx("span",{className:"set-bar","aria-hidden":"true",children:e.jsx("i",{style:{width:`${n*100}%`,background:t}})}),Ea=n=>`${Ie(n.ratio)} ×`,Tu=n=>r(n.lifted?"{weight} einmal gehoben":"{weight} geschätztes Maximum",{weight:Wn(n.max)});function Du(n){const t=n.sex==="m"?n.byAge?r("Powerlifter in deinem Alter"):r("Powerlifter"):n.byAge?r("Powerlifterinnen in deinem Alter"):r("Powerlifterinnen");return n.beats===0?r("Ab {weight} stärker als 10 % der {all}",{weight:Wn(n.entry),all:t}):r("Stärker als {n} % der {all}",{n:n.beats,all:t})}function Eu({exerciseId:n}){const{workouts:t,bodyweights:i,profile:s}=R(),a=E(),{level:o,missing:l}=w.useMemo(()=>{const c={workouts:t,bodyweights:i,profile:s};return{level:Bs(c,n),missing:Bu(c,n)}},[t,i,s,n]);if(l)return e.jsx("div",{className:"list",children:l==="gewicht"?e.jsx(Ae,{label:r("Kraft-Level"),value:r("Körpergewicht fehlt"),onClick:()=>a.push({kind:"bodyweight"})}):e.jsx(Ae,{label:r("Kraft-Level"),value:r("Geschlecht fehlt"),onClick:()=>a.push({kind:"me"})})});if(!o)return null;const d=Math.max(o.ratio,o.deciles[8]*1.1);return e.jsxs("button",{className:"card level-card",onClick:()=>a.push({kind:"levelsource"}),children:[e.jsx(On,{title:r("Kraft-Level"),value:r("{ratio} Körpergewicht",{ratio:Ea(o)})}),e.jsxs("div",{className:"level-bar",children:[e.jsx(Ns,{share:o.ratio/d}),[0,4,8].map(c=>e.jsxs("span",{className:o.ratio>=o.deciles[c]?"on":"",style:{left:`${o.deciles[c]/d*100}%`},children:[c*10+10," %"]},c))]}),e.jsx("p",{className:"sub",children:Du(o)})]})}const Fe=(n,t)=>n==="gewicht"?Z(t):n==="zeit"?lt(t):xe(t),Ra=({goal:n,best:t,reached:i})=>i?r("Erreicht am {date}",{date:ae(i.date)}):r("Noch {value}",{value:Fe(n.kind,n.target-t)});function Ru({exerciseId:n}){const{goals:t,workouts:i}=R(),s=E(),a=t==null?void 0:t.find(l=>l.exerciseId===n),o=a&&_r(a,i);return e.jsx("button",{className:"goal-row",onClick:()=>s.push({kind:"goal",id:n}),children:o?e.jsxs(e.Fragment,{children:[e.jsx(On,{title:r("Ziel {value}",{value:Fe(o.goal.kind,o.goal.target)}),value:Ra(o)}),e.jsx(Ns,{share:o.share})]}):e.jsx(On,{title:r("Ziel setzen")})})}function Pu({ex:n,records:t}){const{workouts:i}=R(),s=w.useMemo(()=>sl(i,n.id).slice(-20),[i,n.id]),a=s.every(h=>h.top===0),o=a?t.mostReps:t.heaviest,l=a&&n.timed,[d,c]=a?l?o.reps<60?[o.reps,r("SEK")]:[Y(o.reps),"MIN"]:[Ie(o.reps),r("WDH")]:[Ie(V(o.weight)),ye()],u=s.map(h=>({x:h.date,y:a?h.repsAtTop:V(h.top)})),g=a?s.at(-1).repsAtTop-s[0].repsAtTop:s.at(-1).top-s[0].top,m=a?xe(Math.abs(g),n.timed):Z(Math.abs(g));return e.jsxs("div",{className:"card best-card",children:[e.jsxs("div",{className:"best-head",children:[e.jsxs("div",{children:[e.jsx("span",{className:"sub",children:l?r("Längste Zeit"):a?r("Meiste Wiederholungen"):r("Schwerstes Gewicht")}),e.jsxs("div",{className:"big-num",children:[d,e.jsx("small",{children:c})]}),e.jsx("span",{className:"sub",children:a?ae(o.date):`${xe(o.reps,n.timed)} · ${ae(o.date)}`})]}),s.length>1&&e.jsxs("div",{className:"best-change",children:[e.jsx(dt,{kind:g>0?"up":g<0?"down":"same",text:g?m:r("gleich")}),e.jsx("span",{className:"sub",children:r("seit {date}",{date:ae(s[0].date)})})]})]}),s.length>1&&e.jsx(Gr,{points:u,time:l,height:132,label:r("Fortschritt bei {name}",{name:n.name})}),ei(n)&&e.jsx(Ru,{exerciseId:n.id})]})}const Mu=3;function Hu({history:n,records:t,timed:i}){const s=E(),[a,o]=w.useState(!1),l=a?n:n.slice(0,Mu);return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:r("Verlauf")}),e.jsxs("div",{className:"list history",children:[l.map((d,c)=>{const u=rt(d.sets),g=d.sets.every(h=>h.weight===u),m=ni(d.sets,n[c+1]??null,i);return e.jsxs("button",{className:"row",onClick:()=>s.push({kind:"workout",id:d.workoutId}),children:[e.jsxs("span",{className:"day","aria-label":ae(d.date),children:[e.jsx("b",{children:new Date(d.date).getDate()}),ti(d.date)]}),e.jsxs("span",{className:"main",children:[e.jsxs("span",{className:"title",children:[u>0?Z(u):xe(Math.max(...d.sets.map(h=>h.reps)),i),t.has(d.workoutId)&&e.jsx("span",{className:"is-record",role:"img","aria-label":r("Rekord"),children:e.jsx(an,{})})]}),e.jsx("span",{className:"sub",children:si(g?d.sets.map(h=>({...h,weight:0})):d.sets,i)})]}),m.kind!=="same"&&e.jsx(dt,{...m}),e.jsx(Q,{})]},d.workoutId)}),l.length<n.length&&e.jsx("button",{className:"row more-row",onClick:()=>o(!0),children:r("Alle {n} Trainings",{n:n.length})})]})]})}function Lu({ex:n,last:t,sets:i}){const s=us(n,t,i),a=s.weight??0,o=rt(t.sets),l=t.sets.some(u=>u.weight!==o),d=s.reps.length,c=u=>n.timed?u<60?xe(u,!0):Y(u):u;return e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"mini-head",children:[e.jsx("h2",{className:"mini-title",children:r("Nächstes Mal")}),a>0&&e.jsxs("span",{className:"next-weight",children:[s.increase&&e.jsx(dt,{kind:"up",text:Z(a-o)}),e.jsx("b",{children:Z(a)})]})]}),e.jsx("ol",{className:"next-sets",style:{gridTemplateColumns:`repeat(${d>4?Math.min(4,Math.ceil(d/2)):d}, 1fr)`},children:s.reps.map((u,g)=>{const m=t.sets[g];return e.jsxs("li",{children:[e.jsx("span",{className:"sub",children:r("Satz {n}",{n:g+1})}),e.jsx("b",{children:xe(u??n.repMin,n.timed)}),m&&e.jsx("span",{className:"sub",children:r("zuletzt {value}",{value:c(m.reps)})}),m&&l&&e.jsx("span",{className:"sub",children:Z(m.weight)})]},g)})})]})}function Gu({ex:n}){const t=R(),{id:i}=n,s=ds(t.workouts,i),{timeline:a}=ct(),o=w.useMemo(()=>new Set(a.filter(u=>u.exerciseId===i).map(u=>u.workoutId)),[a,i]),l=w.useMemo(()=>ri(t.workouts,i),[t.workouts,i]);if(!l)return e.jsx("p",{className:"sub center",children:r("Noch kein Satz geschafft")});const d=t.plans.flatMap(u=>u.days.flatMap(g=>g.items)).find(u=>u.exerciseId===i),c=d?xn(t.workouts,i,{reps:d}):s[0];return e.jsxs(e.Fragment,{children:[e.jsx(Pu,{ex:n,records:l}),e.jsx(Lu,{ex:d?ve(n,d):n,last:c,sets:(d==null?void 0:d.sets)??c.sets.length}),e.jsx(vu,{r:l,timed:n.timed}),e.jsx(Eu,{exerciseId:i}),e.jsx(Hu,{history:s,records:o,timed:n.timed})]})}function Cu(n){const t=Me(n),i=I[n.muscle];return t==="kraft"?i:n.muscle==="ganzkoerper"?rn[t]:`${rn[t]} · ${i}`}function Iu({id:n,draft:t,view:i="uebung"}){const s=R(),a=E(),o=is().includes(n),l=Pe(s,n),d=l??t,c=Se(s.workouts).some(m=>m.entries.some(h=>h.exerciseId===n)),[u,g]=w.useState(c?i:"uebung");return d?e.jsxs(M,{title:d.name,lateTitle:!0,right:e.jsxs(e.Fragment,{children:[e.jsx(C,{label:o?r("Nicht mehr merken"):r("Merken"),pressed:o,onClick:()=>Zr(d),children:e.jsx(rs,{})}),e.jsx(C,{label:r("Bearbeiten"),onClick:()=>a.push(l?{kind:"exerciseedit",id:n}:{kind:"exerciseedit",id:null,draft:d}),children:e.jsx(ut,{})})]}),children:[e.jsxs("header",{className:"ex-head",children:[e.jsx(as,{exercise:d,size:88,moving:!0}),e.jsxs("div",{className:"main",children:[e.jsx("h1",{children:d.name}),e.jsx("p",{className:"sub",children:Cu(d)})]})]}),c&&e.jsx(oe,{label:r("Ansicht"),options:[["uebung",r("Übung")],["fortschritt",r("Fortschritt")]],value:u,onChange:g}),u==="uebung"?e.jsx(xu,{ex:d}):e.jsx(Gu,{ex:d})]}):e.jsx(re,{title:r("Übung"),text:r("Diese Übung gibt es nicht mehr.")})}function Ku({title:n,instead:t,onPick:i}){const s=E(),a=ja(t),[o,l]=w.useState([]),d=w.useMemo(()=>new Set(o),[o]),c=w.useCallback(b=>l(f=>f.includes(b.id)?f.filter(y=>y!==b.id):[...f,b.id]),[]),u=w.useCallback(b=>{i([b]),s.pop()},[s,i]),g=w.useCallback(b=>{Fn(b),u(b.id)},[u]),m=b=>{s.pop(),t?u(b):l(f=>[...f,b])},h=()=>{for(const b of a.all)d.has(b.id)&&Fn(b);i(o),s.pop()};return e.jsxs(M,{title:n,left:e.jsx(C,{label:r("Abbrechen"),onClick:()=>s.pop(),children:e.jsx(je,{})}),right:!t&&e.jsx(C,{label:r("Hinzufügen"),tint:o.length>0,disabled:o.length===0,onClick:h,children:o.length>0?r("Hinzufügen ({n})",{n:o.length}):r("Hinzufügen")}),children:[e.jsx(Ss,{id:"picker-search",value:a.q,onChange:a.setQ}),e.jsx(va,{value:a.filter,onChange:a.setFilter}),e.jsx("div",{className:"list",children:e.jsxs("button",{className:"row",onClick:()=>s.push({kind:"exerciseedit",id:null,onSaved:m}),children:[e.jsx("span",{className:"main title accent",children:r("Eigene Übung anlegen")}),e.jsx(le,{})]})}),e.jsx(Sa,{exercises:a.found,filter:a.filter,marked:d,loading:a.loading,error:a.error,onRetry:a.retry,onOpen:t?g:c})]})}const Fu=n=>ee(t=>void(t.goals=[n,...(t.goals??[]).filter(i=>i.exerciseId!==n.exerciseId)])),Wu=n=>ee(t=>{var i;return void(t.goals=(i=t.goals)==null?void 0:i.filter(s=>s.exerciseId!==n))}),Ou=110;function pe({label:n,values:t,value:i,format:s=String,onChange:a}){const o=w.useRef(null),l=w.useRef(new Set);t.includes(i)||l.current.add(i);const d=l.current.size?[...new Set([...t,...l.current])].sort((A,v)=>A-v):t,c=d.indexOf(i),[u,g]=w.useState(c),m=()=>o.current.firstElementChild.clientHeight,h=()=>{clearTimeout(b.current),b.current=void 0;const A=d[u];A!==void 0&&A!==i&&a(A)},b=w.useRef(void 0),f=w.useRef(h);f.current=h,w.useEffect(()=>()=>void(b.current&&f.current()),[]);const y=w.useRef(0);w.useLayoutEffect(()=>{const A=o.current,v=y.current===d.length;y.current=d.length,Math.round(A.scrollTop/m())!==c&&A.scrollTo({top:c*m(),behavior:v?"smooth":"instant"})},[c,d.length]);const p=()=>{const A=Math.max(0,Math.min(d.length-1,Math.round(o.current.scrollTop/m())));A!==u&&(gn(),g(A)),clearTimeout(b.current),b.current=setTimeout(()=>f.current(),Ou)},k=A=>{const v=c+(A.key==="ArrowDown"?1:A.key==="ArrowUp"?-1:0);v===c||!(v in d)||(A.preventDefault(),a(d[v]))};return e.jsx("div",{ref:o,className:"wheel",role:"spinbutton",tabIndex:0,"aria-label":n,"aria-valuenow":i,"aria-valuetext":s(i),"aria-valuemin":d[0],"aria-valuemax":d.at(-1),onScroll:p,onKeyDown:k,children:d.map((A,v)=>e.jsx("div",{className:`wheel-row${v===u?" on":""}`,onClick:()=>o.current.scrollTo({top:v*m(),behavior:"smooth"}),children:s(A)},A))})}function Uu({id:n}){var b,f,y;const t=R(),i=E(),s=Pe(t,n),a=w.useMemo(()=>ri(t.workouts,n),[t.workouts,n]),o=(b=t.goals)==null?void 0:b.find(p=>p.exerciseId===n),l=s&&a?rl(s,a):"gewicht",d=(l==="gewicht"?(f=a==null?void 0:a.heaviest)==null?void 0:f.weight:(y=a==null?void 0:a.mostReps)==null?void 0:y.reps)??0,c=w.useMemo(()=>il(l,d,(s==null?void 0:s.step)??1),[l,d,s==null?void 0:s.step]),[u,g]=w.useState(()=>{var p;return(o==null?void 0:o.kind)===l&&o.target>d?o.target:al(l,d,c,(p=Bs(t,n))==null?void 0:p.next)});if(!s||!a)return e.jsx(re,{title:r("Ziel|eigenes"),text:r("Noch kein Satz geschafft")});const m=(o==null?void 0:o.kind)===l&&o.target===u,h=()=>{const p=(o==null?void 0:o.kind)===l&&o.target>d;Fu({exerciseId:n,kind:l,target:u,from:p?o.from:d,since:p?o.since:Date.now()}),i.pop()};return e.jsxs(M,{title:r("Ziel|eigenes"),right:e.jsx(C,{label:r("Sichern"),tint:!m,disabled:m,onClick:h,children:r("Sichern")}),children:[e.jsxs("header",{className:"ex-head",children:[e.jsx(as,{exercise:s,size:64}),e.jsxs("div",{className:"main",children:[e.jsx("h1",{children:s.name}),e.jsx("p",{className:"sub",children:r("Bisher {value}",{value:Fe(l,d)})})]})]}),e.jsx("div",{className:"card goal-wheel",children:e.jsx("div",{className:"wheels",children:e.jsx(pe,{label:r("Ziel|eigenes"),values:c,value:u,format:p=>l==="zeit"&&p>=60?`${Y(p)} min`:Fe(l,p),onChange:g})})}),o&&e.jsx(ii,{label:r("Ziel löschen"),onClick:()=>{Wu(n),i.pop()}})]})}const Be=n=>e.jsx("svg",{viewBox:"0 0 32 32",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),Zu={timer:Be(e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"16",cy:"18",r:"9.5"}),e.jsx("path",{d:"M16 18v-5M12.5 4h7M16 4v4.5"})]})),plan:Be(e.jsxs(e.Fragment,{children:[e.jsx("rect",{x:"4.5",y:"5",width:"23",height:"9.5",rx:"3"}),e.jsx("rect",{x:"4.5",y:"18",width:"23",height:"9.5",rx:"3"})]})),calendar:Be(e.jsxs(e.Fragment,{children:[e.jsx("rect",{x:"4.5",y:"6",width:"23",height:"21.5",rx:"5"}),e.jsx("path",{d:"M4.5 13h23M10.5 3.5V8M21.5 3.5V8"})]})),list:Be(e.jsx("path",{d:"M12 8h16M12 16h16M12 24h16M4.6 8h.1M4.6 16h.1M4.6 24h.1"})),photo:Be(e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"16",cy:"11.5",r:"5.5"}),e.jsx("path",{d:"M5.5 27c.9-5.6 5.2-8 10.5-8s9.6 2.4 10.5 8z"})]})),share:Be(e.jsx("path",{d:"M16 19.5V4M11 8.8 16 3.8l5 5M11.5 13H9.4a2.6 2.6 0 0 0-2.6 2.6v9.6a2.6 2.6 0 0 0 2.6 2.6h13.2a2.6 2.6 0 0 0 2.6-2.6v-9.6a2.6 2.6 0 0 0-2.6-2.6h-2.1"})),guide:Be(e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"16",cy:"16",r:"12"}),e.jsx("path",{d:"M16 15v7M16 10h.1"})]}))};function Yu(){const n=E(),{list:t}=ol(),[{seenNews:i=0,seenInbox:s}]=w.useState(()=>$().settings);return w.useEffect(()=>X({seenNews:ai,seenInbox:Date.now()}),[]),e.jsxs(M,{title:r("Mitteilungen"),children:[Cs.filter(a=>a.id>i).map(a=>e.jsx(ur,{release:a,unread:!0},a.id)),t.length>0&&e.jsxs("section",{className:"group",children:[e.jsx("div",{className:"section-label",children:r("Für dich")}),e.jsx("div",{className:"list",children:t.map(a=>e.jsx(Qu,{notice:a,unread:ll(a,s),onOpen:o=>o?n.push(o):n.setTab("training")},`${a.kind}${a.date}`))})]}),Cs.filter(a=>a.id<=i).map(a=>e.jsx(ur,{release:a},a.id))]})}function ur({release:n,unread:t=!1}){const{year:i,month:s,day:a}=Rt(n.date);return e.jsxs("section",{className:"group",children:[e.jsxs("div",{className:"section-label release",children:[r("Neu in Focus"),t&&e.jsx("i",{className:"unread-dot"}),e.jsx("span",{children:ae(new Date(i,s-1,a).getTime())})]}),e.jsx("ul",{className:"card news-list",children:n.items.map(o=>e.jsxs("li",{children:[e.jsx("span",{className:"news-icon",children:Zu[o.icon]}),e.jsxs("div",{children:[e.jsx("h2",{children:o.title}),e.jsx("p",{children:o.text})]})]},o.title))})]})}function Qu({notice:n,unread:t,onOpen:i}){const s=R(),a=l=>l.flatMap(d=>{var c;return((c=Pe(s,d))==null?void 0:c.name)??[]}).join(", "),o=n.kind==="record"?{icon:e.jsx(an,{}),title:n.exerciseIds.length===1?r("Neuer Rekord"):r("{n} neue Rekorde",{n:n.exerciseIds.length}),sub:a(n.exerciseIds),to:{kind:"workout",id:n.workoutId}}:n.kind==="target"?{icon:e.jsx(an,{}),title:n.exerciseIds.length===1?r("Ziel erreicht"):r("Ziele erreicht"),sub:a(n.exerciseIds),to:{kind:"workout",id:n.workoutId}}:n.kind==="goal"?{icon:e.jsx(dl,{}),title:r("Wochenziel erreicht"),sub:me(n.goal,"Training"),to:{kind:"calendar"}}:n.kind==="training"?{icon:e.jsx(cl,{}),title:r("Heute: {name}",{name:n.name})}:{icon:e.jsx(ul,{}),title:r("Zeit zum Wiegen"),to:{kind:"bodyweight"}};return e.jsxs("button",{className:"row notice",onClick:()=>i(o.to),children:[e.jsxs("span",{className:"notice-icon",children:[o.icon,t&&e.jsx("i",{className:"unread-dot"})]}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:o.title}),o.sub&&e.jsx("span",{className:"sub",children:o.sub})]}),e.jsx("span",{className:"row-meta",children:vn(n.date)}),e.jsx(Q,{})]})}const qu=Object.keys(Is).map(n=>[n,Is[n].label]);function Vu({amount:n}){const{workouts:t}=R(),i=L(),s=pn(),[a,o]=w.useState(n),l=w.useMemo(()=>hl(t,i),[t,i]),d=ml(s)[0],c=Se(t).filter(u=>u.startedAt>=d);return e.jsxs(M,{title:r("Letzte 30 Tage"),children:[e.jsx(oe,{options:qu,value:a,onChange:o,label:r("Ansicht")}),e.jsx("div",{className:"card total-card",children:e.jsx(gl,{by:l,amount:a,today:s})}),c.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:r("Trainings")}),e.jsx(Wr,{workouts:c,when:u=>vn(u.startedAt)})]})]})}const qn=w.memo(function({group:t,color:i=li}){const[s]=oi[t];return e.jsx("span",{className:"muscle-icon",children:e.jsx(os,{side:s.side,box:s.box,fill:bl(te(t),i)})})}),Ts=n=>`${Un.filter(t=>fl(on(n.get(t)))).length}/${Un.length}`;function Pa({groups:n,onOpen:t}){const i=l=>on(n.get(l)),s=Un.filter(l=>i(l)>0).sort((l,d)=>i(d)-i(l)),a=Un.filter(l=>i(l)===0),o=t?"button":"div";return e.jsxs(e.Fragment,{children:[s.length>0&&e.jsxs("section",{className:"group",children:[e.jsxs("div",{className:"section-label split",children:[r("Sätze pro Muskel"),e.jsx("span",{className:"goal-key",children:r("Ziel {min}–{max}",di)})]}),e.jsx("div",{className:"list muscle-list",children:s.map(l=>e.jsxs(o,{className:"row",onClick:t&&(()=>t(l)),children:[e.jsx(qn,{group:l,color:hs(i(l))}),e.jsxs("span",{className:"main",children:[e.jsxs("span",{className:"set-head",children:[e.jsx("span",{className:"title",children:I[l]}),e.jsx(ci,{n:i(l)}),e.jsx("b",{children:ke(i(l))})]}),e.jsx(ui,{sets:n.get(l)})]}),t&&e.jsx(Q,{})]},l))})]}),a.length>0&&e.jsxs("section",{className:"group",children:[e.jsx("div",{className:"section-label",children:r("Nicht trainiert")}),e.jsx("div",{className:"card rest-grid",children:a.map(l=>e.jsxs(o,{onClick:t&&(()=>t(l)),children:[e.jsx(qn,{group:l}),e.jsx("span",{children:I[l]})]},l))})]})]})}function Ju({fill:n,picked:t,onPick:i,legend:s,children:a}){const o=l=>{const d=l&&hi(l);i(d===t?null:d)};return e.jsxs("div",{className:"card stage",children:[e.jsx(yn,{fill:n,picked:t,onPick:o}),s,e.jsx("div",{className:"stage-foot","aria-live":"polite",children:a})]})}function Xu({group:n,color:t,value:i,text:s,onOpen:a}){return e.jsxs("button",{className:"stage-pick",onClick:a,children:[e.jsx(qn,{group:n,color:t}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:I[n]}),e.jsx("span",{className:"sub",children:s})]}),e.jsx("span",{className:"stage-value",children:i}),e.jsx(Q,{})]})}function Ma({levels:n}){return e.jsx("div",{className:"heat-legend",children:n.map(t=>e.jsxs("span",{className:"heat-step",children:[e.jsx("i",{style:{background:t.color}}),t.label]},t.label))})}const Ds=({facts:n})=>e.jsx("div",{className:"stage-facts",children:n.map(([t,i])=>e.jsxs("div",{children:[e.jsx("b",{children:i}),e.jsx("span",{children:t})]},t))});function $u(){const n=E(),t=Te(pn()),[i,s]=w.useState(null),a=i??t,o=h=>s(Te(nn(a,h))),[l,d]=w.useState(null),{volume:c,fill:u}=mi(a),g=h=>on(c.groups.get(h)),m=h=>n.push({kind:"muscle",group:h,week:a});return e.jsxs(M,{title:r("Muskel-Heatmap"),children:[e.jsxs("div",{className:"week-nav",children:[e.jsx("button",{className:"gcal-icon","aria-label":r("Vorige Woche"),onClick:()=>o(-7),children:e.jsx(Jn,{})}),e.jsxs("div",{className:"week-title",children:[a===t?r("Diese Woche"):a===Te(nn(t,-7))?r("Letzte Woche"):Pt(a),a>=Te(nn(t,-7))&&e.jsx("small",{children:Pt(a)})]}),e.jsx("button",{className:"gcal-icon","aria-label":r("Nächste Woche"),disabled:a>=t,onClick:()=>o(7),children:e.jsx(Q,{})})]}),e.jsx(Ju,{fill:u,picked:l,onPick:d,legend:e.jsx(Ma,{levels:bi}),children:l?e.jsx(Xu,{group:l,color:hs(g(l)),value:ke(g(l)),text:gi(g(l)),onOpen:()=>m(l)}):e.jsx(Ds,{facts:[[c.total===1?r("Satz"):r("Sätze"),c.total],[c.workouts===1?r("Training"):r("Trainings"),c.workouts],[r("Optimal"),Ts(c.groups)]]})}),e.jsx(Pa,{groups:c.groups,onOpen:m})]})}const qe=340,hr=16,_u=24;function Ha({bars:n,picked:t,onPick:i,label:s,band:a,height:o=178}){const l=a?30:0,d=Math.max(a?a.max+2:1,...n.map(m=>m.value))*1.04,c=m=>hr+(1-m/d)*(o-hr-_u),u=(qe-l)/n.length,g=Math.min(30,u*.62);return e.jsxs("svg",{className:"bar-chart",viewBox:`0 0 ${qe} ${o}`,role:"img","aria-label":s,children:[a&&e.jsxs(e.Fragment,{children:[e.jsx("rect",{className:"band",x:0,width:qe-l,y:c(a.max),height:c(a.min)-c(a.max),rx:6}),[0,a.min,a.max].map(m=>e.jsx("text",{className:"chart-label",x:qe,y:c(m)+4,textAnchor:"end",children:m},m))]}),e.jsx("line",{className:"chart-grid",x1:0,x2:qe-l,y1:c(0),y2:c(0)}),n.map(({key:m,label:h,value:b},f)=>{const y=m===t,p=(f+.5)*u;return e.jsxs("g",{className:y?"on":void 0,onClick:()=>i(m),children:[e.jsx("rect",{x:f*u,y:0,width:u,height:o,fill:"transparent"}),b>0&&e.jsx("rect",{className:"bar",x:p-g/2,width:g,y:c(b),height:c(0)-c(b),rx:5}),y&&b>0&&e.jsx("text",{className:"bar-value",x:p,y:c(b)-5,textAnchor:"middle",children:ke(b)}),e.jsx("text",{className:"chart-label",x:p,y:o-6,textAnchor:"middle",children:h})]},m)})]})}const F=n=>`https://pubmed.ncbi.nlm.nih.gov/${n}/`,mr={text:"BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International",url:"https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html"},eh=[{topic:"Kraft-Level",photo:"kniebeuge",title:r("Woher der Vergleich kommt"),figure:at(809986),finding:r("Verglichen wird mit 809.986 Ergebnissen aus Powerlifting-Wettkämpfen, getrennt nach Geschlecht und Alter. Wer dort antritt, trainiert meist seit Jahren."),study:r("van den Hoek 2024, Wettkämpfe mit Dopingkontrollen"),url:F(39060209)},{topic:"Satzzahl",photo:"bizeps",title:r("Mithelfen zählt halb"),figure:`½ ${r("Satz")}`,finding:r("Hilft ein Muskel nur mit, zählt der Satz am besten halb. Mehr Sätze bringen mehr Muskeln, aber jeder weitere etwas weniger."),study:r("Pelland 2026, Auswertung von 67 Studien"),url:F(41343037)},{topic:"Satzzahl",photo:"hanteln",title:r("Richtwert für Trainierte"),figure:`12–20 ${r("Sätze")}`,finding:r("12 bis 20 Sätze pro Muskel und Woche sind für Trainierte ein guter Richtwert."),study:r("Baz-Valle 2022, Auswertung von 6 Studien"),url:F(35291645)},{topic:"Satzzahl",photo:"scheiben",title:r("Mindestens pro Woche"),figure:`10+ ${r("Sätze")}`,finding:r("Fürs Wachstum zählt die Menge: mindestens 10 Sätze pro Muskel und Woche."),study:r("ACSM-Leitlinie 2026, 137 Übersichtsarbeiten"),url:F(41843416)},{topic:"Reihenfolge",photo:"arm",title:r("Fürs Wachstum egal"),figure:`11 ${r("Studien")}`,finding:r("Fürs Muskelwachstum ist die Reihenfolge egal. Am stärksten wirst du bei dem, was am Anfang steht."),study:r("Nunes 2021, Auswertung von 11 Studien"),url:F(32077380)},{topic:"Reihenfolge",photo:"ruecken",title:r("Das Wichtigste zuerst"),figure:"1.",finding:r("Am Anfang schaffst du mehr Wiederholungen. Zuerst kommt, was dir am wichtigsten ist, egal ob großer oder kleiner Muskel."),study:r("Simão 2012, Übersichtsarbeit"),url:F(22292516)},{topic:"Reihenfolge",photo:"beine",title:r("Kraft kommt am Anfang"),figure:`10+ ${r("Sätze")}`,finding:r("Kraft wächst besser bei Übungen am Anfang. Fürs Wachstum zählt die Menge: mindestens 10 Sätze pro Muskel und Woche."),study:r("ACSM-Leitlinie 2026, 137 Übersichtsarbeiten"),url:F(41843416)},{topic:"Pausen",photo:"bizeps",title:r("Genug fürs Wachstum"),figure:"60–90 s",finding:r("Über 60 Sekunden ist leicht im Vorteil. Über 90 Sekunden war kein weiterer Vorteil fürs Wachstum messbar."),study:r("Singer 2024, Auswertung von 9 Studien"),url:F(39205815)},{topic:"Pausen",photo:"scheiben",title:r("Mehr Kraft mit langen Pausen"),figure:"3 min",finding:r("3 Minuten brachten Trainierten mehr Kraft und mehr Oberschenkelmuskel als 1 Minute."),study:r("Schoenfeld 2016, 21 Männer, 8 Wochen"),url:F(26605807)},{topic:"Pausen",photo:"bank",title:r("Bankdrücken braucht länger"),figure:"3–5 min",finding:r("Um bei sehr schweren Sätzen die Wiederholungen zu halten, reichen am Butterfly 2 Minuten, Bankdrücken braucht 3 bis 5."),study:r("Senna 2016, 15 Männer"),url:F(26907842)},{topic:"Erholung",photo:"beine",title:r("Sätze bis zum Versagen"),figure:"24–48 h",finding:r("Sätze bis zum Versagen verlangsamen die Erholung deutlich, messbar noch 24 bis 48 Stunden danach."),study:r("Morán-Navarro 2017, 10 Männer"),url:F(28965198)},{topic:"Erholung",photo:"bank",title:r("Bankdrücken nach einem Tag"),figure:r("{n} %",{n:"−3"}),finding:r("6 Sätze Bankdrücken bis zum Versagen: direkt danach 25 % langsamer, nach 24 Stunden noch 3 %."),study:r("Refalo 2023, 24 Trainierte"),url:F(36752989)},{topic:"Erholung",photo:"brust",title:r("Die Brust braucht Zeit"),figure:"72 h",finding:r("8 Sätze Bankdrücken bis zum Versagen: Die Brust war noch nach 72 Stunden schwächer."),study:r("Ferreira 2017, 18 Männer"),url:F(28029681)},{topic:"Erholung",photo:"kniebeuge",title:r("Kniebeugen wirken länger"),figure:"72 h",finding:r("4 Sätze bis zum Versagen: Kniebeugen wirkten bis zu 72 Stunden nach, Bankdrücken nur kurz."),study:r("Belcher 2019, 12 Männer"),url:F(30779596)},{topic:"Erholung",photo:"scheiben",title:r("Viele Wiederholungen ermüden mehr"),figure:"8 × 10",finding:r("Nach 8 × 10 Wiederholungen fehlte den Beinen noch nach 72 Stunden Kraft, nach 8 × 3 nicht."),study:r("Bartolomei 2017, 12 Männer"),url:F(28447186)},{topic:"Erholung",photo:"bizeps",title:r("Rudern trifft auch den Bizeps"),figure:"½",finding:r("Rudern ermüdet den Bizeps gut halb so stark wie Curls. Nach Curls fehlten nach 24 Stunden noch 8 % Kraft."),study:r("Soares 2015, 16 Männer"),url:F(25807025)},{topic:"Erholung",photo:"arm",title:r("Muskelkater täuscht"),figure:`110 ${r("Männer")}`,finding:r("Muskelkater sagt wenig darüber aus, wie stark ein Muskel wirklich belastet wurde."),study:r("Nosaka 2002, 110 Männer"),url:F(12453160)},{topic:"Erholung",photo:"hanteln",title:r("Dein Gefühl zählt"),figure:`11 ${r("Männer")}`,finding:r("Das eigene Gefühl passt gut zur gemessenen Leistung, ist aber bei jedem anders."),study:r("Tolusso 2022, 11 Männer"),url:F(35255478)},{topic:"Erholung",photo:"waden",title:r("Auch die Sprungkraft leidet"),figure:"48 h",finding:r("Nach dem Training war die Sprungkraft bis zu 48 Stunden niedriger."),study:r("Pareja-Blanco 2017, 10 Männer"),url:F(26970332)},{topic:"Erholung",photo:"schlaf",title:r("Zu wenig Schlaf"),figure:r("{n} %",{n:`−${ke(7.6)}`}),finding:r("Nach höchstens 6 Stunden Schlaf sinkt die Leistung im Schnitt um 7,6 %."),study:r("Craven 2022, Auswertung von 69 Studien"),url:F(35708888)},{topic:"Erholung",photo:"ruecken",title:r("Menge schlägt Häufigkeit"),figure:`25 ${r("Studien")}`,finding:r("Fürs Wachstum zählt die Menge pro Woche, nicht wie oft du einen Muskel trainierst."),study:r("Schoenfeld 2019, Auswertung von 25 Studien"),url:F(30558493)}],nh="data:image/avif;base64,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",th="data:image/avif;base64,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",sh="data:image/avif;base64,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",rh="data:image/avif;base64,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",ih="data:image/avif;base64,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",ah="data:image/avif;base64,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",oh="data:image/avif;base64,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",lh="data:image/avif;base64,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",dh="data:image/avif;base64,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",ch="data:image/avif;base64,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",uh="data:image/avif;base64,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",hh={arm:nh,bank:th,beine:sh,bizeps:rh,brust:ih,hanteln:ah,kniebeuge:oh,ruecken:lh,scheiben:dh,schlaf:ch,waden:uh},mh={Erholung:{name:r("Erholung"),icon:"M7 8.5H5.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3H7M21 8.5h1.5a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H21M29.5 14v4M15.5 7l-5 9.5h7l-5 9"},"Kraft-Level":{name:r("Kraft-Level"),icon:"M4 26V19M12 26V14M20 26V9M28 26V4"},Pausen:{name:r("Pausen"),icon:"M16 6a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23ZM16 11.5V18l4 2.5M12.5 2.5h7"},Reihenfolge:{name:r("Reihenfolge"),icon:"M14 7h14M14 16h14M14 25h14M4 5.5 6.5 4v6.5M4.3 14.5c.5-2 4-2 3.700.3-.2 1.400-3.700 2.400-3.700 4h4"},Satzzahl:{name:r("Satzzahl"),icon:"M5 16h22M9 8.5v15M23 8.5v15M5 12v8M27 12v8"}},gh="linear-gradient(rgba(0, 0, 0, 0.32), rgba(0, 0, 0, 0.32))";function bh({study:n}){const{name:t,icon:i}=mh[n.topic];return e.jsxs("a",{className:"study",href:n.url,target:"_blank",rel:"noreferrer",children:[e.jsxs("span",{className:"study-cover",style:{backgroundImage:`${gh}, url(${hh[n.photo]})`},children:[e.jsx("svg",{viewBox:"0 0 32 32","aria-hidden":"true",children:e.jsx("path",{d:i})}),e.jsx("b",{children:n.figure}),e.jsx("span",{children:t})]}),e.jsx("span",{className:"title",children:n.title}),e.jsx("span",{className:"sub",children:n.finding}),e.jsx("span",{className:"study-by",children:n.study})]})}function mt({topics:n}){return e.jsxs("section",{className:"group",children:[e.jsx("div",{className:"section-label",children:r("Studien")}),e.jsx("div",{className:"studies",children:eh.filter(t=>n.includes(t.topic)).map(t=>e.jsx(bh,{study:t},t.topic+t.url))})]})}const gr=8;function fh({group:n,week:t}){const i=R(),s=E(),a=L(),[o,l]=w.useState(t),[d,c]=w.useState(null),{muscles:u,now:g}=fi(6e4),m=Te(g),h=t>nn(m,-7*gr+3)?m:t,b=w.useMemo(()=>pl(i.workouts,a,n,h,gr),[i.workouts,a,n,h]),{volume:f,fill:y}=mi(o),p=f.groups.get(n)??{direct:0,helping:0},k=on(p),A=te(n),v=pi((d?[d]:A).map(x=>[x,y[x]]),x=>x??li),S=oi[n],j=f.byExercise.get(n)??[];return e.jsxs(M,{title:I[n],children:[e.jsx("div",{className:`card muscle-hero n${S.length}`,children:S.map(({side:x,box:[B,N,z,P]},D,G)=>e.jsx(os,{side:x,box:G.length>1?[B,N,z,P]:[B-z*.22,N,z*1.44,P],fill:v},x))}),A.length>1&&e.jsx("div",{className:"list muscle-list",children:A.map(x=>{const B=f.parts.get(x)??0;return e.jsx("button",{className:`row${x===d?" active":""}`,"aria-pressed":x===d,onClick:()=>c(x===d?null:x),children:e.jsxs("span",{className:"main",children:[e.jsxs("span",{className:"set-head",children:[e.jsx("span",{className:"title",children:qr[x]}),e.jsx(ci,{n:B}),e.jsx("b",{children:ke(B)})]}),e.jsx(ui,{sets:{direct:B,helping:0}})]})},x)})}),e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"chart-head",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"big-num sm",children:[ke(k),e.jsx("small",{children:wl(k)})]}),e.jsx("p",{className:"sub",children:gi(k)})]}),e.jsx("p",{className:"sub",children:o===m?r("Diese Woche"):Pt(o)})]}),e.jsx(Ha,{bars:b.map(x=>({key:x.week,label:ae(x.week),value:on(x.sets)})),picked:o,onPick:l,label:r("Sätze pro Woche"),band:di})]}),o===m&&e.jsx("div",{className:"list",children:e.jsxs("button",{className:"row",onClick:()=>s.push({kind:"recovery"}),children:[e.jsx("span",{className:"main title",children:r("Erholung")}),e.jsx("span",{className:"row-meta",children:r("{n} %",{n:Math.round(u.find(x=>x.group===n).recovery*100)})}),e.jsx(Q,{})]})}),j.length>0&&e.jsxs("section",{className:"group",children:[e.jsx("div",{className:"section-label",children:r("Übungen in dieser Woche")}),e.jsx("div",{className:"list",children:j.map(x=>{var B;return e.jsxs("button",{className:"row with-thumb",onClick:()=>s.push({kind:"exercise",id:x.exerciseId}),children:[e.jsx(ne,{exerciseId:x.exerciseId}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:(B=a(x.exerciseId))==null?void 0:B.name}),x.helping>0&&e.jsx("span",{className:"sub",children:r("Hilft mit, zählt halb")})]}),e.jsx("span",{className:"row-meta",children:me(x.direct+x.helping,"Satz")}),e.jsx(Q,{})]},x.exerciseId)})})]}),e.jsx("div",{className:"list",children:e.jsxs("button",{className:"row",onClick:()=>s.push({kind:"exercises",filter:n}),children:[e.jsx("span",{className:"main title",children:r("Alle Übungen dafür")}),e.jsx(Q,{})]})}),e.jsx(mt,{topics:["Satzzahl"]})]})}function La(n,t){const{repMin:i,repMax:s}=ve(t,n)??n;return{sets:n.sets,repMin:i,repMax:s,restSec:wi(n,t)}}function Cn(n,t,i,s=t){const{repMin:a,repMax:o,...l}=i;Object.assign(n,l);const d=!!(s!=null&&s.timed)==!!(t!=null&&t.timed);d&&a!=null&&o!=null&&Object.assign(n,{repMin:a,repMax:o}),t&&((n.repMin===t.repMin&&n.repMax===t.repMax||!d&&a==null)&&(delete n.repMin,delete n.repMax),n.restSec===t.restSec&&delete n.restSec)}function Ft(n,t,i,s){const[a,o]=ms(n,t);for(const l of n.slice(a,o+1))Cn(l,s(l.exerciseId),{restSec:i})}function Ga(n){const t=L(),i=R().settings.focusMuscles??[];return{order:yl(n,t,i,s=>I[s]),rests:kl(n,t),focus:i,find:t}}function ph({planId:n,day:t}){const i=E(),{order:s,rests:a}=Ga(t.items),o=s.tips.length+a.length===0;return e.jsxs("button",{className:"row",onClick:()=>i.push({kind:"advice",planId:n,dayId:t.id}),children:[e.jsx("span",{className:"main title",children:r("Reihenfolge und Pausen")}),e.jsx("span",{className:"row-meta",children:o?r("Passt"):r("Verbessern")}),e.jsx(Q,{})]})}function wh({planId:n,dayId:t}){var u;const i=E(),s=(u=gs(R(),n))==null?void 0:u.days.find(g=>g.id===t),{order:a,rests:o,focus:l,find:d}=Ga((s==null?void 0:s.items)??[]);if(!s)return e.jsx(re,{title:r("Training"),text:r("Diesen Trainingstag gibt es nicht mehr.")});const c=g=>ie(n,m=>g(m.days.find(h=>h.id===t)));return e.jsxs(M,{title:r("Reihenfolge und Pausen"),children:[e.jsxs("div",{className:"list",children:[a.tips.length===0?e.jsx(br,{text:r("Reihenfolge passt")}):a.tips.map(g=>e.jsx("div",{className:"row",children:e.jsx("span",{className:"main title",children:g})},g)),a.tips.length>0&&e.jsx("button",{className:"row advice-do",onClick:()=>c(g=>void(g.items=a.order.map(m=>g.items[m]))),children:r("Reihenfolge übernehmen")})]}),e.jsxs("div",{className:"list",children:[o.length===0?e.jsx(br,{text:r("Pausen passen")}):o.map(g=>{var m;return e.jsxs("div",{className:"row",children:[e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:(m=d(s.items[g.index].exerciseId))==null?void 0:m.name}),e.jsx("span",{className:"sub",children:g.kind==="kurz"?r("Pause zu kurz"):r("Pause länger als nötig")})]}),e.jsx("span",{className:"row-meta accent",children:Y(g.best)})]},g.index)}),o.length>0&&e.jsx("button",{className:"row advice-do",onClick:()=>c(g=>{for(const m of o)Ft(g.items,m.index,m.best,d)}),children:r("Pausen übernehmen")})]}),e.jsx("div",{className:"list",children:e.jsxs("button",{className:"row",onClick:()=>i.push({kind:"focus"}),children:[e.jsx("span",{className:"main title",children:r("Schwerpunkt")}),e.jsx("span",{className:"row-meta",children:l.length?l.map(g=>I[g]).join(", "):r("Keiner")}),e.jsx(Q,{})]})}),e.jsx(mt,{topics:["Reihenfolge","Pausen"]})]})}function br({text:n}){return e.jsxs("div",{className:"row",children:[e.jsx(bs,{}),e.jsx("span",{className:"main title",children:n})]})}function kh(){const n=R(),t=n.settings.focusMuscles??[],i=new Map;for(const o of n.exercises)An(o)&&!i.has(o.muscle)&&ki(n.workouts,o.id)&&i.set(o.muscle,o.name);const s=o=>X({focusMuscles:t.includes(o)?t.filter(l=>l!==o):[...t,o].slice(-2)}),a=wn.filter(o=>o!=="ganzkoerper");return e.jsxs(M,{title:r("Schwerpunkt"),children:[e.jsx("div",{className:"section-label",children:r("Bis zu zwei Muskeln")}),e.jsx("div",{className:"list",children:[...a.filter(o=>i.has(o)),...a.filter(o=>!i.has(o))].map(o=>e.jsxs("button",{className:"row",role:"checkbox","aria-checked":t.includes(o),onClick:()=>s(o),children:[e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:I[o]}),i.has(o)&&e.jsx("span",{className:"sub",children:r("Stillstand bei {name}",{name:i.get(o)})})]}),t.includes(o)&&e.jsx(bs,{})]},o))})]})}function Es({list:n,i:t,size:i=48}){const s=yi(n,t),a=e.jsx(ne,{exerciseId:n[t].exerciseId,size:i});return s?e.jsx("span",{className:`chain ${s}`,style:{"--thumb":`${i}px`},children:a}):a}const zn=({list:n,i:t})=>yi(n,t)==="first"?e.jsx("span",{className:"super-tag",children:r("Supersatz")}):null;function Ca(n,{list:t,at:i,name:s,onJoin:a,onNew:o,onSplit:l}){const[d,c]=ms(t,i),u=t.map((h,b)=>b),g=u.slice(d,c+1).map(s).join(" + "),m=()=>n.push({kind:"picker",title:r("Supersatz"),onPick:o});if(t.length===1)return m();n.sheet({title:r("Supersatz: {names} mit …",{names:g}),actions:[...u.filter(h=>h<d||h>c).map(h=>({label:s(h),onClick:()=>a(h)})),{label:r("Andere Übung"),onClick:m},...d<c?[{label:r("Supersatz lösen"),destructive:!0,onClick:l}]:[]]})}const Rs=(n,t,i=1)=>Array.from({length:Math.floor((t-n)/i)+1},(s,a)=>n+a*i),yh=Rs(1,10),Ah=Rs(1,40),xh=Rs(0,600,15);function vh({item:n,ex:t,onChange:i,onAll:s,onSuperset:a,onSwap:o,onRemove:l}){const{sets:d,repMin:c=8,repMax:u=12,restSec:g}=La(n,t),m=t!=null&&t.timed?Ln:Ah,h=t!=null&&t.timed?r("Zeit von"):r("Wdh von"),b=t!=null&&t.timed?f=>f<60?`${f}`:Y(f):void 0;return e.jsxs("div",{className:"edit-open",children:[e.jsx("div",{className:"wheel-names","aria-hidden":"true",children:[r("Sätze"),h,r("bis"),r("Pause")].map(f=>e.jsx("span",{children:f},f))}),e.jsxs("div",{className:"wheels",children:[e.jsx(pe,{label:r("Sätze"),values:yh,value:d,onChange:f=>i({sets:f})}),e.jsx(pe,{label:h,values:m,value:c,format:b,onChange:f=>i({repMin:f,repMax:Math.max(f,u)})}),e.jsx(pe,{label:r("bis"),values:m,value:u,format:b,onChange:f=>i({repMin:Math.min(f,c),repMax:f})}),e.jsx(pe,{label:r("Pause"),values:xh,value:g,format:Y,onChange:f=>i({restSec:f})})]}),e.jsxs("div",{className:"edit-acts",children:[s&&e.jsx("button",{onClick:s,children:r("Für alle")}),e.jsx("button",{onClick:a,children:r("Supersatz")}),e.jsx("button",{onClick:o,children:r("Tauschen")}),e.jsx("button",{className:"danger",onClick:l,children:r("Entfernen")})]})]})}function Sh({keys:n,label:t,onMove:i,onDragStart:s,children:a}){const o=w.useRef(null),l=w.useRef(null),[d,c]=w.useState(null),u=m=>e.jsx("button",{className:"grip","aria-label":r("{name} verschieben",{name:t(m)}),onPointerDown:h=>{if(!o.current)return;h.currentTarget.setPointerCapture(h.pointerId),s==null||s();const b=o.current.getBoundingClientRect().top,f=[...o.current.children];let y=0;const p=f.map(A=>{const v=(A.firstElementChild??A).getBoundingClientRect().height,S={top:y,h:v};return y+=v,S}),k=f[m].getBoundingClientRect().top-b-p[m].top;l.current={y:h.clientY-k,rows:p},c({from:m,to:m,dy:k})},onPointerMove:h=>{const b=l.current;if(!b||!d)return;const f=h.clientY-b.y,y=b.rows[d.from],p=y.top+y.h/2+f;let k=0;b.rows.forEach((A,v)=>{v!==d.from&&p>A.top+A.h/2&&k++}),c({from:d.from,to:k,dy:f})},onPointerUp:()=>{d&&d.to!==d.from&&i(d.from,d.to),l.current=null,c(null)},onPointerCancel:()=>{l.current=null,c(null)},onKeyDown:h=>{const b=m+(h.key==="ArrowUp"?-1:h.key==="ArrowDown"?1:0);b===m||b<0||b>=n.length||(h.preventDefault(),i(m,b))},children:e.jsx(Al,{})}),g=m=>{if(!d||!l.current)return;if(m===d.from)return{transform:`translateY(${d.dy}px)`,zIndex:2};const h=l.current.rows[d.from].h;return m>d.from&&m<=d.to?{transform:`translateY(${-h}px)`,transition:"transform 0.2s ease"}:m<d.from&&m>=d.to?{transform:`translateY(${h}px)`,transition:"transform 0.2s ease"}:{transition:"transform 0.2s ease"}};return e.jsx("div",{ref:o,className:`reorder${d?" dragging":""}`,children:n.map((m,h)=>e.jsx("div",{className:`reorder-item${(d==null?void 0:d.from)===h?" lifted":""}`,style:g(h),children:a(h,u(h))},m))})}const jh=3;function zh({title:n,day:t,open:i,setOpen:s,onEdit:a}){const o=L(),l=E(),{items:d}=t,c=new Map,u=d.map(f=>{const y=(c.get(f.exerciseId)??0)+1;return c.set(f.exerciseId,y),`${f.exerciseId}-${y}`}),g=f=>{var y;return((y=o(d[f].exerciseId))==null?void 0:y.name)??r("Gelöschte Übung")},m=(f,y)=>Ft(f,y,vl(f,y,o),o),h=f=>Ca(l,{list:d,at:f,name:g,onJoin:y=>{s(null),a(p=>{const k=p[f];Ks(p,f,y,sn()),m(p,p.indexOf(k))})},onNew:y=>{s(null),a(p=>{for(const k of y)p.push({exerciseId:k,sets:p[f].sets}),Ks(p,f,p.length-1,sn());m(p,f)})},onSplit:()=>a(y=>Sl(y,f))}),b=()=>l.push({kind:"picker",title:n,onPick:f=>{a(y=>f.forEach(p=>y.push({exerciseId:p,sets:jh}))),d.length===0&&s(0)}});return d.length===0?e.jsx("button",{className:"btn btn-fill",onClick:b,children:r("Übungen auswählen")}):e.jsxs("div",{className:"list",children:[e.jsx(Sh,{keys:u,label:g,onDragStart:()=>s(null),onMove:(f,y)=>a(p=>{xl(p,f,y),m(p,y)}),children:(f,y)=>{const p=d[f],k=o(p.exerciseId),A=i===f;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"row with-thumb edit-row",children:[e.jsxs("button",{className:"ex-main edit-main","aria-expanded":A,onClick:()=>s(A?null:f),children:[e.jsx(Es,{list:d,i:f}),e.jsxs("span",{className:"main",children:[e.jsx(zn,{list:d,i:f}),e.jsx("span",{className:"title",children:g(f)}),e.jsx("span",{className:"sub",children:[k?`${p.sets} × ${k.timed?Ai(ve(k,p)):xi(ve(k,p))}`:me(p.sets,"Satz"),fs(d,f)&&r("Pause {rest}",{rest:Y(wi(p,k))})].filter(Boolean).join(" · ")})]})]}),y]}),A&&e.jsx(vh,{item:p,ex:k,onChange:v=>a(S=>{Cn(S[f],k,v),v.restSec!=null&&Ft(S,f,v.restSec,o)}),onAll:d.length>1?()=>a(v=>v.forEach(S=>Cn(S,o(S.exerciseId),La(p,k),k))):void 0,onSuperset:()=>h(f),onSwap:()=>l.push({kind:"picker",title:r("Übung tauschen"),instead:k?ru(k):"brust",onPick:([v])=>a(S=>Cn(Object.assign(S[f],{exerciseId:v}),o(v),{},k))}),onRemove:()=>{s(null),a(v=>{v.splice(f,1),Fr(v)})}})]})}}),e.jsx(et,{label:r("Übungen hinzufügen"),onClick:b})]})}function Bh({day:n,suggested:t,blank:i,onRename:s,onWeekday:a,onMore:o}){const l=L(),{workouts:d}=R(),c=n.items.map(m=>m.exerciseId).join(),u=w.useMemo(()=>ot(ze(n.items,l)),[c,l]),g=m=>{var h;return!!((h=n.weekdays)!=null&&h.includes(m))};return e.jsxs("section",{className:"card plan-hero",children:[e.jsx("input",{className:"plan-hero-name","aria-label":r("Name des Trainings"),value:n.name,placeholder:t,autoCapitalize:"sentences",enterKeyHint:"done",onChange:m=>s(m.target.value),onBlur:()=>!n.name.trim()&&n.name!==i&&s(i),onKeyDown:ge}),e.jsx("button",{className:"plan-hero-more","aria-label":r("Mehr zu {name}",{name:t}),onClick:o,children:e.jsx(ht,{})}),e.jsxs("div",{className:"plan-hero-body",children:[e.jsxs("div",{className:"main",children:[e.jsx(J,{value:_n(n,l,d).min,unit:"MIN"}),e.jsx(vi,{n:Sn(n.items)})]}),e.jsx(yn,{fill:u})]}),e.jsx(ma,{label:r("Trainingstage"),isOn:g,onPick:m=>a(m,!g(m))})]})}function Nh({days:n,names:t,value:i,onChange:s,onAdd:a}){const o=js(i,n.length);return e.jsxs("div",{ref:o,className:"chips day-tabs",role:"tablist","aria-label":r("Tage im Plan"),children:[n.map((l,d)=>e.jsx("button",{role:"tab","aria-selected":l.id===i,className:`chip-btn${l.id===i?" on":""}`,onClick:()=>s(l.id),children:t[d]},l.id)),e.jsxs("button",{className:"chip-btn chip-add","aria-label":r("Tag hinzufügen"),onClick:a,children:[e.jsx(le,{}),r("Tag")]})]})}const Wt=n=>n.days.flatMap(t=>t.items);function Th({plan:n}){const t=E(),i=L(),s=w.useMemo(()=>Ts(Si(Wt(n),i).groups),[n,i]);return e.jsxs("button",{className:"row",onClick:()=>t.push({kind:"planmuscles",planId:n.id}),children:[e.jsx("span",{className:"main title",children:r("Muskeln pro Woche")}),e.jsx("span",{className:"row-meta",children:r("{n} optimal",{n:s})}),e.jsx(Q,{})]})}function Dh({planId:n}){const t=gs(R(),n),i=L(),s=w.useMemo(()=>t&&Si(Wt(t),i),[t,i]),a=w.useMemo(()=>s?pi(s.parts,hs):{},[s]);if(!t||!s)return e.jsx(re,{title:r("Plan"),text:r("Diesen Plan gibt es nicht mehr.")});const o=Sn(Wt(t)),l=t.days.filter(d=>d.items.length>0).length;return e.jsxs(M,{title:r("Muskeln pro Woche"),children:[e.jsxs("div",{className:"card stage",children:[e.jsx(yn,{fill:a}),e.jsx(Ma,{levels:bi}),e.jsx("div",{className:"stage-foot",children:e.jsx(Ds,{facts:[[o===1?r("Satz"):r("Sätze"),o],[l===1?r("Training"):r("Trainings"),l],[r("Optimal"),Ts(s.groups)]]})})]}),e.jsx(Pa,{groups:s.groups})]})}function Eh(){const n=E(),{trainingReminder:t,trainingReminderHour:i=ji}=R().settings;return e.jsx(Ae,{label:r("Erinnerung"),value:t?Mt(i):r("Aus"),onClick:()=>n.push({kind:"push"})})}function fr({planId:n,dayId:t}){const i=R(),s=E(),a=L(),[o,l]=w.useState(t),[d,c]=w.useState(null),u=w.useRef(null),g=!n,m=g?i.draft:gs(i,n),h=Math.max(0,(m==null?void 0:m.days.findIndex(x=>x.id===o))??0),b=m==null?void 0:m.days[h];if(fn(u,".plan-editor > *, .plan-day > *, .reorder-item, .edit-open, .add-row",`${b==null?void 0:b.id} ${b==null?void 0:b.items.length} ${d}`),!m)return e.jsx(re,{title:r("Plan"),text:r("Diesen Plan gibt es nicht mehr.")});const f=jl(m.days,a),y=m.days.some(x=>x.items.length>0),p=x=>{c(null),l(x)},k=()=>{s.pop(),Tl()},A=()=>{s.pop(),Nl(a)},v=()=>{if(!b)return;const x=()=>{var B;p((B=m.days[h+1]??m.days[h-1])==null?void 0:B.id),s.leave(N=>(N.kind==="day"||N.kind==="dayedit"||N.kind==="advice")&&N.dayId===b.id),Ni(m.id,b.id)};b.items.length===0?x():s.confirm(r("„{name}“ löschen?",{name:f[h]}),r("Tag löschen"),x)},S=x=>ie(m.id,B=>Bi(B.days,h,h+x)),j=()=>s.sheet({title:f[h],actions:[{label:r("Tag duplizieren"),onClick:()=>p(Bl(m.id,b.id))},...h>0?[{label:r("Nach links schieben"),onClick:()=>S(-1)}]:[],...h<m.days.length-1?[{label:r("Nach rechts schieben"),onClick:()=>S(1)}]:[],...!g||m.days.length>1?[{label:r("Tag löschen"),destructive:!0,onClick:v}]:[]]});return e.jsx(M,{title:g?r("Neuer Plan"):r("Plan bearbeiten"),heading:e.jsx("input",{className:"nav-name name-input","aria-label":r("Name des Plans"),value:m.name,placeholder:Fs(m.days,a),autoCapitalize:"sentences",enterKeyHint:"done",onChange:x=>ie(m.id,B=>void(B.name=x.target.value)),onBlur:()=>!g&&!m.name.trim()&&ie(m.id,x=>void(x.name=Fs(x.days,a))),onKeyDown:ge}),left:g?e.jsx(C,{label:r("Schließen"),onClick:()=>y?s.confirm(r("Neuen Plan verwerfen?"),r("Verwerfen"),k):k(),children:e.jsx(je,{})}):void 0,right:e.jsx(C,{label:g?r("Sichern"):r("Fertig"),tint:y,disabled:!y,onClick:g?A:()=>s.pop(),children:g?r("Sichern"):r("Fertig")}),children:e.jsxs("div",{ref:u,className:"plan-editor",children:[e.jsx(Nh,{days:m.days,names:f,value:b==null?void 0:b.id,onChange:p,onAdd:()=>p(zi(m.id))}),b&&e.jsxs("div",{className:"plan-day",children:[e.jsx(Bh,{day:b,suggested:f[h],blank:g?"":f[h],onRename:x=>ie(m.id,B=>void(B.days[h].name=x)),onWeekday:(x,B)=>zl(m.id,b.id,x,B),onMore:j}),e.jsx(zh,{title:f[h],day:b,open:d,setOpen:c,onEdit:x=>ie(m.id,B=>x(B.days[h].items))}),y&&e.jsxs("div",{className:"list",children:[b.items.length>0&&e.jsx(ph,{planId:m.id,day:b}),e.jsx(Th,{plan:m}),m.days.some(x=>{var B;return(B=x.weekdays)==null?void 0:B.length})&&e.jsx(Eh,{})]})]},b.id)]})})}const Ve="https://www.orthoinfo.org/en/recovery",Rh={schulter:{url:`${Ve}/rotator-cuff-and-shoulder-conditioning-program/`,ids:["aussenrotation-kabel","aussenrotation-kh","reverse-flys-kabel","reverse-flys-kh","band-rudern","band-reverse-flys","schulterblatt-liegestuetze"]},ellbogen:{url:`${Ve}/epicondylitis-therapeutic-exercise-program/`,ids:["unterarm-curls-reverse-kh","unterarm-eindrehen","unterarm-curls-kh","band-unterarm-reverse","handgelenk-kreisen"]},ruecken:{url:`${Ve}/spine-conditioning-program/`,ids:["glute-bridge-kg","seitstuetz","dead-bug"]},handgelenk:{url:"https://www.cuh.nhs.uk/patient-information/hand-therapy-active-wrist-exercises/",ids:["handgelenk-kreisen","unterarm-eindrehen"]},huefte:{url:`${Ve}/hip-conditioning-program/`,ids:["abduktion-stehend","glute-bridge-kg","abduktoren"]},knie:{url:`${Ve}/knee-conditioning-program/`,ids:["abduktion-stehend","beinbeuger-sitzend","wadenheben-stehend","adduktion-liegend","wadenheben-kg"]}},Ot=(n,t)=>n.days.some(i=>i.items.some(s=>s.exerciseId===t));function Ph(n,t){const i=new Set,s=a=>Dl(a,t.gear)&&El(a,Rl(t))&&(t.gear!==null||Pl(a,t.style))&&!Ml(a,t.spare);return t.spare.flatMap(a=>{const{url:o,ids:l}=Rh[a],d=l.filter(u=>s(u)&&!i.has(u)),c=[...d.filter(u=>!Ot(n,u)),...d.filter(u=>Ot(n,u))].slice(0,t.spare.length>1?2:3);for(const u of c)i.add(u);return c.length?[{joint:a,url:o,ids:c}]:[]})}const Ia=n=>({exerciseId:n.id,sets:2,restSec:75,...!n.timed&&{repMin:12,repMax:15}}),pr=n=>{var t;return(t=Xr.get(n.exerciseId))==null?void 0:t.muscle};function Mh(n,t,i){const s=Math.max(1,Math.floor(3*n.days.length/i.days)),a=n.days.map(o=>({...o,items:[...o.items]}));for(const o of t){if(Ot(n,o.id))continue;const l=a.filter(d=>d.items.some(c=>pr(c)===o.muscle));for(const{items:d}of(l.length?l:a).slice(0,s)){const c=g=>i.focus.includes(g),u=c(o.muscle)?d.filter(g=>c(pr(g))).length:d.length;d.splice(u,0,Ia(o))}}return{...n,days:a}}const Ka=(n,t)=>{const{repMin:i,repMax:s,timed:a}=ve(t,n);return`${n.sets} × ${i}–${s}${a?" s":""}`},Vn=({children:n})=>e.jsx("b",{className:"choice-num",children:n});function Ne({options:n,value:t,onPick:i}){return e.jsx("div",{className:`choices${n.length>3?" many":""}`,children:n.map(({value:s,title:a,sub:o,art:l})=>e.jsxs("button",{className:`choice pickable${s===t?" on":""}`,"aria-pressed":s===t,onClick:()=>i(s),children:[e.jsxs("span",{className:"choice-text",children:[e.jsx("b",{children:a}),o&&e.jsx("span",{children:o})]}),e.jsx("span",{className:"choice-art","aria-hidden":"true",children:l}),e.jsx(Ti,{}),e.jsx(U,{})]},s))})}function Hh({groups:n,chosen:t,inPlan:i,onToggle:s}){const a=L();return e.jsxs("div",{className:"care",children:[n.map(({joint:o,url:l,ids:d})=>e.jsxs("section",{children:[e.jsxs("header",{children:[e.jsx("h2",{children:Di[o]}),e.jsx("a",{href:l,target:"_blank",rel:"noreferrer",children:r("Quelle")})]}),d.map(c=>{const u=a(c),g=i(c),m=g||t.includes(c);return e.jsxs("button",{className:"care-row","aria-pressed":m,disabled:g,onClick:()=>s(c),children:[e.jsx(ne,{exerciseId:c,size:48}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:u.name}),e.jsx("span",{className:"sub",children:g?r("Schon im Plan"):Ka(Ia(u),u)})]}),e.jsx("span",{className:`add-pill${m?" on":""}`,children:m?e.jsx(_,{}):e.jsx(le,{})}),e.jsx(U,{})]},c)})]},o)),e.jsx("p",{className:"care-note",children:r("Allgemeine Übungen, keine Behandlung und kein Ersatz für einen Arzt. Hör auf, wenn etwas wehtut.")})]})}const Lh=Object.entries({brust:[38.5,23],schultern:[24,20],bizeps:[22,28.5],unterarme:[16.5,39],bauch:[50,35],quadrizeps:[34.5,56],nacken:[50,17],ruecken:[37,29.5],trizeps:[21.5,28.5],"unterer-ruecken":[39,37.5],gesaess:[40,48],beinbeuger:[35.5,60],waden:[36,76]});function Gh({focus:n,onChange:t}){const i=w.useMemo(()=>n.flatMap(te),[n]),s=o=>t(n.includes(o)?n.filter(l=>l!==o):[...n,o].slice(-2)),a=o=>{const l=Ll(o.clientX,o.clientY);l&&(gn(),s(hi(l)))};return e.jsxs("div",{className:`focus-step${n.length===0?" calling":""}`,children:[e.jsx("div",{className:"focus-bodies",children:ls.map(o=>e.jsxs("div",{className:"focus-body",onClick:a,children:[e.jsx(ce,{side:o,primary:i}),Lh.filter(([l])=>Hl[te(l)[0]]===o).flatMap(([l,[d,c]])=>(d<50?[d,100-d]:[d]).map(u=>e.jsx("i",{"aria-hidden":"true",className:`spot${n.includes(l)?" on":""}`,style:{left:`${u}%`,top:`${c}%`,animationDelay:`${c*30}ms`}},l+u)))]},o))}),e.jsxs("div",{className:"focus-picks","aria-live":"polite",children:[n.length===0&&e.jsx("span",{children:r("Bis zu zwei Muskeln")}),n.map(o=>e.jsxs("button",{className:"chip-btn on","aria-label":r("{name} entfernen",{name:I[o]}),onClick:()=>s(o),children:[I[o],e.jsx(U,{})]},o))]})]})}function Ch({gear:n,onChange:t}){return e.jsx("div",{className:"gear-grid",children:Gl.map(i=>{const s=n.includes(i);return e.jsxs("button",{className:`pickable${s?" on":""}`,"aria-pressed":s,onClick:()=>t(s?n.filter(a=>a!==i):[...n,i]),children:[e.jsx("img",{src:Cl[i],alt:""}),e.jsx("b",{children:Il[i]}),e.jsx(Ti,{}),e.jsx(U,{})]},i)})})}function Ih({plans:n,plan:t,wishes:i,week:s,onSplit:a}){const o=L(),l=t.days.flatMap(m=>m.items),d=i.days/t.days.length,c=w.useMemo(()=>ot(ze(l,o)),[t,o]),u=Math.round(t.days.reduce((m,h)=>m+Ei(h.items,o),0)/t.days.length),g=Kl(s,t.days.length).map(m=>m.map(h=>Ke[(h+1)%7]).join(", "));return e.jsxs("div",{className:"plan-result",children:[e.jsx(yn,{fill:c}),e.jsx(Ds,{facts:[[r("Pro Woche"),`${i.days}×`],[r("Minuten"),u],[r("Sätze pro Woche"),Math.round(Sn(l)*d)]]}),n.length>1&&e.jsx("div",{className:"chips",role:"radiogroup","aria-label":r("Aufteilung"),children:n.map(m=>e.jsxs("button",{role:"radio","aria-checked":m.split===t.split,className:`chip-btn${m.split===t.split?" on":""}`,onClick:()=>a(m.split),children:[Fl[m.split],e.jsx(U,{})]},m.split))}),e.jsx("div",{className:"draft-days",children:t.days.map((m,h)=>e.jsx(Kh,{day:m,when:g[h],wishes:i},m.name))},t.split)]})}function Kh({day:n,when:t,wishes:i}){const s=L();return e.jsxs("section",{className:"draft-day",children:[e.jsxs("header",{children:[e.jsx(ps,{exercises:ze(n.items,s)}),e.jsxs("div",{className:"main",children:[e.jsx("h2",{children:n.name}),e.jsx("span",{className:"sub",children:t})]}),e.jsx(J,{value:Ei(n.items,s),unit:"MIN"})]}),e.jsx("ul",{children:n.items.map(a=>{const o=Wl(i,s(a.exerciseId));return e.jsxs("li",{children:[e.jsx(ne,{exerciseId:a.exerciseId,size:40}),e.jsx("span",{className:"main",children:o.name}),e.jsx("span",{className:"row-meta",children:Ka(a,o)})]},a.exerciseId)})})]})}const Je={schulter:{x:76,y:19,label:13},ellbogen:{x:81,y:34,label:28},ruecken:{x:50,y:37.5,label:43,single:!0},handgelenk:{x:88,y:47.5,label:58},huefte:{x:69,y:45,label:73},knie:{x:65,y:69.5,label:88}};function Fh({spare:n,onChange:t}){const i=s=>t(n.includes(s)?n.filter(a=>a!==s):[...n,s]);return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"spare",children:[e.jsxs("div",{className:"spare-figure",children:[e.jsx(ce,{side:"back"}),wt.flatMap(s=>{const{x:a,y:o,single:l}=Je[s];return(l?[a]:[a,100-a]).map(d=>e.jsx("i",{"aria-hidden":"true",className:`spot${n.includes(s)?" on":""}`,style:{left:`${d}%`,top:`${o}%`},onClick:()=>i(s),children:e.jsx(U,{})},s+d))})]}),e.jsx("svg",{viewBox:"0 0 200 100",preserveAspectRatio:"none","aria-hidden":"true",children:wt.map(s=>{const a=`M${Je[s].x} ${Je[s].y} L104 ${Je[s].label} H200`;return e.jsxs("g",{className:n.includes(s)?"on":"",children:[e.jsx("path",{d:a}),e.jsx("path",{className:"hot",d:a,pathLength:1})]},s)})}),wt.map(s=>e.jsxs("button",{className:n.includes(s)?"on":"","aria-pressed":n.includes(s),style:{top:`${Je[s].label}%`},onClick:()=>i(s),children:[Di[s],e.jsx("span",{className:"spare-mark",children:e.jsx(_,{})}),e.jsx(U,{})]},s))]}),e.jsx("p",{className:"spare-note","aria-live":"polite",children:n.length>0&&r("Bei starken Schmerzen frag zuerst einen Arzt.")})]})}function We({value:n,unit:t}){return e.jsxs("div",{className:"intro-big",children:[n,t&&e.jsx("small",{children:t})]})}function Wh(n,t=n,i=450){const[s,a]=w.useState(t),o=w.useRef(t);return w.useEffect(()=>{const l=o.current,d=m=>{o.current=m,a(m)};if(l===n)return;if(Re())return d(n);const c=performance.now();let u=0;const g=m=>{const h=Math.min(1,Math.max(0,m-c)/i);d(l+(n-l)*(1-(1-h)**3)),h<1&&(u=requestAnimationFrame(g))};return u=requestAnimationFrame(g),()=>cancelAnimationFrame(u)},[n,i]),s}function Oh({minutes:n,best:t,onChange:i}){const s=Wh(n,0);return e.jsxs("div",{className:"time-step",children:[e.jsxs("div",{className:"time-ring",children:[e.jsx(ln,{value:s,max:Dn.at(-1),size:250,stroke:11}),e.jsx(We,{value:String(Math.round(s)),unit:"MIN"})]}),e.jsxs("div",{children:[e.jsx(oe,{label:r("Dauer"),options:Dn.map(a=>[String(a),String(a)]),value:String(n),onChange:a=>i(Number(a))}),e.jsx("div",{className:"time-best",children:e.jsxs("button",{style:{left:`${(Dn.indexOf(t)+.5)/Dn.length*100}%`},onClick:()=>i(t),children:[r("Empfohlen"),e.jsx(U,{})]})})]})]})}const fe=(...n)=>n.flatMap(te),Uh=[{value:"muskeln",title:r("Muskeln aufbauen"),sub:Qe("muskeln"),art:e.jsx(ce,{side:"front",box:Ws,primary:fe("brust","schultern"),secondary:fe("bizeps","bauch")})},{value:"abnehmen",title:r("Abnehmen"),sub:Qe("abnehmen"),art:e.jsx(ce,{side:"front",box:Os,primary:fe("bauch"),secondary:fe("brust","schultern","bizeps","unterarme","quadrizeps")})},{value:"kraft",title:r("Stärker werden"),sub:Qe("kraft"),art:e.jsx(ce,{side:"back",box:Ws,primary:fe("ruecken","unterer-ruecken","nacken"),secondary:fe("trizeps","schultern")})},{value:"ausdauer",title:r("Ausdauer verbessern"),sub:Qe("ausdauer"),art:e.jsx(ce,{side:"back",box:Ol,primary:fe("beinbeuger","waden","gesaess","adduktoren")})},{value:"fit",title:r("Fit bleiben"),sub:Qe("fit"),art:e.jsx(ce,{side:"front",box:Os,secondary:fe("brust","schultern","bizeps","bauch","quadrizeps","unterarme")})}],ue=n=>e.jsx("img",{src:n,alt:""}),Zh=[{value:"neu",title:r("Ich fange an"),art:ue(kt.neu)},{value:"monate",title:r("Seit ein paar Monaten"),art:ue(kt.monate)},{value:"jahre",title:r("Über ein Jahr"),art:ue(kt.jahre)}],Yh=[{value:"studio",title:r("Fitnessstudio"),art:ue(yt.studio)},{value:"zuhause",title:r("Geräte zu Hause"),art:ue(yt.zuhause)},{value:"ohne",title:r("Ohne Geräte"),art:ue(yt.ohne)}],Qh=[{value:"maschinen",title:r("Lieber Maschinen"),art:ue(At.maschinen)},{value:"frei",title:r("Lieber freie Gewichte"),art:ue(At.frei)},{value:"beides",title:r("Beides"),art:ue(At.beides)}],St=n=>e.jsx(Vn,{children:n}),qh=[{value:"keine",title:r("Noch keine"),art:St("0")},{value:"paar",title:r("Ein paar"),art:St("1–10")},{value:"viele",title:r("Mehr als zehn"),art:St("10+")}];function jt(n,t){return w.useMemo(()=>{let i=null;return()=>(i??(i={it:n()})).it},t)}function Fa(n,t){const i=n.length,[s,a]=w.useState({goal:null,level:null,place:null,style:null,pushUps:null,home:[],minutes:null,spare:[],focus:[]}),[o,l]=w.useState(null),[d,c]=w.useState([]),u=L(),g=D=>{a(G=>({...G,...D})),l(null),c([])},{goal:m,level:h,place:b,style:f,pushUps:y,home:p,minutes:k,spare:A,focus:v}=s,S=w.useMemo(()=>({goal:m??"muskeln",level:h??"monate",gear:b==="zuhause"?p:b==="ohne"?[]:null,style:f??"beides",pushUps:b!=="studio"&&y||void 0,days:i,spare:A,focus:v}),[m,h,b,f,y,p,i,A,v]),j=jt(()=>Ul(S),[S]),x=jt(()=>({...S,minutes:k??j()}),[S,k,j]),B=jt(()=>Zl(x()),[x]),N=()=>B().find(D=>D.split===o)??B()[0],z=()=>Mh(N(),d.map(D=>u(D)),x());return{steps:[{id:"goal",title:r("Was ist dein Ziel?"),body:(D,G)=>e.jsx(Ne,{options:Uh,value:m,onPick:K=>(g({goal:K}),G())})},{id:"level",title:r("Wie lange trainierst du schon?"),body:(D,G)=>e.jsx(Ne,{options:Zh,value:h,onPick:K=>(g({level:K}),G())})},{id:"gear",title:r("Womit trainierst du?"),body:(D,G)=>e.jsx(Ne,{options:Yh,value:b,onPick:K=>(g({place:K}),G())})},...b==="studio"?[{id:"style",title:r("Maschinen oder freie Gewichte?"),body:(D,G)=>e.jsx(Ne,{options:Qh,value:f,onPick:K=>(g({style:K}),G())})}]:[],...b==="zuhause"?[{id:"home",title:r("Was hast du zu Hause?"),body:()=>e.jsx(Ch,{gear:p,onChange:D=>g({home:D})}),cta:r("Weiter"),ready:p.length>0}]:[],...b==="zuhause"||b==="ohne"?[{id:"pushups",title:r("Wie viele Liegestütze schaffst du?"),body:(D,G)=>e.jsx(Ne,{options:qh,value:y,onPick:K=>(g({pushUps:K}),G())})}]:[],{id:"time",title:r("Wie lange hast du Zeit?"),text:()=>r("Bei {workouts} pro Woche empfehlen wir {n} Minuten.",{workouts:me(i,"Training"),n:j()}),body:()=>e.jsx(Oh,{minutes:x().minutes,best:j(),onChange:D=>g({minutes:D})}),cta:r("Weiter")},{id:"spare",title:r("Wo hast du Schmerzen?"),text:r("Dein Plan schont diese Stellen und schlägt dir leichte Übungen vor."),body:()=>e.jsx(Fh,{spare:A,onChange:D=>g({spare:D})}),cta:A.length?r("Weiter"):r("Keine Schmerzen")},{id:"focus",title:r("Hast du eine Schwachstelle?"),text:r("Tipp sie am Körper an. Ohne Auswahl trainierst du alles gleich viel."),body:()=>e.jsx(Gh,{focus:v,onChange:D=>g({focus:D})}),cta:v.length?r("Weiter"):r("Alles gleichmäßig")},...A.length?[{id:"care",title:r("Leichte Übungen dazu?"),text:r("Sie kräftigen die Muskeln rundherum. Tipp an, was in deinen Plan soll."),body:()=>e.jsx(Hh,{groups:Ph(N(),x()),chosen:d,inPlan:D=>N().days.some(G=>G.items.some(K=>K.exerciseId===D)),onToggle:D=>c(G=>G.includes(D)?G.filter(K=>K!==D):[...G,D])}),cta:d.length?r("Weiter"):r("Ohne weitermachen")}]:[],{id:"result",title:t?r("Dein Plan, {name}",{name:t}):r("Dein Plan"),body:()=>e.jsx(Ih,{plans:B(),plan:z(),wishes:x(),week:n,onSplit:l}),cta:r("Plan übernehmen")}],result:()=>({plan:z(),wishes:x()})}}function Ut({label:n,text:t,value:i,min:s,max:a,gap:o,major:l,mark:d,vertical:c=!1,onChange:u}){const g=w.useRef(null),m=w.useRef(void 0),h=c?"top":"left",b=c?"scrollTop":"scrollLeft",f=k=>(c?a-k:k-s)*o;w.useLayoutEffect(()=>{const k=g.current;k&&Math.round(k[b]/o)!==f(i)/o&&(k[b]=f(i))}),w.useEffect(()=>()=>clearTimeout(m.current),[]);const y=k=>{const A=Math.min(a,Math.max(s,k));A!==i&&(A%(l/2)===0&&gn(),u(A))},p=Array.from({length:Math.floor((a-s)/l)+1},(k,A)=>s+A*l);return e.jsxs("div",{className:`ruler${c?" vertical":""}`,children:[e.jsx("div",{ref:g,className:"ruler-scroll",role:"slider",tabIndex:0,"aria-label":n,"aria-orientation":c?"vertical":"horizontal","aria-valuemin":s,"aria-valuemax":a,"aria-valuenow":i,"aria-valuetext":t,onScroll:k=>{const A=k.currentTarget,v=Math.round(A[b]/o);y(c?a-v:s+v),clearTimeout(m.current),m.current=setTimeout(()=>{Math.abs(A[b]-v*o)>.5&&A.scrollTo({[h]:v*o,behavior:"smooth"})},140)},onKeyDown:k=>{const A={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:l,PageDown:-l}[k.key];A&&(k.preventDefault(),y(i+A))},children:e.jsx("div",{className:"ruler-track",style:{[c?"height":"width"]:(a-s)*o,"--gap":`${o}px`,"--major":`${o*l}px`},children:p.map(k=>e.jsx("span",{style:{[h]:f(k)},children:d(k)},k))})}),e.jsx("i",{className:"ruler-now"})]})}const wr=220,zt={min:48,max:86};function Vh({cm:n,onChange:t}){const i=jn()==="cm",s=Math.min(zt.max,Math.max(zt.min,Ri(n)));return e.jsxs(e.Fragment,{children:[i?e.jsx(We,{value:String(n),unit:"CM"}):e.jsx(We,{value:Ht(s)}),e.jsxs("div",{className:"height-stage",children:[e.jsx("div",{className:"height-figure",style:{transform:`scale(${n/wr})`},children:e.jsx(ce,{side:"front"})}),i?e.jsx(Ut,{vertical:!0,label:r("Größe"),text:Yl(n),value:n,min:120,max:wr,gap:9,major:10,mark:String,onChange:t},"cm"):e.jsx(Ut,{vertical:!0,label:r("Größe"),text:Ht(s),value:s,...zt,gap:18,major:12,mark:a=>`${a/12}′`,onChange:a=>t(ws(a))},"ft")]})]})}const Jh={kg:{per:10,min:30,max:250,gap:9},lb:{per:2,min:65,max:550,gap:11}};function Xh({kg:n,onChange:t}){const i=bn(),{per:s,min:a,max:o,gap:l}=Jh[i],d=Math.min(o*s,Math.max(a*s,Math.round(V(n)*s)));return e.jsxs(e.Fragment,{children:[e.jsx(We,{value:Us(d/s),unit:ye()}),e.jsx(Ut,{label:r("Gewicht"),text:`${Us(d/s)} ${i}`,value:d,min:a*s,max:o*s,gap:l,major:10,mark:c=>String(c/s),onChange:c=>t(Kn(c/s))},i)]})}function $h({names:n,label:t,isOn:i,onSet:s}){const a=w.useRef(null),o=w.useRef(null),l=w.useRef(0),d=m=>{const{left:h,width:b}=a.current.getBoundingClientRect();return Math.min(6,Math.max(0,Math.floor((m-h)/b*7)))},c=m=>{i(m)||gn(),s(m,!0)},u=m=>{const h=o.current;if((h==null?void 0:h.id)!==m.pointerId)return;if(h.last==null){if(Math.abs(m.clientX-h.x)<8)return;h.last=d(h.x),m.currentTarget.setPointerCapture(m.pointerId),c(h.last)}const b=d(m.clientX);for(;h.last!==b;)c(h.last+=Math.sign(b-h.last))},g=()=>{var m;((m=o.current)==null?void 0:m.last)!=null&&(l.current=performance.now()),o.current=null};return e.jsx("div",{ref:a,className:"day-tiles",role:"group","aria-label":t,onPointerDown:m=>m.isPrimary&&(o.current={x:m.clientX,id:m.pointerId,last:null}),onPointerMove:u,onPointerUp:g,onPointerCancel:g,onClickCapture:m=>performance.now()-l.current<300&&m.stopPropagation(),children:n.map(({short:m,long:h},b)=>{const f=i(b);return e.jsxs("button",{"aria-label":h,"aria-pressed":f,className:f?"on":"",onClick:()=>s(b,!f),children:[e.jsx("b",{children:m}),e.jsx("span",{className:"day-check",children:e.jsx(_,{})}),e.jsx(U,{})]},h)})})}const _h=[1,2,3,4,5,6,0].map(n=>({short:Ke[n].slice(0,2),long:Ke[n]}));function Wa({week:n,onChange:t}){const i=(s,a)=>t(o=>{const l=o.filter(d=>d!==s);return a?[...l,s].sort():l.length?l:o});return e.jsxs("div",{className:"days-step",children:[e.jsx(We,{value:String(n.length)},n.length),e.jsx("p",{className:"intro-unit",children:n.length===1?r("Tag pro Woche"):r("Tage pro Woche")}),e.jsx($h,{label:r("Trainingstage"),names:_h,isOn:s=>n.includes(s),onSet:i})]})}async function Oa(n){if(n===kn||!Ql(n))return;await ql();const{reminderEnabled:t,trainingReminder:i}=$().settings,s=[t&&Xt(n),i&&Lt(n)];s.some(Boolean)&&await Promise.race([Promise.allSettled(s),new Promise(a=>setTimeout(a,2e3))]),location.reload()}const em=Object.keys(Gt).map(n=>[n,n.toUpperCase()]);function nm(){const[n,t]=w.useState(kn);return e.jsx(oe,{small:!0,label:r("Sprache"),options:em,value:n,onChange:i=>{t(i),Vl(),Oa(i)}})}const tm=[["Push","bankdruecken","schulterdruecken-kh"],["Pull","latzug","kabelrudern"],["Beine","kniebeugen","beinstrecker"]];function sm({onBuild:n,onOwn:t,onKeep:i}){const s=L();return e.jsxs("div",{className:"plan-choice",children:[e.jsxs("button",{className:"build",onClick:n,children:[e.jsx("span",{className:"build-days","aria-hidden":"true",children:tm.map(([a,...o])=>e.jsxs("span",{children:[e.jsx(ps,{exercises:o.map(l=>s(l))}),e.jsx("b",{children:a==="Beine"?r("Beine"):a}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]},a))}),e.jsx("b",{children:r("Plan bauen lassen")}),e.jsx("span",{children:r("In wenigen Fragen fertig")}),e.jsx(U,{})]}),e.jsxs("button",{className:"own",onClick:t,children:[e.jsx("span",{className:"muscle-badge plus-badge",children:e.jsx(le,{})}),e.jsx("b",{children:r("Selbst zusammenstellen")}),e.jsx(U,{})]}),i&&e.jsxs("button",{className:"own",onClick:i,children:[e.jsx("span",{className:"muscle-badge plus-badge",children:e.jsx(_,{})}),e.jsx("b",{children:r("Meine Pläne behalten")}),e.jsx(U,{})]})]})}const kr=({d:n})=>e.jsx("svg",{className:"choice-sign",viewBox:"0 0 64 64",children:e.jsx("path",{d:n})}),rm=[{value:"m",title:r("Mann"),art:e.jsx(kr,{d:"M10 39a16 16 0 1 0 32 0a16 16 0 1 0-32 0M37.5 27.5 54 11M40 10.5h14.5V25"})},{value:"w",title:r("Frau"),art:e.jsx(kr,{d:"M16 22a16 16 0 1 0 32 0a16 16 0 1 0-32 0M32 38v20M22 48.5h20"})}],im=({value:n,onPick:t})=>e.jsx(Ne,{options:rm,value:n??null,onPick:t}),am=240,om=300,yr=[[0,-30],[38,-46],[-34,-40],[44,-18],[-40,-8],[10,-52]];function Ua({steps:n,label:t,onDone:i,onClose:s}){const[a,o]=w.useState(0),[l,d]=w.useState("fwd"),c=n[a],u=w.useRef(0),g=w.useRef(void 0);w.useEffect(()=>()=>clearTimeout(g.current),[]);const m=w.useRef(null);w.useEffect(()=>{const v=m.current,S=new ResizeObserver(()=>v.classList.toggle("scrolls",v.scrollHeight>v.clientHeight));for(const j of[v,...v.children])S.observe(j);return()=>S.disconnect()},[c.id]);const h=v=>{clearTimeout(g.current),d(v>a?"fwd":"back"),o(v)},b=()=>{const v=performance.now();v-u.current<om||(u.current=v,a===n.length-1?i():h(a+1))},f=()=>{clearTimeout(g.current),g.current=setTimeout(b,am)},y=v=>{m.current.style.transform=v?`translate3d(${v}px, 0, 0)`:"",m.current.style.opacity=v?String(1-.7*v/innerWidth):""},p=Jl({start:()=>a>0,move:y,end:v=>{if(v)return h(a-1);const S=m.current,j={transform:S.style.transform||"none",opacity:S.style.opacity||1};y(0),S.animate([j,{transform:"none",opacity:1}],{duration:220,easing:Xn})}}),[k,A]=yr[a%yr.length];return e.jsxs("div",{className:"intro flow",role:"dialog","aria-modal":"true","aria-label":t,...p,children:[e.jsx("div",{className:"intro-light",style:{transform:`translate(${k}vw, ${A}vh)`}}),e.jsxs("div",{className:"intro-top",children:[e.jsx("div",{className:"intro-side",children:a>0?e.jsxs(C,{label:r("Zurück"),onClick:()=>h(a-1),children:[e.jsx(Jn,{}),e.jsx(U,{})]}):s&&e.jsxs(C,{label:r("Schließen"),onClick:s,children:[e.jsx(je,{}),e.jsx(U,{})]})}),c.title&&e.jsx("div",{className:"intro-bar",role:"img","aria-label":r("Schritt {n} von {total}",{n:a+1,total:n.length}),children:e.jsx("i",{style:{transform:`scaleX(${(a+1)/n.length})`}})}),e.jsxs("div",{className:"intro-side right",children:[c.corner,c.skip&&e.jsxs("button",{className:"intro-skip",onClick:()=>c.skip.run(b),children:[c.skip.label,e.jsx(U,{})]})]})]}),e.jsxs("div",{ref:m,className:`intro-body step ${l} step-${c.id}`,children:[c.title&&e.jsx("h1",{children:c.title}),c.text&&e.jsx("p",{className:"intro-text",children:typeof c.text=="string"?c.text:c.text()}),c.body(b,f)]},c.id),c.cta&&e.jsxs("button",{className:"intro-btn",disabled:c.ready===!1,onClick:()=>{var v;if(c.run)return c.run();(v=c.onNext)==null||v.call(c),b()},children:[c.cta,e.jsx(U,{})]})]})}const lm=[{value:"metric",title:r("Metrisch"),sub:r("Kilogramm, Zentimeter"),art:e.jsx(Vn,{children:Ct.metric.weightUnit})},{value:"imperial",title:r("Imperial"),sub:r("Pfund, Fuß, Zoll"),art:e.jsx(Vn,{children:Ct.imperial.weightUnit})}];function dm(){R();const[n]=w.useState(()=>Zs()?null:{weightUnit:bn(),heightUnit:jn()}),t=n?[{value:"mixed",title:r("Gemischt"),sub:n.weightUnit==="kg"?r("Kilogramm, Fuß, Zoll"):r("Pfund, Zentimeter"),art:e.jsx(Vn,{children:n.weightUnit})}]:[];return e.jsx(Ne,{options:[...lm,...t],value:Zs()??"mixed",onPick:i=>X(i==="mixed"?n:Ct[i])})}const cm=.17,um=24e4,hm=42,mm=14,Ar=1.5;function gm(n,t,{onPoints:i,onLost:s,fills:a=1,finest:o=3}){const{canvas:l,model:d}=t;let c=null,u=0,g=Math.min(o,devicePixelRatio||1),m=1,h=0,b=0,f=!1;const y=()=>{l.width=Math.round(n.clientWidth*g),l.height=Math.round(n.clientHeight*g);const A=Math.round(l.width*l.height*cm*a),v=Math.min(um,A);m=Math.min(1.5,Math.sqrt(A/v)),v!==u&&(u=v,d.scatter(v).then(S=>{if(f||u!==v)return;const j=!c;c&&t.scrap(c),c=t.cloud(S),i(j)}))},p=()=>{document.visibilityState==="visible"&&t.lost&&s()},k=new ResizeObserver(()=>{n.clientWidth&&y()});return n.append(l),k.observe(n),l.addEventListener("webglcontextlost",p),document.addEventListener("visibilitychange",p),{aspect:()=>l.width/l.height,draw(A,v){const S=performance.now(),j=S-b;b=S,j<400&&(h=j>hm?h+1:Math.max(0,h-1)),h>mm&&g>Ar&&(g=Math.max(Ar,g*.7),h=0,y()),c&&t.draw(c,A,v,g,m)},remove(){f=!0,document.removeEventListener("visibilitychange",p),l.removeEventListener("webglcontextlost",p),k.disconnect(),t.dispose(),l.remove()}}}const bm=""+new URL("mesh-q3Vm4aMv.bin",import.meta.url).href,fm=""+new URL("normal-_vIchKSp.avif",import.meta.url).href,pm=""+new URL("tone-DJUtnYd2.avif",import.meta.url).href,tn=16;function wm({position:n,uv:t,index:i},s){const a=[];let o=0;for(let h=0;h<i.length;h+=3){const[b,f,y]=[i[h]*3,i[h+1]*3,i[h+2]*3],[p,k,A]=[n[f]-n[b],n[f+1]-n[b+1],n[f+2]-n[b+2]],[v,S,j]=[n[y]-n[b],n[y+1]-n[b+1],n[y+2]-n[b+2]];o+=Math.sqrt((k*j-A*S)**2+(A*v-p*j)**2+(p*S-k*v)**2),a.push(o)}let l=7;const d=()=>(l=l*48271%2147483647)/2147483647,c=new ArrayBuffer(s*tn),u=new Int16Array(c),g=new Uint16Array(c),m=new Uint8Array(c);for(let h=0,b=0;h<s;h++){const f=(h+d())/s*o;for(;b<a.length-1&&a[b]<f;)b++;let y=h*.7548776662466927%1,p=h*.5698402909980532%1;y+p>1&&([y,p]=[1-y,1-p]);const k=1-y-p,[A,v,S]=[i[b*3],i[b*3+1],i[b*3+2]],j=h*(tn/2);for(let x=0;x<3;x++)u[j+x]=k*n[A*3+x]+y*n[v*3+x]+p*n[S*3+x];for(let x=0;x<2;x++)g[j+4+x]=k*t[A*2+x]+y*t[v*2+x]+p*t[S*2+x];for(let x=12;x<16;x++)m[h*tn+x]=d()*256}return c}const Xe=3;function km(n,t,i){const s=l=>l>0&&l<=i,a=new Uint8Array(t*t),o=(l,d)=>{for(let c=Math.max(0,Math.ceil(d-Xe));c<=Math.min(t-1,d+Xe);c++)for(let u=Math.max(0,Math.ceil(l-Xe));u<=Math.min(t-1,l+Xe);u++){const g=255*(1-Math.hypot(u-l,c-d)/Xe),m=c*t+u;g>a[m]&&(a[m]=g)}};for(let l=0;l<t-1;l++)for(let d=0;d<t-1;d++){const c=l*t+d,u=n[c];if(!s(u))continue;const g=n[c+1],m=n[c+t];g!==u&&s(g)&&o(d+.5,l),m!==u&&s(m)&&o(d,l+.5)}return a}const Za=[null,"brust-oben","brust-unten","latissimus","ruecken-mitte","unterer-ruecken","schulter-vorn","schulter-seite","schulter-hinten","rotatoren","trapez","hals","bizeps","trizeps","unterarme","quadrizeps","beinbeuger","gesaess","gesaess-seite","adduktoren","waden","schienbein","bauch","bauch-seite"],ym=24,Am=25,xm=26;function vm(n){const[t,i,s,a]=new Uint32Array(n,0,4);let o=20;const l=new Int16Array(n,o,t*3);o=Math.ceil((o+t*6)/4)*4;const d=new Uint16Array(n,o,t*2);for(let h=1;h<d.length;h+=2)d[h]=65535-d[h];o+=t*4;const c=new Uint16Array(n,o,i*3);o+=i*6;const u=new Uint16Array(n,o,a),g=new Uint8Array(n,o+a*2,a),m=new Uint8Array(s*s);for(let h=0,b=0;h<a;h++)m.fill(g[h],b,b+u[h]),b+=u[h];return{position:l,uv:d,index:c,parts:m,size:s,borders:km(m,s,Za.length-1)}}let xr;function Ya(n){return n.do==="unpack"?xr=vm(n.file):wm(xr,n.count)}let se=null,vr=0;const un=new Map;function Sr(n,t){var i;(i=un.get(n))==null||i.done(t),un.delete(n)}function Sm(){try{se=new Worker(new URL(""+new URL("worker-CA5T9Zrl.js",import.meta.url).href,import.meta.url),{type:"module"}),se.addEventListener("message",({data:[n,t]})=>Sr(n,t)),se.addEventListener("error",()=>{se=!1;for(const[n,{task:t}]of un)Sr(n,Ya(t))})}catch{se=!1}}function Qa(n){if(se===null&&Sm(),!se)return Promise.resolve(Ya(n));const t=se;return new Promise(i=>{un.set(++vr,{task:n,done:i}),t.postMessage([vr,n])})}const jm=n=>Qa({do:"unpack",file:n}),zm=n=>Qa({do:"scatter",count:n});function Bm(){se&&se.terminate(),se=null,un.clear()}async function qa(n){const t=await fetch(n);if(!t.ok)throw new Error(`${n}: ${t.status}`);return t}async function jr(n){const t=await(await qa(n)).blob();try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{const i=new Image;return i.src=n,await i.decode(),i}}async function Nm(){const[n,t,i]=await Promise.all([qa(bm).then(s=>s.arrayBuffer()).then(jm),jr(fm),jr(pm)]);return{...n,normal:t,tone:i,scatter:zm}}let Ge=null;function Tm(){if(Ge)return Ge;const n=Nm();return Ge=n,n.catch(()=>Ge===n&&(Ge=null)),n}function Dm(){Ge=null,Bm()}const In=32,En=n=>[1,3,5].map(t=>Number.parseInt(n.slice(t,t+2),16)),Em={muscle:"#7a7a82",tendon:"#b9b9c0",skin:"#74747b"},Rm={muscle:"#94949c",tendon:"#c6c6cc",skin:"#87878e"};function Va(n,t){const i=new Uint8Array(In*4);return Za.forEach((s,a)=>{i.set(En(s?t(s)??n.muscle:n.tendon),a*4)}),i.set(En(n.skin),ym*4),i.set(En(n.skin),xm*4),i.set(En(n.tendon),Am*4),i}const Ja=n=>Xl(n).length>0?Em:Rm,Pm=n=>Va(Ja(n),()=>{}),Mm=n=>Va(Ja(n),t=>n[t]),Hm=.07;function Lm(n,t=Hm){const i=Math.cos(n),s=Math.sin(n),a=Math.cos(t),o=Math.sin(t);return[i,o*s,-a*s,-s,o*i,-a*i,0,a,o]}const Ps=`
uniform mat3 uTurn;
uniform vec2 uCenter, uScale;
uniform float uDistance, uMix;
uniform sampler2D uNormal, uTone, uParts, uPalette, uBorders;
const vec3 KEY = normalize(vec3(-0.5, 0.8, 0.55));
vec4 project(vec3 p) { return vec4((p.xy - uCenter) * uScale * uDistance, -p.z * 0.8, uDistance - p.z); }
// neue Farben steigen von den Fuessen auf
float risen(float height) { return smoothstep(0.0, 0.35, uMix * 1.35 - (height * 0.5 + 0.5)); }
// Farbe des Muskels an dieser Stelle der Muskelkarte
vec4 painted(ivec2 at, float rise) {
  int id = int(texelFetch(uParts, at, 0).r * 255.0 + 0.5);
  return mix(texelFetch(uPalette, ivec2(id, 0), 0), texelFetch(uPalette, ivec2(id, 1), 0), rise);
}
// 0 = grau, 1 = trainierter Muskel; blanke Sehnen bleiben hell
vec4 tinted(vec4 paint, float tendon) {
  float hot = smoothstep(0.06, 0.20, paint.r - paint.b);
  float bare = smoothstep(0.55, 0.95, tendon);
  return vec4(mix(paint.rgb, vec3(0.72, 0.72, 0.76), bare * mix(0.55, 1.0, hot)), hot * (1.0 - bare));
}
`,gt=`#version 300 es
precision highp float;
precision highp sampler2D;
`,Gm=`${gt}${Ps}
layout(location=0) in vec3 aPosition;
layout(location=1) in vec2 aUv;
out vec2 vUv;
out float vHeight;
void main() {
  vUv = aUv;
  vHeight = aPosition.z;
  gl_Position = project(uTurn * aPosition);
}`,Cm=`${gt}${Ps}
in vec2 vUv;
in float vHeight;
out vec4 color;
void main() {
  vec3 n = normalize(uTurn * (texture(uNormal, vUv).rgb * 2.0 - 1.0));
  vec3 tone = texture(uTone, vUv).rgb;
  // weiche Kanten zwischen den Muskeln
  vec2 at = vUv * vec2(textureSize(uParts, 0)) - 0.5;
  ivec2 i = ivec2(floor(at));
  vec2 f = fract(at);
  float rise = risen(vHeight);
  vec4 paint = mix(mix(painted(i, rise), painted(i + ivec2(1, 0), rise), f.x), mix(painted(i + ivec2(0, 1), rise), painted(i + ivec2(1, 1), rise), f.x), f.y);
  vec4 c = tinted(paint, tone.g);
  float light = 0.10 + 0.16 * max(dot(n, KEY), 0.0) + 0.10 * pow(1.0 - clamp(n.z, 0.0, 1.0), 1.7);
  light *= mix(1.0, 1.7, c.a) * smoothstep(0.15, 0.85, tone.r);
  // dunkle Linie zwischen den Muskeln
  float border = smoothstep(0.30, 0.75, texture(uBorders, vUv).r);
  vec3 rgb = (vec3(0.075) + c.rgb * light) * (1.0 - 0.85 * border);
  color = vec4(min(rgb, 1.0), 1.0);
}`,Im=`${gt}${Ps}
layout(location=0) in vec3 aPosition;
layout(location=1) in vec2 aUv;
layout(location=2) in vec4 aSeed;
uniform float uDot;
out vec4 vColor;
void main() {
  vec3 outer = textureLod(uNormal, aUv, 0.0).rgb * 2.0 - 1.0;
  vec3 n = normalize(uTurn * outer);
  vec3 tone = textureLod(uTone, aUv, 0.0).rgb;
  float rise = risen(aPosition.z);
  vec4 paint = painted(ivec2(aUv * vec2(textureSize(uParts, 0))), rise);
  vec4 c = tinted(paint, tone.g);
  float hot = c.a;
  float key = max(dot(n, KEY), 0.0);
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.7);
  float furrow = smoothstep(0.30, 0.90, tone.r);

  float light = mix(0.34 + 0.55 * key * key + 1.35 * rim, 0.62 + 0.62 * key + 0.60 * rim, hot);
  light *= mix(0.12, 1.0, furrow) * mix(0.62, 1.30, tone.b) * (0.78 + 0.34 * aSeed.x);
  // auf den Grenzen der Muskeln liegen keine Punkte
  float border = smoothstep(0.15, 0.60, textureLod(uBorders, aUv, 0.0).r);
  // im Schatten liegen die Punkte lockerer
  float dense = (0.34 + 0.30 * max(n.y, 0.0) + 0.95 * rim + 0.55 * hot) * mix(0.35, 1.0, furrow);
  float shown = smoothstep(aSeed.y - 0.05, aSeed.y + 0.05, dense) * step(-0.05, n.z);

  float a = clamp(light, 0.0, 1.0) * shown * (1.0 - border);
  float size = 0.80 + 0.40 * aSeed.w;
  // ueber voller Helligkeit wird ein Punkt heller, nicht gelber
  vec3 rgb = min(mix(c.rgb, vec3(1.0), clamp((light - 1.0) * 0.30, 0.0, 0.35)) * mix(1.25, 1.0, hot), 1.0);

  vec3 p = uTurn * aPosition;
  p.z += 0.012;
  gl_Position = a < 0.02 ? vec4(2.0, 2.0, 2.0, 1.0) : project(p);
  gl_PointSize = uDot * size;
  vColor = vec4(rgb * a, a);
}`,Km=`${gt}
in vec4 vColor;
out vec4 color;
void main() {
  color = vColor * smoothstep(0.55, 0.30, length(gl_PointCoord - 0.5));
}`,Fm=.92,Wm=["uTurn","uCenter","uScale","uDistance","uMix","uNormal","uTone","uParts","uPalette","uBorders","uDot"];function zr(n,t,i){const s=n.createProgram();for(const[a,o]of[[n.VERTEX_SHADER,t],[n.FRAGMENT_SHADER,i]]){const l=n.createShader(a);n.shaderSource(l,o),n.compileShader(l),n.attachShader(s,l)}if(n.linkProgram(s),!n.getProgramParameter(s,n.LINK_STATUS)&&!n.isContextLost())throw new Error(n.getProgramInfoLog(s)??"WebGL");return{program:s,at:Object.fromEntries(Wm.map(a=>[a,n.getUniformLocation(s,a)]))}}class Ms{constructor(t,i){Le(this,"gl");Le(this,"body");Le(this,"points");Le(this,"surface");Le(this,"colors",new Uint8Array(In*2*4));this.canvas=t,this.model=i;const s=t.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"low-power"});if(!s)throw new Error("WebGL 2");this.gl=s,this.body=zr(s,Gm,Cm),this.points=zr(s,Im,Km),this.surface=s.createVertexArray(),s.bindVertexArray(this.surface),this.buffer(s.ARRAY_BUFFER,i.position),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,3,s.SHORT,!0,0,0),this.buffer(s.ARRAY_BUFFER,i.uv),s.enableVertexAttribArray(1),s.vertexAttribPointer(1,2,s.UNSIGNED_SHORT,!0,0,0),this.buffer(s.ELEMENT_ARRAY_BUFFER,i.index),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.NONE),this.texture(2,s.NEAREST),s.texImage2D(s.TEXTURE_2D,0,s.R8,i.size,i.size,0,s.RED,s.UNSIGNED_BYTE,i.parts),this.texture(4,s.LINEAR),s.texImage2D(s.TEXTURE_2D,0,s.R8,i.size,i.size,0,s.RED,s.UNSIGNED_BYTE,i.borders),this.texture(3,s.NEAREST);for(const{program:a,at:o}of[this.body,this.points])s.useProgram(a),s.uniform1i(o.uNormal,0),s.uniform1i(o.uTone,1),s.uniform1i(o.uParts,2),s.uniform1i(o.uPalette,3),s.uniform1i(o.uBorders,4);s.enable(s.DEPTH_TEST),s.enable(s.CULL_FACE),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA)}static async open(t){const i=new Ms(document.createElement("canvas"),t),{gl:s}=i;for(const[a,o]of[t.normal,t.tone].entries())await new Promise(requestAnimationFrame),i.texture(a,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAX_LEVEL,2),s.texImage2D(s.TEXTURE_2D,0,s.RGB8,s.RGB,s.UNSIGNED_BYTE,o),s.generateMipmap(s.TEXTURE_2D);return await new Promise(requestAnimationFrame),i}buffer(t,i){const{gl:s}=this,a=s.createBuffer();return s.bindBuffer(t,a),s.bufferData(t,i,s.STATIC_DRAW),a}texture(t,i){const{gl:s}=this;s.activeTexture(s.TEXTURE0+t),s.bindTexture(s.TEXTURE_2D,s.createTexture()),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,i),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,i===s.NEAREST?s.NEAREST:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}cloud(t){const{gl:i}=this,s=i.createVertexArray();i.bindVertexArray(s);const a=this.buffer(i.ARRAY_BUFFER,t);for(const[o,l,d,c]of[[0,3,i.SHORT,0],[1,2,i.UNSIGNED_SHORT,8],[2,4,i.UNSIGNED_BYTE,12]])i.enableVertexAttribArray(o),i.vertexAttribPointer(o,l,d,!0,tn,c);return{shape:s,buffer:a,count:t.byteLength/tn}}scrap({shape:t,buffer:i}){this.gl.deleteVertexArray(t),this.gl.deleteBuffer(i)}paint(t,i){const{gl:s}=this;this.colors.set(i,0),this.colors.set(t,In*4),s.activeTexture(s.TEXTURE3),s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,In,2,0,s.RGBA,s.UNSIGNED_BYTE,this.colors)}use({program:t,at:i},s,a,o){const{gl:l}=this;l.useProgram(t),l.bindVertexArray(s),l.uniformMatrix3fv(i.uTurn,!1,Lm(a.turn,a.tilt)),l.uniform2f(i.uCenter,...a.center),l.uniform2f(i.uScale,...a.scale),l.uniform1f(i.uDistance,a.distance),l.uniform1f(i.uMix,o)}draw(t,i,s,a,o){const{gl:l}=this,{width:d,height:c}=this.canvas;l.isContextLost()||!d||!c||(l.viewport(0,0,d,c),l.clear(l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT),this.use(this.body,this.surface,i,s),l.drawElements(l.TRIANGLES,this.model.index.length,l.UNSIGNED_SHORT,0),this.use(this.points,t.shape,i,s),l.uniform1f(this.points.at.uDot,Fm*o*a),l.enable(l.BLEND),l.depthMask(!1),l.drawArrays(l.POINTS,0,t.count),l.depthMask(!0),l.disable(l.BLEND))}get lost(){return this.gl.isContextLost()}dispose(){var t;(t=this.gl.getExtension("WEBGL_lose_context"))==null||t.loseContext()}}const Om=4.5;function Um(n,{fill:t,fills:i,finest:s,onReady:a}){let o=null,l=null,d=0,c=!1;const u=m=>{if(d=requestAnimationFrame(u),!o)return;const h=o(m),b={turn:h.turn,tilt:h.tilt,center:[0,h.middle??0],scale:[h.zoom/l.aspect(),h.zoom],distance:Om};l.draw(b,h.mix)},g=()=>Tm().then(m=>Ms.open(m)).then(m=>{if(c)return m.dispose();m.paint(Mm(t),Pm(t)),l=gm(n,m,{fills:i,finest:s,onPoints:h=>{h&&(a(),cancelAnimationFrame(d),d=requestAnimationFrame(u))},onLost:()=>{cancelAnimationFrame(d),l==null||l.remove(),l=null,g()}})}).catch(()=>{});return g(),{play:m=>{o=m},stop(){c=!0,cancelAnimationFrame(d),l==null||l.remove(),Dm()}}}const Zm=Yr([...te("brust"),...te("schultern"),...te("quadrizeps")],[...te("bauch"),...te("bizeps"),...te("unterarme")]),Ym=-.35,Qm=2*Math.PI/3e4;function qm(){const n=w.useRef(null),[t,i]=w.useState(!1);return w.useEffect(()=>{const s=Re();let a;const o=Um(n.current,{fill:Zm,fills:1.4,onReady:()=>i(!0)});return o.play(l=>{a??(a=l);const d=s?1/0:l-a;return{turn:Ym+(s?0:Qm*d),tilt:.07,middle:.16,zoom:1,mix:$l(_l(d,300,1400))}}),o.stop},[]),e.jsx("div",{className:`opening${t?" shown":""}`,"aria-hidden":"true",children:e.jsx("div",{ref:n})})}const Vm="Focus",Jm=()=>e.jsxs("div",{className:"welcome",children:[e.jsx(qm,{}),e.jsxs("h1",{children:[e.jsx("span",{children:r("Willkommen bei")})," ",Vm]})]}),Zt=(n,t)=>Array.from({length:t-n+1},(i,s)=>n+s),Xm=Zt(1,12);function $m({onDone:n,onClose:t}){var N;const i=R(),{profile:s}=i,a=(N=cs(i.bodyweights))==null?void 0:N.kg,[o,l]=w.useState((s==null?void 0:s.name)??""),[d,c]=w.useState(s==null?void 0:s.sex),[u,g]=w.useState((s==null?void 0:s.birth)??"2000-01-01"),[m,h]=w.useState((s==null?void 0:s.heightCm)??175),[b,f]=w.useState(a??75),[y,p]=w.useState(()=>Pi(i.plans,i.settings.weeklyGoal)),[k,A]=w.useState(new Set),v=o.trim().split(/\s+/)[0],S=Fa(y,v);w.useEffect(()=>{const z=$();!z.settings.weightUnit&&z.workouts.length===0&&X(ed(navigator.language))},[]);const j=z=>{if(_e({...s,name:o.trim(),sex:d,birth:k.has("birth")?s==null?void 0:s.birth:u,heightCm:k.has("height")?s==null?void 0:s.heightCm:m}),!k.has("weight")&&b!==a&&ca(b,_t(Date.now())),nd(y.length),X({seenIntro:rd,...!s&&{seenNews:ai,seenInbox:Date.now()}}),z==="fertig"){const{plan:P,wishes:D}=S.result();Hi(P,D,y)}n(z==="selbst")},x=z=>{const P=D=>A(G=>{const K=new Set(G);return D?K.add(z.id):K.delete(z.id),K});return{...z,cta:r("Weiter"),onNext:()=>P(!1),skip:{label:r("Später"),run:D=>{P(!0),D()}}}},B=[{id:"welcome",body:()=>e.jsx(Jm,{}),cta:r("Los geht’s"),corner:e.jsx(nm,{})},{id:"name",title:r("Wie heißt du?"),body:z=>e.jsx(_m,{name:o,onChange:l,onEnter:z}),cta:r("Weiter"),ready:!!v},{id:"sex",title:r("Bist du Mann oder Frau?"),body:()=>e.jsx(im,{value:d,onPick:c}),cta:r("Weiter"),ready:!!d,skip:{label:r("Später"),run:z=>(c(s==null?void 0:s.sex),z())}},x({id:"birth",title:r("Wann bist du geboren?"),body:()=>e.jsx(eg,{birth:u,onChange:g})}),{id:"units",title:r("Kilo oder Pfund?"),body:()=>e.jsx(dm,{}),cta:r("Weiter")},x({id:"height",title:r("Wie groß bist du?"),body:()=>e.jsx(Vh,{cm:m,onChange:h})}),x({id:"weight",title:r("Wie viel wiegst du?"),body:()=>e.jsx(Xh,{kg:b,onChange:f})}),{id:"days",title:r("Wann willst du trainieren?"),body:()=>e.jsx(Wa,{week:y,onChange:p}),cta:r("Weiter")},{id:"plan",title:r("Brauchst du einen Plan?"),body:z=>e.jsx(sm,{onBuild:z,onOwn:()=>j("selbst"),onKeep:i.plans.length?()=>j("keiner"):void 0})},...S.steps.map(z=>z.id==="result"?{...z,skip:{label:r("Später"),run:()=>j("keiner")}}:z)];return e.jsx(Ua,{label:r("Focus einrichten"),steps:B,onDone:()=>j("fertig"),onClose:t})}function _m({name:n,onChange:t,onEnter:i}){return e.jsxs("div",{className:"name-step",children:[e.jsx(Mi,{name:n}),e.jsx("input",{id:"intro-name",className:"intro-name","aria-label":r("Name"),placeholder:r("Name"),value:n,maxLength:30,autoFocus:!0,autoComplete:"given-name",autoCapitalize:"words",autoCorrect:"off",spellCheck:!1,enterKeyHint:"next",onChange:s=>t(s.target.value),onKeyDown:s=>{s.key==="Enter"&&n.trim()&&(s.currentTarget.blur(),i())}})]})}function eg({birth:n,onChange:t}){const i=new Date().getFullYear(),s=Rt(n),a=o=>t(l=>{const d={...Rt(l),...o};return sd(d.year,d.month,d.day)});return e.jsxs(e.Fragment,{children:[e.jsx(We,{value:String($r(n)??""),unit:r("JAHRE")}),e.jsxs("div",{className:"wheels",children:[e.jsx(pe,{label:r("Tag"),values:Zt(1,td(s.year,s.month)),value:s.day,format:o=>r("{n}.",{n:o}),onChange:o=>a({day:o})}),e.jsx(pe,{label:r("Monat"),values:Xm,value:s.month,format:o=>st[o-1],onChange:o=>a({month:o})}),e.jsx(pe,{label:r("Jahr"),values:Zt(i-100,i-10),value:s.year,onChange:o=>a({year:o})})]})]})}function ng(){const n=E();return e.jsx($m,{onClose:()=>n.pop(),onDone:t=>t?id(n):n.pop()})}function tg(){const n=E(),{plans:t,settings:i}=R(),[s,a]=w.useState(()=>Pi(t,i.weeklyGoal)),{steps:o,result:l}=Fa(s);return e.jsx(Ua,{label:r("Plan bauen lassen"),onClose:()=>n.pop(),steps:[{id:"days",title:r("Wann willst du trainieren?"),body:()=>e.jsx(Wa,{week:s,onChange:a}),cta:r("Weiter")},...o],onDone:()=>{const{plan:d,wishes:c}=l();Hi(d,c,s),n.pop()}})}const sg=()=>e.jsx(M,{title:r("Kraft-Level"),children:e.jsx(mt,{topics:["Kraft-Level"]})});function rg(){const[n,t]=w.useState(null),{result:i,run:s}=dn();w.useEffect(()=>{Li().then(t)},[]);const a=async()=>(await navigator.clipboard.writeText(n),r("Schlüssel kopiert"));return e.jsxs(M,{title:r("Schlüssel"),children:[e.jsxs("div",{className:"card backup-key",children:[e.jsx("code",{children:n}),e.jsx("p",{className:"sub",children:r("Nur mit diesem Schlüssel kommst du an dein Backup. Bewahre ihn sicher auf.")})]}),e.jsx("button",{className:"btn btn-fill",disabled:!n,onClick:()=>void s(a),children:r("Kopieren")}),e.jsx(cn,{result:i,pad:!0})]})}function ig(){const n=E(),{cloudBackup:t=!1,cloudBackupAt:i,lastBackupAt:s}=R().settings,a=w.useRef(null),o=dn(),l=dn(),[d,c]=w.useState();w.useEffect(()=>{Li().then(c)},[]);const u=t&&d!==null,g=async()=>(c(await ad()),X({cloudBackup:!0}),await Ys(),n.push({kind:"backupkey"}),null),m=()=>n.confirm(r("Automatisches Backup ausschalten? Das letzte Backup bleibt beim Server liegen."),r("Ausschalten"),()=>X({cloudBackup:!1})),h=async()=>(await Ys(),r("Gesichert")),b=async()=>await od()==="cancelled"?null:r("Backup erstellt"),f=async y=>r("Backup geladen: {workouts}",{workouts:me(await ld(y),"Training")});return e.jsxs(M,{title:r("Backup"),children:[e.jsx("div",{className:"section-label",children:r("Sichern")}),e.jsxs("div",{className:"list",children:[e.jsxs("label",{className:"row",children:[e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:r("Automatisches Backup")}),e.jsx("span",{className:"sub",children:r("Nach jedem Training, verschlüsselt")})]}),e.jsx("input",{id:"auto-backup",type:"checkbox",className:"switch",disabled:o.busy,checked:u,onChange:y=>y.target.checked?void o.run(g):m()})]}),u&&e.jsxs(e.Fragment,{children:[e.jsx(Ae,{label:r("Schlüssel"),onClick:()=>n.push({kind:"backupkey"})}),e.jsx(Bt,{label:r("Jetzt sichern"),value:i?Gi(i):r("Noch nie"),disabled:o.busy,onClick:()=>void o.run(h)})]})]}),e.jsx("div",{className:"list",children:e.jsx(Bt,{label:r("Als Datei sichern"),value:s?vn(s):r("Noch nie"),onClick:()=>void o.run(b)})}),e.jsx(cn,{result:o.result,pad:!0}),e.jsx("div",{className:"section-label",children:r("Wiederherstellen")}),e.jsxs("div",{className:"list",children:[e.jsx(Ae,{label:r("Mit Schlüssel"),onClick:()=>n.push({kind:"restore"})}),e.jsx(Bt,{label:r("Aus Datei"),onClick:()=>{var y;return(y=a.current)==null?void 0:y.click()}})]}),e.jsx(cn,{result:l.result,pad:!0}),e.jsx("input",{ref:a,id:"backup-file",type:"file",accept:"application/json,.json",hidden:!0,onChange:y=>{var k;const p=(k=y.target.files)==null?void 0:k[0];y.target.value="",p&&n.confirm(r("Backup laden? Alle Daten in der App werden durch das Backup ersetzt."),r("Laden"),()=>void l.run(()=>f(p)))}})]})}const Bt=({label:n,value:t,disabled:i,onClick:s})=>e.jsxs("button",{className:"row accent-row",disabled:i,onClick:s,children:[e.jsx("span",{className:"main",children:n}),t&&e.jsx("span",{className:"row-meta",children:t})]});function ag(){const n=[[r("Übungsbilder"),r("ExerciseDB von AscendAPI"),"https://ascendapi.com"],[r("Fotos der Studien"),"Pexels","https://www.pexels.com"],[r("Muskeln der 3D-Figur, bearbeitet"),mr.text,mr.url]];return e.jsx(M,{title:r("Quellen"),children:e.jsx("div",{className:"list full-sub",children:n.map(([t,i,s])=>e.jsx("a",{className:"row",href:s,target:"_blank",rel:"noreferrer",children:e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:t}),e.jsx("span",{className:"sub",children:i})]})},s))})})}function og(){const[n,t]=w.useState(kn);return e.jsx(M,{title:r("Sprache"),children:e.jsx("div",{className:"list",role:"radiogroup","aria-label":r("Sprache"),children:Object.keys(Gt).map(i=>e.jsxs("button",{className:"row",role:"radio","aria-checked":i===n,lang:i,onClick:()=>{t(i),Oa(i)},children:[e.jsx("span",{className:"main title",children:Gt[i]}),i===n&&e.jsx(bs,{})]},i))})})}function lg(){var o;const n=(o=R().profile)==null?void 0:o.photo,t=E(),i=w.useRef(null),s=()=>i.current.click(),a=()=>t.sheet({title:r("Profilbild"),actions:[{label:r("Anderes Foto wählen"),onClick:s},{label:r("Foto entfernen"),destructive:!0,onClick:()=>Ci(void 0)}]});return e.jsxs(e.Fragment,{children:[e.jsxs("button",{className:"photo-field",onClick:n?a:s,children:[e.jsx(Mi,{}),n?r("Foto ändern"):r("Foto hinzufügen")]}),e.jsx("input",{ref:i,type:"file",accept:"image/*",hidden:!0,onChange:l=>{var c;const d=(c=l.target.files)==null?void 0:c[0];l.target.value="",d&&t.push({kind:"photo",file:d})}})]})}const dg=()=>jn()==="cm"?Array.from({length:101},(n,t)=>[120+t,`${120+t} cm`]):Array.from({length:41},(n,t)=>[ws(47+t),Ht(47+t)]);function cg(){const n=R(),t=E(),i=n.profile??{name:""},[s,a]=w.useState(i.name),o=cs(n.bodyweights),l=new Date().getFullYear();return e.jsxs(M,{title:r("Persönliche Daten"),children:[e.jsx(lg,{}),e.jsx("div",{className:"list form",children:e.jsx(Kt,{id:"me-name",label:r("Name"),value:s,placeholder:r("Name"),onChange:d=>{a(d),d.trim()&&_e({...i,name:d.trim()})}})}),e.jsxs("div",{className:"list form",children:[e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Geschlecht")}),e.jsxs("select",{id:"me-sex",className:"field short",value:i.sex??"",onChange:d=>_e({...i,sex:d.target.value||void 0}),children:[e.jsx("option",{value:"",children:r("Keine Angabe")}),e.jsx("option",{value:"m",children:r("Mann")}),e.jsx("option",{value:"w",children:r("Frau")})]})]}),e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Geburtstag")}),e.jsx("input",{id:"me-birth",className:"field short",type:"date",value:i.birth??"",min:`${l-100}-01-01`,max:`${l-10}-12-31`,onChange:d=>{d.target.validity.valid&&_e({...i,birth:d.target.value||void 0})}})]}),e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Größe")}),e.jsxs("select",{id:"me-height",className:"field short",value:i.heightCm==null?"":jn()==="cm"?i.heightCm:ws(Ri(i.heightCm)),onChange:d=>_e({...i,heightCm:Number(d.target.value)||void 0}),children:[e.jsx("option",{value:"",children:r("Keine Angabe")}),dg().map(([d,c])=>e.jsx("option",{value:d,children:c},d))]})]}),e.jsx(Ae,{label:r("Gewicht"),value:o?Z(o.kg):void 0,onClick:()=>t.push({kind:"bodyweight"})})]})]})}const ug={zoom:1,x:0,y:0},Xa=4,Yt=(n,t,i)=>Math.min(i,Math.max(t,n)),$a=({width:n,height:t})=>Math.min(n,t);function hg(n,t){const i=Yt(t.zoom,1,Xa),s=(a,o)=>{const l=(o*i/$a(n)-1)/2;return Yt(a,-l,l)};return{zoom:i,x:s(t.x,n.width),y:s(t.y,n.height)}}function Br(n,t,i=0,s=0){const a=Yt(n.zoom*t,1,Xa),o=a/n.zoom;return{zoom:a,x:i-(i-n.x)*o,y:s-(s-n.y)*o}}function mg(n,{zoom:t,x:i,y:s}){const a=$a(n)/t;return{left:n.width/2-(i+.5)*a,top:n.height/2-(s+.5)*a,side:a}}const gg=1600,Rn=320;function _a(n,t,i){const s=document.createElement("canvas");s.width=Math.round(n),s.height=Math.round(t);const a=s.getContext("2d");return a.imageSmoothingQuality="high",i(a),s}async function bg(n){const t=URL.createObjectURL(n);try{const i=new Image;i.src=t,await i.decode();const s=Math.min(1,gg/Math.max(i.naturalWidth,i.naturalHeight)),[a,o]=[i.naturalWidth*s,i.naturalHeight*s];return _a(a,o,l=>l.drawImage(i,0,0,a,o))}finally{URL.revokeObjectURL(t)}}function fg(n,t){const{left:i,top:s,side:a}=mg(n,t);return _a(Rn,Rn,o=>o.drawImage(n,i,s,a,a,0,0,Rn,Rn)).toDataURL("image/jpeg",.86)}function Nr(n){const[t,i=t]=[...n];return{x:(t[0]+i[0])/2,y:(t[1]+i[1])/2,spread:Math.hypot(t[0]-i[0],t[1]-i[1])||1}}function pg({file:n}){const t=E(),[i,s]=w.useState(null),[a,o]=w.useState(!1),[l,d]=w.useState(ug),c=w.useRef(null),u=w.useRef(null),g=w.useRef(new Map);w.useEffect(()=>{let k=!0;return bg(n).then(A=>k&&s(A),()=>k&&o(!0)),()=>{k=!1}},[n]),w.useLayoutEffect(()=>{var A;const k=u.current;!k||!i||(k.width=i.width,k.height=i.height,(A=k.getContext("2d"))==null||A.drawImage(i,0,0))},[i]);const m=(k,A)=>{const v=c.current.getBoundingClientRect();return[(k-v.left)/v.width-.5,(A-v.top)/v.width-.5]},h=k=>i&&d(A=>hg(i,k(A))),b=k=>{const A=g.current;if(!A.has(k.pointerId))return;const v=Nr(A.values());A.set(k.pointerId,m(k.clientX,k.clientY));const S=Nr(A.values());h(j=>{const x=Br(j,S.spread/v.spread,v.x,v.y);return{...x,x:x.x+S.x-v.x,y:x.y+S.y-v.y}})},f=k=>g.current.delete(k.pointerId),y=()=>{i&&(Ci(fg(i,l)),t.pop())},p=i&&Math.min(i.width,i.height);return e.jsx(M,{title:r("Zuschneiden"),left:e.jsx(C,{label:r("Schließen"),onClick:()=>t.pop(),children:e.jsx(je,{})}),right:e.jsx(C,{label:r("Fertig"),tint:!0,disabled:!i,onClick:y,children:r("Fertig")}),children:a?e.jsx("p",{className:"sub center",children:r("Dieses Foto lässt sich nicht öffnen.")}):e.jsx("div",{className:"photo-stage",onPointerDown:k=>{g.current.size!==2&&(k.currentTarget.setPointerCapture(k.pointerId),g.current.set(k.pointerId,m(k.clientX,k.clientY)))},onPointerMove:b,onPointerUp:f,onPointerCancel:f,onWheel:k=>h(A=>Br(A,Math.exp(-k.deltaY/400),...m(k.clientX,k.clientY))),children:e.jsx("div",{ref:c,className:"photo-circle",children:i&&p&&e.jsx("canvas",{ref:u,style:{width:`${100*i.width/p}%`,transform:`translate(${(l.x*p/i.width-.5)*100}%, ${(l.y*p/i.height-.5)*100}%) scale(${l.zoom})`}})})})})}function wg(){const{plans:n,settings:t}=R(),{reminderEnabled:i=!1,reminderHour:s=8,trainingReminder:a=!1,trainingReminderHour:o=ji}=t,[l,d]=w.useState(null),{busy:c,result:u,run:g}=dn();w.useEffect(()=>{dd().then(d)},[]);const m=p=>p?r("Nächste Erinnerung: {date}, {time} Uhr.",{date:$e(p),time:Zn(p)}):null,h=async(p,k=s)=>{X({reminderEnabled:p,reminderHour:k});const A=await Xt();return p?m(A):null},b=async(p,k=o)=>{X({trainingReminder:p,trainingReminderHour:k});const A=await Lt();return p?m(A):null},f=async()=>{const p=await hd();return d(p),p!=="an"?null:(a&&await Lt(),i?h(!0):null)},y=async()=>(await md(),r("Test gesendet. Die Mitteilung sollte gleich kommen."));return e.jsxs(M,{title:r("Mitteilungen"),children:[l==="verweigert"?e.jsx("p",{className:"sub warn pad",children:r("In den iPhone-Einstellungen blockiert.")}):l==="nicht-moeglich"||l==="aus"&&!cd()?e.jsx("p",{className:"sub pad",children:r("Nur in der App vom Home-Bildschirm.")}):l==="aus"&&e.jsx("button",{className:"btn btn-fill",disabled:c,onClick:()=>void g(f),children:r("Mitteilungen aktivieren")}),l==="an"&&ud(n)&&e.jsxs("div",{className:"list form",children:[e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Erinnerung ans Training")}),e.jsx("input",{id:"training-toggle",type:"checkbox",className:"switch",checked:a,onChange:p=>void g(()=>b(p.target.checked))})]}),a&&e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Uhrzeit")}),e.jsx(Ce,{label:r("Uhrzeit"),value:o,min:5,max:22,format:Mt,onChange:p=>void g(()=>b(!0,p))})]})]}),l==="an"&&e.jsxs("div",{className:"list form",children:[e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Erinnerung ans Wiegen")}),e.jsx("input",{id:"reminder-toggle",type:"checkbox",className:"switch",checked:i,onChange:p=>void g(()=>h(p.target.checked))})]}),i&&e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Uhrzeit")}),e.jsx(Ce,{label:r("Uhrzeit"),value:s,min:5,max:21,format:Mt,onChange:p=>void g(()=>h(!0,p))})]})]}),l==="an"&&e.jsx("div",{className:"list",children:e.jsx("button",{className:"row accent-row",disabled:c,onClick:()=>void g(y),children:r("Test-Mitteilung senden")})}),e.jsx(cn,{result:u,pad:!0})]})}function kg(){const n=E(),[t,i]=w.useState(""),{busy:s,result:a,run:o}=dn(),l=async()=>r("Wiederhergestellt: {workouts}.",{workouts:me(await bd(t),"Training")});return e.jsxs(M,{title:r("Wiederherstellen"),children:[e.jsx("div",{className:"search-box code-input",children:e.jsx("input",{id:"restore-code",placeholder:r("Wiederherstellungsschlüssel"),autoCapitalize:"characters",autoCorrect:"off",spellCheck:!1,value:t,onChange:d=>i(d.target.value)})}),e.jsx("p",{className:"sub pad",children:r("Ersetzt alle Daten in der App.")}),e.jsx("button",{className:"btn btn-fill",disabled:s||gd(t).length<24,onClick:()=>n.confirm(r("Wiederherstellen? Alle Daten in der App werden durch das Backup ersetzt."),r("Wiederherstellen"),()=>void o(l)),children:r("Wiederherstellen")}),e.jsx(cn,{result:a,pad:!0})]})}const yg=[["kg","kg"],["lb","lb"]],Ag=[["cm","cm"],["ft","ft"]];function xg(){return R(),e.jsx(M,{title:r("Einheiten"),children:e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Gewicht")}),e.jsx(oe,{small:!0,label:r("Gewicht"),options:yg,value:bn(),onChange:n=>X({weightUnit:n})})]}),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Größe")}),e.jsx(oe,{small:!0,label:r("Größe"),options:Ag,value:jn(),onChange:n=>X({heightUnit:n})})]})]})})}function vg(){const{connected:n,data:t,busy:i,error:s}=fd(),a=E();return e.jsxs(M,{title:r("Uhr"),children:[e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"watch-head",children:[e.jsx("span",{className:"watch-logo","aria-hidden":"true",children:"C"}),e.jsxs("div",{className:"main",children:[e.jsx("div",{className:"title",children:"COROS"}),e.jsx("div",{className:"sub",children:n?t?r("Abgeglichen {when}",{when:Gi(t.syncedAt)}):r("Verbunden"):r("Nicht verbunden")})]})]}),n?e.jsxs("div",{className:"stack",children:[e.jsx("button",{className:"btn btn-gray",disabled:i,onClick:()=>void pd(!0),children:i?r("Gleicht ab …"):r("Jetzt abgleichen")}),e.jsx("button",{className:"btn btn-gray",onClick:()=>a.confirm(r("COROS trennen? Focus löscht die Daten der Uhr und den Zugang."),r("Trennen"),()=>void wd()),children:r("Trennen")})]}):e.jsx("button",{className:"btn btn-fill",disabled:i,onClick:()=>void kd(),children:r("Mit COROS verbinden")}),s&&e.jsx("p",{className:"sub warn",children:s})]}),n&&t&&t.activities.length>0&&e.jsx(Sg,{data:t})]})}function Sg({data:n}){const t=R(),i=Se(t.workouts),s=[...n.activities].sort((a,o)=>(o.start??0)-(a.start??0)).slice(0,10);return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:r("Aufzeichnungen")}),e.jsx("div",{className:"list",children:s.map(a=>{const o=i.find(l=>ns(l,[a]));return e.jsxs("div",{className:"row",children:[e.jsxs("div",{className:"main",children:[e.jsx("div",{className:"title",children:Kr(a)}),e.jsxs("div",{className:"sub",children:[a.start!=null?`${ae(a.start)} ${Zn(a.start)}`:a.date,a.durationSec?` · ${Ir(a.durationSec)}`:""]})]}),e.jsx("span",{className:`row-meta${o?" accent":""}`,children:o?o.title:r("Kein Training")})]},a.id)})})]})}function jg(){const{goals:n=[],workouts:t}=R(),i=E(),s=L();return n.length===0?null:e.jsxs("section",{className:"group",children:[e.jsx("div",{className:"section-label",children:r("Ziele")}),e.jsx("div",{className:"list",children:n.map(a=>{var l;const o=_r(a,t);return e.jsxs("button",{className:"row with-thumb",onClick:()=>i.push({kind:"exercise",id:a.exerciseId,view:"fortschritt"}),children:[e.jsx(ne,{exerciseId:a.exerciseId}),e.jsxs("span",{className:"main goal-main",children:[e.jsx("span",{className:"title",children:((l=s(a.exerciseId))==null?void 0:l.name)??r("Gelöschte Übung")}),e.jsx(Ns,{share:o.share}),e.jsx("span",{className:"sub",children:Ra(o)})]}),e.jsx("span",{className:"best-value",children:e.jsx("b",{children:Fe(a.kind,a.target)})})]},a.exerciseId)})})]})}function zg(){const{workouts:n,bodyweights:t,profile:i}=R(),s=E(),a=L(),o=w.useMemo(()=>Nu({workouts:n,bodyweights:t,profile:i}),[n,t,i]);return o.length===0?null:e.jsxs("section",{className:"group",children:[e.jsx("div",{className:"section-label",children:r("Kraft-Level")}),e.jsx("div",{className:"list",children:o.map(l=>{var d;return e.jsxs("button",{className:"row with-thumb",onClick:()=>s.push({kind:"exercise",id:l.exerciseId,view:"fortschritt"}),children:[e.jsx(ne,{exerciseId:l.exerciseId}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:(d=a(l.exerciseId))==null?void 0:d.name}),e.jsx("span",{className:"sub",children:Tu(l)})]}),e.jsx("span",{className:"best-value",children:e.jsx("b",{children:Ea(l)})})]},l.exerciseId)})})]})}const Bg=10;function Ng(){var y;const n=L(),{timeline:t,best:i}=ct(),[s,a]=w.useState(""),[o,l]=w.useState("neu"),d=w.useMemo(()=>yd(t),[t]),[c,u]=w.useState(d.at(-1).month),g=((y=d.find(p=>p.month===c))==null?void 0:y.count)??0;if(i.length===0)return e.jsx(M,{title:r("Rekorde"),children:e.jsx("p",{className:"sub pad",children:r("Noch keine Rekorde")})});const m=i.flatMap(p=>n(p.exerciseId)??[]),h=s?new Set(ya(m,s,null).map(p=>p.id)):null,b=h?i.filter(p=>h.has(p.exerciseId)):i,f=o==="neu"?[{title:"",items:b}]:wn.map(p=>({title:I[p],items:b.filter(k=>{var A;return((A=n(k.exerciseId))==null?void 0:A.muscle)===p})})).filter(p=>p.items.length>0);return e.jsxs(M,{title:r("Rekorde"),children:[t.length>0&&e.jsxs("div",{className:"card",children:[e.jsxs("div",{className:"big-num",children:[g,e.jsx("small",{children:g===1?r("REKORD"):r("REKORDE")})]}),e.jsx("p",{className:"sub",children:Or(c)}),e.jsx(Ha,{bars:d.map(p=>({key:p.month,label:ti(p.month),value:p.count})),picked:c,onPick:u,label:r("Rekorde pro Monat"),height:130})]}),e.jsx(jg,{}),e.jsx(zg,{}),i.length>=Bg&&e.jsx(Ss,{id:"records-search",value:s,onChange:a}),e.jsx(oe,{options:[["neu",r("Neueste")],["muskel",r("Muskelgruppe")]],value:o,onChange:l,label:r("Sortieren")}),f.map(p=>e.jsxs("section",{className:"group",children:[p.title&&e.jsx("div",{className:"section-label",children:p.title}),e.jsx(Tg,{items:p.items})]},p.title))]})}function Tg({items:n}){const t=E();return e.jsx("div",{className:"list",children:n.map(i=>e.jsx("button",{className:"row with-thumb",onClick:()=>t.push({kind:"exercise",id:i.exerciseId,view:"fortschritt"}),children:e.jsx(Ad,{best:i})},i.exerciseId))})}function eo({value:n,text:t,label:i}){return e.jsxs("div",{className:"recovery-body",children:[e.jsxs("div",{className:"recovery-text",children:[i&&e.jsx("div",{className:"label",children:i}),e.jsxs("div",{className:"big-num",children:[Math.round(n*100),e.jsx("small",{children:"%"})]}),t&&e.jsx("p",{className:"sub",children:t})]}),e.jsx(Ii,{value:n,label:xd(n)})]})}function Dg({value:n,text:t}){const i=E();return e.jsxs("button",{className:"card recovery-card",onClick:()=>i.push({kind:"recovery"}),children:[e.jsx(On,{title:r("Erholung")}),e.jsx(eo,{value:n,text:t})]})}const Eg=n=>n[0].toUpperCase()+n.slice(1),Rg=n=>r("{n} %",{n:Math.round(n*100)});function Pg(){const n=E(),{muscles:t,ofMuscles:i,ofWatch:s,overall:a,now:o}=fi(6e4),l=t.filter(u=>u.readyAt),d=t.filter(u=>!u.readyAt).sort((u,g)=>(u.lastTrained??o)-(g.lastTrained??o)),c=(u,g,m)=>e.jsxs("button",{className:"card",onClick:()=>n.push({kind:"muscle",group:u.group,week:Te(o)}),children:[e.jsx(qn,{group:u.group,color:vd}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:I[u.group]}),e.jsx("span",{className:"sub",children:g})]}),m,e.jsx(Q,{})]},u.group);return e.jsxs(M,{title:r("Erholung"),children:[e.jsx("div",{className:"card recovery-hero",children:e.jsx(eo,{label:r("Gesamt"),value:a,text:s!=null?r("Muskeln {muscles} % · Uhr {watch} %",{muscles:Math.round(i*100),watch:Math.round(s*100)}):void 0})}),l.length>0&&e.jsxs("section",{className:"group",children:[e.jsxs("div",{className:"section-label split",children:[r("Noch müde"),e.jsx("span",{children:l.length})]}),e.jsx("div",{className:"muscle-cards",children:l.map(u=>c(u,Eg(r("bereit {when}",{when:Ki(u.readyAt,o)})),e.jsx(Ii,{small:!0,value:u.recovery,label:Rg(u.recovery)})))})]}),d.length>0&&e.jsxs("section",{className:"group",children:[e.jsxs("div",{className:"section-label split",children:[r("Bereit"),e.jsx("span",{children:d.length})]}),e.jsx("div",{className:"muscle-cards",children:d.map(u=>c(u,u.lastTrained?r("Zuletzt {when}",{when:Jt(u.lastTrained,o)}):r("Noch nicht trainiert"),e.jsx(jd,{on:!0})))})]}),e.jsx(Mg,{}),e.jsx(mt,{topics:["Erholung"]})]})}function Mg(){return Sd(es()),null}function no(n,t){const i=Fi(n,t),s=[];n.endedAt!=null&&s.push([r("Dauer"),...zd(Wi(n))]),s.push([r("Sätze"),`${i.sets}`]),i.volume>0&&s.push([r("Volumen"),at(V(i.volume)),ye()]),i.reps>0&&s.push([r("Wiederholungen"),`${i.reps}`]);for(const a of Object.keys(i.seconds))i.seconds[a]>0&&s.push([Oi[a],Y(i.seconds[a]),"MIN"]);return s}const Tr="#d6dae3",Hg="#97979d",Lg="#a9adb8",Gg=.7,Pn={width:Ui,height:Dd};function Cg(n){const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.style.cssText="position:fixed;width:0;height:0";const i=n.map(a=>{const o=document.createElementNS("http://www.w3.org/2000/svg","path");return o.setAttribute("d",a),t.appendChild(o)});document.body.append(t);const s=i.map(a=>a.getBBox());return t.remove(),s}function Ig(n,t,i,s,a,o){const{body:l,lines:d,folds:c}=Bd[t],u=Nd(t,i),g=Cg(u.map(([,h])=>h)),m=()=>{u.forEach(([h,b],f)=>{const y=i[h]??Hg,{y:p,height:k}=g[f],A=n.createLinearGradient(0,p,0,p+k);A.addColorStop(0,Td[y]??y),A.addColorStop(1,y),n.fillStyle=A,n.fill(new Path2D(b))}),n.lineWidth=Gg,n.lineCap="round",n.strokeStyle=Tr,n.stroke(new Path2D(d)),n.strokeStyle=Lg,c&&n.stroke(new Path2D(c))};n.save(),n.translate(s,a),n.scale(o,o),n.fillStyle=Tr,n.fill(new Path2D(l)),m(),n.translate(Ui,0),n.scale(-1,1),m(),n.restore()}const[en,Mn]=[1080,1920],he=84,De=en-2*he,hn="#fff",Qt="rgba(235, 235, 245, 0.62)",Kg="rgba(84, 84, 88, 0.6)",Oe='-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif',Hn=`ui-rounded, "SF Pro Rounded", ${Oe}`;function Ee(n,t,i,s,a,[o,l,d],c){n.fillStyle=c,n.font=`${o} ${l}px ${d}`;const u=n.measureText(t).width,g=Math.min(1,a/u);return n.font=`${o} ${l*g}px ${d}`,n.fillText(t,i,s),u*g}function Dr(n,t){n.fillStyle=Kg,n.fillRect(he,t,De,2)}function Fg(n,t,i){const s=De/t.length,a=(d,[,c,u=""])=>{n.font=`700 ${d}px ${Hn}`;const g=n.measureText(c).width;return n.font=`700 ${d/2}px ${Hn}`,g+(u?n.measureText(u).width+10:0)},o=Math.max(...t.map(d=>a(92,d))),l=92*Math.min(1,(s-28)/o);t.forEach(([d,c,u],g)=>{const m=he+g*s;Ee(n,d,m,i,s-28,[600,36,Oe],Qt);const h=Ee(n,c,m,i+92,s,[700,l,Hn],hn);u&&Ee(n,u,m+h+10,i+92,s,[700,l/2,Hn],Qt)})}function Wg(n,t,i){const s=new Path2D(Rd);t.forEach((a,o)=>{const l=i+o*66;n.save(),n.translate(he-6,l-38),n.scale(2,2),n.strokeStyle=hn,n.lineWidth=2,n.lineCap=n.lineJoin="round",n.stroke(s),n.restore(),Ee(n,a,he+62,l,De-62,[600,40,Oe],hn)})}function Og(n,t){n.strokeStyle=Ed,n.lineWidth=11,n.beginPath(),n.arc(he+22,t-16,17,0,2*Math.PI),n.stroke(),Ee(n,"Focus",he+60,t,De,[800,46,Oe],hn)}function Ug({title:n,date:t,facts:i,records:s,fill:a}){const o=document.createElement("canvas");o.width=en,o.height=Mn;const l=o.getContext("2d",{alpha:!1});l.fillStyle="#000",l.fillRect(0,0,en,Mn);const d=l.createRadialGradient(950,-190,0,950,-190,1200);d.addColorStop(0,"rgba(255, 100, 24, 0.5)"),d.addColorStop(.45,"rgba(255, 62, 8, 0.15)"),d.addColorStop(1,"rgba(255, 50, 0, 0)"),l.fillStyle=d,l.fillRect(0,0,en,Mn),Ee(l,n,he,262,De,[800,104,Oe],hn),Ee(l,t,he,330,De,[500,42,Oe],Qt);const c=Mn-104,u=s.slice(0,3),g=c-134-(u.length-1)*66,m=(u.length?g-118:c-156)-92;Og(l,c),u.length&&(Wg(l,u,g),Dr(l,g-78)),Fg(l,i,m),Dr(l,m-78);const[h,b]=[392,m-118],f=70,y=Math.min((b-h)/Pn.height,(De-f)/2/Pn.width),p=Pn.width*y;return ls.forEach((k,A)=>{const v=(en-f)/2-p+A*(p+f);Ig(l,k,a,v,(h+b-Pn.height*y)/2,y)}),o}async function Zg(n,{find:t,timeline:i}){const s=Ug({title:n.title,date:tt(n.startedAt),facts:no(n,t).slice(0,3),records:Yi(i,n.id).map(o=>{var l,d;return`${((l=t(o.exerciseId))==null?void 0:l.name)??r("Übung")} ${Qi(o,(d=t(o.exerciseId))==null?void 0:d.timed)}`}),fill:ot(ze(n.entries.filter(o=>ss(o.sets).length>0),t).filter(Qr))}),a=await new Promise(o=>s.toBlob(o,"image/jpeg",.93));return new File([a],`focus-${we(n.startedAt)}.jpg`,{type:"image/jpeg"})}function Yg({id:n}){const t=R().workouts.find(l=>l.id===n),i=E(),s=ct(),[a,o]=w.useState(null);return w.useEffect(()=>{if(!t)return;let l,d=!0;return Zg(t,s).then(c=>{d&&(l=URL.createObjectURL(c),o({file:c,url:l}))}),()=>{d=!1,l&&URL.revokeObjectURL(l)}},[t]),t?e.jsxs(M,{title:r("Training teilen"),left:e.jsx(C,{label:r("Schließen"),onClick:()=>i.pop(),children:e.jsx(je,{})}),children:[e.jsx("div",{className:"share-view",children:a&&e.jsx("img",{src:a.url,alt:r("Bild von {title}",{title:t.title})})}),e.jsx("div",{className:"start-dock",children:e.jsxs("button",{className:"btn live-cta icon-text",disabled:!a,onClick:()=>a&&void Pd(a.file),children:[e.jsx(Zi,{}),r("Teilen")]})})]}):e.jsx(re,{title:r("Training teilen"),text:r("Dieses Training gibt es nicht mehr.")})}function Qg(n){ee(t=>{t.hold={setId:n,startedAt:Date.now()+Vi*1e3},t.rest=null})}function qg(){let n=!1;return ee(t=>{var c;if(!t.hold)return;const{setId:i,startedAt:s}=t.hold;t.hold=null;const a=(c=Ue(t))==null?void 0:c.entries.find(u=>u.sets.some(g=>g.id===i)),o=a==null?void 0:a.sets.find(u=>u.id===i),l=a&&Pe($(),a.exerciseId);if(!o||!l)return;const d=Md((Date.now()-s)/1e3,qi(l,o.reps??l.repMin));d<1||(o.reps=d,o.weight??(o.weight=0),n=!0)}),n}const Er=340,Vg=260,Jg=140;function qt({id:n,order:t,kind:i,below:s,children:a}){const[o,l]=w.useState({id:n,order:t}),[d,c]=w.useState(null),u=w.useRef(null),g=w.useRef(null),m=w.useRef(null);return(o.id!==n||o.order!==t)&&(l({id:n,order:t}),o.id!==n&&c({id:o.id,dir:t<o.order?-1:1})),w.useLayoutEffect(()=>{const h=m.current,b=g.current;if(!u.current)return;if(!d||!h||!b){u.current.style.clipPath="";return}const f=()=>c(B=>B===d?null:B);if(Re())return f();const y=i==="page",p=y?Math.max(h.offsetHeight,b.offsetHeight):b.offsetHeight*.7,k=Nt(h)??0,A=Nt(b)??d.dir*p,v=s==null?void 0:s.current,S=v&&h.offsetHeight?h.offsetHeight+(Nt(v)??0)-b.offsetHeight:0;for(const B of[h,b,v])for(const N of(B==null?void 0:B.getAnimations())??[])N.cancel();y&&(u.current.style.clipPath=`inset(0 -100vw ${-Math.max(S,0)}px)`);const j=B=>`translate3d(0, ${B}px, 0)`,x={duration:y?Er:Vg,easing:Xn};b.animate([{transform:j(A),opacity:0},{transform:j(0),opacity:1}],x),S&&v.animate([{transform:j(S)},{transform:j(0)}],x),h.animate([{transform:j(k),opacity:1},{transform:j(-d.dir*p),opacity:0}],{...x,duration:y?Er:Jg,fill:"forwards"}).finished.then(f,()=>{})},[d]),e.jsxs("div",{ref:u,className:`swap swap-${i}`,children:[d&&e.jsx("div",{ref:m,className:"swap-old","aria-hidden":"true",inert:!0,children:a(d.id)},d.id),e.jsx("div",{ref:g,children:a(n)},n)]})}const Nt=n=>n.getAnimations().length?new DOMMatrix(getComputedStyle(n).transform).m42:null,Rr=()=>innerWidth<350?168:224;function Xg({ex:n,set:t,onTarget:i,onStop:s}){const{hold:a}=R(),o=(a==null?void 0:a.setId)===t.id?a.startedAt:null,l=Ji(o==null?null:100),d=t.reps??n.repMin,c=o==null?0:(l-o)/1e3,u=qi(n,d),{side:g,sec:m,over:h}=Gd(c,u),b=d+Vi,f=o!=null,y=f&&m<0,p=w.useRef(c);w.useEffect(()=>{const v=u.sides===2?[0,d,b,b+d]:[0,d];for(const S of v)f&&p.current<S&&c>=S&&c<S+1.5&&Hd();p.current=c},[c,d,o]);const k=f&&h&&!t.done;if(w.useEffect(()=>{k&&s()},[k]),t.done)return e.jsxs("div",{className:"hold",children:[e.jsxs("div",{className:"hold-ring",children:[e.jsx(ln,{value:1,max:1,size:Rr(),stroke:11}),e.jsxs("div",{className:"hold-time",children:[e.jsx("b",{children:Y(t.reps??0)}),u.sides===2&&e.jsx("span",{children:r("Je Seite")})]})]}),e.jsxs("button",{className:"btn btn-fill live-cta done",disabled:!0,children:[e.jsx(_,{}),r("Geschafft")]})]});const A=f?y?g===2?r("Seite wechseln"):r("Bereit machen"):u.sides===1?r("Ziel {time}",{time:lt(d)}):g===1?r("Linke Seite"):r("Rechte Seite"):u.sides===2?r("Je Seite"):r("Ziel");return e.jsxs("div",{className:`hold${f?" running":""}`,children:[e.jsx(Qn,{name:r("Zielzeit"),onStep:v=>i(Ld(d,v)),children:e.jsxs("div",{className:"hold-ring",children:[e.jsx(Xi,{start:f?o+(g===2?b*1e3:0):null,seconds:d,size:Rr(),stroke:11}),e.jsxs("div",{className:"hold-time",role:"timer",children:[e.jsx("b",{className:y?"accent":"",children:f?y?Math.ceil(-m):Y(Math.floor(m)):Y(d)}),e.jsxs("span",{children:[A,t.weight?` · ${Z(t.weight)}`:""]}),u.sides===2&&e.jsxs("span",{className:"hold-sides","aria-hidden":"true",children:[e.jsx("i",{className:f?"on":""}),e.jsx("i",{className:g===2?"on":""})]})]})]})}),e.jsx("button",{className:"btn btn-fill live-cta",onClick:()=>{$i(),f?s():Qg(t.id)},children:f?y&&g===1?r("Abbrechen"):r("Stopp"):r("Zeit starten")})]})}const mn=Cd(null),$g=mn.use,Pr=()=>mn.set(null);function _g(n,t,i){var l,d;const s=$(),a=((d=(l=s.workouts.find(c=>c.id===n))==null?void 0:l.entries.find(c=>c.id===t))==null?void 0:d.sets)??[],o=a.findIndex(c=>c.id===i);o<0||(mn.set({workoutId:n,entryId:t,index:o,set:a[o],rest:s.rest,hold:s.hold??null}),_i(n,t,i))}function eb(){const n=mn.get();mn.set(null),n&&ee(t=>{var s,a;const i=(s=t.workouts.find(o=>o.id===n.workoutId))==null?void 0:s.entries.find(o=>o.id===n.entryId);!i||t.activeWorkoutId!==n.workoutId||(i.sets.splice(n.index,0,n.set),!t.rest&&!t.hold&&n.rest&&n.rest.endsAt>Date.now()&&(t.rest=n.rest),!t.hold&&!t.rest&&((a=n.hold)==null?void 0:a.setId)===n.set.id&&(t.hold=n.hold))})}const nb=450;function tb({className:n,onDelete:t,onHold:i,children:s}){const a=w.useRef(null),o=w.useRef(null),l=w.useRef(null),d=w.useRef(null),c=w.useRef(null),u=w.useRef(!1),g=w.useRef(!1),m=()=>{c.current&&clearTimeout(c.current)};w.useEffect(()=>m,[]);const h=(k,A)=>{for(const v of[o.current,l.current])v&&(v.style.transition=A?"transform 0.2s ease-out, width 0.2s ease-out":"none");o.current&&(o.current.style.transform=k?`translateX(${k}px)`:""),l.current&&(l.current.style.width=`${-k}px`)},b=()=>{const k=a.current;if(!k||Re())return t();g.current=!0,h(-k.offsetWidth,!0),setTimeout(t,180)},f=k=>{u.current=!1,!(k.button!==0||g.current||d.current)&&(d.current={id:k.pointerId,x:k.clientX,y:k.clientY,at:Date.now(),swiping:!1},k.target!==document.activeElement&&(c.current=setTimeout(()=>{var A,v;d.current=null,u.current=!0,(v=(A=document.activeElement)==null?void 0:A.blur)==null||v.call(A),i()},nb)))},y=k=>{var j;const A=d.current;if((A==null?void 0:A.id)!==k.pointerId)return;const v=k.clientX-A.x,S=k.clientY-A.y;if(!A.swiping){if(Math.hypot(v,S)<10)return;if(m(),v>0||Math.abs(v)<Math.abs(S)*1.3){d.current=null;return}A.swiping=!0,u.current=!0,(j=a.current)==null||j.setPointerCapture(k.pointerId)}h(Math.min(0,v),!1)},p=(k,A=!1)=>{var x;const v=d.current;if((v==null?void 0:v.id)!==k.pointerId||(m(),d.current=null,!v.swiping))return;const S=v.x-k.clientX,j=S>60&&S/(Date.now()-v.at)>.6;!A&&(j||S>(((x=a.current)==null?void 0:x.offsetWidth)??0)*.4)?b():h(0,!0)};return e.jsxs("div",{ref:a,className:"swipe",onPointerDown:f,onPointerMove:y,onPointerUp:p,onPointerCancel:k=>p(k,!0),onTouchEnd:k=>u.current&&k.cancelable&&k.preventDefault(),onContextMenu:k=>k.preventDefault(),onFocusCapture:k=>u.current&&k.target.blur(),onClickCapture:k=>{u.current&&(u.current=!1,k.preventDefault(),k.stopPropagation())},children:[e.jsx("div",{ref:l,className:"swipe-red","aria-hidden":"true",children:e.jsx(Id,{})}),e.jsx("div",{ref:o,className:n,children:s})]})}function to({workoutId:n,entry:t,ex:i,last:s,onCheck:a,children:o}){const l=E(),d=a?t.sets.findIndex(h=>!h.done):-1,c=w.useRef(null);fn(c,".swipe, .set-add, .live-below",t.sets.length);const u=An(i),g=!!i&&Kd(i);let m=0;return e.jsxs("div",{ref:c,className:`list set-list${u?"":" no-weight"}${a?"":" logged"}`,children:[o,e.jsxs("div",{className:"set-heads","aria-hidden":"true",children:[e.jsx("span",{children:r("Satz")}),e.jsx("span",{children:r("Vorher")}),u&&e.jsx("span",{children:ye()}),e.jsx("span",{children:i!=null&&i.timed?g?"MIN":ea(i)?r("SEK JE SEITE"):r("SEK"):r("WDH")})]}),e.jsxs("div",{className:"set-rows",style:{"--n":t.sets.length,"--at":d<0?t.sets.length-1:d},children:[e.jsx("i",{className:`set-now${d<0?" off":""}`,"aria-hidden":"true"}),t.sets.map((h,b)=>{const f=h.warmup?0:++m,y=!!a&&h.done,p=h.warmup?void 0:s[f-1],k=S=>na(n,t.id,h.id,S),A=()=>(a?_g:_i)(n,t.id,h.id),v=()=>l.sheet({title:h.warmup?r("Aufwärmsatz"):r("Satz {n}",{n:f}),actions:[...y?[{label:r("Doch nicht geschafft"),onClick:()=>a(h)}]:[],...a&&!y&&(i!=null&&i.timed)&&$n(h)?[{label:r("Als geschafft eintragen"),onClick:()=>a(h)}]:[],...u?[{label:h.warmup?r("Als Arbeitssatz zählen"):r("Als Aufwärmsatz markieren"),onClick:()=>Fd(n,t.id,h.id)}]:[],{label:r("Satz löschen"),destructive:!0,onClick:A}]});return e.jsxs(tb,{className:`set-line doable${y?" is-done":""}${b===d?" now":""}`,onDelete:A,onHold:v,children:[e.jsx("button",{className:"set-no tick","aria-label":`${h.warmup?r("Aufwärmsatz, Optionen"):r("Satz {n}, Optionen",{n:f})}${y?`, ${r("geschafft")}`:""}`,onClick:v,children:y?e.jsx(_,{}):h.warmup?r("A|Aufwärmsatz"):f}),e.jsx("span",{className:"set-before",children:p?p.weight?`${Ie(V(p.weight))} × ${p.reps}`:g?Y(p.reps):p.reps:"–"}),u&&e.jsx("label",{children:e.jsx(As,{value:h.weight,done:y,onCommit:S=>k({weight:S})})}),e.jsx("label",{children:e.jsx(ys,{clock:g,label:g?r("Zeit"):i!=null&&i.timed?r("Sekunden"):r("Wiederholungen"),value:h.reps,done:y,onCommit:S=>k({reps:S==null?null:Math.round(S)})})})]},h.id)})]}),e.jsxs("div",{className:"set-add",children:[e.jsx("button",{onClick:()=>Qs(n,t.id,!1),children:r("Satz")}),u&&e.jsx("button",{onClick:()=>Qs(n,t.id,!0),children:r("Aufwärmsatz")})]})]})}function so(n,t){const i=E(),s=L(),{id:a,entries:o}=n,l=o.findIndex(c=>c.id===t.id),d=()=>Ca(i,{list:o,at:l,name:c=>{var u;return((u=s(o[c].exerciseId))==null?void 0:u.name)??r("Übung")},onJoin:c=>Vs(a,t.id,o[c].id),onNew:c=>{for(const u of c){const g=it(a,u);g&&Vs(a,t.id,g)}},onSplit:()=>Od(a,t.id)});return[{label:r("Supersatz"),onClick:d},{label:r("Nach oben"),disabled:l===0,onClick:()=>qs(a,t.id,-1)},{label:r("Nach unten"),disabled:l===o.length-1,onClick:()=>qs(a,t.id,1)},{label:r("Aus dem Training entfernen"),destructive:!0,onClick:()=>Wd(a,t.id)}]}function sb({workout:n,entry:t,held:i,onCheck:s}){const a=R(),o=E(),l=L(),d=ve(l(t.exerciseId),t),c=w.useMemo(()=>xn(a.workouts,t.exerciseId,{excludeId:n.id,reps:{repMin:t.repMin,repMax:t.repMax}}),[a.workouts,t.exerciseId,t.repMin,t.repMax,n.id]),[u,g]=w.useState(!1),m=so(n,t);if(!d)return null;const h=ks(t),b=t.sets.find(z=>!z.done),f=t.sets.find(z=>z.id===i&&z.done)??b,y=!n.planId,p=us(d,c,Math.max(1,y&&(c==null?void 0:c.sets.length)||h.length)),k=f?h.indexOf(f)+1:0,A=f?t.sets.indexOf(f):t.sets.length,v=An(d)&&ki(a.workouts,d.id,n.id),S=d.equipment==="koerpergewicht",j=z=>f&&na(n.id,t.id,f.id,z),x=f?f.warmup?r("Aufwärmsatz"):y?r("Satz {n}",{n:k}):r("Satz {n} von {total}",{n:k,total:h.length}):y?me(h.length,"Satz"):r("Geschafft"),B=z=>f&&e.jsx(qt,{id:f.id,order:t.sets.indexOf(f),kind:"roll",children:P=>{const D=t.sets.find(G=>G.id===P);return D&&e.jsx("div",{className:"metric",children:z(D)})}}),N=z=>e.jsx(Qn,{name:r("Wiederholungen"),label:r("Ziel {n}",{n:xi(d)}),onStep:P=>j({reps:z.reps?Math.max(1,z.reps+P):d.repMin}),children:B(P=>e.jsxs(e.Fragment,{children:[e.jsx(ys,{big:!0,label:r("Wiederholungen"),value:P.reps,onCommit:D=>j({reps:D==null?null:Math.round(D)})}),e.jsx("small",{children:r("WDH")})]}))});return e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"live-head",children:[e.jsx("button",{className:"live-open","aria-label":r("{name} ansehen",{name:d.name}),onClick:()=>o.push({kind:"exercise",id:d.id}),children:e.jsx(ne,{exerciseId:d.id,size:64,moving:!0})}),e.jsxs("div",{className:"main",children:[e.jsx("h1",{className:/\S{17}/.test(d.name)?"longest":d.name.length>18||/\S{15}/.test(d.name)?"long":"",onClick:()=>o.push({kind:"exercise",id:d.id}),children:d.name}),e.jsx("div",{className:"live-step",children:e.jsx(qt,{id:x,order:A,kind:"roll",children:z=>z})})]}),e.jsx("button",{className:"icon-btn","aria-label":r("Optionen für {name}",{name:d.name}),onClick:()=>o.sheet({title:d.name,actions:[{label:d.note?r("Notiz bearbeiten"):r("Notiz hinzufügen"),onClick:()=>g(!0)},...m]}),children:e.jsx(ht,{})})]}),e.jsx(rb,{ex:d,editing:u,setEditing:g}),f&&d.timed&&e.jsx(Xg,{ex:d,set:f,onTarget:z=>j({reps:z}),onStop:()=>s(f)}),f&&!d.timed&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"card set-input",children:[S&&N(f),e.jsx(Qn,{name:r("Gewicht"),label:S?r("Zusatzgewicht"):d.equipment==="kurzhantel"?r("Pro Hand"):r("Gewicht"),onStep:z=>j({weight:Jr(f.weight??0,d.step,z)}),children:B(z=>e.jsxs(e.Fragment,{children:[e.jsx(As,{big:!0,value:z.weight,onCommit:P=>j({weight:P})}),e.jsx("small",{children:ye()})]}))}),!S&&N(f)]}),e.jsxs("button",{className:`btn btn-fill live-cta${f.done?" done":""}`,disabled:f.done||!$n(f),onClick:()=>s(f),children:[e.jsx(_,{}),f.done?r("Geschafft"):r("Satz geschafft")]})]}),!f&&y&&e.jsxs("button",{className:"btn btn-fill live-cta",onClick:()=>Ud(n.id,t.id),children:[e.jsx(le,{}),t.superset?r("Runde hinzufügen"):r("Satz hinzufügen")]}),(p.increase||v)&&e.jsxs("div",{className:"live-last",children:[p.increase&&e.jsx("span",{className:"accent",children:r("{weight} mehr als zuletzt",{weight:Z(Vr(d.step))})}),v&&e.jsx("span",{className:"stalled",children:r("Seit 3 Trainings kein Fortschritt")})]}),e.jsx(to,{workoutId:n.id,entry:t,ex:d,last:(c==null?void 0:c.sets)??[],onCheck:s})]})}function rb({ex:n,editing:t,setEditing:i}){return t?e.jsx("textarea",{className:"live-note","aria-label":r("Notiz"),placeholder:r("z. B. Sitz auf Stufe 4"),defaultValue:n.note,maxLength:200,rows:1,autoFocus:!0,enterKeyHint:"done",onFocus:s=>s.currentTarget.setSelectionRange(s.currentTarget.value.length,s.currentTarget.value.length),onKeyDown:ge,onBlur:s=>{Zd(n.id,s.currentTarget.value),i(!1)}}):n.note?e.jsx("button",{className:"live-note","aria-label":r("Notiz: {note}, bearbeiten",{note:n.note}),onClick:()=>i(!0),children:n.note}):null}function ib({picked:n}){const t=R(),i=t.rest,s=Ji(i?250:null),a=i?s>=i.endsAt:!1;if(!i)return null;const o=Ue(t),l=o&&ta(o,n),d=(l==null?void 0:l.entry)??(o&&sa(o)),c=d&&Pe(t,d.exerciseId),u=Math.max(0,(i.endsAt-s)/1e3);return e.jsxs("div",{className:`restbar glass${a?" over":""}`,role:"timer",children:[e.jsxs("div",{className:"rest-next",children:[e.jsx("b",{children:c==null?void 0:c.name}),l&&e.jsx("span",{children:Yd(l,c==null?void 0:c.timed)})]}),e.jsx("button",{className:"rest-more","aria-label":r("Trainingsmenü öffnen"),onClick:()=>Gn.set(!0),children:e.jsx(ht,{})}),e.jsx(Xi,{start:i.endsAt-i.total*1e3,seconds:i.total,size:40,stroke:14,empty:!0}),e.jsxs("div",{className:"main",children:[e.jsx("div",{className:"rest-label",children:a?r("Pause vorbei"):r("Pause")}),e.jsx("div",{className:"rest-clock",children:Y(u)})]}),!a&&e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"pill",onClick:()=>Js(-15),"aria-label":r("15 Sekunden weniger"),children:"−15"}),e.jsx("button",{className:"pill",onClick:()=>Js(15),"aria-label":r("15 Sekunden mehr"),children:"+15"})]}),e.jsx("button",{className:"pill accent",onClick:Qd,children:a?"OK":r("Weiter|Pause")})]})}function ab({entries:n,current:t,free:i,onPick:s}){const a=L(),[o,l]=ms(n,t?n.indexOf(t):-1),d=o<l,c=w.useRef([]);d&&(c.current=n.slice(o,l+1));const u=js(t==null?void 0:t.id,l-o);return e.jsx("div",{className:`fold${d?" on":""}`,inert:!d,children:e.jsx("div",{ref:u,className:"super-strip",role:"group","aria-label":r("Supersatz"),children:c.current.map(g=>{var f;const m=ks(g),h=m.filter(y=>y.done).length,b=g.id===(t==null?void 0:t.id);return e.jsxs("button",{className:b?"on":"","aria-current":b?"step":void 0,onClick:()=>s(g.id),children:[e.jsx(ne,{exerciseId:g.exerciseId,size:36}),e.jsxs("span",{className:"main",children:[e.jsx("b",{children:((f=a(g.exerciseId))==null?void 0:f.name)??r("Übung")}),e.jsx("span",{className:!i&&Yn(g)?"done":"",children:i?h:`${h}/${m.length}`})]})]},g.id)})})})}const ob=5e3;function lb(){const n=$g(),{shown:t,leaving:i}=ra(n),s=R().rest!=null;return w.useEffect(()=>{if(!n)return;const a=setTimeout(Pr,ob);return()=>clearTimeout(a)},[n]),w.useEffect(()=>Pr,[]),t?e.jsxs("div",{className:`undo-bar${s?" high":""}${i?" leaving":""}`,role:"status",inert:i,children:[e.jsx("span",{children:t.set.warmup?r("Aufwärmsatz gelöscht"):r("Satz gelöscht")}),e.jsx("button",{onClick:eb,children:r("Rückgängig")})]},t.set.id):null}const db=450,Mr="ende";function cb({grow:n=!1}){const t=Ue(R()),i=w.useRef(null),s=Et(4,i),a=E(),o=w.useRef(!1);w.useLayoutEffect(()=>{n&&i.current&&Xs(i.current,"open")},[]);const l=()=>a.leave($s),d=async()=>{o.current||!i.current||(o.current=!0,await Xs(i.current,"closed"),a.leave($s,!0))};return e.jsxs("div",{ref:i,className:`push live-layer${n?" grow":""}${s?" scrolled":""}`,role:"dialog","aria-label":r("Laufendes Training"),children:[t&&e.jsx(ub,{workout:t,onMinimize:d,onEnd:l,toTop:()=>{var c;return(c=i.current)==null?void 0:c.scrollTo({top:0,behavior:Re()?"auto":"smooth"})}}),e.jsx("div",{className:"live-veil"})]})}function ub({workout:n,onMinimize:t,onEnd:i,toTop:s}){var Ze,H;const a=E(),o=L();qd(!0);const l=ra(Gn.use()||null),[d,c]=w.useState(null),[u,g]=w.useState(null),m=w.useRef(null),h=w.useRef(null);w.useEffect(()=>()=>clearTimeout(h.current??void 0),[]),w.useEffect(()=>()=>Gn.set(!1),[]);const b=n.entries.flatMap(T=>T.sets),f=Fi(n,o),y=b.filter(T=>!T.warmup),p=y.filter(T=>T.done).length,k=b.filter(T=>!T.done).length,A=!n.planId,v=A?sa(n):n.entries.find(T=>T.id===d)??((Ze=ta(n))==null?void 0:Ze.entry)??null,S=v&&o(v.exerciseId),j=f.volume+f.reps===0,x=S!=null&&S.timed?Me(S):j?Object.keys(f.seconds).find(T=>f.seconds[T]>0):void 0,B=T=>{clearTimeout(h.current??void 0),g(null),A?_s(n.id,T):c(T),s()},N=(H=n.entries.find(T=>T.id!==(v==null?void 0:v.id)&&!Yn(T)))==null?void 0:H.exerciseId;w.useEffect(()=>{const T=N&&o(N);T&&Vd(T)},[N]);const z=()=>a.push({kind:"picker",title:r("Übung hinzufügen"),onPick:T=>T.forEach(O=>it(n.id,O))}),P=()=>{i(),nc()},D=()=>a.confirm(r("Training verwerfen? Alles aus diesem Training wird gelöscht."),r("Training verwerfen"),P),G=()=>{i();const T=tc();T&&(a.push({kind:"summary",id:T}),sc(0))},K=()=>{b.some(T=>T.done)?k>0?a.sheet({title:k===1?r("1 Satz ist noch offen und wird nicht gespeichert."):r("{n} Sätze sind noch offen und werden nicht gespeichert.",{n:k}),actions:[{label:r("Trotzdem beenden"),onClick:G}]}):G():a.confirm(r("Noch kein Satz geschafft. Ohne Sätze wird nichts gespeichert."),r("Training verwerfen"),P)},bt=(T,O)=>{var q,Ye;$i(),(Ye=(q=document.activeElement)==null?void 0:q.blur)==null||Ye.call(q),setTimeout(()=>{var Nn,Hs;if(((Nn=$().hold)==null?void 0:Nn.setId)===O.id&&!qg())return;clearTimeout(h.current??void 0),_d(n.id,T,O.id);const de=Ue($()),be=de==null?void 0:de.entries.find(ft=>ft.id===T);if(!de||!((Hs=be==null?void 0:be.sets.find(ft=>ft.id===O.id))!=null&&Hs.done))return;const He=ec(de,be);He!==be&&(c(T),g(O.id),h.current=setTimeout(()=>{A&&He&&_s(n.id,He.id),c(null),s()},db))},0)},Bn=T=>{const O=n.entries.find(q=>q.id===T);return O?e.jsx(sb,{workout:n,entry:O,held:u,onCheck:q=>bt(O.id,q)}):T!==Mr?null:n.entries.length>0?e.jsxs("section",{className:"live-done",children:[e.jsx(ln,{value:1,max:1,size:170,stroke:15}),e.jsx("h1",{children:r("Alle Sätze geschafft")}),e.jsxs("button",{className:"btn btn-fill live-cta",onClick:K,children:[e.jsx(_,{}),r("Training beenden")]})]}):e.jsx("section",{className:"live-done",children:e.jsxs("button",{className:"btn btn-fill live-cta",onClick:z,children:[e.jsx(le,{}),r("Übung hinzufügen")]})})};return e.jsxs("div",{className:"screen live",children:[e.jsxs("div",{className:"live-bar",children:[e.jsx(C,{label:r("Training verkleinern"),onClick:t,children:e.jsx(Jd,{})}),e.jsx("span",{className:"live-title",children:n.title}),e.jsx("span",{className:"live-ring",role:"img","aria-label":r("{done} von {n} Sätzen",{done:p,n:y.length}),children:!A&&e.jsx(ln,{value:p,max:y.length,size:44,stroke:17})})]}),e.jsx(ab,{entries:n.entries,current:v,free:A,onPick:B}),e.jsx(qt,{id:(v==null?void 0:v.id)??Mr,order:v?n.entries.indexOf(v):n.entries.length,kind:"page",below:m,children:Bn}),n.entries.length>0&&e.jsxs("div",{ref:m,className:"live-below",children:[e.jsxs("div",{className:"live-metrics small",children:[e.jsx(J,{value:p,unit:!A&&`/${y.length}`,label:r("Sätze")}),x?e.jsx(J,{value:Y(f.seconds[x]),unit:"MIN",label:Oi[x]}):f.volume===0&&f.reps>0?e.jsx(J,{value:f.reps,label:r("Wiederholungen")}):e.jsx(J,{value:at(V(f.volume)),unit:ye(),label:r("Volumen")})]}),e.jsx("div",{className:"section-label",children:r("Ablauf")}),e.jsxs("div",{className:"list",children:[n.entries.map((T,O)=>{var He;const q=ks(T),Ye=!A&&Yn(T),de=q.filter(Nn=>Nn.done).length,be=T.id===(v==null?void 0:v.id);return e.jsxs("button",{className:`row with-thumb flow doable${Ye?" is-done":be?" on":""}`,"aria-current":be?"step":void 0,onClick:()=>B(T.id),children:[e.jsx(Es,{list:n.entries,i:O,size:44}),e.jsxs("span",{className:"main",children:[e.jsx(zn,{list:n.entries,i:O}),e.jsx("span",{className:"title",children:((He=o(T.exerciseId))==null?void 0:He.name)??r("Übung")})]}),Ye?e.jsx(ia,{}):e.jsx("span",{className:"row-meta",children:A?de>0&&me(de,"Satz"):`${de}/${q.length}`})]},T.id)}),e.jsx(et,{label:r("Übung hinzufügen"),onClick:z})]})]}),e.jsx(lb,{}),e.jsx(ib,{picked:u?null:v}),e.jsx(Xd,{startedAt:n.startedAt,onAdd:z}),l.shown&&e.jsx($d,{leaving:l.leaving,startedAt:n.startedAt,onClose:()=>Gn.set(!1),onFinish:K,onAdd:z,onDiscard:D})]})}function hb({planId:n,dayId:t}){const i=R(),s=E(),a=L(),o=w.useMemo(()=>rc(i.workouts,a),[i.workouts,a]),l=i.plans.find(p=>p.id===n),d=l==null?void 0:l.days.find(p=>p.id===t);if(!l||!d)return e.jsx(re,{title:r("Training"),text:r("Diesen Trainingstag gibt es nicht mehr.")});const c=Se(i.workouts).find(p=>p.dayId===d.id),u=ze(d.items,a),g=aa(d,a),m=o.muscles.filter(p=>u.some(An)&&g.includes(p.group)).sort((p,k)=>p.recovery-k.recovery),h=m.find(p=>p.recovery<.9),b=!!i.activeWorkoutId,f=Ue(i),y=new Set((f==null?void 0:f.dayId)===d.id?f.entries.filter(Yn).map(p=>p.exerciseId):[]);return e.jsxs(M,{title:"",right:e.jsx(C,{label:r("Bearbeiten"),onClick:()=>s.push({kind:"dayedit",planId:n,dayId:t}),children:e.jsx(ut,{})}),children:[e.jsxs("header",{className:"day-head",children:[e.jsx(oa,{exercises:u}),e.jsxs("div",{className:"main",children:[e.jsx("h1",{children:W(d)}),e.jsx("p",{className:"sub",children:W(l)===W(d)?c&&vn(c.startedAt):[W(l),c&&Jt(c.startedAt)].filter(Boolean).join(" · ")})]})]}),e.jsxs("div",{className:"live-metrics small three",children:[e.jsx(J,{value:d.items.length,label:d.items.length===1?r("Übung"):r("Übungen")}),e.jsx(J,{value:Sn(d.items),label:r("Sätze")}),e.jsx(J,{value:_n(d,a,i.workouts).min,unit:"MIN",label:r("Dauer")})]}),m.length>0&&e.jsx(Dg,{value:m.reduce((p,k)=>p+k.recovery,0)/m.length,text:h?[r("{muscle} {n} %",{muscle:I[h.group],n:Math.round(h.recovery*100)}),h.readyAt&&r("bereit {when}",{when:Ki(h.readyAt)})].filter(Boolean).join(" · "):r("Alle Muskeln bereit")}),e.jsx("div",{className:"section-label",children:r("Übungen")}),e.jsx("div",{className:"list",children:d.items.map((p,k)=>{const A=ve(a(p.exerciseId),p);if(!A)return null;const v=y.has(A.id),S=us(A,xn(i.workouts,A.id,{reps:p}),p.sets);return e.jsxs("button",{className:`row with-thumb doable${v?" is-done":""}`,onClick:()=>s.push({kind:"exercise",id:A.id}),children:[e.jsx(Es,{list:d.items,i:k}),e.jsxs("span",{className:"main",children:[e.jsx(zn,{list:d.items,i:k}),e.jsx("span",{className:"title",children:A.name}),e.jsxs("span",{className:"sub",children:[p.sets," × ",Ai(A),ea(A)?` ${r("je Seite")}`:"",S.weight?` · ${Z(S.weight)}`:S.weight===0?"":` · ${r("Gewicht offen")}`,S.increase?` ${r("(mehr Gewicht)")}`:""]})]}),v?e.jsx(ia,{}):e.jsx(Q,{})]},`${p.exerciseId}-${k}`)})}),e.jsx(Ba,{exercises:u,title:r("Muskeln in diesem Training")}),e.jsx("div",{className:"start-dock",children:e.jsxs("button",{className:"btn btn-fill start-btn",disabled:b,onClick:()=>da(n,t),children:[e.jsx(la,{}),b?r("Ein Training läuft schon"):r("Training starten")]})})]})}const Tt=Array.from({length:72},(n,t)=>(t+1)*5);function mb({resumed:n}){const t=R(),i=E(),s=w.useRef(null),{log:a}=t,[o]=w.useState(a);if(fn(s,".log-page > *",(a==null?void 0:a.entries.map(h=>`${h.id}${h.sets.length}`).join())??""),!a)return e.jsx(re,{title:r("Training"),text:r("Dieses Training gibt es nicht mehr.")});const{filled:l,empty:d}=Pc(a),c=Mc(a),u=()=>{i.pop(),Kc()},g=()=>{i.pop(),Fc()},m=()=>i.push({kind:"picker",title:r("Übungen hinzufügen"),onPick:h=>h.forEach(b=>it(a.id,b))});return e.jsx(M,{title:a.of?r("Training bearbeiten"):r("Training eintragen"),heading:e.jsx("input",{className:"nav-name name-input","aria-label":r("Name des Trainings"),value:a.title,placeholder:r("Freies Training"),autoCapitalize:"sentences",enterKeyHint:"done",onChange:h=>It(b=>void(b.title=h.target.value)),onKeyDown:ge}),left:e.jsx(C,{label:r("Schließen"),onClick:()=>n||a!==o?i.confirm(r("Änderungen verwerfen?"),r("Verwerfen"),u):u(),children:e.jsx(je,{})}),right:e.jsx(C,{label:r("Sichern"),tint:l>0&&c,disabled:l===0||!c,onClick:()=>d>0?i.sheet({title:r("Leere Sätze werden weggelassen."),actions:[{label:r("Sichern"),onClick:g}]}):g(),children:r("Sichern")}),children:e.jsxs("div",{ref:s,className:"log-page",children:[e.jsx(gb,{log:a}),!c&&e.jsx("p",{className:"form-error",children:r("Dieses Training endet erst später.")}),a.entries.map((h,b)=>e.jsx(bb,{log:a,entry:h,at:b},h.id)),a.entries.length===0?e.jsx("button",{className:"btn btn-fill",onClick:m,children:r("Übungen auswählen")}):e.jsx("div",{className:"list",children:e.jsx(et,{label:r("Übungen hinzufügen"),onClick:m})})]})})}function gb({log:n}){const t=pn(),i=Math.max(1,Wi(n)),s=Tt.includes(i)?Tt:[...Tt,i].sort((o,l)=>o-l),a=o=>{o!=null&&It(l=>void Object.assign(l,{startedAt:o,endedAt:o+i*6e4}))};return e.jsxs("div",{className:"list form",children:[e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Tag")}),e.jsx("input",{className:"field short",type:"date",value:we(n.startedAt),max:we(t),onChange:o=>{const l=o.target.validity.valid?Vt(o.target.value):null;l!=null&&a(ba(n.startedAt,l))}})]}),e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Beginn")}),e.jsx("input",{className:"field short",type:"time",value:ic(n.startedAt),onChange:o=>a(Dc(n.startedAt,o.target.value))})]}),e.jsxs("label",{className:"row",children:[e.jsx("span",{className:"title main",children:r("Dauer")}),e.jsx("select",{className:"field short",value:i,onChange:o=>It(l=>void(l.endedAt=l.startedAt+Number(o.target.value)*6e4)),children:s.map(o=>e.jsx("option",{value:o,children:ac(o)},o))})]})]})}function bb({log:n,entry:t,at:i}){const{workouts:s}=R(),a=E(),o=ve(L()(t.exerciseId),t),l=so(n,t),{exerciseId:d,repMin:c,repMax:u}=t,g=w.useMemo(()=>xn(s,d,{before:n.startedAt,excludeId:n.of,reps:{repMin:c,repMax:u}}),[s,d,n.startedAt,n.of,c,u]),m=(o==null?void 0:o.name)??r("Gelöschte Übung");return e.jsx("section",{className:`log-entry${fs(n.entries,i)?"":" tied"}`,children:e.jsx(to,{workoutId:n.id,entry:t,ex:o,last:(g==null?void 0:g.sets)??[],children:e.jsxs("div",{className:"log-head",children:[e.jsx(ne,{exerciseId:d,size:44}),e.jsxs("div",{className:"main",children:[e.jsx(zn,{list:n.entries,i}),e.jsx("h2",{children:m})]}),e.jsx("button",{className:"icon-btn","aria-label":r("Optionen für {name}",{name:m}),onClick:()=>a.sheet({title:m,actions:l}),children:e.jsx(ht,{})})]})})})}const fb=450,pb=130,Hr=220,wb=8,Dt=130;function kb({keys:n,label:t,editing:i,onHold:s,onMove:a,children:o}){const l=w.useRef(null);fn(l,".wiggle-slot, .push-body > *",`${n.length} ${i}`);const d=w.useRef(null),c=w.useRef(!1),[u,g]=w.useState(null);w.useEffect(()=>{const S=l.current,j=x=>{var B;(B=d.current)!=null&&B.lifted&&x.cancelable&&x.preventDefault()};return S.addEventListener("touchmove",j,{passive:!1}),()=>{var x,B;S.removeEventListener("touchmove",j),clearTimeout((x=d.current)==null?void 0:x.timer),cancelAnimationFrame(((B=d.current)==null?void 0:B.raf)??0)}},[]);const m=()=>l.current.closest(".push"),h=()=>[...l.current.children].map(S=>({top:S.offsetTop,h:S.offsetHeight})),b=S=>S.slots??(S.slots=h()),f=S=>S.length>1?S[1].top-S[0].top-S[0].h:0,y=S=>{const j=b(S),x=j[S.from],B=S.at-S.y+m().scrollTop-S.scroll,N=x.top+x.h/2+B;S.to=j.filter((z,P)=>P!==S.from&&N>z.top+z.h/2).length,g({from:S.from,to:S.to,dy:B})},p=(S,j)=>{if(c.current=!1,S.button!==0||d.current||u||S.target.closest("input, .take-off, .wo-play"))return;const x=S.currentTarget,B=S.pointerId,N={from:j,to:j,x:S.clientX,y:S.clientY,at:S.clientY,scroll:m().scrollTop,lifted:!1,slots:null,timer:0,raf:0};N.timer=setTimeout(()=>{N.lifted=c.current=!0,i||s(),x.setPointerCapture(B),g({from:j,to:j,dy:0});const z=()=>{N.raf=requestAnimationFrame(z);const P=window.innerHeight-Dt,D=N.at<Dt?N.at-Dt:N.at>P?N.at-P:0;D&&(m().scrollTop+=D/9,y(N))};N.raf=requestAnimationFrame(z)},i?pb:fb),d.current=N},k=S=>{const j=d.current;j&&(j.at=S.clientY,j.lifted?y(j):Math.hypot(S.clientX-j.x,S.clientY-j.y)>wb&&A())},A=()=>{const S=d.current;if(!S||(d.current=null,clearTimeout(S.timer),cancelAnimationFrame(S.raf),!S.lifted))return;const j=b(S),{from:x,to:B}=S,z=(B>x?j.slice(x+1,B+1):j.slice(B,x)).reduce((P,D)=>P+D.h+f(j),0)*(B>x?1:-1);g({from:x,to:B,dy:z,dropped:!0}),setTimeout(()=>oc.flushSync(()=>{g(null),B!==x&&a(x,B)}),Re()?0:Hr)},v=S=>{if(!u)return;const j=`transform ${Hr}ms ${Xn}`;if(S===u.from)return{transform:`translate3d(0, ${u.dy}px, 0)`,zIndex:2,transition:u.dropped?j:void 0};const x=h(),B=x[u.from].h+f(x);return{transform:`translate3d(0, ${S>u.from&&S<=u.to?-B:S<u.from&&S>=u.to?B:0}px, 0)`,transition:j}};return e.jsx("div",{ref:l,className:"wiggle-list",onContextMenu:S=>S.preventDefault(),onClickCapture:S=>{c.current&&(c.current=!1,S.stopPropagation(),S.preventDefault())},children:n.map((S,j)=>e.jsx("div",{className:`wiggle-slot${(u==null?void 0:u.from)===j&&!u.dropped?" lifted":""}`,style:v(j),tabIndex:i?0:void 0,role:i?"group":void 0,"aria-label":i?r("{name} verschieben",{name:t(j)}):void 0,onPointerDown:x=>p(x,j),onPointerMove:k,onPointerUp:A,onPointerCancel:A,onKeyDown:x=>{const B=j+(x.key==="ArrowUp"?-1:x.key==="ArrowDown"?1:0);!i||x.target!==x.currentTarget||B===j||B<0||B>=n.length||(x.preventDefault(),a(j,B))},children:o(j)},S))})}function yb({plan:n,day:t,editing:i}){const s=R(),a=E(),o=L(),l=t.items.length===0,d=i||l,c=Se(s.workouts).find(b=>b.dayId===t.id),u=lc(t).map(b=>Ke[b].slice(0,2)).join(", ")||c&&vn(c.startedAt),g=t.items.length>5?t.items.slice(0,4):t.items,m=t.items.length-g.length,h=()=>a.confirm(r("„{name}“ löschen?",{name:W(t)}),r("Tag löschen"),()=>Ni(n.id,t.id));return e.jsxs("div",{className:`day-card${i?" wiggle":""}`,onClick:()=>a.push({kind:d?"dayedit":"day",planId:n.id,dayId:t.id}),children:[i&&e.jsx("button",{className:"take-off","aria-label":r("{name} löschen",{name:W(t)}),onClick:b=>{b.stopPropagation(),h()},children:e.jsx(dc,{})}),e.jsxs("div",{className:"day-card-top",children:[l?e.jsx("span",{className:"muscle-badge plus-badge",children:e.jsx(le,{})}):e.jsx(ps,{exercises:ze(t.items,o)}),e.jsxs("div",{className:"main",children:[i?e.jsx("input",{className:"day-card-title name-input","aria-label":r("Name des Trainings"),value:t.name,placeholder:r("Name"),autoCapitalize:"sentences",enterKeyHint:"done",onClick:b=>b.stopPropagation(),onChange:b=>ie(n.id,f=>void(f.days.find(y=>y.id===t.id).name=b.target.value)),onKeyDown:ge}):e.jsx("button",{className:"day-card-title",children:W(t)}),e.jsx("span",{className:"sub",children:l?r("Übungen hinzufügen"):aa(t,o).map(b=>I[b]).join(", ")||I.ganzkoerper})]}),!d&&!s.activeWorkoutId&&e.jsx("button",{className:"wo-play","aria-label":r("{name} starten",{name:W(t)}),onClick:b=>{b.stopPropagation(),da(n.id,t.id)},children:e.jsx(la,{})})]}),!l&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"day-card-thumbs",children:[g.map((b,f)=>e.jsx(ne,{exerciseId:b.exerciseId,size:56},`${b.exerciseId}-${f}`)),m>0&&e.jsxs("span",{className:"day-card-more",children:["+",m]})]}),e.jsxs("div",{className:"wk-foot",children:[e.jsx(J,{value:_n(t,o,s.workouts).min,unit:"MIN"}),e.jsx(vi,{n:Sn(t.items)}),u&&e.jsx("span",{className:"wk-when",children:u})]})]})]})}function Ab({id:n,edit:t=!1}){const i=R(),s=E(),[a,o]=w.useState(t),l=i.plans.find(d=>d.id===n);return l?e.jsxs(M,{title:W(l),heading:a&&e.jsx("input",{className:"nav-name name-input","aria-label":r("Name des Plans"),value:l.name,placeholder:r("Name des Plans"),autoCapitalize:"sentences",enterKeyHint:"done",onChange:d=>ie(n,c=>void(c.name=d.target.value)),onKeyDown:ge}),right:a?e.jsx(C,{label:r("Fertig"),tint:!0,onClick:()=>o(!1),children:r("Fertig")}):e.jsx(C,{label:r("Plan bearbeiten"),onClick:()=>o(!0),children:e.jsx(ut,{})}),children:[e.jsx(kb,{keys:l.days.map(d=>d.id),label:d=>W(l.days[d]),editing:a,onHold:()=>o(!0),onMove:(d,c)=>ie(n,u=>Bi(u.days,d,c)),children:d=>e.jsx(yb,{plan:l,day:l.days[d],editing:a})}),(a||l.days.length===0)&&e.jsx(cc,{title:r("Tag hinzufügen"),onClick:()=>zi(n)}),a&&e.jsx(ii,{label:r("Plan löschen"),onClick:()=>s.confirm(r("„{name}“ löschen? Deine Trainings bleiben erhalten.",{name:W(l)}),r("Plan löschen"),()=>{s.leave(d=>uc(d)===n),hc(n)})})]}):e.jsx(re,{title:r("Plan"),text:r("Diesen Plan gibt es nicht mehr.")})}function ro({workoutId:n}){const t=E();return e.jsx(C,{label:r("Training teilen"),onClick:()=>t.push({kind:"share",id:n}),children:e.jsx(Zi,{})})}function io({w:n}){const{plans:t}=R(),i=E(),s=L();if(n.planId||mc(n)===0)return null;const a=l=>i.push({kind:"dayedit",...gc(n.id,l,s)}),o=()=>{if(t.length===0)return a(null);i.sheet({title:r("Als Plan sichern"),actions:[{label:r("Neuer Plan"),onClick:()=>a(null)},...t.map(l=>({label:r("Neuer Tag in „{name}“",{name:W(l)}),onClick:()=>a(l.id)}))]})};return e.jsx("div",{className:"list",children:e.jsx(Ae,{label:r("Als Plan sichern"),onClick:o})})}function ao({w:n}){const t=L(),i=Zn(n.startedAt);return e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"day-head",children:[e.jsx(oa,{exercises:ze(n.entries,t)}),e.jsxs("div",{className:"main",children:[e.jsx("h1",{children:n.title}),e.jsx("p",{className:"sub",children:r("{time} Uhr",{time:n.endedAt==null?i:`${i}–${Zn($t(n))}`})})]})]}),e.jsx(xb,{w:n})]})}function xb({w:n}){var s;const t=ns(n,((s=es())==null?void 0:s.activities)??[]),i=no(n,L());return(t==null?void 0:t.avgHr)!=null&&i.push([r("Ø Puls"),`${t.avgHr}`,"BPM"]),(t==null?void 0:t.maxHr)!=null&&i.push([r("Max. Puls"),`${t.maxHr}`,"BPM"]),(t==null?void 0:t.kcal)!=null&&i.push([r("Kalorien"),`${t.kcal}`,"KCAL"]),e.jsx("div",{className:"facts",children:i.map(([a,o,l])=>e.jsxs("div",{children:[e.jsx("div",{className:"metric-label",children:a}),e.jsx(J,{value:o,unit:l})]},a))})}function oo({w:n}){const t=L();return e.jsx(Ba,{exercises:ze(n.entries.filter(i=>ss(i.sets).length>0),t)})}function vb(n,t){const i=Qi(n,t);switch(n.kind){case"gewicht":return r("{weight}, so schwer wie noch nie",{weight:i});case"1rm":return r("{set}, beste Leistung bisher",{set:i});case"wdh":return r("{reps} am Stück",{reps:i})}}function Sb({id:n}){w.useEffect(bc,[]);const t=R(),i=L(),s=E(),{timeline:a}=ct(),o=t.workouts.find(h=>h.id===n);if(!o)return e.jsx(re,{title:r("Training"),text:r("Dieses Training gibt es nicht mehr.")});const l=h=>{var b;return((b=i(h))==null?void 0:b.name)??r("Übung")},d=Yi(a,o.id),c=fc(o).map(({exerciseId:h,sets:b})=>{var f;return{exerciseId:h,sets:b,cmp:ei(i(h))&&ni(b,xn(t.workouts,h,{before:o.startedAt,excludeId:o.id}),(f=i(h))==null?void 0:f.timed)}}),u=pc(t.workouts,Te(o.startedAt)).length,g=t.settings.weeklyGoal,m=wc(t.goals??[],t.workouts,o.id);return e.jsxs(M,{title:tt(o.startedAt),left:null,right:e.jsx(ro,{workoutId:o.id}),children:[e.jsx(ao,{w:o}),e.jsxs("div",{className:"card week-card",children:[e.jsx(ln,{value:u,max:g,size:72,stroke:16}),e.jsxs("div",{children:[e.jsx("div",{className:"metric-label",children:r("Diese Woche")}),e.jsx(J,{value:u,unit:`/${g}`})]})]}),m.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:m.length===1?r("Ziel erreicht"):r("Ziele erreicht")}),e.jsx("div",{className:"list",children:m.map(h=>e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"trophy",children:e.jsx(an,{})}),e.jsx("span",{className:"main title",children:l(h.exerciseId)}),e.jsx("span",{className:"row-meta",children:Fe(h.kind,h.target)})]},h.exerciseId))})]}),d.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"section-label",children:d.length===1?r("Neuer Rekord"):r("Neue Rekorde")}),e.jsx("div",{className:"list full-sub",children:d.map(h=>{var b;return e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"trophy",children:e.jsx(an,{})}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:l(h.exerciseId)}),e.jsx("span",{className:"sub",children:vb(h,(b=i(h.exerciseId))==null?void 0:b.timed)})]})]},h.exerciseId)})})]}),e.jsx("div",{className:"section-label",children:r("Übungen")}),e.jsx("div",{className:"list",children:c.map(h=>{var b;return e.jsxs("div",{className:"row with-thumb",children:[e.jsx(ne,{exerciseId:h.exerciseId,size:48}),e.jsxs("span",{className:"main",children:[e.jsx("span",{className:"title",children:l(h.exerciseId)}),e.jsx("span",{className:"sub",children:si(h.sets,(b=i(h.exerciseId))==null?void 0:b.timed)})]}),h.cmp&&e.jsx(dt,{...h.cmp})]},h.exerciseId)})}),e.jsx(oo,{w:o}),e.jsx(io,{w:o}),e.jsx("div",{className:"start-dock",children:e.jsx("button",{className:"btn live-cta",onClick:()=>s.setTab("overview"),children:r("Fertig")})})]})}function jb({id:n}){const t=R(),i=L(),s=E(),a=t.workouts.find(l=>l.id===n);if(!a)return e.jsx(re,{title:r("Training"),text:r("Dieses Training gibt es nicht mehr.")});const o=()=>{Ic(a.id),s.push({kind:"log"})};return e.jsxs(M,{title:tt(a.startedAt),right:e.jsxs(e.Fragment,{children:[e.jsx(ro,{workoutId:a.id}),e.jsx(C,{label:r("Bearbeiten"),onClick:o,children:e.jsx(ut,{})})]}),children:[e.jsx(ao,{w:a}),e.jsx(oo,{w:a}),a.entries.map((l,d)=>{var u;let c=0;return e.jsxs("div",{className:`card${fs(a.entries,d)?"":" tied"}`,children:[e.jsxs("div",{className:"entry-title",children:[e.jsx(ne,{exerciseId:l.exerciseId,size:44}),e.jsxs("div",{children:[e.jsx(zn,{list:a.entries,i:d}),e.jsx("h2",{children:((u=i(l.exerciseId))==null?void 0:u.name)??r("Gelöschte Übung")})]})]}),e.jsx("ul",{className:"setlist",children:l.sets.map(g=>{var m;return e.jsxs("li",{className:g.warmup?"warm":"",children:[e.jsx("span",{className:"setno",children:g.warmup?r("A|Aufwärmsatz"):++c}),e.jsx("span",{children:kc(g.weight??0,g.reps??0,(m=i(l.exerciseId))==null?void 0:m.timed)})]},g.id)})})]},l.id)}),e.jsx(io,{w:a}),e.jsx("button",{className:"link-btn danger",onClick:()=>s.confirm(r("Dieses Training löschen?"),r("Training löschen"),()=>{yc(a.id),s.pop()}),children:r("Training löschen")})]})}function Nb({screen:n}){switch(n.kind){case"intro":return e.jsx(ng,{});case"me":return e.jsx(cg,{});case"photo":return e.jsx(pg,{file:n.file});case"push":return e.jsx(wg,{});case"language":return e.jsx(og,{});case"calendar":return e.jsx(Jc,{day:n.day});case"month":return e.jsx(Vu,{amount:n.amount});case"planner":return e.jsx(tg,{});case"watch":return e.jsx(vg,{});case"backup":return e.jsx(ig,{});case"backupkey":return e.jsx(rg,{});case"restore":return e.jsx(kg,{});case"units":return e.jsx(xg,{});case"credits":return e.jsx(ag,{});case"inbox":return e.jsx(Yu,{});case"bodyweight":return e.jsx(Sc,{});case"heatmap":return e.jsx($u,{});case"muscle":return e.jsx(fh,{group:n.group,week:n.week});case"exercises":return e.jsx(uu,{filter:n.filter});case"recovery":return e.jsx(Pg,{});case"records":return e.jsx(Ng,{});case"goal":return e.jsx(Uu,{id:n.id});case"exercise":return e.jsx(Iu,{id:n.id,draft:n.draft,view:n.view});case"exerciseedit":return e.jsx(bu,{id:n.id,onSaved:n.onSaved,draft:n.draft});case"picker":return e.jsx(Ku,{title:n.title,instead:n.instead,onPick:n.onPick});case"planmaker":return e.jsx(fr,{});case"plandays":return e.jsx(Ab,{id:n.id,edit:n.edit});case"day":return e.jsx(hb,{planId:n.planId,dayId:n.dayId});case"dayedit":return e.jsx(fr,{planId:n.planId,dayId:n.dayId});case"advice":return e.jsx(wh,{planId:n.planId,dayId:n.dayId});case"planmuscles":return e.jsx(Dh,{planId:n.planId});case"focus":return e.jsx(kh,{});case"levelsource":return e.jsx(sg,{});case"workout":return e.jsx(jb,{id:n.id});case"log":return e.jsx(mb,{resumed:n.resumed});case"summary":return e.jsx(Sb,{id:n.id});case"share":return e.jsx(Yg,{id:n.id});case"live":return e.jsx(cb,{grow:n.grow})}}export{$m as Onboarding,Nb as PageOf};
