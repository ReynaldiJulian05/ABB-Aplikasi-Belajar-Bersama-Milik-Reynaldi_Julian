/* ABB — Aplikasi Belajar Bersama v23.0 | by Reynaldi Julian | src/js/49-rich-visual-bank-v23.js */
/* ============================================================================
   BANK SOAL VISUAL ORISINAL v23 (+45 SOAL — 100% COPYRIGHT-SAFE & TAHAN ACAK)
   - Tabel Data & Perbandingan 3 Data (X, Y, Z)
   - Pecahan Matematika Bertingkat (\frac{}{}), Akar (\sqrt{}), & Pangkat
   - Diagram SVG Busur Loncatan Deret (gaya No. 48–50)
   - Diagram SVG Posisi Duduk Meja Analitis (gaya No. 59–60)
   - TKP Berbobot 5–1 (otomatis menampilkan Tabel Poin Nilai sinkron A–E)
   - Mencakup CPNS, STAN, 7 Kedinasan, SNBT, SMP & SMA
   ============================================================================ */
(function initRichVisualBankV23(global) {
  "use strict";

  const REF_TIU = "Modul Orisinal TIU Numerik & Analitis ABB v23 (SE BKN 08/2023)";
  const REF_TKP = "KepmenPAN-RB 674/2026 & UU 20/2023 ASN";
  const REF_OER = "OpenStax Math/Physics/Statistics (CC-BY 4.0) & SIBI";

  function mk(opts) {
    return Object.assign({
      aspek: opts.topik,
      materi: opts.topik,
      kesulitan: opts.kesulitan || "Sedang",
      difficulty: String(opts.kesulitan || "Sedang").toLowerCase(),
      tips: opts.tips || "Baca data pada tabel/rumus secara teliti sebelum menghitung.",
      bahas: opts.pembahasan,
      sumberReferensi: opts.ref || REF_TIU,
      sumber: opts.ref || REF_TIU,
      isRichV23: true
    }, opts);
  }

  const RICH_QUESTIONS = [
    /* === 1. CPNS & STAN — 6 SOAL TABEL DATA & PERBANDINGAN === */
    mk({
      id: "V23-TIU-TBL-01", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Interpretasi Tabel Produksi", isBaru2026: true,
      soal: "Perhatikan tabel hasil produksi tiga unit layanan berikut. Unit dengan persentase capaian tertinggi terhadap target adalah...",
      table: {
        caption: "Realisasi Layanan Triwulan II (Dokumen)",
        headers: ["Unit", "Target", "Realisasi"],
        rows: [["Unit A", "400", "340"], ["Unit B", "500", "450"], ["Unit C", "300", "240"], ["Unit D", "250", "200"]]
      },
      opsi: ["Unit A (85%)", "Unit B (90%)", "Unit C (80%)", "Unit D (80%)", "Semua unit sama"],
      kunci: 1,
      pembahasan: "Hitung rasio \\frac{Realisasi}{Target} tiap unit: Unit A = \\frac{340}{400} = 85%, Unit B = \\frac{450}{500} = 90%, Unit C = \\frac{240}{300} = 80%, Unit D = \\frac{200}{250} = 80%. Maka capaian tertinggi adalah Unit B sebesar 90%."
    }),
    mk({
      id: "V23-TIU-TBL-02", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Perbandingan 3 Data (X, Y, Z)", isBaru2026: true,
      soal: "Berdasarkan tabel nilai X, Y, dan Z berikut, hubungan urutan nilai dari yang terkecil ke terbesar adalah...",
      table: {
        caption: "Perbandingan Tiga Besaran Kuantitatif",
        headers: ["Variabel", "Rumus Nilai"],
        rows: [["X", "\\frac{3}{4} \\times 80"], ["Y", "45% \\times 120"], ["Z", "\\sqrt{4900} - 8"]]
      },
      opsi: ["Y < X < Z", "X < Y < Z", "Z < X < Y", "Y < Z < X", "X = Y < Z"],
      kunci: 0,
      pembahasan: "X = \\frac{3}{4} \\times 80 = 60. Y = 0,45 \\times 120 = 54. Z = 70 - 8 = 62. Urutan dari terkecil ke terbesar adalah 54 < 60 < 62, yaitu Y < X < Z."
    }),
    mk({
      id: "V23-TIU-TBL-03", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Analisis Tabel Biaya & Diskon",
      soal: "Jika pembelian dilakukan untuk 2 paket sekaligus, biaya total termurah terdapat pada penyedia...",
      table: {
        caption: "Daftar Harga & Diskon Pelatihan",
        headers: ["Penyedia", "Harga / Paket", "Diskon Pembelian 2 Paket"],
        rows: [["Alpha", "Rp600.000", "20%"], ["Beta", "Rp550.000", "10%"], ["Gamma", "Rp520.000", "0%"], ["Delta", "Rp650.000", "25%"]]
      },
      opsi: ["Alpha (Rp960.000)", "Beta (Rp990.000)", "Gamma (Rp1.040.000)", "Delta (Rp975.000)", "Alpha dan Delta sama"],
      kunci: 0,
      pembahasan: "Alpha: 2 \\times 600.000 \\times 80% = Rp960.000. Beta: 2 \\times 550.000 \\times 90% = Rp990.000. Gamma: Rp1.040.000. Delta: 2 \\times 650.000 \\times 75% = Rp975.000. Termurah adalah Alpha (Rp960.000)."
    }),
    mk({
      id: "V23-TIU-TBL-04", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Rata-Rata Tertimbang Tabel",
      soal: "Berdasarkan tabel hasil survei kepuasan berikut, rata-rata skor keseluruhan responden adalah...",
      table: {
        caption: "Distribusi Skor Kepuasan Warga",
        headers: ["Skor", "Jumlah Responden"],
        rows: [["3", "10"], ["4", "30"], ["5", "60"]]
      },
      opsi: ["4,2", "4,4", "4,5", "4,6", "4,8"],
      kunci: 2,
      pembahasan: "Total skor = (3 \\times 10) + (4 \\times 30) + (5 \\times 60) = 30 + 120 + 300 = 450. Total responden = 10 + 30 + 60 = 100. Rata-rata = \\frac{450}{100} = 4,5."
    }),
    mk({
      id: "V23-TIU-TBL-05", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Selisih Waktu Tempuh",
      soal: "Berdasarkan tabel jarak dan kecepatan rata-rata berikut, kendaraan manakah yang menempuh perjalanan paling singkat?",
      table: {
        caption: "Rute Pengiriman Logistik",
        headers: ["Kendaraan", "Jarak (km)", "Kecepatan (km/jam)"],
        rows: [["P", "180", "60"], ["Q", "200", "80"], ["R", "150", "50"], ["S", "240", "80"]]
      },
      opsi: ["P (3 jam)", "Q (2,5 jam)", "R (3 jam)", "S (3 jam)", "P dan R sama tercepat"],
      kunci: 1,
      pembahasan: "Waktu = \\frac{Jarak}{Kecepatan}. P = \\frac{180}{60} = 3 jam, Q = \\frac{200}{80} = 2,5 jam, R = \\frac{150}{50} = 3 jam, S = \\frac{240}{80} = 3 jam. Tercepat adalah Q (2,5 jam)."
    }),
    mk({
      id: "V23-TIU-TBL-06", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Proporsi Anggaran Program",
      soal: "Jika total anggaran sebesar Rp200 juta dibagi sesuai tabel persentase berikut, selisih anggaran Program Pendidikan dan Kesehatan adalah...",
      table: {
        caption: "Alokasi Persentase Anggaran Daerah",
        headers: ["Program", "Persentase"],
        rows: [["Pendidikan", "35%"], ["Kesehatan", "25%"], ["Infrastruktur", "30%"], ["Lainnya", "10%"]]
      },
      opsi: ["Rp10 juta", "Rp15 juta", "Rp20 juta", "Rp25 juta", "Rp30 juta"],
      kunci: 2,
      pembahasan: "Selisih persentase = 35% - 25% = 10%. Selisih nominal = \\frac{10}{100} \\times 200 juta = Rp20 juta."
    }),

    /* === 2. CPNS & STAN — 6 SOAL PECAHAN BERTINGKAT & AKAR (GAYA NO. 46–47) === */
    mk({
      id: "V23-TIU-FRC-01", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Pecahan Bertingkat & Desimal",
      soal: "Nilai dari 0,04 \\div \\frac{4}{0,5} adalah...",
      opsi: ["\\frac{1}{100} = 0,01", "\\frac{1}{200} = 0,005", "\\frac{1}{50} = 0,02", "\\frac{1}{400} = 0,0025", "\\frac{1}{20} = 0,05"],
      kunci: 1,
      pembahasan: "Ubah desimal menjadi pecahan bertingkat:\n\\frac{4}{100} \\div \\frac{4}{\\frac{1}{2}} = \\frac{4}{100} \\div 8 = \\frac{4}{800} = \\frac{1}{200} = 0,005."
    }),
    mk({
      id: "V23-TIU-FRC-02", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Pola Deret Pecahan",
      soal: "Suku berikutnya dari barisan \\frac{1}{3}, 2, \\frac{3}{5}, 4, \\frac{5}{7}, 6, ... adalah...",
      opsi: ["\\frac{6}{8}", "\\frac{7}{9}", "\\frac{7}{8}", "\\frac{8}{9}", "\\frac{9}{11}"],
      kunci: 1,
      pembahasan: "Barisan terdiri dari dua larik berselang-seling. Larik genap: 2, 4, 6 (+2). Larik ganjil adalah pecahan dengan pembilang dan penyebut masing-masing bertambah 2: \\frac{5+2}{7+2} = \\frac{7}{9}.",
      seriesArcs: { title: "Pola 2 Larik (Loncat 1)", items: ["1/3", "2", "3/5", "4", "5/7", "6", "7/9"], hops: ["+2/+2", "+2", "+2/+2", "+2", "+2/+2"], step: 2, highlightIndex: 6 }
    }),
    mk({
      id: "V23-TIU-FRC-03", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Operasi Pecahan Bersusun",
      soal: "Hasil sederhana dari \\frac{1}{1 + \\frac{1}{2}} + \\frac{1}{3} adalah...",
      opsi: ["\\frac{5}{6}", "1", "\\frac{7}{6}", "\\frac{4}{3}", "\\frac{3}{2}"],
      kunci: 1,
      pembahasan: "Selesaikan penyebut bawah terlebih dahulu: 1 + \\frac{1}{2} = \\frac{3}{2}. Maka \\frac{1}{\\frac{3}{2}} = \\frac{2}{3}. Jumlahkan dengan \\frac{1}{3}: \\frac{2}{3} + \\frac{1}{3} = \\frac{3}{3} = 1."
    }),
    mk({
      id: "V23-TIU-FRC-04", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Akar Kuadrat & Pecahan",
      soal: "Nilai dari \\sqrt{\\frac{81}{16}} \\times \\frac{4}{3} - \\frac{1}{2} adalah...",
      opsi: ["2", "2,5", "3", "3,5", "4"],
      kunci: 1,
      pembahasan: "\\sqrt{\\frac{81}{16}} = \\frac{9}{4}. Kalikan \\frac{9}{4} \\times \\frac{4}{3} = 3. Kurangi \\frac{1}{2}: 3 - 0,5 = 2,5."
    }),
    mk({
      id: "V23-TIU-FRC-05", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Identitas Aljabar Pecahan",
      soal: "Jika x = \\frac{3}{5} dan y = \\frac{2}{5}, maka nilai dari \\frac{x^{2} - y^{2}}{x - y} adalah...",
      opsi: ["\\frac{1}{5}", "\\frac{2}{5}", "\\frac{3}{5}", "1", "\\frac{6}{5}"],
      kunci: 3,
      pembahasan: "Gunakan identitas selisih kuadrat x^{2} - y^{2} = (x - y)(x + y). Sehingga \\frac{(x-y)(x+y)}{x-y} = x + y = \\frac{3}{5} + \\frac{2}{5} = 1."
    }),
    mk({
      id: "V23-TIU-FRC-06", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Pangkat Pecahan & Akar",
      soal: "Nilai dari \\sqrt[3]{27} + \\frac{2^{4}}{4} adalah...",
      opsi: ["5", "6", "7", "8", "9"],
      kunci: 2,
      pembahasan: "\\sqrt[3]{27} = 3 dan \\frac{2^{4}}{4} = \\frac{16}{4} = 4. Jumlah keduanya adalah 3 + 4 = 7."
    }),

    /* === 3. CPNS & STAN — 4 SOAL DERET + SVG BUSUR LONCATAN (GAYA NO. 48–50) === */
    mk({
      id: "V23-TIU-SER-01", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Deret Kombinasi Huruf & Angka",
      soal: "Lanjutkan pola deret kombinasi huruf dan angka berikut: B, 5, G, 10, L, 15, Q, ...",
      opsi: ["18", "19", "20", "21", "22"],
      kunci: 2,
      pembahasan: "Larik huruf maju +5 posisi alfabet (B→G→L→Q), sedangkan larik angka bertambah +5 setiap langkah (5→10→15→20). Angka berikutnya adalah 20.",
      seriesArcs: { title: "Pola Loncatan Larik Huruf & Angka", items: ["B", "5", "G", "10", "L", "15", "Q", "20"], hops: ["+5", "+5", "+5", "+5", "+5", "+5"], step: 2, highlightIndex: 7 }
    }),
    mk({
      id: "V23-TIU-SER-02", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Deret Selisih Ganjil",
      soal: "Suku berikutnya dari deret 1, 1, 2, 5, 10, 17, 26, ... adalah...",
      opsi: ["34", "35", "36", "37", "39"],
      kunci: 3,
      pembahasan: "Selisih antar suku berturut-turut membentuk bilangan ganjil naik: +0? Tepatnya mulai dari 1→1 (+0), lalu +1, +3, +5, +7, +9, sehingga langkah berikutnya adalah +11 → 26 + 11 = 37.",
      seriesArcs: { title: "Diagram Busur Selisih Bertingkat", items: ["1", "1", "2", "5", "10", "17", "26", "37"], hops: ["+0", "+1", "+3", "+5", "+7", "+9", "+11"], step: 1, highlightIndex: 7 }
    }),
    mk({
      id: "V23-TIU-SER-03", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Deret Perkalian & Penjumlahan",
      soal: "Perhatikan pola deret: 12, 24, 18, 36, 30, ... Angka selanjutnya yang tepat adalah...",
      opsi: ["36", "42", "48", "54", "60"],
      kunci: 4,
      pembahasan: "Polanya bergantian antara dikali 2 (×2) dan dikurangi 6 (−6): 12×2=24, 24−6=18, 18×2=36, 36−6=30, maka berikutnya 30×2 = 60.",
      seriesArcs: { title: "Pola Operasi Bergantian (×2, −6)", items: ["12", "24", "18", "36", "30", "60"], hops: ["×2", "−6", "×2", "−6", "×2"], step: 1, highlightIndex: 5 }
    }),
    mk({
      id: "V23-TIU-SER-04", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Deret Penambahan Menurun",
      soal: "Tentukan dua angka berikutnya dari barisan: 4, 17, 29, 40, 50, 59, ...",
      opsi: ["67, 74", "66, 72", "68, 76", "67, 75", "65, 70"],
      kunci: 0,
      pembahasan: "Penambahan selalu menurun satu satuan: +13, +12, +11, +10, +9. Maka dua langkah berikutnya adalah +8 (59 + 8 = 67) dan +7 (67 + 7 = 74).",
      seriesArcs: { title: "Pola Penambahan Menurun", items: ["4", "17", "29", "40", "50", "59", "67", "74"], hops: ["+13", "+12", "+11", "+10", "+9", "+8", "+7"], step: 1, highlightIndex: 6 }
    }),

    /* === 4. CPNS & STAN — 4 SOAL ANALITIS POSISI DUDUK SVG (GAYA NO. 59–60) === */
    mk({
      id: "V23-TIU-SEA-01", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Analitis Posisi Duduk Meja",
      soal: "Enam peserta duduk mengelilingi meja persegi panjang: K(L) dan E(P) di sisi atas; I(L) dan G(P) di sisi kanan; J(L) dan F(L) di sisi bawah; H(P) dan L(L) di sisi kiri. Siapa saja yang duduk di sisi kanan?",
      seatingDiagram: {
        title: "Denah Meja Diskusi",
        positions: [
          { side: "top", label: "K(L)" }, { side: "top", label: "E(P)" },
          { side: "right", label: "I(L)", highlight: true }, { side: "right", label: "G(P)", highlight: true },
          { side: "bottom", label: "J(L)" }, { side: "bottom", label: "F(L)" },
          { side: "left", label: "H(P)" }, { side: "left", label: "L(L)" }
        ],
        legend: ["L = Laki-laki", "P = Perempuan"]
      },
      seatingInStem: false,
      opsi: ["I dan G", "K dan E", "H dan L", "J dan F", "E dan I"],
      kunci: 0,
      pembahasan: "Berdasarkan pemetaan denah meja persegi, sisi kanan ditempati oleh I (laki-laki) dan G (perempuan)."
    }),
    mk({
      id: "V23-TIU-SEA-02", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Komposisi Gender Posisi Duduk",
      soal: "Dari denah meja persegi yang sama (K(L), E(P) di atas; I(L), G(P) di kanan; J(L), F(L) di bawah; H(P), L(L) di kiri), seluruh peserta perempuan adalah...",
      seatingDiagram: {
        title: "Penandaan Peserta Perempuan (P)",
        positions: [
          { side: "top", label: "K(L)" }, { side: "top", label: "E(P)", highlight: true },
          { side: "right", label: "I(L)" }, { side: "right", label: "G(P)", highlight: true },
          { side: "bottom", label: "J(L)" }, { side: "bottom", label: "F(L)" },
          { side: "left", label: "H(P)", highlight: true }, { side: "left", label: "L(L)" }
        ],
        legend: ["L = Laki-laki", "P = Perempuan"]
      },
      opsi: ["E, G, dan H", "K, I, dan J", "E, F, dan L", "G, H, dan L", "K, E, dan G"],
      kunci: 0,
      pembahasan: "Peserta berlabel P (Perempuan) pada denah adalah E (sisi atas), G (sisi kanan), dan H (sisi kiri)."
    }),
    mk({
      id: "V23-TIU-SEA-03", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Posisi Berhadapan Meja Rapat",
      soal: "Empat pejabat duduk berhadapan: A di utara, B di timur, C di selatan, dan D di barat. Pejabat yang duduk berhadapan langsung dengan B adalah...",
      seatingDiagram: {
        title: "Arah Posisi Meja Rapat",
        positions: [
          { side: "top", label: "A (Utara)" },
          { side: "right", label: "B (Timur)", highlight: true },
          { side: "bottom", label: "C (Selatan)" },
          { side: "left", label: "D (Barat)", highlight: true }
        ],
        legend: ["Saling berhadapan:", "Utara ↔ Selatan", "Timur ↔ Barat"]
      },
      opsi: ["A", "C", "D", "A dan C", "Tidak ada"],
      kunci: 2,
      pembahasan: "Pada denah arah mata angin, sisi timur selalu berhadapan langsung dengan sisi barat, sehingga B berhadapan dengan D."
    }),
    mk({
      id: "V23-TIU-SEA-04", tracks: ["CPNS", "STAN"], subtes: "TIU", topik: "Antrean Meja Layanan",
      soal: "Jika pada sisi bawah duduk dua peserta laki-laki (J dan F) dan satu peserta pindah ke sisi atas bersama K dan E, berapa total peserta di sisi atas sekarang?",
      seatingDiagram: {
        title: "Simulasi Perpindahan Sisi Meja",
        positions: [
          { side: "top", label: "K(L)", highlight: true }, { side: "top", label: "E(P)", highlight: true },
          { side: "right", label: "I(L)" }, { side: "right", label: "G(P)" },
          { side: "bottom", label: "J(L)" },
          { side: "left", label: "H(P)" }, { side: "left", label: "L(L)" }
        ],
        legend: ["+1 pindah dari", "sisi bawah ke atas"]
      },
      opsi: ["1 orang", "2 orang", "3 orang", "4 orang", "5 orang"],
      kunci: 2,
      pembahasan: "Awalnya sisi atas berisi 2 orang (K dan E). Setelah ditambah 1 orang dari sisi bawah, total peserta di sisi atas menjadi 3 orang."
    }),

    /* === 5. CPNS TKP (+5 SOAL DENGAN TABEL POIN NILAI 1–5 OTOMATIS) === */
    mk({
      id: "V23-TKP-TBL-01", tracks: ["CPNS", "STAN"], subtes: "TKP", topik: "Adaptasi TIK & Keamanan Data", isBaru2026: true, ref: REF_TKP,
      soal: "Anda menerima email mirip pemberitahuan resmi instansi yang meminta kata sandi akun kerja untuk 'verifikasi darurat'. Langkah paling tepat adalah...",
      opsi: [
        "Tidak mengklik tautan, memverifikasi lewat kanal resmi TI/CSIRT, dan memperingatkan rekan unit secara proaktif.",
        "Mengabaikan email tersebut dan langsung menghapusnya dari kotak masuk.",
        "Menanyakan kebenaran email kepada rekan sekantor terlebih dahulu.",
        "Membuka tautan tanpa memasukkan kata sandi untuk melihat isinya.",
        "Memasukkan kata sandi karena takut akun terblokir."
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      pembahasan: "Tindakan terbaik mencerminkan literasi keamanan siber dan prinsip zero password sharing: tidak membuka tautan phishing, melaporkan ke CSIRT resmi, serta melindungi rekan satu tim."
    }),
    mk({
      id: "V23-TKP-TBL-02", tracks: ["CPNS", "STAN"], subtes: "TKP", topik: "Pelayanan Publik Inklusif", isBaru2026: true, ref: REF_TKP,
      soal: "Seorang pemohon penyandang disabilitas kesulitan menjangkau loket lantai dua karena lift sedang diperbaiki. Tindakan Anda adalah...",
      opsi: [
        "Segera turun melayani di meja aksesibel lantai dasar dan melaporkan perbaikan lift serta prosedur layanan darurat.",
        "Menemani pemohon di lantai dasar sambil memanggil petugas loket untuk mengambil berkasnya.",
        "Meminta pemohon menunggu di lobi hingga lift selesai diperbaiki.",
        "Menyarankan pemohon datang kembali keesokan hari bersama pendamping.",
        "Menjelaskan bahwa loket hanya beroperasi di lantai dua sesuai ketentuan."
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      pembahasan: "PermenPAN-RB tentang pelayanan inklusif mengutamakan keberlanjutan layanan dan kemudahan akses tanpa membebani penyandang disabilitas."
    }),
    mk({
      id: "V23-TKP-TBL-03", tracks: ["CPNS", "STAN"], subtes: "TKP", topik: "Jejaring Kerja & Kolaborasi", ref: REF_TKP,
      soal: "Dua unit kerja saling menyalahkan atas keterlambatan laporan bulanan gabungan. Sebagai koordinator, sikap Anda adalah...",
      opsi: [
        "Mengadakan pertemuan cepat berbasis data untuk menyepakati pembagian tugas, memperbaiki alur, dan menjaga jadwal bersama.",
        "Membantu menyelesaikan bagian yang tertunda tanpa memperpanjang perdebatan.",
        "Meminta masing-masing kepala unit membuat laporan penjelasan terpisah.",
        "Melaporkan kedua unit ke pimpinan agar diberikan teguran tertulis.",
        "Mengerjakan bagian unit sendiri saja agar tidak ikut disalahkan."
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      pembahasan: "Skor tertinggi diberikan pada koordinasi lintas unit berbasis solusi dan pencegahan sistemik (Whole of Government)."
    }),
    mk({
      id: "V23-TKP-TBL-04", tracks: ["CPNS", "STAN"], subtes: "TKP", topik: "Profesionalisme & Tenggat", ref: REF_TKP,
      soal: "Di tengah padatnya antrean warga, atasan meminta ringkasan data mendadak dalam 30 menit. Langkah paling tepat adalah...",
      opsi: [
        "Berkoordinasi dengan rekan untuk menjaga loket tetap jalan, menyusun ringkasan akurat sesuai prioritas, lalu menyampaikan tepat waktu.",
        "Meminta izin menutup sementara loket selama 15 menit demi menyelesaikan data.",
        "Menyelesaikan seluruh antrean terlebih dahulu baru mengerjakan permintaan atasan.",
        "Mengirimkan data lama tanpa pembaruan agar cepat selesai.",
        "Menolak permintaan atasan secara terbuka di depan antrean."
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      pembahasan: "Profesionalisme ASN menuntut manajemen prioritas cerdas sehingga layanan warga tetap berjalan sekaligus target pimpinan terpenuhi akurat."
    }),
    mk({
      id: "V23-TKP-TBL-05", tracks: ["CPNS", "STAN"], subtes: "TKP", topik: "Adaptasi TIK & Verifikasi AI", isBaru2026: true, ref: REF_TKP,
      soal: "Anda memanfaatkan ringkasan otomatis AI untuk menyusun draf telaah kebijakan. Sebelum dikirim ke pimpinan, tindakan paling tepat adalah...",
      opsi: [
        "Memverifikasi seluruh angka, sitasi pasal, dan substansi terhadap dokumen resmi serta memastikan tidak ada data rahasia diunggah.",
        "Membaca sekilas bagian kesimpulan lalu merapikan tata bahasa saja.",
        "Meminta rekan lain ikut mengecek tanpa mencocokkan regulasi asli.",
        "Mengirimkan langsung karena hasil AI biasanya sudah rapi.",
        "Menyertakan data internal sensitif ke AI publik agar hasilnya lebih akurat."
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      pembahasan: "Penggunaan AI di sektor publik wajib mengutamakan akurasi fakta hukum, tanggung jawab pegawai (human-in-the-loop), dan keamanan data sesuai UU PDP."
    }),

    /* === 6. 7 KEDINASAN, SNBT, SMP & SMA (+20 SOAL TABEL & PECAHAN) === */
    mk({
      id: "V23-STIS-TBL-01", tracks: ["KED_STIS"], subtes: "STAT", topik: "Tabel Frekuensi & Median", ref: REF_OER,
      soal: "Berdasarkan tabel frekuensi nilai ujian berikut, kelas median terletak pada interval...",
      table: { caption: "Distribusi Nilai Mahasiswa", headers: ["Interval Nilai", "Frekuensi"], rows: [["60–69", "6"], ["70–79", "14"], ["80–89", "12"], ["90–99", "8"]] },
      opsi: ["60–69", "70–79", "80–89", "90–99", "Tidak dapat ditentukan"], kunci: 1,
      pembahasan: "Total frekuensi N = 40. Letak median berada pada data ke-\\frac{40}{2} = 20. Frekuensi kumulatif 60–69 adalah 6, dan 70–79 mencapai 20. Maka median berada di kelas 70–79."
    }),
    mk({
      id: "V23-STIS-FRC-01", tracks: ["KED_STIS"], subtes: "MAT_STIS", topik: "Peluang Bersyarat Pecahan", ref: REF_OER,
      soal: "Jika P(A \\cap B) = \\frac{3}{10} dan P(B) = \\frac{3}{5}, maka nilai peluang bersyarat P(A|B) = \\frac{P(A \\cap B)}{P(B)} adalah...",
      opsi: ["\\frac{1}{4}", "\\frac{1}{2}", "\\frac{3}{4}", "\\frac{2}{5}", "\\frac{9}{50}"], kunci: 1,
      pembahasan: "Substitusikan ke pecahan bertingkat: P(A|B) = \\frac{\\frac{3}{10}}{\\frac{3}{5}} = \\frac{3}{10} \\times \\frac{5}{3} = \\frac{1}{2}."
    }),
    mk({
      id: "V23-STMKG-TBL-01", tracks: ["KED_STMKG"], subtes: "MKG", topik: "Tabel Profil Suhu Atmosfer", ref: REF_OER,
      soal: "Berdasarkan tabel pengamatan suhu berikut, rata-rata penurunan suhu (lapse rate) per 100 m adalah...",
      table: { caption: "Data Pengamatan Radiosonde", headers: ["Ketinggian (m)", "Suhu (°C)"], rows: [["0", "30,0"], ["1000", "23,5"], ["2000", "17,0"]] },
      opsi: ["0,50 °C", "0,60 °C", "0,65 °C", "0,80 °C", "1,00 °C"], kunci: 2,
      pembahasan: "Lapse rate = \\frac{30,0 - 23,5}{1000 / 100} = \\frac{6,5}{10} = 0,65 °C per 100 m."
    }),
    mk({
      id: "V23-STMKG-FRC-01", tracks: ["KED_STMKG"], subtes: "FIS_MKG", topik: "Rangkaian Paralel Resistor", ref: REF_OER,
      soal: "Dua resistor 6 Ω dan 3 Ω dipasang paralel. Hambatan pengganti R_{p} menggunakan \\frac{1}{R_{p}} = \\frac{1}{6} + \\frac{1}{3} adalah...",
      opsi: ["1 Ω", "2 Ω", "3 Ω", "4,5 Ω", "9 Ω"], kunci: 1,
      pembahasan: "\\frac{1}{R_{p}} = \\frac{1}{6} + \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}, sehingga R_{p} = 2 Ω."
    }),
    mk({
      id: "V23-SSN-TBL-01", tracks: ["KED_SSN"], subtes: "DISK", topik: "Tabel Kebenaran Gerbang XOR", ref: REF_OER,
      soal: "Berdasarkan tabel kebenaran logika berikut, kolom Output sesuai dengan gerbang logika...",
      table: { caption: "Tabel Kebenaran Dua Input", headers: ["A", "B", "Output"], rows: [["0", "0", "0"], ["0", "1", "1"], ["1", "0", "1"], ["1", "1", "0"]] },
      opsi: ["AND", "OR", "XOR", "NAND", "XNOR"], kunci: 2,
      pembahasan: "Output bernilai 1 hanya ketika kedua input berbeda nilai (0 dan 1 atau 1 dan 0), yang merupakan karakteristik gerbang XOR."
    }),
    mk({
      id: "V23-SSN-FRC-01", tracks: ["KED_SSN"], subtes: "KRIPTO", topik: "Ruang Kunci Sandi Caesar", ref: REF_OER,
      soal: "Jika sebuah pesan memiliki 26 kemungkinan pergeseran pada sandi Caesar, peluang menebak kunci secara acak tepat pada percobaan pertama adalah...",
      opsi: ["\\frac{1}{13}", "\\frac{1}{26}", "\\frac{2}{26}", "\\frac{1}{25}", "\\frac{1}{52}"], kunci: 1,
      pembahasan: "Peluang memilih 1 kunci benar dari 26 ruang kunci sama dengan \\frac{1}{26}."
    }),
    mk({
      id: "V23-HUB-TBL-01", tracks: ["KED_KEMENHUB"], subtes: "DARAT", topik: "Tabel Load Factor Armada", ref: REF_OER,
      soal: "Berdasarkan tabel operasional berikut, rute dengan tingkat keterisian (load factor) tertinggi adalah...",
      table: { caption: "Kinerja Angkutan Harian", headers: ["Rute", "Kapasitas", "Penumpang"], rows: [["Rute 1", "50", "40"], ["Rute 2", "60", "51"], ["Rute 3", "40", "30"], ["Rute 4", "80", "64"]] },
      opsi: ["Rute 1 (80%)", "Rute 2 (85%)", "Rute 3 (75%)", "Rute 4 (80%)", "Semua sama"], kunci: 1,
      pembahasan: "Rute 1 = \\frac{40}{50} = 80%, Rute 2 = \\frac{51}{60} = 85%, Rute 3 = \\frac{30}{40} = 75%, Rute 4 = \\frac{64}{80} = 80%. Tertinggi adalah Rute 2 (85%)."
    }),
    mk({
      id: "V23-HUB-FRC-01", tracks: ["KED_KEMENHUB"], subtes: "KA", topik: "Kecepatan Rata-Rata Lintas", ref: REF_OER,
      soal: "Sebuah kereta menempuh jarak 150 km dalam waktu \\frac{5}{2} jam. Kecepatan rata-rata kereta tersebut adalah...",
      opsi: ["50 km/jam", "60 km/jam", "65 km/jam", "70 km/jam", "75 km/jam"], kunci: 1,
      pembahasan: "v = \\frac{150}{\\frac{5}{2}} = 150 \\times \\frac{2}{5} = 60 km/jam."
    }),
    mk({
      id: "V23-IPDN-TBL-01", tracks: ["KED_IPDN"], subtes: "DESA", topik: "Tabel Alokasi Dana Desa", ref: REF_OER,
      soal: "Jika total Dana Desa sebesar Rp1,2 miliar dibagikan sesuai tabel berikut, nominal untuk bidang Pemberdayaan Masyarakat adalah...",
      table: { caption: "Komposisi Belanja APBDes", headers: ["Bidang", "Proporsi"], rows: [["Penyelenggaraan Pemdes", "30%"], ["Pembangunan Desa", "40%"], ["Pembinaan Kemasyarakatan", "10%"], ["Pemberdayaan Masyarakat", "20%"]] },
      opsi: ["Rp120 juta", "Rp180 juta", "Rp240 juta", "Rp360 juta", "Rp480 juta"], kunci: 2,
      pembahasan: "Pemberdayaan Masyarakat = \\frac{20}{100} \\times 1.200 juta = Rp240 juta."
    }),
    mk({
      id: "V23-STIN-SER-01", tracks: ["KED_STIN"], subtes: "INTEL", topik: "Dekoding Deret Bertingkat", ref: REF_OER,
      soal: "Tentukan angka berikutnya pada pola sandi intelijen: 3, 5, 9, 15, 23, ...",
      opsi: ["31", "33", "35", "37", "39"], kunci: 1,
      pembahasan: "Selisih antar suku membentuk deret genap naik: +2, +4, +6, +8. Langkah selanjutnya +10 sehingga 23 + 10 = 33.",
      seriesArcs: { title: "Pola Kode Angka Intelijen", items: ["3", "5", "9", "15", "23", "33"], hops: ["+2", "+4", "+6", "+8", "+10"], step: 1, highlightIndex: 5 }
    }),
    mk({
      id: "V23-PKP-TBL-01", tracks: ["KED_POLTEKPIN"], subtes: "PAS", topik: "Tabel Syarat 2/3 Masa Pidana", ref: REF_OER,
      soal: "Berdasarkan tabel vonis pidana berikut, narapidana manakah yang minimal masa 2/3 pidananya tepat 4 tahun (48 bulan)?",
      table: { caption: "Perhitungan Masa 2/3 Pidana (UU 22/2022)", headers: ["Kasus", "Vonis Total"], rows: [["Kasus A", "3 tahun (36 bln)"], ["Kasus B", "4,5 tahun (54 bln)"], ["Kasus C", "6 tahun (72 bln)"], ["Kasus D", "9 tahun (108 bln)"]] },
      opsi: ["Kasus A", "Kasus B", "Kasus C", "Kasus D", "Tidak ada"], kunci: 2,
      pembahasan: "\\frac{2}{3} \\times 72 bulan = 48 bulan (4 tahun). Maka yang tepat adalah Kasus C."
    }),
    mk({
      id: "V23-SNBT-TBL-01", tracks: ["SNBT"], subtes: "PM", topik: "Tabel Data Penjualan Toko", ref: REF_OER,
      soal: "Berdasarkan tabel penjualan berikut, persentase kenaikan penjualan dari Januari ke Maret adalah...",
      table: { caption: "Penjualan Buku Bulanan", headers: ["Bulan", "Unit Terjual"], rows: [["Januari", "80"], ["Februari", "95"], ["Maret", "120"]] },
      opsi: ["25%", "40%", "45%", "50%", "60%"], kunci: 3,
      pembahasan: "Persentase kenaikan = \\frac{120 - 80}{80} \\times 100% = \\frac{40}{80} \\times 100% = 50%."
    }),
    mk({
      id: "V23-SNBT-FRC-01", tracks: ["SNBT"], subtes: "PK", topik: "Pecahan Aljabar Kuantitatif", ref: REF_OER,
      soal: "Jika \\frac{a}{b} = \\frac{2}{3}, maka nilai dari \\frac{3a + 2b}{2a + b} adalah...",
      opsi: ["\\frac{12}{7}", "\\frac{6}{7}", "\\frac{9}{7}", "\\frac{10}{7}", "\\frac{8}{7}"], kunci: 0,
      pembahasan: "Substitusikan a = 2k dan b = 3k: \\frac{3(2k) + 2(3k)}{2(2k) + 3k} = \\frac{12k}{7k} = \\frac{12}{7}."
    }),
    mk({
      id: "V23-SNBT-SER-01", tracks: ["SNBT"], subtes: "PU", topik: "Pola Deret Bilangan", ref: REF_OER,
      soal: "Perhatikan pola bilangan: 2, 6, 12, 20, 30, ... Bilangan selanjutnya adalah...",
      opsi: ["38", "40", "42", "44", "48"], kunci: 2,
      pembahasan: "Selisih antar suku berturut-turut: +4, +6, +8, +10, sehingga selanjutnya +12 → 30 + 12 = 42.",
      seriesArcs: { title: "Pola Bilangan Persegi Panjang", items: ["2", "6", "12", "20", "30", "42"], hops: ["+4", "+6", "+8", "+10", "+12"], step: 1, highlightIndex: 5 }
    }),
    mk({
      id: "V23-SMP-TBL-01", tracks: ["SMP"], subtes: "Matematika", topik: "Tabel Proporsi SMP", ref: REF_OER,
      soal: "Berdasarkan tabel berikut, jika nilai x dan y berbanding lurus, maka nilai k adalah...",
      table: { caption: "Pasangan Nilai Senilai", headers: ["x", "2", "5", "8"], rows: [["y", "6", "15", "k"]] },
      opsi: ["18", "20", "22", "24", "28"], kunci: 3,
      pembahasan: "Rasio konstan \\frac{y}{x} = \\frac{6}{2} = 3. Maka k = 3 \\times 8 = 24."
    }),
    mk({
      id: "V23-SMP-FRC-01", tracks: ["SMP"], subtes: "Matematika", topik: "Penjumlahan Pecahan Beda Penyebut", ref: REF_OER,
      soal: "Hasil dari \\frac{2}{3} + \\frac{3}{4} adalah...",
      opsi: ["\\frac{5}{7}", "\\frac{17}{12}", "\\frac{11}{12}", "\\frac{13}{12}", "\\frac{6}{7}"], kunci: 1,
      pembahasan: "Samakan penyebut ke KPK(3, 4) = 12: \\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12}."
    }),
    mk({
      id: "V23-SMA-TBL-01", tracks: ["SMA"], subtes: "Fisika", topik: "Tabel Hukum Ohm SMA", ref: REF_OER,
      soal: "Dari tabel hasil percobaan Hukum Ohm berikut, besar hambatan listrik R adalah...",
      table: { caption: "Data Tegangan & Kuat Arus", headers: ["Tegangan V (Volt)", "Arus I (Ampere)"], rows: [["6", "0,5"], ["12", "1,0"], ["18", "1,5"]] },
      opsi: ["6 Ω", "9 Ω", "12 Ω", "18 Ω", "24 Ω"], kunci: 2,
      pembahasan: "Hukum Ohm: R = \\frac{V}{I} = \\frac{12}{1,0} = 12 Ω."
    }),
    mk({
      id: "V23-SMA-FRC-01", tracks: ["SMA"], subtes: "Matematika", topik: "Rasionalisasi Pecahan Akar", ref: REF_OER,
      soal: "Bentuk rasional dari \\frac{6}{\\sqrt{3}} adalah...",
      opsi: ["\\sqrt{3}", "2\\sqrt{3}", "3\\sqrt{3}", "6\\sqrt{3}", "2"], kunci: 1,
      pembahasan: "Kalikan pembilang dan penyebut dengan \\sqrt{3}: \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}."
    }),
    mk({
      id: "V23-SMA-FRC-02", tracks: ["SMA"], subtes: "Matematika", topik: "Limit Pecahan Aljabar", ref: REF_OER,
      soal: "Nilai dari \\frac{x^{2} - 9}{x - 3} saat x mendekati 3 adalah...",
      opsi: ["0", "3", "6", "9", "Tak hingga"], kunci: 2,
      pembahasan: "Faktorkan pembilang: \\frac{(x-3)(x+3)}{x-3} = x + 3. Saat x mendekati 3, nilainya 3 + 3 = 6."
    }),
    mk({
      id: "V23-SD-FRC-01", tracks: ["SD"], subtes: "Matematika", topik: "Pecahan Senilai SD", ref: REF_OER,
      soal: "Pecahan yang senilai dengan \\frac{1}{2} adalah...",
      opsi: ["\\frac{2}{4}", "\\frac{2}{3}", "\\frac{3}{4}", "\\frac{1}{3}"], kunci: 0,
      pembahasan: "Kalikan pembilang dan penyebut dengan 2: \\frac{1 \\times 2}{2 \\times 2} = \\frac{2}{4}."
    })
  ];

  function pushUnique(arr, items) {
    if (!Array.isArray(arr) || !Array.isArray(items)) return 0;
    const seen = new Set(arr.map(q => q && q.id));
    let n = 0;
    for (const q of items) {
      if (q && q.id && !seen.has(q.id)) {
        arr.unshift(q);
        seen.add(q.id);
        n++;
      }
    }
    return n;
  }

  function injectAll() {
    let added = 0;
    try {
      const cpns = RICH_QUESTIONS.filter(q => q.tracks.includes("CPNS"));
      const stan = RICH_QUESTIONS.filter(q => q.tracks.includes("STAN"));
      const snbt = RICH_QUESTIONS.filter(q => q.tracks.includes("SNBT"));
      const smp = RICH_QUESTIONS.filter(q => q.tracks.includes("SMP"));
      const sma = RICH_QUESTIONS.filter(q => q.tracks.includes("SMA"));

      if (typeof STATIC_QUESTIONS !== "undefined") {
        // Put unique rich items at front so learners encounter tables/fractions right away!
        const cpnsStan = RICH_QUESTIONS.filter(q => q.tracks.includes("CPNS") || q.tracks.includes("STAN"));
        added += pushUnique(STATIC_QUESTIONS, cpnsStan);
      }
      if (typeof SNBT_QUESTIONS !== "undefined") added += pushUnique(SNBT_QUESTIONS, snbt);
      if (global.ABB_SMPSMA_DATA) {
        added += pushUnique(global.ABB_SMPSMA_DATA.SMP_CURATED_QUESTIONS, smp);
        added += pushUnique(global.ABB_SMPSMA_DATA.SMA_CURATED_QUESTIONS, sma);
      }
      if (global.KEDINASAN_QUESTIONS_BY_SLUG) {
        const map = { ipdn: "KED_IPDN", stis: "KED_STIS", stmkg: "KED_STMKG", ssn: "KED_SSN", stin: "KED_STIN", kemenhub: "KED_KEMENHUB", poltekpin: "KED_POLTEKPIN" };
        Object.entries(map).forEach(([slug, key]) => {
          const arr = global.KEDINASAN_QUESTIONS_BY_SLUG[slug];
          const subset = RICH_QUESTIONS.filter(q => q.tracks.includes(key));
          if (Array.isArray(arr) && subset.length) added += pushUnique(arr, subset);
        });
      }
      if (typeof app !== "undefined" && app) {
        if (Array.isArray(app.cpnsPool)) pushUnique(app.cpnsPool, cpns);
        if (Array.isArray(app.stanPool)) pushUnique(app.stanPool, stan);
        if (Array.isArray(app.snbtPool)) pushUnique(app.snbtPool, snbt);
      }
    } catch (_) {}
    return added;
  }

  global.ABB_RICH_BANK_V23 = {
    COUNT: RICH_QUESTIONS.length,
    QUESTIONS: RICH_QUESTIONS,
    injectAll
  };

  if (typeof document !== "undefined") {
    injectAll();
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectAll);
  }
})(typeof window !== "undefined" ? window : globalThis);
