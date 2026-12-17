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
 $('vw').innerHTML=`<div class="chips scroll">${chips}</div><div class="head"><div><span class="grp">${GN[m.g]}</span><h2>${m.h}</h2></div><p>${m.d}</p></div><div class="jump"><button data-to="sim">Simulasi</button><button data-to="teori">Teori dan ilustrasi</button><button data-to="alat">Alat dan bahan</button><button data-to="prosedur">Prosedur dan data</button><button data-to="prak">Lembar percobaan</button><button data-to="kuis">Kuis</button></div><div id="sim">`+(bench?`<div class="bench"><figure class="bl"><div id="Sc"></div><figcaption>${SCAP[m.id]}${DRAG[m.id]?`<span class="dh">${DRAG[m.id].h}</span>`:''}</figcaption></figure><div class="br"><div class="bh"><b>${ms0.n}</b><span id="mn"></span></div>${pctl}<div class="lcd" id="lcd"></div><div class="tg"><button id="m-1" class="pri">Ukur di sini</button><button id="m-a">Ukur seluruh lintasan</button><button id="m-x">Hapus data</button></div><div id="F"></div><p class="fc">${m.fc}</p><div class="tbw tm"><table id="tm"></table></div></div></div><h3 class="sech">Parameter model dan hasil perhitungan</h3>`:'')+
 (m.custom?`<div class="ctl">${ctl}</div><div id="cu"></div>`:`<div class="grid${bench?' gb':''}">${bench?'':`<figure class="fig"><div id="F"></div><figcaption>${m.fc}</figcaption></figure>`}<figure class="mod"><div id="Mo"></div><figcaption>${m.mc}</figcaption></figure><div class="ctl">${m.pre?`<div class="pre" id="pre">${m.pre.map((p,j)=>`<button data-j="${j}">${p.n}</button>`).join('')}</div>`:''}${ctl}${m.act?`<div class="tg" id="act">${m.act.map((a,j)=>`<button data-j="${j}">${a.n}</button>`).join('')}</div>`:''}${bench?'':msPanel(m)}<div class="out" id="out"></div></div><div class="thy"><h3>Persamaan yang dipakai</h3>${m.eq.map(e=>`<div class="eq">${e}</div>`).join('')}<p>${m.note}</p></div></div>`)+'</div>'+extra(m)+
 `<div class="pn">${pv?`<a href="#${pv.id}">← ${pv.t}</a>`:'<a href="#katalog">← Katalog</a>'}${nx?`<a href="#${nx.id}">${nx.t} →</a>`:'<a href="#pustaka">Pustaka →</a>'}</div>`;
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

/* ================= ROUTER ================= */
function route(){
 const h=location.hash.slice(1),m=M.find(x=>x.id===h);
 $('home').hidden=!!(m||h==='pustaka');$('view').hidden=!m;$('pustakav').hidden=h!=='pustaka';
 if(m){show(m);window.scrollTo(0,0)}
 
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
