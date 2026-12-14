# Changelog — ABB (Aplikasi Belajar Bersama)

## v15.0 Modular + PWA (`ABB-V15-MODULAR-PWA-20261214`) — 14 Desember 2026
- **Arsitektur Modular:** Memecah kode sumber menjadi 5 file CSS (`src/css/*.css`) dan 19 modul JavaScript (`src/js/*.js`) yang bersih dengan *zero third-party runtime dependencies*.
- **Progressive Web App (PWA):** Menambahkan `manifest.json`, *Service Worker* offline-first (`sw.js`), ikon vektor + PNG (`192×192`, `512×512`, `180×180`), dan tombol **📲 Install App** di header.
- **Build & CI Otomatis:** Menambahkan `build.py` (Python), `build.js` (Node.js), `verify.py` (audit sintaks & *copyright hygiene*), `wrangler.toml`, `_headers`, serta `.github/workflows/ci.yml`.
- **Kepatuhan Hak Cipta (*Copyright-Safe Hardening*):** Menambahkan `LICENSE`, `COPYRIGHT-NOTICE.md`, `SECURITY.md`, kotak *Disclaimer Non-Afiliasi & Merek Dagang* (Pasal 43–44 UU No. 28/2014) di dalam aplikasi, mengganti label *"Arsip Soal Asli"* → *"Pola Klasik"*, memperjelas fitur impor untuk bank soal pribadi, serta menambahkan `window.abbSanitizeHtml()`.

## v14.4 Final Release (`ABB-V14-FINAL-20261214`) — 14 Desember 2026
- Menambahkan SEO meta description, Open Graph tags, favicon SVG inline, tombol **Hapus API Key**, proteksi `beforeunload` saat Try-Out aktif, *Global Error Handler*, `prefers-reduced-motion`, dan membersihkan sintaks LaTeX mentah di modul STAN.

## v14.1–v14.3 — TTS Pro & Print v2
- **TTS Pro v14.1:** Pemilihan otomatis suara *Natural/Neural/Google*, kamus normalisasi 70+ singkatan/simbol/Rupiah/pukul/Romawi, *chunking* kalimat dengan jeda napas & prosodi halus, Pause/Resume, baca opsi, dan panel pengaturan persisten (`abb_tts_prefs`).
- **Print v2 (v14.3):** Mengatasi halaman kosong saat `Ctrl+P` (menghapus *DOM re-parenting* & mematikan animasi `fadeIn` saat cetak), wrapper statis CSS `table-footer-group` anti-tumpang-tindih footer, dan kontrol ukuran kertas **A4 / F4 / Letter / Legal / Custom (mm)** + skala `40%–130%` + tombol **Fit 1 Halaman**.

## v14.0 (Tahap 1–3) — 14 Desember 2026
- Mode **Try-Out SD Kelas 1–6**, kalibrasi kesulitan **Bloom & Webb's DOK**, dan perluasan **196 Daftar Pustaka IEEE** serta katalog 96 buku resmi Kemendikdasmen.

## v12–v13 Shield
- Penambahan **Mode SD (Kelas 1–6)** berbasis Kurikulum Merdeka (Fase A, B, C) dengan isolasi `localStorage` per kelas, `KidsVisualEngine`, `ABB_V13_ENGINE`, panel Atur Sesi (1–200 soal), Mode Acak lintas mapel SD, skor TKP 1–5, dan evaluasi putaran 3 bagian.

## v1–v11 Shield
- Fondasi platform belajar mandiri multi-mode **SPMB PKN STAN** & **UTBK-SNBT (7 Subtes)**, LKS interaktif, 20 modul ringkasan, Try-Out CAT, Analitik SVG, Leitner 5-Box, Newman Error Tag, kalibrasi keyakinan, SoundFX Web Audio API, `IntegrityGuard`, rebrand **ABB**, dan donasi sukarela QRIS/BCA.
