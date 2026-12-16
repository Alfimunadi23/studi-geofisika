/* Studi Geofisika · metode-baru.js
   Tiga metode tambahan berbasis buku sumber:
   radiometri (IAEA 2013 §6.1; Reynolds 2011 Bab 15; Telford 1990 Bab 10),
   well logging (Rider 2002; Aminzadeh & Dasgupta 2013 §4.2; Telford 1990 Bab 11),
   inversi (Menke 2018 Bab 3 dan 9; Parker 1994). */

/* ---------- Radiometri ---------- */
const RS={K:200/60,U:18/60,Th:8/60,bg:.15,mu:.075};
const radU=(P,x)=>P.cU+P.ua*Math.exp(-(((x-100)/(P.w/2))**2));
const radA=P=>Math.exp(-RS.mu*P.hc);
function radRead(P,x,t,N){const A=radA(P),c={K:P.cK,U:radU(P,x),Th:P.cTh},o={};
 for(const k of ['K','U','Th']){const r=RS[k]*c[k]*A+RS.bg,n=r*t,sd=Math.sqrt(n),nm=N?Math.max(0,N.a(n,sd*50)):n;o[k]=(nm/t-RS.bg)/(RS[k]*A);o['s'+k]=sd/t/(RS[k]*A);o['n'+k]=nm}
 return o}
M.push({id:'radiometri',g:'pasif',c:'#c9b53a',t:'Radiometri (sinar gamma)',s:'Spektrometri K, U, Th dan statistik cacah.',
h:'Radiometri: menghitung sinar gamma dari batuan',d:'Spektrometer gamma mencacah foton dari ⁴⁰K, ²¹⁴Bi (turunan uranium), dan ²⁰⁸Tl (turunan thorium) di jendela energi masing-masing. Lintasan 200 m melintasi zona pengayaan uranium di bawah tanah penutup.',
p:[{k:'cK',l:'Kalium latar',min:.5,max:5,st:.1,v:2.5,u:'%',d:1},{k:'cU',l:'Uranium latar',min:.5,max:10,st:.5,v:3,u:'ppm',d:1},{k:'cTh',l:'Thorium latar',min:2,max:40,st:1,v:12,u:'ppm'},{k:'ua',l:'Pengayaan U di pusat zona',min:0,max:300,st:5,v:60,u:'ppm'},{k:'w',l:'Lebar zona',min:5,max:80,st:1,v:20,u:'m'},{k:'hc',l:'Tebal tanah penutup',min:0,max:60,st:1,v:10,u:'cm'},{k:'tc',l:'Waktu cacah',min:10,max:360,st:10,v:120,u:'s'},{k:'xs',l:'Posisi spektrometer',min:0,max:200,st:5,v:100,u:'m'}],
pre:[{n:'Granit biasa (tanpa zona)',ua:0,cK:3.5,cU:4,cTh:18},{n:'Zona uranium tersingkap',ua:120,hc:0},{n:'Zona tertutup tanah 40 cm',ua:120,hc:40},{n:'Cacah cepat 20 s',tc:20}],
fc:'Profil eU di sepanjang lintasan. Garis putus-putus: batas anomali (rerata latar + 3σ, IAEA 2013 §6.1.6). Lingkaran: hasil ukur Anda.',mc:'Penampang: zona pengayaan uranium di bawah tanah penutup; sinar gamma hanya keluar dari ±0,5 m teratas.',
eq:['N(t) = N₀e<sup>−λt</sup> ,  T½ = ln2/λ','σ(N) = √N ,  σ(N)/N = 1/√N','nᵢ = s<sub>iK</sub>c<sub>K</sub> + s<sub>iU</sub>c<sub>U</sub> + s<sub>iTh</sub>c<sub>Th</sub> + n<sub>iBG</sub>','I = I₀·e<sup>−μx</sup>  (pelemahan oleh penutup)'],
note:'Kepekaan s mengikuti contoh spektrometer genggam NaI(Tl) 7,6 × 7,6 cm dalam IAEA (2013, §6.1.6): 200 cacah/menit per 1% K, 18 per 1 ppm U, 8 per 1 ppm Th. Pelemahan oleh tanah memakai μ ≈ 0,075 cm⁻¹ (pendekatan) dan latar 0,15 cacah/s per jendela (contoh).',
run(P,F,Mo){const A=radA(P),pts=[];for(let x=0;x<=200;x+=2)pts.push([x,radU(P,x)]);
 const sdB=Math.sqrt((RS.U*P.cU*A+RS.bg)*P.tc)/P.tc/(RS.U*A),thr=P.cU+3*sdB,mx=Math.max(...pts.map(p=>p[1]),thr)*1.2;
 plot(sv(F),{x:[0,200],y:[0,mx],xl:'Posisi lintasan, x (m)',yl:'eU (ppm)',series:[{c:'c-blue dash',pts:[[0,thr],[200,thr]]},{c:'c-acc',pts}],mk:[{x:P.xs,t:'spektrometer'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=34,px=x=>10+x/200*(W-20),hcp=Math.max(2,P.hc/60*(H-top)*.45);
 let c=sky(W,top)+bnd(W,top,top+hcp,'var(--s0)')+bnd(W,top+hcp,H,'var(--s2)');
 const zx=px(100),zw=Math.max(8,P.w/200*(W-20));if(P.ua>0)c+=`<ellipse cx="${zx}" cy="${top+hcp+(H-top-hcp)*.45}" rx="${zw}" ry="${(H-top-hcp)*.4}" fill="#c9d36a" opacity="${Math.min(.9,.3+P.ua/200)}"/>`;
 c+=`<rect x="${px(P.xs)-9}" y="${top-22}" width="18" height="16" rx="3" fill="#e8d25a" stroke="#1b1f22"/>`+T(12,top+hcp+18,`tanah penutup ${f(P.hc)} cm`)+(P.ua>0?T(zx,H-10,`zona U · ${f(P.ua)} ppm`,'middle'):'');
 fin(s,W,H,c);
 const o=radRead(P,P.xs,P.tc);
 return[{k:'eU di posisi alat',v:`${f(o.U,1)} ± ${f(o.sU,1)} ppm`,c:'hot wide'},{k:'K',v:`${f(o.K,2)} ± ${f(o.sK,2)} %`},{k:'eTh',v:`${f(o.Th,1)} ± ${f(o.sTh,1)} ppm`},{k:'Cacah jendela U',v:f(o.nU)},{k:'Galat relatif 1/√N',v:f(100/Math.sqrt(Math.max(1,o.nU)),1)+' %'},{k:'Rasio eU/eTh',v:f(o.U/o.Th,2)},{k:'Pelemahan oleh penutup',v:f((1-A)*100,0)+' %'}]}});

/* ---------- Well logging ---------- */
const LYR=[[0,20,'Serpih','sh'],[20,35,'Batupasir (hidrokarbon)','hc'],[35,45,'Batupasir (air)','wt'],[45,60,'Serpih','sh'],[60,80,'Batugamping','ls'],[80,100,'Serpih','sh']];
const LCOL={sh:'#8a8f96',hc:'#e3b860',wt:'#d9c58a',ls:'#a8c4d8'};
function logAt(P,z){const L=LYR.find(l=>z>=l[0]&&z<l[1])||LYR[LYR.length-1],t=L[3],o={lit:L[2],t};
 if(t==='sh')Object.assign(o,{GR:P.grsh,RHOB:2.45,NPHI:.33,RT:3,phi:0,sw:1});
 else if(t==='ls'){const ph=.08;Object.assign(o,{GR:P.grcl*.8,RHOB:2.71*(1-ph)+ph,NPHI:ph,RT:P.rw/(ph*ph),phi:ph,sw:1})}
 else{const ph=P.phi/100,sw=t==='hc'?P.sw/100:1,rh=P.fl?.2:.8,hi=P.fl?.3:1;Object.assign(o,{GR:P.grcl,RHOB:2.65*(1-ph)+ph*(sw+(1-sw)*rh),NPHI:ph*(sw+(1-sw)*hi),RT:P.rw/(ph*ph*sw*sw),phi:ph,sw})}
 o.Vsh=Math.max(0,Math.min(1,(o.GR-P.grcl)/(P.grsh-P.grcl)));o.phiD=Math.max(0,(2.65-o.RHOB)/(2.65-1));o.SwA=o.phiD>.01?Math.min(1,Math.sqrt(P.rw/(o.phiD*o.phiD*o.RT))):1;return o}
M.push({id:'logging',g:'lanjut',c:'#8a8f96',t:'Well logging (log sumur)',s:'Log GR, resistivitas, densitas, neutron; Vsh, porositas, Sw.',
h:'Well logging: membaca batuan dari dalam lubang bor',d:'Sonde diturunkan ke sumur 100 m lalu ditarik naik sambil merekam. Empat log dibaca bersama untuk menentukan litologi, porositas, dan fluida pengisi pori.',
p:[{k:'phi',l:'Porositas batupasir',min:5,max:35,st:1,v:22,u:'%'},{k:'sw',l:'Saturasi air zona hidrokarbon',min:10,max:100,st:1,v:30,u:'%'},{k:'rw',l:'Resistivitas air formasi, Rw',min:.02,max:2,log:1,v:.1,u:'Ωm'},{k:'fl',l:'Hidrokarbon',opts:['Minyak','Gas'],v:0},{k:'grcl',l:'GR batuan bersih',min:10,max:50,st:1,v:25,u:'API'},{k:'grsh',l:'GR serpih',min:70,max:160,st:1,v:120,u:'API'},{k:'zd',l:'Kedalaman sonde',min:0,max:99,st:1,v:28,u:'m'}],
pre:[{n:'Reservoir minyak',fl:0,sw:30,phi:22},{n:'Reservoir gas (crossover)',fl:1,sw:25,phi:24},{n:'Batupasir berair semua',sw:100},{n:'Air formasi tawar',rw:1.5}],
fc:'Tiga lajur log terhadap kedalaman: GR (lajur 1, warna = litologi), resistivitas skala log (lajur 2), densitas merah dan neutron biru (lajur 3; arsiran kuning = crossover gas).',mc:'Sumur dan sonde pada kedalaman terpilih.',
eq:['V<sub>sh</sub> = (GR − GR<sub>bersih</sub>)/(GR<sub>serpih</sub> − GR<sub>bersih</sub>)','φ<sub>D</sub> = (ρ<sub>ma</sub> − ρ<sub>b</sub>)/(ρ<sub>ma</sub> − ρ<sub>f</sub>)','S<sub>w</sub>ⁿ = a·R<sub>w</sub> / (φᵐ·R<sub>t</sub>)  (Archie; a = 1, m = n = 2)'],
note:'Indeks GR linear adalah pendekatan paling sederhana (Rider 2002, Bab 7). ρ_ma = 2,65 g/cm³ (kuarsa), ρ_f = 1,0 g/cm³. Model ini tanpa invasi lumpur dan tanpa koreksi lubang bor.',
run(P,F,Mo){const s=sv(F);s.style.height='460px';const[W,H]=dims(s,460),t0=30,b0=H-10,zs=z=>t0+z/100*(b0-t0),gx=38,tw=(W-gx-8)/3;let c='';
 const tr=(i)=>gx+i*tw,X1=v=>tr(0)+v/150*tw,X2=v=>tr(1)+(Math.log10(v)+.7)/4*tw,XD=v=>tr(2)+(v-1.95)/1*tw,XN=v=>tr(2)+(.45-v)/.6*tw;
 LYR.forEach(l=>{c+=`<rect x="${tr(0)}" y="${zs(l[0])}" width="${tw}" height="${zs(l[1])-zs(l[0])}" fill="${LCOL[l[3]]}" opacity=".35"/>`});
 for(let i=0;i<3;i++)c+=`<rect x="${tr(i)}" y="${t0}" width="${tw}" height="${b0-t0}" fill="none" class="ax"/>`;
 for(let z=0;z<=100;z+=20)c+=`<line class="gl" x1="${gx}" x2="${W-8}" y1="${zs(z)}" y2="${zs(z)}"/><text x="${gx-4}" y="${zs(z)+4}" text-anchor="end">${z}</text>`;
 let pg='',pr='',pd='',pn='',sh='';for(let z=0;z<=100;z+=.5){const o=logAt(P,Math.min(z,99.9)),y=zs(z).toFixed(1),q=z?'L':'M';pg+=q+X1(o.GR).toFixed(1)+' '+y;pr+=q+X2(Math.max(.2,Math.min(2000,o.RT))).toFixed(1)+' '+y;pd+=q+XD(o.RHOB).toFixed(1)+' '+y;pn+=q+XN(o.NPHI).toFixed(1)+' '+y;if(XN(o.NPHI)>XD(o.RHOB)+1)sh+=`<rect x="${XD(o.RHOB)}" y="${y}" width="${XN(o.NPHI)-XD(o.RHOB)}" height="${(zs(.5)-zs(0)+.3).toFixed(1)}" fill="#ffd45e" opacity=".8"/>`}
 c+=sh+`<path d="${pg}" class="c-ink"/><path d="${pr}" class="c-ink"/><path d="${pd}" class="c-acc"/><path d="${pn}" class="c-blue dash"/>`;
 (LOGP.F||[]).forEach(q=>{c+=`<circle class="d-meas" cx="${gx-12}" cy="${zs(q[0])}" r="4"/>`});
 c+=`<line x1="${gx}" x2="${W-8}" y1="${zs(P.zd)}" y2="${zs(P.zd)}" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 4"/>`;
 [['GR 0–150 API',0],['RT 0,2–2000 Ωm',1],['ρb 1,95–2,95 · φN 0,45–−0,15',2]].forEach(([t,i])=>{c+=`<text x="${tr(i)+tw/2}" y="${t0-10}" text-anchor="middle" class="mk-t">${t}</text>`});
 c+=`<text transform="translate(12 ${(t0+b0)/2}) rotate(-90)" text-anchor="middle">Kedalaman (m)</text>`;fin(s,W,H,c);
 const m=sv(Mo,'model'),[W2,H2]=dims(m,230),zz=z=>12+z/100*(H2-24);let c2=`<rect width="${W2}" height="${H2}" fill="var(--bg)"/>`;
 LYR.forEach(l=>{c2+=`<rect x="0" y="${zz(l[0])}" width="${W2}" height="${zz(l[1])-zz(l[0])}" fill="${LCOL[l[3]]}"/>`+T(14,(zz(l[0])+zz(l[1]))/2+5,l[2])});
 c2+=`<rect x="${W2*.7-6}" y="0" width="12" height="${H2}" fill="#3a4048"/><path d="M${W2*.7} 0V${zz(P.zd)}" stroke="#e8c22e" stroke-width="2"/><rect x="${W2*.7-4}" y="${zz(P.zd)-10}" width="8" height="20" fill="var(--acc)" stroke="#fff"/>`;fin(m,W2,H2,c2);
 const o=logAt(P,P.zd);
 return[{k:`Kedalaman ${f(P.zd)} m · litologi`,v:o.lit,c:'wide hot'},{k:'GR · RT',v:`${f(o.GR)} API · ${g3(o.RT)} Ωm`},{k:'ρb · φN',v:`${f(o.RHOB,2)} g/cm³ · ${f(o.NPHI,2)}`},{k:'Vsh (indeks GR)',v:f(o.Vsh,2)},{k:'Porositas densitas φD',v:f(o.phiD*100,1)+' %'},{k:'Sw Archie (dari φD dan RT)',v:f(o.SwA*100,0)+' %',c:'wide'}]}});

/* ---------- Inversi ---------- */
const IG=6.674e-11*1e5*1e6,IX=rng(-200,200,10);
const igr=(z,m,x)=>IG*m*z/(x*x+z*z)**1.5;
function idata(P){const N=mkN(P.seed||7,1);return IX.map(x=>N.a(igr(P.zt,P.mt,x),P.sd))}
function ireset(P){P.zc=P.z0;P.mc=P.m0;P.it=0;P.hist=[];P.k0=P.z0+','+P.m0+','+P.seed}
function istep(P,n){const d=idata(P);for(let k=0;k<n;k++){let a=0,b=0,cc=0,r1=0,r2=0;IX.forEach((x,i)=>{const r3=(x*x+P.zc*P.zc)**1.5,r5=(x*x+P.zc*P.zc)**2.5,g=igr(P.zc,P.mc,x),gz=IG*P.mc*(1/r3-3*P.zc*P.zc/r5),gm=g/P.mc,r=d[i]-g;a+=gz*gz;b+=gz*gm;cc+=gm*gm;r1+=gz*r;r2+=gm*r});
 const e=P.ep,A=a*(1+e),D=cc*(1+e),det=A*D-b*b;if(!det)break;const dz=(D*r1-b*r2)/det,dm=(A*r2-b*r1)/det;
 P.zc=Math.max(2,Math.min(400,P.zc+dz));P.mc=Math.max(.01,P.mc+dm);P.it++;P.hist.push(irms(P,d))}}
const irms=(P,d)=>Math.sqrt(IX.reduce((s,x,i)=>s+(d[i]-igr(P.zc,P.mc,x))**2,0)/IX.length);
M.push({id:'inversi',g:'lanjut',c:'var(--blue)',t:'Inversi data',s:'Mencari model dari data: kuadrat terkecil teredam (Gauss–Newton).',
h:'Inversi: dari data menuju model',d:'Data gravitasi sintetik dibuat dari bola dengan kedalaman dan massa yang dirahasiakan. Mulailah dari tebakan, lalu jalankan iterasi kuadrat terkecil teredam sampai prediksi cocok dengan data.',
p:[{k:'z0',l:'Tebakan awal kedalaman',min:5,max:200,st:1,v:25,u:'m'},{k:'m0',l:'Tebakan awal massa berlebih',min:1,max:1000,log:1,v:20,u:'ribu ton'},{k:'ep',l:'Redaman relatif, ε²',min:0,max:2,st:.01,v:.1,u:'',d:2},{k:'sd',l:'Galat data, σ',min:.0005,max:.02,st:.0005,v:.003,u:'mGal',d:4},{k:'sh',l:'Model sebenarnya',opts:['Sembunyikan','Tampilkan'],v:0},{k:'zt',hide:1,v:60},{k:'mt',hide:1,v:118},{k:'seed',hide:1,v:7},{k:'zc',hide:1,v:25},{k:'mc',hide:1,v:20},{k:'it',hide:1,v:0},{k:'hist',hide:1,v:[]},{k:'k0',hide:1,v:''}],
act:[{n:'Iterasi 1 langkah',fn:P=>istep(P,1)},{n:'Iterasi 10 langkah',fn:P=>istep(P,10)},{n:'Ulang dari tebakan awal',fn:P=>ireset(P)},{n:'Data baru',fn:P=>{P.zt=Math.round(20+Math.random()*120);P.mt=Math.round(30+Math.random()*400);P.seed=Math.round(Math.random()*1e6);P.sh=0;ireset(P)}}],
pre:[{n:'Tebakan terlalu dangkal',z0:10,m0:5},{n:'Tebakan dari aturan x½',z0:60,m0:100},{n:'Tanpa redaman',ep:0},{n:'Data sangat berderau',sd:.015}],
fc:'Titik: data observasi. Merah: prediksi model saat ini. Biru putus-putus: model sebenarnya (bila ditampilkan).',mc:'Penurunan misfit RMS terhadap iterasi (skala log). Garis putus-putus: galat data σ.',
eq:['d = g(m) ,  m = [z, M]','Δm = (GᵀG + ε²·diag GᵀG)⁻¹ Gᵀ(d − g(m))','[cov m] ≈ σ²(GᵀG)⁻¹'],
note:'Langkah Gauss–Newton dengan redaman Levenberg–Marquardt, perluasan tak-linear dari kuadrat terkecil teredam Menke (2018, pers. 3.40; §9.6). Misfit yang mencapai σ menandakan data sudah dijelaskan model; menurunkannya lebih jauh berarti mencocokkan derau (Parker 1994, §3.01).',
run(P,F,Mo){if(P.k0!==P.z0+','+P.m0+','+P.seed)ireset(P);const d=idata(P),rm=irms(P,d);
 const xs=rng(-200,200,4),pred=xs.map(x=>[x,igr(P.zc,P.mc,x)]),tru=xs.map(x=>[x,igr(P.zt,P.mt,x)]),mx=Math.max(...d,...pred.map(p=>p[1]))*1.15;
 plot(sv(F),{x:[-200,200],y:[Math.min(0,...d)-.002,mx],xl:'Posisi, x (m)',yl:'Anomali gz (mGal)',series:[...(P.sh?[{c:'c-blue dash',pts:tru}]:[]),{c:'c-acc',pts:pred},{dots:1,c:'d-blue',pts:IX.map((x,i)=>[x,d[i]]),r:3}]});
 const h=P.hist.length?P.hist:[rm],ymin=Math.min(...h,P.sd)*.5,ymax=Math.max(...h,P.sd)*2;
 plot(sv(Mo),{x:[0,Math.max(5,h.length)],y:[ymin,ymax],logy:1,xl:'Iterasi',yl:'RMS misfit (mGal)',series:[{c:'c-ink dash',pts:[[0,P.sd],[Math.max(5,h.length),P.sd]]},{c:'c-acc',pts:h.map((v,i)=>[i+1,v])},{dots:1,c:'d-acc',pts:h.map((v,i)=>[i+1,v])}]});
 let a=0,b=0,cc=0;IX.forEach(x=>{const r3=(x*x+P.zc*P.zc)**1.5,r5=(x*x+P.zc*P.zc)**2.5,gz=IG*P.mc*(1/r3-3*P.zc*P.zc/r5),gm=igr(P.zc,P.mc,x)/P.mc;a+=gz*gz;b+=gz*gm;cc+=gm*gm});const det=a*cc-b*b,sz=det>0?P.sd*Math.sqrt(cc/det):NaN,sm=det>0?P.sd*Math.sqrt(a/det):NaN;
 return[{k:'Iterasi',v:f(P.it)},{k:'RMS / σ',v:f(rm/P.sd,2),c:rm/P.sd<1.3?'hot':''},{k:'Kedalaman z',v:`${f(P.zc,1)} ± ${isFinite(sz)?f(sz,1):'–'} m`},{k:'Massa berlebih M',v:`${f(P.mc,1)} ± ${isFinite(sm)?f(sm,1):'–'} kt`},...(P.sh?[{k:'Model sebenarnya',v:`z = ${f(P.zt)} m · M = ${f(P.mt)} kt`,c:'wide'}]:[])]}});

/* ---------- Ikon alat baru ---------- */
Object.assign(EQ,{
spektro:['Spektrometer gamma genggam',`<rect x="22" y="30" width="76" height="34" rx="5" fill="#e8d25a" stroke="#1b1f22" stroke-width="1.6"/><rect x="30" y="36" width="34" height="18" fill="#c9d6b0"/><text x="47" y="49" text-anchor="middle" style="font:500 8px monospace;fill:#1d2618">eU 12</text><rect x="74" y="38" width="18" height="18" rx="9" fill="#3a4048"/><path d="M40 30V18H80V30" fill="none" stroke="#1b1f22" stroke-width="4"/>`],
truklog:['Truk logging dan derek kabel',`<rect x="8" y="26" width="70" height="34" fill="#e9eef2" stroke="#1b1f22" stroke-width="1.6"/><rect x="78" y="34" width="28" height="26" fill="#e9eef2" stroke="#1b1f22" stroke-width="1.6"/><rect x="84" y="38" width="16" height="9" fill="#9ccbe8"/><circle cx="26" cy="64" r="8" fill="#1b1f22"/><circle cx="92" cy="64" r="8" fill="#1b1f22"/><circle cx="44" cy="43" r="11" fill="#e8c22e" stroke="#1b1f22"/><circle cx="44" cy="43" r="3" fill="#1b1f22"/>`],
sondelog:['Rangkaian sonde logging',`<path d="M60 2V12" stroke="#e8c22e" stroke-width="3"/><rect x="52" y="12" width="16" height="64" rx="5" fill="#8a8f96" stroke="#1b1f22" stroke-width="1.6"/>${[24,38,52,64].map((y,i)=>`<rect x="52" y="${y}" width="16" height="5" fill="${['var(--acc)','#e8d25a','var(--blue)','var(--s3)'][i]}"/>`).join('')}`]
});
EQ.kertas=EQ.kertas||['Kertas grafik',`<rect x="26" y="10" width="68" height="64" fill="#fff" stroke="#1b1f22" stroke-width="1.6"/>${[22,34,46,58].map(y=>`<path d="M26 ${y}h68" stroke="#9ccbe8"/>`).join('')}${[38,50,62,74,86].map(x=>`<path d="M${x} 10v64" stroke="#9ccbe8"/>`).join('')}<path d="M30 66Q50 20 70 46T92 24" fill="none" stroke="var(--acc)" stroke-width="2"/>`];

/* ---------- Teori bergambar ---------- */
Object.assign(TH,{
radiometri:{cap:'Sinar gamma dari zona kaya uranium melemah saat menembus tanah penutup. Detektor di permukaan hanya "melihat" sekitar 0,5 m teratas.',
svg:`<rect width="600" height="110" fill="var(--sky2)"/><rect y="110" width="600" height="40" fill="var(--s0)"/><rect y="150" width="600" height="150" fill="var(--s2)"/><path d="M0 110H600M0 150H600" stroke="#1b1f22"/><ellipse cx="300" cy="215" rx="120" ry="55" fill="#c9d36a"/>${[250,300,350].map((x,i)=>`<path d="M${x} 190 q6 -8 0 -16 t0 -16 t0 -16 t0 -16 t0 -16" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`).join('')}<path d="M300 86V60" stroke="#1b1f22"/><g transform="translate(270 64) scale(.5)">${EQ.spektro[1]}</g><rect x="40" y="20" width="200" height="70" fill="var(--bg)" stroke="var(--rule)"/><path d="M50 80 L80 78 L95 60 L100 74 L130 72 L140 40 L146 70 L180 69 L190 52 L196 70 L230 76" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="88" y="56" style="font-size:12px">K</text><text x="134" y="36" style="font-size:12px">U</text><text x="184" y="48" style="font-size:12px">Th</text><text x="50" y="34" style="font-size:13px">spektrum energi</text><text x="20" y="136" class="w">tanah penutup (melemahkan)</text><text x="230" y="220" class="w">zona kaya uranium</text><text x="380" y="80">spektrometer NaI(Tl)</text>`,
p:[['Prinsip','Inti atom ⁴⁰K, deret ²³⁸U, dan deret ²³²Th meluruh dan memancarkan sinar gamma dengan energi khas. Spektrometer memisahkan energi itu ke jendela K (1461 keV), U (1765 keV dari ²¹⁴Bi), dan Th (2615 keV dari ²⁰⁸Tl).'],['Statistik cacah','Peluruhan bersifat acak (distribusi Poisson). Bila tercacah N foton, simpangan bakunya √N, sehingga galat relatif 1/√N. Waktu cacah lebih lama membuat hasil lebih teliti.'],['Kedalaman pengamatan','Sinar gamma dari batuan hanya menembus ±0,5 m. Tanah penutup, air, dan vegetasi melemahkan sinyal; radon di udara dan sinar kosmik menambah latar.'],['Kelebihan dan batasan','Cara langsung mendeteksi unsur radioaktif, cepat dari darat maupun udara. Uranium diukur tidak langsung (eU) dan bergantung pada kesetimbangan radioaktif.'],['Dipakai untuk','Eksplorasi uranium dan thorium, pemetaan litologi dan alterasi kalium, pemantauan lingkungan.']]},
logging:{cap:'Truk logging menurunkan sonde dengan kabel. Setiap alat membaca sifat fisis batuan di dinding sumur secara menerus terhadap kedalaman.',
svg:`<rect width="600" height="70" fill="var(--sky2)"/>${[[70,100,'var(--s4)'],[100,150,'var(--s1)'],[150,190,'var(--s4)'],[190,240,'#a8c4d8'],[240,300,'var(--s4)']].map(([a,b,c])=>`<rect y="${a}" width="600" height="${b-a}" fill="${c}"/>`).join('')}<rect x="292" y="70" width="16" height="230" fill="#3a4048"/><path d="M300 30V200" stroke="#e8c22e" stroke-width="2"/><rect x="295" y="190" width="10" height="40" fill="var(--acc)" stroke="#fff"/><g transform="translate(170 30) scale(.55)">${EQ.truklog[1]}</g><path d="M240 40L300 30" stroke="#e8c22e" stroke-width="2"/><path d="M286 30L300 10L314 30" fill="none" stroke="#575d66" stroke-width="3"/><rect x="380" y="78" width="200" height="214" fill="var(--bg)" stroke="var(--rule)"/><path d="M400 82 C420 100 470 100 460 130 C440 150 410 150 420 170 C450 200 470 210 440 240 C420 260 430 280 410 290" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="390" y="98" style="font-size:12px">GR (API)</text><text x="20" y="90" class="w">serpih</text><text x="20" y="130" class="w">batupasir berpori</text><text x="20" y="215" class="w">batugamping</text><text x="314" y="212" class="w">sonde</text><text x="150" y="20">truk logging + derek kabel</text>`,
p:[['Prinsip','Sonde berisi beberapa alat yang mengukur sinar gamma alami, resistivitas, densitas (hamburan gamma), dan porositas neutron. Hasilnya berupa kurva menerus terhadap kedalaman.'],['Sinar gamma (GR)','Serpih dan lempung kaya K, Th, dan U sehingga GR tinggi; batupasir dan karbonat bersih GR rendah. GR dipakai untuk memisahkan serpih dari reservoir.'],['Densitas dan neutron','Log densitas memberi porositas dari densitas ruah. Log neutron peka terhadap hidrogen. Bila keduanya menunjukkan porositas tampak yang terbalik (crossover), pori berisi gas.'],['Resistivitas dan Archie','Batuan berpori berisi air asin konduktif; berisi minyak atau gas resistif. Hukum Archie menghubungkan resistivitas, porositas, dan saturasi air.'],['Dipakai untuk','Evaluasi formasi migas, batubara, air tanah, korelasi antarsumur, dan cadangan uranium.']]},
inversi:{cap:'Siklus inversi: model menghasilkan prediksi, prediksi dibandingkan dengan data, selisihnya dipakai memperbarui model.',
svg:`${SKY}<g style="color:var(--ink)" fill="none" stroke="var(--ink)" stroke-width="2.5"><path d="M190 70H300" marker-end="url(#tha)"/><path d="M440 110V170" marker-end="url(#tha)"/><path d="M300 210H190" marker-end="url(#tha)"/><path d="M110 170V110" marker-end="url(#tha)"/></g>${[[40,40,'Model m','z, M'],[300,40,'Model kedepan','d = g(m)'],[300,180,'Bandingkan','r = d<tspan>obs</tspan> − g(m)'],[40,180,'Perbarui model','m ← m + Δm']].map(([x,y,a,b],i)=>`<rect x="${x}" y="${y}" width="${i%2?260:150}" height="70" fill="${['var(--s1)','var(--s3)','var(--s2)','#a8c4d8'][i]}" stroke="#1b1f22"/><text x="${x+12}" y="${y+28}" style="font-weight:600">${a}</text><text x="${x+12}" y="${y+52}" style="font-size:14px">${b}</text>`).join('')}<text x="200" y="62" style="font-size:13px">hitung</text><text x="450" y="146" style="font-size:13px">prediksi</text><text x="200" y="232" style="font-size:13px">misfit</text><text x="20" y="146" style="font-size:13px">ulang</text><text x="20" y="285" style="font-size:13px">berhenti bila misfit ≈ galat data</text>`,
p:[['Masalah kedepan dan inversi','Masalah kedepan menghitung data dari model yang diketahui. Inversi melakukan kebalikannya: mencari model yang menjelaskan data terukur.'],['Kuadrat terkecil','Model terbaik meminimalkan jumlah kuadrat selisih data dan prediksi. Untuk masalah linear, m = (GᵀG)⁻¹Gᵀd; redaman ε² menstabilkan solusi bila GᵀG hampir singular.'],['Masalah tak-linear','Bila g(m) tidak linear, model diperbarui bertahap dari tebakan awal (metode Newton atau Gauss–Newton). Tebakan awal yang buruk dapat membuat iterasi tersesat.'],['Ketidakunikan','Banyak model berbeda dapat menjelaskan data sama baiknya, terutama data potensial. Informasi tambahan (geologi, data lain) diperlukan untuk memilih model yang masuk akal.'],['Ketidakpastian','Galat data menjalar ke parameter model melalui matriks kovarians. Laporkan setiap parameter beserta simpangan bakunya.']]}
});

/* ---------- Alat dan bahan ---------- */
Object.assign(AB,{
radiometri:{an:'Seperti mendengarkan bunyi "klik" pencacah Geiger: makin dekat batuan radioaktif, makin sering kliknya. Spektrometer juga membedakan "nada" klik dari kalium, uranium, dan thorium.',tip:'Jaga geometri detektor tetap sama di setiap titik, dan hindari pengukuran tepat setelah hujan karena radon yang turun bersama air hujan menaikkan bacaan.',
 it:[['spektro','Mencacah sinar gamma dan memisahkannya ke jendela K, U, dan Th.'],['gps','Mencatat posisi setiap titik ukur.'],['meteran','Menandai jarak stasiun pada lintasan.'],['patok','Menandai lintasan dan grid.'],['buku','Mencatat waktu cacah, kondisi tanah, dan cuaca.'],['laptop','Koreksi latar, stripping, dan pembuatan peta K, eU, eTh.']]},
logging:{an:'Seperti dokter yang menurunkan kamera endoskopi: sonde turun ke dalam sumur dan "memeriksa" setiap lapisan batuan yang dilewati.',tip:'Catat diameter lubang dan jenis lumpur sebelum logging; kedua hal itu memengaruhi bacaan dan harus dikoreksi.',
 it:[['truklog','Unit perekam dan derek yang menurunkan serta menarik kabel.'],['sondelog','Rangkaian alat: sinar gamma, resistivitas, densitas, neutron.'],['kabel','Kabel berlapis baja yang menghantarkan data ke permukaan.'],['laptop','Menampilkan log secara langsung dan menyimpan berkas LAS.'],['buku','Mencatat data lubang bor dan lumpur pemboran.']]},
inversi:{an:'Seperti menebak isi kado dari beratnya dan bunyinya saat diguncang: kita mencari isi yang paling cocok dengan semua petunjuk, walaupun beberapa isi berbeda bisa terasa sama.',tip:'Selalu coba beberapa tebakan awal. Bila semuanya berakhir pada model yang sama, hasil inversi lebih dapat dipercaya.',
 it:[['laptop','Menjalankan model kedepan dan iterasi inversi.'],['kertas','Menggambar data dan kurva prediksi untuk diperiksa.'],['buku','Mencatat setiap percobaan: tebakan awal, redaman, dan hasil.']]}
});

/* ---------- Lembar percobaan, tabel, alat ukur ---------- */
Object.assign(LK,{
radiometri:{tj:'Mendeteksi zona pengayaan uranium dan menilai pengaruh waktu cacah serta tanah penutup.',lk:['Pilih "Zona uranium tersingkap", ukur seluruh lintasan.','Hitung rerata dan simpangan baku eU di titik-titik latar (x < 50 m dan x > 150 m).','Tandai titik dengan eU > rerata + 3σ sebagai anomali.','Ulangi dengan waktu cacah 20 s dan tanah penutup 40 cm; bandingkan.'],an:['Bagaimana galat relatif berubah bila waktu cacah dinaikkan empat kali?','Mengapa zona di bawah 40 cm tanah sulit terdeteksi?','Mengapa rasio eU/eTh lebih baik daripada eU saja untuk memisahkan anomali dari perubahan litologi?']},
logging:{tj:'Menentukan litologi, porositas, dan saturasi air dari log sumur.',lk:['Ukur seluruh sumur (Ukur seluruh lintasan).','Tentukan GR bersih dan GR serpih dari log, lalu hitung Vsh.','Hitung φD dari RHOB dan Sw dengan persamaan Archie di zona reservoir.','Ganti hidrokarbon ke Gas dan amati crossover neutron–densitas.'],an:['Pada kedalaman berapa zona hidrokarbon? Apa buktinya dari log resistivitas?','Mengapa φD lebih besar dari porositas sebenarnya di zona gas?','Berapa Sw yang Anda hitung dibanding nilai model?']},
inversi:{tj:'Memahami inversi tak-linear, peran tebakan awal, redaman, dan ketidakpastian.',lk:['Mulai dari tebakan default, jalankan iterasi sampai RMS/σ ≈ 1.','Catat z, M, dan simpangan bakunya, lalu tampilkan model sebenarnya.','Ulangi dengan tebakan "terlalu dangkal" tanpa redaman (ε² = 0).','Naikkan galat data dan amati simpangan baku parameter.'],an:['Mengapa iterasi tanpa redaman bisa melompat jauh dari solusi?','Apa artinya bila RMS/σ jauh di bawah 1?','Mengapa massa dan kedalaman saling berkorelasi dalam inversi gravitasi?']}
});
Object.assign(TAB,{
radiometri(P,N){return{c:['x (m)','K (%)','eU (ppm)','eTh (ppm)','eU/eTh','cacah jendela U'],r:rng(0,200,10).map(x=>{const o=radRead(P,x,P.tc,N);return[x,o.K,o.U,o.Th,o.U/o.Th,Math.round(o.nU)]})}},
logging(P,N){return{c:['DEPT (m)','GR (API)','RT (Ωm)','RHOB (g/cm³)','NPHI (v/v)','litologi'],r:rng(0,99,1).map(z=>{const o=logAt(P,z);return[z,N(o.GR),N(o.RT),N.a(o.RHOB,.5),N.a(o.NPHI,.3),o.lit]})}},
inversi(P){const d=idata(P);return{c:['x (m)','gz observasi (mGal)','gz prediksi (mGal)','residu (mGal)'],r:IX.map((x,i)=>{const g=igr(P.zc,P.mc,x);return[x,d[i],g,d[i]-g]})}}
});
Object.assign(MS,{
radiometri:{n:'Spektrometer gamma',k:'xs',c:['x (m)','waktu cacah (s)','K (%)','eU (ppm)','eTh (ppm)','σ eU (ppm)'],sw:()=>rng(0,200,10).map(v=>({xs:v})),
 read(P,N){const o=radRead(P,P.xs,P.tc,N);return{s:[['Posisi · waktu cacah',`${f(P.xs)} m · ${f(P.tc)} s`],['K',f(o.K,2)+' %'],['eU',`${f(o.U,1)} ± ${f(o.sU,1)} ppm`],['eTh',f(o.Th,1)+' ppm']],r:[P.xs,P.tc,o.K,o.U,o.Th,o.sU],pt:{F:[[P.xs,o.U]]}}}},
logging:{n:'Unit perekam logging',k:'zd',c:['DEPT (m)','GR (API)','RT (Ωm)','RHOB (g/cm³)','NPHI (v/v)'],sw:()=>rng(0,98,2).map(v=>({zd:v})),
 read(P,N){const o=logAt(P,P.zd);const g=N(o.GR),r=N(o.RT),b=N.a(o.RHOB,.5),n=N.a(o.NPHI,.3);return{s:[['Kedalaman',f(P.zd)+' m'],['GR · RT',`${f(g)} API · ${g3(r)} Ωm`],['RHOB · NPHI',`${f(b,2)} · ${f(n,2)}`]],r:[P.zd,g,r,b,n],pt:{F:[[P.zd,g]]}}}}
});
Object.assign(SCN,{
radiometri(P,W,H,pl){const G=Math.round(H*.42),px=x=>W*.06+x/200*W*.88,hc=Math.max(3,P.hc/60*(H-G)*.35),zc=G+hc+(H-G-hc)*.45,zw=Math.max(14,P.w/200*W*.88);
 let s=bgS(W,G,[.04,.95])+`<rect y="${G}" width="${W}" height="${hc}" fill="var(--s0)"/><rect y="${G+hc}" width="${W}" height="${H-G-hc}" fill="var(--s2)"/>`+grass(W,G);
 s+=UG(W,G,H,(P.ua>0?`<ellipse cx="${px(100)}" cy="${zc}" rx="${zw}" ry="${(H-G-hc)*.38}" fill="#c9d36a" opacity="${Math.min(.95,.35+P.ua/200)}"/>`+[-1,0,1].map(k=>`<path d="M${px(100)+k*zw*.5} ${zc-10} q5 -7 0 -14 t0 -14 t0 -14" fill="none" stroke="var(--acc)" stroke-width="2.5" opacity="${Math.max(.15,1-P.hc/50)}"/>`).join(''):'')+(pl?WV(px(P.xs),G,70,'var(--acc)',0,3)+WV(px(P.xs),G,70,'var(--acc)',.3,3):''));
 for(let x=0;x<=200;x+=25)s+=peg(px(x),G);
 const mx=px(P.xs);s+=man(mx-14,G,{a:1})+ico('spektro',mx+6,G-12,.32);
 return s+SL(mx,G-62,`spektrometer · ${f(P.xs)} m`)+(P.ua>0?SL(px(100),H-10,'zona kaya uranium','middle',1):'')+SL(12,G+Math.max(16,hc/2+5),`tanah penutup ${f(P.hc)} cm`,'start',1)},
logging(P,W,H,pl){const G=Math.round(H*.3),zz=z=>G+z/100*(H-G),bx=W*.55;
 let s=bgS(W,G,[.06,.95]);LYR.forEach(l=>{s+=`<rect y="${zz(l[0])}" width="${W}" height="${zz(l[1])-zz(l[0])}" fill="${LCOL[l[3]]}"/>`+SL(12,(zz(l[0])+zz(l[1]))/2+5,l[2],'start',1)});
 s+=grass(W,G)+`<rect x="${bx-7}" y="${G}" width="14" height="${H-G}" fill="#3a4048"/><path d="M${bx-26} ${G}L${bx} ${G-70}L${bx+26} ${G}" fill="none" stroke="#575d66" stroke-width="4"/><path d="M${bx} ${G-70}V${zz(P.zd)}" stroke="#e8c22e" stroke-width="2"/><path d="M${W*.78} ${G-30}L${bx} ${G-70}" stroke="#e8c22e" stroke-width="2"/>`+ico('sondelog',bx,zz(P.zd)+30,.42)+ico('truklog',W*.82,G+2,.6)+man(W*.7,G,{a:0,c:'#3d8fd6'})+(pl?WV(bx,zz(P.zd),50,'var(--acc)',0,3):'');
 return s+SL(W*.82,G-50,'truk logging')+SL(bx+16,zz(P.zd)+5,`sonde · ${f(P.zd)} m`,'start',1)}
});
Object.assign(SCAP,{radiometri:'Operator mencacah sinar gamma di setiap patok; sinar dari zona uranium melemah saat menembus tanah penutup.',logging:'Truk logging menurunkan sonde ke sumur; setiap alat merekam sifat fisis batuan terhadap kedalaman.'});
