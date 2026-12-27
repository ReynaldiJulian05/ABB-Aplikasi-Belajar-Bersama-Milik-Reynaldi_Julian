/* ABB — Aplikasi Belajar Bersama v15.1 (Modular + PWA) | by Reynaldi Julian | src/js/20-smp-sma-data.js */
/* ============================================================================
   BANK SOAL KURIKULUM MERDEKA LENGKAP:
   - SMP (Fase D: Kelas 7, 8, 9) -> 6 Mapel (Matematika, IPA, B. Indonesia, B. Inggris, IPS, Pendidikan Pancasila)
   - SMA (Fase E: Kelas 10; Fase F: Kelas 11–12) -> 11 Mapel (Matematika, Fisika, Kimia, Biologi,
     B. Indonesia, B. Inggris, Ekonomi, Sejarah, Geografi, Sosiologi, Pendidikan Pancasila)
   - Procedural Offline Generator (SmpSmaGenerator) untuk latihan tanpa batas 100% offline
   - Ekspansi soal HOTS segar untuk PKN STAN & UTBK-SNBT
   ============================================================================ */
(function initSmpSmaDataAndGenerators(global) {
  "use strict";

  const SMP_SUBJECTS = [
    "Matematika",
    "IPA",
    "Bahasa Indonesia",
    "Bahasa Inggris",
    "IPS",
    "Pendidikan Pancasila"
  ];

  const SMA_SUBJECTS = [
    "Matematika",
    "Fisika",
    "Kimia",
    "Biologi",
    "Bahasa Indonesia",
    "Bahasa Inggris",
    "Ekonomi",
    "Sejarah",
    "Geografi",
    "Sosiologi",
    "Pendidikan Pancasila"
  ];

  const SMPSMA_GRADE_META = {
    7:  { jenjang: "SMP", kelas: 7,  fase: "D", usia: "12–13 tahun", storageKey: "progress_smp_k7",  color: "#059669", opsiCount: 4, subjects: SMP_SUBJECTS, desc: "Transisi Kurikulum Merdeka Fase D: bilangan bulat & aljabar dasar, zat & ekosistem, teks deskripsi/narasi, IPS interaksi sosial, dan perumusan Pancasila." },
    8:  { jenjang: "SMP", kelas: 8,  fase: "D", usia: "13–14 tahun", storageKey: "progress_smp_k8",  color: "#0d9488", opsiCount: 4, subjects: SMP_SUBJECTS, desc: "Penguatan penalaran Fase D: Pythagoras, SPLDV, gaya & usaha, struktur teks eksplanasi, recount/narrative English, mobilitas sosial, dan UUD 1945." },
    9:  { jenjang: "SMP", kelas: 9,  fase: "D", usia: "14–15 tahun", storageKey: "progress_smp_k9",  color: "#047857", opsiCount: 4, subjects: SMP_SUBJECTS, desc: "Pemantapan akhir SMP: fungsi kuadrat & bangun ruang lengkung, listrik & pewarisan sifat, teks tanggapan/pidato, globalisasi, dan kedaulatan NKRI." },
    10: { jenjang: "SMA", kelas: 10, fase: "E", usia: "15–16 tahun", storageKey: "progress_sma_k10", color: "#7c3aed", opsiCount: 5, subjects: SMA_SUBJECTS, desc: "Fondasi Fase E SMA (11 mapel lengkap): eksponen/trigonometri, gerak & pengukuran, struktur atom, keanekaragaman hayati, kelangkaan ekonomi, sejarah, geografi, sosiologi, dan Pancasila." },
    11: { jenjang: "SMA", kelas: 11, fase: "F", usia: "16–17 tahun", storageKey: "progress_sma_k11", color: "#6d28d9", opsiCount: 5, subjects: SMA_SUBJECTS, desc: "Pendalaman Fase F SMA: matriks & turunan, fluida/termodinamika, laju reaksi & larutan, sistem organ, pendapatan nasional, pergerakan nasional, dinamika penduduk, dan demokrasi." },
    12: { jenjang: "SMA", kelas: 12, fase: "F", usia: "17–18 tahun", storageKey: "progress_sma_k12", color: "#5b21b6", opsiCount: 5, subjects: SMA_SUBJECTS, desc: "Pemantapan lulusan SMA & persiapan PTN: integral & peluang, listrik magnet & fisika modern, redoks/elektrokimia, genetika, akuntansi & perdagangan internasional, sejarah kontemporer, SIG, dan HAM." }
  };

  function qItem(id, kelas, mapel, topik, kesulitan, soal, opsi, kunci, tips, pembahasan, konsepInti, aturanEmas, sumberReferensi, visualSvg) {
    const meta = SMPSMA_GRADE_META[kelas];
    const refInfo = (typeof window !== "undefined" && typeof window.getSmpSmaRef === "function") ? window.getSmpSmaRef(kelas, mapel) : null;
    return {
      id,
      jenjang: meta.jenjang,
      kelas,
      fase: meta.fase,
      mapel,
      subtes: mapel,
      topik,
      kesulitan,
      soal,
      opsi,
      kunci,
      tips,
      pembahasan,
      konsepInti: konsepInti || ("Konsep inti " + mapel + " Kelas " + kelas + " (" + topik + ")."),
      aturanEmas: aturanEmas || tips,
      sumberReferensi: sumberReferensi || (refInfo ? refInfo.sumber : ("Buku Resmi Kemendikdasmen Kurikulum Merdeka " + meta.jenjang + " Kelas " + kelas + " (SIBI)")),
      ieeeRefNos: refInfo ? refInfo.ieeeRefNos : (kelas <= 9 ? [323] : [355]),
      sumberUrl: refInfo ? refInfo.url : "",
      visualSvg: visualSvg || ""
    };
  }

  /* ==================== BANK SOAL KURIKULUM MERDEKA SMP (KELAS 7–9) ==================== */
  const SMP_CURATED_QUESTIONS = [
    /* ---------- KELAS 7 SMP ---------- */
    qItem("smp7-mat-1", 7, "Matematika", "Bilangan Bulat & Operasi Campuran", "Mudah",
      "Suhu di puncak gunung pada pagi hari adalah -4°C. Menjelang siang suhu naik 11°C, lalu pada malam hari turun 9°C. Suhu di puncak gunung pada malam hari adalah...",
      ["-2°C", "2°C", "-6°C", "6°C"], 0,
      "Naik berarti tambah (+), turun berarti kurang (-).",
      "Hitung berurutan: -4 + 11 - 9 = 7 - 9 = -2°C.",
      "Operasi penjumlahan dan pengurangan bilangan bulat menggunakan garis bilangan.",
      "Kenaikan suhu = (+), penurunan suhu = (-)."),
    qItem("smp7-mat-2", 7, "Matematika", "Persamaan Linear Satu Variabel (PLSV)", "Sedang",
      "Sebuah persegi panjang memiliki panjang (2x + 3) cm dan lebar (x - 1) cm. Jika kelilingnya 34 cm, maka nilai x adalah...",
      ["5", "6", "7", "8"], 0,
      "Gunakan K = 2(p + l), bagi kedua ruas dengan 2 terlebih dahulu.",
      "K = 2(p + l) => 34 = 2((2x + 3) + (x - 1)) => 17 = 3x + 2 => 3x = 15 => x = 5.",
      "Keliling persegi panjang K = 2(p + l); kumpulkan suku sejenis.",
      "Bagi keliling dengan 2 dulu agar angka lebih kecil dan cepat dihitung."),
    qItem("smp7-mat-3", 7, "Matematika", "Perbandingan Berbalik Nilai", "Sulit",
      "Suatu proyek pembangunan jembatan direncanakan selesai dalam 24 hari oleh 15 pekerja. Agar proyek selesai dalam 18 hari, tambahan pekerja yang dibutuhkan adalah...",
      ["3 orang", "5 orang", "18 orang", "20 orang"], 1,
      "Ingat kata kunci 'tambahan pekerja' = total pekerja baru - pekerja awal!",
      "Perbandingan berbalik nilai: 24 × 15 = 18 × P => 360 = 18P => P = 20 pekerja. Tambahan pekerja = 20 - 15 = 5 orang.",
      "Pada perbandingan berbalik nilai, hasil kali kedua besaran selalu konstan (a1 × b1 = a2 × b2).",
      "Selalu cek apakah soal meminta total akhir atau tambahan pekerja."),
    qItem("smp7-ipa-1", 7, "IPA", "Besaran Pokok & Satuan SI", "Mudah",
      "Kelompok besaran berikut yang seluruhnya merupakan besaran pokok dalam Sistem Internasional (SI) adalah...",
      ["Massa, panjang, waktu, dan kuat arus listrik", "Gaya, massa, suhu, dan panjang", "Kecepatan, waktu, intensitas cahaya, dan jumlah zat", "Volume, massa jenis, suhu, dan waktu"], 0,
      "Hafalkan 7 besaran pokok SI: Pa-Ma-Wa-Su-Ku-In-Ju (Panjang, Massa, Waktu, Suhu, Kuat Arus, Intensitas Cahaya, Jumlah Zat).",
      "Massa (kg), panjang (m), waktu (s), dan kuat arus listrik (A) semuanya termasuk 7 besaran pokok SI. Gaya, kecepatan, volume, dan massa jenis adalah besaran turunan.",
      "Besaran pokok adalah besaran yang satuannya ditetapkan secara internasional dan tidak diturunkan dari besaran lain.",
      "Gaya, luas, volume, dan kecepatan selalu besaran turunan."),
    qItem("smp7-ipa-2", 7, "IPA", "Klasifikasi Makhluk Hidup & Ekosistem", "Sedang",
      "Dalam suatu ekosistem sawah terdapat padi, belalang, katak, ular, dan elang. Jika populasi katak menurun drastis akibat perburuan, dampak langsung yang paling mungkin terjadi adalah...",
      ["Populasi belalang meningkat dan populasi ular menurun", "Populasi padi meningkat drastis", "Populasi belalang dan elang sama-sama meningkat", "Populasi ular meningkat karena makanan bertambah"], 0,
      "Lihat posisi predator dan mangsa tepat sebelum & sesudah katak.",
      "Katak memangsa belalang dan dimangsa ular. Jika katak berkurang drastis, predator belalang berkurang sehingga belalang meningkat, sedangkan makanan ular berkurang sehingga populasi ular menurun.",
      "Rantai makanan menggambarkan aliran energi dan saling ketergantungan antar tingkat trofik.",
      "Jika satu tingkat trofik hilang: mangsanya naik, pemangsanya turun."),
    qItem("smp7-ipa-3", 7, "IPA", "Perubahan Fisika dan Kimia", "Sedang",
      "Peristiwa berikut yang termasuk perubahan kimia karena menghasilkan zat baru adalah...",
      ["Es batu mencair di ruang terbuka", "Besi berkarat setelah terkena hujan dan oksigen", "Gula larut dalam air hangat", "Kapur barus menyublim di lemari"], 1,
      "Perubahan kimia menghasilkan zat baru dan sulit dikembalikan ke wujud semula.",
      "Perkaratan besi (korosi) merupakan reaksi oksidasi antara besi (Fe), oksigen (O2), dan uap air membentuk oksida besi (Fe2O3·nH2O) yang merupakan zat baru.",
      "Perubahan fisika hanya mengubah bentuk/wujud; perubahan kimia mengubah susunan molekul.",
      "Ciri perubahan kimia: perubahan warna permanen, terbentuk gas, endapan, atau perubahan suhu."),
    qItem("smp7-bind-1", 7, "Bahasa Indonesia", "Teks Deskripsi & Kalimat Perincian", "Mudah",
      "Kalimat berikut yang paling efektif menggunakan majas personifikasi dalam teks deskripsi pantai adalah...",
      ["Pantai itu memiliki pasir berwarna putih bersih.", "Ombak berlari-lari kecil mencium bibir pantai saat senja.", "Banyak wisatawan berkunjung pada hari Minggu.", "Air laut terasa asin ketika terkena lidah."], 1,
      "Personifikasi = benda mati seolah berperilaku seperti manusia.",
      "Kata 'berlari-lari' dan 'mencium' adalah aktivitas makhluk hidup/manusia yang dilekatkan pada ombak, sehingga merupakan majas personifikasi.",
      "Teks deskripsi memanfaatkan pancaindra dan majas untuk menghidupkan objek.",
      "Personifikasi memberi sifat insani pada benda mati."),
    qItem("smp7-bind-2", 7, "Bahasa Indonesia", "Teks Prosedur & Kalimat Imperatif", "Sedang",
      "Ciri kebahasaan yang wajib dominan pada bagian langkah-langkah dalam teks prosedur adalah...",
      ["Kalimat perintah (imperatif), kata kerja aktif, dan konjungsi urutan", "Kalimat lampau dan dialog antartokoh", "Opini penulis dan data statistik opini publik", "Rima akhir a-b-a-b dan larik berbait"], 0,
      "Teks prosedur memandu pembaca melakukan tindakan berurutan.",
      "Bagian langkah teks prosedur menggunakan kalimat imperatif (mis. 'Aduk rata', 'Tuangkan'), verba aktif, keterangan cara/alat, dan konjungsi kronologis (kemudian, lalu, setelah itu).",
      "Struktur teks prosedur: Tujuan, Alat/Bahan (opsional), Langkah-langkah, Penutup.",
      "Langkah prosedur selalu jelas, urut, dan imperatif."),
    qItem("smp7-bing-1", 7, "Bahasa Inggris", "Simple Present Tense & Daily Routines", "Mudah",
      "Rina always ___ her homework before dinner, while her brothers ___ video games in the living room.",
      ["do / plays", "does / play", "doing / playing", "did / played"], 1,
      "Cek subjek tunggal (Rina -> V-s/es) dan jamak (brothers -> V1).",
      "Kata 'always' menandakan kebiasaan (Simple Present Tense). Subjek tunggal 'Rina' memakai 'does', sedangkan subjek jamak 'her brothers' memakai 'play'.",
      "Simple Present Tense: He/She/It + V1(-s/-es); I/You/We/They + V1.",
      "Always/usually/every day = Simple Present Tense."),
    qItem("smp7-bing-2", 7, "Bahasa Inggris", "Descriptive Text & Reading Comprehension", "Sedang",
      "Read: 'My school library is cozy and bright. It has tall wooden shelves, quiet reading corners, and over three thousand books.' What is the main purpose of the text?",
      ["To tell a past story about a library", "To explain how to borrow a book", "To describe the condition and features of the school library", "To persuade students to buy new shelves"], 2,
      "Perhatikan kata sifat (cozy, bright, tall, quiet) dan tense (is/has).",
      "Teks menggunakan Simple Present Tense dan banyak kata sifat (adjectives) untuk menggambarkan kondisi perpustakaan sekolah secara spesifik, sehingga tujuannya mendeskripsikan (descriptive text).",
      "Purpose of Descriptive Text: to describe a particular person, place, or thing.",
      "Adjectives + Simple Present = Descriptive Text."),
    qItem("smp7-ips-1", 7, "IPS", "Interaksi Sosial & Lembaga Sosial", "Mudah",
      "Syarat utama terjadinya interaksi sosial dalam kehidupan masyarakat adalah adanya...",
      ["Kontak sosial dan komunikasi", "Persaingan dan konflik terbuka", "Perbedaan status dan kekayaan", "Jarak geografis yang berdekatan saja"], 0,
      "Ingat dua syarat mutlak interaksi sosial menurut Soerjono Soekanto.",
      "Interaksi sosial hanya terjadi apabila terpenuhi dua syarat pokok: kontak sosial (langsung atau tidak langsung) dan komunikasi (penyampaian dan pemaknaan pesan).",
      "Interaksi sosial adalah hubungan timbal balik antarindividu, individu-kelompok, atau antarkelompok.",
      "Tanpa kontak sosial + komunikasi, belum terjadi interaksi sosial."),
    qItem("smp7-ips-2", 7, "IPS", "Kegiatan Ekonomi (Produksi, Distribusi, Konsumsi)", "Sedang",
      "Seorang petani mengolah singkong hasil panennya menjadi keripik kemasan berlabel higienis agar harga jualnya meningkat. Kegiatan petani tersebut termasuk...",
      ["Konsumsi karena menghabiskan singkong", "Produksi karena meningkatkan nilai guna bentuk barang", "Distribusi langsung tanpa nilai tambah", "Spekulasi pasar"], 1,
      "Mengubah bentuk bahan mentah menjadi barang jadi = menambah nilai guna (utility).",
      "Produksi tidak hanya menciptakan barang baru, tetapi juga menambah nilai guna (form utility) suatu barang, seperti mengolah singkong menjadi keripik kemasan.",
      "Nilai guna barang meliputi nilai guna bentuk, tempat, waktu, dan kepemilikan.",
      "Produksi = menciptakan atau menambah nilai guna barang/jasa."),
    qItem("smp7-ppkn-1", 7, "Pendidikan Pancasila", "Sejarah Perumusan Pancasila (BPUPKI)", "Mudah",
      "Istilah 'Pancasila' sebagai nama dasar negara Indonesia pertama kali disampaikan secara resmi pada sidang pertama BPUPKI tanggal 1 Juni 1945 oleh...",
      ["Moh. Yamin", "Soepomo", "Ir. Soekarno", "Drs. Moh. Hatta"], 2,
      "1 Juni diperingati sebagai Hari Lahir Pancasila.",
      "Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno berpidato mengemukakan lima prinsip dasar negara yang dinamai Pancasila.",
      "Sidang pertama BPUPKI (29 Mei–1 Juni 1945) membahas rumusan dasar negara.",
      "1 Juni 1945 = Pidato Ir. Soekarno (Hari Lahir Pancasila); 18 Agustus 1945 = Pengesahan PPKI."),
    qItem("smp7-ppkn-2", 7, "Pendidikan Pancasila", "Norma dalam Kehidupan Bermasyarakat", "Sedang",
      "Norma yang memiliki sifat memaksa dengan sanksi tegas dan nyata dari aparat negara bagi pelanggarnya adalah...",
      ["Norma kesopanan", "Norma kesusilaan", "Norma agama", "Norma hukum"], 3,
      "Ciri khas norma hukum: tertulis, memaksa, dan sanksinya ditegakkan negara.",
      "Norma hukum bersumber dari lembaga negara yang berwenang, bersifat mengikat dan memaksa, serta memiliki sanksi tegas (denda, pidana, atau sanksi administratif).",
      "Empat norma: agama (dosa), kesusilaan (penyesalan hati), kesopanan (celaan sosial), hukum (sanksi tegas negara).",
      "Hanya norma hukum yang memiliki alat pemaksa resmi negara."),

    /* ---------- KELAS 8 SMP ---------- */
    qItem("smp8-mat-1", 8, "Matematika", "Teorema Pythagoras", "Mudah",
      "Sebuah tangga sepanjang 10 m disandarkan pada dinding tegak. Jika jarak ujung bawah tangga ke dinding adalah 6 m, maka tinggi dinding yang dicapai ujung atas tangga adalah...",
      ["7 m", "8 m", "9 m", "12 m"], 1,
      "Kenali tripel Pythagoras kelipatan 3-4-5: (6, 8, 10)!",
      "Dengan Teorema Pythagoras: t = √(10² - 6²) = √(100 - 36) = √64 = 8 m.",
      "Pada segitiga siku-siku berlaku a² + b² = c² dengan c sisi miring (hipotenusa).",
      "Hafalkan tripel dasar: (3,4,5), (5,12,13), (7,24,25), (8,15,17).",
      null,
      `<svg viewBox="0 0 260 150" width="260" height="150" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="150" rx="10" fill="#f8fafc" stroke="#cbd5e1"/><polygon points="60,125 180,125 60,30" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/><rect x="60" y="113" width="12" height="12" fill="none" stroke="#1d4ed8" stroke-width="1.8"/><text x="115" y="142" font-size="12" font-weight="700" fill="#0f172a">6 m</text><text x="132" y="72" font-size="12" font-weight="700" fill="#1d4ed8">10 m</text><text x="30" y="82" font-size="12" font-weight="700" fill="#dc2626">t = ?</text></svg>`),
    qItem("smp8-mat-2", 8, "Matematika", "Sistem Persamaan Linear Dua Variabel (SPLDV)", "Sedang",
      "Harga 2 buku dan 3 pensil adalah Rp19.000, sedangkan harga 1 buku dan 2 pensil adalah Rp11.000. Harga 1 buku dan 1 pensil adalah...",
      ["Rp7.000", "Rp8.000", "Rp9.000", "Rp10.000"], 1,
      "Kurangkan persamaan pertama dengan persamaan kedua secara langsung!",
      "Persamaan (1): 2b + 3p = 19.000. Persamaan (2): b + 2p = 11.000. Kurangkan (1) - (2) langsung menghasilkan: b + p = 8.000!",
      "SPLDV dapat diselesaikan dengan eliminasi, substitusi, atau kombinasi langsung.",
      "Sebelum mencari variabel satu per satu, cek apakah kombinasi langsung menghasilkan pertanyaan!"),
    qItem("smp8-mat-3", 8, "Matematika", "Statistika (Mean, Median, Modus)", "Sedang",
      "Nilai ulangan 5 siswa adalah 75, 80, 85, 90, dan x. Jika rata-rata kelima siswa tersebut adalah 84, maka nilai x adalah...",
      ["86", "88", "90", "92"], 2,
      "Jumlah data = Rata-rata × Banyak data.",
      "Total nilai = 84 × 5 = 420. Jumlah 4 nilai pertama = 75 + 80 + 85 + 90 = 330. Maka x = 420 - 330 = 90.",
      "Mean = (Jumlah seluruh data) / (Banyak data).",
      "Total = Mean × n selalu cara tercepat mencari satu data yang hilang."),
    qItem("smp8-ipa-1", 8, "IPA", "Usaha, Energi & Pesawat Sederhana", "Sedang",
      "Sebuah balok didorong dengan gaya mendatar sebesar 40 N sehingga berpindah sejauh 5 meter searah gaya. Usaha yang dilakukan pada balok tersebut adalah...",
      ["8 J", "45 J", "160 J", "200 J"], 3,
      "Gunakan rumus W = F × s (Usaha = Gaya × Perpindahan).",
      "W = F × s = 40 N × 5 m = 200 Joule.",
      "Usaha (W) dalam joule adalah hasil kali gaya searah perpindahan (F) dan jarak perpindahan (s).",
      "Jika benda tidak berpindah (s = 0), maka usaha fisika = 0."),
    qItem("smp8-ipa-2", 8, "IPA", "Sistem Pencernaan Manusia", "Mudah",
      "Enzim amilase (ptialin) yang terdapat di dalam rongga mulut berfungsi untuk mengubah...",
      ["Protein menjadi pepton", "Amilum (zat tepung) menjadi maltosa/gula sederhana", "Lemak menjadi asam lemak dan gliserol", "Asam lambung menjadi basa"], 1,
      "Ingat mengapa nasi terasa manis jika dikunyah lama!",
      "Enzim amilase (ptialin) yang dihasilkan kelenjar ludah mencerna karbohidrat kompleks (amilum) secara kimiawi menjadi maltosa.",
      "Pencernaan kimiawi dimulai di mulut (amilase), berlanjut di lambung (pepsin, HCl), dan usus halus (tripsin, lipase).",
      "Mulut = Amilase (Karbohidrat); Lambung = Pepsin (Protein)."),
    qItem("smp8-ipa-3", 8, "IPA", "Gelombang & Bunyi", "Sulit",
      "Sebuah gelombang merambat dengan frekuensi 50 Hz dan panjang gelombang 4 m. Cepat rambat gelombang tersebut adalah...",
      ["12,5 m/s", "54 m/s", "200 m/s", "400 m/s"], 2,
      "Rumus dasar gelombang: v = λ × f.",
      "Cepat rambat gelombang v = λ × f = 4 m × 50 Hz = 200 m/s.",
      "Hubungan cepat rambat (v), panjang gelombang (λ), frekuensi (f), dan periode (T): v = λ × f = λ / T.",
      "Satuan wajib SI: λ dalam meter, f dalam Hz -> v dalam m/s."),
    qItem("smp8-bind-1", 8, "Bahasa Indonesia", "Teks Eksplanasi & Hubungan Kausalitas", "Sedang",
      "Konjungsi yang paling tepat untuk menunjukkan hubungan sebab-akibat (kausalitas) dalam teks eksplanasi adalah...",
      ["Oleh karena itu, akibatnya, dan sebab", "Meskipun demikian dan namun", "Pertama, kemudian, dan akhirnya", "Seperti, bagaikan, dan laksana"], 0,
      "Kausalitas = sebab dan akibat.",
      "Teks eksplanasi menjelaskan proses terjadinya fenomena alam/sosial secara ilmiah menggunakan konjungsi kausalitas (sebab, karena, akibatnya, oleh karena itu).",
      "Struktur teks eksplanasi: Pernyataan umum, Deretan penjelas (sebab-akibat), Interpretasi.",
      "Kausalitas = sebab-akibat; Kronologis = urutan waktu."),
    qItem("smp8-bing-1", 8, "Bahasa Inggris", "Simple Past Tense & Recount Text", "Mudah",
      "Last weekend, my family and I ___ to Yogyakarta and ___ Prambanan Temple.",
      ["go / visit", "went / visited", "going / visiting", "gone / visits"], 1,
      "Penanda waktu 'Last weekend' menuntut Verb-2 (Simple Past Tense).",
      "Simple Past Tense menggunakan kata kerja bentuk kedua (V2): go -> went (irregular) dan visit -> visited (regular).",
      "Recount text menceritakan pengalaman masa lampau menggunakan Simple Past Tense.",
      "Yesterday / last week / ago = wajib V2."),
    qItem("smp8-ips-1", 8, "IPS", "Mobilitas Sosial & Pluralitas Masyarakat", "Sedang",
      "Seorang guru honorer yang tekun melanjutkan studi hingga lulus seleksi dan diangkat menjadi kepala sekolah merupakan contoh mobilitas sosial...",
      ["Horizontal", "Vertikal naik (social climbing)", "Vertikal turun (social sinking)", "Geografis semata"], 1,
      "Status/jabatan meningkat ke lapisan yang lebih tinggi = social climbing.",
      "Mobilitas vertikal naik (social climbing) terjadi ketika seseorang mengalami peningkatan kedudukan atau status sosial ke tingkat yang lebih tinggi.",
      "Mobilitas sosial dibedakan menjadi vertikal (naik/turun) dan horizontal (sederajat).",
      "Naik = climbing, Turun = sinking, Sederajat = horizontal."),
    qItem("smp8-ppkn-1", 8, "Pendidikan Pancasila", "Tata Urutan Peraturan Perundang-undangan (UU 12/2011)", "Sedang",
      "Berdasarkan UU No. 12 Tahun 2011, urutan hierarki peraturan perundang-undangan di Indonesia yang benar dari tertinggi ke lebih rendah adalah...",
      ["UUD NRI 1945 -> Tap MPR -> UU/Perppu -> PP -> Perpres", "UUD NRI 1945 -> UU -> Tap MPR -> Perpres -> PP", "Tap MPR -> UUD NRI 1945 -> UU -> PP -> Perda", "UU -> UUD NRI 1945 -> PP -> Perpres -> Perda"], 0,
      "Ingat urutan: UUD 1945 > Tap MPR > UU/Perppu > PP > Perpres > Perda Provinsi > Perda Kab/Kota.",
      "Pasal 7 ayat (1) UU No. 12 Tahun 2011 menetapkan hierarki: (1) UUD NRI 1945, (2) Ketetapan MPR, (3) UU/Perppu, (4) Peraturan Pemerintah (PP), (5) Peraturan Presiden (Perpres), (6) Perda Provinsi, (7) Perda Kabupaten/Kota.",
      "Asas lex superior derogat legi inferiori: peraturan lebih rendah tidak boleh bertentangan dengan yang lebih tinggi.",
      "UUD NRI 1945 selalu menempati puncak hierarki hukum Indonesia."),

    /* ---------- KELAS 9 SMP ---------- */
    qItem("smp9-mat-1", 9, "Matematika", "Persamaan Kuadrat", "Sedang",
      "Akar-akar dari persamaan kuadrat x² - 7x + 12 = 0 adalah...",
      ["x = 2 atau x = 6", "x = 3 atau x = 4", "x = -3 atau x = -4", "x = -2 atau x = 6"], 1,
      "Cari dua bilangan yang jika dikali = +12 dan dijumlah = -7.",
      "Faktorkan x² - 7x + 12 = 0 => (x - 3)(x - 4) = 0, sehingga x = 3 atau x = 4.",
      "Bentuk umum ax² + bx + c = 0; jumlah akar = -b/a, hasil kali akar = c/a.",
      "Selalu cek ulang dengan substitusi: 3+4=7 dan 3×4=12."),
    qItem("smp9-mat-2", 9, "Matematika", "Bangun Ruang Sisi Lengkung (Tabung)", "Sedang",
      "Sebuah tabung memiliki jari-jari alas 7 cm dan tinggi 10 cm (π = 22/7). Volume tabung tersebut adalah...",
      ["440 cm³", "770 cm³", "1.540 cm³", "3.080 cm³"], 2,
      "Volume tabung = Luas alas × tinggi = πr²t.",
      "V = (22/7) × 7 × 7 × 10 = 22 × 7 × 10 = 1.540 cm³.",
      "Tabung memiliki V = πr²t dan luas permukaan L = 2πr(r + t).",
      "Coret 7 dengan penyebut 22/7 dulu agar perhitungan sangat cepat."),
    qItem("smp9-ipa-1", 9, "IPA", "Listrik Dinamis (Hukum Ohm)", "Mudah",
      "Sebuah resistor bernilai 12 Ω dihubungkan pada sumber tegangan 24 V. Kuat arus listrik yang mengalir pada rangkaian tersebut adalah...",
      ["0,5 A", "2 A", "12 A", "288 A"], 1,
      "Segitiga Hukum Ohm: V = I × R, maka I = V / R.",
      "I = V / R = 24 V / 12 Ω = 2 Ampere.",
      "Hukum Ohm menyatakan kuat arus berbanding lurus dengan tegangan dan berbanding terbalik dengan hambatan.",
      "V = I × R (Volt = Ampere × Ohm)."),
    qItem("smp9-ipa-2", 9, "IPA", "Pewarisan Sifat (Hukum Mendel I)", "Sulit",
      "Persilangan monohibrid dominansi penuh antara tanaman berbunga merah heterozigot (Mm) dengan sesamanya (Mm) menghasilkan perbandingan fenotipe keturunan F2 (Merah : Putih) sebesar...",
      ["1 : 1", "2 : 1", "3 : 1", "1 : 2 : 1"], 2,
      "Bedakan rasio GENOTIPE (1:2:1) dengan rasio FENOTIPE dominan penuh (3:1)!",
      "Mm × Mm menghasilkan genotipe MM (Merah), Mm (Merah), Mm (Merah), mm (Putih). Jadi perbandingan fenotipe Merah : Putih = 3 : 1.",
      "Genotipe adalah susunan gen; fenotipe adalah sifat yang tampak.",
      "Dominansi penuh F2 monohibrid: Fenotipe 3:1, Genotipe 1:2:1."),
    qItem("smp9-bind-1", 9, "Bahasa Indonesia", "Teks Pidato Persuasif", "Mudah",
      "Tujuan utama dari teks pidato persuasif adalah...",
      ["Menghibur pendengar dengan cerita fiksi lucu", "Meyakinkan dan mengajak pendengar melakukan atau mendukung suatu gagasan", "Melaporkan hasil praktikum laboratorium secara kronologis", "Menggambarkan ciri fisik benda mati secara terperinci"], 1,
      "Kata kunci 'persuasif' = membujuk/mengajak secara logis dan etis.",
      "Pidato persuasif bertujuan memengaruhi sikap, pendapat, atau tindakan audiens melalui argumen logis (logos), kredibilitas (ethos), dan empati (pathos).",
      "Tiga pendekatan persuasi Aristoteles: Ethos (etika), Pathos (emosi), Logos (logika).",
      "Persuasif selalu mengandung ajakan yang didukung alasan kuat."),
    qItem("smp9-bing-1", 9, "Bahasa Inggris", "Passive Voice (Present & Past)", "Sedang",
      "Change into passive voice: 'The students cleaned the classroom yesterday.'",
      ["The classroom is cleaned by the students yesterday.", "The classroom was cleaned by the students yesterday.", "The classroom were cleaned by the students yesterday.", "The classroom cleans by the students yesterday."], 1,
      "Perhatikan tense (yesterday -> Past) dan subjek tunggal (The classroom -> was).",
      "Rumus Passive Simple Past: S + was/were + V3. Karena 'The classroom' tunggal dan waktunya lampau ('yesterday'), bentuk tepatnya adalah 'was cleaned'.",
      "Passive voice selalu memakai pola: to be (sesuai tense & subjek) + V3.",
      "Cek dua hal: tense-nya apa + subjek barunya tunggal/jamak."),
    qItem("smp9-ips-1", 9, "IPS", "Globalisasi & Perdagangan Internasional", "Sedang",
      "Salah satu dampak positif globalisasi ekonomi bagi pelaku UMKM di Indonesia adalah...",
      ["Hilangnya seluruh produk lokal dari pasar tradisional", "Terbukanya akses pemasaran produk lokal ke pasar global melalui platform digital", "Meningkatnya ketergantungan impor bahan pangan pokok", "Menurunnya minat generasi muda terhadap budaya daerah"], 1,
      "Pilih dampak yang konstruktif dan relevan dengan peluang ekonomi UMKM.",
      "Globalisasi yang didukung teknologi digital memungkinkan UMKM memperluas jangkauan ekspor dan efisiensi distribusi ke pasar internasional.",
      "Globalisasi membawa peluang (efisiensi, akses pasar, transfer teknologi) sekaligus tantangan (persaingan ketat, konsumerisme).",
      "Sikap tepat menghadapi globalisasi: selektif, inovatif, dan tetap berakar pada jati diri bangsa."),
    qItem("smp9-ppkn-1", 9, "Pendidikan Pancasila", "Kedaulatan Rakyat & Sistem Pemerintahan Indonesia", "Sedang",
      "Berdasarkan Pasal 1 ayat (2) UUD NRI Tahun 1945 hasil amandemen, kedaulatan berada di tangan rakyat dan dilaksanakan menurut...",
      ["Keputusan Presiden", "Undang-Undang Dasar", "Ketetapan DPR semata", "Peraturan Pemerintah"], 1,
      "Hafalkan bunyi persis Pasal 1 ayat (2) UUD 1945 pasca-amandemen!",
      "Pasal 1 ayat (2) UUD NRI Tahun 1945 berbunyi: 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.'",
      "Pasca-amandemen, tidak ada lagi lembaga tertinggi negara; seluruh lembaga tinggi sejajar di bawah UUD 1945.",
      "Pasal 1(1) Negara Kesatuan Republik; 1(2) Kedaulatan rakyat menurut UUD; 1(3) Negara hukum.")
  ];

  /* ==================== BANK SOAL KURIKULUM MERDEKA SMA (KELAS 10–12) ==================== */
  const SMA_CURATED_QUESTIONS = [
    /* ---------- KELAS 10 SMA (FASE E) ---------- */
    qItem("sma10-mat-1", 10, "Matematika", "Eksponen & Logaritma", "Sedang",
      "Nilai dari ²log 16 + ³log 27 - ⁵log 25 adalah...",
      ["3", "4", "5", "6", "7"], 2,
      "Ubah setiap numerus ke bentuk pangkat basisnya: 16=2⁴, 27=3³, 25=5².",
      "²log(2⁴) + ³log(3³) - ⁵log(5²) = 4 + 3 - 2 = 5.",
      "Sifat dasar logaritma: ᵃlog(aⁿ) = n untuk a > 0, a ≠ 1.",
      "Ubah numerus menjadi pangkat dari basisnya terlebih dahulu."),
    qItem("sma10-mat-2", 10, "Matematika", "Trigonometri Dasar Segitiga Siku-siku", "Sedang",
      "Pada segitiga siku-siku ABC siku-siku di B, diketahui sin A = 3/5. Nilai cos A adalah...",
      ["3/4", "4/5", "5/4", "4/3", "2/5"], 1,
      "sin = depan/miring (DeMi), cos = samping/miring (SaMi). Tripel 3-4-5!",
      "Sisi depan = 3, sisi miring = 5, maka sisi samping = √(5² - 3²) = 4. Jadi cos A = samping/miring = 4/5.",
      "Identitas Pythagoras trigonometri: sin²A + cos²A = 1.",
      "DeMi (sin), SaMi (cos), DeSa (tan)."),
    qItem("sma10-fis-1", 10, "Fisika", "Kinematika Gerak Lurus (GLBB)", "Sedang",
      "Sebuah mobil bergerak dari keadaan diam dengan percepatan tetap 4 m/s². Jarak yang ditempuh mobil setelah 5 detik adalah...",
      ["20 m", "40 m", "50 m", "80 m", "100 m"], 2,
      "Dari diam berarti v₀ = 0. Pakai s = v₀t + ½at².",
      "s = 0(5) + ½ × 4 × 5² = 2 × 25 = 50 meter.",
      "Tiga rumus inti GLBB: vt = v₀ + at; s = v₀t + ½at²; vt² = v₀² + 2as.",
      "Selalu catat besaran diketahui (v₀, a, t) sebelum memilih rumus GLBB."),
    qItem("sma10-kim-1", 10, "Kimia", "Struktur Atom & Konfigurasi Elektron", "Sedang",
      "Unsur Natrium (Na) memiliki nomor atom 11. Konfigurasi elektron kulit (Bohr) dan golongan utamanya berturut-turut adalah...",
      ["2, 8, 1 — Golongan IA", "2, 7, 2 — Golongan IIA", "2, 8, 1 — Golongan VIIA", "2, 6, 3 — Golongan IIIA", "2, 9 — Golongan IA"], 0,
      "Kapasitas kulit K=2, L=8, sisanya di kulit M = elektron valensi!",
      "11 elektron terisi di kulit K=2, L=8, M=1. Elektron valensi = 1 menunjukkan Golongan IA (alkali), dan 3 kulit menunjukkan Periode 3.",
      "Nomor atom = jumlah proton = jumlah elektron (pada atom netral); elektron valensi menentukan golongan utama.",
      "Maksimum elektron per kulit: 2n² (2, 8, 18, 32)."),
    qItem("sma10-bio-1", 10, "Biologi", "Keanekaragaman Hayati & Virus", "Mudah",
      "Keanekaragaman yang tampak pada berbagai varietas mangga (mangga arumanis, mangga manalagi, mangga gedong) termasuk tingkat keanekaragaman...",
      ["Gen", "Jenis (spesies)", "Ekosistem", "Bioma", "Filum"], 0,
      "Variasi dalam SATU spesies yang sama = tingkat gen.",
      "Semua varietas mangga berasal dari satu spesies sama (Mangifera indica), sehingga variasi rasa/bentuknya merupakan keanekaragaman tingkat gen.",
      "Tiga tingkat keanekaragaman hayati: Gen (satu spesies), Jenis (beda spesies satu famili/genus), Ekosistem (interaksi biotik-abiotik).",
      "Beda varietas satu spesies = Gen; Beda spesies (kucing-harimau) = Jenis."),
    qItem("sma10-bind-1", 10, "Bahasa Indonesia", "Teks Laporan Hasil Observasi (LHO)", "Mudah",
      "Ciri utama teks Laporan Hasil Observasi (LHO) yang membedakannya dari teks deskripsi adalah...",
      ["Bersifat objektif, faktual, dan membahas objek secara umum/klasifikatif", "Mengutamakan kesan subjektif dan emosi pribadi penulis", "Mengandung alur konflik dan tokoh antagonis", "Disusun untuk menawar harga barang", "Berisi ajakan orasi untuk kampanye politik"], 0,
      "LHO bersifat ilmiah, umum, dan berdasarkan fakta observasi.",
      "Teks LHO melaporkan hasil pengamatan secara objektif, sistematis, dan mengklasifikasikan objek secara umum (pernyataan umum, deskripsi bagian, deskripsi manfaat).",
      "Deskripsi fokus pada satu objek spesifik & impresif; LHO fokus pada klasifikasi ilmiah objektif.",
      "Faktual + objektif + klasifikatif = LHO."),
    qItem("sma10-bing-1", 10, "Bahasa Inggris", "Narrative Text & Moral Value", "Sedang",
      "In a narrative text, the part where the main problem reaches its peak of tension before being resolved is called the...",
      ["Orientation", "Complication / Climax", "Resolution", "Re-orientation", "Identification"], 1,
      "Generic structure Narrative: Orientation -> Complication (Climax) -> Resolution.",
      "Complication introduces the conflict and builds it up to the climax (peak of tension), after which Resolution settles the problem.",
      "Narrative text aims to entertain readers and often conveys a moral value.",
      "Orientation (pengenalan) -> Complication (konflik) -> Resolution (penyelesaian)."),
    qItem("sma10-eko-1", 10, "Ekonomi", "Kelangkaan & Biaya Peluang (Opportunity Cost)", "Sedang",
      "Setelah lulus SMA, Dini mendapat tiga tawaran: bekerja di kafe bergaji Rp2.500.000/bulan, menjadi admin toko bergaji Rp3.200.000/bulan, atau kuliah penuh waktu. Jika Dini memilih kuliah, biaya peluang (opportunity cost) per bulan yang dikorbankannya adalah...",
      ["Rp2.500.000", "Rp3.200.000", "Rp5.700.000", "Rp700.000", "Rp0"], 1,
      "Biaya peluang = nilai SATU alternatif terbaik yang dikorbankan (bukan dijumlahkan semua!).",
      "Dari dua pilihan kerja yang ditinggalkan (Rp2,5 juta dan Rp3,2 juta), alternatif terbaik yang dikorbankan adalah Rp3.200.000/bulan.",
      "Opportunity cost adalah nilai dari alternatif terbaik berikutnya yang tidak dipilih saat mengambil keputusan ekonomi.",
      "Ambil nilai TERTINGGI dari opsi yang TIDAK dipilih — jangan dijumlahkan."),
    qItem("sma10-sej-1", 10, "Sejarah", "Konsep Diakronis, Sinkronis & Sumber Sejarah", "Sedang",
      "Surat asli tulisan tangan Proklamator atau rekaman pidato asli 17 Agustus 1945 dalam penelitian sejarah diklasifikasikan sebagai...",
      ["Sumber primer", "Sumber sekunder", "Sumber tersier", "Historiografi kolonial", "Fiksi sejarah"], 0,
      "Primer = kesaksian/peninggalan langsung dari pelaku atau zaman peristiwa.",
      "Sumber primer adalah bukti sejarah yang berasal langsung dari waktu terjadinya peristiwa atau dibuat oleh saksi/pelaku sejarah secara langsung.",
      "Tahapan penelitian sejarah: Heuristik -> Verifikasi (kritik sumber) -> Interpretasi -> Historiografi.",
      "Primer = langsung dari zamannya; Sekunder = buku/kajian peneliti belakangan."),
    qItem("sma10-geo-1", 10, "Geografi", "Prinsip & Pendekatan Geografi", "Sedang",
      "Banjir bandang di wilayah hilir sungai dianalisis berdasarkan alih fungsi hutan di wilayah hulu akibat ulah manusia. Pendekatan geografi yang paling tepat untuk mengkaji fenomena tersebut adalah...",
      ["Pendekatan keruangan (spasial)", "Pendekatan kelingkungan (ekologi)", "Pendekatan kronologis", "Pendekatan matematis", "Pendekatan deskriptif semata"], 1,
      "Kunci: hubungan timbal balik aktivitas manusia dengan lingkungan alam = ekologi.",
      "Pendekatan kelingkungan (ekologi) menelaah interaksi antara aktivitas manusia (alih fungsi hutan) dan dampaknya terhadap lingkungan fisik (banjir).",
      "Tiga pendekatan geografi: Keruangan (spasial), Kelingkungan (ekologi), Kompleks Wilayah (gabungan lintas wilayah).",
      "Ada hubungan sebab-akibat manusia ↔ lingkungan -> Pendekatan Ekologi."),
    qItem("sma10-sos-1", 10, "Sosiologi", "Objek Kajian & Ciri Sosiologi", "Mudah",
      "Sosiologi tidak menilai baik atau buruknya suatu fakta sosial, melainkan berusaha menjelaskan fakta tersebut secara analitis. Ciri sosiologi ini disebut...",
      ["Empiris", "Teoretis", "Kumulatif", "Non-etis", "Normatif"], 3,
      "Empiris (observasi), Teoretis (abstraksi), Kumulatif (berkembang), Non-etis (tidak menghakimi baik-buruk).",
      "Non-etis berarti sosiologi tidak mempersoalkan baik-buruk suatu fenomena secara moral, melainkan menjelaskan sebab dan dampaknya secara objektif.",
      "Empat ciri ilmu sosiologi menurut Soerjono Soekanto: empiris, teoretis, kumulatif, non-etis.",
      "Tidak menghakimi baik/buruk = Non-etis."),
    qItem("sma10-ppkn-1", 10, "Pendidikan Pancasila", "Pancasila sebagai Ideologi Terbuka", "Sedang",
      "Dimensi Pancasila sebagai ideologi terbuka yang menunjukkan bahwa nilai-nilai Pancasila dijabarkan secara nyata dalam peraturan perundang-undangan dan kebijakan negara adalah...",
      ["Nilai dasar", "Nilai instrumental", "Nilai praksis", "Nilai mistis", "Nilai dogmatis"], 1,
      "Dasar = 5 sila; Instrumental = UU/kebijakan; Praksis = perilaku sehari-hari.",
      "Nilai instrumental adalah penjabaran nilai dasar Pancasila ke dalam norma hukum, UUD 1945, undang-undang, dan lembaga pelaksana yang dinamis sesuai perkembangan zaman.",
      "Tiga tataran nilai Pancasila: Nilai Dasar (tetap), Nilai Instrumental (aturan/UU), Nilai Praksis (pengamalan nyata).",
      "Instrumental = instrumen hukum & aturan."),

    /* ---------- KELAS 11 SMA (FASE F) ---------- */
    qItem("sma11-mat-1", 11, "Matematika", "Turunan Fungsi Aljabar", "Sedang",
      "Jika f(x) = 3x³ - 4x² + 5x - 7, maka nilai f'(2) adalah...",
      ["21", "23", "25", "27", "29"], 2,
      "Turunkan tiap suku dengan aturan d/dx(axⁿ) = n·axⁿ⁻¹, lalu substitusi x = 2.",
      "f'(x) = 9x² - 8x + 5. Substitusi x = 2: f'(2) = 9(4) - 8(2) + 5 = 36 - 16 + 5 = 25.",
      "Turunan pertama menyatakan gradien garis singgung dan laju perubahan sesaat.",
      "Turunan konstanta (-7) selalu 0."),
    qItem("sma11-mat-2", 11, "Matematika", "Determinan Matriks 2×2", "Mudah",
      "Diketahui matriks A = [[4, 3], [2, 5]]. Nilai determinan matriks A adalah...",
      ["11", "14", "20", "26", "6"], 1,
      "det(A) = ad - bc (diagonal utama dikurangi diagonal samping).",
      "det(A) = (4 × 5) - (3 × 2) = 20 - 6 = 14.",
      "Matriks 2×2 memiliki invers jika dan hanya jika determinannya ≠ 0.",
      "Hati-hati tanda negatif saat mengurangi bc."),
    qItem("sma11-fis-1", 11, "Fisika", "Fluida Statis (Tekanan Hidrostatis)", "Sedang",
      "Seorang penyelam berada pada kedalaman 10 m di bawah permukaan air danau (ρ = 1.000 kg/m³, g = 10 m/s²). Tekanan hidrostatis yang dialaminya adalah...",
      ["10.000 Pa", "50.000 Pa", "100.000 Pa", "1.000 Pa", "200.000 Pa"], 2,
      "Rumus tekanan hidrostatis: Ph = ρ · g · h.",
      "Ph = 1.000 × 10 × 10 = 100.000 Pa (atau 100 kPa).",
      "Tekanan hidrostatis hanya bergantung pada massa jenis fluida, percepatan gravitasi, dan kedalaman dari permukaan.",
      "Kedalaman (h) selalu diukur DARI PERMUKAAN air ke bawah."),
    qItem("sma11-kim-1", 11, "Kimia", "Larutan Asam-Basa (pH Asam Kuat)", "Sedang",
      "Nilai pH dari larutan HCl 0,01 M pada suhu 25°C adalah...",
      ["1", "2", "3", "12", "13"], 1,
      "HCl adalah asam kuat bervalensi 1: [H⁺] = 10⁻² M => pH = -log(10⁻²).",
      "Karena HCl terionisasi sempurna (HCl -> H⁺ + Cl⁻), maka [H⁺] = 0,01 = 10⁻² M, sehingga pH = -log(10⁻²) = 2.",
      "pH = -log[H⁺]; pOH = -log[OH⁻]; pH + pOH = 14 pada 25°C.",
      "Untuk asam kuat monovalen 10⁻ⁿ M, pH langsung = n."),
    qItem("sma11-bio-1", 11, "Biologi", "Sistem Peredaran Darah Manusia", "Mudah",
      "Pembuluh darah yang membawa darah kaya oksigen dari paru-paru menuju serambi kiri jantung adalah...",
      ["Arteri pulmonalis", "Vena pulmonalis", "Vena kava superior", "Aorta", "Kapiler hati"], 1,
      "Ingat pengecualian paru-paru: Vena pulmonalis justru membawa darah kaya O₂!",
      "Vena pulmonalis mengalirkan darah bersih kaya oksigen dari paru-paru masuk ke atrium (serambi) kiri jantung, lalu dipompa ke seluruh tubuh via aorta.",
      "Arteri = keluar dari jantung; Vena = masuk ke jantung.",
      "Pulmonalis selalu berkebalikan kandungan O₂-nya dengan pembuluh sistemik."),
    qItem("sma11-bind-1", 11, "Bahasa Indonesia", "Karya Ilmiah & Rumusan Masalah", "Sedang",
      "Kalimat rumusan masalah karya ilmiah yang paling tepat, spesifik, dan sesuai kaidah ilmiah adalah...",
      ["Mengapa sampah itu sangat mengganggu sekali?", "Bagaimana pengaruh pengolahan sampah organik menjadi kompos terhadap pengurangan volume limbah rumah tangga di Kelurahan X?", "Sampah organik sebaiknya dibuang di tempatnya agar bersih.", "Apakah semua orang suka membuang sampah sembarangan?", "Pengaruh sampah terhadap segalanya di dunia ini."], 1,
      "Rumusan masalah ilmiah: kalimat tanya jelas, terukur, ada variabel dan lokus.",
      "Rumusan masalah yang tepat berbentuk kalimat tanya baku yang memuat variabel bebas (pengolahan kompos), variabel terikat (pengurangan volume limbah), dan batasan lokasi yang jelas.",
      "Rumusan masalah menentukan arah metodologi dan kesimpulan karya ilmiah.",
      "Hindari kata subjektif/ambigu ('sangat sekali', 'segalanya') dalam karya ilmiah."),
    qItem("sma11-bing-1", 11, "Bahasa Inggris", "Analytical Exposition & Modals", "Sedang",
      "Which sentence best represents a thesis statement in an Analytical Exposition text about public transportation?",
      ["Yesterday I took the city bus to school.", "Improving public transportation is essential to reduce traffic congestion and urban air pollution.", "First, tap your card at the gate before entering.", "Once upon a time, there was a fast train.", "The bus is blue and has forty seats."], 1,
      "Thesis statement = menyatakan posisi/argumen penulis secara jelas.",
      "Analytical Exposition diawali Thesis yang menyajikan sudut pandang penulis terhadap isu tertentu, diikuti Arguments dan Reiteration.",
      "Structure of Analytical Exposition: Thesis -> Arguments -> Reiteration.",
      "Hortatory berakhir dengan recommendation ('should'); Analytical berakhir dengan reiteration."),
    qItem("sma11-eko-1", 11, "Ekonomi", "Pendapatan Nasional (PDB / GDP Pendekatan Pengeluaran)", "Sulit",
      "Diketahui data suatu negara (dalam triliun Rp): Konsumsi (C) = 600, Investasi (I) = 250, Pengeluaran Pemerintah (G) = 200, Ekspor (X) = 150, Impor (M) = 100. Besar PDB dengan pendekatan pengeluaran adalah...",
      ["Rp1.000 triliun", "Rp1.100 triliun", "Rp1.200 triliun", "Rp1.300 triliun", "Rp950 triliun"], 1,
      "Gunakan rumus makroekonomi: Y = C + I + G + (X - M).",
      "PDB = 600 + 250 + 200 + (150 - 100) = 1.050 + 50 = Rp1.100 triliun.",
      "Tiga pendekatan PDB: Produksi (nilai tambah), Pendapatan (w+r+i+p), dan Pengeluaran (C+I+G+X-M).",
      "Hati-hati: Impor (M) selalu DIKURANGKAN, bukan ditambahkan."),
    qItem("sma11-sej-1", 11, "Sejarah", "Pergerakan Nasional Indonesia", "Mudah",
      "Organisasi modern pertama di Indonesia yang berdiri pada 20 Mei 1908 dan menjadi tonggak Hari Kebangkitan Nasional adalah...",
      ["Sarekat Islam", "Indische Partij", "Budi Utomo", "Perhimpunan Indonesia", "Taman Siswa"], 2,
      "20 Mei = Hari Kebangkitan Nasional (dr. Soetomo & dr. Wahidin Sudirohusodo).",
      "Budi Utomo didirikan oleh pelajar STOVIA pada 20 Mei 1908 yang menandai lahirnya perjuangan kemerdekaan berbasis organisasi modern.",
      "Pergerakan nasional beralih dari perjuangan fisik kedaerahan ke diplomasi dan organisasi nasional.",
      "1908 Budi Utomo -> 1928 Sumpah Pemuda -> 1945 Proklamasi."),
    qItem("sma11-geo-1", 11, "Geografi", "Dinamika Kependudukan (Rasio Ketergantungan)", "Sedang",
      "Suatu wilayah memiliki 20 juta penduduk usia 0–14 tahun, 100 juta penduduk usia 15–64 tahun, dan 10 juta penduduk usia ≥65 tahun. Angka beban ketergantungan (Dependency Ratio) wilayah tersebut adalah...",
      ["20", "25", "30", "35", "40"], 2,
      "DR = ((Penduduk Non-Produktif) / (Penduduk Produktif 15–64)) × 100.",
      "DR = ((20 + 10) / 100) × 100 = 30. Artinya setiap 100 penduduk usia produktif menanggung 30 penduduk usia non-produktif.",
      "Semakin kecil Dependency Ratio (di bawah 50), semakin besar peluang bonus demografi.",
      "Produktif = 15–64 tahun; Non-produktif = <15 tahun + ≥65 tahun."),
    qItem("sma11-sos-1", 11, "Sosiologi", "Stratifikasi & Diferensiasi Sosial", "Sedang",
      "Pengelompokan masyarakat berdasarkan suku bangsa, agama, dan profesi tanpa adanya tingkatan tinggi-rendah disebut...",
      ["Stratifikasi sosial tertutup", "Diferensiasi sosial", "Konflik kelas sosial", "Kesenjangan vertikal", "Asimilasi paksa"], 1,
      "Diferensiasi = horizontal (setara/berbeda); Stratifikasi = vertikal (bertingkat).",
      "Diferensiasi sosial membedakan masyarakat secara horizontal berdasarkan ciri fisik, budaya, atau sosial yang berkedudukan setara.",
      "Masyarakat majemuk membutuhkan sikap toleransi untuk menjaga integrasi sosial.",
      "Horizontal/setara = Diferensiasi; Vertikal/berlapis = Stratifikasi."),
    qItem("sma11-ppkn-1", 11, "Pendidikan Pancasila", "Demokrasi Pancasila & Pembagian Kekuasaan", "Sedang",
      "Dalam sistem ketatanegaraan Indonesia pasca-amandemen UUD 1945, lembaga negara yang berwenang menguji undang-undang terhadap UUD NRI Tahun 1945 (judicial review) adalah...",
      ["Mahkamah Agung", "Mahkamah Konstitusi", "Komisi Yudisial", "Dewan Perwakilan Daerah", "Badan Pemeriksa Keuangan"], 1,
      "UU terhadap UUD = MK; Peraturan di bawah UU terhadap UU = MA.",
      "Pasal 24C ayat (1) UUD NRI 1945 menetapkan bahwa Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji UU terhadap UUD.",
      "Kekuasaan kehakiman merdeka dijalankan oleh MA dan MK (Pasal 24 UUD 1945).",
      "MK menguji UU vs UUD; MA menguji peraturan di bawah UU vs UU."),

    /* ---------- KELAS 12 SMA (FASE F) ---------- */
    qItem("sma12-mat-1", 12, "Matematika", "Integral Tentu", "Sedang",
      "Nilai dari integral tentu ∫₀² (3x² + 2x) dx adalah...",
      ["8", "10", "12", "14", "16"], 2,
      "Antiturunan 3x² adalah x³ dan antiturunan 2x adalah x², lalu hitung F(2) - F(0).",
      "∫(3x² + 2x) dx = x³ + x². Evaluasi batas 0 sampai 2: (2³ + 2²) - (0 + 0) = 8 + 4 = 12.",
      "Teorema Dasar Kalkulus: ∫ₐᵇ f(x) dx = F(b) - F(a).",
      "Cek ulang antiturunan dengan menurunkannya kembali: d/dx(x³ + x²) = 3x² + 2x."),
    qItem("sma12-mat-2", 12, "Matematika", "Peluang & Kombinatorika", "Sedang",
      "Dari 6 siswa berprestasi akan dipilih 2 orang untuk mewakili sekolah dalam lomba debat (tanpa membedakan urutan). Banyak cara pemilihan yang mungkin adalah...",
      ["12", "15", "18", "30", "36"], 1,
      "Tanpa urutan = Kombinasi C(6,2) = (6 × 5) / 2!.",
      "C(6,2) = 6! / (2! × 4!) = (6 × 5) / 2 = 15 cara.",
      "Urutan penting = Permutasi; Urutan tidak penting (tim/delegasi) = Kombinasi.",
      "Pemilihan panitia tanpa jabatan khusus selalu memakai Kombinasi."),
    qItem("sma12-fis-1", 12, "Fisika", "Rangkaian Listrik Arus Searah (Hukum Kirchhoff)", "Sulit",
      "Dua resistor masing-masing 6 Ω dan 3 Ω dirangkai paralel, lalu dihubungkan seri dengan resistor 2 Ω dan baterai 12 V (hambatan dalam diabaikan). Arus total yang keluar dari baterai adalah...",
      ["1 A", "2 A", "3 A", "4 A", "6 A"], 2,
      "Hitung paralel 6 Ω || 3 Ω = (6×3)/(6+3) = 2 Ω, lalu jumlahkan dengan seri 2 Ω!",
      "Rp = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω. R_total = Rp + 2 Ω = 4 Ω. Arus total I = V / R_total = 12 / 4 = 3 A.",
      "Seri: R_s = R1 + R2; Paralel 2 resistor: R_p = (R1 × R2) / (R1 + R2).",
      "Paralel dua resistor berbeda selalu lebih kecil dari resistor terkecilnya."),
    qItem("sma12-kim-1", 12, "Kimia", "Redoks & Sel Volta", "Sedang",
      "Pada sel Volta (sel galvani), reaksi yang berlangsung pada elektrode Anode dan Katode berturut-turut adalah...",
      ["Anode = Oksidasi (-), Katode = Reduksi (+)", "Anode = Reduksi (+), Katode = Oksidasi (-)", "Anode = Reduksi (-), Katode = Oksidasi (+)", "Keduanya mengalami oksidasi", "Keduanya mengalami reduksi"], 0,
      "Jembatan keledai klasik: KRAO (Katode Reduksi, Anode Oksidasi) & KPAN untuk Sel Volta!",
      "Pada semua sel elektrokimia berlaku KRAO (Katode Reduksi, Anode Oksidasi). Khusus Sel Volta berlaku KPAN (Katode Positif, Anode Negatif).",
      "Sel Volta mengubah energi kimia menjadi energi listrik secara spontan (E°sel > 0).",
      "Volta = KPAN; Elektrolisis = KNAP; keduanya selalu KRAO."),
    qItem("sma12-bio-1", 12, "Biologi", "Sintesis Protein (Transkripsi & Translasi)", "Sulit",
      "Jika urutan basa nitrogen pada rantai DNA template (sense/antisense cetakan) adalah 3'-TAC GGA CTT-5', maka urutan kodon pada mRNA hasil transkripsi adalah...",
      ["5'-AUG CCU GAA-3'", "5'-ATG CCT GAA-3'", "5'-UAC GGA CUU-3'", "5'-AUG GGA CUU-3'", "5'-UAG CCU GUA-3'"], 0,
      "Di RNA tidak ada Timin (T), diganti Urasil (U): A->U, T->A, C->G, G->C.",
      "Pasangan komplemen transkripsi DNA -> mRNA: T->A, A->U, C->G, G->C. Maka 3'-TAC GGA CTT-5' ditranskripsi menjadi 5'-AUG CCU GAA-3'.",
      "Transkripsi berlangsung di nukleus membentuk mRNA; translasi berlangsung di ribosom membentuk polipeptida.",
      "Eliminasi dulu semua opsi yang mengandung huruf T jika ditanya mRNA!"),
    qItem("sma12-bind-1", 12, "Bahasa Indonesia", "Teks Editorial & Opini Redaksi", "Sedang",
      "Bagian teks editorial yang berisi pandangan, kritik, atau keberpihakan redaksi terhadap isu aktual berdasarkan fakta di lapangan disebut...",
      ["Berita langsung (straight news)", "Argumentasi / Opini redaksi", "Orientasi fiksi", "Sinopsis novel", "Daftar pustaka"], 1,
      "Editorial (tajuk rencana) = sikap resmi redaksi media terhadap isu hangat.",
      "Teks editorial memuat pengenalan isu (tesis), penyampaian argumen/opini redaksi berbasis fakta, dan penegasan ulang/rekomendasi.",
      "Bedakan fakta (dapat diverifikasi data/waktu) dan opini (penilaian/saran redaksi).",
      "Opini editorial selalu didukung fakta aktual dan diakhiri saran/solusi."),
    qItem("sma12-bing-1", 12, "Bahasa Inggris", "Conditional Sentences (Type 2 & 3)", "Sedang",
      "If Raka had studied harder for the final exam, he ___ a much higher score.",
      ["will get", "would get", "would have gotten", "gets", "had gotten"], 2,
      "If + Past Perfect (had + V3) = Conditional Type 3 -> would have + V3.",
      "Conditional Sentence Type 3 menyatakan pengandaian masa lampau yang tidak terjadi: If + S + had + V3, S + would have + V3.",
      "Type 1: V1 -> will V1; Type 2: V2 -> would V1; Type 3: had V3 -> would have V3.",
      "Lihat klausa 'if' dulu untuk memastikan tipe conditional."),
    qItem("sma12-eko-1", 12, "Ekonomi", "Persamaan Dasar Akuntansi", "Mudah",
      "Sebuah perusahaan jasa memiliki total Aset Rp180.000.000 dan total Liabilitas (Utang) Rp65.000.000. Besar Ekuitas (Modal) perusahaan tersebut adalah...",
      ["Rp115.000.000", "Rp125.000.000", "Rp245.000.000", "Rp105.000.000", "Rp110.000.000"], 0,
      "Persamaan dasar akuntansi: Aset = Liabilitas + Ekuitas.",
      "Ekuitas = Aset - Liabilitas = Rp180.000.000 - Rp65.000.000 = Rp115.000.000.",
      "Persamaan akuntansi harus selalu seimbang (balance) pada setiap transaksi.",
      "Aset = Utang + Modal."),
    qItem("sma12-sej-1", 12, "Sejarah", "Sejarah Kontemporer & Reformasi 1998", "Mudah",
      "Salah satu agenda utama Gerakan Reformasi 1998 di Indonesia yang berhasil diwujudkan melalui amandemen UUD 1945 adalah...",
      ["Pembatasan masa jabatan Presiden maksimal dua periode dan otonomi daerah", "Pengembalian sistem tanam paksa", "Pembubaran seluruh partai politik peserta pemilu", "Penghapusan Mahkamah Agung", "Penggabungan kekuasaan legislatif dan yudikatif"], 0,
      "Ingat 6 Agenda Reformasi 1998: amandemen UUD, penghapusan dwifungsi, supremasi hukum, pemberantasan KKN, otonomi daerah.",
      "Amandemen UUD NRI 1945 (1999–2002) membatasi masa jabatan Presiden/Wapres maksimal 2 periode (Pasal 7), memperkuat otonomi daerah (Pasal 18), serta membentuk MK dan DPD.",
      "Reformasi 1998 membuka era demokratisasi, kebebasan pers, dan pemilu langsung.",
      "Pasal 7 UUD 1945 hasil amandemen: 5 tahun, dapat dipilih kembali untuk 1 kali masa jabatan."),
    qItem("sma12-geo-1", 12, "Geografi", "Penginderaan Jauh & SIG", "Sedang",
      "Kemampuan Sistem Informasi Geografis (SIG) untuk menggabungkan beberapa peta tematik (seperti peta kemiringan lereng, curah hujan, dan jenis tanah) guna menentukan zona rawan longsor disebut analisis...",
      ["Overlay (tumpang susun)", "Interpolasi suara", "Ekstrapolasi penduduk", "Klasifikasi iklim Koppen", "Proyeksi azimutal"], 0,
      "Tumpang susun beberapa layer peta tematik = Overlay!",
      "Analisis overlay menggabungkan dua atau lebih layer data spasial untuk menghasilkan informasi wilayah baru seperti pemetaan risiko bencana.",
      "Fungsi analisis SIG utama: Overlay, Buffering (jarak jangkauan), Networking (jaringan jalan), dan 3D Analysis.",
      "Tumpang susun peta = Overlay; Radius jarak = Buffering."),
    qItem("sma12-sos-1", 12, "Sosiologi", "Perubahan Sosial & Ketimpangan", "Sedang",
      "Ketika kemajuan teknologi komunikasi berkembang sangat cepat, namun kesiapan etika digital masyarakat tertinggal sehingga memicu maraknya hoaks, kondisi tersebut dalam sosiologi disebut...",
      ["Cultural lag (ketertinggalan budaya)", "Cultural shock", "Akulturasi harmonis", "Difusi terencana", "Sosialisasi primer"], 0,
      "Teknologi (budaya material) melaju lebih cepat daripada norma/nilai (non-material) = Cultural Lag.",
      "William F. Ogburn menyebut kesenjangan kecepatan antara perkembangan unsur budaya material (teknologi) dan non-material (norma/hukum/etika) sebagai cultural lag.",
      "Perubahan sosial dapat bersifat evolutif/revolutif, direncanakan/tidak direncanakan.",
      "Tertinggalnya norma di belakang teknologi = Cultural Lag."),
    qItem("sma12-ppkn-1", 12, "Pendidikan Pancasila", "Perlindungan & Penegakan HAM serta IPTEK", "Sedang",
      "Sikap selektif yang paling mencerminkan nilai sila keempat Pancasila dalam menyikapi arus informasi digital dan media sosial adalah...",
      ["Menyebarkan berita sensasional tanpa verifikasi demi viral", "Mengutamakan musyawarah, verifikasi fakta, dan menghargai perbedaan pendapat secara santun di ruang digital", "Memblokir seluruh akses teknologi dari luar negeri", "Memaksakan opini pribadi dengan ujaran kebencian", "Menolak seluruh bentuk partisipasi publik"], 1,
      "Sila keempat: kerakyatan, musyawarah, etika berpendapat, dan tanggung jawab publik.",
      "Pengamalan sila keempat di era digital berarti menggunakan ruang publik secara demokratis, anti-hoaks, menghargai kebebasan berpendapat yang bertanggung jawab, dan mengutamakan dialog konstruktif.",
      "Pancasila menjadi filter normatif agar kemajuan IPTEK tetap humanis dan berkeadilan.",
      "Kebebasan berekspresi dijamin Pasal 28E UUD 1945 namun dibatasi hak orang lain (Pasal 28J).")
  ];

  /* ==================== GENERATOR PROSEDURAL OFFLINE SMP & SMA ==================== */
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function makeNumericOptions(correct, offsets, unit, count) {
    const seen = new Set([correct]);
    const vals = [correct];
    for (let i = 0; i < offsets.length && vals.length < count; i++) {
      const cand = correct + offsets[i];
      if (!seen.has(cand)) {
        seen.add(cand);
        vals.push(cand);
      }
    }
    let step = 1;
    while (vals.length < count) {
      const cand = correct + step * 2;
      if (!seen.has(cand)) { seen.add(cand); vals.push(cand); }
      step++;
    }
    // Fisher-Yates shuffle
    for (let i = vals.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = vals[i]; vals[i] = vals[j]; vals[j] = tmp;
    }
    const fmt = (v) => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2))).replace(".", ",")) + (unit ? " " + unit : "");
    return {
      opsi: vals.map(fmt),
      kunci: vals.indexOf(correct)
    };
  }

  const SmpSmaGenerator = {
    generate(kelas, mapelFilter, count) {
      const k = Number(kelas);
      const meta = SMPSMA_GRADE_META[k] || SMPSMA_GRADE_META[7];
      const n = Math.max(1, Math.min(50, Number(count) || 5));
      const out = [];
      const ts = Date.now();

      for (let i = 0; i < n; i++) {
        const uid = `gen-${meta.jenjang.toLowerCase()}${k}-${ts}-${i}-${Math.random().toString(36).slice(2, 6)}`;
        const targetMapel = (mapelFilter && mapelFilter !== "ALL") ? mapelFilter : null;
        let q = null;

        if (k <= 9) {
          // SMP Procedural generators
          if (!targetMapel || targetMapel === "Matematika") {
            const pick = i % 3;
            if (pick === 0) {
              // PLSV: ax + b = c
              const a = randInt(2, 7);
              const x = randInt(2, 12);
              const b = randInt(3, 18);
              const c = a * x + b;
              const opt = makeNumericOptions(x, [-2, -1, 1, 2, 3], "", 4);
              q = qItem(uid, k, "Matematika", "Aljabar & PLSV (Generator)", "Sedang",
                `Jika ${a}x + ${b} = ${c}, maka nilai dari x adalah...`,
                opt.opsi, opt.kunci,
                `Pindahkan +${b} ke ruas kanan menjadi -${b}, lalu bagi dengan ${a}.`,
                `${a}x = ${c} - ${b} = ${c - b}, maka x = ${c - b} / ${a} = ${x}.`,
                "Persamaan Linear Satu Variabel diselesaikan dengan operasi invers yang seimbang di kedua ruas.",
                "Selalu substitusi balik jawaban x ke persamaan awal untuk memastikan 100% benar.");
            } else if (pick === 1) {
              // Pythagoras scaled triples
              const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]];
              const t = triples[randInt(0, triples.length - 1)];
              const opt = makeNumericOptions(t[2], [-2, -1, 1, 2, 3], "cm", 4);
              const svg = `<svg viewBox="0 0 240 140" width="240" height="140" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="140" rx="10" fill="#f8fafc" stroke="#cbd5e1"/><polygon points="55,115 175,115 55,28" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/><rect x="55" y="103" width="12" height="12" fill="none" stroke="#059669" stroke-width="1.8"/><text x="108" y="132" font-size="12" font-weight="700" fill="#0f172a">${t[0]} cm</text><text x="16" y="76" font-size="12" font-weight="700" fill="#0f172a">${t[1]} cm</text><text x="122" y="66" font-size="12" font-weight="700" fill="#dc2626">c = ?</text></svg>`;
              q = qItem(uid, k, "Matematika", "Teorema Pythagoras (Generator Visual)", "Sedang",
                `Sebuah segitiga siku-siku memiliki panjang dua sisi penyikunya ${t[0]} cm dan ${t[1]} cm. Panjang sisi miring (hipotenusa) c adalah...`,
                opt.opsi, opt.kunci,
                "Gunakan c = √(a² + b²) atau kenali pola tripel Pythagoras.",
                `c = √(${t[0]}² + ${t[1]}²) = √(${t[0]*t[0]} + ${t[1]*t[1]}) = √${t[2]*t[2]} = ${t[2]} cm.`,
                "Teorema Pythagoras: kuadrat sisi miring sama dengan jumlah kuadrat sisi penyikunya.",
                "Sisi miring selalu sisi terpanjang di depan sudut 90°.", null, svg);
            } else {
              // Barisan aritmetika
              const a = randInt(3, 15);
              const d = randInt(2, 7);
              const nTerm = randInt(8, 15);
              const un = a + (nTerm - 1) * d;
              const opt = makeNumericOptions(un, [-d, d, 2 * d, -2 * d], "", 4);
              q = qItem(uid, k, "Matematika", "Pola Bilangan & Barisan Aritmetika (Generator)", "Sedang",
                `Diketahui barisan aritmetika: ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ... Nilai suku ke-${nTerm} (U_${nTerm}) adalah...`,
                opt.opsi, opt.kunci,
                "Gunakan rumus U_n = a + (n - 1)b.",
                `Suku pertama a = ${a}, beda b = ${d}. Maka U_${nTerm} = ${a} + (${nTerm} - 1) × ${d} = ${a} + ${(nTerm - 1) * d} = ${un}.`,
                "Barisan aritmetika memiliki selisih (beda) tetap antarsuku berurutan.",
                "Jangan lupa mengalikan beda dengan (n - 1), bukan n.");
            }
          } else if (targetMapel === "IPA") {
            const pick = i % 2;
            if (pick === 0) {
              // Hukum Ohm
              const r = randInt(2, 12);
              const cur = randInt(2, 8);
              const v = r * cur;
              const opt = makeNumericOptions(cur, [-1, 1, 2, 3], "A", 4);
              q = qItem(uid, k, "IPA", "Listrik Dinamis — Hukum Ohm (Generator)", "Sedang",
                `Sebuah hambatan ${r} Ω dihubungkan dengan sumber tegangan ${v} V. Kuat arus listrik yang mengalir pada hambatan tersebut adalah...`,
                opt.opsi, opt.kunci,
                "Hukum Ohm: I = V / R.",
                `I = ${v} V / ${r} Ω = ${cur} A.`,
                "Kuat arus berbanding lurus dengan tegangan dan berbanding terbalik dengan hambatan.",
                "V = I × R.");
            } else {
              // Usaha W = F * s
              const f = randInt(15, 60);
              const s = randInt(2, 10);
              const w = f * s;
              const opt = makeNumericOptions(w, [-f, f, 20, -10], "J", 4);
              q = qItem(uid, k, "IPA", "Usaha & Energi (Generator)", "Mudah",
                `Gaya sebesar ${f} N mendorong peti secara horizontal sehingga berpindah sejauh ${s} m searah gaya. Usaha yang dilakukan adalah...`,
                opt.opsi, opt.kunci,
                "W = F × s.",
                `W = ${f} N × ${s} m = ${w} J.`,
                "Usaha fisika terjadi bila gaya menghasilkan perpindahan.",
                "Pastikan gaya dalam Newton dan jarak dalam meter -> hasil Joule.");
            }
          } else {
            // Variasi berbasis curated bank dengan variasi framing/opsi teracak
            const base = SMP_CURATED_QUESTIONS.filter(x => x.mapel === targetMapel);
            const src = base.length ? base[i % base.length] : SMP_CURATED_QUESTIONS[i % SMP_CURATED_QUESTIONS.length];
            q = Object.assign({}, src, { id: uid, kelas: k, isGenerated: true });
          }
        } else {
          // SMA Procedural generators (5 options A-E)
          if (!targetMapel || targetMapel === "Matematika") {
            const pick = i % 3;
            if (pick === 0) {
              // Turunan polinomial f'(x0)
              const a = randInt(1, 4);
              const b = randInt(2, 6);
              const c = randInt(1, 9);
              const x0 = randInt(1, 4);
              const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
              const opt = makeNumericOptions(ans, [-4, -2, 2, 4, 6], "", 5);
              q = qItem(uid, k, "Matematika", "Kalkulus — Turunan Fungsi (Generator)", "Sedang",
                `Jika f(x) = ${a}x³ + ${b}x² + ${c}x - 5, maka nilai f'(${x0}) adalah...`,
                opt.opsi, opt.kunci,
                `f'(x) = ${3 * a}x² + ${2 * b}x + ${c}, lalu masukkan x = ${x0}.`,
                `f'(x) = ${3 * a}x² + ${2 * b}x + ${c}. Maka f'(${x0}) = ${3 * a}(${x0 * x0}) + ${2 * b}(${x0}) + ${c} = ${ans}.`,
                "Turunan suku axⁿ adalah n·axⁿ⁻¹.",
                "Konstanta (-5) hilang saat diturunkan.");
            } else if (pick === 1) {
              // Determinan matriks 2x2
              const a = randInt(2, 8), b = randInt(1, 6), c = randInt(1, 5), d = randInt(2, 9);
              const det = a * d - b * c;
              const opt = makeNumericOptions(det, [-3, -1, 2, 4, 6], "", 5);
              q = qItem(uid, k, "Matematika", "Matriks — Determinan 2×2 (Generator)", "Mudah",
                `Diketahui matriks M = [[${a}, ${b}], [${c}, ${d}]]. Nilai determinan matriks M adalah...`,
                opt.opsi, opt.kunci,
                "det(M) = (a × d) - (b × c).",
                `det(M) = (${a} × ${d}) - (${b} × ${c}) = ${a * d} - ${b * c} = ${det}.`,
                "Determinan 2×2 adalah selisih hasil kali diagonal utama dan diagonal samping.",
                "Selalu utamakan diagonal utama (kiri atas ke kanan bawah) terlebih dahulu.");
            } else {
              // Integral tentu ∫_0^u (2x + k) dx
              const u = randInt(2, 6);
              const c = randInt(1, 7);
              const ans = u * u + c * u;
              const opt = makeNumericOptions(ans, [-4, -2, 2, 4, 5], "", 5);
              q = qItem(uid, k, "Matematika", "Kalkulus — Integral Tentu (Generator)", "Sedang",
                `Nilai dari integral tentu ∫₀^${u} (2x + ${c}) dx adalah...`,
                opt.opsi, opt.kunci,
                `Antiturunan (2x + ${c}) adalah x² + ${c}x.`,
                `[x² + ${c}x] dari 0 hingga ${u} = (${u}² + ${c}×${u}) - 0 = ${u * u} + ${c * u} = ${ans}.`,
                "Integral tentu F(b) - F(a) menyatakan luas bertanda di bawah kurva.",
                "Batas bawah 0 pada polinomial tanpa suku konstan membuat F(0) = 0.");
            }
          } else if (targetMapel === "Fisika") {
            const a = randInt(2, 6);
            const t = randInt(3, 8);
            const v0 = randInt(0, 6);
            const s = v0 * t + 0.5 * a * t * t;
            const opt = makeNumericOptions(s, [-10, -5, 5, 10, 15], "m", 5);
            q = qItem(uid, k, "Fisika", "Kinematika GLBB (Generator)", "Sedang",
              `Sebuah benda bergerak lurus dengan kecepatan awal ${v0} m/s dan percepatan tetap ${a} m/s². Jarak yang ditempuh benda selama ${t} detik adalah...`,
              opt.opsi, opt.kunci,
              "Gunakan s = v₀t + ½at².",
              `s = (${v0} × ${t}) + ½(${a})(${t}²) = ${v0 * t} + ${0.5 * a * t * t} = ${s} m.`,
              "GLBB memiliki percepatan konstan sehingga grafik v-t berbentuk garis lurus miring.",
              "Cek satuan SI: m/s, m/s², s -> hasil dalam meter.");
          } else if (targetMapel === "Kimia") {
            const p = randInt(1, 4);
            const conc = Math.pow(10, -p);
            const opt = makeNumericOptions(p, [-1, 1, 2, 14 - p - p], "", 5);
            q = qItem(uid, k, "Kimia", "Larutan Asam Kuat — pH (Generator)", "Sedang",
              `Larutan asam kuat HNO₃ memiliki konsentrasi 10⁻${p} M (${conc} M). Nilai pH larutan tersebut pada 25°C adalah...`,
              opt.opsi, opt.kunci,
              "Asam kuat monovalen: [H⁺] = M, sehingga pH = -log(10⁻ⁿ) = n.",
              `HNO₃ terionisasi sempurna menghasilkan [H⁺] = 10⁻${p} M, maka pH = -log(10⁻${p}) = ${p}.`,
              "Asam kuat umum: HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄.",
              "Jangan tertukar pH dan pOH: pH < 7 menandakan asam.");
          } else if (targetMapel === "Ekonomi") {
            const c = randInt(300, 700);
            const inv = randInt(120, 300);
            const g = randInt(100, 250);
            const x = randInt(90, 200);
            const m = randInt(60, 140);
            const pdb = c + inv + g + (x - m);
            const opt = makeNumericOptions(pdb, [2 * m, -50, 50, -100, 100], "T", 5);
            q = qItem(uid, k, "Ekonomi", "Pendapatan Nasional — PDB (Generator)", "Sedang",
              `Data ekonomi suatu negara (triliun Rp): C = ${c}, I = ${inv}, G = ${g}, X = ${x}, M = ${m}. Besar PDB pendekatan pengeluaran adalah...`,
              opt.opsi, opt.kunci,
              "Y = C + I + G + (X - M).",
              `PDB = ${c} + ${inv} + ${g} + (${x} - ${m}) = ${pdb} triliun Rp.`,
              "Ekspor neto = X - M; impor mengurangi PDB domestik.",
              "Pastikan M dikurangkan, bukan dijumlahkan.");
          } else {
            const base = SMA_CURATED_QUESTIONS.filter(x => x.mapel === targetMapel);
            const src = base.length ? base[i % base.length] : SMA_CURATED_QUESTIONS[i % SMA_CURATED_QUESTIONS.length];
            q = Object.assign({}, src, { id: uid, kelas: k, isGenerated: true });
          }
        }

        if (q) {
          q.isGenerated = true;
          out.push(q);
        }
      }
      return out;
    }
  };

  /* ==================== MODUL RINGKASAN PERPUSTAKAAN SMP & SMA ==================== */
  const SMPSMA_STUDY_MODULES = {
    SMP: [
      { title: "📐 Ringkasan Matematika SMP (Fase D: Aljabar, Pythagoras, SPLDV, Kuadrat & Statistika)", keywords: "matematika smp aljabar pythagoras spldv kuadrat tabung statistika", body: "<ul><li><strong>Bilangan & Aljabar (K7):</strong> Operasi bulat, pecahan, perbandingan senilai (a1/b1 = a2/b2) & berbalik nilai (a1·b1 = a2·b2), serta PLSV.</li><li><strong>Geometri & SPLDV (K8):</strong> Teorema Pythagoras (a² + b² = c²; tripel 3-4-5, 5-12-13, 8-15-17), gradien garis, SPLDV (eliminasi-substitusi), dan Mean-Median-Modus.</li><li><strong>Fungsi Kuadrat & Bangun Lengkung (K9):</strong> Pemfaktoran ax²+bx+c=0, volume tabung (πr²t), kerucut (⅓πr²t), dan bola (⁴⁄₃πr³).</li></ul>" },
      { title: "🔬 Ringkasan IPA SMP (Besaran SI, Ekosistem, Gaya/Usaha, Gelombang, Listrik & Genetika)", keywords: "ipa smp fisika biologi kimia besaran usaha listrik ohm mendel", body: "<ul><li><strong>Besaran SI & Zat (K7):</strong> 7 besaran pokok (PaMaWaSuKuInJu), perubahan fisika vs kimia, dan jaring-jaring makanan.</li><li><strong>Mekanika & Tubuh (K8):</strong> Hukum Newton, Usaha W = F·s, pesawat sederhana, sistem pencernaan & pernapasan, cepat rambat gelombang v = λ·f.</li><li><strong>Listrik & Pewarisan Sifat (K9):</strong> Hukum Ohm V = I·R, rangkaian seri-paralel, daya P = V·I, serta hukum Mendel (monohibrid dominan penuh F2 = 3:1).</li></ul>" },
      { title: "🌍 Ringkasan IPS & Pendidikan Pancasila SMP (Interaksi, Ekonomi, Globalisasi, UUD 1945)", keywords: "ips ppkn pancasila smp interaksi ekonomi mobilitas globalisasi uud bpupki", body: "<ul><li><strong>IPS Terpadu:</strong> Syarat interaksi sosial (kontak + komunikasi), produksi-distribusi-konsumsi, mobilitas vertikal/horizontal, serta peluang & tantangan globalisasi bagi UMKM.</li><li><strong>Pendidikan Pancasila:</strong> Sejarah BPUPKI (1 Juni 1945) & PPKI (18 Agustus 1945), 4 norma masyarakat, hierarki UU No. 12/2011, dan Pasal 1 ayat (2) UUD NRI 1945 (kedaulatan rakyat menurut UUD).</li></ul>" },
      { title: "📖 Ringkasan Bahasa Indonesia & Bahasa Inggris SMP (Teks Kurikulum Merdeka)", keywords: "bahasa indonesia inggris smp deskripsi prosedur eksplanasi pidato tense passive", body: "<ul><li><strong>Bahasa Indonesia:</strong> Teks Deskripsi (K7), Prosedur (imperatif), Eksplanasi (kausalitas, K8), dan Pidato Persuasif (Ethos-Pathos-Logos, K9).</li><li><strong>Bahasa Inggris:</strong> Simple Present (rutinitas/deskripsi), Simple Past (Recount, V2), Narrative, dan Passive Voice (to be + V3).</li></ul>" }
    ],
    SMA: [
      { title: "📐 Ringkasan Matematika SMA (Fase E & F: Logaritma, Trigonometri, Matriks, Kalkulus & Peluang)", keywords: "matematika sma eksponen logaritma trigonometri matriks turunan integral peluang", body: "<ul><li><strong>Kelas 10 (Fase E):</strong> Eksponen, logaritma ᵃlog(aⁿ)=n, trigonometri segitiga siku-siku (DeMi, SaMi, DeSa), dan statistika sebaran.</li><li><strong>Kelas 11 (Fase F):</strong> Matriks & determinan (ad-bc), lingkaran, polinomial, limit, dan turunan f'(x) = n·axⁿ⁻¹.</li><li><strong>Kelas 12 (Fase F):</strong> Integral tentu F(b)-F(a), kaidah pencacahan, permutasi (urutan penting) vs kombinasi (urutan bebas), dan peluang kejadian majemuk.</li></ul>" },
      { title: "⚛️ Ringkasan IPA SMA (Fisika, Kimia & Biologi Kurikulum Merdeka)", keywords: "fisika kimia biologi sma glbb fluida listrik redoks asam basa genetika", body: "<ul><li><strong>Fisika:</strong> GLBB (s = v₀t + ½at²), tekanan hidrostatis Ph = ρgh, rangkaian seri-paralel & Hukum Kirchhoff, induksi elektromagnetik.</li><li><strong>Kimia:</strong> Konfigurasi elektron & sistem periodik, stoikiometri mol, pH asam kuat (-log[H⁺]), kesetimbangan, dan elektrokimia (Volta: KPAN + KRAO).</li><li><strong>Biologi:</strong> Keanekaragaman hayati (gen-jenis-ekosistem), sistem organ (vena pulmonalis kaya O₂), enzim/metabolisme, dan sintesis protein (transkripsi DNA -> mRNA).</li></ul>" },
      { title: "📊 Ringkasan IPS & Pendidikan Pancasila SMA (Ekonomi, Sejarah, Geografi, Sosiologi, PPKn)", keywords: "ekonomi sejarah geografi sosiologi ppkn sma pdb akuntansi reformasi sig overlay cultural lag", body: "<ul><li><strong>Ekonomi:</strong> Biaya peluang (1 alternatif terbaik), PDB Pengeluaran Y = C + I + G + (X - M), dan Persamaan Dasar Akuntansi (Aset = Liabilitas + Ekuitas).</li><li><strong>Sejarah:</strong> Sumber primer vs sekunder, Kebangkitan Nasional 1908, Proklamasi 1945, hingga Agenda Reformasi 1998 & Amandemen UUD 1945.</li><li><strong>Geografi & Sosiologi:</strong> Pendekatan keruangan/ekologi/kompleks wilayah, Dependency Ratio, analisis SIG (Overlay/Buffering), ciri non-etis sosiologi, diferensiasi vs stratifikasi, dan Cultural Lag.</li><li><strong>Pendidikan Pancasila:</strong> Pancasila ideologi terbuka (nilai dasar, instrumental, praksis), kewenangan MK vs MA, dan etika demokrasi di era digital.</li></ul>" },
      { title: "✍️ Ringkasan Bahasa Indonesia & Bahasa Inggris SMA (Karya Ilmiah, Editorial & Academic English)", keywords: "bahasa indonesia inggris sma lho karya ilmiah editorial exposition conditional", body: "<ul><li><strong>Bahasa Indonesia:</strong> Laporan Hasil Observasi (objektif-klasifikatif), Karya Ilmiah (rumusan masalah spesifik & terukur), dan Teks Editorial (opini redaksi berbasis fakta).</li><li><strong>Bahasa Inggris:</strong> Narrative Text (Orientation–Complication–Resolution), Analytical vs Hortatory Exposition, dan Conditional Sentences (Type 1, 2, 3).</li></ul>" }
    ]
  };

  const SMPSMA_OFFICIAL_BOOKS = {
    SMP: [
      { title: "📚 Katalog Buku Resmi SMP Kelas 7–9 (SIBI Kemendikdasmen)", desc: "Unduh gratis buku teks resmi Kurikulum Merdeka Matematika, IPA, IPS, Bahasa Indonesia, Bahasa Inggris & Pendidikan Pancasila SMP.", url: "https://buku.kemdikbud.go.id/katalog/buku-kurikulum-merdeka", license: "Gratis • Resmi Kemendikdasmen RI" },
      { title: "🏫 Portal Rumah Pendidikan Kemendikdasmen", desc: "Akses modul ajar, latihan asesmen, dan sumber belajar digital resmi SMP Fase D.", url: "https://rumah.pendidikan.go.id/", license: "Gratis • Edukasi Non-Komersial" }
    ],
    SMA: [
      { title: "📚 Katalog Buku Resmi SMA Kelas 10–12 (SIBI Kemendikdasmen)", desc: "Unduh gratis buku teks resmi Kurikulum Merdeka Fase E & Fase F (Matematika, Fisika, Kimia, Biologi, Ekonomi, Sejarah, Geografi, Sosiologi, Bahasa & Pancasila).", url: "https://buku.kemdikbud.go.id/katalog/buku-kurikulum-merdeka", license: "Gratis • Resmi Kemendikdasmen RI" },
      { title: "🎓 Portal Resmi SNPMB (Persiapan Lanjut SMA -> PTN)", desc: "Informasi resmi seleksi masuk PTN (SNBP & UTBK-SNBT) bagi siswa kelas 12 SMA.", url: "https://snpmb.bppp.kemdikbud.go.id/", license: "Gratis • Portal Resmi SNPMB" }
    ]
  };

  /* ==================== EKSPANSI SOAL HOTS SEGAR UNTUK STAN & SNBT ==================== */
  if (typeof STATIC_QUESTIONS !== "undefined" && Array.isArray(STATIC_QUESTIONS)) {
    const existingIds = new Set(STATIC_QUESTIONS.map(q => q.id));
    const extraStan = [
      {
        id: "stan-v16-twk-1", subtes: "TWK", aspek: "Pilar Negara", topik: "Kewenangan Mahkamah Konstitusi (Pasal 24C UUD 1945)", kesulitan: "Sedang",
        soal: "Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, berikut ini yang BUKAN merupakan kewenangan Mahkamah Konstitusi adalah...",
        opsi: ["Menguji undang-undang terhadap UUD NRI Tahun 1945", "Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan UUD", "Memutus pembubaran partai politik dan perselisihan hasil pemilu", "Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang", "Memberikan putusan atas pendapat DPR mengenai dugaan pelanggaran oleh Presiden/Wapres"],
        kunci: 3, tips: "Ingat batas jelas: UU vs UUD = MK; Peraturan di bawah UU vs UU = MA (Pasal 24A).",
        pembahasan: "Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang merupakan kewenangan Mahkamah Agung (Pasal 24A ayat 1), bukan Mahkamah Konstitusi.",
        sumberReferensi: "UUD NRI Tahun 1945 Pasal 24A & Pasal 24C"
      },
      {
        id: "stan-v16-tiu-1", subtes: "TIU", aspek: "Kemampuan Numerik", topik: "Aritmetika Sosial & Persentase Bertingkat", kesulitan: "Sedang",
        soal: "Harga sebuah buku paket belajar dinaikkan 25% pada awal semester, lalu didiskon 20% saat promo akhir bulan. Dibandingkan harga semula, harga akhir buku tersebut adalah...",
        opsi: ["Naik 5%", "Turun 5%", "Tetap sama (0% perubahan)", "Naik 4%", "Turun 4%"],
        kunci: 2, tips: "Gunakan harga awal = 100 agar hitung cepat tanpa aljabar rumit!",
        pembahasan: "Misal harga awal = 100. Naik 25% -> 125. Diskon 20% dari 125 = 25, sehingga harga akhir = 125 - 25 = 100 (tetap sama, 0% perubahan).",
        sumberReferensi: "Modul Numerik CAT SKD"
      },
      {
        id: "stan-v16-tiu-2", subtes: "TIU", aspek: "Kemampuan Verbal", topik: "Silogisme Kategorik & Penarikan Kesimpulan", kesulitan: "Sulit",
        soal: "Semua pegawai pengelola keuangan negara wajib melaporkan LHKPN tepat waktu. Sebagian peserta pelatihan di aula hari ini bukan pegawai pengelola keuangan negara. Kesimpulan yang paling sahih adalah...",
        opsi: ["Semua peserta pelatihan di aula wajib melaporkan LHKPN", "Tidak ada peserta pelatihan di aula yang melaporkan LHKPN", "Sebagian peserta pelatihan di aula belum tentu wajib melaporkan LHKPN", "Semua yang melaporkan LHKPN adalah peserta pelatihan di aula", "Sebagian pegawai pengelola keuangan negara tidak wajib melaporkan LHKPN"],
        kunci: 2, tips: "Premis negatif parsial ('sebagian bukan') tidak bisa menyimpulkan 'semua' atau 'tidak ada'.",
        pembahasan: "Karena sebagian peserta bukan pengelola keuangan negara, kewajiban LHKPN berdasarkan premis pertama tidak otomatis berlaku bagi kelompok tersebut, sehingga mereka belum tentu wajib melapor.",
        sumberReferensi: "Logika Deduktif Standar CAT TIU"
      }
    ];
    extraStan.forEach(item => { if (!existingIds.has(item.id)) STATIC_QUESTIONS.push(item); });
  }

  if (typeof SNBT_QUESTIONS !== "undefined" && Array.isArray(SNBT_QUESTIONS)) {
    const existingSnbt = new Set(SNBT_QUESTIONS.map(q => q.id));
    const extraSnbt = [
      {
        id: "snbt-v16-pk-1", subtes: "PK", aspek: "Aljabar & Bilangan", topik: "Sifat Bilangan & Persamaan Kuadrat", kesulitan: "Sedang",
        soal: "Jika x dan y adalah bilangan real positif sehingga x + y = 10 dan xy = 21, maka nilai dari x² + y² adalah...",
        opsi: ["42", "58", "64", "79", "100"],
        kunci: 1, tips: "Pakai identitas (x + y)² = x² + 2xy + y² tanpa perlu mencari x dan y satu per satu!",
        pembahasan: "x² + y² = (x + y)² - 2xy = 10² - 2(21) = 100 - 42 = 58.",
        sumberReferensi: "Kisi-Kisi Resmi Pengetahuan Kuantitatif SNPMB"
      },
      {
        id: "snbt-v16-pm-1", subtes: "PM", aspek: "Penalaran Matematika", topik: "Optimasi & Fungsi Linear Kontekstual", kesulitan: "Sulit",
        soal: "Sebuah layanan mencetak modul belajar menetapkan biaya tetap Rp25.000 ditambah Rp1.500 per halaman. Jika anggaran maksimal seorang siswa adalah Rp100.000, jumlah halaman maksimum yang dapat dicetak adalah...",
        opsi: ["45 halaman", "50 halaman", "55 halaman", "60 halaman", "66 halaman"],
        kunci: 1, tips: "Kurangi anggaran dengan biaya tetap terlebih dahulu: 100.000 - 25.000 = 75.000.",
        pembahasan: "25.000 + 1.500h ≤ 100.000 => 1.500h ≤ 75.000 => h ≤ 50 halaman.",
        sumberReferensi: "Framework Penalaran Matematika UTBK-SNBT"
      },
      {
        id: "snbt-v16-pu-1", subtes: "PU", aspek: "Penalaran Induktif & Deduktif", topik: "Ekuivalensi Implikasi (Kontraposisi)", kesulitan: "Sedang",
        soal: "Pernyataan 'Jika intensitas belajar mandiri tinggi, maka daya ingat jangka panjang meningkat' secara logika ekuivalen dengan...",
        opsi: ["Jika daya ingat jangka panjang meningkat, maka intensitas belajar mandiri tinggi", "Jika intensitas belajar mandiri tidak tinggi, maka daya ingat jangka panjang tidak meningkat", "Jika daya ingat jangka panjang tidak meningkat, maka intensitas belajar mandiri tidak tinggi", "Intensitas belajar mandiri tinggi dan daya ingat jangka panjang tidak meningkat", "Daya ingat jangka panjang meningkat hanya jika intensitas belajar rendah"],
        kunci: 2, tips: "Ingat: p → q ekuivalen dengan kontraposisinya (~q → ~p)!",
        pembahasan: "Kontraposisi dari p → q adalah ~q → ~p: 'Jika daya ingat jangka panjang tidak meningkat, maka intensitas belajar mandiri tidak tinggi.'",
        sumberReferensi: "Logika Proposisional Penalaran Umum SNBT"
      }
    ];
    extraSnbt.forEach(item => { if (!existingSnbt.has(item.id)) SNBT_QUESTIONS.push(item); });
  }

  global.ABB_SMPSMA_DATA = {
    SMP_SUBJECTS,
    SMA_SUBJECTS,
    GRADE_META: SMPSMA_GRADE_META,
    SMP_CURATED_QUESTIONS,
    SMA_CURATED_QUESTIONS,
    STUDY_MODULES: SMPSMA_STUDY_MODULES,
    OFFICIAL_BOOKS: SMPSMA_OFFICIAL_BOOKS,
    Generator: SmpSmaGenerator,
    getCuratedByGrade(kelas) {
      const k = Number(kelas);
      const src = k <= 9 ? SMP_CURATED_QUESTIONS : SMA_CURATED_QUESTIONS;
      return src.filter(q => q.kelas === k);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
