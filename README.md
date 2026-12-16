# Studi Geofisika

### ▶ [Buka situs Studi Geofisika](https://alfimunadi23.github.io/studi-geofisika/)

**https://alfimunadi23.github.io/studi-geofisika/** — langsung jalan di browser, tanpa instalasi.

[![Tampilan beranda Studi Geofisika](docs/gambar/beranda.png)](https://alfimunadi23.github.io/studi-geofisika/)

[![Adegan lapangan seismik refraksi](docs/gambar/lapangan.png)](https://alfimunadi23.github.io/studi-geofisika/#refraksi)

Laboratorium virtual geofisika dan geologi berbahasa Indonesia, untuk pemula.

- **15 simulasi interaktif**
  - Metode aktif: seismik refraksi, seismik refleksi, geolistrik, IP, GPR, EM
  - Metode pasif: gravitasi, magnetik, MT, SP, HVSR, seismologi
  - Geologi: sifat fisis batuan, jurus dan kemiringan, urutan peristiwa geologi
- **Adegan lapangan beranimasi** dan **alat ukur virtual** dengan tombol Ukur
- **Teori singkat bergambar**, **alat dan bahan**, dan **lembar percobaan** (unduh Excel dan PNG)
- **Kuis** 14 soal

Tampilan dibuat dengan HTML, CSS, dan JavaScript. Server opsional dibuat dengan Java.

## Struktur folder

```
studi-geofisika/
├── docs/                    ← situs web (dipakai GitHub Pages dan server Java)
│   ├── index.html           kerangka halaman: menu, beranda, katalog, kuis
│   ├── css/gaya.css         semua tampilan: warna, huruf, tata letak
│   └── js/
│       ├── inti.js          fungsi bantu dan pembuat grafik
│       ├── metode.js        15 simulasi: parameter, contoh kasus, rumus, penampang
│       ├── teori.js         teks teori dan gambar skema tiap metode
│       ├── percobaan.js     lembar percobaan, tabel data, ekspor Excel/PNG
│       ├── alat-ukur.js     alat ukur virtual (layar LCD, tombol Ukur)
│       ├── alat-bahan.js    gambar dan daftar alat dan bahan
│       ├── lapangan.js      adegan lapangan dan animasi pengukuran
│       └── app.js           katalog, halaman metode, kuis, navigasi
├── server/
│   └── StudiGeofisika.java  server web Java (opsional)
├── Dockerfile               untuk hosting server Java secara online
└── README.md
```

## Panduan revisi: file mana yang diubah?

| Ingin mengubah… | Buka file |
|---|---|
| Judul beranda, menu, teks katalog | `docs/index.html` |
| Warna, ukuran huruf, jarak, tata letak | `docs/css/gaya.css` (warna utama ada di baris `:root{...}` paling atas) |
| Parameter, contoh kasus, rumus, atau penjelasan simulasi | `docs/js/metode.js` (cari `id:'gravitasi'` dan seterusnya) |
| Teks teori, gambaran mudah, atau gambar skema | `docs/js/teori.js` dan bagian `AB` di `docs/js/alat-bahan.js` |
| Tujuan, langkah, pertanyaan praktikum, kolom tabel | `docs/js/percobaan.js` |
| Daftar alat dan bahan beserta fungsinya | `docs/js/alat-bahan.js` |
| Adegan lapangan dan animasi | `docs/js/lapangan.js` |
| Soal kuis | `docs/js/app.js` (bagian `QUIZ`) |

Setelah mengubah file, buka `docs/index.html` di browser untuk melihat hasilnya. Kalau halaman kosong, tekan F12 lalu buka tab *Console* untuk melihat baris yang salah.

## Cara 1: GitHub Pages (gratis, tanpa server)

1. Unggah seluruh isi folder ini ke repository **Public** bernama `studi-geofisika`.
2. Buka **Settings → Pages**.
3. Pilih **Source: Deploy from a branch**, **Branch: main**, folder **/docs**, lalu **Save**.
4. Setelah 1–2 menit, situs aktif di `https://<nama-pengguna>.github.io/studi-geofisika/`.

Jika Pages terlanjur diatur ke folder **/ (root)**, situs tetap terbuka: `index.html` di folder utama langsung mengarahkan pengunjung ke `docs/`.

Di GitHub Pages semua fitur berjalan, kecuali tombol *Simpan ke server Java*. Tombol itu otomatis tersembunyi, dan data tetap bisa diunduh lewat Excel.

## Cara 2: Server Java (di komputer sendiri)

Butuh **JDK 17 atau lebih baru**. Dari folder utama proyek, jalankan:

```
java server/StudiGeofisika.java
```

Lalu buka `http://localhost:8080`. Dengan server Java, muncul tombol **Simpan ke server Java** di setiap lembar percobaan. Data tersimpan sebagai CSV di folder `data/` dan daftarnya bisa dilihat di `http://localhost:8080/data/`.

Port lain: `java server/StudiGeofisika.java 9000`

## Cara 3: Server Java online

Gunakan platform yang mendukung Docker (misalnya Render, Railway, atau Fly.io). Hubungkan repository ini, dan platform akan membaca `Dockerfile` secara otomatis. Catatan: pada paket gratis, folder `data/` dapat terhapus saat server dimulai ulang.

## Catatan model

Semua model disederhanakan untuk pembelajaran: bumi berlapis horizontal (1D) atau benda geometri sederhana (bola, dipol), medium homogen, dengan derau acak opsional. Kisaran sifat fisis batuan dirangkum kira-kira dari Telford dkk. (1990) dan Reynolds (2011).
