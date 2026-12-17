/* Studi Geofisika · app.js
   Katalog, halaman metode, kuis, dan navigasi */
/* ================= CATALOG ================= */
['aktif','pasif','lanjut','geologi'].forEach(g=>{$('l-'+g).innerHTML=M.filter(m=>m.g===g).map(m=>`<a href="#${m.id}"><i style="background:${m.c}"></i><div><b>${m.t}</b><span>${m.s}</span></div><em>Buka →</em></a>`).join('')});
const GN={aktif:'Metode aktif',pasif:'Metode pasif',lanjut:'Sumur dan pengolahan data',geologi:'Geologi'};

/* ================= MODULE VIEW ================= */
let cur=null,cst={};
function fmtP(p,v){return (p.log?g3(v):f(v,p.d||0))+(p.u?' '+p.u:'')}
function show(m){
 cur=m;cst={log:store.get('log-'+m.id,[])};const P=Object.assign({},Object.fromEntries(m.p.map(p=>[p.k,p.v])),store.get('m-'+m.id,{}));m.P=P;
 const i=M.indexOf(m),pv=M[i-1],nx=M[i+1];
 const chips=['aktif','pasif','lanjut','geologi'].map(g=>`<span>${GN[g]}</span>`+M.filter(x=>x.g===g).map(x=>`<a href="#${x.id}" class="${x===m?'on':''}">${x.t.split(' (')[0].split(':')[0]}</a>`).join('')).join('');
 const ms0=MS[m.id],bench=!m.custom&&ms0&&!ms0.lab&&SCN[m.id],pk=bench?(ms0.k==='sx'?['sx','sy']:[ms0.k]):[];
 const ctlOf=L=>L.map(p=>p.opts?`<p style="margin:0;font-weight:600">${p.l}</p><div class="tg" data-k="${p.k}">${p.opts.map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}</div>`:`<label for="p-${p.k}">${p.l} <span id="o-${p.k}"></span></label><input type="range" id="p-${p.k}" min="${p.log?Math.log10(p.min):p.min}" max="${p.log?Math.log10(p.max):p.max}" step="${p.log?.01:p.st}">`).join('');
 const ctl=ctlOf(m.p.filter(p=>!p.hide&&!pk.includes(p.k))),pctl=ctlOf(m.p.filter(p=>pk.includes(p.k)));
 $('vw').innerHTML=`<div class="chips scroll">${chips}</div><div class="head"><div><span class="grp">${GN[m.g]}</span><h2>${m.h}</h2></div><p>${m.d}</p></div><div class="jump"><button data-to="sim">Simulasi</button><button data-to="teori">Teori dan ilustrasi</button><button data-to="alat">Alat dan bahan</button><button data-to="prosedur">Prosedur dan data</button><button data-to="prak">Lembar percobaan</button></div><div id="sim">`+(bench?`<div class="bench"><figure class="bl"><div id="Sc"></div><figcaption>${SCAP[m.id]}${DRAG[m.id]?`<span class="dh">${DRAG[m.id].h}</span>`:''}</figcaption></figure><div class="br"><div class="bh"><b>${ms0.n}</b><span id="mn"></span></div>${pctl}<div class="lcd" id="lcd"></div><div class="tg"><button id="m-1" class="pri">Ukur di sini</button><button id="m-a">Ukur seluruh lintasan</button><button id="m-x">Hapus data</button></div><div id="F"></div><p class="fc">${m.fc}</p><div class="tbw tm"><table id="tm"></table></div></div></div><h3 class="sech">Parameter model dan hasil perhitungan</h3>`:'')+
 (m.custom?`<div class="ctl">${ctl}</div><div id="cu"></div>`:`<div class="grid${bench?' gb':''}">${bench?'':`<figure class="fig"><div id="F"></div><figcaption>${m.fc}</figcaption></figure>`}<figure class="mod"><div id="Mo"></div><figcaption>${m.mc}</figcaption></figure><div class="ctl">${m.pre?`<div class="pre" id="pre">${m.pre.map((p,j)=>`<button data-j="${j}">${p.n}</button>`).join('')}</div>`:''}${ctl}${m.act?`<div class="tg" id="act">${m.act.map((a,j)=>`<button data-j="${j}">${a.n}</button>`).join('')}</div>`:''}${bench?'':msPanel(m)}<div class="out" id="out"></div></div><div class="thy"><h3>Persamaan yang dipakai</h3>${m.eq.map(e=>`<div class="eq">${e}</div>`).join('')}<p>${m.note}</p></div></div>`)+'</div>'+extra(m)+
 `<div class="pn">${pv?`<a href="#${pv.id}">← ${pv.t}</a>`:'<a href="#katalog">← Katalog</a>'}${nx?`<a href="#${nx.id}">${nx.t} →</a>`:'<a href="#kuis">Kuis →</a>'}</div>`;
 m.p.forEach(p=>{if(p.hide)return;if(p.opts){$('vw').querySelector(`.tg[data-k="${p.k}"]`).addEventListener('click',e=>{const b=e.target.closest('button');if(b){P[p.k]=+b.dataset.j;upd()}})}else $('p-'+p.k).addEventListener('input',e=>{const v=+e.target.value;P[p.k]=p.log?+(10**v).toPrecision(3):v;upd(p.k)})});
 const pre=$('pre');if(pre)pre.addEventListener('click',e=>{const b=e.target.closest('button');if(b){const{n,...v}=m.pre[+b.dataset.j];Object.assign(P,v);sync();upd()}});
 const act=$('act');if(act)act.addEventListener('click',e=>{const b=e.target.closest('button');if(b){m.act[+b.dataset.j].fn(P);upd()}});
 bindX();bindMs();sync();upd();
}
function sync(){const m=cur,P=m.P;m.lim&&m.lim(P);m.p.forEach(p=>{if(p.hide||p.opts)return;$('p-'+p.k).value=p.log?Math.log10(P[p.k]):P[p.k]})}
function upd(k){
 const m=cur,P=m.P;if(m.lim){const b=JSON.stringify(P);m.lim(P);if(JSON.stringify(P)!==b)sync()}
 m.p.forEach(p=>{if(p.hide)return;if(p.opts)$('vw').querySelectorAll(`.tg[data-k="${p.k}"] button`).forEach((b,j)=>b.classList.toggle('on',j===P[p.k]));else $('o-'+p.k).textContent=fmtP(p,P[p.k])});
 const ms=MS[m.id];LOGP=logPts();XMK=ms&&ms.mk?ms.mk(P):{};
 if(m.custom)m.custom(P,$('cu'),cst);else{const o=m.run(P,$('F'),$('Mo'));if(ms&&ms.draw){const a=sv($('F')),b=$('Mo').querySelector('svg'),h=ms.draw(P,a,b);if(h)(ms.k==='sx'||ms.k==='ck'?a:b).insertAdjacentHTML('beforeend',h)}if(DRAG[m.id]&&DRAG[m.id].on==='F'){const fs=sv($('F'));dragAttach(fs,'F');dragTip(fs)}lcd();$('out').innerHTML=o.map(i=>`<div class="${i.c||''}"><small>${i.k}</small><b>${i.v}</b></div>`).join('')}
 tbl();
 scene();store.set('m-'+m.id,P);
}

/* ================= QUIZ ================= */
const Q=[
 {q:'Pada spektrometri gamma, bila waktu cacah dinaikkan empat kali, galat relatif statistik cacah menjadi…',o:['empat kali lebih kecil','dua kali lebih kecil','tetap','dua kali lebih besar'],a:1,e:'Galat relatif = 1/√N; N naik empat kali sehingga galat turun menjadi setengahnya (IAEA 2013, pers. 6.4).'},
 {q:'Pada log sumur, nilai sinar gamma (GR) yang tinggi umumnya menandakan…',o:['batupasir bersih','serpih atau lempung','batugamping murni','zona gas'],a:1,e:'Serpih dan lempung kaya K, Th, dan U, sehingga GR tinggi (Rider 2002, Bab 7).'},
 {q:'Dalam inversi, RMS misfit yang jauh lebih kecil daripada galat data menandakan…',o:['model sempurna','model mencocokkan derau (overfitting)','data tidak berderau','redaman terlalu besar'],a:1,e:'Misfit yang wajar sebanding dengan galat data; lebih kecil dari itu berarti derau ikut dimodelkan (Parker 1994, §3.01).'},
 {q:'Pada kurva waktu tempuh refraksi, kemiringan segmen gelombang refraksi sama dengan…',o:['1/v₁','1/v₂','v₂/v₁','2h/v₁'],a:1,e:'Setelah jarak kritis, t = x/v₂ + tᵢ, jadi kemiringannya 1/v₂.'},
 {q:'Tujuan koreksi NMO pada data seismik refleksi adalah…',o:['menghilangkan gelombang langsung','meratakan hiperbola agar trace bisa di-stack','menambah frekuensi','menghitung densitas'],a:1,e:'NMO memindahkan setiap sampel ke waktu offset-nol t₀ sehingga pantulan sejajar dan dapat dijumlahkan.'},
 {q:'Dalam metode Wenner, memperbesar spasi elektroda a membuat…',o:['arus hanya mengalir di permukaan','arus menembus lebih dalam','ρₐ selalu turun','ρ₁ berubah'],a:1,e:'Kedalaman investigasi efektif sekitar 0,52a.'},
 {q:'Chargeability IP yang tinggi paling sering berkaitan dengan…',o:['batupasir kuarsa bersih','sulfida tersebar','air tawar','granit segar'],a:1,e:'Butiran logam (sulfida) terpolarisasi kuat di batas butir–elektrolit.'},
 {q:'Bila permitivitas relatif εᵣ tanah naik, kecepatan gelombang GPR…',o:['naik','tetap','turun','menjadi nol'],a:2,e:'v = c/√εᵣ, sehingga tanah basah (εᵣ besar) memperlambat gelombang radar.'},
 {q:'Untuk menyelidiki lebih dalam dengan metode EM pada bumi yang sama, frekuensi harus…',o:['dinaikkan','diturunkan','dibuat nol','tidak berpengaruh'],a:1,e:'δ ≈ 503√(ρ/f): frekuensi lebih rendah memberi kedalaman kulit lebih besar.'},
 {q:'Anomali gravitasi negatif di atas sebuah bola terkubur berarti…',o:['bola lebih dalam','densitas bola lebih kecil dari sekitarnya','bola lebih besar','alat rusak'],a:1,e:'gz sebanding dengan Δρ; rongga atau garam memberi Δρ < 0.'},
 {q:'Di ekuator magnetik (I = 0°), bola bersuseptibilitas positif memberi anomali tepat di atasnya berupa…',o:['tinggi','rendah','nol sepanjang lintasan','hanya positif di utara'],a:1,e:'Pada I = 0°, f̂·r̂ = 0 di atas benda sehingga ΔT ∝ −1: anomali rendah dengan sayap positif di utara dan selatan.'},
 {q:'Pada kurva MT, fase lebih besar dari 45° menunjukkan…',o:['bumi makin konduktif ke bawah','bumi makin resistif ke bawah','bumi homogen','tidak ada sinyal'],a:0,e:'Fase > 45° berkaitan dengan ρₐ yang turun terhadap periode, artinya lapisan lebih dalam lebih konduktif.'},
 {q:'Anomali SP di atas tubuh sulfida umumnya…',o:['positif','negatif','nol','hanya muncul malam hari'],a:1,e:'Bagian atas yang teroksidasi menjadi kutub negatif, sehingga anomali permukaan negatif.'},
 {q:'Sedimen dengan Vs = 200 m/s dan tebal 50 m memiliki frekuensi dominan…',o:['0,25 Hz','1 Hz','4 Hz','10 Hz'],a:1,e:'f₀ = Vs/4H = 200/200 = 1 Hz; gedung sekitar 10 lantai rawan beresonansi.'},
 {q:'Selisih S–P 10 s di kerak (Vp ≈ 6, Vs ≈ 3,46 km/s) berarti jarak sekitar…',o:['35 km','60 km','82 km','150 km'],a:2,e:'d = Δt·Vp·Vs/(Vp−Vs) ≈ 10 × 8,2 ≈ 82 km.'},
 {q:'Sebuah dike memotong lapisan A, B, dan C. Maka dike tersebut…',o:['lebih tua dari A','seumur dengan B','lebih muda dari C','tidak dapat ditentukan'],a:2,e:'Hukum hubungan potong-memotong: yang memotong lebih muda dari yang dipotong.'},
 {q:'Penampang yang dibuat sejajar jurus akan menunjukkan kemiringan semu…',o:['sama dengan kemiringan sebenarnya','0°','90°','dua kali kemiringan'],a:1,e:'tan α = tan δ·sin β dengan β = 0 memberi α = 0: lapisan tampak datar.'}
];
let ans=store.get('q2',{});
function quiz(){
 $('qBox').innerHTML=Q.map((x,i)=>{const s=ans[i];return `<div class="q"><p>${i+1}. ${x.q}</p><div class="ops">${x.o.map((o,j)=>`<button data-q="${i}" data-j="${j}" ${s!=null?'disabled':''} class="${s!=null&&j===x.a?'ok':s===j?'no':''}">${o}</button>`).join('')}</div>${s!=null?`<p class="ex">${s===x.a?'Benar. ':'Belum tepat. '}${x.e}</p>`:''}</div>`}).join('');
 $('qS').textContent=Object.entries(ans).filter(([i,v])=>Q[i]&&Q[i].a===v).length+' / '+Q.length;store.set('q2',ans);
}
$('qBox').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;ans[b.dataset.q]=+b.dataset.j;quiz()});
$('qR').addEventListener('click',()=>{ans={};quiz()});

/* ================= ROUTER ================= */
function route(){
 const h=location.hash.slice(1),m=M.find(x=>x.id===h);
 $('home').hidden=!!(m||h==='kuis'||h==='pustaka');$('view').hidden=!m;$('kuisv').hidden=h!=='kuis';$('pustakav').hidden=h!=='pustaka';
 if(m){show(m);window.scrollTo(0,0)}
 else if(h==='kuis'){quiz();window.scrollTo(0,0)}
 else if(h==='pustaka'){cur=null;$('pus').innerHTML=pustakaHTML();window.scrollTo(0,0)}
 else{cur=null;const g=$('g-'+h);if(g)g.scrollIntoView();else window.scrollTo(0,0)}
}
window.addEventListener('hashchange',route);route();
let rt,lw=0;const ro=new ResizeObserver(()=>{const w=$('vw').clientWidth;if(w===lw)return;lw=w;clearTimeout(rt);rt=setTimeout(()=>{if(cur&&!cur.custom)upd()},60)});ro.observe($('vw'));

/* Tema tampilan: otomatis (mengikuti perangkat), terang, gelap */
let tema=store.get('tema',null);
if(tema!=='light'&&tema!=='dark')tema=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
function setTema(t){tema=t==='dark'?'dark':'light';document.documentElement.dataset.theme=tema;
 document.querySelectorAll('#tema button').forEach(b=>{const on=b.dataset.t===tema;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 store.set('tema',tema);if(cur&&!cur.custom)upd()}
document.querySelectorAll('#tema button').forEach(b=>b.addEventListener('click',()=>setTema(b.dataset.t)));setTema(tema);
