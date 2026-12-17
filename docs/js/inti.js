/* Studi Geofisika · inti.js
   Inti: utilitas, bilangan kompleks, dan fungsi grafik */
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('sg-'+k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem('sg-'+k,JSON.stringify(v))}catch(e){}}};
const f=(v,d=0)=>Number(v).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const g3=v=>{const a=Math.abs(v);return a>=100?f(v,0):a>=10?f(v,1):a>=1?f(v,2):a>=0.01?f(v,3):v.toExponential(1).replace('.',',')};
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const pw10=e=>'10'+String(e).split('').map(c=>SUP[c]).join('');
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;

/* complex */
const C=(r,i=0)=>({r,i}),cad=(a,b)=>C(a.r+b.r,a.i+b.i),cmu=(a,b)=>C(a.r*b.r-a.i*b.i,a.r*b.i+a.i*b.r),cdv=(a,b)=>{const d=b.r*b.r+b.i*b.i;return C((a.r*b.r+a.i*b.i)/d,(a.i*b.r-a.r*b.i)/d)};
const csq=a=>{const m=Math.hypot(a.r,a.i);return C(Math.sqrt((m+a.r)/2),(a.i<0?-1:1)*Math.sqrt(Math.max(0,(m-a.r)/2)))};
const cth=a=>{const e=Math.exp(-2*a.r),E=C(e*Math.cos(-2*a.i),e*Math.sin(-2*a.i));return cdv(C(1-E.r,-E.i),C(1+E.r,E.i))};
const ccos=a=>C(Math.cos(a.r)*Math.cosh(a.i),-Math.sin(a.r)*Math.sinh(a.i)),csin=a=>C(Math.sin(a.r)*Math.cosh(a.i),Math.cos(a.r)*Math.sinh(a.i));

/* plotting */
function nice(a,b,n){const raw=(b-a)/n,p=10**Math.floor(Math.log10(raw));const st=[1,2,2.5,5,10].map(m=>m*p).find(s=>s>=raw*0.999);const o=[];for(let v=Math.ceil(a/st-1e-9)*st;v<=b+st*1e-6;v+=st)o.push(+v.toPrecision(10));return o}
function logT(a,b){const o=[],big=Math.log10(b/a)>3.5;for(let e=Math.floor(Math.log10(a));e<=Math.ceil(Math.log10(b));e++)for(const m of big?[1]:[1,2,5]){const v=m*10**e;if(v>=a*.999&&v<=b*1.001)o.push(v)}return {t:o,big}}
function plot(svg,o){
 const W=svg.clientWidth||600,H=svg.clientHeight||300,m={l:58,r:14,t:22,b:46},pw=W-m.l-m.r,ph=H-m.t-m.b,L=Math.log10;
 const sx=o.logx?v=>m.l+(L(v)-L(o.x[0]))/(L(o.x[1])-L(o.x[0]))*pw:v=>m.l+(v-o.x[0])/(o.x[1]-o.x[0])*pw;
 const fy=o.logy?v=>(L(v)-L(o.y[0]))/(L(o.y[1])-L(o.y[0])):v=>(v-o.y[0])/(o.y[1]-o.y[0]);
 const sy=o.flip?v=>m.t+fy(v)*ph:v=>m.t+ph-fy(v)*ph;
 const lx=o.logx?logT(o.x[0],o.x[1]):{t:nice(o.x[0],o.x[1],W<480?4:6)},ly=o.logy?logT(o.y[0],o.y[1]):{t:nice(o.y[0],o.y[1],5)};
 const lab=(v,l,big)=>big?pw10(Math.round(L(v))):l?(v>=1?f(v,0):g3(v)):Math.abs(v)<1e-12?'0':Math.abs(v)>=1?f(v,Math.abs(v)<10&&v%1?1:0):g3(v);
 const who=svg.closest('#F')?'F':svg.closest('#Mo')?'M':'',mp=LOGP[who]||[];o.mk=(o.mk||[]).concat(XMK[who]||[]);
 let s='';
 lx.t.forEach(v=>{s+=`<line class="gl" x1="${sx(v)}" x2="${sx(v)}" y1="${m.t}" y2="${m.t+ph}"/><text x="${sx(v)}" y="${m.t+ph+18}" text-anchor="middle">${lab(v,o.logx,lx.big)}</text>`});
 ly.t.forEach(v=>{s+=`<line class="gl" x1="${m.l}" x2="${m.l+pw}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${m.l-6}" y="${sy(v)+4}" text-anchor="end">${lab(v,o.logy,ly.big)}</text>`});
 s+=`<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" class="ax"/><clipPath id="cp-${svg.dataset.k}"><rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}"/></clipPath><g clip-path="url(#cp-${svg.dataset.k})">`;
 (o.mk||[]).forEach(k=>{if(k.x>=o.x[0]&&k.x<=o.x[1]){const X=sx(k.x);s+=`<line class="mk" x1="${X}" x2="${X}" y1="${m.t}" y2="${m.t+ph}"/>`}});
 o.series.forEach(se=>{
  if(se.dots)se.pts.forEach(p=>{s+=`<circle class="${se.c}" cx="${sx(p[0])}" cy="${sy(p[1])}" r="${se.r||3.2}"/>`});
  else s+=`<path class="${se.c}" d="${se.pts.map((p,i)=>(i?'L':'M')+sx(p[0]).toFixed(1)+' '+sy(p[1]).toFixed(1)).join('')}"/>`;
 });
 mp.forEach(q=>{if((o.logx&&q[0]<=0)||(o.logy&&q[1]<=0))return;s+=`<circle class="d-meas" cx="${sx(q[0])}" cy="${sy(q[1])}" r="4.5"/>`});
 s+='</g>';
 const pl=[];(o.mk||[]).forEach(k=>{if(k.x>=o.x[0]&&k.x<=o.x[1]){const X=sx(k.x),r=X>m.l+pw-80,row=pl.filter(q=>Math.abs(q-X)<k.t.length*7+12).length;pl.push(X);s+=`<text class="mk-t" x="${X+(r?-5:5)}" y="${row?m.t+14*row:m.t-7}" text-anchor="${r?'end':'start'}" style="paint-order:stroke;stroke:var(--bg);stroke-width:3px">${k.t}</text>`}});
 s+=`<text x="${m.l+pw/2}" y="${H-6}" text-anchor="middle">${o.xl}</text><text transform="translate(14 ${m.t+ph/2}) rotate(-90)" text-anchor="middle">${o.yl}</text>`;
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=s;
}
let uid=0;
function sv(div,cls='plot'){let s=div.querySelector('svg');if(!s){div.innerHTML=`<svg class="${cls}" data-k="k${uid++}"></svg>`;s=div.firstChild}return s}
const dims=(s,h)=>[s.clientWidth||600,s.clientHeight||h];
const fin=(s,W,H,c)=>{s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=c};
const sky=(W,t)=>`<rect width="${W}" height="${t}" fill="var(--sky2)"/>`;
const bnd=(W,y0,y1,c)=>y0>=y1?'':`<rect y="${y0}" width="${W}" height="${y1-y0}" fill="${c}"/><line x1="0" x2="${W}" y1="${y0}" y2="${y0}" stroke="#1b1f22"/>`;
const T=(x,y,t,a='start')=>`<text class="lab-t" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const tri=(x,y,c='#1b1f22')=>`<path d="M${x-5} ${y} l5 -10 l5 10z" fill="${c}"/>`;

