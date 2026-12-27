# ABB — Aplikasi Belajar Bersama (v22.0 Calm Pro + PWA)

**Platform belajar mandiri 100% gratis, tanpa iklan, dan *offline-first*** untuk **14 jalur belajar terisolasi**: **SD (Kelas 1–6)**, **SMP (Kelas 7–9)**, **SMA (Kelas 10–12)**, **UTBK-SNBT (7 Subtes)**, **SSCASN (CPNS & PPPK 2026)**, serta **8 Sekolah Kedinasan** (*PKN STAN, IPDN, Polstat STIS, STMKG, Poltek SSN, STIN, SIPENCATAR Kemenhub, & Poltekpin*).

![Status](https://img.shields.io/badge/Status-100%25%20GRATIS-16a34a?style=flat-square)
![Mode](https://img.shields.io/badge/Jalur%20Belajar-14%20Mode%20Terisolasi-1d4ed8?style=flat-square)
![Offline](https://img.shields.io/badge/PWA-100%25%20Offline--First-0f172a?style=flat-square)
![Pustaka](https://img.shields.io/badge/Daftar%20Pustaka-596%20IEEE%20Terverifikasi-7c3aed?style=flat-square)

- **🚀 Akses Live Web App:** https://abb-aplikasi-belajar-bersama-milik-reynaldi-julian.reynaldijulian05.workers.dev/
- **👨‍💻 Pencipta / Pemegang Hak Cipta:** Reynaldi Julian (`reynaldijulian05@gmail.com`)
- **🔐 Build Fingerprint:** `ABB-V15-MODULAR-PWA-20261214`
- **🛡️ Lisensi:** **100% GRATIS (Non-Komersial)** — Dilarang diperjualbelikan.

---

## ✨ Apa yang Baru di v22.0 "Calm Pro"?

- **Antarmuka Baru *ABB Calm Pro*:** Topbar 1 baris ramping (`58px`), **1 sidebar global tetap** di desktop (collapsible ke `68px`, otomatis sembunyi saat Try-Out CAT), **sub-tab horizontal bersih** di dashboard CPNS & 8 Sekolah Kedinasan (*zero double sidebar*), serta **Bottom Navigation Bar 4 tab** di mobile & iPad.
- **Generator Parametrik 7 Sekolah Kedinasan & PPPK:** Tombol **`+5 Soal Baru`** aktif di **seluruh 8 Sekolah Kedinasan** + `PPPK` + `CPNS` + `STAN` + `SNBT` dengan angka, pola, dan studi kasus berubah dinamis setiap klik (*shuffle-safe* SE Kepala BKN 08/2023).
- **Antrean Anti-Ulang (*Smart Non-Repeating Queue*):** Memprioritaskan soal yang belum dijawab → soal pernah salah → soal lama.
- **+275 Soal Orisinal Publik (`46-public-question-index.js`):** Berbasis sumber terbuka Daftar Pustaka `[1]`–`[596]` (JDIH BPK, OpenStax CC-BY 4.0, SIBI Kemendikdasmen, WMO, NIST, BPS, & UNODC).
- **Universal Question Studio (`/studio`) + IndexedDB:** Tambah soal satuan atau impor massal **`.txt` (`ABB-INDEX v2`, `[BOBOT: 5,4,3,2,1]` / `4,3,2,1`, 4/5 opsi)** & **`.abbpack.json` / `ALL_MODES_MERGED.abbpack.json`** untuk **ke-14 mode** — kapasitas **10.000+ soal**, lengkap dengan **deduplikasi live** (lintas-mode dipertahankan, intra-mode kunci sama di-merge).
- **10 Cheat Sheet H-1 A4 Terpisah (`/cheatsheet/<slug>`):** Khusus **SSCASN (CPNS, PPPK) & 8 Sekolah Kedinasan** siap cetak PDF 1 halaman.
- **Aturan Wajib Arsip Google Drive (`AGENTS.md`):** Semua PDF/buku referensi diorganisasi non-destruktif per 14 kategori + pipeline ekstraksi 2-lintasan & merger (`tools/pdf_to_abb_index.py`, `tools/abb_dedup_merger.py`, `tools/sync_refs_to_drive.py`).

---

## 🗺️ Daftar 14 Jalur Belajar & Rute Cepat

| Kategori | Jalur Belajar | Rute Cepat | Ciri Khas |
| :--- | :--- | :--- | :--- |
| **Jalur Sekolah** | **SD (Kelas 1–6)** | `/sekolah/sd` | Fase A/B/C, visual SVG, TTS Pro, Try-Out SD |
| **Jalur Sekolah** | **SMP (Kelas 7–9)** | `/sekolah/smp` | 6 mapel, katalog SIBI `[303]`–`[323]`, Lab & Coretan |
| **Jalur Sekolah** | **SMA (Kelas 10–12)** | `/sekolah/sma` | 11 mapel, SIBI & OpenStax `[324]`–`[360]` |
| **Jalur Sekolah** | **UTBK-SNBT** | `/utbk-snbt` | 7 subtes resmi SNPMB, Section-Timer & IRT |
| **SSCASN (ASN)** | **CPNS 2026** | `/cpns` | KepmenPAN-RB 674/2026 (`TKP ≥ 166`), SKB, CAT 110 soal |
| **SSCASN (ASN)** | **PPPK 2026** | `/pppk` | Manajerial, Soskul, Wawancara (bobot `4–1`) + generator |
| **Kedinasan (8)** | **PKN STAN** | `/kedinasan/pkn-stan` | SKD 406/2026, TPA, TBI, Fiskal/APBN/SAP |
| **Kedinasan (8)** | **IPDN** | `/kedinasan/ipdn` | Kepamongprajaan, UU 23/2014, UU Desa 3/2024 |
| **Kedinasan (8)** | **Polstat STIS** | `/kedinasan/stis` | Peluang, Z-score, kalkulus, statistika BPS |
| **Kedinasan (8)** | **STMKG** | `/kedinasan/stmkg` | Lapse rate, rumus Laska, fluida, meteorologi WMO |
| **Kedinasan (8)** | **Poltek SSN** | `/kedinasan/ssn` | Caesar cipher, modulo, biner, subnet CIDR, NIST |
| **Kedinasan (8)** | **STIN** | `/kedinasan/stin` | Pola sandi analitis, siklus intelijen UU 17/2011 |
| **Kedinasan (8)** | **SIPENCATAR Kemenhub** | `/kedinasan/kemenhub` | Load factor, navigasi knot/NM, headway KA |
| **Kedinasan (8)** | **Poltekpin** | `/kedinasan/poltekpin` | Remisi/PB 2/3 UU 22/2022, KUHP 1/2023, Imigrasi |
| **Alat Belajar** | **Studio / Cheat Sheet / Pustaka** | `/studio` · `/cheatsheet` · `/referensi` | Input & impor 14 mode, 10 A4 H-1, 596 IEEE |

---

## ⚡ Panduan Cepat (30 Detik)

### Untuk Pelajar & Pengguna Umum
1. **Buka langsung** tautan live di atas (atau buka file tunggal `ABB-Aplikasi-Belajar-Bersama-v15/dist/index.html` secara offline).
2. **Pasang sebagai Aplikasi (PWA):** Klik ikon install di address bar browser / menu **⋮ Utilitas → Install App** agar dapat dibuka 100% offline.
3. **Shortcut Keyboard Desktop:**
   - `[` → Buka/tutup sidebar kiri
   - `1`–`5` atau `A`–`E` → Pilih jawaban di Mode Belajar
   - `←` / `→` → Pindah soal sebelumnya / berikutnya
   - `Ctrl+K` → Pencarian global cepat
4. **Impor Soal Pribadi:** Buka **`/studio`** → pilih tab **Input Soal Satuan** atau **Impor Massal (`.txt` / `.abbpack.json` / `ALL_MODES_MERGED.abbpack.json`)** → tersimpan aman di **IndexedDB** perangkatmu sendiri.

### Untuk Developer & Kontributor
```bash
# Install dependensi dev/server lokal
npm install

# Jalankan server lokal (clean URLs + PWA)
npm run dev

# Build bundle standalone 1-file (dist/index.html) & audit hak cipta/sintaks
node ABB-Aplikasi-Belajar-Bersama-v15/build.js
python3 ABB-Aplikasi-Belajar-Bersama-v15/build.py
python3 ABB-Aplikasi-Belajar-Bersama-v15/verify.py

# Jalankan lint (semua 47 modul JS), Quality Gate bank soal, & unit test
npm run lint
npm run validate:bank
npm test
```

### Pipeline Indeks & Arsip Pustaka (`tools/`)
- `tools/sync_refs_to_drive.py` — Audit & sinkronisasi 596 referensi IEEE ke folder Google Drive `Indeks ABB` (anti-duplikat SHA-256 via `INDEX_MANIFEST.json`, menghasilkan `AUDIT_UNDUHAN_MANUAL.md` & `.csv`).
- `tools/pdf_to_abb_index.py` — Ekstraktor PDF 2-lintasan (*inline* / *split-section* / karantina tanpa kunci / deteksi scan).
- `tools/abb_dedup_merger.py` — Mesin deduplikasi ketat (lintas-mode dipertahankan, intra-mode kunci sama di-merge, konflik kunci diproses *Conflict Resolver 3-Tahap*), deteksi soal visual & regulasi pra-2026.

---

## 📁 Struktur Repositori

```text
.
├── AGENTS.md                           # Rule permanen pengelolaan Indeks ABB & standar rilis
├── package.json                        # Skrip dev/build/lint/validate:bank/test (v22.0.0)
├── server.js                           # Server Express 5 (clean URLs + SEO dinamis)
├── tools/                              # Pipeline validasi bank soal, PDF->TXT, dedup, & Drive sync
└── ABB-Aplikasi-Belajar-Bersama-v15/
    ├── index.html                      # Entry point modular + PWA
    ├── manifest.json / sw.js           # PWA manifest & Service Worker (abb-cache-v22-0-20261227)
    ├── build.js / build.py / verify.py # Bundler zero-dependency & audit copyright hygiene
    ├── src/css/                        # 11 modul CSS3 (01-base .. 11-v22-calm-pro-shell)
    ├── src/js/                         # 47 modul Vanilla JS ES6+ (zero runtime CDN)
    ├── dist/index.html                 # Build tunggal standalone (~3,1 MB)
    └── docs/screenshots/               # Galeri dokumentasi antarmuka
```

---

## ⚖️ Hak Cipta, Privasi & Non-Afiliasi

Kode program berlisensi **All Rights Reserved (Non-Komersial)** dan materi/pembahasan orisinal mengikuti prinsip **CC BY-NC-ND 4.0**. repositori publik ini **tidak** menyimpan file `.pdf` atau teks verbatim buku komersial pihak ketiga. Seluruh nama lembaga & ujian (*PKN STAN, IPDN, STIS, STMKG, Poltek SSN, STIN, Kemenhub, Poltekpin, BKN, KemenPAN-RB, SNPMB, Kemendikdasmen, ETS*) disebut secara deskriptif (*nominative fair use*). Baca rincian lengkap di [LICENSE](./LICENSE) dan [COPYRIGHT-NOTICE.md](./ABB-Aplikasi-Belajar-Bersama-v15/COPYRIGHT-NOTICE.md).
