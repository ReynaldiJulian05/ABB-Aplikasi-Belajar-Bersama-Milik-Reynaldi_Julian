/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/04-library-stan.js */
/* ============================================================================
   3. DATA DEEP-DIVE PERPUSTAKAAN (BEDAH PASAL, LKS INTERAKTIF, VIDEO YOUTUBE,
      DAN KAMUS KONSEP DASAR UNTUK KOTAK "MATERI & BAHAN CATATAN BUKU")
   ============================================================================ */
const CONCEPT_LIBRARY = {
  "Pilar Negara": {
    dasar: "Pilar Negara mencakup empat konsensus dasar bernegara: Pancasila (dasar negara & ideologi terbuka), UUD NRI Tahun 1945 (konstitusi tertulis tertinggi), NKRI (negara kesatuan desentralistik), dan Bhinneka Tunggal Ika. Pahami pembagian kewenangan lembaga negara (DPR, DPD, Presiden, MA, MK, BPK) serta pasal keuangan negara (Pasal 23–23E).",
    catatan: "Selalu hubungkan soal dengan hierarki aturan (UUD 1945 > Tap MPR > UU/Perppu > PP > Perpres > Perda) dan pasal spesifik UUD 1945."
  },
  "Nasionalisme": {
    dasar: "Nasionalisme Indonesia adalah nasionalisme kewarganegaraan (civic nationalism) yang berlandaskan Pancasila: mencintai tanah air, menjaga persatuan dalam keberagaman, serta menolak sikap chauvinisme (mengagungkan bangsa sendiri sambil merendahkan bangsa lain).",
    catatan: "Tonggak sejarah wajib hafal: 1908 Boedi Oetomo, 1912 Indische Partij, 1928 Sumpah Pemuda, 1945 BPUPKI/PPKI & Proklamasi, 1955 KAA Bandung, 1967 ASEAN."
  },
  "Integritas": {
    dasar: "Integritas adalah keselarasan antara pikiran, ucapan, dan tindakan dengan nilai moral & hukum. KPK merumuskan 9 nilai antikorupsi: Nilai Inti (Jujur, Disiplin, Tanggung Jawab), Nilai Sikap (Adil, Berani, Peduli), dan Etos Kerja (Kerja Keras, Mandiri, Sederhana).",
    catatan: "Bedakan Suap (kesepakatan dua pihak), Pemerasan (pejabat memaksa/meminta), dan Gratifikasi (pemberian terkait jabatan, wajib lapor KPK maks. 30 hari kerja)."
  },
  "Bela Negara": {
    dasar: "Bela Negara adalah tekad, sikap, dan perilaku warga negara menjaga kedaulatan dan keselamatan bangsa (Pasal 27 ayat 3 & Pasal 30 UUD 1945). Menurut UU No. 23 Tahun 2019, ada 4 jalur Bela Negara termasuk 'Pengabdian sesuai profesi' (bagi insan keuangan: menjaga ketahanan fiskal & APBN).",
    catatan: "Pasal 30 ayat (2) Sishankamrata: TNI & Polri = Kekuatan Utama; Rakyat = Kekuatan Pendukung."
  },
  "Bahasa Negara": {
    dasar: "Bahasa Indonesia sebagai Bahasa Negara (Pasal 36 UUD 1945) diuji lewat kaidah EYD Edisi V (kata baku, huruf kapital, tanda baca, peluluhan meN-), kalimat efektif (hemat, paralel, tanpa konjungsi ganda), serta penentuan ide pokok paragraf.",
    catatan: "Hindari konjungsi ganda ('Walaupun..., namun...'), pisahkan kata depan tempat ('di kota'), dan hafalkan kata baku: risiko, teknis, praktik, analisis, kuitansi, standardisasi, izin, zaman, sekadar."
  },
  "TIU_VERBAL": {
    dasar: "TIU Verbal menguji ketepatan makna kata (sinonim/antonim), kesepadanan relasi (analogi), logika deduktif (silogisme), dan penalaran analitis (urutan/jadwal). Aturan emas silogisme: jangan menambah asumsi di luar premis!",
    catatan: "Hukum inti: Modus Ponens (p=>q, p ∴ q), Modus Tollens (p=>q, ~q ∴ ~p), Kontraposisi (p=>q ≡ ~q=>~p), Ingkaran 'Semua A adalah B' ≡ 'Sebagian A bukan B'."
  },
  "TIU_NUMERIK": {
    dasar: "TIU Numerik menilai kecepatan berhitung, pola deret, perbandingan kuantitatif (X vs Y), serta soal cerita (perbandingan senilai/berbalik nilai, JKW, diskon, umur). Kunci utamanya bukan menghitung panjang, melainkan mengenali identitas aljabar & pecahan istimewa.",
    catatan: "Identitas wajib: a² - b² = (a-b)(a+b); Pecahan istimewa: 12,5%=1/8, 37,5%=3/8, 16⅔%=1/6; Berbalik nilai: P1×W1 = P2×W2; Berpapasan: S/(v1+v2)."
  },
  "TIU_FIGURAL": {
    dasar: "TIU Figural mengukur penalaran spasial melalui pola perubahan gambar (serial, analogi, ketidaksamaan). Pecah gambar menjadi elemen-elemen terpisah: bentuk luar, elemen dalam, jumlah sisi/titik, warna/arsiran, rotasi (45°/90°), dan pencerminan.",
    catatan: "Amati satu elemen saja dari kotak 1 → 2 → 3 untuk mengeliminasi 3–4 opsi salah secara instan."
  },
  "TKP": {
    dasar: "Tes Karakteristik Pribadi (TKP) tidak memiliki jawaban bernilai 0 jika dijawab (skala 1–5). Semua 6 aspek resmi (Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti Radikalisme) mengacu pada nilai dasar ASN BerAKHLAK.",
    catatan: "Rumus Opsi Skor 5: Proaktif + Solutif + Empatik + Patuh SOP/Hukum + Menjaga Persatuan & Keamanan Data. Hindari opsi pasif, menyalahkan orang lain, atau melanggar aturan."
  },
  "TPA": {
    dasar: "Tes Potensi Akademik (TPA) Seleksi Lanjutan I PKN STAN memiliki bobot akhir 42% dan menguji penalaran verbal akademik, kuantitatif tingkat lanjut (aljabar, statistika, peluang, geometri, deret), dan analitis dengan tekanan waktu tinggi.",
    catatan: "Gunakan trik substitusi/eliminasi, rata-rata harmonik 2v1v2/(v1+v2) untuk kecepatan pulang-pergi, dan pahami kosakata serapan ekonomi/ilmiah KBBI."
  },
  "TBI": {
    dasar: "Tes Bahasa Inggris (TBI) Seleksi Lanjutan I PKN STAN berbobot akhir 28% dan mengikuti format TOEFL/TOEIC: Structure (tenses, inversion, subjunctive, conditional, concord, parallel), Written Expression (error recognition), dan Reading Comprehension.",
    catatan: "Cek cepat Structure: (1) Cari Subject & Verb utama dulu, (2) Waspadai Negative Inversion (Not only/Hardly/Rarely + Aux + S + V), (3) Subjunctive (insist/urge/recommend that + V1/be)."
  }
};

const BEDAH_PASAL_DATA = [
  {
    pasal: "Pasal 1 ayat (1), (2), dan (3) UUD NRI Tahun 1945",
    bunyi: "(1) Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik. (2) Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar. (3) Negara Indonesia adalah negara hukum.",
    arti: "Indonesia adalah satu negara utuh (bukan negara bagian/serikat), dipimpin kepala negara yang dipilih rakyat (bukan raja turun-temurun), kekuasaan tertinggi ada di rakyat yang diatur lewat UUD, dan segala tindakan pemerintah wajib tunduk pada hukum.",
    latar: "Ayat (2) dan (3) dipertegas saat Amandemen III (2001) agar kedaulatan rakyat tidak lagi dimonopoli satu lembaga (MPR) dan prinsip negara hukum (rechtsstaat) masuk langsung ke batang tubuh, bukan hanya di bagian Penjelasan.",
    contoh: "Sering muncul dalam soal TWK tentang pergeseran supremasi MPR menjadi supremasi konstitusi pasca-amandemen serta ciri negara hukum Indonesia."
  },
  {
    pasal: "Pasal 23 ayat (1), (2), dan (3) UUD NRI Tahun 1945",
    bunyi: "(1) APBN sebagai wujud dari pengelolaan keuangan negara ditetapkan setiap tahun dengan undang-undang dan dilaksanakan secara terbuka dan bertanggung jawab untuk sebesar-besarnya kemakmuran rakyat. (3) Apabila DPR tidak menyetujui RAPBN yang diusulkan Presiden, Pemerintah menjalankan APBN tahun yang lalu.",
    arti: "Uang belanja dan pendapatan negara setiap tahun wajib disetujui bersama Presiden dan DPR dalam bentuk UU agar transparan. Jika DPR menolak usulan RAPBN baru, pemerintahan tidak boleh macet sehingga sementara memakai pagu APBN tahun sebelumnya.",
    latar: "Merupakan pasal jantung PKN STAN/Kementerian Keuangan untuk menjamin hak bujet DPR sekaligus menjaga keberlangsungan layanan publik (anti-shutdown pemerintahan).",
    contoh: "Langganan soal TWK PKN STAN: 'Apa tindakan konstitusional pemerintah apabila RAPBN tidak disetujui DPR?' → Menjalankan APBN tahun yang lalu."
  },
  {
    pasal: "Pasal 23A UUD NRI Tahun 1945",
    bunyi: "Pajak dan pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan undang-undang.",
    arti: "Pemerintah tidak boleh memungut pajak atau pungutan wajib apa pun dari rakyat hanya bermodal keputusan menteri atau peraturan daerah tanpa dasar Undang-Undang yang disetujui wakil rakyat (DPR).",
    latar: "Mewujudkan asas demokrasi fiskal 'No Taxation Without Representation' untuk melindungi warga negara dari pungutan sewenang-wenang.",
    contoh: "Muncul pada soal landasan konstitusional perpajakan nasional dan perbedaan pajak dengan retribusi/pungutan tidak sah."
  },
  {
    pasal: "Pasal 23E ayat (1) dan (2) UUD NRI Tahun 1945",
    bunyi: "(1) Untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan yang bebas dan mandiri. (2) Hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD, sesuai dengan kewenangannya.",
    arti: "Harus ada satu lembaga auditor eksternal independen (BPK) yang tidak berada di bawah Presiden agar objektif memeriksa APBN/APBD, lalu laporannya diserahkan ke lembaga perwakilan rakyat.",
    latar: "Memperkuat akuntabilitas keuangan negara melalui audit eksternal independen yang sejajar dengan Presiden dan DPR.",
    contoh: "Jebakan klasik soal TWK: Laporan hasil pemeriksaan BPK diserahkan ke DPR, DPD, dan DPRD—BUKAN kepada Presiden atau Menteri Keuangan."
  },
  {
    pasal: "Pasal 24C ayat (1) UUD NRI Tahun 1945",
    bunyi: "Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD, memutus pembubaran partai politik, dan memutus perselisihan tentang hasil pemilihan umum.",
    arti: "MK adalah 'pengawal konstitusi' dengan 4 kewenangan utama (uji UU terhadap UUD, sengketa lembaga negara, pembubaran parpol, sengketa hasil pemilu) plus 1 kewajiban (memutus pendapat DPR soal pemakzulan Presiden).",
    latar: "Dibentuk pada Amandemen III (2001) agar tidak ada Undang-Undang buatan DPR & Presiden yang melanggar hak konstitusional rakyat di UUD 1945.",
    contoh: "Bedakan selalu: Uji UU terhadap UUD = MK; Uji Peraturan di bawah UU (PP/Perpres/Perda) terhadap UU = Mahkamah Agung (Pasal 24A)."
  },
  {
    pasal: "Pasal 27 ayat (3) & Pasal 30 ayat (1)–(2) UUD NRI Tahun 1945",
    bunyi: "Pasal 27(3): Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Pasal 30(2): Usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.",
    arti: "Membela negara adalah hak sekaligus kewajiban seluruh warga (bukan cuma tentara). Dalam sistem Sishankamrata, TNI & Polri menjadi garda utama, sementara rakyat menjadi kekuatan pendukung.",
    latar: "Menegaskan konsep bela negara menyeluruh yang tidak hanya bersifat militer, tetapi juga nonmiliter (ekonomi, fiskal, budaya, digital) sesuai profesi masing-masing.",
    contoh: "Soal TWK Bela Negara: menjaga ketahanan fiskal, mencegah penyelundupan, dan memerangi hoaks adalah bentuk bela negara sesuai profesi."
  },
  {
    pasal: "Pasal 28I ayat (1) UUD NRI Tahun 1945",
    bunyi: "Hak untuk hidup, hak untuk tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak untuk diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut adalah hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun.",
    arti: "Ada 7 hak paling mendasar (non-derogable rights) yang bahkan dalam keadaan darurat perang sekali pun tidak boleh dicabut oleh negara.",
    latar: "Hasil Amandemen II (2000) untuk menjamin perlindungan HAM yang kuat pasca-reformasi agar tidak terulang pelanggaran HAM berat.",
    contoh: "Jebakan soal: Hak memperoleh pendidikan atau hak berkumpul adalah HAM, tetapi TIDAK masuk daftar 7 hak non-derogable Pasal 28I ayat (1)."
  },
  {
    pasal: "Pasal 33 ayat (1)–(4) UUD NRI Tahun 1945",
    bunyi: "(1) Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan. (2) Cabang-cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara. (3) Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat.",
    arti: "Ekonomi Indonesia berorientasi kesejahteraan bersama (bukan monopoli segelintir pihak). Sumber daya alam dan sektor vital (listrik, air, energi) dikelola/diatur negara demi kemakmuran rakyat.",
    latar: "Dirumuskan oleh Mohammad Hatta sebagai fondasi demokrasi ekonomi Pancasila yang menolak kapitalisme liar maupun etatisme ekstrem.",
    contoh: "Sering diuji dalam kasus kebijakan subsidi, pengelolaan BUMN, hilirisasi sumber daya alam, dan perlindungan UMKM."
  }
];

const LKS1_ITEMS = [
  { q: "Pajak dan pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan undang-undang.", ans: "Pasal 23A" },
  { q: "Apabila DPR tidak menyetujui RAPBN yang diusulkan Presiden, Pemerintah menjalankan APBN tahun yang lalu.", ans: "Pasal 23 ayat (3)" },
  { q: "Hasil pemeriksaan pengelolaan keuangan negara oleh BPK diserahkan kepada DPR, DPD, dan DPRD.", ans: "Pasal 23E ayat (2)" },
  { q: "Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD dan memutus perselisihan hasil pemilu.", ans: "Pasal 24C ayat (1)" },
  { q: "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.", ans: "Pasal 27 ayat (3)" },
  { q: "Bahasa Negara ialah Bahasa Indonesia.", ans: "Pasal 36" }
];

const LKS2_ITEMS = [
  { level: "Mudah", prompt: "4, 9, 14, 19, 24, ___", ans: "29", explain: "Deret aritmatika sederhana: selalu bertambah +5 di setiap suku (24 + 5 = 29)." },
  { level: "Sedang", prompt: "3, 7, 13, 21, 31, ___", ans: "43", explain: "Deret bertingkat: selisihnya +4, +6, +8, +10, maka berikutnya +12 (31 + 12 = 43)." },
  { level: "Sedang", prompt: "10, 50, 15, 45, 20, 40, 25, ___", ans: "35", explain: "Deret larik ganda (lompat 1 suku): larik genap 50, 45, 40 selalu berkurang -5 (40 - 5 = 35)." },
  { level: "HOTS", prompt: "2, 5, 11, 23, 47, ___", ans: "95", explain: "Pola kombinasi (×2 + 1): 2×2+1=5, 5×2+1=11, ..., 47×2+1 = 95." }
];

const LKS3_ITEMS = [
  {
    aspek: "Pelayanan Publik",
    kasus: "Seorang ibu lanjut usia kebingungan saat antre layanan pajak dan tidak memiliki aplikasi antrean daring, sementara loket sangat ramai.",
    opsi: [
      { text: "Menyambut ramah, mengarahkan ke jalur prioritas lansia, dan membantu pengisian sesuai SOP.", skor: 5, ket: "SKOR 5: Empatik + solutif langsung + tetap tertib SOP jalur prioritas." },
      { text: "Langsung mendahulukannya di loket reguler tanpa penjelasan ke antrean lain.", skor: 3, ket: "SKOR 3: Niat baik membantu, tapi berpotensi memicu konflik dengan antrean lain karena melewati prosedur." },
      { text: "Memintanya pulang dulu dan mendaftar antrean daring dibantu anaknya.", skor: 1, ket: "SKOR 1: Tidak empatik dan menghambat hak layanan kelompok rentan." }
    ]
  },
  {
    aspek: "Teknologi Informasi & Komunikasi (TIK)",
    kasus: "Rekan senior kesulitan mengunggah laporan ke sistem digital baru dan memberikan kata sandi akunnya agar Anda yang mengunggahkannya.",
    opsi: [
      { text: "Menolak menerima kata sandinya demi keamanan data, lalu mendampinginya mengunggah sendiri langkah demi langkah.", skor: 5, ket: "SKOR 5: Menjaga keamanan informasi SPBE sekaligus memberdayakan rekan kerja." },
      { text: "Membantu mengunggahkannya kali ini saja menggunakan akunnya lalu menyuruhnya ganti password.", skor: 2, ket: "SKOR 2: Tetap melanggar prinsip kerahasiaan kredensial dan akuntabilitas jejak audit." },
      { text: "Menolak membantu sama sekali karena itu bukan tugas Anda.", skor: 1, ket: "SKOR 1: Tidak kolaboratif dan abai terhadap kinerja tim." }
    ]
  },
  {
    aspek: "Anti Radikalisme",
    kasus: "Di grup percakapan alumni, seseorang rutin menyebarkan video yang menghasut kebencian terhadap golongan lain dan menolak Pancasila.",
    opsi: [
      { text: "Mengingatkan secara santun & objektif tentang persatuan, meminta admin menghapus konten, dan melaporkannya ke kanal pengaduan resmi.", skor: 5, ket: "SKOR 5: Tegas menolak ekstremisme, komunikatif, dan menempuh jalur hukum/resmi." },
      { text: "Diam saja dan langsung keluar dari grup agar tidak ikut campur.", skor: 3, ket: "SKOR 3: Aman secara pribadi, tetapi pasif membiarkan propaganda radikal terus menyebar." },
      { text: "Membalasnya dengan makian kasar dan ancaman di dalam grup.", skor: 1, ket: "SKOR 1: Memicu konflik baru dan tidak mencerminkan etika aparatur negara." }
    ]
  }
];

const VIDEO_RESOURCES = [
  {
    subtes: "TWK",
    judul: "Bedah Tuntas TWK Penalaran UUD 1945, Pancasila & Bela Negara (SKD Kedinasan)",
    channel: "Privat Al Faiz",
    channelUrl: "https://www.youtube.com/@PrivatAlFaiz",
    searchUrl: "https://www.youtube.com/results?search_query=Privat+Al+Faiz+TWK+SKD+UUD+1945+PKN+STAN",
    embedHint: "Ketik atau tempel link video TWK favoritmu di Pemutar Kustom di atas, atau klik tombol YouTube di bawah untuk menonton langsung di channel Privat Al Faiz."
  },
  {
    subtes: "TWK",
    judul: "Pembahasan Soal TWK Integritas, Nasionalisme & Bahasa Negara (EYD V)",
    channel: "Viracun",
    channelUrl: "https://www.youtube.com/@Viracun",
    searchUrl: "https://www.youtube.com/results?search_query=Viracun+TWK+Integritas+Nasionalisme+Bahasa+Indonesia+SKD",
    embedHint: "Fokus pada studi kasus integritas, pilar negara, dan kalimat efektif standar CAT BKN."
  },
  {
    subtes: "TIU",
    judul: "Trik Cepat TIU Numerik: Deret Angka, Perbandingan & Soal Cerita",
    channel: "Sang Tutor",
    channelUrl: "https://www.youtube.com/@SangTutor",
    searchUrl: "https://www.youtube.com/results?search_query=Sang+Tutor+TIU+Deret+Angka+Perbandingan+SKD+Kedinasan",
    embedHint: "Pelajari cara menghitung pecahan istimewa, deret larik ganda, dan perbandingan berbalik nilai dalam < 45 detik."
  },
  {
    subtes: "TIU",
    judul: "Kupas Tuntas TIU Silogisme, Penalaran Analitis & Figural CAT BKN",
    channel: "Privat Al Faiz",
    channelUrl: "https://www.youtube.com/@PrivatAlFaiz",
    searchUrl: "https://www.youtube.com/results?search_query=Privat+Al+Faiz+TIU+Silogisme+Figural+SKD",
    embedHint: "Cocok untuk pemula otodidak yang sering tertukar antara Modus Tollens dan kesesatan berpikir."
  },
  {
    subtes: "TKP",
    judul: "Cara Cepat Memilih Jawaban Skor 5 TKP (6 Aspek Resmi ASN BerAKHLAK)",
    channel: "Fandi AP",
    channelUrl: "https://www.youtube.com/@FandiAP",
    searchUrl: "https://www.youtube.com/results?search_query=Fandi+AP+TKP+SKD+Anti+Radikalisme+Pelayanan+Publik",
    embedHint: "Strategi membaca cepat soal narasi panjang TKP dan membedakan opsi poin 5 vs jebakan poin 4."
  },
  {
    subtes: "INFO",
    judul: "Panduan Resmi Alur SPMB PKN STAN & Simulasi CAT BKN",
    channel: "PKN STAN Official & BKN Official",
    channelUrl: "https://www.youtube.com/@pknstan",
    searchUrl: "https://www.youtube.com/results?search_query=PKN+STAN+Official+SPMB+CAT+BKN",
    embedHint: "Sumber resmi informasi tahapan seleksi, ketentuan berkas, serta pengenalan antarmuka CAT BKN."
  }
];




