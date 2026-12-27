/* ABB — Aplikasi Belajar Bersama v19.0 | by Reynaldi Julian | src/js/38-expansion-suites.js */
/* ============================================================================
   EKSPANSI LENGKAP v19:
   - Mode PPPK (/pppk): 24 Soal Terkurasi (8 Kompetensi Manajerial, Soskul & Wawancara • Skor 4–1)
   - Mode TKA Pusmendik (/sekolah/tka): Paket Terpisah SD, SMP & SMA (PG Tunggal, MCMA, Kategori B/S)
   - Suite Psikotes Offline (/cpns/psikotes & /pkn-stan/lanjutan):
     Kraepelin/Pauli SVG, Kalkulator Kesamaptaan, & PANDUAN + SIMULATOR WAWANCARA STAR LENGKAP
     (12 pertanyaan + Jawaban Lemah vs Unggul + Timer 2 Menit Berfase + TTS + Form S-T-A-R + Skor 0–100)
   - Direktori 8 Sekolah Kedinasan (/kedinasan): Semua kartu punya tombol aksi cepat!
   - Mode Guru Multi-Jenjang (/guru): SD (K1–6 Mapel Asli), SMP (K7–9), SMA (K10–12), SNBT, CPNS & STAN
     + Jumlah Soal Kustom (1–50) + Kop LKS A4 + Acak Urutan & Kunci Jawaban Terpisah
   - ABB Authoring Studio (.abbpack.json) (/studio)
   ============================================================================ */
(function initExpansionSuites(global) {
  "use strict";

  const PPPK_QUESTIONS = [
    { id: "PPPK-M01", dim: "Integritas", soal: "Atasan meminta Anda menandatangani berita acara serah terima barang yang sebagian belum tiba agar anggaran cepat cair. Sikap Anda adalah...", opsi: ["Menolak santun sesuai aturan dan membuat berita acara hanya untuk fisik barang yang benar-benar diterima", "Meminta atasan menandatangani sendiri tanpa melibatkan nama Anda", "Menunda penandatanganan hingga pengiriman selesai tanpa melapor", "Menandatangani sebagian agar anggaran tetap terserap"], skor: [4, 3, 2, 1], bahas: "Integritas berarti patuh pada bukti fisik & aturan pengadaan meski ada tekanan atasan." },
    { id: "PPPK-M02", dim: "Integritas", soal: "Anda menemukan kesalahan input data bantuan sosial yang menguntungkan kerabat dekat Anda. Tindakan terbaik adalah...", opsi: ["Segera memperbaiki data sesuai kondisi sebenarnya, mendokumentasikan koreksi, dan melaporkan ke atasan", "Mengubah data diam-diam tanpa laporan", "Membiarkan saja karena bukan Anda yang menginput", "Memberi tahu kerabat agar cepat mencairkan bantuan"], skor: [4, 3, 2, 1], bahas: "Transparansi dan koreksi berbasis aturan mencegah benturan kepentingan." },
    { id: "PPPK-M03", dim: "Kerja Sama", soal: "Dua rekan tim saling menyalahkan atas keterlambatan laporan bulanan unit Anda. Apa yang Anda lakukan?", opsi: ["Memfasilitasi diskusi fokus pada solusi, membagi ulang tugas secara jelas, dan menyepakati jadwal cek bersama", "Mengerjakan seluruh bagian yang terlambat sendirian", "Melaporkan keduanya langsung agar diberi sanksi", "Menunggu mereka berdamai sendiri"], skor: [4, 3, 2, 1], bahas: "Kolaborasi efektif menyelesaikan akar masalah dan menjaga kekompakan tim." },
    { id: "PPPK-M04", dim: "Kerja Sama", soal: "Unit Anda mendapat proyek lintas instansi dengan tenggat ketat dan perbedaan budaya kerja. Sikap Anda adalah...", opsi: ["Membangun kesepakatan jadwal, kanal komunikasi satu pintu, dan saling menghargai SOP tiap instansi", "Mengikuti cara kerja instansi sendiri karena merasa paling benar", "Menyerahkan koordinasi sepenuhnya pada ketua proyek", "Mengusulkan pembatalan kerja sama lintas instansi"], skor: [4, 3, 2, 1], bahas: "Whole of Government menuntut penyelarasan tujuan dan komunikasi terbuka lintas unit." },
    { id: "PPPK-M05", dim: "Komunikasi", soal: "Seorang warga lanjut usia tampak bingung memahami formulir digital layanan publik di instansi Anda. Langkah Anda adalah...", opsi: ["Mendampingi dengan bahasa sederhana, sabar, dan memberi panduan langkah demi langkah tertulis/lisan", "Menyarankan warga meminta bantuan keluarganya di rumah", "Menjelaskan cepat dengan istilah teknis agar antrean lancar", "Meminta warga membaca pengumuman di papan informasi"], skor: [4, 3, 2, 1], bahas: "Komunikasi publik ramah kelompok rentan (PermenPAN-RB 11/2024) mengutamakan kejelasan & empati." },
    { id: "PPPK-M06", dim: "Komunikasi", soal: "Saat presentasi kebijakan baru di depan masyarakat, beberapa peserta menolak karena salah paham. Respons Anda adalah...", opsi: ["Mendengarkan aspirasi dengan tenang, memvalidasi kekhawatiran, lalu meluruskan fakta dengan data dan contoh mudah", "Memotong pembicaraan agar sesi tetap sesuai jadwal", "Menegaskan bahwa kebijakan sudah final dan tidak bisa dibahas", "Menunda seluruh jawaban tanpa kepastian tindak lanjut"], skor: [4, 3, 2, 1], bahas: "Mendengar aktif dan klarifikasi berbasis data meredam resistensi publik." },
    { id: "PPPK-M07", dim: "Orientasi pada Hasil", soal: "Target layanan triwulan tim Anda terancam meleset 15% karena kendala aplikasi lama. Langkah Anda adalah...", opsi: ["Menganalisis titik macet, membuat rencana percepatan harian terukur bersama tim, dan memantau capaian rutin", "Menambah jam lembur pribadi tanpa berkoordinasi", "Mengusulkan penurunan target triwulan ke pimpinan", "Menunggu aplikasi pulih sendiri baru melanjutkan kerja"], skor: [4, 3, 2, 1], bahas: "Orientasi hasil menuntut perbaikan berbasis data dan pemantauan terukur." },
    { id: "PPPK-M08", dim: "Orientasi pada Hasil", soal: "Anda diberi tugas menyusun laporan tahunan dalam waktu terbatas dengan data yang belum lengkap. Tindakan Anda adalah...", opsi: ["Memetakan data yang kurang, berkoordinasi aktif dengan sumber data, dan menyiapkan draf paralel agar tepat waktu", "Menunggu semua data terkumpul baru mulai menulis", "Mengisi data perkiraan seadanya agar cepat selesai", "Meminta perpanjangan tenggat di hari terakhir"], skor: [4, 3, 2, 1], bahas: "Proaktif mengumpulkan data dan kerja paralel menjaga akurasi sekaligus ketepatan waktu." },
    { id: "PPPK-M09", dim: "Pelayanan Publik", soal: "Antrean loket membludak saat jam istirahat dan beberapa warga menunggu sejak pagi. Sikap terbaik adalah...", opsi: ["Berkoordinasi mengatur giliran istirahat bergilir sehingga loket tetap beroperasi dan menginformasikan estimasi waktu", "Menutup loket tepat waktu sesuai jadwal istirahat", "Melayani warga yang sudah dikenal lebih dulu", "Meminta warga pulang dan kembali besok pagi"], skor: [4, 3, 2, 1], bahas: "Kontinuitas layanan (service continuity) mengutamakan kepastian layanan bagi masyarakat." },
    { id: "PPPK-M10", dim: "Pelayanan Publik", soal: "Warga menyampaikan keluhan terkait berkas yang sempat tertahan karena kesalahan administrasi internal. Respons Anda adalah...", opsi: ["Meminta maaf secara profesional, mempercepat penyelesaian berkas sesuai prosedur, dan memperbaiki alur agar tak terulang", "Menyalahkan petugas sebelumnya di depan warga", "Meminta warga mengurus ulang dari awal tanpa bantuan", "Mengabaikan keluhan selama berkas masih diproses"], skor: [4, 3, 2, 1], bahas: "Akuntabilitas dan perbaikan sistemik menjadi ciri pelayanan publik prima." },
    { id: "PPPK-M11", dim: "Pengembangan Diri & Orang Lain", soal: "Instansi mulai menerapkan aplikasi analitik baru yang belum dikuasai sebagian rekan senior. Sikap Anda adalah...", opsi: ["Mempelajari aplikasi secara cepat lalu membuat panduan ringkas dan sesi berbagi praktik bagi rekan tim", "Fokus menguasai sendiri agar kinerja pribadi paling menonjol", "Menunggu pelatihan resmi dari pusat tanpa mencoba", "Tetap memakai cara manual yang sudah biasa"], skor: [4, 3, 2, 1], bahas: "Pengembangan diri dan orang lain memperkuat kapasitas kolektif organisasi." },
    { id: "PPPK-M12", dim: "Pengembangan Diri & Orang Lain", soal: "Anda menerima kritik dari atasan bahwa analisis laporan Anda kurang tajam. Respons terbaik adalah...", opsi: ["Menerima masukan dengan terbuka, menanyakan contoh bagian yang perlu diperbaiki, dan menerapkannya di laporan berikutnya", "Berterima kasih lalu tetap bekerja dengan pola lama", "Membela diri bahwa waktu pengerjaan memang singkat", "Merasa tersinggung dan menghindari diskusi dengan atasan"], skor: [4, 3, 2, 1], bahas: "Growth mindset menjadikan umpan balik sebagai bahan peningkatan kompetensi nyata." },
    { id: "PPPK-M13", dim: "Mengelola Perubahan", soal: "Struktur kerja di instansi diubah mendadak mengikuti kebijakan efisiensi nasional. Langkah Anda adalah...", opsi: ["Mempelajari tujuan perubahan, menyesuaikan alur kerja baru secara cepat, dan membantu tim tetap fokus melayani", "Bekerja setengah hati sambil menunggu kepastian lebih lanjut", "Mengeluh di grup kerja tentang kebijakan baru", "Menolak penugasan baru dengan alasan bukan keahlian awal"], skor: [4, 3, 2, 1], bahas: "Adaptabilitas membantu organisasi menjaga produktivitas saat masa transisi." },
    { id: "PPPK-M14", dim: "Mengelola Perubahan", soal: "Pimpinan meminta ide inovasi layanan tanpa tambahan anggaran. Tindakan Anda adalah...", opsi: ["Mengusulkan alur layanan digital sederhana berbasis alat yang sudah ada serta uji coba skala kecil terukur", "Menyatakan inovasi tidak mungkin dilakukan tanpa dana tambahan", "Menunggu instansi lain membuat contoh terlebih dahulu", "Mengajukan pembelian sistem mahal di luar pagu anggaran"], skor: [4, 3, 2, 1], bahas: "Inovasi efektif memanfaatkan sumber daya tersedia secara kreatif dan terukur." },
    { id: "PPPK-M15", dim: "Pengambilan Keputusan", soal: "Saat terjadi gangguan listrik yang menghentikan server lokal, puluhan warga sedang menunggu layanan penting. Keputusan Anda adalah...", opsi: ["Mengaktifkan prosedur kontinjensi manual sementara sesuai SOP, memberi informasi jelas, dan mencatat data untuk sinkronisasi", "Menghentikan seluruh layanan hingga listrik menyala kembali", "Mengambil keputusan di luar SOP tanpa mencatat apa pun", "Menunggu arahan tertulis walau antrean semakin panjang"], skor: [4, 3, 2, 1], bahas: "Keputusan taktis berlandaskan SOP menjaga layanan tetap aman dan terkendali." },
    { id: "PPPK-M16", dim: "Pengambilan Keputusan", soal: "Anda harus memilih satu dari dua vendor penyedia jasa pelatihan dengan anggaran terbatas. Dasar keputusan terbaik adalah...", opsi: ["Membandingkan kualitas kurikulum, rekam jejak, dan kesesuaian biaya secara objektif berdasarkan rubrik penilaian", "Memilih vendor termurah tanpa melihat kualitas", "Memilih vendor rekomendasi kenalan lama", "Memilih secara acak agar cepat selesai"], skor: [4, 3, 2, 1], bahas: "Keputusan profesional harus objektif, berbasis bukti, dan dapat dipertanggungjawabkan." },
    { id: "PPPK-S01", dim: "Perekat Bangsa (Soskul)", soal: "Di tim kerja yang sangat beragam suku dan agama, terjadi kesalahpahaman terkait jadwal rapat di hari besar keagamaan. Tindakan Anda adalah...", opsi: ["Menjembatani dialog terbuka yang saling menghargai dan menyepakati jadwal inklusif bagi seluruh anggota", "Meminta kedua pihak menyesuaikan sendiri tanpa fasilitasi", "Mendukung mayoritas agar rapat cepat selesai", "Menghindari pembahasan agar tidak memicu debat"], skor: [4, 3, 2, 1], bahas: "Kompetensi sosial kultural mendorong inklusivitas dan harmoni dalam keberagaman." },
    { id: "PPPK-S02", dim: "Perekat Bangsa (Soskul)", soal: "Anda ditempatkan di daerah dengan bahasa dan adat yang berbeda dari asal Anda. Sikap yang paling tepat adalah...", opsi: ["Belajar memahami adat setempat, bersikap rendah hati, dan tetap menjalankan layanan sesuai aturan nasional", "Tetap memakai kebiasaan daerah asal dalam berinteraksi", "Hanya bergaul dengan rekan sesama daerah asal", "Menganggap kebiasaan lokal menghambat modernisasi"], skor: [4, 3, 2, 1], bahas: "Sensitivitas budaya membangun kepercayaan masyarakat tanpa mengorbankan standar pelayanan." },
    { id: "PPPK-S03", dim: "Perekat Bangsa (Soskul)", soal: "Seorang rekan membagikan unggahan bernuansa provokatif terkait perbedaan golongan di grup kerja. Respons Anda adalah...", opsi: ["Mengingatkan secara santun dan pribadi agar menjaga etika ruang kerja, serta mengajak fokus pada info resmi", "Membiarkan saja agar tidak dianggap ikut campur", "Menegur dengan nada keras di grup umum", "Ikut berkomentar memanaskan diskusi"], skor: [4, 3, 2, 1], bahas: "Etika dan komunikasi sejuk menjaga netralitas serta persatuan ASN." },
    { id: "PPPK-S04", dim: "Perekat Bangsa (Soskul)", soal: "Dalam acara pelayanan terpadu desa, masyarakat memiliki preferensi komunikasi lisan yang akrab dibanding brosur. Langkah Anda adalah...", opsi: ["Menyesuaikan pendekatan dengan dialog ramah dan penjelasan lisan yang dipadukan ringkasan visual sederhana", "Membagikan brosur saja agar cepat selesai", "Meminta tokoh desa menjelaskan sendiri tanpa keterlibatan Anda", "Menolak menyesuaikan gaya komunikasi karena tidak sesuai template"], skor: [4, 3, 2, 1], bahas: "Empati sosial kultural menyesuaikan metode komunikasi dengan karakteristik masyarakat." },
    { id: "PPPK-W01", dim: "Wawancara Integritas", soal: "Mengapa Anda memilih mengabdi sebagai ASN PPPK dan bagaimana menjaga motivasi di tengah keterbatasan sumber daya?", opsi: ["Saya berkomitmen melayani publik secara profesional, terukur, dan berinovasi mengoptimalkan sumber daya bersama tim", "Saya akan bekerja sesuai anggaran tersedia tanpa inisiatif berlebih", "Saya memilih instansi pemerintah karena status kerjanya lebih aman", "Saya menunggu fasilitas lengkap agar bisa bekerja maksimal"], skor: [4, 3, 2, 1], bahas: "Orientasi pengabdian dan ketangguhan menjadi indikator utama kelulusan wawancara." },
    { id: "PPPK-W02", dim: "Wawancara Moralitas", soal: "Seorang penerima manfaat menawarkan bingkisan bernilai besar sebagai ucapan terima kasih atas bantuan yang cepat. Jawaban Anda adalah...", opsi: ["Menolak dengan halus dan menjelaskan bahwa layanan adalah tugas tanpa biaya, serta melaporkan potensi gratifikasi bila diperlukan", "Menerima jika nilainya tidak mengganggu keputusan", "Meminta penerima memberikannya ke staf lain saja", "Menerima sambil berjanji memprioritaskan layanan berikutnya"], skor: [4, 3, 2, 1], bahas: "Pencegahan gratifikasi menjaga integritas dan kepercayaan publik terhadap ASN." },
    { id: "PPPK-W03", dim: "Wawancara Profesionalisme", soal: "Bagaimana Anda menyikapi jika hasil evaluasi tahunan Anda masih berada di bawah ekspektasi pimpinan?", opsi: ["Melakukan evaluasi diri berbasis bukti, menyusun rencana perbaikan terukur bersama atasan, dan meninjau progres tiap bulan", "Berusaha memperbaiki sendiri tanpa meminta arahan", "Menyalahkan kondisi tim yang kurang mendukung", "Menerima hasil apa adanya tanpa perubahan"], skor: [4, 3, 2, 1], bahas: "Kematangan emosi dan rencana perbaikan konkret mencerminkan kesiapan profesional." },
    { id: "PPPK-W04", dim: "Wawancara Etika ASN", soal: "Menjelang pemilihan umum, Anda diminta kerabat menjadi juru kampanye di media sosial pribadi. Sikap Anda adalah...", opsi: ["Menolak tegas secara santun karena sebagai ASN wajib menjaga netralitas sesuai UU No. 20 Tahun 2023", "Menggunakan akun anonim agar tidak diketahui instansi", "Hanya membagikan ulang konten tanpa menulis komentar", "Ikut berkampanye di luar jam kerja"], skor: [4, 3, 2, 1], bahas: "Netralitas ASN berlaku penuh baik di dalam maupun di luar jam kerja, termasuk media sosial." }
  ];

  const TKA_PACKS = {
    SD: {
      label: "TKA SD/MI (Fase C — Ref [182])",
      pg: { soal: "Bu Sari membeli 3 kotak pensil. Tiap kotak berisi 12 pensil. Semua pensil dibagikan sama rata kepada 9 siswa. Banyak pensil yang diterima setiap siswa adalah...", opsi: ["3 pensil", "4 pensil", "5 pensil", "6 pensil"], kunci: 1, bahas: "Total pensil = 3 × 12 = 36. Dibagi 9 siswa → 36 ÷ 9 = 4 pensil per siswa." },
      mcma: { soal: "Pilih SEMUA pernyataan yang BENAR tentang bangun ruang kubus:", opsi: ["Memiliki 6 sisi berbentuk persegi sama besar", "Memiliki 12 rusuk sama panjang", "Memiliki 4 titik sudut", "Setiap sudut pada sisinya siku-siku (90°)"], kunciMulti: [0, 1, 3], bahas: "Kubus memiliki 6 sisi persegi, 12 rusuk sama panjang, 8 titik sudut (bukan 4), dan sudut siku-siku 90°." },
      kat: { soal: "Tentukan Benar (B) atau Salah (S) untuk kalimat literasi SD berikut:", rows: [{ teks: "Pecahan 2/4 senilai dengan 1/2.", ans: "B" }, { teks: "Kalimat tanya selalu diakhiri tanda titik (.).", ans: "S" }, { teks: "Fotosintesis menghasilkan oksigen.", ans: "B" }], bahas: "2/4 = 1/2 (B); kalimat tanya memakai '?' (S); fotosintesis menghasilkan O₂ (B)." }
    },
    SMP: {
      label: "TKA SMP/MTs (Fase D — Ref [323])",
      pg: { soal: "Sebuah taman persegi panjang berukuran 18 m × 12 m. Di sekeliling taman dipasang lampu setiap jarak 6 m. Banyak lampu yang dibutuhkan adalah...", opsi: ["8 lampu", "10 lampu", "12 lampu", "6 lampu"], kunci: 1, bahas: "Keliling = 2 × (18 + 12) = 60 m. Karena lintasan tertutup, banyak lampu = 60 ÷ 6 = 10 lampu." },
      mcma: { soal: "Manakah pernyataan berikut yang BENAR mengenai sifat bangun datar? (Pilih lebih dari satu)", opsi: ["Semua persegi adalah persegi panjang", "Semua persegi panjang adalah persegi", "Jumlah sudut dalam segitiga selalu 180°", "Diagonal belah ketupat selalu sama panjang"], kunciMulti: [0, 2], bahas: "Pernyataan 1 dan 3 benar. Tidak semua persegi panjang bersisi sama, dan diagonal belah ketupat tidak selalu sama panjang." },
      kat: { soal: "Tentukan Benar (B) atau Salah (S) untuk literasi data berikut:", rows: [{ teks: "Modus adalah nilai yang paling sering muncul dalam data.", ans: "B" }, { teks: "Median dari data terurut {3, 5, 7, 9, 11} adalah 5.", ans: "S" }, { teks: "Rata-rata dari {4, 6, 8} adalah 6.", ans: "B" }], bahas: "Modus benar (B); median {3,5,7,9,11} adalah 7 (S); rata-rata (4+6+8)/3 = 6 (B)." }
    },
    SMA: {
      label: "TKA SMA/MA/SMK (Fase E–F — Ref [355])",
      pg: { soal: "Jika f(x) = 2x² - 4x + 5, nilai minimum fungsi tersebut adalah...", opsi: ["1", "3", "5", "-1"], kunci: 1, bahas: "Sumbu simetri x = -b/(2a) = 4/4 = 1. Nilai minimum f(1) = 2(1) - 4(1) + 5 = 3." },
      mcma: { soal: "Pilih SEMUA pernyataan yang BENAR mengenai gerak lurus & ekonomi makro:", opsi: ["Percepatan adalah turunan pertama kecepatan terhadap waktu", "Inflasi menurunkan daya beli uang", "Pada GLB percepatan benda lebih besar dari nol", "APBN menganut asas universalitas (bruto)"], kunciMulti: [0, 1, 3], bahas: "a = dv/dt (B), inflasi menurunkan daya beli (B), GLB berarti a = 0 (S), APBN universalitas bruto (B)." },
      kat: { soal: "Tentukan Benar (B) atau Salah (S) untuk pernyataan penalaran SMA berikut:", rows: [{ teks: "Kontraposisi dari 'jika p maka q' adalah 'jika ~q maka ~p'.", ans: "B" }, { teks: "pH larutan asam kuat lebih besar dari 7.", ans: "S" }, { teks: "Hukum Ohm menyatakan V = I × R.", ans: "B" }], bahas: "Kontraposisi ekuivalen (B); asam pH < 7 (S); Hukum Ohm V = IR (B)." }
    }
  };
  const TKA_ITEMS = [
    { id: "TKA-PG-1", format: "PG_TUNGGAL", jenjang: "SD/SMP/SMA", ...TKA_PACKS.SMP.pg },
    { id: "TKA-MCMA-1", format: "MCMA", jenjang: "SMP/SMA", ...TKA_PACKS.SMP.mcma },
    { id: "TKA-KAT-1", format: "KATEGORI", jenjang: "SD/SMP/SMA", ...TKA_PACKS.SMP.kat }
  ];

  const KEDINASAN_DIR = [
    { slug: "pkn-stan", nama: "PKN STAN", instansi: "Kementerian Keuangan", jalur: "SKD (406/2026) + TPA & TBI + Kesehatan/Kebugaran + Wawancara", fokus: "Akuntansi, Pajak, Bea Cukai, Perbendaharaan", route: "/kedinasan/pkn-stan" },
    { slug: "stis", nama: "Polstat STIS", instansi: "Badan Pusat Statistik", jalur: "SKD + Matematika + Kesehatan & Wawancara", fokus: "Statistika, Komputasi Statistik", route: "/kedinasan/stis" },
    { slug: "stmkg", nama: "STMKG", instansi: "BMKG", jalur: "SKD + Fisika, Matematika & B. Inggris + Kesehatan", fokus: "Meteorologi, Klimatologi, Geofisika", route: "/kedinasan/stmkg" },
    { slug: "ipdn", nama: "IPDN", instansi: "Kementerian Dalam Negeri", jalur: "SKD + Kesehatan + Psikotes + Pantukhir", fokus: "Ilmu Pemerintahan & Administrasi Publik", route: "/kedinasan/ipdn" },
    { slug: "ssn", nama: "Poltek SSN", instansi: "BSSN", jalur: "SKD + Akademik + Psikotes + Kebugaran + Wawancara", fokus: "Kriptografi & Keamanan Siber", route: "/kedinasan/ssn" },
    { slug: "stin", nama: "STIN", instansi: "Badan Intelijen Negara", jalur: "SKD + Psikotes + Kesehatan + Jasmani + Mental Ideologi", fokus: "Intelijen Negara & Siber", route: "/kedinasan/stin" },
    { slug: "kemenhub", nama: "Kemenhub (22 PT)", instansi: "Kementerian Perhubungan", jalur: "SKD + Akademik + Kesehatan + Kesamaptaan + Wawancara", fokus: "Transportasi Darat, Laut, Udara & KA", route: "/kedinasan/kemenhub" },
    { slug: "poltekpin", nama: "Poltekpin (Poltekip/Poltekim)", instansi: "Kementerian Hukum & Imigrasi", jalur: "SKD + Kesehatan + Kesamaptaan + Psikotes + Wawancara", fokus: "Pemasyarakatan & Keimigrasian", route: "/kedinasan/poltekpin" }
  ];

  const INTERVIEW_BANK = [
    { cat: "Perkenalan & Motivasi", q: "Ceritakan diri Anda secara singkat dan mengapa Anda ingin mengabdi di instansi/sekolah kedinasan ini?", weak: "Nama saya Budi, lulusan baru. Saya melamar di sini karena gajinya stabil dan dekat rumah.", strong: "S: Saat kuliah saya aktif mengelola administrasi keuangan organisasi mahasiswa. T: Menjaga laporan tetap akurat & transparan. A: Saya menyusun templat rekonsiliasi mingguan dan mengaudit nota sebelum rapat. R: Kesalahan pencatatan turun drastis. Karena pengalaman itu sesuai tupoksi instansi ini, saya siap berkontribusi secara profesional.", why: "Menghubungkan pengalaman nyata dengan tupoksi instansi, bukan sekadar motif kenyamanan." },
    { cat: "Integritas & Etika", q: "Pernahkah Anda menghadapi situasi di mana aturan bertentangan dengan permintaan orang yang lebih senior?", weak: "Saya biasanya ikut saja apa kata atasan karena takut dimarahi.", strong: "S: Dalam kepanitiaan kampus, senior meminta bukti pengeluaran diubah agar cepat cair. T: Menjaga laporan tetap jujur. A: Saya menolak dengan santun, menunjukkan aturan LPJ, lalu membantu merapikan bukti transaksi yang sah. R: Laporan disetujui tanpa temuan dan kepercayaan tim tetap terjaga.", why: "Menunjukkan keberanian etis, komunikasi santun, dan solusi berbasis aturan." },
    { cat: "Kerja Tim & Konflik", q: "Ceritakan pengalaman menyelesaikan konflik dengan anggota tim yang berbeda pendapat.", weak: "Saya tidak pernah berkonflik karena saya selalu diam dan mengalah.", strong: "S: Dua anggota tim berbeda pilihan konsep proyek saat tenggat tinggal 3 hari. T: Mencapai keputusan cepat tanpa memecah tim. A: Saya memfasilitasi diskusi 20 menit berbasis data kelebihan/risiko tiap opsi dan mengusulkan gabungan terbaik. R: Proyek selesai tepat waktu dengan nilai memuaskan.", why: "Membuktikan kedewasaan resolusi konflik berbasis data, bukan menghindar." },
    { cat: "Tekanan & Kegagalan", q: "Ceritakan kegagalan terbesar Anda dan pelajaran apa yang Anda ambil darinya?", weak: "Kelemahan saya adalah terlalu perfeksionis sehingga sulit berhenti bekerja.", strong: "S: Pada lomba karya tulis pertama, tim kami gagal masuk final karena manajemen waktu riset buruk. T: Memperbaiki proses untuk kompetisi berikutnya. A: Saya membuat linimasa mingguan dengan milestone review tiap Jumat. R: Di kompetisi berikutnya kami masuk 5 besar dan disiplin tenggat menjadi kebiasaan saya.", why: "Jujur mengakui kegagalan nyata dan menutupnya dengan perbaikan terukur." },
    { cat: "Wawasan Kebangsaan", q: "Bagaimana Anda menjaga netralitas ASN/calon taruna di era media sosial?", weak: "Saya tidak terlalu peduli politik jadi tidak akan masalah.", strong: "S: Menjelang pemilu, banyak konten politik masuk ke grup sosial. T: Menjaga netralitas sesuai UU 20/2023. A: Saya tidak berkomentar/menyukai konten partisan, memverifikasi info dari kanal resmi, dan menjaga etika digital. R: Lingkungan pertemanan tetap kondusif tanpa potensi pelanggaran disiplin.", why: "Paham dasar hukum netralitas dan langkah pencegahan praktis di dunia digital." },
    { cat: "Pelayanan Publik", q: "Bagaimana sikap Anda ketika menghadapi pengguna layanan yang marah karena antrean panjang?", weak: "Saya akan menyuruhnya antre seperti orang lain dan tidak berteriak.", strong: "S: Saat bertugas di meja registrasi, peserta marah karena menunggu 40 menit. T: Menenangkan situasi dan memastikan antrean adil. A: Saya meminta maaf atas ketidaknyamanan, menjelaskan perkiraan waktu, lalu mengoptimalkan pengecekan berkas di depan. R: Peserta tenang dan waktu tunggu turun 30%.", why: "Mengedepankan empati, de-eskalasi, dan solusi perbaikan sistem." },
    { cat: "Tupoksi Instansi", q: "Apa yang Anda ketahui tentang tugas utama dan nilai dasar (Core Values) ASN BerAKHLAK?", weak: "ASN bertugas bekerja di kantor pemerintah dan melayani masyarakat.", strong: "ASN menjalankan kebijakan publik, pelayanan publik, serta perekat & pemersatu bangsa (UU 20/2023). Nilai dasar BerAKHLAK — Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif — menjadi panduan sikap kerja sehari-hari.", why: "Menguasai regulasi inti dan mampu merangkai 7 nilai BerAKHLAK secara akurat." },
    { cat: "Tekanan & Prioritas", q: "Jika dua pekerjaan penting memiliki tenggat pada hari yang sama, bagaimana Anda mengaturnya?", weak: "Saya akan lembur semalaman sampai semuanya selesai.", strong: "Saya menilai urgensi & dampak tiap tugas, menyusun jadwal pengerjaan bertahap, mengomunikasikan estimasi waktu kepada pimpinan sejak awal, serta memeriksa kualitas hasil agar tidak ada revisi berulang.", why: "Menunjukkan manajemen prioritas strategis dan komunikasi proaktif." },
    { cat: "Integritas & Etika", q: "Bagaimana reaksi Anda jika rekan kerja menawarkan sebagian data rahasia kantor untuk keperluan pribadi?", weak: "Kalau hanya sebentar mungkin tidak apa-apa asal tidak ketahuan.", strong: "Saya menolak tegas dengan sopan karena melanggar keamanan informasi dan UU PDP 27/2022. Saya mengingatkan risiko hukumnya dan menjaga akses data sesuai prinsip kewenangan minimum.", why: "Zero tolerance terhadap kebocoran data pribadi dan rahasia jabatan." },
    { cat: "Motivasi & Komitmen", q: "Bersediakah Anda ditempatkan di seluruh wilayah Indonesia, termasuk daerah terpencil?", weak: "Kalau bisa di Jawa saja supaya dekat keluarga.", strong: "Saya bersedia ditempatkan di seluruh wilayah NKRI. Penugasan di daerah adalah kesempatan berharga untuk belajar langsung kondisi masyarakat, mempercepat pemerataan layanan, dan membuktikan komitmen pengabdian saya.", why: "Kesiapan mobilitas nasional adalah syarat kunci ASN & sekolah kedinasan." },
    { cat: "Adaptasi Teknologi", q: "Bagaimana Anda memastikan penggunaan teknologi/AI dalam pekerjaan tetap aman dan akurat?", weak: "Saya tinggal salin hasil AI supaya kerjaan cepat beres.", strong: "Saya tidak pernah memasukkan data rahasia/pribadi ke AI publik, selalu memverifikasi ulang keluaran AI terhadap regulasi resmi dan sumber primer, serta menjaga etika keterbukaan sumber.", why: "Selaras dengan kompetensi Adaptasi TIK SKD 2026 & UU PDP." },
    { cat: "Penutup Wawancara", q: "Apakah ada pertanyaan yang ingin Anda ajukan kepada pewawancara?", weak: "Tidak ada, Pak/Bu. Sudah cukup jelas.", strong: "Terima kasih atas kesempatannya. Jika saya diterima, kompetensi atau pelatihan awal apa yang paling prioritas untuk saya persiapkan agar dapat cepat berkontribusi optimal di unit ini?", why: "Menunjukkan antusiasme belajar, rasa ingin tahu profesional, dan orientasi kontribusi." }
  ];

  function evaluatePppk(answers) {
    let total = 0;
    const max = PPPK_QUESTIONS.length * 4;
    PPPK_QUESTIONS.forEach((q, idx) => {
      const a = answers[idx];
      if (typeof a === "number" && q.skor[a] !== undefined) total += q.skor[a];
    });
    return { total, max, pct: max ? Math.round((total / max) * 100) : 0 };
  }

  function evaluateTkaMcma(selectedArr, kunciMulti) {
    const a = [...new Set(selectedArr || [])].sort().join(",");
    const b = [...new Set(kunciMulti || [])].sort().join(",");
    return a === b;
  }

  function evaluateKesamaptaan({ lari12m, pushUp, sitUp }) {
    const lariScore = Math.min(100, Math.max(0, Math.round(((Number(lari12m) || 0) - 1600) / 16)));
    const pushScore = Math.min(100, Math.max(0, Math.round((Number(pushUp) || 0) * 2.5)));
    const sitScore = Math.min(100, Math.max(0, Math.round((Number(sitUp) || 0) * 2.5)));
    const avg = Math.round((lariScore * 0.5 + pushScore * 0.25 + sitScore * 0.25));
    return { lariScore, pushScore, sitScore, avg };
  }

  function evaluateStarSelfCheck(checks) {
    const vals = Array.isArray(checks) ? checks : [];
    const pts = vals.filter(Boolean).length * 20;
    let feedback = "Terus berlatih! Pastikan bagian Action memakai kata 'Saya' dan ditutup dengan Result yang terukur.";
    if (pts >= 80) feedback = "Luar biasa! Struktur jawaban STAR Anda sudah kuat, meyakinkan, dan siap menghadapi pewawancara.";
    else if (pts >= 60) feedback = "Cukup baik! Perkuat bagian bukti konkret, angka hasil, atau kaitan ke nilai BerAKHLAK.";
    return { score: pts, feedback };
  }

  function validateAbbPack(rawJson) {
    const data = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
    if (!data || !Array.isArray(data.questions)) return { ok: false, error: "Field 'questions' harus berupa array." };
    const issues = [];
    data.questions.forEach((q, i) => {
      if (!q.soal || !Array.isArray(q.opsi) || q.opsi.length < 4) issues.push(`Soal #${i + 1}: format soal/opsi tidak lengkap`);
      if (/\b(?:[Oo]psi\s+[A-E]|[Pp]ilihan\s+[A-E])\b/.test(q.pembahasan || "")) issues.push(`Soal #${i + 1}: pembahasan mengandung rujukan huruf opsi`);
    });
    return { ok: issues.length === 0, count: data.questions.length, issues };
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderPanelShell(title, path, innerHtml) {
    let ov = document.getElementById("abbV18OverlayView");
    if (!ov) {
      ov = document.createElement("section");
      ov.id = "abbV18OverlayView";
      ov.className = "view-panel";
      document.querySelector("main")?.appendChild(ov);
    }
    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    const wsNav = document.getElementById("workspaceNav");
    if (wsNav) wsNav.style.display = "none";
    const bc = document.getElementById("globalBreadcrumb");
    if (bc) { bc.classList.remove("show"); bc.innerHTML = ""; }
    const hBtn = document.getElementById("homeSwitchBtn");
    if (hBtn) hBtn.style.display = "inline-flex";
    ov.innerHTML = `
      <div class="card">
        <div class="abb-ws-breadcrumb no-print">
          <div><a href="/" onclick="event.preventDefault();app.goHome()">Beranda</a> &rsaquo; <strong>${title}</strong></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.copyCurrentLink('${path}')">🔗 Salin Tautan</button>
            <button type="button" class="btn btn-sm" onclick="app.goHome()">← Beranda</button>
          </div>
        </div>
        ${innerHtml}
      </div>`;
    ov.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPppkHtml() {
    const dims = ["ALL", ...new Set(PPPK_QUESTIONS.map(q => q.dim))];
    const curDim = global._pppkDimFilter || "ALL";
    const filtered = PPPK_QUESTIONS.map((q, idx) => ({ q, idx })).filter(x => curDim === "ALL" || x.q.dim === curDim);
    return `
      <h2 style="margin-top:0;">🤝 Mode SSCASN PPPK 2026 — ${PPPK_QUESTIONS.length} Soal Lengkap (Skor 4–1)</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Mencakup lengkap 8 Kompetensi Manajerial (PermenPAN-RB 38/2017), Sosial Kultural (Perekat Bangsa), &amp; Wawancara. Setiap pilihan berbobot 1–4 poin.</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
        ${dims.map(d => `<button type="button" class="home-pill ${curDim === d ? "active" : ""}" style="padding:4px 10px;font-size:0.78rem;" onclick="window._pppkDimFilter='${d}';app.openExpansionPanel('pppk',true)">${d === "ALL" ? "Semua (" + PPPK_QUESTIONS.length + ")" : d}</button>`).join("")}
      </div>
      ${filtered.map(({ q, idx }) => `
        <div class="abb-exp5-layer">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge">${q.dim}</span>
            <small style="color:var(--text-muted);">${q.id}</small>
          </div>
          <div style="font-weight:700;margin:6px 0;">${idx + 1}. ${esc(q.soal)}</div>
          ${q.opsi.map((o, oi) => `<label style="display:flex;gap:8px;padding:7px 10px;border:1px solid var(--border);border-radius:8px;margin-top:4px;cursor:pointer;font-size:0.86rem;background:var(--surface);"><input type="radio" name="pppk_q_${idx}" value="${oi}" /> <span>${esc(o)}</span></label>`).join("")}
          <div id="pppkFb_${idx}" style="font-size:0.82rem;margin-top:6px;"></div>
        </div>`).join("")}
      <div style="margin-top:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" onclick="app.gradePppkUi()">✅ Hitung Skor &amp; Tampilkan Pembahasan</button>
        <button type="button" class="btn btn-sm" onclick="app.navigateRoute('/cheatsheet/pppk')">📄 Cheat Sheet PPPK</button>
        <button type="button" class="btn btn-sm" onclick="app.navigateRoute('/studio')">✍️ Tambah Soal PPPK</button>
        <span id="pppkResultOut" style="font-weight:800;"></span>
      </div>`;
  }

  function renderTkaHtml() {
    const level = global._tkaLevel || "SMP";
    const pack = TKA_PACKS[level] || TKA_PACKS.SMP;
    return `
      <h2 style="margin-top:0;">🧩 Mode Tes Kemampuan Akademik (TKA) — 3 Format Resmi Pusmendik</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Pilih jenjang di bawah ini. Setiap paket mencakup <strong>PG Tunggal</strong>, <strong>PG Kompleks MCMA</strong>, dan <strong>PG Kompleks Kategori (Benar/Salah)</strong>.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        ${["SD", "SMP", "SMA"].map(lvl => `<button type="button" class="home-pill ${level === lvl ? "active" : ""}" onclick="window._tkaLevel='${lvl}';app.openExpansionPanel('tka',true)">${lvl === "SD" ? "🎒 SD/MI" : lvl === "SMP" ? "📗 SMP/MTs" : "🎓 SMA/MA/SMK"}</button>`).join("")}
      </div>
      <div class="badge" style="margin-bottom:8px;background:#e0e7ff;color:#1e3a8a;">${pack.label}</div>
      <div class="abb-exp5-layer">
        <span class="badge badge-mudah">FORMAT 1: PG TUNGGAL</span>
        <div style="font-weight:700;margin:6px 0;">${esc(pack.pg.soal)}</div>
        ${pack.pg.opsi.map((o, i) => `<label style="display:block;margin:4px 0;font-size:0.86rem;"><input type="radio" name="tka_pg_0" value="${i}" /> ${esc(o)}</label>`).join("")}
        <div id="tkaFb0" style="font-size:0.83rem;margin-top:6px;"></div>
      </div>
      <div class="abb-exp5-layer">
        <span class="badge badge-sedang">FORMAT 2: PG KOMPLEKS MCMA</span>
        <div style="font-weight:700;margin:6px 0;">${esc(pack.mcma.soal)}</div>
        ${pack.mcma.opsi.map((o, i) => `<label style="display:block;margin:4px 0;font-size:0.86rem;"><input type="checkbox" name="tka_mcma_1" value="${i}" /> ${esc(o)}</label>`).join("")}
        <div id="tkaFb1" style="font-size:0.83rem;margin-top:6px;"></div>
      </div>
      <div class="abb-exp5-layer">
        <span class="badge badge-sulit">FORMAT 3: PG KOMPLEKS KATEGORI (BENAR / SALAH)</span>
        <div style="font-weight:700;margin:6px 0;">${esc(pack.kat.soal)}</div>
        ${pack.kat.rows.map((r, ri) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border);font-size:0.86rem;">
            <span style="flex:1;">${esc(r.teks)}</span>
            <select id="tka_kat_${ri}" style="width:110px;"><option value="">Pilih...</option><option value="B">Benar</option><option value="S">Salah</option></select>
          </div>`).join("")}
        <div id="tkaFb2" style="font-size:0.83rem;margin-top:6px;"></div>
      </div>
      <button type="button" class="btn btn-primary" style="margin-top:12px;" onclick="app.gradeTkaUi()">✅ Periksa Jawaban TKA (${level})</button>`;
  }

  function renderPsikotesHtml() {
    const a = 4 + Math.floor(Math.random() * 5);
    const b = 3 + Math.floor(Math.random() * 6);
    global._abbKraepelin = { a, b, score: 0, total: 0, chart: [] };
    global._abbStarIdx = global._abbStarIdx || 0;
    const iv = INTERVIEW_BANK[global._abbStarIdx % INTERVIEW_BANK.length];
    return `
      <h2 style="margin-top:0;">🧠 Suite Psikotes, Kesamaptaan &amp; Panduan Wawancara STAR</h2>
      <div class="grid-2" style="margin-bottom:16px;">
        <div class="abb-exp5-layer">
          <strong>1. Mini Kraepelin / Pauli (Kecepatan &amp; Akurasi)</strong>
          <div style="font-size:0.83rem;color:var(--text-muted);margin:4px 0;">Ketik digit SATUAN hasil penjumlahan dua angka! (cth: 7+8 = 15 → ketik <code>5</code>)</div>
          <div style="font-size:1.85rem;font-weight:800;margin:8px 0;" id="kraePair">${a} + ${b} = ?</div>
          <div style="display:flex;gap:8px;">
            <input type="number" id="kraeAns" min="0" max="9" placeholder="0–9" style="width:84px;" onkeydown="if(event.key==='Enter')app.submitKraepelin()" />
            <button type="button" class="btn btn-primary btn-sm" onclick="app.submitKraepelin()">Kirim</button>
          </div>
          <div id="kraeStats" style="font-size:0.84rem;margin-top:8px;">Benar: 0 / 0</div>
          <div id="kraeChart" style="margin-top:8px;"></div>
        </div>
        <div class="abb-exp5-layer">
          <strong>2. Kalkulator Kesamaptaan Kedinasan</strong>
          <div class="grid-3" style="margin-top:8px;">
            <div><label class="field-label">Lari 12m (m)</label><input type="number" id="samLari" value="2800" oninput="app.calcSamaptaUi()" /></div>
            <div><label class="field-label">Push-Up (1m)</label><input type="number" id="samPush" value="35" oninput="app.calcSamaptaUi()" /></div>
            <div><label class="field-label">Sit-Up (1m)</label><input type="number" id="samSit" value="38" oninput="app.calcSamaptaUi()" /></div>
          </div>
          <div id="samResult" style="margin-top:10px;font-weight:800;"></div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;">Bobot estimasi: Lari 50% • Push-Up 25% • Sit-Up 25% (simulasi latihan pribadi).</div>
        </div>
      </div>

      <div class="abb-exp5-layer" style="border-left-color:#059669;">
        <h3 style="margin:0 0 6px;">3. 🎤 Panduan Lengkap &amp; Simulator Wawancara STAR (ASN &amp; Sekolah Kedinasan)</h3>
        <details open style="margin-bottom:10px;">
          <summary style="cursor:pointer;font-weight:700;font-size:0.9rem;">📘 Cara Wawancara yang Baik (Etika, Porsi Waktu STAR &amp; Do's / Don'ts)</summary>
          <div class="grid-2" style="margin-top:8px;font-size:0.84rem;">
            <div>
              <strong>Etika &amp; Bahasa Tubuh:</strong>
              <ul style="margin:4px 0 8px 18px;">
                <li>Datang/masuk ruang 10–15 menit lebih awal, pakaian rapi sesuai ketentuan.</li>
                <li>Kontak mata wajar, duduk tegak santai, beri jeda <strong>2–3 detik</strong> sebelum menjawab agar kalimat tertata.</li>
                <li>Durasi ideal: <strong>90–120 detik</strong> per pertanyaan (fokus padat, tidak bertele-tele).</li>
              </ul>
              <strong>5 Kriteria Penilaian Pewawancara:</strong>
              <ul style="margin:4px 0 0 18px;">
                <li>Integritas &amp; antikorupsi • Motivasi pengabdian • Pemecahan masalah • Kolaborasi &amp; empati • Kematangan emosi &amp; komunikasi.</li>
              </ul>
            </div>
            <div>
              <strong>✅ Lakukan (Do's):</strong>
              <ul style="margin:4px 0 8px 18px;">
                <li>Gunakan sudut pandang <strong>"Saya"</strong> untuk aksi pribadi (bukan hanya "kami").</li>
                <li>Kaitkan pengalaman dengan <strong>tupoksi instansi &amp; nilai BerAKHLAK</strong>.</li>
                <li>Sertakan <strong>hasil terukur</strong> (angka, waktu, perbaikan nyata).</li>
              </ul>
              <strong>❌ Hindari (Don'ts):</strong>
              <ul style="margin:4px 0 0 18px;">
                <li>Menjelekkan atasan/instansi lama atau memotong pembicaraan pewawancara.</li>
                <li>Menjawab klise tanpa bukti konkret (mis. "saya pekerja keras dan perfeksionis").</li>
              </ul>
            </div>
          </div>
        </details>

        <div style="background:var(--surface);border:1.5px solid var(--border);border-radius:12px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <div>
              <span class="badge" style="background:#dcfce7;color:#166534;">${esc(iv.cat)}</span>
              <span style="font-size:0.78rem;color:var(--text-muted);margin-left:6px;">Pertanyaan ${(global._abbStarIdx % INTERVIEW_BANK.length) + 1} / ${INTERVIEW_BANK.length}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" onclick="app.speakStarPrompt()">🔊 Bacakan (TTS)</button>
              <button type="button" class="btn btn-sm" onclick="app.nextStarQuestion(-1)">←</button>
              <button type="button" class="btn btn-sm" onclick="app.nextStarQuestion(1)">Pertanyaan Lain →</button>
            </div>
          </div>
          <div id="starQuestionText" style="font-size:1rem;font-weight:700;margin-bottom:8px;">"${esc(iv.q)}"</div>

          <!-- Indikator Fase Timer 2 Menit STAR -->
          <div class="star-phase-bar">
            <div class="star-phase-seg seg-s is-active" id="starSegS">S: Situasi (15%)</div>
            <div class="star-phase-seg seg-t" id="starSegT">T: Tugas (15%)</div>
            <div class="star-phase-seg seg-a" id="starSegA">A: Aksi "Saya" (50%)</div>
            <div class="star-phase-seg seg-r" id="starSegR">R: Hasil (20%)</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <strong id="starTimerDisplay" style="font-family:monospace;font-size:1.25rem;">02:00</strong>
            <button type="button" class="btn btn-primary btn-sm" onclick="app.toggleStarTimer()" id="starTimerBtn">▶️ Mulai Timer 2 Menit</button>
            <button type="button" class="btn btn-sm" onclick="app.resetStarTimer()">🔄 Reset</button>
            <span id="starPhaseHint" style="font-size:0.8rem;color:var(--text-muted);">Fase saat ini: Jelaskan konteks singkat (0–20 dtk).</span>
          </div>

          <details style="margin-bottom:10px;">
            <summary style="cursor:pointer;font-weight:700;font-size:0.86rem;color:var(--primary);">💡 Lihat Contoh Jawaban Lemah vs Jawaban STAR Unggul</summary>
            <div class="star-compare-grid">
              <div class="star-compare-box is-weak"><strong>❌ Jawaban Lemah (Normatif/Pasif):</strong><div style="margin-top:4px;">${esc(iv.weak)}</div></div>
              <div class="star-compare-box is-strong"><strong>✅ Jawaban STAR Unggul:</strong><div style="margin-top:4px;">${esc(iv.strong)}</div></div>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:6px;"><strong>Kenapa unggul?</strong> ${esc(iv.why)}</div>
          </details>

          <div class="grid-2" style="gap:8px;margin-bottom:10px;">
            <div><label class="field-label">S — Situation (Kapan &amp; di mana?)</label><textarea id="starDraftS" rows="2" placeholder="Ceritakan konteks singkat..." style="width:100%;border-radius:8px;border:1px solid var(--border);padding:6px 8px;font-size:0.83rem;"></textarea></div>
            <div><label class="field-label">T — Task (Tanggung jawab Anda?)</label><textarea id="starDraftT" rows="2" placeholder="Apa tantangan/target yang harus dicapai?" style="width:100%;border-radius:8px;border:1px solid var(--border);padding:6px 8px;font-size:0.83rem;"></textarea></div>
            <div><label class="field-label">A — Action (Apa yang "Saya" lakukan?)</label><textarea id="starDraftA" rows="2" placeholder="Langkah konkret & alasan Anda..." style="width:100%;border-radius:8px;border:1px solid var(--border);padding:6px 8px;font-size:0.83rem;"></textarea></div>
            <div><label class="field-label">R — Result (Hasil terukur &amp; pelajaran?)</label><textarea id="starDraftR" rows="2" placeholder="Dampak nyata + pembelajaran..." style="width:100%;border-radius:8px;border:1px solid var(--border);padding:6px 8px;font-size:0.83rem;"></textarea></div>
          </div>

          <div style="border-top:1px solid var(--border);padding-top:10px;">
            <strong style="font-size:0.85rem;">✅ Checklist Evaluasi Mandiri (5 Rubrik):</strong>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:4px;margin:6px 0;font-size:0.82rem;">
              <label><input type="checkbox" class="star-self-chk" /> Menggunakan struktur S-T-A-R utuh</label>
              <label><input type="checkbox" class="star-self-chk" /> Fokus aksi pribadi ("Saya", bukan "kami")</label>
              <label><input type="checkbox" class="star-self-chk" /> Menyertakan hasil/bukti konkret</label>
              <label><input type="checkbox" class="star-self-chk" /> Menjunjung integritas &amp; BerAKHLAK</label>
              <label><input type="checkbox" class="star-self-chk" /> Selesai tenang dalam 90–120 detik</label>
            </div>
            <button type="button" class="btn btn-primary btn-sm" onclick="app.scoreStarSelfCheck()">📊 Hitung Skor Kesiapan Wawancara</button>
            <span id="starSelfScoreOut" style="font-size:0.85rem;font-weight:700;margin-left:8px;"></span>
          </div>
        </div>

        <div class="abb-exp5-layer" style="margin-top:14px;">
          <h3 style="margin:0 0 6px;">🧩 Panduan Visual Tes Wartegg (8 Kotak Stimulus SVG — 100% Offline)</h3>
          <p style="font-size:0.83rem;color:var(--text-muted);margin:0 0 10px;">Gunakan panduan ini untuk melatih keseimbangan <em>benda hidup vs benda mati</em>, kerapian garis, serta urutan pengerjaan (disarankan mulai dari kotak yang paling mudah/organik).</p>
          <div class="wartegg-grid">
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 1 • Titik Tengah</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 1 titik tengah"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="3.6" fill="currentColor"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Adaptasi &amp; pusat diri.<br/><strong>Ide:</strong> Jam dinding, bunga, kompas.</div>
            </div>
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 2 • Garis Gelombang</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 2 garis gelombang"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 30 Q30 18 38 30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Emosi &amp; empati sosial.<br/><strong>Ide:</strong> Burung terbang, daun, ombak.</div>
            </div>
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 3 • 3 Garis Naik</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 3 tiga garis meningkat"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><line x1="22" y1="88" x2="22" y2="66" stroke="currentColor" stroke-width="2.6"/><line x1="34" y1="88" x2="34" y2="52" stroke="currentColor" stroke-width="2.6"/><line x1="46" y1="88" x2="46" y2="38" stroke="currentColor" stroke-width="2.6"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Ambisi &amp; arah karier.<br/><strong>Ide:</strong> Tangga naik, gedung bertingkat, grafik.</div>
            </div>
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 4 • Kotak Hitam</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 4 kotak hitam kanan atas"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><rect x="66" y="20" width="14" height="14" fill="currentColor"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Cara hadapi tekanan/beban.<br/><strong>Ide:</strong> Jendela gedung, papan catur, loker.</div>
            </div>
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 5 • Dua Garis Tegak</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 5 dua garis tegak berhadapan"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><line x1="18" y1="80" x2="44" y2="54" stroke="currentColor" stroke-width="2.6"/><line x1="36" y1="36" x2="62" y2="62" stroke="currentColor" stroke-width="2.6"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Ketegasan &amp; daya juang.<br/><strong>Ide:</strong> Senter, roket, payung, raket.</div>
            </div>
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 6 • Garis Siku Terpisah</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 6 garis horizontal dan vertikal terpisah"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><line x1="18" y1="32" x2="54" y2="32" stroke="currentColor" stroke-width="2.6"/><line x1="72" y1="38" x2="72" y2="74" stroke="currentColor" stroke-width="2.6"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Logika &amp; sintesis analitis.<br/><strong>Ide:</strong> Monitor/laptop, buku, bingkai foto.</div>
            </div>
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 7 • Titik Melengkung</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 7 titik melengkung"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="62" cy="60" r="2.2" fill="currentColor"/><circle cx="70" cy="56" r="2.2" fill="currentColor"/><circle cx="76" cy="49" r="2.2" fill="currentColor"/><circle cx="77" cy="40" r="2.2" fill="currentColor"/><circle cx="72" cy="32" r="2.2" fill="currentColor"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Kepekaan &amp; ketelitian.<br/><strong>Ide:</strong> Rangkaian bunga, jejak kaki, kalung.</div>
            </div>
            <div class="wartegg-card">
              <div class="wartegg-card-head">Kotak 8 • Lengkungan Besar</div>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-label="Stimulus Wartegg Kotak 8 lengkungan besar"><rect x="4" y="4" width="92" height="92" fill="none" stroke="currentColor" stroke-width="2"/><path d="M18 42 Q50 18 82 42" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
              <div class="wartegg-tip"><strong>Aspek:</strong> Perlindungan &amp; kepemimpinan.<br/><strong>Ide:</strong> Payung, helm, atap rumah, jembatan.</div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderKedinasanHtml() {
    return `
      <h2 style="margin-top:0;">📊 Perbandingan &amp; Direktori 8 Sekolah Kedinasan Indonesia</h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Setiap Sekolah Kedinasan memiliki <strong>Dashboard, 8 Modul Materi, Perpustakaan 42–49 Buku/Regulasi IEEE, Bank Soal, dan Try-Out CAT 406/2026 yang 100% terpisah</strong>. Klik tombol sekolah tujuan Anda di bawah ini.</p>
      <div class="grid-2">
        ${KEDINASAN_DIR.map(k => {
          const libCnt = global.getKedinasanLibrary ? global.getKedinasanLibrary(k.slug).length : 40;
          return `
          <div class="abb-exp5-layer" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${esc(k.nama)}</strong>
                <span class="badge">${esc(k.instansi)}</span>
              </div>
              <div style="font-size:0.82rem;margin-top:5px;"><strong>Tahapan:</strong> ${esc(k.jalur)}</div>
              <div style="font-size:0.82rem;color:var(--text-muted);margin-top:3px;"><strong>Fokus:</strong> ${esc(k.fokus)} &bull; <strong>${libCnt} Buku/UU IEEE</strong></div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" onclick="app.navigateRoute('${esc(k.route)}')">🚀 Dashboard ${esc(k.nama.split(" ")[0])}</button>
              <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI ? AbbKedinasanUI.open('${esc(k.slug)}','buku') : app.navigateRoute('${esc(k.route)}')">📖 ${libCnt} Buku</button>
              <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI ? AbbKedinasanUI.open('${esc(k.slug)}','soal') : app.navigateRoute('${esc(k.route)}')">💡 Soal</button>
            </div>
          </div>`;
        }).join("")}
      </div>`;
  }

  /* === MODE GURU MULTI-JENJANG (SD / SMP / SMA / SNBT / CPNS / STAN) === */
  function getGuruGradeOptions(jenjang) {
    if (jenjang === "SD") return [1, 2, 3, 4, 5, 6];
    if (jenjang === "SMP") return [7, 8, 9];
    if (jenjang === "SMA") return [10, 11, 12];
    return [];
  }

  function getGuruSubjects(jenjang, kelas) {
    if (jenjang === "SD") {
      const arr = (typeof SD_DATA !== "undefined" && SD_DATA["kelas" + kelas]) ? SD_DATA["kelas" + kelas] : [];
      const set = new Set(arr.map(q => q.mapel).filter(Boolean));
      return ["ALL", ...set];
    }
    if (jenjang === "SMP" || jenjang === "SMA") {
      const meta = global.ABB_SMPSMA_DATA && global.ABB_SMPSMA_DATA.GRADE_META && global.ABB_SMPSMA_DATA.GRADE_META[kelas];
      return ["ALL", ...(meta ? meta.mapel : ["Matematika", "Bahasa Indonesia", "Bahasa Inggris"])];
    }
    if (jenjang === "SNBT") return ["ALL", "PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"];
    if (jenjang === "STAN") return ["TWK", "TIU", "TKP", "TPA", "TBI"];
    return ["TWK", "TIU", "TKP", "BARU_2026"];
  }

  function renderGuruHtml() {
    const jenjang = global._guruJenjang || "SD";
    const grades = getGuruGradeOptions(jenjang);
    const kelas = grades.length ? (grades.includes(Number(global._guruKelas)) ? Number(global._guruKelas) : grades[0]) : 0;
    global._guruJenjang = jenjang;
    global._guruKelas = kelas;
    const subjects = getGuruSubjects(jenjang, kelas);
    const curSubj = subjects.includes(global._guruSubject) ? global._guruSubject : subjects[0];
    global._guruSubject = curSubj;
    const countVal = Number(global._guruCount) || 10;

    return `
      <h2 style="margin-top:0;">👩‍🏫 Mode Guru — Cetak LKS &amp; Kunci Jawaban Terpisah (Multi-Jenjang)</h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Pilih <strong>Jenjang → Kelas → Mata Pelajaran</strong> dan atur <strong>jumlah soal kustom (1–50)</strong> sesuai kebutuhan kelas Anda. 100% gratis &amp; offline!</p>
      <div class="guru-controls-card no-print">
        <div class="grid-3" style="margin-bottom:10px;">
          <div>
            <label class="field-label" for="guruJenjangSel">1. Jenjang / Jalur</label>
            <select id="guruJenjangSel" onchange="window._guruJenjang=this.value;window._guruKelas=0;window._guruSubject='';app.openExpansionPanel('guru',true)">
              <option value="SD" ${jenjang === "SD" ? "selected" : ""}>🎒 SD (Kurikulum Merdeka K1–K6)</option>
              <option value="SMP" ${jenjang === "SMP" ? "selected" : ""}>📗 SMP (Kurikulum Merdeka K7–K9)</option>
              <option value="SMA" ${jenjang === "SMA" ? "selected" : ""}>🎓 SMA (Kurikulum Merdeka K10–K12)</option>
              <option value="SNBT" ${jenjang === "SNBT" ? "selected" : ""}>🎯 UTBK-SNBT (7 Subtes)</option>
              <option value="CPNS" ${jenjang === "CPNS" ? "selected" : ""}>🛡️ SSCASN CPNS (SKD 2026)</option>
              <option value="STAN" ${jenjang === "STAN" ? "selected" : ""}>🏛️ SPMB PKN STAN (SKD/TPA/TBI)</option>
            </select>
          </div>
          <div>
            <label class="field-label" for="guruKelasSel">2. Kelas</label>
            <select id="guruKelasSel" ${grades.length ? "" : "disabled"} onchange="window._guruKelas=Number(this.value);window._guruSubject='';app.openExpansionPanel('guru',true)">
              ${grades.length ? grades.map(k => `<option value="${k}" ${kelas === k ? "selected" : ""}>Kelas ${k}</option>`).join("") : `<option value="0">— Semua / Umum —</option>`}
            </select>
          </div>
          <div>
            <label class="field-label" for="guruSubtesSel">3. Mata Pelajaran / Subtes</label>
            <select id="guruSubtesSel" onchange="window._guruSubject=this.value">
              ${subjects.map(s => `<option value="${esc(s)}" ${curSubj === s ? "selected" : ""}>${s === "ALL" ? "Semua Mapel / Subtes" : esc(s)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:10px;">
          <div>
            <label class="field-label" for="guruCountInput">4. Jumlah Soal Kustom (1–50)</label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <input type="number" id="guruCountInput" min="1" max="50" value="${countVal}" style="width:86px;" onchange="window._guruCount=Math.max(1,Math.min(50,Number(this.value)||10))" />
              ${[5, 10, 15, 20, 30].map(n => `<button type="button" class="btn btn-sm" style="padding:4px 8px;font-size:0.76rem;" onclick="document.getElementById('guruCountInput').value=${n};window._guruCount=${n};">${n}</button>`).join("")}
            </div>
          </div>
          <div>
            <label class="field-label" for="guruTitleInput">5. Judul Ulangan / Nama Sekolah (Opsional)</label>
            <input type="text" id="guruTitleInput" placeholder="Cth: Latihan Harian SDN Harapan 01" value="${esc(global._guruTitle || "")}" oninput="window._guruTitle=this.value" />
          </div>
        </div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;font-size:0.83rem;margin-bottom:10px;">
          <label><input type="checkbox" id="guruShuffleQ" checked /> Acak urutan soal</label>
          <label><input type="checkbox" id="guruShowExp" checked /> Sertakan pembahasan di Kunci Jawaban</label>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="app.buildGuruWorksheet()">📄 Buat Lembar Kerja + Kunci</button>
          <button type="button" class="btn btn-sm" onclick="window.print()">🖨️ Cetak / Simpan PDF</button>
        </div>
      </div>
      <div id="guruWorksheetOut"></div>`;
  }

  function renderStudioHtml() {
    if (global.AbbQuestionStudio && typeof global.AbbQuestionStudio.renderStudioHtml === "function") {
      return global.AbbQuestionStudio.renderStudioHtml();
    }
    return `
      <h2 style="margin-top:0;">🎨 ABB Authoring Studio &amp; Validator <code>.abbpack.json</code></h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Validasi paket soal komunitas sesuai standar SE Kepala BKN No. 08/2023 sebelum digunakan di perangkat lokal Anda.</p>
      <textarea id="studioPackInput" rows="7" style="width:100%;font-family:monospace;font-size:0.82rem;padding:10px;border-radius:8px;border:1px solid var(--border);" placeholder='{"packName":"SKB Contoh","questions":[{"soal":"Contoh pertanyaan...","opsi":["A","B","C","D","E"],"kunci":0,"pembahasan":"Penjelasan tahan acak."}]}'></textarea>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" onclick="app.validateStudioPack()">🛡️ Uji Quality Gate (SE BKN 08/2023)</button>
      </div>
      <div id="studioPackResult" style="margin-top:10px;"></div>`;
  }

  global.AbbExpansionSuites = {
    PPPK_QUESTIONS,
    TKA_ITEMS,
    TKA_PACKS,
    KEDINASAN_DIR,
    INTERVIEW_BANK,
    getGuruSubjects,
    evaluatePppk,
    evaluateTkaMcma,
    evaluateKesamaptaan,
    evaluateStarSelfCheck,
    validateAbbPack
  };

  if (typeof app !== "undefined" && app) {
    let _starTimerId = null;
    let _starSecLeft = 120;

    function updateStarTimerUi() {
      const disp = document.getElementById("starTimerDisplay");
      const mm = String(Math.floor(_starSecLeft / 60)).padStart(2, "0");
      const ss = String(_starSecLeft % 60).padStart(2, "0");
      if (disp) disp.textContent = `${mm}:${ss}`;
      const elapsed = 120 - _starSecLeft;
      const segs = {
        S: document.getElementById("starSegS"),
        T: document.getElementById("starSegT"),
        A: document.getElementById("starSegA"),
        R: document.getElementById("starSegR")
      };
      Object.values(segs).forEach(el => { if (el) el.classList.remove("is-active"); });
      const hint = document.getElementById("starPhaseHint");
      if (elapsed < 18) { if (segs.S) segs.S.classList.add("is-active"); if (hint) hint.textContent = "Fase S (Situation): jelaskan konteks singkat (0–18 dtk)."; }
      else if (elapsed < 36) { if (segs.T) segs.T.classList.add("is-active"); if (hint) hint.textContent = "Fase T (Task): sebutkan tantangan & peran Anda (18–36 dtk)."; }
      else if (elapsed < 96) { if (segs.A) segs.A.classList.add("is-active"); if (hint) hint.textContent = "Fase A (Action): uraikan langkah konkret 'Saya' (36–96 dtk)."; }
      else { if (segs.R) segs.R.classList.add("is-active"); if (hint) hint.textContent = "Fase R (Result): tutup dengan hasil terukur & pelajaran (96–120 dtk)."; }
    }

    Object.assign(app, {
      openGuruFromContext(jenjang, kelas) {
        global._guruJenjang = jenjang || "SD";
        if (kelas) global._guruKelas = Number(kelas);
        this.openExpansionPanel("guru");
      },
      openExpansionPanel(panel, fromRouter) {
        const pathMap = { pppk: "/pppk", tka: "/sekolah/tka", psikotes: "/cpns/psikotes", kedinasan: "/kedinasan", guru: "/guru", studio: "/studio" };
        const p = pathMap[panel] || "/";
        if (!fromRouter && global.AbbRouter) global.AbbRouter.navigate(p, { skipAction: true });
        if (panel === "pppk") renderPanelShell("Mode PPPK", p, renderPppkHtml());
        else if (panel === "tka") renderPanelShell("Mode TKA Pusmendik", p, renderTkaHtml());
        else if (panel === "psikotes") {
          if (_starTimerId) { clearInterval(_starTimerId); _starTimerId = null; }
          _starSecLeft = 120;
          renderPanelShell("Suite Psikotes & Wawancara STAR", p, renderPsikotesHtml());
          this.calcSamaptaUi();
        }
        else if (panel === "kedinasan") renderPanelShell("8 Sekolah Kedinasan", p, renderKedinasanHtml());
        else if (panel === "guru") renderPanelShell("Mode Guru Multi-Jenjang", p, renderGuruHtml());
        else if (panel === "studio") renderPanelShell("Authoring Studio", p, renderStudioHtml());
      },
      gradePppkUi() {
        const ans = {};
        PPPK_QUESTIONS.forEach((q, qi) => {
          const checked = document.querySelector(`input[name="pppk_q_${qi}"]:checked`);
          if (checked) ans[qi] = Number(checked.value);
          const fb = document.getElementById(`pppkFb_${qi}`);
          if (fb && checked) {
            const pts = q.skor[Number(checked.value)] || 0;
            const bestIdx = q.skor.indexOf(4);
            fb.innerHTML = `<span class="badge" style="background:${pts === 4 ? "#dcfce7;color:#166534" : "#fef3c7;color:#92400e"};">Skor: ${pts}/4</span> <strong>Best:</strong> ${esc(q.opsi[bestIdx])} — <em>${esc(q.bahas)}</em>`;
          }
        });
        const res = evaluatePppk(ans);
        const out = document.getElementById("pppkResultOut");
        if (out) out.textContent = `Total Skor PPPK: ${res.total} / ${res.max} (${res.pct}%)`;
      },
      gradeTkaUi() {
        const level = global._tkaLevel || "SMP";
        const pack = TKA_PACKS[level] || TKA_PACKS.SMP;
        const pg = document.querySelector('input[name="tka_pg_0"]:checked');
        const pgOk = pg && Number(pg.value) === pack.pg.kunci;
        const fb0 = document.getElementById("tkaFb0");
        if (fb0) fb0.innerHTML = `<span style="color:${pgOk ? "var(--success)" : "var(--danger)"};font-weight:700;">${pgOk ? "✅ Benar!" : "❌ Belum tepat."}</span> ${esc(pack.pg.bahas)}`;

        const mcmaSel = Array.from(document.querySelectorAll('input[name="tka_mcma_1"]:checked')).map(el => Number(el.value));
        const mcmaOk = evaluateTkaMcma(mcmaSel, pack.mcma.kunciMulti);
        const fb1 = document.getElementById("tkaFb1");
        if (fb1) fb1.innerHTML = `<span style="color:${mcmaOk ? "var(--success)" : "var(--danger)"};font-weight:700;">${mcmaOk ? "✅ Benar!" : "❌ Belum tepat."}</span> ${esc(pack.mcma.bahas)}`;

        let katOk = 0;
        pack.kat.rows.forEach((r, i) => {
          if (document.getElementById(`tka_kat_${i}`)?.value === r.ans) katOk++;
        });
        const fb2 = document.getElementById("tkaFb2");
        if (fb2) fb2.innerHTML = `<span style="color:${katOk === pack.kat.rows.length ? "var(--success)" : "var(--warning)"};font-weight:700;">Benar ${katOk}/${pack.kat.rows.length} baris.</span> ${esc(pack.kat.bahas)}`;
      },
      submitKraepelin() {
        const st = global._abbKraepelin;
        if (!st) return;
        const inp = document.getElementById("kraeAns");
        const val = Number(inp?.value);
        if (inp) inp.value = "";
        st.total++;
        const ok = val === ((st.a + st.b) % 10);
        if (ok) st.score++;
        st.chart.push(ok ? 1 : 0);
        st.a = 2 + Math.floor(Math.random() * 8);
        st.b = 2 + Math.floor(Math.random() * 8);
        const pairEl = document.getElementById("kraePair");
        if (pairEl) pairEl.textContent = `${st.a} + ${st.b} = ?`;
        const statsEl = document.getElementById("kraeStats");
        if (statsEl) statsEl.textContent = `Benar: ${st.score} / ${st.total} (${Math.round((st.score / st.total) * 100)}%)`;
        const chartEl = document.getElementById("kraeChart");
        if (chartEl) {
          const bars = st.chart.slice(-15).map((v, i) => `<rect x="${i * 18}" y="${v ? 4 : 20}" width="12" height="${v ? 32 : 16}" rx="2" fill="${v ? "#16a34a" : "#dc2626"}"/>`).join("");
          chartEl.innerHTML = `<svg viewBox="0 0 280 40" style="width:100%;max-width:280px;">${bars}</svg>`;
        }
      },
      calcSamaptaUi() {
        const res = evaluateKesamaptaan({
          lari12m: document.getElementById("samLari")?.value,
          pushUp: document.getElementById("samPush")?.value,
          sitUp: document.getElementById("samSit")?.value
        });
        const out = document.getElementById("samResult");
        if (out) out.textContent = `Estimasi Skor Kesamaptaan: ${res.avg}/100 (Lari ${res.lariScore}, Push-Up ${res.pushScore}, Sit-Up ${res.sitScore})`;
      },
      nextStarQuestion(delta) {
        if (_starTimerId) { clearInterval(_starTimerId); _starTimerId = null; }
        _starSecLeft = 120;
        global._abbStarIdx = ((global._abbStarIdx || 0) + (delta || 1) + INTERVIEW_BANK.length) % INTERVIEW_BANK.length;
        renderPanelShell("Suite Psikotes & Wawancara STAR", "/cpns/psikotes", renderPsikotesHtml());
        this.calcSamaptaUi();
      },
      speakStarPrompt() {
        const iv = INTERVIEW_BANK[(global._abbStarIdx || 0) % INTERVIEW_BANK.length];
        if (typeof AbbTTS !== "undefined" && AbbTTS.speak) AbbTTS.speak(iv.q, { lang: "id-ID" });
        else if (typeof speechSynthesis !== "undefined") {
          const u = new SpeechSynthesisUtterance(iv.q);
          u.lang = "id-ID";
          speechSynthesis.speak(u);
        }
      },
      toggleStarTimer() {
        const btn = document.getElementById("starTimerBtn");
        if (_starTimerId) {
          clearInterval(_starTimerId);
          _starTimerId = null;
          if (btn) btn.textContent = "▶️ Lanjutkan";
          return;
        }
        if (btn) btn.textContent = "⏸️ Jeda";
        _starTimerId = setInterval(() => {
          if (_starSecLeft > 0) {
            _starSecLeft--;
            updateStarTimerUi();
          } else {
            clearInterval(_starTimerId);
            _starTimerId = null;
            if (btn) btn.textContent = "✅ Waktu Selesai";
            if (app.showToast) app.showToast("⏱️ Waktu wawancara 2 menit selesai!");
          }
        }, 1000);
      },
      resetStarTimer() {
        if (_starTimerId) { clearInterval(_starTimerId); _starTimerId = null; }
        _starSecLeft = 120;
        const btn = document.getElementById("starTimerBtn");
        if (btn) btn.textContent = "▶️ Mulai Timer 2 Menit";
        updateStarTimerUi();
      },
      scoreStarSelfCheck() {
        const chks = Array.from(document.querySelectorAll(".star-self-chk")).map(el => !!el.checked);
        const res = evaluateStarSelfCheck(chks);
        const out = document.getElementById("starSelfScoreOut");
        if (out) out.textContent = `Skor Kesiapan: ${res.score}/100 — ${res.feedback}`;
      },
      buildGuruWorksheet() {
        const jenjang = document.getElementById("guruJenjangSel")?.value || global._guruJenjang || "SD";
        const kelas = Number(document.getElementById("guruKelasSel")?.value) || 0;
        const subj = document.getElementById("guruSubtesSel")?.value || "ALL";
        const reqCount = Math.max(1, Math.min(50, Number(document.getElementById("guruCountInput")?.value) || 10));
        const customTitle = (document.getElementById("guruTitleInput")?.value || "").trim();
        const doShuffle = document.getElementById("guruShuffleQ")?.checked !== false;
        const showExp = document.getElementById("guruShowExp")?.checked !== false;

        global._guruJenjang = jenjang;
        global._guruKelas = kelas;
        global._guruSubject = subj;
        global._guruCount = reqCount;
        global._guruTitle = customTitle;

        let items = [];
        if (jenjang === "SD") {
          const raw = (typeof SD_DATA !== "undefined" && Array.isArray(SD_DATA["kelas" + kelas])) ? SD_DATA["kelas" + kelas] : [];
          const filt = raw.filter(q => subj === "ALL" || q.mapel === subj);
          items = filt.map(q => ({
            soal: q.question || q.soal || "",
            opsi: (q.options || []).map(o => o.label || o),
            kunci: typeof q.answerIndex === "number" ? q.answerIndex : 0,
            pembahasan: (q.catatanBuku && q.catatanBuku.kenapaBenar) || q.tip || "",
            mapel: q.mapel || "SD"
          }));
        } else if (jenjang === "SMP" || jenjang === "SMA") {
          const data = global.ABB_SMPSMA_DATA;
          const raw = (data && typeof data.getCuratedByGrade === "function") ? data.getCuratedByGrade(kelas) : [];
          const filt = raw.filter(q => subj === "ALL" || q.mapel === subj);
          items = filt.map(q => ({ soal: q.soal, opsi: q.opsi, kunci: q.kunci, pembahasan: q.pembahasan, mapel: q.mapel }));
          if (items.length < reqCount && data && typeof data.generateByGrade === "function") {
            const gen = data.generateByGrade(kelas, reqCount - items.length, subj === "ALL" ? null : subj) || [];
            gen.forEach(q => items.push({ soal: q.soal, opsi: q.opsi, kunci: q.kunci, pembahasan: q.pembahasan, mapel: q.mapel }));
          }
        } else if (jenjang === "SNBT") {
          const raw = (typeof SNBT_QUESTIONS !== "undefined" && Array.isArray(SNBT_QUESTIONS)) ? SNBT_QUESTIONS : [];
          const filt = raw.filter(q => subj === "ALL" || q.subtes === subj);
          items = filt.map(q => ({ soal: q.soal, opsi: q.opsi, kunci: q.kunci, pembahasan: q.pembahasan, mapel: q.subtes }));
        } else {
          const track = jenjang === "STAN" ? "STAN" : "CPNS";
          const gen = (typeof QuestionGenerator !== "undefined" && QuestionGenerator.generateBySubtes)
            ? QuestionGenerator.generateBySubtes(subj, reqCount, track)
            : [];
          items = gen.map(q => ({ soal: q.soal, opsi: q.opsi, kunci: q.kunci, pembahasan: q.pembahasan, mapel: q.subtes || subj }));
        }

        if (doShuffle && typeof this.shuffleArray === "function") items = this.shuffleArray(items);
        const finalItems = items.slice(0, reqCount);
        const letters = ["A", "B", "C", "D", "E"];
        const out = document.getElementById("guruWorksheetOut");
        if (!out) return;
        const noteCount = finalItems.length < reqCount
          ? `<div style="font-size:0.78rem;color:var(--warning);margin-bottom:8px;">ℹ️ Menampilkan <strong>${finalItems.length}</strong> soal unik yang tersedia untuk kombinasi filter ini (permintaan: ${reqCount} soal). Pilih "Semua Mapel" untuk kuota lebih besar.</div>`
          : "";
        const kopTitle = customTitle || `Lembar Latihan ${jenjang}${kelas ? " Kelas " + kelas : ""} — ${subj === "ALL" ? "Semua Mapel" : subj}`;
        out.innerHTML = `
          ${noteCount}
          <div class="guru-a4-sheet">
            <div class="guru-a4-kop">
              <div style="font-size:1.1rem;font-weight:800;">${esc(kopTitle)}</div>
              <div style="font-size:0.8rem;opacity:0.8;">Jumlah: ${finalItems.length} Soal &bull; Nama: _____________________ &bull; Kelas: _________ &bull; Nilai: _______</div>
            </div>
            ${finalItems.map((q, i) => `
              <div style="margin-bottom:10px;font-size:0.88rem;line-height:1.45;">
                <div><strong>${i + 1}.</strong> <span style="font-size:0.74rem;opacity:0.7;">[${esc(q.mapel)}]</span> ${esc(q.soal)}</div>
                <div style="margin-left:16px;margin-top:3px;">${(q.opsi || []).map((o, oi) => `<div>${letters[oi] || (oi + 1)}. ${esc(o)}</div>`).join("")}</div>
              </div>`).join("")}
          </div>
          <div class="guru-a4-sheet" style="page-break-before:always;margin-top:14px;">
            <div class="guru-a4-kop">
              <div style="font-size:1.05rem;font-weight:800;">🔑 Kunci Jawaban Guru (Terpisah) — ${esc(kopTitle)}</div>
            </div>
            <div style="font-size:0.85rem;line-height:1.5;">
              ${finalItems.map((q, i) => `<div style="margin-bottom:5px;"><strong>${i + 1}. ${letters[q.kunci] || "-"}</strong>${showExp && q.pembahasan ? ` — ${esc(q.pembahasan)}` : ""}</div>`).join("")}
            </div>
          </div>`;
      },
      validateStudioPack() {
        const raw = document.getElementById("studioPackInput")?.value || "";
        const out = document.getElementById("studioPackResult");
        if (!out) return;
        try {
          const res = validateAbbPack(raw);
          out.innerHTML = res.ok
            ? `<div class="badge badge-mudah">✅ LULUS Quality Gate SE BKN 08/2023 (${res.count} soal valid)</div>`
            : `<div class="badge badge-sulit">❌ Gagal: ${(res.issues || [res.error]).join("; ")}</div>`;
        } catch (e) {
          out.innerHTML = `<div class="badge badge-sulit">❌ JSON tidak valid: ${this.escapeHtml(e.message)}</div>`;
        }
      }
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
