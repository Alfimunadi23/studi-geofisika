/* Studi Geofisika · metode.js
   Simulasi 15 metode (parameter, contoh kasus, rumus, gambar) */
/* ================= MODULES ================= */
const M=[];

/* --- Seismik refraksi --- */
M.push({id:'refraksi',g:'aktif',c:'var(--s1)',t:'Seismik refraksi',s:'Kecepatan dan ketebalan lapisan dari waktu tiba pertama.',
h:'Seismik Refraksi: Analisis Waktu Tiba Pertama Model Dua Lapis',d:'Model dua lapisan horizontal. Sumber di x = 0, geofon tiap 5 m sampai 150 m. Gelombang refraksi kritis menjalar di batas lapisan dan mendahului gelombang langsung setelah jarak silang.',
p:[{k:'v1',l:'Kecepatan lapisan 1, v₁',min:200,max:3000,st:50,v:600,u:'m/s'},{k:'v2',l:'Kecepatan lapisan 2, v₂',min:300,max:6000,st:50,v:2400,u:'m/s'},{k:'h',l:'Ketebalan lapisan 1, h',min:1,max:50,st:.5,v:12,u:'m',d:1},{k:'xr',l:'Geofon terpilih',min:5,max:150,st:5,v:80,u:'m'}],
pre:[{n:'Tanah lapuk di atas batuan',v1:500,v2:3000,h:8},{n:'Muka air tanah',v1:400,v2:1500,h:5},{n:'Aluvium di atas granit',v1:1800,v2:5000,h:30}],
fc:'Biru: gelombang langsung (kemiringan 1/v₁). Merah: refraksi (1/v₂); putus-putus menuju waktu potong tᵢ. Titik: waktu tiba pertama.',mc:'Jejak sinar ke geofon terpilih; sinar refraksi turun dengan sudut kritis.',
eq:['t<sub>langsung</sub> = x / v₁','t<sub>refraksi</sub> = x/v₂ + 2h·cos i꜀ / v₁ ,  sin i꜀ = v₁/v₂','x<sub>silang</sub> = 2h·√[(v₂+v₁)/(v₂−v₁)]'],
note:'Di lapangan, v₁ dan v₂ dibaca dari kebalikan kemiringan tiap segmen, lalu h = tᵢ·v₁·v₂ / (2√(v₂²−v₁²)). Lapisan yang lebih lambat dari lapisan di atasnya tidak terdeteksi (zona buta).',
run(P,F,Mo){
 const {v1,v2,h,xr}=P,X=150,ok=v2>v1,ic=ok?Math.asin(v1/v2):0,ti=ok?2*h*Math.cos(ic)/v1:0,xcr=ok?2*h*Math.tan(ic):1e9,xc=ok?2*h*Math.sqrt((v2+v1)/(v2-v1)):1e9;
 const tD=x=>x/v1,tR=x=>x/v2+ti,first=x=>Math.min(tD(x),ok&&x>=xcr?tR(x):1e9);
 const ser=[{c:'c-blue',pts:[[0,0],[X,tD(X)*1e3]]}];
 if(ok&&xcr<X)ser.push({c:'c-acc',pts:[[xcr,tR(xcr)*1e3],[X,tR(X)*1e3]]},{c:'c-acc dash',pts:[[0,ti*1e3],[xcr,tR(xcr)*1e3]]});
 const dots=[];for(let x=5;x<=X;x+=5)dots.push([x,first(x)*1e3]);
 ser.push({dots:1,c:'d-acc',pts:dots.filter(p=>ok&&p[0]>=xc)},{dots:1,c:'d-blue',pts:dots.filter(p=>!(ok&&p[0]>=xc))});
 plot(sv(F),{x:[0,X],y:[0,Math.max(tD(X),ok?tR(X):0)*1060],xl:'Jarak sumber–geofon, x (m)',yl:'Waktu tiba (ms)',series:ser,mk:[...(xc<X?[{x:xc,t:'x silang'}]:[]),{x:xr,t:'geofon'}]});
 const refr=ok&&xr>=xcr&&tR(xr)<tD(xr);
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=34,dm=Math.max(40,h*1.7),px=x=>20+x/X*(W-40),zi=top+h/dm*(H-top-8);
 let c=sky(W,top)+bnd(W,top,zi,'var(--s1)')+bnd(W,zi,H,'var(--s3)');
 for(let x=10;x<=X;x+=10)c+=tri(px(x),top,x===xr?'var(--acc)':'#1b1f22');
 if(xr%10)c+=tri(px(xr),top,'var(--acc)');
 c+=`<path d="M${px(0)-7} ${top} l7 -16 l7 16z" fill="var(--acc)"/>`;
 c+=`<path d="${refr?`M${px(0)} ${top}L${px(xcr/2)} ${zi}L${px(xr-xcr/2)} ${zi}L${px(xr)} ${top}`:`M${px(0)} ${top+3}L${px(xr)} ${top+3}`}" fill="none" stroke="var(--acc)" stroke-width="3"/>`;
 c+=T(W-14,Math.max(top+20,(top+zi)/2+5),`v₁ = ${f(v1)} m/s`,'end')+T(W-14,Math.min(H-12,zi+24),`v₂ = ${f(v2)} m/s`,'end')+T(14,Math.min(H-12,zi+24),`h = ${f(h,1)} m`)+`<text x="14" y="18">sumber</text>`;
 fin(s,W,H,c);
 return [{k:'Sudut kritis, i꜀',v:ok?f(deg(ic),1)+'°':'—'},{k:'Waktu potong, tᵢ',v:ok?f(ti*1e3,1)+' ms':'—'},{k:'Jarak kritis',v:ok?f(xcr,1)+' m':'—'},{k:'Jarak silang',v:ok?f(xc,1)+' m':'—',c:'hot'},{k:`Tiba pertama di ${f(xr)} m`,v:f(first(xr)*1e3,1)+' ms · '+(refr?'refraksi':'langsung'),c:'wide'+(refr?' hot':'')},...(ok?[]:[{k:'Catatan',v:'v₂ ≤ v₁: tidak ada refraksi kritis',c:'wide'}])];
}});

/* --- Seismik refleksi --- */
M.push({id:'refleksi',g:'aktif',c:'var(--s2)',t:'Seismik refleksi',s:'Hiperbola waktu tempuh, kecepatan RMS, dan koreksi NMO.',
h:'Seismik Refleksi: Hiperbola Waktu Tempuh dan Koreksi NMO',d:'Gather titik tengah bersama (CMP) di atas tiga reflektor horizontal. Setiap pantulan membentuk hiperbola; koreksi NMO meratakannya sehingga trace dapat dijumlahkan (stack).',
p:[{k:'v1',l:'Kecepatan lapisan 1',min:1500,max:3000,st:50,v:1800,u:'m/s'},{k:'h1',l:'Tebal lapisan 1',min:100,max:800,st:10,v:400,u:'m'},{k:'v2',l:'Kecepatan lapisan 2',min:1800,max:4500,st:50,v:2600,u:'m/s'},{k:'h2',l:'Tebal lapisan 2',min:100,max:800,st:10,v:350,u:'m'},{k:'v3',l:'Kecepatan lapisan 3',min:2000,max:6000,st:50,v:3400,u:'m/s'},{k:'h3',l:'Tebal lapisan 3',min:100,max:1000,st:10,v:500,u:'m'},{k:'off',l:'Offset sinar yang digambar',min:0,max:2000,st:50,v:1200,u:'m'},{k:'nmo',l:'Koreksi NMO',opts:['Sebelum NMO','Sesudah NMO'],v:0}],
pre:[{n:'Cekungan sedimen',v1:1800,h1:400,v2:2600,h2:350,v3:3400,h3:500},{n:'Reflektor dangkal',v1:1600,h1:150,v2:2000,h2:200,v3:2400,h3:250},{n:'Karbonat di bawah serpih',v1:2000,h1:600,v2:2400,h2:500,v3:5500,h3:400}],
fc:'Waktu pantul (ke bawah) terhadap offset. Titik: trace tiap 100 m.',mc:'Penampang kedalaman: sumber dan penerima simetris terhadap titik tengah bersama.',
eq:['t(x) = √(t₀² + x² / V<sub>rms</sub>²)','V<sub>rms,n</sub>² = Σ vᵢ²Δtᵢ / Σ Δtᵢ','Dix: vₙ² = (V<sub>n</sub>²t<sub>n</sub> − V<sub>n−1</sub>²t<sub>n−1</sub>)/(t<sub>n</sub> − t<sub>n−1</sub>)'],
note:'Hiperbola dihitung dengan pendekatan Vrms (Dix, 1955), cukup akurat untuk offset yang tidak jauh melebihi kedalaman reflektor. Kecepatan interval dari persamaan Dix mengembalikan v tiap lapisan.',
run(P,F,Mo){
 const v=[P.v1,P.v2,P.v3],h=[P.h1,P.h2,P.h3],dt=v.map((x,i)=>2*h[i]/x);let ct=0,cs=0;const t0=[],vr=[];
 dt.forEach((d,i)=>{ct+=d;cs+=v[i]**2*d;t0.push(ct);vr.push(Math.sqrt(cs/ct))});
 const X=2000,tx=(i,x)=>Math.sqrt(t0[i]**2+x*x/vr[i]**2),tm=tx(2,X)*1.05,cl=['c-blue','c-acc','c-ink'],dc=['d-blue','d-acc','d-blue'];
 const ser=[];
 [0,1,2].forEach(i=>{const pts=[],d=[];for(let x=0;x<=X;x+=20)pts.push([x,P.nmo?t0[i]:tx(i,x)]);for(let x=0;x<=X;x+=100)d.push([x,P.nmo?t0[i]:tx(i,x)]);ser.push({c:cl[i],pts},{dots:1,c:dc[i],pts:d,r:2.6})});
 plot(sv(F),{x:[0,X],y:[0,P.nmo?t0[2]*1.15:tm],flip:1,xl:'Offset, x (m)',yl:'Waktu dua arah (s)',series:ser,mk:[{x:P.off,t:'offset'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=26,Z=h[0]+h[1]+h[2],zs=(H-top-6)/(Z*1.05),xs=(W-30)/(X*1.1),cx=W/2;
 let c=sky(W,top),y=top;const cols=['var(--s1)','var(--s2)','var(--s3)'],ys=[];
 h.forEach((d,i)=>{const y1=y+d*zs;c+=bnd(W,y,y1,cols[i]);c+=T(W-10,(y+y1)/2+5,`v = ${f(v[i])} m/s`,'end');ys.push(y1);y=y1});
 c+=bnd(W,y,H,'var(--s4)');
 const sx=cx-P.off/2*xs,rx=cx+P.off/2*xs;
 ys.forEach((y1,i)=>{c+=`<path d="M${sx} ${top}L${cx} ${y1}L${rx} ${top}" fill="none" stroke="var(--acc)" stroke-width="2" opacity="${1-i*.25}"/>`});
 c+=`<path d="M${sx-7} ${top} l7 -14 l7 14z" fill="var(--acc)"/>`+tri(rx,top)+`<text x="${cx}" y="16" text-anchor="middle">CMP</text>`;
 fin(s,W,H,c);
 return [0,1,2].map(i=>({k:`Reflektor ${i+1}: t₀ · V<sub>rms</sub>`,v:`${f(t0[i]*1e3)} ms · ${f(vr[i])} m/s`,c:'wide'+(i==2?' hot':'')})).concat([{k:'NMO reflektor 1 pada offset terpilih',v:f((tx(0,P.off)-t0[0])*1e3)+' ms',c:'wide'}]);
}});

/* --- Geolistrik --- */
const rhoa=(a,r1,r2,h)=>{const k=(r2-r1)/(r2+r1);let s=0,kn=1;for(let n=1;n<=600;n++){kn*=k;const u=2*n*h/a,t=kn*(1/Math.sqrt(1+u*u)-1/Math.sqrt(4+u*u));s+=t;if(n>5&&Math.abs(t)<1e-7*Math.abs(1+4*s))break}return r1*(1+4*s)};
M.push({id:'resistivitas',g:'aktif',c:'var(--s3)',t:'Geolistrik resistivitas',s:'Sounding Wenner di atas bumi dua lapis.',
h:'Geolistrik Resistivitas: Sounding Wenner Model Dua Lapis',d:'Konfigurasi Wenner di atas bumi dua lapis. Resistivitas semu ρₐ bergeser dari ρ₁ ke ρ₂ karena makin banyak arus yang menembus lapisan bawah.',
p:[{k:'r1',l:'Resistivitas lapisan 1, ρ₁',min:1,max:5000,log:1,v:400,u:'Ωm'},{k:'r2',l:'Resistivitas lapisan 2, ρ₂',min:1,max:5000,log:1,v:15,u:'Ωm'},{k:'h',l:'Tebal lapisan 1, h',min:.5,max:40,st:.5,v:5,u:'m',d:1},{k:'a',l:'Spasi elektroda, a',min:1,max:1000,log:1,v:10,u:'m'}],
pre:[{n:'Pasir kering di atas lempung',r1:400,r2:15,h:5},{n:'Intrusi air laut',r1:60,r2:2,h:10},{n:'Tanah di atas batuan beku',r1:60,r2:3000,h:4}],
fc:'Kurva sounding log–log. Putus-putus: ρ₁ (biru) dan ρ₂ (merah).',mc:'Elektroda arus C₁, C₂ dan potensial P₁, P₂ berjarak a. Garis merah: kedalaman investigasi efektif.',
eq:['ρₐ = 2πa · ΔV / I','ρₐ = ρ₁[1 + 4Σ kⁿ(1/√(1+(2nh/a)²) − 1/√(4+(2nh/a)²))]','k = (ρ₂ − ρ₁)/(ρ₂ + ρ₁)'],
note:'Deret di atas adalah solusi metode bayangan untuk bumi dua lapis. Kedalaman investigasi efektif Wenner kira-kira 0,52a (Edwards, 1977).',
run(P,F,Mo){
 const {r1,r2,h,a}=P,pts=[];for(let i=0;i<=80;i++){const x=10**(i/80*3);pts.push([x,rhoa(x,r1,r2,h)])}
 const ys=pts.map(p=>p[1]).concat([r1,r2]),y0=10**Math.floor(Math.log10(Math.min(...ys)*.9)),y1=10**Math.ceil(Math.log10(Math.max(...ys)*1.1)),ra=rhoa(a,r1,r2,h);
 plot(sv(F),{logx:1,logy:1,x:[1,1000],y:[y0,y1>y0?y1:y0*10],xl:'Spasi elektroda, a (m)',yl:'ρₐ (Ωm)',series:[{c:'c-blue dash',pts:[[1,r1],[1000,r1]]},{c:'c-acc dash',pts:[[1,r2],[1000,r2]]},{c:'c-acc',pts},{dots:1,c:'d-acc',pts:[[a,ra]],r:5}],mk:[{x:a,t:'a terpilih'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=30,sc=(W-40)/(4*a),cx=W/2,X=x=>cx+x*sc,Z=z=>top+z*sc,zi=Z(h);
 let c=sky(W,top)+bnd(W,top,H,'var(--s1)');if(zi<H)c+=bnd(W,zi,H,r2>r1?'var(--s4)':'var(--s2)');
 [.35,.75,1.3].forEach(q=>{c+=`<path d="M${X(-1.5*a)} ${top}A${1.5*a*sc} ${1.5*a*q*sc} 0 0 0 ${X(1.5*a)} ${top}" fill="none" stroke="var(--blue)" stroke-width="2"/>`});
 const ze=Z(.52*a);if(ze<H)c+=`<line x1="${X(-.5*a)}" x2="${X(.5*a)}" y1="${ze}" y2="${ze}" stroke="var(--acc)" stroke-width="2.5" stroke-dasharray="6 4"/>`;
 [['C₁',-1.5],['P₁',-.5],['P₂',.5],['C₂',1.5]].forEach(([n,p])=>{c+=`<rect x="${X(p*a)-3}" y="${top-14}" width="6" height="20" fill="#1b1f22"/><text x="${X(p*a)}" y="${top-18}" text-anchor="middle" style="fill:var(--ink);font-weight:600">${n}</text>`});
 c+=T(14,Math.min(H-12,Math.max(top+20,zi-10)),`ρ₁ = ${g3(r1)} Ωm`)+(zi<H-24?T(14,zi+22,`ρ₂ = ${g3(r2)} Ωm · h = ${f(h,1)} m`):T(W-14,H-12,`batas lapisan lebih dalam (h = ${f(h,1)} m)`,'end'));
 fin(s,W,H,c);
 return [{k:'Resistivitas semu, ρₐ',v:g3(ra)+' Ωm',c:'hot'},{k:'Koefisien refleksi, k',v:f((r2-r1)/(r2+r1),3)},{k:'Kedalaman efektif ≈ 0,52a',v:f(.52*a,1)+' m'},{k:'Rasio ρₐ / ρ₁',v:f(ra/r1,2)}];
}});

/* --- IP --- */
M.push({id:'ip',g:'aktif',c:'var(--s4)',t:'Polarisasi terinduksi (IP)',s:'Peluruhan tegangan setelah arus dimatikan; chargeability.',
h:'Polarisasi Terinduksi: Peluruhan Tegangan dan Chargeability',d:'Arus dialirkan bergantian (+, mati, −, mati). Butiran logam dan lempung terpolarisasi, sehingga setelah arus dimatikan tegangan tidak langsung nol tetapi meluruh.',
p:[{k:'m',l:'Chargeability intrinsik, m',min:1,max:300,st:1,v:80,u:'mV/V'},{k:'tau',l:'Konstanta waktu, τ',min:.1,max:5,st:.1,v:1,u:'s',d:1},{k:'vp',l:'Tegangan primer, Vₚ',min:20,max:500,st:10,v:100,u:'mV'},{k:'tg',l:'Waktu ukur setelah arus mati',min:.05,max:1.95,st:.05,v:.45,u:'s',d:2}],
pre:[{n:'Batuan tanpa mineral',m:5,tau:.3},{n:'Lempung',m:30,tau:.6},{n:'Sulfida tersebar',m:150,tau:2.5}],
fc:'Gelombang tegangan selama satu siklus pengiriman 2 detik. Garis vertikal: jendela integrasi 0,45–1,1 s setelah arus dimatikan.',mc:'Zona mineralisasi tersebar; kerapatan butiran mengikuti chargeability.',
eq:['Vₛ(t) = m·Vₚ·(1−e<sup>−2/τ</sup>)·e<sup>−t/τ</sup>','Mₐ = (1/Vₚ) ∫<sub>t₁</sub><sup>t₂</sup> Vₛ dt   [ms]'],
note:'Model peluruhan eksponensial tunggal (pendekatan sederhana dari model Cole–Cole). Chargeability tinggi umum pada sulfida tersebar (porfiri) dan sebagian lempung; batuan bersih biasanya beberapa mV/V saja.',
run(P,F,Mo){
 const m=P.m/1000,tau=P.tau,vp=P.vp,vs0=m*vp*(1-Math.exp(-2/tau)),V=t=>{const c=Math.floor(t/2)%4,u=t%2;return c===0?vp*((1-m)+m*(1-Math.exp(-u/tau))):c===1?vs0*Math.exp(-u/tau):c===2?-vp*((1-m)+m*(1-Math.exp(-u/tau))):-vs0*Math.exp(-u/tau)};
 const pts=[];for(let t=0;t<8;t+=.01)pts.push([t,V(t)]);
 const Ma=1000*m*(1-Math.exp(-2/tau))*tau*(Math.exp(-.45/tau)-Math.exp(-1.1/tau));
 const zoom=[];for(let t=2;t<4;t+=.01)zoom.push([t,V(t)*10]);
 plot(sv(F),{x:[0,8],y:[-vp*1.15,vp*1.15],xl:'Waktu (s)',yl:'Tegangan (mV)',series:[{c:'c-blue',pts},{c:'c-acc',pts:zoom}],mk:[{x:2.45,t:'t₁'},{x:3.1,t:'t₂'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=30;let c=sky(W,top)+bnd(W,top,H,'var(--s3)');
 const n=Math.round(P.m*1.2),cx=W/2,ry=(H-top)*.32,rx=Math.min(W*.3,200),cy=top+(H-top)*.55;
 c+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="var(--s4)" opacity=".55"/>`;
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<n;i++){const a=rnd()*6.283,r=Math.sqrt(rnd());c+=`<circle cx="${cx+Math.cos(a)*r*rx}" cy="${cy+Math.sin(a)*r*ry}" r="2.2" fill="#e8d25a"/>`}
 [-1.5,-.5,.5,1.5].forEach(p=>{c+=`<rect x="${cx+p*rx*.6-3}" y="${top-14}" width="6" height="20" fill="#1b1f22"/>`});
 c+=T(cx,cy+ry+18<H?cy+ry+18:H-8,'zona termineralisasi','middle');
 fin(s,W,H,c);
 return [{k:'Vₛ tepat setelah arus mati',v:f(vs0,1)+' mV'},{k:'Rasio Vₛ/Vₚ',v:f(vs0/vp*1000,1)+' mV/V'},{k:'Chargeability jendela, Mₐ',v:f(Ma,1)+' ms',c:'hot wide'}];
}});

/* --- GPR --- */
M.push({id:'gpr',g:'aktif',c:'var(--blue)',t:'Ground penetrating radar (GPR)',s:'Hiperbola difraksi pipa terkubur pada radargram.',
h:'Ground Penetrating Radar: Hiperbola Difraksi Objek Terkubur',d:'Antena digeser sepanjang 10 m di atas pipa. Pantulan dari benda kecil membentuk hiperbola; lebarnya ditentukan kecepatan gelombang radar dalam tanah.',
p:[{k:'er',l:'Permitivitas relatif, εᵣ',min:1,max:81,st:.5,v:9,u:'',d:1},{k:'d',l:'Kedalaman pipa',min:.2,max:4,st:.1,v:1.2,u:'m',d:1},{k:'fr',l:'Frekuensi antena',min:100,max:1000,st:50,v:400,u:'MHz'},{k:'xa',l:'Posisi antena',min:0,max:10,st:.25,v:2.5,u:'m',d:2}],
pre:[{n:'Pasir kering',er:4},{n:'Pasir jenuh air',er:25},{n:'Beton',er:7},{n:'Es',er:3.2}],
fc:'Radargram sintetik (wavelet Ricker). Putih/hitam: polaritas amplitudo. Pita atas: gelombang langsung.',mc:'Antena di permukaan dan pipa pada kedalaman d.',
eq:['v = c / √εᵣ ,  c = 0,3 m/ns','t(x) = 2√((x − x₀)² + d²) / v','λ = v / f ,  resolusi vertikal ≈ λ/4'],
note:'Atenuasi karena konduktivitas diabaikan; di lapangan lempung dan air payau sangat membatasi penetrasi GPR. Pencocokan bentuk hiperbola adalah cara umum memperkirakan kecepatan.',
run(P,F,Mo){
 let cv=F.querySelector('canvas');if(!cv){F.innerHTML='<canvas class="plot"></canvas>';cv=F.firstChild}
 const W=cv.clientWidth||600,H=cv.clientHeight||300,dpr=Math.min(2,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;
 const g=cv.getContext('2d'),v=.3/Math.sqrt(P.er),fg=P.fr/1000,tmax=Math.max(2*(P.d*1.9+.3)/v,8),ml=46,mb=34,pw=W-ml-10,ph=H-mb-10;
 const img=g.createImageData(Math.round(pw*dpr),Math.round(ph*dpr)),iw=img.width,ih=img.height,rk=t=>{const a=(Math.PI*fg*t)**2;return (1-2*a)*Math.exp(-a)};
 for(let i=0;i<iw;i++){const x=i/iw*10,r=Math.sqrt((x-5)**2+P.d**2),tt=2*r/v,A=Math.min(1,P.d/r)**1.5;
  for(let j=0;j<ih;j++){const t=j/ih*tmax;let s=rk(t-1.2/fg)*.9+A*rk(t-tt);const c=Math.max(0,Math.min(255,128+127*s*1.4)),k=(j*iw+i)*4;img.data[k]=img.data[k+1]=img.data[k+2]=c;img.data[k+3]=255}}
 g.setTransform(1,0,0,1,0,0);g.fillStyle=getComputedStyle(document.body).backgroundColor;g.fillRect(0,0,cv.width,cv.height);g.putImageData(img,Math.round(ml*dpr),Math.round(10*dpr));
 g.scale(dpr,dpr);const ink=getComputedStyle(F).color;g.fillStyle=ink;g.font='13px "Source Sans 3",sans-serif';g.textAlign='center';
 for(let x=0;x<=10;x+=2)g.fillText(x+' m',ml+x/10*pw,H-mb+18);
 g.textAlign='right';nice(0,tmax,5).forEach(t=>g.fillText(f(t)+' ns',ml-4,10+t/tmax*ph+4));
 g.textAlign='center';g.fillText('Posisi antena (m)',ml+pw/2,H-4);
 g.strokeStyle='#d23a1f';g.lineWidth=2;g.setLineDash([4,4]);g.beginPath();g.moveTo(ml+P.xa/10*pw,10);g.lineTo(ml+P.xa/10*pw,10+ph);g.stroke();g.setLineDash([]);g.fillStyle='#fff';(LOGP.F||[]).forEach(q=>{if(q[1]>tmax)return;g.beginPath();g.arc(ml+q[0]/10*pw,10+q[1]/tmax*ph,4.5,0,7);g.fill();g.stroke()});
 const s=sv(Mo,'model'),[W2,H2]=dims(s,230),top=30,sc=Math.min((W2-30)/10,(H2-top-10)/4.5),cx=W2/2,X=x=>cx+(x-5)*sc;
 let c=sky(W2,top)+bnd(W2,top,H2,P.er>15?'var(--s3)':'var(--s1)');
 c+=`<rect x="${X(P.xa)-14}" y="${top-14}" width="28" height="14" fill="var(--acc)"/><path d="M${X(0)} ${top-4}H${X(10)}" stroke="var(--ink)" stroke-dasharray="4 4"/>`;
 c+=`<circle cx="${X(5)}" cy="${top+P.d*sc}" r="${Math.max(5,.08*sc)}" fill="#2a2f34" stroke="#ddd" stroke-width="1.5"/>`;
 c+=`<path d="M${X(P.xa)} ${top}L${X(5)} ${top+P.d*sc}" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 4"/>`+T(X(5)+14,top+P.d*sc+5,`pipa, d = ${f(P.d,1)} m`)+T(12,H2-10,`εᵣ = ${f(P.er,1)}`);
 fin(s,W2,H2,c);
 const lam=v/fg;
 return [{k:'Kecepatan, v',v:f(v,3)+' m/ns',c:'hot'},{k:'Waktu puncak hiperbola',v:f(2*P.d/v,1)+' ns'},{k:'Panjang gelombang, λ',v:f(lam,2)+' m'},{k:'Resolusi vertikal ≈ λ/4',v:f(lam/4*100,0)+' cm'}];
}});

/* --- EM --- */
M.push({id:'em',g:'aktif',c:'var(--s0)',t:'Elektromagnetik (EM)',s:'Kedalaman kulit: frekuensi dan resistivitas menentukan penetrasi.',
h:'Elektromagnetik: Kedalaman Kulit dan Atenuasi Medan',d:'Medan EM dari pemancar melemah secara eksponensial di dalam bumi yang konduktif. Kedalaman kulit δ adalah kedalaman saat amplitudo tersisa 1/e (37%).',
p:[{k:'rho',l:'Resistivitas bumi, ρ',min:1,max:10000,log:1,v:100,u:'Ωm'},{k:'fq',l:'Frekuensi pemancar, f',min:10,max:100000,log:1,v:1000,u:'Hz'},{k:'zs',l:'Kedalaman sonde',min:1,max:20000,log:1,v:100,u:'m'}],
pre:[{n:'Lempung konduktif',rho:5},{n:'Batupasir',rho:200},{n:'Granit',rho:5000}],
fc:'Amplitudo relatif terhadap kedalaman untuk f/10, f, dan 10f.',mc:'Kolom: penetrasi medan untuk tiap frekuensi (gelap = sisa amplitudo kecil).',
eq:['δ = √(2ρ / ωμ₀) ≈ 503·√(ρ / f)  [m]','A(z) = A₀·e<sup>−z/δ</sup>'],
note:'Berlaku untuk bumi homogen dalam pendekatan kuasi-statik. Prinsip yang sama dipakai metode pasif magnetotellurik dengan sumber alami.',
run(P,F,Mo){
 const fs=[P.fq/10,P.fq,P.fq*10],ds=fs.map(x=>503*Math.sqrt(P.rho/x)),zm=ds[0]*3,cl=['c-blue','c-acc','c-ink'];
 const ser=ds.map((d,i)=>{const p=[];for(let k=0;k<=60;k++){const z=k/60*zm;p.push([Math.exp(-z/d),z])}return {c:cl[i],pts:p}});
 plot(sv(F),{x:[0,1],y:[0,zm],flip:1,xl:'Amplitudo relatif, A/A₀',yl:'Kedalaman (m)',series:ser});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=30;let c=sky(W,top)+`<defs>${ds.map((d,i)=>`<linearGradient id="eg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--acc)"/><stop offset="${Math.min(1,d/zm)}" stop-color="var(--acc)" stop-opacity=".37"/><stop offset="1" stop-color="var(--acc)" stop-opacity="${Math.exp(-zm/d)}"/></linearGradient>`).join('')}</defs>`+bnd(W,top,H,'var(--s4)');
 const cw=(W-40)/3;ds.forEach((d,i)=>{const x=20+i*cw;c+=`<rect x="${x+8}" y="${top}" width="${cw-16}" height="${H-top}" fill="url(#eg${i})"/><line x1="${x+8}" x2="${x+cw-8}" y1="${top+d/zm*(H-top)}" y2="${top+d/zm*(H-top)}" stroke="#fff" stroke-width="2"/>`+T(x+cw/2,top-10>12?top+18:top+18,`${g3(fs[i])} Hz`,'middle')});
 fin(s,W,H,c);
 return fs.map((x,i)=>({k:`δ pada ${g3(x)} Hz`,v:g3(ds[i])+' m',c:i===1?'hot':''})).concat([{k:'Sisa amplitudo pada 2δ',v:'13,5 %'}]);
}});

/* --- Gravitasi --- */
M.push({id:'gravitasi',g:'pasif',c:'var(--s4)',t:'Gravitasi',s:'Anomali bola terkubur; kedalaman dari setengah-lebar.',
h:'Metode Gravitasi: Anomali Benda Bola Terkubur',d:'Bola terkubur dengan kontras densitas Δρ. Bola yang lebih dalam menghasilkan anomali lebih lemah dan lebih lebar; setengah-lebarnya hanya bergantung pada kedalaman.',
p:[{k:'z',l:'Kedalaman pusat bola, z',min:10,max:200,st:1,v:60,u:'m'},{k:'R',l:'Jari-jari bola, R',min:2,max:100,st:1,v:25,u:'m'},{k:'dr',l:'Kontras densitas, Δρ',min:-2700,max:2000,st:50,v:1800,u:'kg/m³'},{k:'xs',l:'Posisi gravimeter',min:-300,max:300,st:10,v:0,u:'m'}],
pre:[{n:'Tubuh bijih',z:60,R:25,dr:1800},{n:'Rongga gua kapur',z:20,R:8,dr:-2600},{n:'Kubah garam',z:180,R:95,dr:-450}],
fc:'Anomali vertikal g<sub>z</sub> sepanjang lintasan. Garis vertikal: titik setengah-maksimum ±x½.',mc:'Skala horizontal dan vertikal sama.',
eq:['g<sub>z</sub>(x) = G·M·z / (x² + z²)<sup>3/2</sup> ,  M = (4/3)πR³Δρ','x½ = z·√(2<sup>2/3</sup> − 1) ≈ 0,766 z'],
note:'G = 6,674×10⁻¹¹ m³kg⁻¹s⁻²; 1 mGal = 10⁻⁵ m/s². Ambiguitas: bola besar dengan Δρ kecil dapat memberi anomali sama dengan bola kecil dengan Δρ besar.',
lim(P){if(P.R>P.z-2)P.R=P.z-2},
run(P,F,Mo){
 const {z,R,dr}=P,Ms=4/3*Math.PI*R**3*dr,g=x=>6.674e-11*Ms*z/(x*x+z*z)**1.5*1e5,pk=g(0),xh=z*Math.sqrt(2**(2/3)-1),pts=[];for(let x=-300;x<=300;x+=4)pts.push([x,g(x)]);
 const A=Math.max(Math.abs(pk),1e-3)*1.15;
 plot(sv(F),{x:[-300,300],y:dr>=0?[0,A]:[-A,0],xl:'Posisi lintasan, x (m)',yl:'Anomali gz (mGal)',series:[{c:'c-acc',pts}],mk:[{x:-xh,t:'−x½'},{x:xh,t:'x½'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=24,sc=(W-40)/600,cx=W/2,cy=top+z*sc,r=Math.max(R*sc,2);
 let c=sky(W,top)+bnd(W,top,H,'var(--s2)');for(let x=-300;x<=300;x+=50)c+=`<rect x="${cx+x*sc-4}" y="${top-8}" width="8" height="8" fill="#1b1f22"/>`;
 c+=cy-r<H?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${dr>=0?'#2a2f34':'var(--sky2)'}" stroke="#1b1f22" stroke-width="1.5"/>`+T(cx+r+8,Math.min(cy+5,H-10),`z = ${f(z)} m`):T(cx,H-12,`bola di bawah batas gambar (z = ${f(z)} m)`,'middle');
 fin(s,W,H,c);
 return [{k:'Anomali puncak',v:f(pk,3)+' mGal',c:'hot'},{k:'Kelebihan massa',v:f(Ms/1000)+' ton'},{k:'Setengah-lebar, x½',v:f(xh,1)+' m'},{k:'Kedalaman = x½ / 0,766',v:f(xh/.766,1)+' m'}];
}});

/* --- Magnetik --- */
M.push({id:'magnetik',g:'pasif',c:'var(--acc)',t:'Magnetik',s:'Anomali dipol bola; pengaruh inklinasi di lintang rendah.',
h:'Metode Magnetik: Anomali Dipol Induksi dan Pengaruh Inklinasi',d:'Bola bersuseptibilitas χ termagnetisasi induksi oleh medan bumi F = 45.000 nT. Lintasan berarah selatan (kiri) ke utara (kanan). Di sekitar ekuator magnetik, benda bersuseptibilitas positif menghasilkan anomali rendah tepat di atasnya.',
p:[{k:'I',l:'Inklinasi medan, I',min:-90,max:90,st:1,v:-30,u:'°'},{k:'z',l:'Kedalaman pusat, z',min:10,max:200,st:1,v:50,u:'m'},{k:'R',l:'Jari-jari, R',min:2,max:100,st:1,v:20,u:'m'},{k:'chi',l:'Suseptibilitas, χ (SI)',min:.0001,max:1,log:1,v:.05,u:''},{k:'xs',l:'Posisi magnetometer',min:-300,max:300,st:10,v:0,u:'m'}],
pre:[{n:'Ekuator magnetik (I = 0°)',I:0},{n:'Lintang rendah selatan (I = −30°)',I:-30},{n:'Kutub (I = 90°)',I:90},{n:'Dike basal kaya magnetit',chi:.1,z:40,R:18}],
fc:'Anomali medan total ΔT sepanjang lintasan selatan–utara.',mc:'Panah: arah medan induksi (miring sebesar I terhadap horizontal).',
eq:['ΔT = χVF / (4πr³) · [3(f̂·r̂)² − 1]','f̂·r̂ = (x·cos I − z·sin I) / r'],
note:'Hanya magnetisasi induksi (remanen diabaikan) dan pendekatan dipol untuk bola. Di Indonesia inklinasi berkisar sekitar −35° sampai +10°, sehingga reduksi ke kutub (RTP) sering diperlukan sebelum interpretasi.',
lim(P){if(P.R>P.z-2)P.R=P.z-2},
run(P,F,Mo){
 const I=rad(P.I),V=4/3*Math.PI*P.R**3,K=P.chi*V*45000/(4*Math.PI),dT=x=>{const r=Math.hypot(x,P.z),fr=(x*Math.cos(I)-P.z*Math.sin(I))/r;return K/r**3*(3*fr*fr-1)},pts=[];
 for(let x=-300;x<=300;x+=3)pts.push([x,dT(x)]);
 let mx=pts[0],mn=pts[0];pts.forEach(p=>{if(p[1]>mx[1])mx=p;if(p[1]<mn[1])mn=p});
 const A=Math.max(Math.abs(mx[1]),Math.abs(mn[1]),1e-3)*1.15;
 plot(sv(F),{x:[-300,300],y:[-A,A],xl:'Posisi (m): selatan ← → utara',yl:'ΔT (nT)',series:[{c:'c-ink dash',pts:[[-300,0],[300,0]]},{c:'c-acc',pts}],mk:[{x:mx[0],t:'maks'},{x:mn[0],t:'min'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=24,sc=(W-40)/600,cx=W/2,cy=top+P.z*sc,r=Math.max(P.R*sc,2);
 let c=sky(W,top)+bnd(W,top,H,'var(--s3)');
 c+=cy-r<H?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2a2f34" stroke="#1b1f22"/>`:'';
 const ax=60*Math.cos(I),ay=60*Math.sin(I),bx=W-90,by=top+70;
 c+=`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs><line x1="${bx-ax/2}" y1="${by-ay/2}" x2="${bx+ax/2}" y2="${by+ay/2}" stroke="var(--acc)" stroke-width="3" marker-end="url(#ar)"/>`+T(bx,by+50>H-6?H-6:by+50,`F, I = ${P.I}°`,'middle')+`<text x="10" y="16">S</text><text x="${W-10}" y="16" text-anchor="end">U</text>`;
 fin(s,W,H,c);
 return [{k:'Anomali maksimum',v:f(mx[1],1)+' nT'},{k:'Anomali minimum',v:f(mn[1],1)+' nT'},{k:'Posisi maks · min',v:`${f(mx[0])} · ${f(mn[0])} m`},{k:'Puncak ke puncak',v:f(mx[1]-mn[1],1)+' nT',c:'hot'}];
}});

/* --- MT --- */
const mt=(T,r,h)=>{const w=2*Math.PI/T,mu=4e-7*Math.PI,iw=C(0,w*mu);let Z=csq(C(0,w*mu*r[r.length-1]));for(let j=r.length-2;j>=0;j--){const zj=csq(C(0,w*mu*r[j])),k=csq(C(0,w*mu/r[j])),t=cth(C(k.r*h[j],k.i*h[j]));Z=cmu(zj,cdv(cad(Z,cmu(zj,t)),cad(zj,cmu(Z,t))))}return {ra:(Z.r*Z.r+Z.i*Z.i)/(w*mu),ph:deg(Math.atan2(Z.i,Z.r))}};
M.push({id:'mt',g:'pasif',c:'var(--s2)',t:'Magnetotellurik (MT)',s:'Resistivitas semu dan fase dari medan EM alami.',
h:'Magnetotelurik: Resistivitas Semu dan Fase Model Tiga Lapis',d:'Variasi medan magnet alami (aktivitas matahari dan petir) menginduksi arus telurik di dalam bumi. Rasio E/H pada tiap periode memberi resistivitas semu dan fase untuk model tiga lapis.',
p:[{k:'r1',l:'ρ lapisan 1',min:1,max:10000,log:1,v:50,u:'Ωm'},{k:'h1',l:'Tebal lapisan 1',min:10,max:5000,log:1,v:300,u:'m'},{k:'r2',l:'ρ lapisan 2',min:1,max:10000,log:1,v:3,u:'Ωm'},{k:'h2',l:'Tebal lapisan 2',min:10,max:5000,log:1,v:700,u:'m'},{k:'r3',l:'ρ lapisan 3 (alas)',min:1,max:10000,log:1,v:200,u:'Ωm'},{k:'Ts',l:'Periode rekaman',min:.001,max:10000,log:1,v:1,u:'s'}],
pre:[{n:'Panas bumi (clay cap)',r1:50,h1:300,r2:3,h2:700,r3:200},{n:'Cekungan sedimen',r1:20,h1:2000,r2:5,h2:1500,r3:1000},{n:'Ruang homogen',r1:100,r2:100,r3:100}],
fc:'Resistivitas semu terhadap periode (log–log).',mc:'Fase impedansi. 45° = bumi homogen; >45° = makin konduktif ke bawah.',
eq:['ρₐ = |Z|² / (ωμ₀) ,  φ = arg Z','Zⱼ = zⱼ·(Zⱼ₊₁ + zⱼ tanh kⱼhⱼ)/(zⱼ + Zⱼ₊₁ tanh kⱼhⱼ)','δ ≈ 503·√(ρₐ·T)  [m]'],
note:'Rekursi impedansi untuk bumi berlapis 1D. Lapisan konduktif tipis di bawah lapisan resistif (misalnya clay cap di atas reservoir panas bumi) muncul sebagai lembah pada kurva ρₐ.',
run(P,F,Mo){
 const r=[P.r1,P.r2,P.r3],h=[P.h1,P.h2],pts=[],ph=[];for(let i=0;i<=70;i++){const T=10**(-3+i/10),o=mt(T,r,h);pts.push([T,o.ra]);ph.push([T,o.ph])}
 const ys=pts.map(p=>p[1]),y0=10**Math.floor(Math.log10(Math.min(...ys)*.9)),y1=10**Math.ceil(Math.log10(Math.max(...ys)*1.1));
 plot(sv(F),{logx:1,logy:1,x:[1e-3,1e4],y:[y0,y1>y0?y1:y0*10],xl:'Periode, T (s)',yl:'ρₐ (Ωm)',series:[{c:'c-acc',pts}]});
 plot(sv(Mo),{logx:1,x:[1e-3,1e4],y:[0,90],xl:'Periode, T (s)',yl:'Fase (°)',series:[{c:'c-ink dash',pts:[[1e-3,45],[1e4,45]]},{c:'c-blue',pts:ph}]});
 const m1=mt(1,r,h),mn=pts.reduce((a,b)=>b[1]<a[1]?b:a);
 return [{k:'ρₐ pada T = 1 s',v:g3(m1.ra)+' Ωm'},{k:'Fase pada T = 1 s',v:f(m1.ph,1)+'°'},{k:'ρₐ minimum',v:`${g3(mn[1])} Ωm`,c:'hot'},{k:'Penetrasi pada T = 1 s',v:f(503*Math.sqrt(m1.ra))+' m'}];
}});

/* --- SP --- */
M.push({id:'sp',g:'pasif',c:'#e8d25a',t:'Potensial diri (SP)',s:'Anomali listrik alami dari tubuh sulfida terpolarisasi.',
h:'Potensial Diri: Anomali Benda Bola Terpolarisasi',d:'Tubuh sulfida yang memotong muka air tanah teroksidasi di bagian atas dan tereduksi di bawah, sehingga terbentuk dipol listrik. Anomali negatif di permukaan, bergeser sesuai sudut polarisasi.',
p:[{k:'z',l:'Kedalaman pusat, z',min:5,max:100,st:1,v:20,u:'m'},{k:'th',l:'Sudut polarisasi, θ',min:0,max:180,st:1,v:90,u:'°'},{k:'K',l:'Momen dipol, K',min:1000,max:1000000,log:1,v:100000,u:'mV·m²'},{k:'xs',l:'Posisi elektroda bergerak',min:-200,max:200,st:5,v:0,u:'m'}],
pre:[{n:'Sulfida tegak (θ = 90°)',th:90,z:20},{n:'Sulfida miring (θ = 45°)',th:45,z:25},{n:'Grafit dalam',th:80,z:60,K:600000}],
fc:'Potensial alami sepanjang lintasan (mV).',mc:'Bola terpolarisasi; panah dari kutub negatif (atas) ke positif.',
eq:['V(x) = −K·(x·cos θ + z·sin θ) / (x² + z²)<sup>3/2</sup>'],
note:'Model bola terpolarisasi (Yüngül, 1950). Sumber SP lain: aliran fluida (potensial elektrokinetik, berguna di panas bumi dan bendungan) dan perbedaan konsentrasi ion.',
run(P,F,Mo){
 const t=rad(P.th),V=x=>-P.K*(x*Math.cos(t)+P.z*Math.sin(t))/(x*x+P.z*P.z)**1.5,pts=[];for(let x=-200;x<=200;x+=2)pts.push([x,V(x)]);
 let mn=pts[0],mx=pts[0];pts.forEach(p=>{if(p[1]<mn[1])mn=p;if(p[1]>mx[1])mx=p});const A=Math.max(-mn[1],mx[1],1)*1.15;
 plot(sv(F),{x:[-200,200],y:[-A,Math.max(mx[1]*1.15,A*.15)],xl:'Posisi (m)',yl:'Potensial (mV)',series:[{c:'c-ink dash',pts:[[-200,0],[200,0]]},{c:'c-acc',pts}],mk:[{x:mn[0],t:'minimum'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=30,sc=(W-40)/400,cx=W/2,cy=top+P.z*sc,r=Math.max(10,Math.min(P.z*sc*.6,40));
 let c=sky(W,top)+bnd(W,top,top+(H-top)*.35,'var(--s1)')+bnd(W,top+(H-top)*.35,H,'var(--s3)')+`<line x1="0" x2="${W}" y1="${top+(H-top)*.35}" y2="${top+(H-top)*.35}" stroke="#5aa6e8" stroke-width="2" stroke-dasharray="7 5"/>`;
 if(cy<H+r){c+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#8a7a2e" stroke="#1b1f22"/><defs><marker id="sa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs><line x1="${cx-Math.cos(t)*r*.8}" y1="${cy-Math.sin(t)*r*.8}" x2="${cx+Math.cos(t)*r*.8}" y2="${cy+Math.sin(t)*r*.8}" stroke="#fff" stroke-width="2.5" marker-end="url(#sa)"/>`}
 c+=T(12,top+(H-top)*.35-8,'muka air tanah')+T(cx+r+8,Math.min(cy+5,H-8),`z = ${f(P.z)} m`);
 fin(s,W,H,c);
 return [{k:'Anomali minimum',v:f(mn[1])+' mV',c:'hot'},{k:'Posisi minimum',v:f(mn[0])+' m'},{k:'Anomali maksimum',v:f(mx[1])+' mV'},{k:'Pergeseran karena θ',v:Math.abs(mn[0])>2?'ya, ke arah kemiringan':'tidak'}];
}});

/* --- HVSR --- */
M.push({id:'hvsr',g:'pasif',c:'var(--s1)',t:'Mikrotremor (HVSR)',s:'Frekuensi dominan tanah dan potensi resonansi bangunan.',
h:'Mikrotremor HVSR: Frekuensi Resonansi Lapisan Sedimen',d:'Getaran ambien (angin, lalu lintas, gelombang laut) direkam dalam tiga komponen. Puncak rasio H/V mendekati frekuensi resonansi lapisan sedimen di atas batuan dasar, penting untuk mikrozonasi gempa.',
p:[{k:'vs1',l:'Vs sedimen',min:80,max:800,st:10,v:180,u:'m/s'},{k:'H',l:'Tebal sedimen, H',min:2,max:200,st:1,v:30,u:'m'},{k:'vs2',l:'Vs batuan dasar',min:400,max:3000,st:50,v:1000,u:'m/s'},{k:'fs',l:'Frekuensi yang dianalisis',min:.1,max:31,log:1,v:1,u:'Hz'}],
pre:[{n:'Endapan lunak tebal',vs1:150,H:100,vs2:800},{n:'Tanah sedang',vs1:300,H:20,vs2:1200},{n:'Batuan dekat permukaan',vs1:600,H:5,vs2:2000}],
fc:'Fungsi transfer gelombang SH satu lapis (redaman 3%), pendekatan kurva H/V.',mc:'Lapisan sedimen di atas batuan dasar; tinggi gedung = jumlah lantai yang rawan beresonansi.',
eq:['f₀ = Vs / 4H','|A(f)| = 1 / |cos(kH) + iα·sin(kH)| ,  α = ρ₁Vs₁ / ρ₂Vs₂','Periode gedung ≈ 0,1 × jumlah lantai (s)'],
note:'Puncak H/V terukur mendekati f₀ dengan baik, tetapi amplitudonya belum tentu sama dengan amplifikasi sebenarnya. Densitas diasumsikan 1,8 dan 2,2 g/cm³.',
run(P,F,Mo){
 const xi=.03,vs=C(P.vs1,P.vs1*xi),al=cdv(cmu(C(1.8),vs),C(2.2*P.vs2)),A=fr=>{const k=cdv(C(2*Math.PI*fr*P.H),vs),d=cad(ccos(k),cmu(C(0,1),cmu(al,csin(k))));return 1/Math.hypot(d.r,d.i)},pts=[];
 for(let i=0;i<=120;i++){const fr=10**(-1+i/120*2.5);pts.push([fr,A(fr)])}
 const f0=P.vs1/(4*P.H),pk=pts.reduce((a,b)=>b[1]>a[1]?b:a);
 plot(sv(F),{logx:1,x:[.1,10**1.5],y:[0,pk[1]*1.15],xl:'Frekuensi (Hz)',yl:'Amplifikasi (H/V)',series:[{c:'c-acc',pts}],mk:[{x:f0,t:'f₀'}]});
 const s=sv(Mo,'model'),[W,H]=dims(s,230),top=Math.round(H*.45),zs=(H-top-20)/200,zi=top+Math.max(P.H*zs,6),fl=Math.round(10/f0),bh=Math.min(top-12,fl*4),bx=W*.55;
 let c=sky(W,top)+bnd(W,top,zi,'var(--s1)')+bnd(W,zi,H,'var(--s4)');
 c+=`<rect x="${bx}" y="${top-bh}" width="46" height="${bh}" fill="#3a4048"/>`;for(let y=top-bh+4;y<top-3;y+=8)c+=`<rect x="${bx+6}" y="${y}" width="34" height="3" fill="#e8d25a" opacity=".8"/>`;
 c+=T(bx+56,Math.max(16,top-bh+14),`±${f(fl)} lantai`)+T(12,Math.min(H-8,(top+zi)/2+5),`sedimen ${f(P.H)} m`)+T(12,H-8,'batuan dasar');
 fin(s,W,H,c);
 return [{k:'Frekuensi dominan, f₀',v:f(f0,2)+' Hz',c:'hot'},{k:'Periode dominan, T₀',v:f(1/f0,2)+' s'},{k:'Amplifikasi puncak',v:f(pk[1],1)+'×'},{k:'Gedung rawan resonansi',v:'±'+f(fl)+' lantai'}];
}});

/* --- Seismologi --- */
const ST=[['A',70,70],['B',250,110],['C',150,260]],VPt=6,VSt=3.46;
M.push({id:'seismologi',g:'pasif',c:'var(--blue)',t:'Seismologi: episenter',s:'Menentukan pusat gempa dari selisih waktu tiba S–P.',
h:'Seismologi: Penentuan Episenter dari Selisih Waktu S–P',d:'Gelombang P lebih cepat dari S, sehingga selisih waktu tiba S–P sebanding dengan jarak. Tiga stasiun memberi tiga lingkaran; episenter terletak pada perpotongannya apabila model kecepatan yang digunakan benar.',
p:[{k:'vp',l:'Vp yang diasumsikan',min:5,max:7.5,st:.05,v:6.5,u:'km/s',d:2},{k:'vs',l:'Vs yang diasumsikan',min:2.8,max:4.3,st:.02,v:3.6,u:'km/s',d:2},{k:'sx',l:'Posisi stasiun portabel, X',min:0,max:300,st:5,v:150,u:'km'},{k:'sy',l:'Posisi stasiun portabel, Y',min:0,max:300,st:5,v:200,u:'km'},{k:'sh',l:'Episenter sebenarnya',opts:['Sembunyikan','Tampilkan'],v:0},{k:'ex',hide:1,v:180},{k:'ey',hide:1,v:150}],
act:[{n:'Gempa baru',fn:P=>{P.ex=Math.round(40+Math.random()*220);P.ey=Math.round(40+Math.random()*220);P.sh=0}}],
pre:[{n:'Kecepatan kerak benar (6,0 / 3,46)',vp:6,vs:3.46}],
fc:'Peta 300 × 300 km. Lingkaran: jarak hasil hitungan dari S–P dengan kecepatan yang diasumsikan.',mc:'Seismogram sintetik tiga stasiun (waktu sejak gempa terjadi).',
eq:['d = Δt<sub>S−P</sub> · Vp·Vs / (Vp − Vs)','Untuk kerak (Vp ≈ 6, Vs ≈ 3,46 km/s): d ≈ 8,2 × Δt'],
note:'Model kerak homogen dengan episenter dangkal. Di praktik digunakan banyak stasiun, model kecepatan berlapis, dan inversi (misalnya metode Geiger) untuk hiposenter.',
run(P,F,Mo){
 const d=ST.map(s=>Math.hypot(s[1]-P.ex,s[2]-P.ey)),sp=d.map(x=>x/VSt-x/VPt),k=P.vp*P.vs/Math.max(.01,P.vp-P.vs),de=sp.map(t=>t*k);
 const s=sv(F),[W,H]=dims(s,300),sc=Math.min(W-20,H-20)/300,ox=(W-300*sc)/2,oy=(H-300*sc)/2,X=x=>ox+x*sc,Y=y=>oy+y*sc;
 let c=`<rect x="${ox}" y="${oy}" width="${300*sc}" height="${300*sc}" fill="var(--pan)" stroke="var(--rule)"/>`;
 for(let g=50;g<300;g+=50)c+=`<line class="gl" x1="${X(g)}" x2="${X(g)}" y1="${oy}" y2="${Y(300)}"/><line class="gl" y1="${Y(g)}" y2="${Y(g)}" x1="${ox}" x2="${X(300)}"/>`;
 c+=`<clipPath id="mpc"><rect x="${ox}" y="${oy}" width="${300*sc}" height="${300*sc}"/></clipPath><g clip-path="url(#mpc)">`+ST.map((st,i)=>`<circle cx="${X(st[1])}" cy="${Y(st[2])}" r="${de[i]*sc}" fill="none" class="${['c-blue','c-acc','c-ink'][i]}" stroke-dasharray="6 4"/>`).join('')+'</g>';
 c+=ST.map(st=>`<path d="M${X(st[1])-8} ${Y(st[2])+6} l8 -14 l8 14z" fill="var(--ink)"/><text x="${X(st[1])+10}" y="${Y(st[2])-6}" class="mk-t">${st[0]}</text>`).join('');
 if(P.sh)c+=`<circle cx="${X(P.ex)}" cy="${Y(P.ey)}" r="7" fill="var(--acc)" stroke="#fff" stroke-width="2"/>`;
 c+=`<text x="${X(300)-4}" y="${Y(300)-6}" text-anchor="end">50 km per kotak</text>`;fin(s,W,H,c);
 const m=sv(Mo,'model'),[W2,H2]=dims(m,230),tm=70,xs=t=>40+t/tm*(W2-50);let c2=`<rect width="${W2}" height="${H2}" fill="var(--bg)"/>`;
 ST.forEach((st,i)=>{const y0=30+i*(H2-40)/3+20,tp=d[i]/VPt,ts=d[i]/VSt;let sd=i*977+P.ex*13+P.ey,p='';const rn=()=>((sd=(sd*16807)%2147483647)/2147483647-.5);
  for(let t=0;t<=tm;t+=.12){let a=rn()*.6;if(t>tp)a+=Math.sin((t-tp)*14)*5*Math.exp(-(t-tp)/3);if(t>ts)a+=Math.sin((t-ts)*9)*14*Math.exp(-(t-ts)/6);p+=(t?'L':'M')+xs(t).toFixed(1)+' '+(y0-Math.max(-22,Math.min(22,a))).toFixed(1)}
  c2+=`<path d="${p}" class="c-ink" stroke-width="1"/><text x="6" y="${y0+4}" class="mk-t">${st[0]}</text><line x1="${xs(tp)}" x2="${xs(tp)}" y1="${y0-24}" y2="${y0+24}" stroke="var(--blue)" stroke-width="2"/><line x1="${xs(ts)}" x2="${xs(ts)}" y1="${y0-24}" y2="${y0+24}" stroke="var(--acc)" stroke-width="2"/>`});
 c2+=`<text x="${W2-8}" y="${H2-6}" text-anchor="end">0–${tm} s · biru P, merah S</text>`;fin(m,W2,H2,c2);
 return ST.map((st,i)=>({k:`Stasiun ${st[0]}: S−P → jarak`,v:`${f(sp[i],1)} s → ${f(de[i])} km`,c:'wide'})).concat([{k:'Faktor jarak Vp·Vs/(Vp−Vs)',v:f(k,2)+' km/s',c:'hot wide'}]);
}});

/* --- Geologi: sifat fisis batuan --- */
const PR={rho:{n:'Densitas',u:'g/cm³',a:.8,b:10},vp:{n:'Kecepatan P',u:'km/s',a:0,b:8},res:{n:'Resistivitas',u:'Ωm',a:1e-5,b:1e13,log:1},chi:{n:'Suseptibilitas',u:'×10⁻³ SI',a:.001,b:1e5,log:1}};
/* Sumber: Reynolds (2011) Tabel 2.2 dan 2.6 (densitas), 4.2 (Vp), 7.1 (resistivitas), 13.4 (air laut), 3.2 (suseptibilitas, diubah dari ×10⁻⁶ ke ×10⁻³ SI); sebagian besar tabel itu berasal dari Telford dkk. (1990). */
const RK=[['Tanah',{rho:[1.2,2.4],vp:[.1,.5],res:[8,1700]}],['Aluvium dan pasir',{rho:[1.7,2.3],vp:[.2,2],res:[10,800]}],['Air tanah',{vp:[1.45,1.53],res:[.05,1000]}],['Air laut',{vp:[1.45,1.53],res:[.3,.34]}],['Lempung / serpih',{rho:[1.63,2.6],vp:[1,2.5],res:[1,100],chi:[.06,18.6]}],['Batupasir',{rho:[1.61,2.76],vp:[1.4,4.5],res:[1,7.4e8],chi:[.001,21]}],['Batugamping',{rho:[1.93,2.9],vp:[1.7,7],res:[50,1e7],chi:[.01,25]}],['Garam (halit)',{rho:[2.1,2.6],vp:[4,5.5],res:[30,1e13]}],['Batubara (lignit–antrasit)',{res:[.001,2e5]}],['Granit',{rho:[2.5,2.81],vp:[4.6,6.2],res:[300,1.3e6],chi:[.01,50]}],['Basal',{rho:[2.7,3.3],vp:[5.5,6.5],res:[10,1.3e7],chi:[.5,182]}],['Gabro',{rho:[2.7,3.5],vp:[6.4,7],res:[1000,1e6],chi:[.8,76]}],['Pirit / bijih sulfida',{rho:[4.9,5.2],vp:[3.95,6.7],res:[2.9e-5,1.5],chi:[.05,5]}],['Magnetit',{rho:[4.9,5.2],res:[5e-5,5700],chi:[70,2e4]}],['Uraninit',{rho:[8,9.97]}]];
const METH={rho:'Metode gravitasi memetakan kontras densitas: cekungan, intrusi, rongga, dan tubuh bijih.',vp:'Metode seismik mengandalkan kontras kecepatan dan impedansi akustik.',res:'Geolistrik, EM, dan MT memetakan resistivitas: air, lempung, dan mineral logam sangat konduktif.',chi:'Metode magnetik terutama melihat magnetit; batuan beku basa jauh lebih magnetik daripada sedimen.'};
M.push({id:'batuan',g:'geologi',c:'var(--s2)',t:'Sifat fisis batuan',s:'Kisaran densitas, kecepatan, resistivitas, suseptibilitas.',
h:'Sifat Fisis Batuan: Kisaran Nilai dan Kontras Target',d:'Metode geofisika hanya dapat membedakan batuan yang memiliki kontras sifat fisis terhadap batuan di sekitarnya. Pilih sifat fisis untuk membandingkan kisaran nilainya pada setiap jenis batuan.',
p:[{k:'pr',l:'Sifat fisis',opts:['Densitas','Kecepatan P','Resistivitas','Suseptibilitas'],v:0}],
custom(P,el){
 const key=['rho','vp','res','chi'][P.pr],o=PR[key],L=Math.log10,pos=v=>o.log?(L(v)-L(o.a))/(L(o.b)-L(o.a))*100:(v-o.a)/(o.b-o.a)*100;
 const tk=o.log?logT(o.a,o.b).t.filter((v,i)=>i%2===0):nice(o.a,o.b,5);
 el.innerHTML=scFig(this)+`<p style="margin:0 0 12px"><b>${o.n} (${o.u}).</b> ${METH[key]}</p><div class="rk ax"><span></span><div class="tr">${tk.map(v=>`<span style="left:${pos(v)}%">${o.log?pw10(Math.round(L(v))):f(v,v%1?1:0)}</span>`).join('')}</div><span></span></div>`+RK.filter(r=>r[1][key]).map(([n,d])=>{const [a,b]=d[key];return `<div class="rk"><span>${n}</span><div class="tr"><i class="br" style="left:${pos(a)}%;width:${Math.max(.8,pos(b)-pos(a))}%"></i></div><span class="v">${g3(a)}–${g3(b)}</span></div>`}).join('')+labPanel(P,key,o)+`<p style="font-size:14px;color:var(--mut);margin:12px 0 0">Sumber: Reynolds (2011) Tabel 2.2 dan 2.6 (densitas), Tabel 4.2 (Vp), Tabel 7.1 dan 13.4 (resistivitas), Tabel 3.2 (suseptibilitas); sebagian besar data berasal dari Telford dkk. (1990). Garam batu bersifat diamagnetik (suseptibilitas negatif, sekitar −0,01 ×10⁻³ SI) sehingga tidak tampil pada skala logaritmik. Nilai sebenarnya bergantung pada porositas, fluida, dan pelapukan.</p>`;bindLab(key,o);
}});

/* --- Geologi: jurus & kemiringan --- */
const quad=a=>{a=((a%360)+360)%360;return a<=90?`N${f(a)}°E`:a<180?`S${f(180-a)}°E`:a<=270?`S${f(a-180)}°W`:`N${f(360-a)}°W`};
M.push({id:'jurus',g:'geologi',c:'var(--s3)',t:'Jurus dan kemiringan',s:'Peta pola singkapan dan kemiringan semu pada penampang.',
h:'Jurus dan Kemiringan: Kemiringan Sebenarnya dan Kemiringan Semu',d:'Lapisan miring digambar pada peta (permukaan datar) dan pada penampang A–A′. Kemiringan yang terlihat di penampang (kemiringan semu) selalu ≤ kemiringan sebenarnya, kecuali penampang tegak lurus jurus.',
p:[{k:'st',l:'Jurus (azimut)',min:0,max:359,st:1,v:30,u:'°'},{k:'dp',l:'Kemiringan sebenarnya, δ',min:1,max:89,st:1,v:35,u:'°'},{k:'az',l:'Arah penampang A→A′',min:0,max:179,st:1,v:90,u:'°'},{k:'ck',l:'Arah kompas',min:0,max:359,st:1,v:0,u:'°'}],
pre:[{n:'Penampang tegak lurus jurus',st:30,az:120},{n:'Penampang sejajar jurus',st:30,az:30},{n:'Lapisan landai',dp:10}],
fc:'Peta: pita warna adalah singkapan lapisan pada permukaan datar. Simbol: garis jurus dengan tanda arah kemiringan.',mc:'Penampang sepanjang A–A′ dengan kemiringan semu α.',
eq:['tan α = tan δ · |sin(β)|','β = sudut antara arah penampang dan jurus','Aturan tangan kanan: arah kemiringan = jurus + 90°'],
note:'Pada permukaan datar, batas singkapan sejajar jurus dan makin rapat bila kemiringan makin curam. Pada topografi nyata berlaku aturan V (rule of V\'s).',
run(P,F,Mo){
 const s=sv(F),[W,H]=dims(s,300),cx=W/2,cy=H/2,R=Math.min(W,H)/2-24,sp=Math.max(10,Math.min(90,26/Math.tan(rad(P.dp)))),cols=['var(--s1)','var(--s2)','var(--s3)','var(--s0)'];
 let c=`<clipPath id="jc"><rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}"/></clipPath><g clip-path="url(#jc)"><g transform="rotate(${P.st} ${cx} ${cy})">`;
 for(let i=-30;i<30;i++)c+=`<rect x="${cx+i*sp}" y="${cy-2*R}" width="${sp+.5}" height="${4*R}" fill="${cols[((i%4)+4)%4]}"/>`;
 c+=`<line x1="${cx}" x2="${cx}" y1="${cy-36}" y2="${cy+36}" stroke="#1b1f22" stroke-width="4"/><line x1="${cx}" x2="${cx+16}" y1="${cy}" y2="${cy}" stroke="#1b1f22" stroke-width="4"/></g>`;
 const a=rad(P.az),ax=Math.sin(a)*R,ay=-Math.cos(a)*R;
 c+=`<line x1="${cx-ax}" y1="${cy-ay}" x2="${cx+ax}" y2="${cy+ay}" stroke="#fff" stroke-width="3" stroke-dasharray="8 5"/></g>`;
 c+=`<rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="none" class="ax"/>`+T(cx-ax*.9,cy-ay*.9+5,'A','middle')+T(cx+ax*.9,cy+ay*.9+5,'A′','middle');
 const dx=Math.sin(rad(P.st+90))*30,dy=-Math.cos(rad(P.st+90))*30;c+=T(cx+dx*1.4,cy+dy*1.4+5,f(P.dp)+'°','middle');
 c+=`<path d="M${cx+R-18} ${cy-R+36} l8 -22 l8 22 z" fill="var(--ink)"/><text x="${cx+R-10}" y="${cy-R+50}" text-anchor="middle" class="mk-t">U</text>`;
 fin(s,W,H,c);
 const be=rad(P.az-P.st),al=Math.atan(Math.tan(rad(P.dp))*Math.abs(Math.sin(be))),sg=Math.cos(rad(P.az-(P.st+90)))>=0?1:-1;
 const m=sv(Mo,'model'),[W2,H2]=dims(m,230),top=30,ta=Math.tan(al)*sg,x0=W2/2,gap=(H2-top)/3.2;
 let c2=sky(W2,top)+`<rect y="${top}" width="${W2}" height="${H2-top}" fill="var(--s0)"/>`;
 for(let i=-6;i<8;i++){const y=top+i*gap,yl=y+ta*(0-x0),yr=y+ta*(W2-x0),y2l=yl+gap,y2r=yr+gap;c2+=`<path d="M0 ${yl}L${W2} ${yr}L${W2} ${y2r}L0 ${y2l}Z" fill="${cols[((i%4)+4)%4]}" stroke="#1b1f22" stroke-width=".8"/>`}
 c2+=`<rect width="${W2}" height="${top}" fill="var(--sky2)"/><line x1="0" x2="${W2}" y1="${top}" y2="${top}" stroke="#1b1f22"/><text x="8" y="20" class="mk-t">A</text><text x="${W2-8}" y="20" text-anchor="end" class="mk-t">A′</text>`+T(x0,H2-12,`α = ${f(deg(al),1)}°`,'middle');
 fin(m,W2,H2,c2);
 return [{k:'Notasi kuadran',v:`${quad(P.st)}/${f(P.dp)}°`,c:'wide'},{k:'Arah kemiringan',v:f((P.st+90)%360)+'°'},{k:'Kemiringan semu, α',v:f(deg(al),1)+'°',c:'hot'},{k:'Sudut penampang–jurus, β',v:f(Math.abs(((P.az-P.st)%180+180)%180>90?180-((P.az-P.st)%180+180)%180:((P.az-P.st)%180+180)%180))+'°',c:'wide'}];
}});

/* --- Geologi: urutan peristiwa --- */
const EV=[['A','Pengendapan batugamping (lapisan A)'],['B','Pengendapan lempung (lapisan B)'],['C','Pengendapan batupasir (lapisan C)'],['D','Intrusi dike andesit (D)'],['F','Sesar normal (F)'],['E','Erosi: bidang ketidakselarasan (E)'],['G','Pengendapan konglomerat (G)']];
const SHUF=['D','G','A','F','C','E','B'];
M.push({id:'urutan',g:'geologi',c:'var(--s0)',t:'Urutan peristiwa geologi',s:'Teka-teki penampang: superposisi dan potong-memotong.',
h:'Urutan Peristiwa Geologi: Penentuan Umur Relatif',d:'Susunlah tujuh peristiwa geologi dari yang tertua berdasarkan hukum superposisi, hubungan potong-memotong, dan ketidakselarasan.',p:[],
custom(P,el,st){
 st.seq=st.seq||[];
 const sec=`<svg viewBox="0 0 600 300" style="display:block;width:100%;height:auto;border:1px solid var(--rule)" role="img" aria-label="Penampang geologi untuk teka-teki urutan">
 <rect width="600" height="300" fill="var(--sky2)"/>
 <clipPath id="lb"><path d="M0 0 L262 0 L330 300 L0 300Z"/></clipPath><clipPath id="rb"><path d="M262 0 L600 0 L600 300 L330 300Z"/></clipPath>
 <g clip-path="url(#lb)"><rect y="90" width="600" height="60" fill="var(--s1)"/><rect y="150" width="600" height="55" fill="var(--s2)"/><rect y="205" width="600" height="95" fill="var(--s4)"/><path d="M175 300 L203 300 L410 90 L382 90Z" fill="#6d3b54"/></g>
 <g clip-path="url(#rb)"><rect y="40" width="600" height="260" fill="var(--s4)"/><g transform="translate(0 34)"><rect y="40" width="600" height="110" fill="var(--s1)"/><rect y="150" width="600" height="55" fill="var(--s2)"/><rect y="205" width="600" height="95" fill="var(--s4)"/><path d="M175 300 L203 300 L410 90 L382 90Z" fill="#6d3b54"/></g></g>
 <path d="M0 40 H600 V112 C520 100 460 124 380 114 S240 100 160 116 S60 104 0 112Z" fill="var(--s3)"/>
 <path d="M0 112 C60 104 160 116 160 116 S240 100 380 114 S520 100 600 112" fill="none" stroke="#1b1f22" stroke-width="2.5" stroke-dasharray="10 4 2 4"/>
 <path d="M282 112 L330 300" stroke="#1b1f22" stroke-width="3"/>
 <g class="lab-t" style="font:600 16px 'Source Sans 3',sans-serif"><text x="40" y="132" class="lab-t" style="font-size:26px">C</text><text x="40" y="184" class="lab-t" style="font-size:26px">B</text><text x="40" y="258" class="lab-t" style="font-size:26px">A</text><text x="210" y="240" class="lab-t" style="font-size:26px">D</text><text x="318" y="230" class="lab-t" style="font-size:26px">F</text><text x="470" y="80" class="lab-t" style="font-size:26px">G</text><text x="520" y="98" class="lab-t" style="font-size:26px">E</text></g>
 </svg>`;
 const done=st.seq.length===EV.length,ok=done&&st.seq.join('')==='ABCDFEG';
 el.innerHTML=`<div class="g2"><div>${sec}<figcaption>Penampang skematik. Huruf menandai satuan batuan dan struktur.</figcaption></div><div><p style="margin:0 0 8px;font-weight:600">Klik peristiwa dari yang paling tua:</p><div class="tg" id="evb">${SHUF.map(k=>`<button data-k="${k}" ${st.seq.includes(k)?'disabled style="opacity:.35"':''}>${EV.find(e=>e[0]===k)[1]}</button>`).join('')}</div><div class="seq">${st.seq.length?st.seq.map(k=>`<b>${k}</b>`).join('→'):'<span style="color:var(--mut)">urutan Anda muncul di sini</span>'}</div>${done?`<div class="out"><div class="wide ${ok?'':'hot'}"><small>Hasil</small><b>${ok?'Benar: A → B → C → D → F → E → G':'Belum tepat. Jawaban: A → B → C → D → F → E → G'}</b></div></div><p style="font-size:16px;margin:12px 0 0">A, B, C diendapkan berurutan (superposisi). Dike D memotong ketiganya, jadi lebih muda. Sesar F menggeser lapisan dan dike, jadi lebih muda lagi. Bidang erosi E memotong puncak sesar, lalu G diendapkan di atasnya tanpa tersesarkan.</p>`:''}<div class="tg"><button id="evr">Ulangi</button></div></div></div>`;
 el.querySelector('#evb').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){st.seq.push(b.dataset.k);this.custom(P,el,st)}};
 el.querySelector('#evr').onclick=()=>{st.seq=[];this.custom(P,el,st)};
}});

