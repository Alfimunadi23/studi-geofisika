/* Studi Geofisika — lembar kuis per metode (tampilan lembar + unduhan PDF).
   Format soal: [pertanyaan, [jawaban benar, pengecoh, pengecoh, pengecoh], pembahasan].
   Jawaban benar selalu ditulis pertama; urutan pilihan diacak tetap (deterministik) saat dimuat. */
const KZ={
refraksi:[
 ['Pada kurva waktu tempuh refraksi, kemiringan segmen gelombang refraksi sama dengan…',['1/v₂','1/v₁','v₂/v₁','2h/v₁'],'Setelah jarak kritis, t = x/v₂ + tᵢ, sehingga kemiringannya 1/v₂.'],
 ['Gelombang refraksi kritis hanya terbentuk bila…',['kecepatan lapisan bawah lebih besar daripada lapisan atas','kecepatan lapisan bawah lebih kecil daripada lapisan atas','densitas kedua lapisan sama','bidang batas miring'],'Menurut hukum Snellius, sudut kritis ada hanya bila v₂ > v₁. Lapisan berkecepatan rendah di bawah lapisan cepat tidak terdeteksi (lapisan tersembunyi).'],
 ['Sudut kritis iₖ memenuhi hubungan…',['sin iₖ = v₁/v₂','sin iₖ = v₂/v₁','tan iₖ = v₁/v₂','cos iₖ = v₂/v₁'],'Pada sudut kritis, sudut bias 90°, sehingga sin iₖ = v₁/v₂.'],
 ['Jarak silang (crossover distance) bertambah bila…',['lapisan atas makin tebal','lapisan atas makin tipis','jumlah geofon ditambah','energi sumber diperbesar'],'x꜀ = 2h√[(v₂+v₁)/(v₂−v₁)], sehingga sebanding dengan ketebalan h.'],
 ['Ketebalan lapisan atas dari waktu intersep tᵢ dihitung dengan…',['h = tᵢ·v₁v₂ / (2√(v₂² − v₁²))','h = tᵢ·v₁/2','h = tᵢ·v₂','h = 2tᵢ/v₁'],'Turunan dari t = x/v₂ + 2h·cos iₖ/v₁ (Reynolds 2011, Box 5.2).']],
refleksi:[
 ['Tujuan koreksi NMO pada data seismik refleksi adalah…',['meratakan hiperbola agar trace dapat di-stack','menghilangkan gelombang langsung','menambah frekuensi','menghitung densitas'],'NMO memindahkan setiap sampel ke waktu offset-nol t₀ sehingga pantulan sejajar dan dapat dijumlahkan.'],
 ['Waktu tempuh pantulan dari reflektor datar terhadap offset berbentuk…',['hiperbola','garis lurus','parabola terbuka ke bawah','lingkaran'],'t² = t₀² + x²/v² merupakan persamaan hiperbola.'],
 ['Persamaan Dix digunakan untuk…',['menghitung kecepatan interval dari kecepatan RMS','menghitung densitas lapisan','koreksi statik','mengukur amplitudo'],'Dix: vᵢₙₜ² = (V₂²t₂ − V₁²t₁)/(t₂ − t₁).'],
 ['Koefisien refleksi pada batas lapisan bergantung pada…',['kontras impedansi akustik ρv','kontras resistivitas','suseptibilitas magnetik','frekuensi sumber saja'],'R = (Z₂ − Z₁)/(Z₂ + Z₁) dengan Z = ρv.'],
 ['Stacking N trace CMP meningkatkan rasio sinyal terhadap derau acak sekitar…',['√N kali','N² kali','tidak berubah','1/N kali'],'Sinyal bertambah N kali, derau acak bertambah √N kali, sehingga S/N naik √N kali.']],
resistivitas:[
 ['Dalam konfigurasi Wenner, memperbesar spasi elektroda a membuat…',['arus menembus lebih dalam','arus hanya mengalir di permukaan','ρₐ selalu turun','ρ₁ berubah'],'Kedalaman investigasi efektif sekitar 0,52a (Reynolds 2011, Tabel 7.1).'],
 ['Faktor geometri konfigurasi Wenner adalah…',['K = 2πa','K = πa','K = a/2π','K = 4πa'],'Untuk Wenner, K = 2πa.'],
 ['Resistivitas semu dihitung dari…',['ρₐ = K·ΔV/I','ρₐ = K·I/ΔV','ρₐ = ΔV·I/K','ρₐ = I/(K·ΔV)'],'Hukum Ohm untuk setengah ruang dikalikan faktor geometri.'],
 ['Batuan berpori yang jenuh air asin cenderung memiliki resistivitas…',['rendah','sangat tinggi','sama dengan batuan kering','tak terhingga'],'Arus mengalir secara elektrolitik melalui fluida pori yang konduktif (hukum Archie).'],
 ['Pada bumi homogen, ρₐ yang terukur…',['sama dengan resistivitas sebenarnya pada semua spasi','naik terhadap spasi','turun terhadap spasi','bernilai nol'],'Variasi ρₐ terhadap spasi hanya muncul bila bumi berlapis atau tidak homogen.']],
ip:[
 ['Chargeability IP yang tinggi paling sering berkaitan dengan…',['sulfida tersebar','batupasir kuarsa bersih','air tawar','granit segar'],'Butiran logam terpolarisasi kuat di batas butir–elektrolit (polarisasi elektroda).'],
 ['Chargeability domain waktu didefinisikan sebagai…',['luas kurva peluruhan dibagi tegangan primer','tegangan primer dibagi arus','resistivitas dikali arus','frekuensi dibagi fase'],'M = (1/V₀)∫V(t)dt, umumnya dinyatakan dalam ms atau mV/V.'],
 ['Satuan chargeability yang umum digunakan adalah…',['milidetik (ms) atau mV/V','ohm·meter','mGal','nanotesla'],'Integral tegangan terhadap waktu dibagi tegangan memberi satuan waktu.'],
 ['Polarisasi membran terutama berkaitan dengan…',['mineral lempung pada leher pori','air tawar murni','kuarsa bersih','udara pori'],'Lempung menghambat ion secara selektif sehingga terbentuk zona konsentrasi ion.'],
 ['Setelah arus injeksi dimatikan, tegangan sekunder…',['meluruh bertahap terhadap waktu','langsung menjadi nol','naik terus-menerus','berosilasi dengan amplitudo tetap'],'Peluruhan bertahap ini merupakan respons IP yang diukur.']],
gpr:[
 ['Bila permitivitas relatif εᵣ tanah naik, kecepatan gelombang GPR…',['turun','naik','tetap','menjadi nol'],'v = c/√εᵣ, sehingga tanah basah (εᵣ besar) memperlambat gelombang radar.'],
 ['Pipa yang melintang tegak lurus lintasan tampak di radargram sebagai…',['hiperbola','garis datar','garis vertikal','lingkaran'],'Waktu tempuh terpendek tercapai tepat di atas pipa dan bertambah ke kedua sisi.'],
 ['Kedalaman pemantul dari waktu tempuh dua arah t adalah…',['d = v·t/2','d = v·t','d = 2v·t','d = t/v'],'Gelombang menempuh jalur turun dan naik.'],
 ['Antena berfrekuensi lebih tinggi memberikan…',['resolusi lebih baik, penetrasi lebih dangkal','penetrasi lebih dalam','resolusi lebih buruk dan penetrasi lebih dalam','tidak ada perubahan'],'Panjang gelombang lebih pendek meningkatkan resolusi tetapi atenuasi lebih besar.'],
 ['Penetrasi GPR paling buruk terjadi pada…',['lempung basah yang konduktif','pasir kering','es','granit kering'],'Konduktivitas tinggi menyebabkan atenuasi gelombang elektromagnetik yang kuat.']],
em:[
 ['Untuk menyelidiki lebih dalam pada bumi yang sama, frekuensi EM harus…',['diturunkan','dinaikkan','dibuat nol','tidak berpengaruh'],'δ ≈ 503√(ρ/f): frekuensi lebih rendah memberi kedalaman kulit lebih besar.'],
 ['Untuk ρ = 100 Ω·m dan f = 100 Hz, kedalaman kulit sekitar…',['503 m','50 m','5030 m','5 m'],'δ ≈ 503√(100/100) = 503 m.'],
 ['Dasar fisis metode EM induksi adalah…',['hukum Faraday tentang induksi elektromagnetik','hukum gravitasi Newton','hukum Snellius','hukum Archie'],'Medan magnet yang berubah terhadap waktu menginduksi arus pada konduktor.'],
 ['Benda konduktif di bawah permukaan terdeteksi karena…',['arus eddy di dalamnya menghasilkan medan sekunder','densitasnya tinggi','memancarkan sinar gamma','memantulkan gelombang seismik'],'Penerima mengukur medan sekunder relatif terhadap medan primer.'],
 ['Kedalaman kulit bertambah bila…',['resistivitas bumi bertambah','resistivitas bumi berkurang','frekuensi bertambah','konduktivitas bertambah'],'δ sebanding dengan √ρ.']],
gravitasi:[
 ['Anomali gravitasi negatif di atas bola terkubur berarti…',['densitas bola lebih kecil daripada sekitarnya','bola lebih dalam','bola lebih besar','alat rusak'],'gz sebanding dengan Δρ; rongga atau kubah garam memberi Δρ < 0.'],
 ['Jika lebar setengah-maksimum x½ = 46 m, kedalaman pusat bola sekitar…',['60 m','35 m','92 m','46 m'],'z ≈ 1,305·x½ = 1,305 × 46 ≈ 60 m (Reynolds 2011, Box 2.20).'],
 ['Gradien koreksi udara bebas sekitar…',['0,3086 mGal per meter','0,04193 mGal per meter','9,8 mGal per meter','1 mGal per kilometer'],'Koreksi udara bebas memperhitungkan perubahan jarak dari pusat Bumi.'],
 ['Koreksi Bouguer memperhitungkan…',['massa batuan antara stasiun dan bidang datum','pasang surut bumi','apungan alat','medan magnet bumi'],'Koreksi Bouguer lempeng: 0,04193·ρ·h mGal (ρ dalam g/cm³, h dalam m).'],
 ['Satu mGal setara dengan…',['10⁻⁵ m/s²','10⁻³ m/s²','1 m/s²','10⁻⁸ m/s²'],'1 Gal = 1 cm/s² = 10⁻² m/s², sehingga 1 mGal = 10⁻⁵ m/s².']],
magnetik:[
 ['Di ekuator magnetik (I = 0°), bola bersuseptibilitas positif memberi anomali tepat di atasnya berupa…',['rendah','tinggi','nol sepanjang lintasan','tinggi hanya di utara'],'Pada I = 0°, anomali tepat di atas benda bernilai rendah dengan sayap positif di utara dan selatan.'],
 ['Satuan intensitas medan magnet dalam survei magnetik adalah…',['nanotesla (nT)','mGal','ohm·meter','milidetik'],'Medan magnet bumi berkisar 25 000–65 000 nT.'],
 ['Koreksi variasi harian dilakukan dengan…',['magnetometer base station yang merekam selama survei','pengukuran gravitasi','pengukuran hanya pada malam hari','penambahan elektroda'],'Selisih bacaan base station terhadap nilai acuan dikurangkan dari data lintasan.'],
 ['Magnetisasi induksi sebanding dengan…',['suseptibilitas dikali kuat medan bumi','densitas dikali gravitasi','resistivitas dikali arus','kecepatan dikali waktu'],'M = k·F (dalam satuan SI).'],
 ['Di kutub magnetik (I = 90°), anomali bola bersuseptibilitas positif berupa…',['tinggi simetris tepat di atas benda','tinggi bergeser jauh ke utara','nol','rendah murni'],'Medan dan magnetisasi vertikal menghasilkan anomali simetris seperti anomali gravitasi.']],
mt:[
 ['Pada kurva MT, fase lebih besar dari 45° menunjukkan…',['bumi makin konduktif ke bawah','bumi makin resistif ke bawah','bumi homogen','tidak ada sinyal'],'Fase > 45° berkaitan dengan ρₐ yang turun terhadap periode.'],
 ['Sumber medan pada metode MT adalah…',['variasi medan elektromagnetik alami (ionosfer dan petir)','pemancar buatan berfrekuensi tetap','palu seismik','peluruhan radioaktif'],'MT tergolong metode pasif.'],
 ['Resistivitas semu MT dihitung dengan…',['ρₐ = |Z|²/(ωμ₀)','ρₐ = K·ΔV/I','ρₐ = Z·ω','ρₐ = 2πa'],'Z = E/H adalah impedansi permukaan.'],
 ['Periode yang lebih panjang pada MT menyelidiki bagian bumi yang…',['lebih dalam','lebih dangkal','sama kedalamannya','hanya udara'],'Kedalaman penetrasi sebanding dengan √(ρT).'],
 ['Untuk bumi homogen, fase impedansi bernilai…',['45°','0°','90°','180°'],'Pada setengah ruang homogen E dan H berbeda fase π/4.']],
sp:[
 ['Anomali SP di atas tubuh sulfida umumnya…',['negatif','positif','nol','hanya muncul pada malam hari'],'Bagian atas yang teroksidasi menjadi kutub negatif.'],
 ['Pengukuran SP menggunakan…',['dua elektroda non-polarisasi dan voltmeter berimpedansi tinggi','geofon','gravimeter','antena radar'],'Tidak ada arus yang diinjeksikan; potensial alami diukur langsung.'],
 ['Sumber potensial diri meliputi…',['elektrokinetik, difusi, dan mineralisasi','induksi dari pemancar','gelombang seismik','peluruhan radioaktif'],'Aliran fluida, perbedaan konsentrasi ion, dan reaksi redoks menghasilkan beda potensial.'],
 ['Elektroda non-polarisasi (misalnya Cu/CuSO₄) dipakai untuk…',['mencegah potensial polarisasi elektroda yang mengganggu','memperbesar arus','mengurangi biaya','membuat elektroda tahan air'],'Elektroda logam biasa menimbulkan potensial kontak yang tidak stabil.'],
 ['Satuan pengukuran SP adalah…',['milivolt (mV)','nanotesla','mGal','hertz'],'Anomali SP umumnya puluhan hingga ratusan mV.']],
hvsr:[
 ['Sedimen dengan Vs = 200 m/s dan tebal 50 m memiliki frekuensi dominan…',['1 Hz','0,25 Hz','4 Hz','10 Hz'],'f₀ = Vs/4H = 200/200 = 1 Hz.'],
 ['HVSR adalah rasio…',['spektrum horizontal terhadap vertikal dari mikrotremor','spektrum vertikal terhadap horizontal','amplitudo P terhadap S','resistivitas terhadap kedalaman'],'Rasio H/V menonjolkan resonansi lapisan sedimen.'],
 ['Frekuensi dominan f₀ makin rendah bila…',['endapan lunak makin tebal','endapan makin tipis','Vs makin besar','batuan dasar tersingkap'],'f₀ berbanding terbalik dengan ketebalan H.'],
 ['Puncak HVSR yang jelas muncul bila…',['kontras impedansi antara sedimen dan batuan dasar kuat','tidak ada lapisan sedimen','tanah homogen','sumber aktif digunakan'],'Resonansi terjadi karena gelombang terperangkap pada lapisan lunak.'],
 ['Alat yang digunakan dalam pengukuran HVSR adalah…',['seismometer tiga komponen','gravimeter','magnetometer proton','GPR'],'Diperlukan dua komponen horizontal dan satu komponen vertikal.']],
seismologi:[
 ['Selisih S−P 10 s di kerak (Vp ≈ 6 km/s, Vs ≈ 3,46 km/s) berarti jarak sekitar…',['82 km','35 km','60 km','150 km'],'d = Δt·Vp·Vs/(Vp − Vs) ≈ 10 × 8,2 ≈ 82 km.'],
 ['Jumlah stasiun minimum untuk menentukan episenter dengan metode lingkaran adalah…',['tiga','satu','dua','sepuluh'],'Perpotongan tiga lingkaran jarak memberi satu titik episenter.'],
 ['Gelombang yang tiba paling awal di seismometer adalah gelombang…',['P','S','Love','Rayleigh'],'Gelombang P (primer) memiliki kecepatan terbesar.'],
 ['Gelombang S tidak merambat melalui…',['zat cair, misalnya inti luar Bumi','batuan padat','kerak','mantel'],'Zat cair tidak memiliki modulus geser.'],
 ['Magnitudo lokal (Richter) dihitung dari…',['amplitudo maksimum terekam dan jarak episenter','durasi saja tanpa jarak','densitas batuan','waktu tiba P saja'],'ML = log A − log A₀(δ).']],
batuan:[
 ['Rentang densitas granit kira-kira…',['2,5–2,8 g/cm³','1,0–1,2 g/cm³','4,5–5,0 g/cm³','0,5–1,0 g/cm³'],'Reynolds (2011), Tabel 2.2.'],
 ['Mineral dengan suseptibilitas magnetik sangat tinggi adalah…',['magnetit','kuarsa','kalsit','halit'],'Kuarsa, kalsit, dan halit bersifat diamagnetik dengan suseptibilitas sangat kecil.'],
 ['Resistivitas batuan sedimen terutama dikendalikan oleh…',['porositas dan salinitas fluida pori','warna batuan','umur geologi','suseptibilitas'],'Konduksi elektrolitik melalui pori yang saling terhubung.'],
 ['Hukum Archie menghubungkan…',['resistivitas batuan dengan porositas dan saturasi air','densitas dengan kecepatan','suseptibilitas dengan suhu','gravitasi dengan ketinggian'],'Rt = a·Rw/(φᵐ·Swⁿ).'],
 ['Kecepatan Vp umumnya paling tinggi pada…',['batuan beku masif yang segar','tanah lapuk','pasir kering lepas','gambut'],'Batuan kompak berporositas rendah memiliki modulus elastik besar.']],
jurus:[
 ['Penampang yang dibuat sejajar jurus akan menunjukkan kemiringan semu…',['0°','sama dengan kemiringan sebenarnya','90°','dua kali kemiringan sebenarnya'],'tan α = tan δ·sin β; untuk β = 0, α = 0.'],
 ['Jurus didefinisikan sebagai…',['arah garis horizontal pada bidang lapisan','arah kemiringan maksimum','sudut bidang terhadap vertikal','arah aliran sungai'],'Jurus diukur sebagai azimut garis horizontal tersebut.'],
 ['Arah kemiringan (dip direction) terhadap jurus adalah…',['tegak lurus (90°)','sejajar','45°','180°'],'Kemiringan diukur pada arah tegak lurus jurus.'],
 ['Kemiringan semu selalu…',['lebih kecil atau sama dengan kemiringan sebenarnya','lebih besar daripada kemiringan sebenarnya','sama dengan 90°','bernilai negatif'],'Kemiringan sebenarnya adalah kemiringan maksimum bidang.'],
 ['Alat utama untuk mengukur jurus dan kemiringan adalah…',['kompas geologi dengan klinometer','gravimeter','seismometer','GPR'],'Contohnya kompas Brunton atau tipe kuadran.']],
urutan:[
 ['Sebuah dike memotong lapisan A, B, dan C. Maka dike tersebut…',['lebih muda daripada C','lebih tua daripada A','seumur dengan B','tidak dapat ditentukan'],'Hukum hubungan potong-memotong: yang memotong lebih muda.'],
 ['Hukum superposisi menyatakan bahwa pada urutan yang tidak terganggu…',['lapisan di bawah lebih tua','lapisan di atas lebih tua','semua lapisan seumur','intrusi selalu tertua'],'Dikemukakan oleh Nicolas Steno (1669).'],
 ['Ketidakselarasan menandakan…',['rumpang waktu akibat erosi atau tidak adanya pengendapan','pengendapan yang menerus','intrusi magma','sesar aktif'],'Bidang ketidakselarasan memisahkan batuan yang umurnya berjauhan.'],
 ['Hukum horizontalitas asal menyatakan bahwa…',['sedimen awalnya diendapkan mendatar','lapisan selalu terbentuk miring','lapisan vertikal paling tua','lipatan terbentuk saat pengendapan'],'Lapisan miring menandakan deformasi setelah pengendapan.'],
 ['Fragmen batuan A yang terdapat di dalam batuan B (inklusi) berarti…',['A lebih tua daripada B','A lebih muda daripada B','A dan B seumur','tidak dapat ditentukan'],'Hukum inklusi: fragmen harus sudah ada sebelum batuan yang melingkupinya.']],
radiometri:[
 ['Pada spektrometri gamma, bila waktu cacah dinaikkan empat kali, galat relatif statistik menjadi…',['dua kali lebih kecil','empat kali lebih kecil','tetap','dua kali lebih besar'],'Galat relatif = 1/√N (IAEA 2013, pers. 6.4).'],
 ['Tiga radioelemen utama dalam spektrometri gamma adalah…',['K, U, dan Th','Fe, Mg, dan Ca','C, N, dan O','Na, Cl, dan Si'],'Ketiganya merupakan sumber utama radiasi gamma alami.'],
 ['Kalium diukur dari puncak energi…',['1,46 MeV (⁴⁰K)','2,61 MeV','0,51 MeV','10 MeV'],'Th diukur dari puncak ²⁰⁸Tl 2,61 MeV dan U dari ²¹⁴Bi 1,76 MeV.'],
 ['Radiasi gamma yang terukur di permukaan sebagian besar berasal dari…',['beberapa puluh sentimeter teratas tanah','kedalaman ratusan meter','kedalaman puluhan kilometer','kedalaman sekitar 10 m'],'Sinar gamma teratenuasi kuat oleh batuan (IAEA 2013).'],
 ['Koreksi latar belakang diperlukan karena…',['radiasi kosmik, radon atmosfer, dan radioaktivitas alat','medan magnet bumi','pasang surut','arus listrik tanah'],'Latar belakang dikurangkan sebelum konversi ke konsentrasi.']],
logging:[
 ['Pada log sumur, nilai sinar gamma (GR) yang tinggi umumnya menandakan…',['serpih atau lempung','batupasir bersih','batugamping murni','zona gas'],'Serpih kaya K, Th, dan U (Rider 2002, Bab 7).'],
 ['Saturasi air menurut Archie dihitung dengan…',['Sw = (a·Rw/(φᵐ·Rt))^(1/n)','Sw = Rt/Rw','Sw = φ·Rt','Sw = 1 − φ'],'Persamaan Archie untuk formasi bersih.'],
 ['Porositas dari log densitas dihitung dengan…',['φD = (ρma − ρb)/(ρma − ρf)','φD = ρb/ρma','φD = ρf − ρb','φD = ρma·ρb'],'ρma densitas matriks, ρb densitas bulk, ρf densitas fluida.'],
 ['Resistivitas dalam (Rt) yang tinggi pada lapisan berpori umumnya menandakan…',['hidrokarbon','air asin','serpih','lumpur pemboran'],'Hidrokarbon tidak menghantarkan listrik.'],
 ['Persilangan (crossover) log densitas–neutron yang khas menunjukkan…',['zona gas','serpih','air tawar','anhidrit'],'Gas menurunkan porositas neutron dan menaikkan porositas densitas.']],
inversi:[
 ['RMS misfit yang jauh lebih kecil daripada galat data menandakan…',['model mencocokkan derau (overfitting)','model sempurna','data tidak berderau','redaman terlalu besar'],'Misfit wajar sebanding dengan galat data (Parker 1994, §3.01).'],
 ['Inversi geofisika umumnya tidak unik karena…',['banyak model menjelaskan data berderau sama baiknya','data selalu sempurna','hubungan data–model selalu linear','jumlah data tak terbatas'],'Ketidakunikan diatasi dengan informasi a priori dan regularisasi.'],
 ['Redaman (damping) pada metode Gauss–Newton berfungsi untuk…',['menstabilkan langkah iterasi','memperbesar derau','menambah jumlah data','menghapus parameter'],'Faktor redaman menekan langkah besar saat matriks hampir singular (Menke 2018, §3.4).'],
 ['Matriks Jacobian berisi…',['turunan data terhadap parameter model','data observasi','galat pengukuran','posisi stasiun'],'Jᵢⱼ = ∂gᵢ/∂mⱼ.'],
 ['Matriks kovarians parameter hasil inversi digunakan untuk…',['memperkirakan ketidakpastian parameter','menghitung data sintetik saja','memilih alat ukur','menentukan biaya survei'],'Akar diagonal kovarians memberi galat baku tiap parameter.']]
};
/* acak urutan pilihan secara tetap */
(function(){let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(const k in KZ)KZ[k]=KZ[k].map(([q,o,e])=>{const ix=o.map((_,i)=>i);for(let i=ix.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}return{q,o:ix.map(i=>o[i]),a:ix.indexOf(0),e}})})();
const HRF='ABCD';
function kuisHTML(m){const z=KZ[m.id];if(!z)return'';
 return `<section class="sub" id="kuis"><h2>Kuis</h2><p class="kz-n">Lembar kuis berisi ${z.length} soal pilihan ganda. Unduh sebagai PDF untuk dikerjakan atau dicetak; kunci jawaban tersedia sebagai berkas terpisah.</p>
 <div class="kz-b"><button data-kz="soal">Unduh lembar kuis (PDF)</button><button data-kz="kunci">Unduh kunci jawaban (PDF)</button><button data-kz="lihat">Tampilkan kunci jawaban</button></div>
 <article class="lembar" id="lembar"><header><span>Studi Geofisika</span><span>Lembar kuis</span></header><h3>Kuis ${m.t}</h3>
 <div class="isian"><span>Nama</span><i></i><span>NIM</span><i></i><span>Tanggal</span><i></i><span>Nilai</span><i></i></div>
 <p class="pt">Petunjuk: pilih satu jawaban yang paling tepat dengan memberi tanda silang (X) pada huruf pilihan.</p>
 <ol>${z.map(x=>`<li><p>${x.q}</p><ol class="op">${x.o.map((o,j)=>`<li data-ok="${j===x.a?1:0}"><b>${HRF[j]}.</b> ${o}</li>`).join('')}</ol><p class="pb" hidden>Jawaban: ${HRF[x.a]}. ${x.e}</p></li>`).join('')}</ol></article></section>`}

/* ---------- PDF: halaman dirender ke kanvas lalu disusun sebagai berkas PDF ---------- */
const PW=1240,PH=1754,MG=120,FF='"Source Sans 3","Segoe UI","DejaVu Sans",Arial,sans-serif';
function kzPages(m,kunci){const z=KZ[m.id],pages=[];let c,x,y;
 const nw=()=>{c=document.createElement('canvas');c.width=PW;c.height=PH;x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,PW,PH);x.fillStyle='#111';x.textBaseline='alphabetic';
  x.font=`600 22px ${FF}`;x.fillStyle='#555';x.fillText('Studi Geofisika',MG,80);x.textAlign='right';x.fillText(kunci?'Kunci jawaban dan pembahasan':'Lembar kuis',PW-MG,80);x.textAlign='left';
  x.strokeStyle='#999';x.lineWidth=2;x.beginPath();x.moveTo(MG,96);x.lineTo(PW-MG,96);x.stroke();x.fillStyle='#111';pages.push(c);y=150};
 const wrap=(t,w,font)=>{x.font=font;const ws=t.split(' '),L=[];let l='';ws.forEach(v=>{const s=l?l+' '+v:v;if(x.measureText(s).width>w&&l){L.push(l);l=v}else l=s});if(l)L.push(l);return L};
 const put=(t,ix,font,lh,col)=>{const L=wrap(t,PW-MG-ix,font);L.forEach(l=>{if(y+lh>PH-110)nw();x.font=font;x.fillStyle=col||'#111';x.fillText(l,ix,y);y+=lh})};
 nw();x.font=`700 44px ${FF}`;x.fillText(`Kuis ${m.t}`,MG,y);y+=70;
 if(!kunci){x.font=`400 26px ${FF}`;[['Nama','NIM'],['Tanggal','Nilai']].forEach(r=>{r.forEach((l,i)=>{const X=MG+i*510;x.fillText(l,X,y);x.beginPath();x.moveTo(X+110,y+6);x.lineTo(X+470,y+6);x.strokeStyle='#777';x.lineWidth=1.5;x.stroke()});y+=58});y+=4;
  put('Petunjuk: pilih satu jawaban yang paling tepat dengan memberi tanda silang (X) pada huruf pilihan.',MG,`italic 400 25px ${FF}`,36,'#333');y+=20}
 z.forEach((q,i)=>{const L=wrap(q.q,PW-2*MG-50,`600 27px ${FF}`);if(y+L.length*38+(kunci?150:4*38)>PH-110)nw();
  x.font=`600 27px ${FF}`;x.fillText(`${i+1}.`,MG,y);put(q.q,MG+50,`600 27px ${FF}`,38);y+=4;
  if(kunci){put(`Jawaban: ${HRF[q.a]}. ${q.o[q.a]}`,MG+50,`700 26px ${FF}`,36,'#1a5e2a');put(q.e,MG+50,`400 25px ${FF}`,35,'#333')}
  else q.o.forEach((o,j)=>{put(`${HRF[j]}.  ${o}`,MG+70,`400 26px ${FF}`,37)});y+=28});
 const src=(REF[m.id]||[]).slice(0,2).map(r=>CS[r[0]]||r[0]).join('; ');
 pages.forEach((p,i)=>{const g=p.getContext('2d');g.font=`400 20px ${FF}`;g.fillStyle='#666';g.textAlign='left';g.fillText(src?'Rujukan: '+src:'Studi Geofisika · laboratorium virtual',MG,PH-60);g.textAlign='right';g.fillText(`Halaman ${i+1} dari ${pages.length}`,PW-MG,PH-60)});
 return pages}
function kzPDF(cvs){const enc=new TextEncoder(),parts=[],off=[];let len=0;
 const add=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length};
 const obj=(n,body)=>{off[n]=len;add(`${n} 0 obj\n`);(Array.isArray(body)?body:[body]).forEach(add);add('\nendobj\n')};
 add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const n=cvs.length,W=595.28,H=841.89;
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,`<< /Type /Pages /Count ${n} /Kids [${cvs.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] >>`);
 cvs.forEach((c,i)=>{const b=atob(c.toDataURL('image/jpeg',0.9).split(',')[1]),img=new Uint8Array(b.length);for(let k=0;k<b.length;k++)img[k]=b.charCodeAt(k);
  const p=3+i*3,cs=`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
  obj(p,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${p+2} 0 R >> >> /Contents ${p+1} 0 R >>`);
  obj(p+1,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
  obj(p+2,[`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`,img,'\nendstream'])});
 const xr=len,N=3+n*3;add(`xref\n0 ${N}\n0000000000 65535 f \n`+off.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${N} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'})}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-kz]');if(!b||!cur)return;const t=b.dataset.kz;
 if(t==='lihat'){const L=$('lembar'),on=!L.classList.contains('kunci');L.classList.toggle('kunci',on);L.querySelectorAll('.pb').forEach(p=>p.hidden=!on);b.textContent=on?'Sembunyikan kunci jawaban':'Tampilkan kunci jawaban';return}
 if(document.fonts&&document.fonts.ready)await document.fonts.ready;
 save(`Kuis_${cur.id}${t==='kunci'?'_kunci':''}.pdf`,kzPDF(kzPages(cur,t==='kunci')))});
