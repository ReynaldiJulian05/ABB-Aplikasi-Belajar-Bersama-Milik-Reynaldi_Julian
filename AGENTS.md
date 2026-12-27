# Aturan Wajib Pengelolaan Pustaka & Indeks Soal — Proyek ABB

Aturan berikut bersifat **WAJIB & PERMANEN** setiap kali menambahkan, mencari,
mengunduh, atau memperbarui buku, ebook, PDF, regulasi, modul, maupun bank soal
untuk aplikasi **ABB — Aplikasi Belajar Bersama** (`ReynaldiJulian05/ABB-Aplikasi-Belajar-Bersama-Milik-Reynaldi_Julian`):

1. **Arsip Wajib ke Google Drive `Indeks ABB` (Anti-Duplikat & Aman Hak Cipta):**
   - Setiap buku, PDF, ebook, regulasi, atau dokumen sumber yang dapat diunduh
     secara sah **WAJIB diunggah** ke folder Google Drive pribadi milik pemilik:
     `Indeks ABB` (`1qLfU6ss8FeB7soW8-6-XJ648bgZIcdbh`).
   - Cek `00_Indeks_Impor_Aplikasi_ABB/INDEX_MANIFEST.json` (hash SHA-256 & nama file)
     sebelum mengunggah agar tidak ada file kembar di Google Drive.
   - Dilarang meng-commit file `.pdf` atau teks verbatim buku komersial pihak ketiga
     ke repositori GitHub publik (patuhi `.gitignore`, `COPYRIGHT-NOTICE.md`,
     UU RI No. 28 Tahun 2014 tentang Hak Cipta, dan `verify.py`).

2. **Kategorisasi Ketat & Non-Destruktif:**
   - Tidak boleh menumpuk file mentah di root `Indeks ABB`.
   - Tempatkan setiap dokumen pada subfolder kategori sesuai 14 mode ABB:
     - `01_Jalur_Sekolah_Kurikulum_Merdeka/` (`SD_Kelas_1-6`, `SMP_Kelas_7-9`, `SMA_Kelas_10-12`, `UTBK_SNBT`)
     - `02_SSCASN_ASN_Umum/` (`CPNS_SKD_SKB`, `PPPK`)
     - `03_Sekolah_Kedinasan/` (`01_PKN_STAN`, `02_IPDN`, `03_Polstat_STIS`, `04_STMKG`, `05_Poltek_SSN`, `06_STIN`, `07_SIPENCATAR_Kemenhub`, `08_Poltekpin`)
     - `04_Referensi_Umum_Metodologi_dan_Regulasi/`
   - File milik pemilik yang sudah ada hanya dipindahkan/diorganisasi
     (*non-destructive*, dilarang dihapus tanpa perintah eksplisit).

3. **Audit Transparan & Panduan Unduhan Manual:**
   - Untuk sumber yang tidak bisa diunduh otomatis (halaman portal web non-PDF,
     proteksi anti-bot HTTP 403, login/paywall, atau server timeout — dilarang
     melakukan bypass anti-bot/CAPTCHA), WAJIB dicatat dalam
     `_KATALOG_TAUTAN_RESMI.md` & `.json` di subfolder terkait **serta**
     diperbarui ke `00_Indeks_Impor_Aplikasi_ABB/laporan/AUDIT_UNDUHAN_MANUAL.md`
     (dan `.csv`) lengkap dengan tautan resmi, alasan gagal, path + link folder
     Drive tujuan, dan format nama file yang disarankan bagi pemilik.

4. **Create / Merge / Update File Indeks `.txt` & `.abbpack.json` Siap Impor:**
   - Setiap ada penambahan buku, PDF, atau sumber baru di `Indeks ABB`, WAJIB
     menjalankan pipeline ekstraksi & merger (`tools/pdf_to_abb_index.py` &
     `tools/abb_dedup_merger.py`) lalu memperbarui berkas indeks **di tempat**
     (`gdrive mutate update` via `INDEX_MANIFEST.json`) di
     `Indeks ABB/00_Indeks_Impor_Aplikasi_ABB/`.
   - **Aturan Deduplikasi Ketat:**
     - Soal sama pada **mode BERBEDA** (mis. `SNBT` vs `STAN`) **DIPERTAHANKAN**
       di masing-masing mode.
     - Soal identik / sangat mirip (Jaccard >= 0.88) pada **mode SAMA** &
       **kunci SAMA** **DI-MERGE** jadi 1 soal (redaksi terbersih, sumber digabung,
       pembahasan terlengkap).
     - Soal sama pada **mode SAMA** & **kunci BERBEDA** diproses oleh
       *Conflict Resolver 3-Tahap* dan dicatat di `dedup_conflict_report.md`.
   - Wajib lulus **Quality Gate SE Kepala BKN No. 08/2023** (minimal 4 opsi,
     pembahasan bebas menyebut huruf opsi `A–E` agar tahan-acak, dukungan bobot
     berjenjang `[BOBOT: 5,4,3,2,1]` TKP / `[BOBOT: 4,3,2,1]` PPPK, karantina
     soal visual/tanpa kunci, serta penandaan regulasi kedaluwarsa pra-2026).

5. **Standar Kualitas Kode & Verifikasi Rilis:**
   - Seluruh aplikasi web tetap 100% offline-first (zero external CDN scripts/styles/images),
     menjaga fingerprint `ABB-V15-MODULAR-PWA-20261214` (count == 2 di `dist/index.html`),
     dan wajib lolos `node ABB-Aplikasi-Belajar-Bersama-v15/build.js`,
     `python3 ABB-Aplikasi-Belajar-Bersama-v15/build.py`,
     `python3 ABB-Aplikasi-Belajar-Bersama-v15/verify.py`,
     `npm run lint`, `npm run validate:bank`, serta `npm test` sebelum commit.
