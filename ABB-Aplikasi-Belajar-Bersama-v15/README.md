# ABB — Aplikasi Belajar Bersama (v22.0 Calm Pro + PWA)

Dokumen teknis subfolder aplikasi. Untuk panduan lengkap 14 jalur belajar, shortcut keyboard, galeri fitur, dan pipeline indeks `tools/`, silakan lihat [README utama di root repositori](../README.md).

## Perintah Penting

```bash
# Jalankan lokal via Python (atau `npm run dev` dari root)
python3 -m http.server 8080

# Build dist/index.html standalone + audit hak cipta & sintaks JS
node build.js && python3 build.py && python3 verify.py
```

## Modul Utama (v22.0)
- `src/css/10-v21-fluid-responsive.css` — Layout responsif penuh desktop/tablet/mobile & print Cheat Sheet A4.
- `src/css/11-v22-calm-pro-shell.css` — Shell antarmuka *ABB Calm Pro* (topbar 58px, 1 sidebar global, sub-tab horizontal bebas double-sidebar, mobile bottom nav).
- `src/js/44-universal-question-studio.js` — Universal Question Studio 14 mode dengan **IndexedDB**, parser `ABB-INDEX v2` (`[BOBOT]`), & deduplikasi live.
- `src/js/45-kedinasan-parametric-gen.js` — Generator soal parametrik offline untuk 7 Sekolah Kedinasan non-STAN & PPPK.
- `src/js/46-public-question-index.js` — +275 soal orisinal copyright-safe berbasis Daftar Pustaka terbuka `[1]`–`[596]`.
- `src/js/47-v22-app-shell.js` — Kontroler sidebar global, popover utilitas, mobile drawer, & shortcut keyboard desktop.

## Hak Cipta & Non-Afiliasi
Karya independen oleh **Reynaldi Julian** (`reynaldijulian05@gmail.com`). Lihat [LICENSE](./LICENSE) dan [COPYRIGHT-NOTICE.md](./COPYRIGHT-NOTICE.md).
