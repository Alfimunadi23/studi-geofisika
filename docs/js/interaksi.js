/* Studi Geofisika · interaksi.js
   Ilustrasi lapangan yang dapat diseret.
   x: seret di atas permukaan → posisi alat ukur.
   y: seret di bawah permukaan → parameter model (kedalaman/tebal).
   Setiap fungsi membalik rumus posisi yang dipakai di lapangan.js. */
const DRAG={
refraksi:{g:H=>Math.round(H*.42),x:(P,W,H,px)=>({xr:(px-W*.2)/(W*.76)*150}),y:(P,W,H,py,G)=>({h:(py-G)/(H-G)*Math.max(40,P.h*1.7)}),h:'Seret geofon merah di sepanjang lintasan; seret batas lapisan untuk mengubah ketebalan h.'},
refleksi:{g:H=>Math.round(H*.36),x:(P,W,H,px)=>({off:Math.abs(px-W/2)*2*2300/W}),h:'Seret ke kiri atau kanan untuk mengubah offset sumber–penerima.'},
resistivitas:{g:H=>Math.round(H*.42),x:(P,W,H,px)=>({a:P.a*Math.max(.05,Math.abs(px-W/2)/(W*.33))}),y:(P,W,H,py,G)=>({h:(py-G)/((W*.88)/(4*P.a))}),h:'Seret elektroda C menjauh atau mendekat untuk mengubah spasi a; seret batas lapisan untuk mengubah h.'},
gpr:{g:H=>Math.round(H*.4),x:(P,W,H,px)=>{const G=Math.round(H*.4),sc=Math.min(W*.86/10,(H-G-6)/4.6);return{xa:(px-(W-10*sc)/2)/sc}},y:(P,W,H,py,G)=>{const sc=Math.min(W*.86/10,(H-G-6)/4.6);return{d:(py-G)/sc}},h:'Seret antena sepanjang lintasan; seret pipa ke atas atau ke bawah untuk mengubah kedalamannya.'},
em:{g:H=>Math.round(H*.38),y:(P,W,H,py,G)=>({zs:Math.max(1,(py-G)/(H-G)*503*Math.sqrt(P.rho/(P.fq/10))*3)}),h:'Seret ke bawah atau ke atas untuk menurunkan atau menaikkan sonde di lubang bor.'},
gravitasi:{g:H=>Math.round(H*.4),x:(P,W,H,px)=>({xs:(px-W/2)/(W*.92/600)}),y:(P,W,H,py,G)=>({z:(py-G)/(W*.92/600)}),h:'Seret gravimeter di sepanjang lintasan; seret bola untuk mengubah kedalamannya.'},
magnetik:{g:H=>Math.round(H*.4),x:(P,W,H,px)=>({xs:(px-W/2)/(W*.92/600)}),y:(P,W,H,py,G)=>({z:(py-G)/(W*.92/600)}),h:'Seret magnetometer di sepanjang lintasan; seret benda untuk mengubah kedalamannya.'},
sp:{g:H=>Math.round(H*.4),x:(P,W,H,px)=>({xs:(px-W/2)/(W*.9/400)}),y:(P,W,H,py,G)=>({z:(py-G-10)/(W*.9/400*.9)}),h:'Seret elektroda bergerak di sepanjang lintasan; seret tubuh sulfida untuk mengubah kedalamannya.'},
hvsr:{g:H=>Math.round(H*.45),y:(P,W,H,py,G)=>({H:(py-G)/((H-G-14)/Math.max(P.H*1.5,30))}),h:'Seret batas sedimen–batuan dasar untuk mengubah tebal sedimen H.'},
radiometri:{g:H=>Math.round(H*.42),x:(P,W,H,px)=>({xs:(px-W*.06)/(W*.88)*200}),y:(P,W,H,py,G)=>({hc:(py-G)/((H-G)*.35)*60}),h:'Seret spektrometer di sepanjang lintasan; seret ke bawah permukaan untuk mengubah tebal tanah penutup.'},
logging:{g:H=>Math.round(H*.3),y:(P,W,H,py,G)=>({zd:(py-G)/(H-G)*100}),x:null,h:'Seret ke atas atau ke bawah untuk memindahkan sonde di dalam sumur.'},
jurus:{g:H=>H,x:(P,W,H,px,py)=>{const G=Math.round(H*.7),a=Math.atan2(px-W*.12,-(py-G*.3));return{ck:((a*180/Math.PI)+360)%360}},h:'Seret di sekitar kompas kiri atas untuk memutar arah kompas.'},
seismologi:{on:'F',x:(P,W,H,px,py)=>{const sc=Math.min(W-20,H-20)/300;return{sx:(px-(W-300*sc)/2)/sc,sy:(py-(H-300*sc)/2)/sc}},h:'Seret kotak merah pada peta untuk memindahkan stasiun portabel.'}
};
function clampP(k,v){const p=cur.p.find(q=>q.k===k);if(!p)return v;v=Math.max(p.min,Math.min(p.max,v));return p.log?+v.toPrecision(3):+(Math.round(v/p.st)*p.st).toFixed(4)}
let dragRaf=0;
function dragAttach(svg,on){if(svg.dataset.dg===cur.id+on)return;svg.dataset.dg=cur.id+on;const sp=DRAG[cur.id];if(!sp||(sp.on||'Sc')!==on)return;svg.classList.add('dg');
 const pos=e=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return[(e.clientX-r.left)*vb.width/r.width,(e.clientY-r.top)*vb.height/r.height,vb.width,vb.height]};
 const apply=e=>{const[px,py,W,H]=pos(e),G=sp.g?sp.g(H):H,mode=cst.dm;let o={};
  if(mode==='y'&&sp.y)o=sp.y(cur.P,W,H,py,G);else if(sp.x)o=sp.x(cur.P,W,H,px,py);
  for(const k in o)if(isFinite(o[k]))cur.P[k]=clampP(k,o[k]);cst.drag={px,py};
  if(!dragRaf)dragRaf=requestAnimationFrame(()=>{dragRaf=0;sync();upd()})};
 svg.addEventListener('pointerdown',e=>{const[px,py,W,H]=pos(e),G=sp.g?sp.g(H):H;cst.dm=(sp.y&&(py>G+6||!sp.x))?'y':'x';svg.setPointerCapture(e.pointerId);svg.classList.add('on');apply(e)});
 svg.addEventListener('pointermove',e=>{if(svg.hasPointerCapture(e.pointerId))apply(e)});
 const end=e=>{if(svg.hasPointerCapture&&svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);svg.classList.remove('on');cst.drag=null;cst.dm=null;requestAnimationFrame(()=>upd())};
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end)}
/* label bacaan langsung di dekat penunjuk saat menyeret */
function dragTip(svg){if(!cst.drag||!MS[cur.id]||MS[cur.id].lab)return;const o=MS[cur.id].read(cur.P,mkN(1,0)),[a,b]=o.s[1]||o.s[0],t=`${a} (model): ${b}`,W=svg.viewBox.baseVal.width,w=t.length*7.4+16,x=Math.min(Math.max(cst.drag.px+14,4),W-w-4),y=Math.max(cst.drag.py-34,6);
 svg.insertAdjacentHTML('beforeend',`<g class="tip"><rect x="${x}" y="${y}" width="${w}" height="24" rx="3" fill="#1d2618" opacity=".88"/><text x="${x+8}" y="${y+16}" style="fill:#d9e6c3;stroke:none;font:500 12px 'IBM Plex Mono',monospace">${t}</text></g>`)}
