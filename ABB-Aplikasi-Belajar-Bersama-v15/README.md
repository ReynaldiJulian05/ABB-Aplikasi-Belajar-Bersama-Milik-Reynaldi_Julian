# ABB — Aplikasi Belajar Bersama (v15.0 Modular + PWA)

**Platform belajar mandiri 100% gratis, tanpa iklan, dan *offline-first*** untuk jenjang **SD (Kelas 1–6 Kurikulum Merdeka)**, **UTBK-SNBT (7 Subtes Resmi)**, dan **SPMB PKN STAN (SKD + TPA/TBI)**.

- **Pencipta / Pemegang Hak Cipta:** Reynaldi Julian (`reynaldijulian05@gmail.com`)
- **Build Fingerprint:** `ABB-V15-MODULAR-PWA-20261214`
- **Tautan Resmi Sementara:** https://abb-aplikasi-belajar-bersama-milik-reynaldi-julian.reynaldijulian05.workers.dev/
- **Repositori Resmi:** https://github.com/ReynaldiJulian05/ABB-Aplikasi-Belajar-Bersama-Milik-Reynaldi_Julian
- **Status:** **100% GRATIS (Non-Komersial)** — Dilarang diperjualbelikan.

---

## Fitur Utama

1. **Tiga Jalur Belajar Terisolasi (`localStorage` terpisah):**
   - **Mode SD / Sekolah Dasar (Kelas 1–6):** Fase A (K1–2, 3 opsi A–C), Fase B (K3–4, 4 opsi A–D), dan Fase C (K5–6, 4 opsi A–D), lengkap dengan ilustrasi Inline SVG, Mode Acak lintas mapel, LKS mini, **Try-Out SD**, dan katalog 96 tautan buku resmi SIBI Kemendikdasmen.
   - **Mode UTBK-SNBT (7 Subtes):** PU, PPU, PBM, PK, LBI, LBE, dan Penalaran Matematika, 10 modul ringkasan, LKS EYD V & kuantitatif, serta Try-Out ber-timer.
   - **Mode SPMB PKN STAN (SKD + TPA/TBI):** TWK, TIU (termasuk figural SVG), TKP (matriks skor 1–5), 10 modul ringkasan (termasuk Siklus APBN & akuntansi dasar), Bedah Pasal UUD 1945, dan Try-Out 90/100 menit dengan evaluasi ambang batas.
2. **Progressive Web App (PWA) *Offline-First*:**
   - Dapat dipasang langsung ke layar utama HP/desktop lewat tombol **📲 Install App** (tanpa Play Store/App Store) melalui `manifest.json` dan `sw.js`.
   - Zero third-party runtime dependencies (murni HTML5, CSS3, Vanilla JS ES6+, Inline SVG, dan Web Audio API).
3. **Generator Soal Prosedural Offline (`ABB_V13_ENGINE` & `KidsVisualEngine`):**
   - Pengatur sesi kustom 1–200 soal per putaran, pilihan format (Campuran / Khusus Gambar / Khusus Teks), kalibrasi kesulitan DOK, anti-duplikasi, dan evaluasi 3 bagian (*Feed Up, Feed Back, Feed Forward*).
4. **Sains Belajar Terintegrasi:**
   - *Auto-Reset* & kotak bahan catatan buku, *Smart Mistake Bank* dengan **Leitner 5-Box**, *Newman Error Tag*, *Confidence Calibration*, *Interleaving*, Target Harian + kontrak *If-Then*, dan *Pomodoro Timer* 25/5 menit.
5. **TTS Pro (Text-to-Speech Bahasa Indonesia & Inggris):**
   - Ranking otomatis suara *Natural/Neural/Google*, kamus normalisasi 70+ singkatan/simbol matematika/logika/Rupiah/Romawi/pukul, *chunking* kalimat dengan jeda napas & variasi intonasi halus, Pause/Resume, dan slider pengaturan persisten.
6. **Mode Cetak & PDF *Adjustable* (`AbbPrint`):**
   - Bebas halaman kosong saat `Ctrl+P`, pita footer anti-tumpang-tindih, pilihan kertas **A4, F4/Folio, Letter, Legal, dan Custom (mm)**, orientasi, margin, skala `40%–130%`, tombol otomatis **📄 Fit 1 Halaman**, dan pembersih tombol/filter.
7. **196 Daftar Pustaka Terverifikasi Format IEEE ([1]–[196])** dengan pencarian langsung dan filter per kategori.

---

## Struktur Repositori (Arsitektur Modular)

```text
ABB-Aplikasi-Belajar-Bersama-v15/
├── index.html                  # Entry point modular + PWA
├── manifest.json               # W3C Web App Manifest
├── sw.js                       # Service Worker (cache offline-first)
├── _headers                    # Security headers (Cloudflare Pages)
├── wrangler.toml               # Konfigurasi Cloudflare Workers Static Assets
├── package.json                # Metadata proyek & skrip npm
├── build.py / build.js         # Bundler zero-dependency -> dist/index.html
├── verify.py                   # Audit otomatis sintaks JS, aset & copyright hygiene
├── LICENSE                     # Lisensi non-komersial resmi
├── COPYRIGHT-NOTICE.md         # Pernyataan orisinalitas, non-afiliasi & merek dagang
├── SECURITY.md                 # Kebijakan privasi & pelaporan
├── CHANGELOG.md                # Riwayat versi
├── .github/workflows/ci.yml    # GitHub Actions CI otomatis
├── icons/                      # Ikon PWA (SVG, 180px, 192px, 512px)
├── src/
│   ├── css/                    # 5 modul CSS3 (base, features, sd-mode, v13-v14, print)
│   └── js/                     # 19 modul JavaScript ES6+
├── dist/
│   ├── index.html              # Hasil build 1-file standalone (bisa dibuka via file://)
│   └── checksums.sha256.txt    # Hash SHA-256 & MD5 resmi
└── docs/screenshots/           # Dokumentasi tampilan antarmuka HD (10 halaman)
```

---

## Cara Menjalankan, Build & Deploy

### 1. Menjalankan Secara Lokal (Mode Modular + PWA)
```bash
python3 -m http.server 8080
```
Buka `http://localhost:8080` di browser. (Atau buka langsung `dist/index.html` tanpa server.)

### 2. Membangun Versi 1-File Standalone & Verifikasi
```bash
python3 build.py
python3 verify.py
```
Atau menggunakan Node.js:
```bash
npm run build
```

### 3. Push ke GitHub
```bash
git init
git add .
git commit -m "Release ABB v15.0 Modular + PWA (Copyright-Safe)"
git branch -M main
git remote add origin https://github.com/ReynaldiJulian05/ABB-Aplikasi-Belajar-Bersama-Milik-Reynaldi_Julian.git
git push -u origin main
```

### 4. Deploy Gratis
- **GitHub Pages:** Buka *Settings → Pages → Deploy from a branch → `main` / `/ (root)`*.
- **Cloudflare Pages / Workers:** Hubungkan repositori GitHub di dasbor Cloudflare, *build command* dikosongkan (atau `python3 build.py`), *output directory* `.` (root).

---

## Hak Cipta & Non-Afiliasi

Kode program berlisensi **All Rights Reserved (Non-Komersial)** dan konten materi/pembahasan orisinal mengikuti prinsip **CC BY-NC-ND 4.0**. Aplikasi ini adalah karya independen dan **tidak berafiliasi** dengan PKN STAN, Kemenkeu, BKN, KemenPAN-RB, SNPMB, Kemendikdasmen, ETS (*TOEFL®/TOEIC®*), maupun pihak ketiga lainnya. Baca rincian lengkap di [LICENSE](./LICENSE) dan [COPYRIGHT-NOTICE.md](./COPYRIGHT-NOTICE.md).
