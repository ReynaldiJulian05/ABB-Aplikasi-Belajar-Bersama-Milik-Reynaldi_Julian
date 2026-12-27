/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/02-data-stan.js */
const STATIC_QUESTIONS = [
  // -------------------- TWK (30 SOAL: TWK-001 s.d. TWK-030) --------------------
  {
    id: "TWK-001", subtes: "TWK", aspek: "Pilar Negara", topik: "Keuangan Negara & APBN (Pasal 23 UUD 1945)", kesulitan: "Sedang",
    soal: "Berdasarkan Pasal 23 ayat (3) UUD NRI Tahun 1945, apabila Dewan Perwakilan Rakyat tidak menyetujui rancangan anggaran pendapatan dan belanja negara yang diusulkan oleh Presiden, tindakan konstitusional yang ditempuh pemerintah adalah...",
    opsi: [
      "Menjalankan Anggaran Pendapatan dan Belanja Negara tahun yang lalu",
      "Menerbitkan Peraturan Pemerintah Pengganti Undang-Undang tentang APBN",
      "Mengajukan uji materi ke Mahkamah Konstitusi untuk membatalkan penolakan DPR",
      "Menunda seluruh belanja negara hingga tercapai kesepakatan pada masa sidang berikutnya",
      "Menggunakan dana cadangan fiskal negara berdasarkan keputusan Menteri Keuangan"
    ],
    kunci: 0,
    tips: "Ingat bunyi eksplisit Pasal 23 ayat (3) UUD 1945: jika RAPBN ditolak DPR, Pemerintah menjalankan APBN tahun lalu agar roda pemerintahan tidak berhenti.",
    pembahasan: "Pasal 23 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa apabila Dewan Perwakilan Rakyat tidak menyetujui rancangan anggaran pendapatan dan belanja negara yang diusulkan oleh Presiden, Pemerintah menjalankan Anggaran Pendapatan dan Belanja Negara tahun yang lalu.",
    sumberReferensi: "UUD NRI Tahun 1945 Pasal 23 ayat (3)"
  },
  {
    id: "TWK-002", subtes: "TWK", aspek: "Pilar Negara", topik: "Kekuasaan Kehakiman & Mahkamah Konstitusi", kesulitan: "Mudah",
    soal: "Kewenangan konstitusional untuk menguji undang-undang terhadap Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 serta memutus perselisihan tentang hasil pemilihan umum merupakan wewenang...",
    opsi: [
      "Mahkamah Agung",
      "Mahkamah Konstitusi",
      "Komisi Yudisial",
      "Majelis Permusyawaratan Rakyat",
      "Badan Pemeriksa Keuangan"
    ],
    kunci: 1,
    tips: "Bedakan uji materiil: UU terhadap UUD = Mahkamah Konstitusi; Peraturan di bawah UU terhadap UU = Mahkamah Agung.",
    pembahasan: "Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilu.",
    sumberReferensi: "UUD NRI Tahun 1945 Pasal 24C ayat (1)"
  },
  {
    id: "TWK-003", subtes: "TWK", aspek: "Pilar Negara", topik: "Pancasila sebagai Ideologi Terbuka", kesulitan: "Sedang",
    soal: "Penerbitan undang-undang perpajakan dan peraturan pemerintah untuk mewujudkan keadilan sosial bagi seluruh rakyat Indonesia merupakan penjabaran dimensi Pancasila sebagai ideologi terbuka pada tataran nilai...",
    opsi: [
      "Nilai Dasar",
      "Nilai Instrumental",
      "Nilai Praksis",
      "Nilai Vital",
      "Nilai Estetis"
    ],
    kunci: 1,
    tips: "Tiga tataran nilai Pancasila: Dasar (5 sila abstrak), Instrumental (UUD, Tap MPR, UU, PP), Praksis (perilaku nyata sehari-hari).",
    pembahasan: "Nilai instrumental adalah penjabaran lebih lanjut dari nilai-nilai dasar Pancasila dalam bentuk norma hukum dan kebijakan publik seperti UUD 1945, undang-undang, dan peraturan pelaksanaannya yang dapat menyesuaikan perkembangan zaman.",
    sumberReferensi: "Ketetapan MPR & Doktrin Pancasila sebagai Ideologi Terbuka"
  },
  {
    id: "TWK-004", subtes: "TWK", aspek: "Pilar Negara", topik: "Hak Asasi Manusia Non-Derogable", kesulitan: "Sulit",
    soal: "Pasal 28I ayat (1) UUD NRI Tahun 1945 menetapkan sejumlah hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights). Berikut ini yang TIDAK termasuk dalam daftar eksplisit hak pada Pasal 28I ayat (1) adalah...",
    opsi: [
      "Hak untuk hidup dan hak untuk tidak disiksa",
      "Hak kemerdekaan pikiran dan hati nurani",
      "Hak untuk tidak diperbudak dan hak beragama",
      "Hak untuk diakui sebagai pribadi di hadapan hukum",
      "Hak untuk memperoleh pendidikan dan mengembangkan diri"
    ],
    kunci: 4,
    tips: "Hafalkan 7 hak non-derogable Pasal 28I(1): hidup, tidak disiksa, merdeka pikiran & hati nurani, beragama, tidak diperbudak, diakui pribadi di hadapan hukum, dan tidak dituntut atas dasar hukum berlaku surut.",
    pembahasan: "Hak memperoleh pendidikan diatur dalam Pasal 28C ayat (1) dan Pasal 31 UUD NRI Tahun 1945, sedangkan Pasal 28I ayat (1) merinci 7 hak yang tidak dapat dikurangi dalam keadaan apa pun.",
    sumberReferensi: "UUD NRI Tahun 1945 Pasal 28I ayat (1)"
  },
  {
    id: "TWK-005", subtes: "TWK", aspek: "Pilar Negara", topik: "Tata Urutan Peraturan Perundang-undangan", kesulitan: "Mudah",
    soal: "Sesuai Pasal 7 ayat (1) UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, hierarki yang tepat berada di bawah Undang-Undang/Peraturan Pemerintah Pengganti Undang-Undang adalah...",
    opsi: [
      "Ketetapan Majelis Permusyawaratan Rakyat",
      "Peraturan Pemerintah",
      "Peraturan Presiden",
      "Peraturan Menteri Keuangan",
      "Peraturan Daerah Provinsi"
    ],
    kunci: 1,
    tips: "Urutan Pasal 7(1): UUD 1945 -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda Provinsi -> Perda Kab/Kota.",
    pembahasan: "Berdasarkan Pasal 7 ayat (1) UU No. 12 Tahun 2011, urutan setelah UU/Perppu secara berturut-turut adalah Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Perda Provinsi, dan Perda Kabupaten/Kota.",
    sumberReferensi: "UU Nomor 12 Tahun 2011 Pasal 7 ayat (1)"
  },
  {
    id: "TWK-006", subtes: "TWK", aspek: "Pilar Negara", topik: "Bhinneka Tunggal Ika & Wawasan Nusantara", kesulitan: "Sedang",
    soal: "Semboyan Bhinneka Tunggal Ika yang terdapat pada lambang negara Garuda Pancasila pertama kali dirumuskan dalam kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit. Makna filosofis utama semboyan tersebut dalam konteks tata kelola negara modern adalah...",
    opsi: [
      "Menyeragamkan seluruh tradisi daerah ke dalam satu kebudayaan nasional",
      "Mengakui kemajemukan identitas bangsa sebagai fondasi persatuan nasional",
      "Memberikan otonomi mutlak bagi setiap daerah untuk membentuk hukum tersendiri",
      "Mengutamakan kepentingan kelompok mayoritas dalam perumusan kebijakan publik",
      "Menghapuskan batas administratif antarprovinsi demi efisiensi pemerintahan"
    ],
    kunci: 1,
    tips: "Kata kunci Bhinneka Tunggal Ika: persatuan dalam keberagaman (bukan penyeragaman/asimilasi paksa).",
    pembahasan: "Bhinneka Tunggal Ika bermakna berbeda-beda tetapi tetap satu jua, yang menegaskan bahwa keberagaman suku, agama, ras, dan budaya merupakan realitas yang dipersatukan dalam ikatan NKRI.",
    sumberReferensi: "PP Nomor 66 Tahun 1951 & UUD NRI Tahun 1945 Pasal 36A"
  },
  {
    id: "TWK-007", subtes: "TWK", aspek: "Pilar Negara", topik: "Fungsi Pemeriksaan Keuangan Negara (BPK)", kesulitan: "Sulit",
    soal: "Berdasarkan Pasal 23E ayat (2) UUD NRI Tahun 1945, hasil pemeriksaan pengelolaan dan tanggung jawab tentang keuangan negara yang dilakukan oleh Badan Pemeriksa Keuangan (BPK) diserahkan kepada...",
    opsi: [
      "Presiden, Menteri Keuangan, dan Mahkamah Agung",
      "Dewan Perwakilan Rakyat, Dewan Perwakilan Daerah, dan Dewan Perwakilan Rakyat Daerah",
      "Majelis Permusyawaratan Rakyat, Presiden, dan Komisi Pemberantasan Korupsi",
      "Dewan Perwakilan Rakyat, Presiden, dan Badan Pengawasan Keuangan dan Pembangunan",
      "Mahkamah Agung, Kejaksaan Agung, dan Kepolisian Negara Republik Indonesia"
    ],
    kunci: 1,
    tips: "BPK menyerahkan laporan hasil pemeriksaan ke lembaga perwakilan (DPR, DPD, DPRD) sesuai kewenangannya, lalu ditindaklanjuti lembaga perwakilan/badan sesuai UU.",
    pembahasan: "Pasal 23E ayat (2) UUD NRI Tahun 1945 menyatakan hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD sesuai dengan kewenangannya.",
    sumberReferensi: "UUD NRI Tahun 1945 Pasal 23E ayat (2)"
  },
  {
    id: "TWK-008", subtes: "TWK", aspek: "Nasionalisme", topik: "Sumpah Pemuda & Persatuan Kebangsaan", kesulitan: "Mudah",
    soal: "Kongres Pemuda II tanggal 27–28 Oktober 1928 menghasilkan ikrar Sumpah Pemuda yang menjadi tonggak persatuan Indonesia. Tokoh yang memimpin rapat sekaligus menjabat sebagai Ketua Panitia Kongres Pemuda II adalah...",
    opsi: [
      "Soegondo Djojopoespito",
      "Mohammad Yamin",
      "R.M. Djoko Marsaid",
      "Amir Sjarifoeddin",
      "Wage Rudolf Supratman"
    ],
    kunci: 0,
    tips: "Ketua: Soegondo Djojopoespito (PPPI); Wakil: R.M. Djoko Marsaid; Sekretaris/Perumus: Mohammad Yamin.",
    pembahasan: "Soegondo Djojopoespito dari Perhimpunan Pelajar-Pelajar Indonesia (PPPI) bertindak sebagai Ketua Kongres Pemuda II, sedangkan Mohammad Yamin bertindak sebagai sekretaris yang merumuskan teks ikrar.",
    sumberReferensi: "Sejarah Nasional Indonesia & Museum Sumpah Pemuda"
  },
  {
    id: "TWK-009", subtes: "TWK", aspek: "Nasionalisme", topik: "Peran BPUPKI dalam Perumusan Dasar Negara", kesulitan: "Sedang",
    soal: "Pada sidang pertama BPUPKI tanggal 29 Mei–1 Juni 1945, tiga tokoh menyampaikan gagasan dasar negara Indonesia merdeka. Gagasan mengenai 'Internasionalisme atau Peri Kemanusiaan' serta 'Mufakat atau Demokrasi' dikemukakan pada tanggal 1 Juni 1945 oleh...",
    opsi: [
      "Ir. Soekarno",
      "Dr. Soepomo",
      "Mr. Mohammad Yamin",
      "Drs. Mohammad Hatta",
      "K.H. Wachid Hasyim"
    ],
    kunci: 0,
    tips: "1 Juni 1945 adalah pidato Ir. Soekarno yang juga pertama kali memperkenalkan istilah 'Pancasila'.",
    pembahasan: "Pada 1 Juni 1945, Ir. Soekarno menyampaikan lima asas dasar negara (Kebangsaan Indonesia, Internasionalisme/Peri Kemanusiaan, Mufakat/Demokrasi, Kesejahteraan Sosial, dan Ketuhanan yang Berkebudayaan) yang dinamainya Pancasila.",
    sumberReferensi: "Risalah Sidang BPUPKI-PPKI, Sekretariat Negara RI"
  },
  {
    id: "TWK-010", subtes: "TWK", aspek: "Nasionalisme", topik: "Nasionalisme Kewarganegaraan (Civic Nationalism)", kesulitan: "Sulit",
    soal: "Dalam perkembangan negara modern, Indonesia menganut paham nasionalisme kewarganegaraan (civic nationalism) yang berlandaskan Pancasila, bukan nasionalisme etnis sempit. Penerapan konkret prinsip ini dalam kebijakan pengelolaan keuangan negara adalah...",
    opsi: [
      "Mengalokasikan dana transfer ke daerah berdasarkan kesamaan latar belakang historis kerajaan masa lalu",
      "Menerapkan sistem perpajakan progresif dan dana alokasi khusus untuk pemerataan pembangunan seluruh wilayah NKRI",
      "Membatasi penerimaan aparatur pengelola anggaran hanya bagi penduduk asli di masing-masing provinsi",
      "Menetapkan tarif pajak lebih rendah bagi pelaku usaha yang menggunakan bahasa daerah dalam transaksi",
      "Memusatkan seluruh belanja infrastruktur pada wilayah dengan kontribusi penerimaan pajak terbesar saja"
    ],
    kunci: 1,
    tips: "Civic nationalism menekankan kesetaraan hak & kewajiban seluruh warga negara serta keadilan distributif lintas wilayah.",
    pembahasan: "Nasionalisme kewarganegaraan menempatkan seluruh warga negara setara di depan hukum dan mengarahkan instrumen fiskal (APBN/transfer ke daerah) untuk keadilan sosial dan pemerataan seluruh Nusantara.",
    sumberReferensi: "Pancasila Sila ke-3 & ke-5; UUD NRI Tahun 1945 Pasal 18A"
  },
  {
    id: "TWK-011", subtes: "TWK", aspek: "Nasionalisme", topik: "Perjuangan Diplomasi Mempertahankan Kemerdekaan", kesulitan: "Sedang",
    soal: "Perundingan internasional yang menghasilkan pengakuan kedaulatan Republik Indonesia Serikat (RIS) oleh Kerajaan Belanda pada akhir Desember 1949 setelah melalui perdebatan panjang mengenai utang Hindia Belanda dan status Irian Barat adalah...",
    opsi: [
      "Perundingan Linggarjati",
      "Perjanjian Renville",
      "Perundingan Roem-Royen",
      "Konferensi Meja Bundar",
      "Konferensi Inter-Indonesia"
    ],
    kunci: 3,
    tips: "KMB berlangsung di Den Haag (23 Agustus–2 November 1949) dan berujung penyerahan kedaulatan 27 Desember 1949.",
    pembahasan: "Konferensi Meja Bundar (KMB) di Den Haag menghasilkan kesepakatan penyerahan kedaulatan dari Belanda kepada RIS pada 27 Desember 1949, dengan penundaan penyelesaian masalah Irian Barat selama satu tahun.",
    sumberReferensi: "Sejarah Diplomasi Kemerdekaan RI (1945–1949)"
  },
  {
    id: "TWK-012", subtes: "TWK", aspek: "Nasionalisme", topik: "Ancaman Chauvinisme terhadap Persatuan", kesulitan: "Mudah",
    soal: "Sikap mengagung-agungkan bangsa sendiri secara berlebihan sambil memandang rendah bangsa lain bertentangan dengan nilai Pancasila sila kedua dan ketiga. Sikap ekstrem tersebut dikenal dengan istilah...",
    opsi: [
      "Patriotisme",
      "Chauvinisme",
      "Egalitarianisme",
      "Pluralisme",
      "Kosmpolitanisme"
    ],
    kunci: 1,
    tips: "Patriotisme = cinta tanah air yang sehat; Chauvinisme = fanatisme kebangsaan sempit yang merendahkan bangsa lain.",
    pembahasan: "Chauvinisme merupakan paham cinta tanah air yang berlebihan hingga merendahkan bangsa lain, sehingga bertentangan dengan prinsip kemanusiaan yang adil dan beradab.",
    sumberReferensi: "Modul Pembinaan Ideologi Pancasila, BPIP"
  },
  {
    id: "TWK-013", subtes: "TWK", aspek: "Nasionalisme", topik: "Gerakan Kebangkitan Nasional 1908", kesulitan: "Sulit",
    soal: "Berdirinya organisasi Boedi Oetomo pada 20 Mei 1908 menandai fase baru pergerakan nasional Indonesia dibandingkan perlawanan sebelum abad ke-20 karena karakteristik utamanya berupa...",
    opsi: [
      "Perjuangan bersenjata serentak yang dipimpin langsung oleh kaum bangsawan keraton",
      "Perjuangan terorganisasi secara modern melalui pendidikan, kesadaran kebangsaan, dan diplomasi",
      "Penolakan total terhadap segala bentuk ilmu pengetahuan dan sistem administrasi Barat",
      "Pembentukan partai politik radikal yang menuntut kemerdekaan penuh pada tahun 1908",
      "Penggalangan dana militer dari negara-negara Asia Timur untuk mengusir kolonialisme"
    ],
    kunci: 1,
    tips: "Pergerakan pasca-1908 beralih dari perjuangan fisik kedaerahan menjadi perjuangan modern berbasis organisasi dan pendidikan.",
    pembahasan: "Boedi Oetomo yang digagas dr. Soetomo dan para pelajar STOVIA mempelopori perjuangan modern berbasis organisasi terstruktur dan kemajuan pendidikan untuk membangkitkan kesadaran nasional.",
    sumberReferensi: "Sejarah Kebangkitan Nasional Indonesia"
  },
  {
    id: "TWK-014", subtes: "TWK", aspek: "Integritas", topik: "Gratifikasi dan Kewajiban Pelaporan ASN", kesulitan: "Sedang",
    soal: "Seorang pemeriksa pajak menerima bingkisan hari raya bernilai tinggi dari wajib pajak yang perusahaannya sedang diperiksa. Sesuai UU Pemberantasan Tindak Pidana Korupsi, agar terbebas dari ancaman pidana gratifikasi, penerima wajib melaporkannya kepada KPK paling lambat...",
    opsi: [
      "7 hari kerja sejak tanggal gratifikasi diterima",
      "14 hari kerja sejak tanggal gratifikasi diterima",
      "30 hari kerja sejak tanggal gratifikasi diterima",
      "60 hari kerja sejak tahun pajak berakhir",
      "90 hari kerja setelah laporan pemeriksaan selesai"
    ],
    kunci: 2,
    tips: "Batas waktu pelaporan gratifikasi ke KPK adalah 30 hari kerja (Pasal 12C ayat 2 UU No. 20 Tahun 2001).",
    pembahasan: "Berdasarkan Pasal 12C ayat (2) UU Nomor 20 Tahun 2001 tentang Perubahan atas UU Nomor 31 Tahun 1999, ketentuan pidana gratifikasi tidak berlaku jika penerima melaporkan gratifikasi yang diterimanya kepada KPK paling lambat 30 hari kerja terhitung sejak tanggal gratifikasi diterima.",
    sumberReferensi: "UU Nomor 20 Tahun 2001 Pasal 12C ayat (2)"
  },
  {
    id: "TWK-015", subtes: "TWK", aspek: "Integritas", topik: "9 Nilai Antikorupsi (Nilai Inti, Sikap, dan Etos Kerja)", kesulitan: "Mudah",
    soal: "Komisi Pemberantasan Korupsi merumuskan sembilan nilai antikorupsi yang dibagi ke dalam tiga kelompok: nilai inti, nilai sikap, dan nilai etos kerja. Tiga nilai yang tergolong sebagai 'Nilai Inti' integritas adalah...",
    opsi: [
      "Jujur, Disiplin, dan Tanggung Jawab",
      "Peduli, Mandiri, dan Kerja Keras",
      "Berani, Adil, dan Sederhana",
      "Jujur, Peduli, dan Sederhana",
      "Disiplin, Kerja Keras, dan Berani"
    ],
    kunci: 0,
    tips: "Ingat singkatan KPK: Inti = JuDiTa (Jujur, Disiplin, Tanggung jawab); Sikap = PeMaBe (Peduli, Mandiri, Berani); Etos = KeSeAd (Kerja keras, Sederhana, Adil).",
    pembahasan: "Dalam kerangka pendidikan antikorupsi KPK, 9 nilai integritas dikelompokkan menjadi Nilai Inti (Jujur, Disiplin, Tanggung Jawab), Nilai Sikap (Adil, Berani, Peduli), dan Nilai Etos Kerja (Kerja Keras, Mandiri, Sederhana).",
    sumberReferensi: "Pusat Edukasi Antikorupsi KPK (ACLC)"
  },
  {
    id: "TWK-016", subtes: "TWK", aspek: "Integritas", topik: "Benturan Kepentingan (Conflict of Interest)", kesulitan: "Sulit",
    soal: "Dalam proses pengadaan barang/jasa pemerintah, seorang pejabat pembuat komitmen mendapati bahwa salah satu perusahaan peserta tender dimiliki oleh saudara kandungnya, meskipun perusahaan tersebut menawarkan harga terendah dan memenuhi syarat administrasi. Tindakan berintegritas yang paling tepat dilakukan pejabat tersebut adalah...",
    opsi: [
      "Tetap meluluskan perusahaan saudaranya secara objektif karena memenuhi seluruh syarat teknis",
      "Menggugurkan perusahaan saudaranya secara sepihak tanpa berita acara agar tidak dicurigai publik",
      "Mendeklarasikan adanya benturan kepentingan secara tertulis dan mengundurkan diri dari proses evaluasi tender tersebut",
      "Meminta saudaranya menaikkan harga penawaran agar kalah secara wajar dari peserta lain",
      "Melanjutkan proses lelang dengan syarat pengawasan ekstra dari rekan satu tim"
    ],
    kunci: 2,
    tips: "Prinsip tata kelola integritas saat menghadapi conflict of interest: deklarasi terbuka + menarik diri (recusal) dari pengambilan keputusan.",
    pembahasan: "Untuk menjaga objektivitas dan mencegah benturan kepentingan (conflict of interest), pejabat wajib mendeklarasikan hubungan afiliasi dan menarik diri dari proses pengambilan keputusan pengadaan tersebut.",
    sumberReferensi: "Peraturan Menteri PANRB tentang Pedoman Penanganan Benturan Kepentingan"
  },
  {
    id: "TWK-017", subtes: "TWK", aspek: "Integritas", topik: "Integritas dalam Pengelolaan Aset Negara", kesulitan: "Mudah",
    soal: "Menggunakan kendaraan dinas operasional kantor pada akhir pekan untuk berlibur bersama keluarga ke luar kota merupakan pelanggaran nilai integritas khususnya pada aspek...",
    opsi: [
      "Tanggung jawab dan kejujuran dalam menjaga amanah barang milik negara",
      "Kemandirian dalam menyelesaikan tugas administratif harian",
      "Keberanian mengambil keputusan strategis di lapangan",
      "Kepedulian sosial terhadap masyarakat sekitar tempat wisata",
      "Kreativitas dalam mengoptimalkan aset yang sedang tidak dipakai"
    ],
    kunci: 0,
    tips: "Barang Milik Negara (BMN) hanya boleh digunakan untuk kepentingan dinas/penyelenggaraan tugas pemerintahan.",
    pembahasan: "Fasilitas dan kendaraan dinas adalah Barang Milik Negara yang dibiayai APBN untuk mendukung tugas kedinasan. Memakainya untuk keperluan pribadi melanggar nilai tanggung jawab dan amanah jabatan.",
    sumberReferensi: "PP Nomor 27 Tahun 2014 jo. PP Nomor 28 Tahun 2020 tentang Pengelolaan BMN/D"
  },
  {
    id: "TWK-018", subtes: "TWK", aspek: "Integritas", topik: "Perbedaan Suap, Pemerasan, dan Gratifikasi", kesulitan: "Sedang",
    soal: "Seorang petugas perizinan secara aktif meminta sejumlah uang pelicin kepada pemohon agar berkas izin usahanya diproses lebih cepat dari jadwal seharusnya. Perbuatan petugas tersebut dalam hukum tindak pidana korupsi diklasifikasikan sebagai...",
    opsi: [
      "Pemerasan dalam jabatan",
      "Gratifikasi yang dianggap suap",
      "Kerugian keuangan negara",
      "Perbuatan curang pemborong",
      "Penggelapan dalam jabatan"
    ],
    kunci: 0,
    tips: "Inisiatif dari pejabat yang memaksa/meminta = Pemerasan; Kesepakatan transaksional dua arah = Suap; Pemberian tanpa kesepakatan transaksional awal = Gratifikasi.",
    pembahasan: "Pasal 12 huruf e UU Tipikor mengatur tentang pegawai negeri atau penyelenggara negara yang dengan maksud menguntungkan diri sendiri atau orang lain secara melawan hukum memaksa seseorang memberikan sesuatu (pemerasan dalam jabatan).",
    sumberReferensi: "UU Nomor 31 Tahun 1999 jo. UU Nomor 20 Tahun 2001 Pasal 12 huruf e"
  },
  {
    id: "TWK-019", subtes: "TWK", aspek: "Integritas", topik: "Sistem Pengendalian Intern & Whistleblowing System", kesulitan: "Sulit",
    soal: "Keberadaan Sistem Pelaporan Pelanggaran (Whistleblowing System) di Kementerian Keuangan bertujuan utama untuk...",
    opsi: [
      "Menggantikan seluruh fungsi audit reguler yang dilaksanakan oleh Badan Pemeriksa Keuangan",
      "Mendorong partisipasi pegawai dan masyarakat melaporkan indikasi pelanggaran secara aman dan rahasia",
      "Memberikan sanksi administratif otomatis kepada terlapor sebelum dilakukan pemeriksaan bukti",
      "Mempublikasikan identitas pelapor secara terbuka sebagai teladan keberanian di lingkungan kerja",
      "Menyelesaikan sengketa kepegawaian melalui musyawarah tertutup tanpa pencatatan resmi"
    ],
    kunci: 1,
    tips: "WBS berfungsi sebagai deteksi dini pelanggaran dengan menjamin kerahasiaan identitas pelapor (whistleblower).",
    pembahasan: "Whistleblowing System menyediakan saluran aman dan rahasia bagi internal maupun eksternal untuk melaporkan dugaan kecurangan/pelanggaran kode etik guna ditindaklanjuti unit kepatuhan internal atau Inspektorat Jenderal.",
    sumberReferensi: "PMK tentang Pengelolaan Sistem Pelaporan Pelanggaran (WISE) Kementerian Keuangan"
  },
  {
    id: "TWK-020", subtes: "TWK", aspek: "Bela Negara", topik: "Landasan Konstitusional Bela Negara", kesulitan: "Mudah",
    soal: "Ketentuan konstitusional yang menegaskan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara tercantum dalam UUD NRI Tahun 1945 pada...",
    opsi: [
      "Pasal 27 ayat (1)",
      "Pasal 27 ayat (3)",
      "Pasal 28A",
      "Pasal 30 ayat (2)",
      "Pasal 31 ayat (1)"
    ],
    kunci: 1,
    tips: "Pasal 27(3) = Hak & wajib pembelaan negara; Pasal 30(1) = Hak & wajib usaha pertahanan dan keamanan negara.",
    pembahasan: "Pasal 27 ayat (3) UUD NRI Tahun 1945 berbunyi: 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.'",
    sumberReferensi: "UUD NRI Tahun 1945 Pasal 27 ayat (3)"
  },
  {
    id: "TWK-021", subtes: "TWK", aspek: "Bela Negara", topik: "Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata)", kesulitan: "Sedang",
    soal: "Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) sebagaimana diatur Pasal 30 ayat (2) UUD NRI Tahun 1945, kedudukan Tentara Nasional Indonesia dan Kepolisian Negara Republik Indonesia adalah sebagai...",
    opsi: [
      "Kekuatan pendukung, sedangkan rakyat sebagai kekuatan utama",
      "Kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung",
      "Komponen cadangan dalam menghadapi ancaman nonmiliter",
      "Pengambil kebijakan politik pertahanan luar negeri",
      "Satu-satunya unsur pelaksana bela negara di seluruh sektor"
    ],
    kunci: 1,
    tips: "Pasal 30 ayat (2): TNI dan Polri = Kekuatan Utama; Rakyat = Kekuatan Pendukung.",
    pembahasan: "Pasal 30 ayat (2) UUD NRI Tahun 1945 menyatakan usaha pertahanan dan keamanan negara dilaksanakan melalui sishankamrata oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.",
    sumberReferensi: "UUD NRI Tahun 1945 Pasal 30 ayat (2)"
  },
  {
    id: "TWK-022", subtes: "TWK", aspek: "Bela Negara", topik: "Pengabdian Sesuai Profesi (UU Pengelolaan Sumber Daya Nasional)", kesulitan: "Sedang",
    soal: "Menurut UU Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, keikutsertaan warga negara dalam upaya Bela Negara dapat diselenggarakan melalui empat jalur, yaitu pendidikan kewarganegaraan, pelatihan dasar kemiliteran secara wajib, pengabdian sebagai prajurit TNI, dan...",
    opsi: [
      "Pengabdian sesuai dengan profesi",
      "Keanggotaan dalam organisasi kemasyarakatan internasional",
      "Penguasaan penuh atas seluruh sumber daya alam strategis",
      "Pelaksanaan wajib militer bagi seluruh aparatur sipil negara",
      "Pembentukan satuan pengamanan swakarsa bersenjata di tiap desa"
    ],
    kunci: 0,
    tips: "4 jalur Bela Negara (Pasal 6 UU No. 23/2019): PKn, Latsarmil wajib, Prajurit TNI, dan Pengabdian sesuai profesi.",
    pembahasan: "Pasal 6 ayat (2) UU Nomor 23 Tahun 2019 menyebutkan bahwa keikutsertaan warga negara dalam usaha Bela Negara diselenggarakan melalui pendidikan kewarganegaraan, pelatihan dasar kemiliteran secara wajib, pengabdian sebagai prajurit TNI secara sukarela atau wajib, dan pengabdian sesuai dengan profesi.",
    sumberReferensi: "UU Nomor 23 Tahun 2019 Pasal 6 ayat (2)"
  },
  {
    id: "TWK-023", subtes: "TWK", aspek: "Bela Negara", topik: "Ancaman Nonmiliter & Ketahanan Fiskal", kesulitan: "Sulit",
    soal: "Penghindaran pajak agresif lintas batas negara (base erosion and profit shifting) serta penyelundupan barang impor ilegal merupakan bentuk ancaman nonmiliter berdimensi ekonomi yang dapat melemahkan kedaulatan negara. Peran strategis mahasiswa dan lulusan PKN STAN dalam kerangka bela negara menghadapi ancaman tersebut adalah...",
    opsi: [
      "Melakukan penindakan bersenjata secara mandiri di wilayah perbatasan laut",
      "Menjaga ketahanan fiskal negara melalui tata kelola penerimaan, kepabeanan, dan perbendaharaan yang akuntabel",
      "Menutup seluruh kerja sama perdagangan internasional guna melindungi industri domestik",
      "Mengalihkan seluruh fungsi pengawasan kepabeanan kepada pihak swasta asing",
      "Menghapuskan seluruh instrumen pajak penghasilan badan demi menarik investasi"
    ],
    kunci: 1,
    tips: "Konteks PKN STAN: bela negara sesuai profesi diwujudkan dengan menjaga kedaulatan keuangan dan ketahanan fiskal negara.",
    pembahasan: "Bela negara sesuai profesi bagi insan keuangan negara diwujudkan dengan mengoptimalkan penerimaan negara, mencegah kebocoran fiskal/penyelundupan, dan mengelola APBN secara akuntabel.",
    sumberReferensi: "UU Nomor 23 Tahun 2019 & Buku Putih Pertahanan Indonesia"
  },
  {
    id: "TWK-024", subtes: "TWK", aspek: "Bela Negara", topik: "Nilai Dasar Bela Negara", kesulitan: "Mudah",
    soal: "Seseorang yang senantiasa menyaring kebenaran informasi sebelum menyebarkannya di media sosial agar tidak memicu perpecahan masyarakat sedang mengamalkan nilai dasar bela negara berupa...",
    opsi: [
      "Kesadaran berbangsa dan bernegara",
      "Kemampuan awal bela negara secara fisik",
      "Rela berkorban jiwa dan raga di medan perang",
      "Penguasaan teknologi persenjataan modern",
      "Kepatuhan mutlak pada kepentingan kelompok"
    ],
    kunci: 0,
    tips: "Mencegah hoaks dan menjaga kerukunan publik mencerminkan kesadaran berbangsa dan bernegara.",
    pembahasan: "Kesadaran berbangsa dan bernegara mencakup sikap menjaga persatuan, menaati hukum, serta mencegah potensi konflik dan disinformasi yang mengancam keutuhan bangsa.",
    sumberReferensi: "Modul Pelatihan Dasar CPNS: Wawasan Kebangsaan dan Nilai Bela Negara, LAN RI"
  },
  {
    id: "TWK-025", subtes: "TWK", aspek: "Bela Negara", topik: "Komponen Cadangan & Komponen Pendukung", kesulitan: "Sulit",
    soal: "Dalam sistem pertahanan negara Indonesia, warga negara yang telah lulus pelatihan dasar kemiliteran dan disiapkan untuk dikerahkan melalui mobilisasi guna memperbesar dan memperkuat kekuatan Komponen Utama (TNI) disebut sebagai...",
    opsi: [
      "Komponen Cadangan",
      "Komponen Pendukung",
      "Pasukan Pengamanan Masyarakat",
      "Garda Terdepan Keamanan Sipil",
      "Korps Pegawai Pertahanan Negara"
    ],
    kunci: 0,
    tips: "TNI = Komponen Utama; Warga negara terlatih yang dimobilisasi memperkuat TNI = Komponen Cadangan; Sumber daya nasional lainnya = Komponen Pendukung.",
    pembahasan: "Berdasarkan UU Nomor 23 Tahun 2019, Komponen Cadangan adalah Sumber Daya Nasional yang telah disiapkan untuk dikerahkan melalui mobilisasi guna memperbesar dan memperkuat kekuatan dan kemampuan Komponen Utama.",
    sumberReferensi: "UU Nomor 23 Tahun 2019 Pasal 1 angka 9"
  },
  {
    id: "TWK-026", subtes: "TWK", aspek: "Bahasa Negara", topik: "Kaidah Penulisan Kata & EYD Edisi V", kesulitan: "Mudah",
    soal: "Manakah kalimat berikut yang seluruh penulisan katanya telah sesuai dengan kaidah Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi V)?",
    opsi: [
      "Para peserta ujian diwajibkan membawa kartu tanda peserta dan alat tulis.",
      "Analisis resiko fiskal dilakukan secara komprehensif oleh tim tehnis kementerian.",
      "Setiap wajib pajak harus bertanggungjawab atas kebenaran surat pemberitahuan tahunan.",
      "Rapat koordinasi antar kementerian tersebut membahas sinkronisasi anggaran daerah.",
      "Pelaksanaan audit internal berjalan lancar tanpa hambatan yang berarti."
    ],
    kunci: 4,
    tips: "Cek kata tidak baku: 'resiko' (baku: risiko), 'tehnis' (baku: teknis), 'bertanggungjawab' (harus dipisah: bertanggung jawab), 'antar kementerian' (bentuk terikat 'antar-' ditulis serangkai: antarkementerian).",
    pembahasan: "Kalimat yang benar merupakan kalimat baku tanpa kata tidak baku ('risiko' bukan 'resiko', 'teknis' bukan 'tehnis', 'bertanggung jawab' dipisah, 'antarkementerian' dirangkai).",
    sumberReferensi: "EYD Edisi V & Kamus Besar Bahasa Indonesia (KBBI VI), Badan Bahasa"
  },
  {
    id: "TWK-027", subtes: "TWK", aspek: "Bahasa Negara", topik: "Kalimat Efektif", kesulitan: "Sedang",
    soal: "Perhatikan kalimat berikut: 'Bagi semua calon mahasiswa yang mana telah dinyatakan lolos seleksi administrasi diharuskan untuk segera mengunggah berkas asli.' Perbaikan yang paling tepat agar kalimat tersebut menjadi efektif adalah...",
    opsi: [
      "Menghilangkan kata 'Bagi', 'yang mana', dan 'untuk'",
      "Mengganti kata 'diharuskan' menjadi 'mewajibkan'",
      "Menambahkan tanda koma setelah kata 'administrasi'",
      "Mengubah kata 'semua' menjadi 'seluruh para'",
      "Menghilangkan kata 'calon' dan 'asli'"
    ],
    kunci: 0,
    tips: "Kalimat efektif tidak boleh diawali preposisi ('Bagi/Untuk') sebelum subjek, tidak memakai konjungsi terjemahan 'yang mana', dan hemat kata.",
    pembahasan: "Kata depan 'Bagi' di awal kalimat menghilangkan kejelasan subjek, 'yang mana' merupakan bentuk tidak baku dari 'yang', dan 'untuk' setelah 'diharuskan' berlebihan.",
    sumberReferensi: "Pedoman Umum Kalimat Efektif, Badan Pengembangan dan Pembinaan Bahasa"
  },
  {
    id: "TWK-028", subtes: "TWK", aspek: "Bahasa Negara", topik: "Penulisan Huruf Kapital & Gelar", kesulitan: "Sedang",
    soal: "Penulisan huruf kapital yang tepat sesuai EYD Edisi V terdapat pada kalimat...",
    opsi: [
      "Menteri Keuangan Republik Indonesia melantik pejabat eselon II di Gedung Dhanapala.",
      "Setiap bulan Agustus, masyarakat memperingati Hari Kemerdekaan bangsa Indonesia.",
      "Rapat tersebut dihadiri oleh Gubernur dan beberapa Bupati dari wilayah pulau Jawa.",
      "Undang-Undang tentang anggaran pendapatan dan belanja negara telah disahkan DPR.",
      "Beliau berasal dari suku Minangkabau dan fasih berbahasa indonesia."
    ],
    kunci: 0,
    tips: "Huruf kapital dipakai untuk jabatan yang diikuti nama instansi/wilayah ('Menteri Keuangan Republik Indonesia') dan nama gedung resmi ('Gedung Dhanapala').",
    pembahasan: "Kalimat yang tepat memenuhi kaidah huruf kapital jabatan diikuti nama instansi serta nama gedung resmi. Pengecoh keliru karena menulis 'pulau Jawa' (seharusnya 'Pulau Jawa'), menulis nama dokumen resmi negara tanpa huruf kapital, atau menulis 'bahasa indonesia' tanpa kapital pada 'Indonesia'.",
    sumberReferensi: "EYD Edisi V — Penggunaan Huruf Kapital"
  },
  {
    id: "TWK-029", subtes: "TWK", aspek: "Bahasa Negara", topik: "Ide Pokok Paragraf", kesulitan: "Sulit",
    soal: "Bacalah paragraf berikut: 'Transformasi digital dalam sistem perpajakan nasional tidak hanya mempercepat proses pelaporan surat pemberitahuan tahunan oleh wajib pajak. Lebih jauh, integrasi data elektronik antarsektor keuangan memungkinkan otoritas fiskal mendeteksi potensi ketidakpatuhan secara lebih akurat. Dengan demikian, modernisasi teknologi informasi menjadi pilar krusial dalam meningkatkan rasio pajak nasional secara berkelanjutan.' Ide pokok paragraf tersebut adalah...",
    opsi: [
      "Percepatan pelaporan surat pemberitahuan tahunan wajib pajak",
      "Integrasi data elektronik antarsektor keuangan di Indonesia",
      "Peran penting modernisasi teknologi informasi dalam meningkatkan rasio pajak nasional",
      "Deteksi ketidakpatuhan wajib pajak melalui pemeriksaan lapangan",
      "Kendala teknis dalam penerapan sistem perpajakan berbasis digital"
    ],
    kunci: 2,
    tips: "Perhatikan konjungsi simpulan 'Dengan demikian' di kalimat terakhir—ini menandakan paragraf induktif dengan gagasan utama di akhir.",
    pembahasan: "Kalimat terakhir diawali penanda simpulan 'Dengan demikian' yang merangkum seluruh uraian sebelumnya, yakni bahwa modernisasi teknologi informasi menjadi pilar krusial peningkatan rasio pajak nasional.",
    sumberReferensi: "Buku Praktis Bahasa Indonesia, Badan Pengembangan dan Pembinaan Bahasa"
  },
  {
    id: "TWK-030", subtes: "TWK", aspek: "Bahasa Negara", topik: "Penggunaan Tanda Baca", kesulitan: "Sulit",
    soal: "Penggunaan tanda baca koma (,) yang tepat sesuai kaidah EYD Edisi V terdapat pada kalimat...",
    opsi: [
      "Meskipun anggaran terbatas, program pelatihan tetap dilaksanakan secara optimal.",
      "Direktur Jenderal Anggaran mengatakan, bahwa realisasi belanja modal meningkat tajam.",
      "Peserta ujian wajib membawa kartu identitas, pensil dan penghapus karet.",
      "Oleh karena itu kita harus menjaga integritas dalam setiap pengambilan keputusan.",
      "Mahasiswa yang lulus dengan predikat cumlaude itu, berasal dari Kabupaten Banyumas."
    ],
    kunci: 0,
    tips: "Anak kalimat yang mendahului induk kalimat ('Meskipun..., ...') wajib dipisah tanda koma. Sebaliknya, sebelum 'bahwa' dan antara subjek-predikat tidak boleh ada koma.",
    pembahasan: "Kalimat kunci benar karena anak kalimat penghubung intrakalimat ('Meskipun anggaran terbatas') mendahului induk kalimat sehingga dipisahkan tanda koma.",
    sumberReferensi: "EYD Edisi V — Penggunaan Tanda Koma"
  },

  // -------------------- TIU (35 SOAL: TIU-001 s.d. TIU-035) --------------------
  {
    id: "TIU-001", subtes: "TIU", aspek: "Kemampuan Verbal - Analogi", topik: "Hubungan Fungsi & Profesi", kesulitan: "Mudah",
    soal: "AUDITOR : LAPORAN KEUANGAN = ... : ...",
    opsi: [
      "Kurator : Pameran Seni",
      "Dokter : Apotek",
      "Hakim : Terdakwa",
      "Arsitek : Batu Bata",
      "Wartawan : Percetakan"
    ],
    kunci: 0,
    tips: "Buat kalimat jembatan: 'Auditor memeriksa/menilai kelayakan Laporan Keuangan', sama seperti 'Kurator memeriksa/menilai kelayakan karya dalam Pameran Seni'.",
    pembahasan: "Hubungan objek yang diperiksa/dikurasi secara profesional: Auditor memeriksa laporan keuangan; Kurator menyeleksi dan menilai karya untuk pameran seni.",
    sumberReferensi: "Kisi-Kisi Resmi TIU Verbal CAT BKN"
  },
  {
    id: "TIU-002", subtes: "TIU", aspek: "Kemampuan Verbal - Analogi", topik: "Hubungan Sebab-Akibat", kesulitan: "Mudah",
    soal: "INFLASI : DAYA BELI = ... : ...",
    opsi: [
      "Erosi : Kesuburan Tanah",
      "Irigasi : Sawah",
      "Imunisasi : Kekebalan",
      "Reboisasi : Hutan",
      "Investasi : Keuntungan"
    ],
    kunci: 0,
    tips: "Jembatan: 'Inflasi yang tinggi menurunkan Daya Beli', sepadan dengan 'Erosi yang tinggi menurunkan Kesuburan Tanah'.",
    pembahasan: "Inflasi mengakibatkan penurunan daya beli masyarakat, sebagaimana erosi mengakibatkan penurunan kesuburan lapisan tanah.",
    sumberReferensi: "Kisi-Kisi Resmi TIU Verbal CAT BKN"
  },
  {
    id: "TIU-003", subtes: "TIU", aspek: "Kemampuan Verbal - Analogi", topik: "Hubungan Instrumen & Satuan", kesulitan: "Sedang",
    soal: "BAROMETER : TEKANAN UDARA = ANEMOMETER : ...",
    opsi: [
      "Kecepatan Angin",
      "Kelembapan Udara",
      "Curah Hujan",
      "Intensitas Cahaya",
      "Suhu Permukaan"
    ],
    kunci: 0,
    tips: "Barometer = alat ukur tekanan udara; Anemometer = alat ukur kecepatan angin (Higrometer = kelembapan).",
    pembahasan: "Barometer adalah instrumen pengukur tekanan udara, sedangkan anemometer adalah instrumen pengukur kecepatan angin.",
    sumberReferensi: "KBBI & Kisi-Kisi TIU Verbal"
  },
  {
    id: "TIU-004", subtes: "TIU", aspek: "Kemampuan Verbal - Analogi", topik: "Hubungan Hierarki Konsep", kesulitan: "Sulit",
    soal: "PAJAK : PENERIMAAN NEGARA = ... : ...",
    opsi: [
      "Hibah : Belanja Modal",
      "Royalti : Hak Kekayaan Intelektual",
      "Saham : Instrumen Pasar Modal",
      "Defisit : Surplus Anggaran",
      "Bea Masuk : Pengeluaran Rutin"
    ],
    kunci: 2,
    tips: "Hubungan anggota terhadap kategori induknya: 'Pajak adalah salah satu komponen utama Penerimaan Negara', sama seperti 'Saham adalah salah satu komponen Instrumen Pasar Modal'.",
    pembahasan: "Pajak merupakan bagian/jenis dari penerimaan negara, sebagaimana saham merupakan bagian/jenis dari instrumen pasar modal.",
    sumberReferensi: "Kisi-Kisi Resmi TIU Verbal CAT BKN"
  },
  {
    id: "TIU-005", subtes: "TIU", aspek: "Kemampuan Verbal - Silogisme", topik: "Modus Tollens", kesulitan: "Mudah",
    soal: "Semua pegawai Direktorat Jenderal Bea dan Cukai yang bertugas di pelabuhan mengenakan seragam dinas. Pada hari ini, Raka tidak mengenakan seragam dinas. Simpulan yang paling tepat adalah...",
    opsi: [
      "Raka bukan pegawai Direktorat Jenderal Bea dan Cukai yang bertugas di pelabuhan hari ini",
      "Raka adalah pegawai Direktorat Jenderal Bea dan Cukai yang sedang cuti",
      "Raka bekerja di kantor pusat Kementerian Keuangan",
      "Sebagian pegawai Bea dan Cukai di pelabuhan tidak mengenakan seragam dinas",
      "Raka lupa membawa seragam dinas ke pelabuhan"
    ],
    kunci: 0,
    tips: "Gunakan Modus Tollens: Jika p maka q; ternyata tidak q; maka pasti tidak p.",
    pembahasan: "Premis 1: Jika pegawai DJBC bertugas di pelabuhan (p), maka mengenakan seragam dinas (q). Premis 2: Raka tidak mengenakan seragam dinas (~q). Kesimpulan sah (Modus Tollens): Raka bukan pegawai DJBC yang bertugas di pelabuhan hari ini (~p).",
    sumberReferensi: "Logika Deduktif & TIU Silogisme BKN"
  },
  {
    id: "TIU-006", subtes: "TIU", aspek: "Kemampuan Verbal - Silogisme", topik: "Silogisme Hipotetis & Kontraposisi", kesulitan: "Sedang",
    soal: "Jika realisasi penerimaan pajak melampaui target, maka defisit APBN dapat ditekan. Jika defisit APBN dapat ditekan, maka penerbitan surat utang baru berkurang. Ternyata penerbitan surat utang baru tidak berkurang. Simpulan yang sah adalah...",
    opsi: [
      "Realisasi penerimaan pajak tidak melampaui target",
      "Defisit APBN mengalami penurunan signifikan",
      "Realisasi penerimaan pajak melampaui target namun belanja membengkak",
      "Pemerintah menaikkan tarif pajak pertambahan nilai",
      "Surat utang baru diterbitkan untuk menutup surplus anggaran"
    ],
    kunci: 0,
    tips: "Gabungkan dulu: p -> q dan q -> r menjadi p -> r. Lalu terapkan Modus Tollens (~r -> ~p).",
    pembahasan: "Dari p -> q dan q -> r diperoleh p -> r (Jika penerimaan pajak melampaui target, maka penerbitan surat utang baru berkurang). Karena ~r terjadi, maka simpulannya adalah ~p (realisasi penerimaan pajak tidak melampaui target).",
    sumberReferensi: "Logika Deduktif & TIU Silogisme BKN"
  },
  {
    id: "TIU-007", subtes: "TIU", aspek: "Kemampuan Verbal - Silogisme", topik: "Kuantor Universal & Partikular", kesulitan: "Sedang",
    soal: "Semua taruna yang lulus tingkat akhir mengikuti wisuda akbar. Sebagian taruna yang mengikuti wisuda akbar memperoleh predikat pujian. Simpulan yang pasti benar adalah...",
    opsi: [
      "Sebagian taruna yang lulus tingkat akhir memperoleh predikat pujian",
      "Semua taruna yang memperoleh predikat pujian adalah lulusan tingkat akhir",
      "Sebagian taruna yang tidak mengikuti wisuda akbar memperoleh predikat pujian",
      "Semua taruna yang lulus tingkat akhir memperoleh predikat pujian",
      "Tidak ada taruna lulusan tingkat akhir yang memperoleh predikat pujian"
    ],
    kunci: 0,
    tips: "Semua A adalah B; Sebagian B adalah C -> Sebagian A adalah C (selama B merupakan himpunan yang sama).",
    pembahasan: "Karena seluruh taruna lulus tingkat akhir masuk dalam kelompok peserta wisuda akbar dan sebagian peserta wisuda akbar meraih predikat pujian, maka sebagian taruna yang lulus tingkat akhir memperoleh predikat pujian.",
    sumberReferensi: "Logika Kategoris & TIU Silogisme BKN"
  },
  {
    id: "TIU-008", subtes: "TIU", aspek: "Kemampuan Verbal - Silogisme", topik: "Disjungsi & Negasi Majemuk", kesulitan: "Sulit",
    soal: "Setiap calon mahasiswa PKN STAN wajib lulus tes kesehatan atau dinyatakan gugur dari seleksi. Andi tidak dinyatakan gugur dari seleksi, tetapi ia tidak mengikuti tes kebugaran karena sakit. Berdasarkan premis pertama, simpulan yang sah mengenai Andi adalah...",
    opsi: [
      "Andi lulus tes kesehatan",
      "Andi gugur pada tahap tes psikologi",
      "Andi tidak lulus tes kesehatan namun tetap diterima",
      "Andi mengulang tes kesehatan pada gelombang berikutnya",
      "Tidak dapat ditarik simpulan mengenai status kesehatan Andi"
    ],
    kunci: 0,
    tips: "Silogisme Disjungtif: (p atau q), ternyata (~q), maka pasti (p).",
    pembahasan: "Premis: Lulus tes kesehatan (p) atau gugur seleksi (q). Diketahui Andi tidak gugur (~q). Sesuai aturan silogisme disjungtif, maka p pasti benar: Andi lulus tes kesehatan.",
    sumberReferensi: "Logika Proposisional & TIU BKN"
  },
  {
    id: "TIU-009", subtes: "TIU", aspek: "Kemampuan Verbal - Analitis", topik: "Urutan Peringkat", kesulitan: "Mudah",
    soal: "Dalam simulasi SKD, skor Dita lebih tinggi daripada skor Eka, tetapi lebih rendah daripada skor Fajar. Skor Gilang lebih tinggi daripada skor Fajar, sedangkan skor Eka lebih tinggi daripada skor Hana. Peserta dengan skor terendah kedua adalah...",
    opsi: [
      "Eka",
      "Hana",
      "Dita",
      "Fajar",
      "Gilang"
    ],
    kunci: 0,
    tips: "Tulis tanda pertidaksamaan berantai dari tinggi ke rendah: G > F > D > E > H.",
    pembahasan: "Urutan dari tertinggi ke terendah: Gilang > Fajar > Dita > Eka > Hana. Terendah pertama adalah Hana, sehingga terendah kedua adalah Eka.",
    sumberReferensi: "Kisi-Kisi TIU Penalaran Analitis BKN"
  },
  {
    id: "TIU-010", subtes: "TIU", aspek: "Kemampuan Verbal - Analitis", topik: "Penjadwalan Audit", kesulitan: "Sedang",
    soal: "Lima instansi (K, L, M, N, O) akan diaudit pada hari Senin hingga Jumat (satu instansi per hari). Instansi M diaudit pada hari Rabu. Instansi K diaudit tepat sehari sebelum L. Instansi N tidak diaudit pada hari Senin. Urutan jadwal audit yang paling mungkin dari Senin hingga Jumat adalah...",
    opsi: [
      "K, L, M, N, O",
      "N, K, M, L, O",
      "O, N, M, K, L",
      "K, L, M, O, N",
      "L, K, M, O, N"
    ],
    kunci: 0,
    tips: "Cek syarat satu per satu pada opsi: Rabu=M (semua opsi benar), K tepat sebelum L (eliminasi B dan E), N bukan Senin (semua aman). K(Senin), L(Selasa), M(Rabu), N(Kamis), O(Jumat) memenuhi seluruh syarat.",
    pembahasan: "Pada urutan K (Senin), L (Selasa), M (Rabu), N (Kamis), O (Jumat): M tepat di hari Rabu, K tepat sehari sebelum L, dan N tidak di hari Senin.",
    sumberReferensi: "Kisi-Kisi TIU Penalaran Analitis BKN"
  },
  {
    id: "TIU-011", subtes: "TIU", aspek: "Kemampuan Verbal - Analitis", topik: "Formasi Tim Lintas Bidang", kesulitan: "Sulit",
    soal: "Sebuah tim pengawas terdiri dari 4 orang yang dipilih dari 3 auditor (A, B, C) dan 3 analis anggaran (P, Q, R). Syarat pembentukan tim: (1) Minimal ada 2 auditor; (2) A dan P tidak boleh berada dalam satu tim; (3) Jika B dipilih, maka Q juga harus dipilih. Jika A dan C masuk ke dalam tim, maka dua anggota lainnya yang pasti terpilih adalah...",
    opsi: [
      "Q dan R",
      "P dan Q",
      "B dan P",
      "B dan Q",
      "P dan R"
    ],
    kunci: 0,
    tips: "A sudah masuk -> P gugur (syarat 2). Dengan A & C sudah memenuhi minimal 2 auditor, dua slot analis tersisa diisi oleh pasangan Q dan R.",
    pembahasan: "Karena A terpilih, P tidak dapat dipilih (syarat 2). Pasangan Q dan R melengkapi komposisi 2 auditor (A, C) dan 2 analis anggaran (Q, R) tanpa melanggar syarat mana pun.",
    sumberReferensi: "Kisi-Kisi TIU Penalaran Analitis BKN"
  },
  {
    id: "TIU-012", subtes: "TIU", aspek: "Kemampuan Verbal - Analitis", topik: "Posisi Duduk Meja Bundar", kesulitan: "Sulit",
    soal: "Enam pimpinan rapat (P, Q, R, S, T, U) duduk mengelilingi meja bundar menghadap ke pusat meja. P duduk berhadapan langsung dengan S. Q duduk tepat di sebelah kanan P. T duduk tepat di sebelah kanan S. Jika R duduk di antara Q dan S, maka posisi yang berada tepat di sebelah kiri P adalah...",
    opsi: [
      "U",
      "T",
      "R",
      "Q",
      "S"
    ],
    kunci: 0,
    tips: "Urutkan melingkar berlawanan arah jarum jam mulai dari P: P -> Q (kanan P) -> R -> S (seberang P) -> T (kanan S) -> U (kiri P).",
    pembahasan: "Urutan melingkar menghadap pusat meja: P, kemudian kanannya Q, lalu R, berhadapan dengan P adalah S, kanannya S adalah T, sehingga tersisa U tepat di sebelah kiri P.",
    sumberReferensi: "Kisi-Kisi TIU Penalaran Analitis BKN"
  },
  {
    id: "TIU-013", subtes: "TIU", aspek: "Kemampuan Numerik - Berhitung", topik: "Operasi Pecahan & Persentase", kesulitan: "Mudah",
    soal: "Hasil dari 37,5% × 64 + (3/5) × 45 - 18 adalah...",
    opsi: [
      "33",
      "27",
      "36",
      "42",
      "24"
    ],
    kunci: 0,
    tips: "Ubah 37,5% menjadi pecahan istimewa 3/8 agar langsung bisa dicoret dengan 64.",
    pembahasan: "37,5% = 3/8. Maka (3/8) × 64 = 24. Selanjutnya (3/5) × 45 = 27. Jadi 24 + 27 - 18 = 33.",
    sumberReferensi: "Kisi-Kisi TIU Numerik BKN"
  },
  {
    id: "TIU-014", subtes: "TIU", aspek: "Kemampuan Numerik - Berhitung", topik: "Sifat Aljabar Selisih Kuadrat", kesulitan: "Sedang",
    soal: "Nilai dari (2026² - 2024²) / (2026 + 2024) adalah...",
    opsi: [
      "2",
      "4",
      "2025",
      "4050",
      "1"
    ],
    kunci: 0,
    tips: "Gunakan identitas aljabar a² - b² = (a - b)(a + b), lalu coret (a + b) dengan penyebut.",
    pembahasan: "(2026 - 2024)(2026 + 2024) / (2026 + 2024) = 2026 - 2024 = 2.",
    sumberReferensi: "Kisi-Kisi TIU Numerik BKN"
  },
  {
    id: "TIU-015", subtes: "TIU", aspek: "Kemampuan Numerik - Berhitung", topik: "Akar & Pangkat", kesulitan: "Sedang",
    soal: "Jika x = √196 + √225 dan y = 2⁵ - 3², maka nilai 2x - y adalah...",
    opsi: [
      "35",
      "29",
      "41",
      "23",
      "31"
    ],
    kunci: 0,
    tips: "Hafalkan kuadrat 1–25: √196 = 14, √225 = 15.",
    pembahasan: "x = 14 + 15 = 29. y = 32 - 9 = 23. Maka 2x - y = 2(29) - 23 = 58 - 23 = 35.",
    sumberReferensi: "Kisi-Kisi TIU Numerik BKN"
  },
  {
    id: "TIU-016", subtes: "TIU", aspek: "Kemampuan Numerik - Berhitung", topik: "Sistem Persamaan Linear", kesulitan: "Sulit",
    soal: "Jika 3a + 2b = 29 dan 2a + 3b = 26, maka nilai dari a² - b² adalah...",
    opsi: [
      "33",
      "25",
      "40",
      "15",
      "49"
    ],
    kunci: 0,
    tips: "Jumlahkan kedua persamaan untuk dapat (a+b), dan kurangkan kedua persamaan untuk dapat (a-b), lalu kalikan!",
    pembahasan: "Jumlahkan: 5a + 5b = 55 => a + b = 11. Kurangkan: a - b = 3. Maka a² - b² = (a + b)(a - b) = 11 × 3 = 33.",
    sumberReferensi: "Kisi-Kisi TIU Numerik BKN"
  },
  {
    id: "TIU-017", subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Aritmatika Bertingkat", kesulitan: "Mudah",
    soal: "3, 7, 13, 21, 31, ...",
    opsi: [
      "43",
      "41",
      "45",
      "39",
      "47"
    ],
    kunci: 0,
    tips: "Hitung selisih antar suku berdekatan: +4, +6, +8, +10, maka berikutnya pasti +12.",
    pembahasan: "Pola selisih bertambah 2 secara teratur: 3(+4)=7, 7(+6)=13, 13(+8)=21, 21(+10)=31, 31(+12)=43.",
    sumberReferensi: "Kisi-Kisi TIU Deret Angka BKN"
  },
  {
    id: "TIU-018", subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Larik Ganda", kesulitan: "Sedang",
    soal: "4, 80, 9, 72, 16, 64, 25, ...",
    opsi: [
      "56",
      "36",
      "58",
      "48",
      "60"
    ],
    kunci: 0,
    tips: "Pisahkan suku ganjil (4, 9, 16, 25 = kuadrat) dan suku genap (80, 72, 64 = dikurangi 8).",
    pembahasan: "Larik ganjil: 2², 3², 4², 5². Larik genap: 80, 72, 64, ... (selalu berkurang 8). Maka suku ke-8 adalah 64 - 8 = 56.",
    sumberReferensi: "Kisi-Kisi TIU Deret Angka BKN"
  },
  {
    id: "TIU-019", subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Kombinasi Perkalian & Penjumlahan", kesulitan: "Sulit",
    soal: "2, 5, 11, 23, 47, ...",
    opsi: [
      "95",
      "94",
      "93",
      "96",
      "89"
    ],
    kunci: 0,
    tips: "Setiap suku mendekati dua kali suku sebelumnya: × 2 + 1.",
    pembahasan: "Pola setiap suku adalah 2Uₙ + 1: 2(2)+1=5, 2(5)+1=11, 2(11)+1=23, 2(23)+1=47, 2(47)+1=95.",
    sumberReferensi: "Kisi-Kisi TIU Deret Angka BKN"
  },
  {
    id: "TIU-020", subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Fibonacci Modifikasi", kesulitan: "Sulit",
    soal: "1, 3, 4, 7, 11, 18, 29, ...",
    opsi: [
      "47",
      "45",
      "49",
      "43",
      "51"
    ],
    kunci: 0,
    tips: "Jumlahkan dua suku sebelumnya untuk memperoleh suku berikutnya (pola Lucas/Fibonacci).",
    pembahasan: "1+3=4, 3+4=7, 4+7=11, 7+11=18, 11+18=29, sehingga berikutnya 18+29=47.",
    sumberReferensi: "Kisi-Kisi TIU Deret Angka BKN"
  },
  {
    id: "TIU-021", subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif", topik: "Perbandingan Persentase & Pecahan", kesulitan: "Mudah",
    soal: "Diketahui X = 16 2/3% dari 180 dan Y = 2/7 dari 112. Hubungan yang tepat antara X dan Y adalah...",
    opsi: [
      "X < Y",
      "X > Y",
      "X = Y",
      "X = 2Y",
      "Hubungan X dan Y tidak dapat ditentukan"
    ],
    kunci: 0,
    tips: "Ingat 16 2/3% = 1/6, sehingga X = 180 / 6 = 30.",
    pembahasan: "X = (1/6) × 180 = 30. Sedangkan Y = (2/7) × 112 = 2 × 16 = 32. Karena 30 < 32, maka X < Y.",
    sumberReferensi: "Kisi-Kisi TIU Perbandingan Kuantitatif BKN"
  },
  {
    id: "TIU-022", subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif", topik: "Pertidaksamaan Variabel", kesulitan: "Sedang",
    soal: "Diketahui p > 3 dan q < -2. Jika X = p - q dan Y = 5, maka hubungan yang tepat antara X dan Y adalah...",
    opsi: [
      "X > Y",
      "X < Y",
      "X = Y",
      "X + Y = 0",
      "Hubungan X dan Y tidak dapat ditentukan"
    ],
    kunci: 0,
    tips: "Karena q < -2, maka -q > 2. Jumlahkan p > 3 dan -q > 2 untuk mendapat batas bawah p - q.",
    pembahasan: "Dari p > 3 dan q < -2 <=> -q > 2, diperoleh p - q > 3 + 2 => X > 5. Karena Y = 5, maka pasti X > Y.",
    sumberReferensi: "Kisi-Kisi TIU Perbandingan Kuantitatif BKN"
  },
  {
    id: "TIU-023", subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif", topik: "Kasus Tak Dapat Ditentukan", kesulitan: "Sulit",
    soal: "Diketahui a² = 36 dan b² = 25. Jika X = a + b dan Y = 1, maka hubungan yang tepat antara X dan Y adalah...",
    opsi: [
      "Hubungan X dan Y tidak dapat ditentukan",
      "X > Y",
      "X < Y",
      "X = Y",
      "X = 11Y"
    ],
    kunci: 0,
    tips: "Hati-hati! Akar kuadrat persamaan menghasilkan dua nilai (±), sehingga a ∈ {6, -6} dan b ∈ {5, -5}.",
    pembahasan: "Jika a = 6, b = 5, maka X = 11 > Y. Namun jika a = -6, b = -5, maka X = -11 < Y. Karena ada lebih dari satu kemungkinan hubungan, hubungan X dan Y tidak dapat ditentukan.",
    sumberReferensi: "Kisi-Kisi TIU Perbandingan Kuantitatif BKN"
  },
  {
    id: "TIU-024", subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif", topik: "Geometri Luas & Keliling", kesulitan: "Sedang",
    soal: "Sebuah persegi memiliki keliling 48 cm. Sebuah persegi panjang memiliki panjang 16 cm dan lebar 9 cm. Jika X adalah luas persegi dan Y adalah luas persegi panjang tersebut, maka...",
    opsi: [
      "X = Y",
      "X > Y",
      "X < Y",
      "X = Y + 12",
      "Hubungan X dan Y tidak dapat ditentukan"
    ],
    kunci: 0,
    tips: "Sisi persegi = 48 / 4 = 12 cm, maka X = 12² = 144.",
    pembahasan: "Sisi persegi s = 48 / 4 = 12 cm, sehingga X = 12 × 12 = 144 cm². Luas persegi panjang Y = 16 × 9 = 144 cm². Jadi X = Y.",
    sumberReferensi: "Kisi-Kisi TIU Perbandingan Kuantitatif BKN"
  },
  {
    id: "TIU-025", subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Perbandingan Berbalik Nilai (Pekerjaan)", kesulitan: "Mudah",
    soal: "Sebuah proyek renovasi gedung arsip dapat diselesaikan oleh 12 pekerja dalam waktu 20 hari. Jika kepala proyek ingin menyelesaikan pekerjaan tersebut dalam waktu 15 hari, banyak tambahan pekerja yang diperlukan adalah...",
    opsi: [
      "4 pekerja",
      "16 pekerja",
      "3 pekerja",
      "5 pekerja",
      "6 pekerja"
    ],
    kunci: 0,
    tips: "Perbandingan berbalik nilai: P1 × W1 = P2 × W2. Jangan lupa soal menanyakan 'tambahan pekerja', bukan total pekerja!",
    pembahasan: "Total pekerja dibutuhkan = (12 × 20) / 15 = 240 / 15 = 16 pekerja. Tambahan pekerja = 16 - 12 = 4 pekerja.",
    sumberReferensi: "Kisi-Kisi TIU Soal Cerita BKN"
  },
  {
    id: "TIU-026", subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Kecepatan, Jarak, dan Waktu Berpapasan", kesulitan: "Sedang",
    soal: "Jarak Kota A dan Kota B adalah 275 km. Rendi berangkat dari Kota A pukul 07.00 dengan kecepatan rata-rata 60 km/jam menuju Kota B. Pada saat yang sama, Sinta berangkat dari Kota B menuju Kota A dengan kecepatan rata-rata 50 km/jam melalui jalur yang sama. Mereka akan berpapasan pada pukul...",
    opsi: [
      "09.30",
      "09.00",
      "10.00",
      "09.15",
      "08.45"
    ],
    kunci: 0,
    tips: "Waktu berpapasan (berangkat bersamaan) = Jarak Total / (v1 + v2).",
    pembahasan: "t = 275 / (60 + 50) = 275 / 110 = 2,5 jam = 2 jam 30 menit. Pukul 07.00 + 2 jam 30 menit = pukul 09.30.",
    sumberReferensi: "Kisi-Kisi TIU Soal Cerita BKN"
  },
  {
    id: "TIU-027", subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Aritmatika Sosial & Diskon Bertingkat", kesulitan: "Sedang",
    soal: "Sebuah toko buku memberikan diskon 20% untuk pembelian buku persiapan ujian, kemudian memberikan diskon tambahan 10% dari harga setelah diskon pertama bagi pelajar yang menunjukkan kartu pelajar. Jika harga awal paket buku adalah Rp250.000,00, harga akhir yang harus dibayar pelajar adalah...",
    opsi: [
      "Rp180.000,00",
      "Rp175.000,00",
      "Rp185.000,00",
      "Rp190.000,00",
      "Rp200.000,00"
    ],
    kunci: 0,
    tips: "Diskon bertingkat 20% + 10% BUKAN 30%, melainkan 0,8 × 0,9 = 0,72 (72% dari harga awal).",
    pembahasan: "Harga setelah diskon 20% = 80% × Rp250.000 = Rp200.000. Harga setelah diskon tambahan 10% = 90% × Rp200.000 = Rp180.000.",
    sumberReferensi: "Kisi-Kisi TIU Soal Cerita BKN"
  },
  {
    id: "TIU-028", subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Rasio Umur & Sistem Persamaan", kesulitan: "Sulit",
    soal: "Empat tahun yang lalu, perbandingan umur Ayah dan umur Bima adalah 7 : 2. Empat tahun yang akan datang, perbandingan umur mereka menjadi 9 : 4. Selisih umur Ayah dan Bima saat ini adalah...",
    opsi: [
      "20 tahun",
      "18 tahun",
      "24 tahun",
      "25 tahun",
      "16 tahun"
    ],
    kunci: 0,
    tips: "Selisih rasio tetap sama (7-2 = 5 dan 9-4 = 5)! Lonjakan dari 4 tahun lalu ke 4 tahun depan adalah 8 tahun, setara kenaikan 2 satuan rasio (7 ke 9), jadi 1 satuan rasio = 4 tahun.",
    pembahasan: "Rentang waktu = 4 + 4 = 8 tahun. Kenaikan rasio = 9 - 7 = 2 bagian, sehingga 1 bagian = 4 tahun. Selisih umur selalu tetap = (7 - 2) × 4 = 5 × 4 = 20 tahun.",
    sumberReferensi: "Kisi-Kisi TIU Soal Cerita BKN"
  },
  {
    id: "TIU-029", subtes: "TIU", aspek: "Kemampuan Figural - Serial", topik: "Penambahan Sisi Poligon", kesulitan: "Mudah",
    soal: "Perhatikan urutan perubahan bangun geometri pada gambar berikut. Bangun yang tepat untuk mengisi kotak bertanda tanya (?) adalah...",
    svg: `<svg width="460" height="100" viewBox="0 0 460 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="10" width="80" height="80" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <polygon points="45,25 22,70 68,70" fill="#3b82f6"/>
      <rect x="105" y="10" width="80" height="80" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <rect x="123" y="28" width="44" height="44" fill="#3b82f6"/>
      <rect x="205" y="10" width="80" height="80" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <polygon points="245,22 269,40 260,70 230,70 221,40" fill="#3b82f6"/>
      <rect x="305" y="10" width="80" height="80" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="345" y="58" font-size="28" font-weight="bold" text-anchor="middle" fill="#b45309">?</text>
    </svg>`,
    opsi: [
      "Segi enam beraturan (heksagon) berwarna biru penuh",
      "Segitiga sama sisi berwarna biru penuh",
      "Lingkaran berwarna biru penuh",
      "Segi lima beraturan berlubang di tengah",
      "Belah ketupat dengan garis diagonal"
    ],
    kunci: 0,
    tips: "Hitung jumlah sisi bangun secara berurutan: 3 sisi -> 4 sisi -> 5 sisi -> maka berikutnya 6 sisi.",
    pembahasan: "Pola seri menunjukkan penambahan 1 sisi pada poligon beraturan: segitiga (3 sisi), persegi (4 sisi), segilima (5 sisi), sehingga gambar ke-4 adalah segi enam beraturan (6 sisi).",
    sumberReferensi: "Kisi-Kisi TIU Figural Serial BKN"
  },
  {
    id: "TIU-030", subtes: "TIU", aspek: "Kemampuan Figural - Serial", topik: "Rotasi Jarum Arah 90 Derajat", kesulitan: "Mudah",
    soal: "Amati perputaran garis penunjuk pada keempat kotak berikut. Posisi garis penunjuk pada kotak keempat (?) adalah...",
    svg: `<svg width="460" height="100" viewBox="0 0 460 100" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#0f172a" stroke-width="2" fill="none">
        <rect x="5" y="10" width="80" height="80" rx="6" fill="#fff"/>
        <circle cx="45" cy="50" r="26"/>
        <line x1="45" y1="50" x2="45" y2="24" stroke="#dc2626" stroke-width="4"/>
        <rect x="105" y="10" width="80" height="80" rx="6" fill="#fff"/>
        <circle cx="145" cy="50" r="26"/>
        <line x1="145" y1="50" x2="171" y2="50" stroke="#dc2626" stroke-width="4"/>
        <rect x="205" y="10" width="80" height="80" rx="6" fill="#fff"/>
        <circle cx="245" cy="50" r="26"/>
        <line x1="245" y1="50" x2="245" y2="76" stroke="#dc2626" stroke-width="4"/>
        <rect x="305" y="10" width="80" height="80" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-dasharray="5,4"/>
      </g>
      <text x="345" y="58" font-size="28" font-weight="bold" text-anchor="middle" fill="#1d4ed8">?</text>
    </svg>`,
    opsi: [
      "Lingkaran dengan garis merah mengarah lurus ke kiri (pukul 9)",
      "Lingkaran dengan garis merah mengarah lurus ke atas (pukul 12)",
      "Lingkaran dengan garis merah mengarah diagonal kanan atas",
      "Lingkaran dengan garis merah mengarah lurus ke bawah (pukul 6)",
      "Lingkaran dengan garis merah mengarah diagonal kiri bawah"
    ],
    kunci: 0,
    tips: "Ikuti arah jarum jam setiap langkah: Atas (12) -> Kanan (3) -> Bawah (6) -> Kiri (9).",
    pembahasan: "Garis merah berputar searah jarum jam sebesar 90° di setiap langkah: pukul 12 -> pukul 3 -> pukul 6 -> pukul 9 (arah kiri).",
    sumberReferensi: "Kisi-Kisi TIU Figural Serial BKN"
  },
  {
    id: "TIU-031", subtes: "TIU", aspek: "Kemampuan Figural - Analogi", topik: "Inversi Warna & Skala", kesulitan: "Sedang",
    soal: "Perhatikan pasangan gambar pertama (kiri) untuk menemukan hubungan transformasinya, lalu terapkan pada pasangan kedua (kanan):",
    svg: `<svg width="460" height="105" viewBox="0 0 460 105" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="12" width="80" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="2"/>
      <circle cx="45" cy="52" r="24" fill="#0f172a"/>
      <text x="95" y="58" font-size="22" font-weight="bold" fill="#334155">→</text>
      <rect x="120" y="12" width="80" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="2"/>
      <circle cx="160" cy="52" r="14" fill="none" stroke="#0f172a" stroke-width="3"/>
      <text x="220" y="58" font-size="24" font-weight="bold" fill="#1d4ed8">::</text>
      <rect x="250" y="12" width="80" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="2"/>
      <rect x="266" y="28" width="48" height="48" fill="#0f172a"/>
      <text x="340" y="58" font-size="22" font-weight="bold" fill="#334155">→</text>
      <rect x="365" y="12" width="80" height="80" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="405" y="60" font-size="28" font-weight="bold" text-anchor="middle" fill="#b45309">?</text>
    </svg>`,
    opsi: [
      "Persegi berukuran lebih kecil dengan garis tepi hitam dan bagian dalam putih",
      "Persegi berukuran lebih besar berwarna hitam pekat",
      "Lingkaran kecil dengan garis tepi hitam dan isi putih",
      "Segitiga kecil berwarna hitam pekat di sudut kanan atas",
      "Persegi kecil berwarna abu-abu dengan garis putus-putus"
    ],
    kunci: 0,
    tips: "Identifikasi 3 hal: Bentuk tetap (lingkaran -> lingkaran), Ukuran mengecil, Warna berubah dari hitam penuh menjadi garis tepi kosong.",
    pembahasan: "Transformasi dari gambar 1 ke gambar 2 adalah: bentuk tetap sama, ukuran mengecil, dan isi berubah dari hitam solid menjadi outline putih. Diterapkan pada persegi hitam besar menghasilkan persegi putih kecil bergaris tepi hitam.",
    sumberReferensi: "Kisi-Kisi TIU Figural Analogi BKN"
  },
  {
    id: "TIU-032", subtes: "TIU", aspek: "Kemampuan Figural - Ketidaksamaan", topik: "Identifikasi Pola Berbeda", kesulitan: "Sedang",
    soal: "Perhatikan kelima gambar berlabel (1) hingga (5) berikut. Satu gambar memiliki sifat geometris yang berbeda dibandingkan empat gambar lainnya, yaitu gambar nomor...",
    svg: `<svg width="470" height="100" viewBox="0 0 470 100" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#0f172a" stroke-width="2" fill="none" font-size="12" font-weight="bold">
        <rect x="5" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <circle cx="46" cy="46" r="22"/><circle cx="46" cy="46" r="4" fill="#0f172a"/>
        <text x="12" y="22" stroke="none" fill="#1d4ed8">(1)</text>
        <rect x="98" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <rect x="119" y="26" width="40" height="40"/><circle cx="139" cy="46" r="4" fill="#0f172a"/>
        <text x="105" y="22" stroke="none" fill="#1d4ed8">(2)</text>
        <rect x="191" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <polygon points="232,22 210,66 254,66"/><circle cx="215" cy="30" r="4" fill="#dc2626"/>
        <text x="198" y="22" stroke="none" fill="#1d4ed8">(3)</text>
        <rect x="284" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <polygon points="325,20 347,46 325,72 303,46"/><circle cx="325" cy="46" r="4" fill="#0f172a"/>
        <text x="291" y="22" stroke="none" fill="#1d4ed8">(4)</text>
        <rect x="377" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <polygon points="418,22 440,36 432,66 404,66 396,36"/><circle cx="418" cy="46" r="4" fill="#0f172a"/>
        <text x="384" y="22" stroke="none" fill="#1d4ed8">(5)</text>
      </g>
    </svg>`,
    opsi: [
      "Gambar (3), karena titik berada di luar bangun sedangkan empat lainnya berada tepat di pusat bangun",
      "Gambar (1), karena merupakan satu-satunya bangun tanpa sudut",
      "Gambar (2), karena memiliki empat sisi sama panjang",
      "Gambar (4), karena berbentuk belah ketupat",
      "Gambar (5), karena memiliki lima titik sudut"
    ],
    kunci: 0,
    tips: "Perhatikan hubungan posisi antara titik kecil dan bangun utama pada kelima kotak.",
    pembahasan: "Pada gambar (1), (2), (4), dan (5), titik berada tepat di pusat interior bangun geometri. Hanya pada gambar (3) titik berada di luar segitiga.",
    sumberReferensi: "Kisi-Kisi TIU Figural Ketidaksamaan BKN"
  },
  {
    id: "TIU-033", subtes: "TIU", aspek: "Kemampuan Figural - Serial", topik: "Penambahan Elemen & Rotasi Bergantian", kesulitan: "Sulit",
    soal: "Perhatikan perubahan jumlah titik hitam di dalam kotak dan posisi garis diagonal pada urutan berikut. Kotak ke-4 (?) seharusnya berisi...",
    svg: `<svg width="460" height="100" viewBox="0 0 460 100" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#0f172a" stroke-width="2">
        <rect x="5" y="10" width="80" height="80" rx="6" fill="#fff"/>
        <line x1="15" y1="80" x2="75" y2="20" stroke="#2563eb" stroke-width="3"/>
        <circle cx="25" cy="30" r="4" fill="#0f172a"/>
        <rect x="105" y="10" width="80" height="80" rx="6" fill="#fff"/>
        <line x1="115" y1="20" x2="175" y2="80" stroke="#2563eb" stroke-width="3"/>
        <circle cx="165" cy="30" r="4" fill="#0f172a"/><circle cx="125" cy="70" r="4" fill="#0f172a"/>
        <rect x="205" y="10" width="80" height="80" rx="6" fill="#fff"/>
        <line x1="215" y1="80" x2="275" y2="20" stroke="#2563eb" stroke-width="3"/>
        <circle cx="225" cy="30" r="4" fill="#0f172a"/><circle cx="245" cy="50" r="4" fill="#0f172a"/><circle cx="265" cy="70" r="4" fill="#0f172a"/>
        <rect x="305" y="10" width="80" height="80" rx="6" fill="#fef3c7" stroke="#d97706" stroke-dasharray="5,4"/>
      </g>
      <text x="345" y="58" font-size="28" font-weight="bold" text-anchor="middle" fill="#b45309">?</text>
    </svg>`,
    opsi: [
      "Garis diagonal miring dari kiri atas ke kanan bawah (\) dengan 4 titik hitam",
      "Garis diagonal miring dari kiri bawah ke kanan atas (/) dengan 4 titik hitam",
      "Garis diagonal miring dari kiri atas ke kanan bawah (\) dengan 2 titik hitam",
      "Garis vertikal di tengah dengan 4 titik hitam",
      "Garis horizontal di tengah dengan 3 titik hitam"
    ],
    kunci: 0,
    tips: "Pisahkan dua aturan: (1) Arah diagonal bergantian / , \ , / , maka ke-4 pasti \ ; (2) Jumlah titik bertambah 1, 2, 3, maka ke-4 pasti 4 titik.",
    pembahasan: "Terdapat dua transformasi bersamaan: garis diagonal berselang-seling antara miring kanan (/) dan miring kiri (\), sedangkan jumlah titik hitam bertambah satu per langkah (1, 2, 3, 4).",
    sumberReferensi: "Kisi-Kisi TIU Figural Serial BKN"
  },
  {
    id: "TIU-034", subtes: "TIU", aspek: "Kemampuan Figural - Analogi", topik: "Pencerminan Horizontal & Pertukaran Isi", kesulitan: "Sulit",
    soal: "Berdasarkan pola perubahan dari kotak kiri ke kotak kanan pada pasangan atas, hasil transformasi yang tepat untuk bangun segitiga pada kotak kiri bawah adalah...",
    svg: `<svg width="460" height="105" viewBox="0 0 460 105" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="12" width="80" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="2"/>
      <polygon points="22,25 22,78 68,78" fill="#1d4ed8"/>
      <text x="95" y="58" font-size="22" font-weight="bold" fill="#334155">→</text>
      <rect x="120" y="12" width="80" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="2"/>
      <polygon points="183,25 183,78 137,78" fill="#1d4ed8"/>
      <text x="220" y="58" font-size="24" font-weight="bold" fill="#1d4ed8">::</text>
      <rect x="250" y="12" width="80" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="2"/>
      <polygon points="268,26 312,26 268,76" fill="#16a34a"/>
      <text x="340" y="58" font-size="22" font-weight="bold" fill="#334155">→</text>
      <rect x="365" y="12" width="80" height="80" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="405" y="60" font-size="28" font-weight="bold" text-anchor="middle" fill="#b45309">?</text>
    </svg>`,
    opsi: [
      "Segitiga siku-siku hijau dengan sudut siku-siku berada di sudut kanan atas",
      "Segitiga siku-siku hijau dengan sudut siku-siku berada di sudut kiri bawah",
      "Segitiga siku-siku hijau dengan sudut siku-siku berada di sudut kanan bawah",
      "Segitiga sama kaki hijau menghadap ke atas di tengah kotak",
      "Segitiga siku-siku biru dengan sudut siku-siku di kanan atas"
    ],
    kunci: 0,
    tips: "Ini adalah pencerminan vertikal (kiri menjadi kanan, atas tetap di atas): sudut siku-siku kiri atas berpindah ke kanan atas.",
    pembahasan: "Pasangan pertama menunjukkan refleksi horizontal (kiri-kanan): sudut siku-siku di kiri bawah berpindah ke kanan bawah. Diterapkan pada segitiga hijau dengan siku-siku di kiri atas menghasilkan refleksi dengan siku-siku di kanan atas.",
    sumberReferensi: "Kisi-Kisi TIU Figural Analogi BKN"
  },
  {
    id: "TIU-035", subtes: "TIU", aspek: "Kemampuan Figural - Ketidaksamaan", topik: "Rotasi Identik vs Pencerminan", kesulitan: "Sulit",
    soal: "Empat dari lima gambar berikut merupakan hasil rotasi dari bangun huruf 'L' yang sama, sedangkan satu gambar merupakan hasil pencerminan (tidak dapat diperoleh hanya dengan memutar di bidang datar). Gambar yang berbeda tersebut adalah...",
    svg: `<svg width="470" height="100" viewBox="0 0 470 100" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#0f172a" stroke-width="2" fill="none" font-size="12" font-weight="bold">
        <rect x="5" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <path d="M 32 25 L 32 70 L 62 70" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round"/>
        <text x="12" y="22" stroke="none" fill="#1d4ed8">(1)</text>
        <rect x="98" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <path d="M 162 35 L 117 35 L 117 65" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round"/>
        <text x="105" y="22" stroke="none" fill="#1d4ed8">(2)</text>
        <rect x="191" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <path d="M 248 70 L 248 25 L 218 25" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round"/>
        <text x="198" y="22" stroke="none" fill="#1d4ed8">(3)</text>
        <rect x="284" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <path d="M 302 62 L 347 62 L 347 32" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round"/>
        <text x="291" y="22" stroke="none" fill="#1d4ed8">(4)</text>
        <rect x="377" y="8" width="82" height="82" rx="6" fill="#fff"/>
        <path d="M 434 25 L 434 70 L 404 70" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
        <text x="384" y="22" stroke="none" fill="#1d4ed8">(5)</text>
      </g>
    </svg>`,
    opsi: [
      "Gambar (5), karena kaki pendeknya mengarah ke kiri saat kaki panjang vertikal di kanan (pencerminan)",
      "Gambar (2), karena diputar 90 derajat searah jarum jam",
      "Gambar (3), karena diputar 180 derajat",
      "Gambar (4), karena diputar 270 derajat searah jarum jam",
      "Gambar (1), karena berada pada posisi tegak awal"
    ],
    kunci: 0,
    tips: "Bayangkan Anda berjalan dari ujung kaki panjang ke sudut siku-siku pada (1): kaki pendek belok ke KIRI Anda. Pada (2), (3), (4) juga belok ke kiri; hanya pada (5) belok ke kanan!",
    pembahasan: "Gambar (1) adalah posisi awal; (2) rotasi 90° searah jarum jam; (3) rotasi 180°; (4) rotasi 270° searah jarum jam. Gambar (5) adalah pencerminan horizontal dari (1).",
    sumberReferensi: "Kisi-Kisi TIU Figural Ketidaksamaan BKN"
  },

  // -------------------- TKP (45 SOAL: TKP-001 s.d. TKP-045) --------------------
  {
    id: "TKP-001", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Pelayanan Kelompok Rentan di Loket Pajak", kesulitan: "Mudah",
    soal: "Anda bertugas di loket pelayanan terpadu kantor pajak. Seorang lansia datang tanpa membawa nomor antrean daring dan tampak kebingungan mengisi formulir pelaporan pajak tahunan, sementara antrean loket sedang cukup padat. Sikap yang paling tepat Anda lakukan adalah...",
    opsi: [
      "Membantu mengarahkan lansia tersebut ke jalur layanan prioritas dan mendampinginya mengisi formulir dengan ramah tanpa mengganggu kelancaran antrean umum",
      "Meminta lansia tersebut pulang terlebih dahulu untuk mendaftar antrean daring dibantu anggota keluarganya",
      "Mempersilakan lansia tersebut menunggu di kursi hingga seluruh antrean reguler selesai dilayani pada sore hari",
      "Memberikan formulir kosong dan memintanya membaca petunjuk pengisian yang tertempel di dinding ruang tunggu",
      "Mendahulukan lansia tersebut di loket reguler Anda tanpa menjelaskan kepada pemohon lain yang sudah mengantre lama"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 1, 4],
    tips: "Pelayanan publik bernilai 5 memadukan empati pada kelompok rentan (lansia/disabilitas) dengan kepatuhan SOP antrean.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memberikan solusi cepat, ramah, dan sesuai standar layanan prioritas bagi kelompok rentan tanpa menimbulkan kericuhan antrean reguler.",
    sumberReferensi: "UU Nomor 25 Tahun 2009 tentang Pelayanan Publik"
  },
  {
    id: "TKP-002", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Penanganan Keluhan Pemohon yang Emosional", kesulitan: "Sedang",
    soal: "Seorang wajib pajak mengajukan komplain dengan nada tinggi di depan loket karena berkas permohonannya ditolak akibat dokumen pendukung yang belum lengkap. Ia merasa sudah datang jauh-jauh dan menuduh petugas mempersulit urusannya. Tindakan Anda adalah...",
    opsi: [
      "Mendengarkan keluhannya dengan tenang tanpa memotong pembicaraan, meminta maaf atas ketidaknyamanannya, lalu menjelaskan rincian syarat yang kurang beserta solusi pelengkapannya",
      "Membalas penjelasannya dengan nada tegas agar ia menyadari bahwa kesalahan kelengkapan berkas sepenuhnya berada di pihaknya",
      "Memanggil petugas keamanan untuk segera mengeluarkan pemohon tersebut dari ruang pelayanan karena mengganggu ketertiban",
      "Menerima saja berkas yang belum lengkap tersebut agar keributan cepat selesai dan pemohon segera meninggalkan loket",
      "Diam saja menunggu hingga ia selesai marah lalu menyerahkan brosur persyaratan tanpa memberikan penjelasan lisan"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 1, 4],
    tips: "Saat menghadapi komplain emosional: tenangkan emosi (empati) -> jelaskan aturan secara objektif -> tawarkan solusi konkret, jangan melanggar SOP.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan pengendalian diri, empati komunikasi publik, kepatuhan prosedur, serta orientasi solusi.",
    sumberReferensi: "Kisi-Kisi TKP Pelayanan Publik BKN"
  },
  {
    id: "TKP-003", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Gangguan Sistem Aplikasi Layanan", kesulitan: "Sedang",
    soal: "Saat jam puncak pelayanan publik, sistem aplikasi pusat mengalami gangguan teknis sehingga proses verifikasi elektronik terhenti selama kurang lebih satu jam. Para pemohon mulai gelisah dan menanyakan kepastian layanan. Langkah terbaik Anda adalah...",
    opsi: [
      "Mengumumkan kondisi gangguan secara terbuka, mencatat data kontak pemohon untuk verifikasi manual sementara jika dimungkinkan SOP, serta menginformasikan estimasi waktu pemulihan",
      "Menutup loket pelayanan sementara dan meminta seluruh pemohon kembali lagi keesokan harinya",
      "Tetap duduk di balik meja menunggu sistem pulih tanpa memberikan pengumuman apa pun agar tidak memicu kepanikan",
      "Menyalahkan tim teknologi informasi kantor pusat di hadapan para pemohon agar Anda tidak disalahkan",
      "Meminta pemohon mengecek sendiri status jaringan secara berkala melalui papan pengumuman kantor"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "Kunci layanan publik saat gangguan teknis: transparansi informasi + mitigasi alternatif agar masyarakat tidak dirugikan.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memberikan kepastian informasi, menjaga kepercayaan publik, dan mengambil langkah mitigasi proaktif.",
    sumberReferensi: "Kisi-Kisi TKP Pelayanan Publik BKN"
  },
  {
    id: "TKP-004", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Penolakan Imbalan Terima Kasih", kesulitan: "Mudah",
    soal: "Setelah Anda membantu menyelesaikan penerbitan surat keterangan bebas pajak sesuai prosedur dalam waktu cepat, pemohon menyelipkan amplop berisi uang ke dalam map dokumen Anda sebagai ucapan terima kasih. Sikap Anda adalah...",
    opsi: [
      "Menolak amplop tersebut dengan sopan dan menegaskan bahwa seluruh layanan yang diberikan merupakan kewajiban tugas tanpa dipungut biaya",
      "Menerima amplop tersebut karena tidak diminta sebelumnya dan menyerahkannya ke kotak amal masjid kantor",
      "Mengambil sebagian kecil isinya agar tidak menyinggung perasaan pemohon yang sudah berniat baik",
      "Meminta pemohon menitipkan amplop tersebut kepada petugas resepsionis di pintu keluar",
      "Menolak dengan wajah ketus sambil menegur pemohon karena dianggap mencoba menyuap petugas"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "Tolak gratifikasi secara tegas namun tetap santun dan edukatif.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memadukan integritas anti-gratifikasi dengan etika komunikasi pelayanan publik yang santun.",
    sumberReferensi: "Kisi-Kisi TKP Pelayanan Publik & Integritas BKN"
  },
  {
    id: "TKP-005", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Inovasi Peningkatan Kepuasan Pengguna", kesulitan: "Sulit",
    soal: "Berdasarkan kotak saran bulanan unit layanan Anda, banyak pengguna mengeluhkan alur informasi persyaratan yang membingungkan sehingga mereka sering bolak-balik melengkapi berkas. Sebagai staf pelaksana yang berorientasi pelayanan publik, usulan paling efektif yang Anda sampaikan kepada pimpinan adalah...",
    opsi: [
      "Merancang infografis alur layanan yang ringkas serta daftar periksa (checklist) mandiri baik di ruang tunggu maupun tautan kode QR sebelum pemohon mengambil nomor antrean",
      "Menambah jumlah petugas keamanan di pintu masuk untuk memeriksa kelengkapan berkas satu per satu secara lisan",
      "Membuat surat edaran peringatan agar pemohon membaca peraturan perundang-undangan secara utuh sebelum datang ke kantor",
      "Mengusulkan penambahan jam lembur pegawai untuk melayani pemohon yang berkasnya berulang kali salah",
      "Mengabaikan keluhan tersebut karena seluruh persyaratan sebenarnya sudah tercantum dalam peraturan resmi"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 4, 1],
    tips: "Pilih solusi pencegahan di hulu yang mudah dipahami masyarakat awam dan berkelanjutan.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menyelesaikan akar masalah informasi secara sistematis, ramah pengguna, dan efisien.",
    sumberReferensi: "PermenPAN-RB tentang Standar Pelayanan Publik"
  },
  {
    id: "TKP-006", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Keadilan Layanan Tanpa Pilih Kasih", kesulitan: "Sedang",
    soal: "Ketika antrean pelayanan sedang panjang, seorang kenalan lama orang tua Anda menghubungi Anda dan meminta berkas perizinannya didahulukan tanpa mengikuti antrean. Tindakan Anda adalah...",
    opsi: [
      "Menjelaskan dengan santun bahwa sistem antrean berlaku adil bagi seluruh masyarakat, namun Anda siap memastikan berkasnya diperiksa teliti saat gilirannya tiba",
      "Membantu menyelipkan berkasnya di sela-sela jam istirahat tanpa sepengetahuan pemohon lain",
      "Meminta rekan loket sebelah untuk memproses berkas kenalan tersebut agar tidak terlihat langsung oleh antrean Anda",
      "Menolak permintaannya secara singkat lewat pesan teks lalu memblokir kontaknya sementara",
      "Mendahulukan berkasnya karena merasa memiliki utang budi keluarga"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 4, 1],
    tips: "Non-diskriminasi adalah asas utama pelayanan publik; tolak perlakuan istimewa secara sopan dan profesional.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menegakkan prinsip kesetaraan layanan publik sambil tetap menjaga komunikasi yang baik.",
    sumberReferensi: "UU Nomor 25 Tahun 2009 Pasal 4"
  },
  {
    id: "TKP-007", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Pelayanan Lintas Batas Jam Istirahat", kesulitan: "Sulit",
    soal: "Lima menit sebelum jam istirahat siang dimulai, seorang pemohon yang baru tiba dari luar pulau menyerahkan berkas yang membutuhkan waktu verifikasi sekitar 15 menit. Sementara itu, rekan satu loket Anda sudah bersiap pergi makan siang. Sikap Anda adalah...",
    opsi: [
      "Tetap melayani pemohon tersebut hingga tuntas dengan ramah, lalu bergantian waktu istirahat setelah berkas selesai diproses",
      "Meminta pemohon menunggu selama satu jam hingga jam istirahat kantor selesai baru berkasnya diperiksa",
      "Menerima berkasnya secara terburu-buru tanpa memeriksa kelengkapannya agar Anda bisa segera beristirahat",
      "Mengarahkan pemohon ke loket lain yang petugasnya juga sedang bersiap istirahat",
      "Menutup loket tepat waktu sesuai jadwal karena jam istirahat merupakan hak pegawai"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Utamakan penyelesaian layanan masyarakat yang sudah hadir di loket dengan mekanisme istirahat bergantian.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan dedikasi tinggi terhadap pelayanan publik tanpa mengabaikan ketelitian kerja.",
    sumberReferensi: "Kisi-Kisi TKP Pelayanan Publik BKN"
  },
  {
    id: "TKP-008", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Keterbukaan Informasi & Edukasi Publik", kesulitan: "Mudah",
    soal: "Seorang pelaku UMKM menanyakan tata cara pemanfaatan insentif pajak terbaru, tetapi istilah-istilah regulasi yang ada cukup teknis baginya. Cara terbaik Anda memberikan pelayanan adalah...",
    opsi: [
      "Menjelaskan tahapan pengajuan dengan bahasa sehari-hari yang sederhana disertai contoh simulasi perhitungan hingga ia benar-benar paham",
      "Membacakan pasal-pasal peraturan menteri keuangan secara lengkap agar penjelasannya akurat secara hukum",
      "Memberikan tautan unduhan dokumen peraturan dan memintanya mempelajari sendiri di rumah",
      "Menyarankannya menyewa jasa konsultan pajak swasta agar tidak salah dalam pengisian",
      "Menjawab pertanyaan secara singkat seperlunya karena masih banyak tugas administrasi lain"
    ],
    kunci: 0, skorOpsi: [5, 3, 4, 2, 1],
    tips: "Pelayanan edukatif berarti menerjemahkan bahasa birokrasi/regulasi menjadi penjelasan yang mudah dipahami warga.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan komunikasi pelayanan yang empatik, edukatif, dan berorientasi pemahaman penerima layanan.",
    sumberReferensi: "Kisi-Kisi TKP Pelayanan Publik BKN"
  },
  {
    id: "TKP-009", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Sinergi Lintas Unit Kerja", kesulitan: "Mudah",
    soal: "Tim Anda membutuhkan data realisasi belanja dari unit kerja lain untuk menyusun laporan keuangan triwulanan, namun unit tersebut sedang mengalami beban kerja tinggi sehingga pengiriman data tertunda. Langkah Anda adalah...",
    opsi: [
      "Menghubungi narahubung unit tersebut secara baik-baik, menanyakan kendala teknis yang dihadapi, dan menawarkan bantuan format rekapitulasi agar proses sinkronisasi data lebih cepat",
      "Melaporkan keterlambatan unit tersebut langsung kepada pimpinan tertinggi agar segera diberi teguran resmi",
      "Menunggu secara pasif hingga unit tersebut mengirimkan datanya meskipun melewati tenggat waktu laporan",
      "Menggunakan data perkiraan sementara tanpa konfirmasi agar laporan tim Anda selesai tepat waktu",
      "Menyampaikan keluhan di grup pesan instansi agar unit terkait merasa terdesak"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Jejaring kerja bernilai 5 mengedepankan komunikasi proaktif dan bantuan kolaboratif, bukan menyalahkan atau menunggu pasif.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) membangun kolaborasi aktif lintas unit untuk memecahkan hambatan bersama.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-010", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Perbedaan Pendapat dalam Tim Proyek", kesulitan: "Sedang",
    soal: "Dalam rapat penyusunan program kerja, usulan metode kerja yang Anda ajukan ditolak oleh mayoritas anggota tim karena dianggap memerlukan waktu penyesuaian yang lama, dan tim lebih memilih usulan rekan Anda. Sikap Anda adalah...",
    opsi: [
      "Menerima keputusan bersama dengan lapang dada dan berkomitmen penuh menyukseskan metode yang telah disepakati tim",
      "Tetap menjalankan sebagian metode usulan Anda secara diam-diam untuk membuktikan bahwa konsep Anda lebih unggul",
      "Mengurangi kontribusi aktif dalam rapat berikutnya karena merasa gagasan Anda tidak dihargai",
      "Menerima keputusan rapat secara formal namun mengeluhkan kelemahan metode tersebut di luar forum rapat",
      "Meminta ketua tim menunda pelaksanaan program hingga seluruh anggota menyetujui usulan Anda"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "Setelah keputusan tim diambil secara demokratis, tinggalkan ego pribadi dan dukung penuh pelaksanaannya.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) mencerminkan kedewasaan berjejaring, sportivitas, dan komitmen terhadap tujuan bersama.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-011", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Koordinasi Eksternal dengan Pemangku Kepentingan", kesulitan: "Sedang",
    soal: "Anda ditugaskan menjadi penghubung koordinasi antara kantor pelayanan perbendaharaan dengan bendahara satuan kerja pemerintah daerah yang baru saja mengalami pergantian personel. Agar koordinasi berjalan efektif, tindakan pertama Anda adalah...",
    opsi: [
      "Menginisiasi sesi perkenalan dan penyamaan persepsi alur kerja serta membagikan kontak konsultasi resmi guna mempermudah komunikasi berkelanjutan",
      "Mengirimkan buku pedoman tebal dan meminta bendahara baru tersebut mempelajarinya sebelum menghubungi kantor Anda",
      "Menunggu hingga bendahara baru tersebut melakukan kesalahan administrasi baru kemudian memberikan pembinaan",
      "Membatasi komunikasi hanya melalui surat resmi tertulis agar Anda tidak perlu menjawab pertanyaan lewat telepon",
      "Meminta pimpinan satuan kerja daerah mengganti kembali personelnya dengan staf yang sudah berpengalaman"
    ],
    kunci: 0, skorOpsi: [5, 4, 2, 3, 1],
    tips: "Membangun jejaring kerja dimulai dari membuka kanal komunikasi yang hangat, jelas, dan suportif.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) proaktif membangun hubungan kerja sama yang konstruktif sejak awal penugasan.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-012", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Membantu Rekan Kerja yang Kewalahan", kesulitan: "Mudah",
    soal: "Anda telah menyelesaikan seluruh target pekerjaan harian Anda lebih awal, sementara rekan satu meja Anda tampak kewalahan menyusun rekapitulasi berkas yang harus selesai sore ini karena sempat mendampingi audit lapangan. Tindakan Anda adalah...",
    opsi: [
      "Menawarkan bantuan untuk mengerjakan bagian rekapitulasi yang bisa Anda tangani sesuai arahan rekan tersebut",
      "Segera pulang tepat waktu karena seluruh tanggung jawab pribadi Anda sudah tuntas",
      "Memberikan semangat secara lisan lalu bersantai bermain ponsel di meja kerja",
      "Mengambil alih seluruh berkasnya tanpa bertanya sehingga ia merasa pekerjaannya direbut",
      "Melaporkan kepada atasan bahwa rekan tersebut lambat dalam mengatur waktu kerja"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 4, 1],
    tips: "Tawarkan bantuan secara koordinatif (tanyakan bagian mana yang bisa dibantu), bukan mengambil alih tanpa komunikasi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan kepedulian tim dan kerja sama yang menghargai pembagian peran.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-013", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Konflik Antaranggota Tim", kesulitan: "Sulit",
    soal: "Dua anggota dalam tim kerja Anda terlibat kesalahpahaman komunikasi sehingga enggan berkoordinasi langsung, padahal keduanya memegang bagian data yang saling bergantung. Sebagai rekan dalam tim tersebut, langkah Anda adalah...",
    opsi: [
      "Memfasilitasi pertemuan singkat yang netral agar keduanya dapat meluruskan kesalahpahaman dan menyepakati pembagian alur data demi target tim",
      "Memilih berpihak pada salah satu anggota yang argumennya menurut Anda lebih masuk akal",
      "Membiarkan konflik tersebut berlarut karena menganggap hal itu merupakan urusan pribadi masing-masing",
      "Menjadi perantara pesan di antara keduanya selamanya agar mereka tidak perlu berbicara langsung",
      "Meminta ketua tim segera mengeluarkan salah satu dari mereka dari proyek"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 4, 3],
    tips: "Dalam konflik tim, jadilah mediator netral yang memulihkan komunikasi langsung, bukan memihak atau membiarkan.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memulihkan sinergi dan komunikasi sehat dalam jejaring kerja internal.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-014", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Berbagi Pengetahuan (Knowledge Sharing)", kesulitan: "Sedang",
    soal: "Anda baru saja mengikuti bimbingan teknis nasional mengenai standar akuntansi pemerintahan terbaru. Sekembalinya ke kantor, sikap terbaik Anda terhadap rekan-rekan satu seksi adalah...",
    opsi: [
      "Menyusun ringkasan materi dan mengadakan sesi berbagi pengetahuan singkat agar seluruh tim memiliki pemahaman yang seragam",
      "Menyimpan modul pelatihan untuk referensi pribadi dan hanya membagikannya jika ada rekan yang bertanya",
      "Menunggu instruksi resmi dari kepala kantor terlebih dahulu sebelum membagikan materi apa pun",
      "Mengunggah seluruh file mentah ke folder bersama tanpa penjelasan mengenai poin perubahannya",
      "Merahasiakan trik teknis yang dipelajari agar kinerja pribadi Anda terlihat paling menonjol"
    ],
    kunci: 0, skorOpsi: [5, 3, 4, 2, 1],
    tips: "Berbagi pengetahuan meningkatkan kapasitas kolektif tim.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memperlihatkan inisiatif kolaboratif untuk meningkatkan kualitas kerja seluruh unit.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-015", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Menerima Kritik dari Rekan Sejawat", kesulitan: "Mudah",
    soal: "Seorang rekan sejawat memberikan masukan kritis bahwa draf laporan analisis yang Anda susun masih kurang jelas pada bagian kesimpulan kebijakan. Respons Anda adalah...",
    opsi: [
      "Berterima kasih atas masukannya, mendiskusikan bagian yang perlu diperjelas, dan segera menyempurnakan draf tersebut",
      "Mempertahankan seluruh isi draf karena Anda sudah mengerjakannya dengan penuh ketelitian",
      "Meminta rekan tersebut yang menulis ulang bagian kesimpulan jika merasa kurang puas",
      "Menerima masukannya di depan umum namun tidak melakukan perubahan apa pun pada draf",
      "Merasa tersinggung karena menganggap rekan tersebut mencari-cari kesalahan Anda"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 4, 1],
    tips: "Keterbukaan terhadap umpan balik konstruktif memperkuat kepercayaan dalam jejaring kerja.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) mencerminkan sikap terbuka, tidak defensif, dan berorientasi pada kualitas hasil bersama.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-016", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Kolaborasi Gugus Tugas Multidisiplin", kesulitan: "Sulit",
    soal: "Anda tergabung dalam gugus tugas penyusunan kajian fiskal yang anggotanya berasal dari berbagai direktorat dengan gaya kerja yang sangat beragam. Agar gugus tugas ini tetap solid dan produktif hingga tenggat waktu, peran yang Anda ambil adalah...",
    opsi: [
      "Mendorong penyusunan kesepakatan ritme kerja bersama, menghargai perspektif tiap direktorat, dan menjaga komunikasi rutin lintas anggota",
      "Mengusulkan agar seluruh anggota mengikuti gaya kerja direktorat Anda karena terbukti paling efektif",
      "Hanya berfokus mengerjakan bagian tugas Anda sendiri tanpa peduli perkembangan bagian anggota lain",
      "Menyerahkan seluruh urusan koordinasi kepada ketua tim karena Anda hanya berstatus anggota",
      "Menghindari perdebatan teknis dengan selalu menyetujui pendapat siapa pun meskipun kurang tepat"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 4, 1],
    tips: "Dalam tim lintas disiplin, harmonisasi alur kerja dan saling menghargai keahlian adalah kunci nilai 5.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) membangun tata kelola kolaborasi yang inklusif dan terstruktur.",
    sumberReferensi: "Kisi-Kisi TKP Jejaring Kerja BKN"
  },
  {
    id: "TKP-017", subtes: "TKP", aspek: "Sosial Budaya", topik: "Penempatan Tugas di Daerah Baru", kesulitan: "Mudah",
    soal: "Setelah lulus dari PKN STAN, Anda ditempatkan di kantor pelayanan di wilayah timur Indonesia yang memiliki bahasa daerah, makanan pokok, dan kebiasaan sosial yang sangat berbeda dari daerah asal Anda. Sikap Anda adalah...",
    opsi: [
      "Mempelajari adat istiadat dan ungkapan dasar bahasa setempat serta aktif berbaur dengan masyarakat sekitar dengan penuh rasa hormat",
      "Hanya bergaul dengan sesama rekan perantau dari daerah asal agar merasa nyaman seperti di kampung halaman",
      "Meminta masyarakat sekitar selalu menyesuaikan diri dengan kebiasaan daerah asal Anda saat berkomunikasi",
      "Membatasi interaksi di luar jam kantor dan lebih banyak menghabiskan waktu di dalam kamar kos",
      "Segera mengajukan permohonan pindah tugas dengan alasan kesulitan beradaptasi dengan budaya lokal"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "Aspek Sosial Budaya menilai kemampuan adaptasi aktif dan penghormatan terhadap kearifan lokal Nusantara.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan kesiapan mental ASN perekat bangsa yang adaptif dan menghargai keberagaman budaya.",
    sumberReferensi: "Kisi-Kisi TKP Sosial Budaya BKN"
  },
  {
    id: "TKP-018", subtes: "TKP", aspek: "Sosial Budaya", topik: "Menghormati Perbedaan Keyakinan di Lingkungan Kerja", kesulitan: "Mudah",
    soal: "Rekan kerja satu tim Anda sedang menjalankan ibadah puasa keagamaan, sementara tim Anda mengadakan rapat koordinasi siang hari yang dilengkapi hidangan makan siang. Sikap yang paling menunjukkan kepekaan sosial budaya adalah...",
    opsi: [
      "Menyampaikan penghormatan kepada rekan yang berpuasa dan menata penyajian konsumsi secara bijak atau mengalihkannya menjadi bingkisan dibawa pulang jika disepakati",
      "Tetap makan dan minum dengan santai di hadapannya sambil mengajaknya bercanda tentang rasa lapar",
      "Membatalkan rapat penting tersebut seluruhnya hingga bulan ibadah rekan tersebut berakhir",
      "Meminta rekan yang berpuasa keluar dari ruang rapat selama sesi konsumsi berlangsung",
      "Menganggap hal tersebut biasa saja tanpa perlu memperhatikan kenyamanan rekan yang beribadah"
    ],
    kunci: 0, skorOpsi: [5, 1, 3, 2, 4],
    tips: "Tenggang rasa dan empati tanpa mengorbankan produktivitas rapat adalah indikator nilai tertinggi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memadukan penghormatan terhadap praktik keagamaan rekan kerja dengan kelancaran agenda kantor.",
    sumberReferensi: "Kisi-Kisi TKP Sosial Budaya BKN"
  },
  {
    id: "TKP-019", subtes: "TKP", aspek: "Sosial Budaya", topik: "Mencegah Stereotip Kedaerahan", kesulitan: "Sedang",
    soal: "Dalam obrolan santai saat istirahat kantor, seorang rekan melontarkan candaan yang menyinggung stereotip negatif terhadap suku tertentu di Indonesia. Kebetulan di ruangan tersebut ada rekan baru yang berasal dari suku tersebut. Sikap Anda adalah...",
    opsi: [
      "Mengalihkan pembicaraan secara bijak dan mengingatkan dengan santun bahwa keberagaman suku adalah kekayaan yang harus saling dihormati",
      "Ikut tertawa sekadar untuk menjaga suasana akrab agar tidak dianggap kaku oleh rekan kerja",
      "Memarahi rekan yang melontarkan candaan tersebut dengan suara keras di depan semua orang",
      "Diam saja dan segera meninggalkan ruangan tanpa mengatakan apa pun",
      "Menimpali candaan tersebut dengan stereotip dari daerah lain agar terasa seimbang"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 4, 1],
    tips: "Hentikan stereotip SARA secara asertif dan santun tanpa menciptakan permusuhan baru.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menjaga kerukunan sosial budaya di tempat kerja secara dewasa dan elegan.",
    sumberReferensi: "Kisi-Kisi TKP Sosial Budaya BKN"
  },
  {
    id: "TKP-020", subtes: "TKP", aspek: "Sosial Budaya", topik: "Kegiatan Gotong Royong Lingkungan Tempat Tinggal", kesulitan: "Sedang",
    soal: "Warga di lingkungan perumahan tempat Anda tinggal mengadakan kerja bakti membersihkan saluran air pada hari Minggu pagi, bertepatan dengan rencana Anda beristirahat setelah pekan kerja yang padat. Sikap Anda adalah...",
    opsi: [
      "Turut hadir mengikuti kerja bakti bersama warga sebagai wujud kepedulian sosial dan kebersamaan bertetangga",
      "Hanya mengirimkan makanan ringan melalui asisten rumah tangga tanpa ikut keluar rumah",
      "Menutup pintu rumah rapat-rapat agar tidak diajak warga membersihkan selokan",
      "Memberikan sejumlah uang iuran kebersihan dan merasa kewajiban sosial Anda sudah gugur sepenuhnya",
      "Keluar rumah sebentar untuk menyapa ketua RT lalu kembali masuk beristirahat"
    ],
    kunci: 0, skorOpsi: [5, 3, 1, 4, 2],
    tips: "Partisipasi langsung dalam kehidupan bermasyarakat memperkuat kohesi sosial.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan partisipasi aktif dalam tradisi gotong royong dan integrasi dengan masyarakat.",
    sumberReferensi: "Kisi-Kisi TKP Sosial Budaya BKN"
  },
  {
    id: "TKP-021", subtes: "TKP", aspek: "Sosial Budaya", topik: "Sosialisasi Kebijakan di Masyarakat Adat", kesulitan: "Sulit",
    soal: "Anda ditugaskan melakukan sosialisasi peraturan perpajakan daerah kepada masyarakat di wilayah yang masih menjunjung tinggi musyawarah tokoh adat dalam menerima program baru. Pendekatan paling tepat yang Anda tempuh adalah...",
    opsi: [
      "Berkomunikasi terlebih dahulu dengan tokoh adat dan pemuka masyarakat setempat untuk meminta dukungan serta menyesuaikan penyampaian materi dengan kearifan lokal",
      "Langsung membagikan brosur peraturan dan mengumumkan sanksi denda bagi warga yang tidak patuh",
      "Mengadakan sosialisasi formal menggunakan istilah hukum yang baku agar wibawa pemerintah terjaga",
      "Meminta aparat keamanan mengawal ketat acara sosialisasi agar warga tidak berani mengajukan keberatan",
      "Menunda sosialisasi hingga masyarakat setempat mengubah sendiri struktur pengambilan keputusannya"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 1, 4],
    tips: "Pendekatan kultural melalui tokoh masyarakat setempat memperlancar penerimaan kebijakan publik.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menghormati struktur sosial budaya lokal sehingga sosialisasi kebijakan berjalan efektif dan harmonis.",
    sumberReferensi: "Kisi-Kisi TKP Sosial Budaya BKN"
  },
  {
    id: "TKP-022", subtes: "TKP", aspek: "Sosial Budaya", topik: "Akomodasi Kebutuhan Bahasa dalam Layanan", kesulitan: "Sedang",
    soal: "Seorang warga lanjut usia dari pedesaan datang ke loket layanan dan hanya fasih berbahasa daerah setempat yang kebetulan belum Anda kuasai sepenuhnya. Langkah terbaik Anda adalah...",
    opsi: [
      "Tetap menyambutnya dengan ramah dan segera meminta bantuan rekan kerja yang menguasai bahasa daerah tersebut sebagai penerjemah agar kebutuhannya terlayani akurat",
      "Memintanya berbicara menggunakan bahasa Indonesia karena bahasa Indonesia adalah bahasa resmi negara",
      "Menebak-nebak maksud kedatangannya berdasarkan bahasa isyarat tanpa memastikan kebenarannya",
      "Memintanya pulang dan datang kembali lain hari bersama pendamping yang bisa berbahasa Indonesia",
      "Mengalihkan warga tersebut ke meja petugas keamanan di depan pintu masuk"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 1, 4],
    tips: "Jembatani kendala bahasa dengan ramah melalui bantuan rekan yang fasih bahasa setempat.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan sikap inklusif, empatik, dan solutif menghadapi keragaman bahasa daerah.",
    sumberReferensi: "Kisi-Kisi TKP Sosial Budaya BKN"
  },
  {
    id: "TKP-023", subtes: "TKP", aspek: "Sosial Budaya", topik: "Empati terhadap Rekan yang Tertimpa Musibah", kesulitan: "Mudah",
    soal: "Keluarga salah satu rekan kerja di unit Anda mengalami musibah banjir yang merendam rumahnya sehingga ia terpaksa izin tidak masuk kerja selama dua hari. Sikap Anda bersama rekan-rekan kantor adalah...",
    opsi: [
      "Menggalang kepedulian sukarela untuk membantu kebutuhan mendesak rekan tersebut serta membagi sementara tugas mendesaknya agar ia dapat fokus memulihkan kondisi keluarga",
      "Menyampaikan ucapan turut prihatin melalui pesan singkat tanpa perlu mengganggu urusan pribadinya",
      "Mempertanyakan kebenaran musibah tersebut karena khawatir ia hanya mencari alasan untuk libur",
      "Menumpuk seluruh berkas pekerjaannya di mejanya agar ia segera menyelesaikannya setelah masuk kantor",
      "Menyarankannya mengambil cuti tahunan panjang agar tidak membebani rekan tim lainnya"
    ],
    kunci: 0, skorOpsi: [5, 4, 1, 2, 3],
    tips: "Solidaritas kemanusiaan dan dukungan kerja saat rekan tertimpa musibah mencerminkan nilai sosial budaya yang tinggi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memadukan empati sosial yang nyata dengan tanggung jawab menjaga keberlangsungan tugas tim.",
    sumberReferensi: "Kisi-Kisi TKP Sosial Budaya BKN"
  },
  {
    id: "TKP-024", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Adaptasi Aplikasi Perkantoran Baru", kesulitan: "Mudah",
    soal: "Instansi tempat Anda bekerja meluncurkan sistem persuratan dan pengarsipan elektronik baru untuk menggantikan pencatatan manual. Beberapa rekan senior merasa kesulitan mengoperasikannya. Sikap Anda adalah...",
    opsi: [
      "Mempelajari panduan sistem baru tersebut dengan cepat, menerapkannya dalam pekerjaan sehari-hari, serta membantu mendampingi rekan senior yang membutuhkan bimbingan",
      "Tetap membuat catatan manual sebagai pegangan utama karena merasa sistem digital baru sering mengalami pembaruan",
      "Menggunakan sistem baru hanya untuk tugas-tugas yang diawasi langsung oleh pimpinan",
      "Menunggu diadakan pelatihan tatap muka resmi sebelum mencoba masuk ke dalam aplikasi",
      "Mengeluhkan tampilan aplikasi yang rumit kepada rekan kerja lain setiap kali menggunakannya"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 4, 1],
    tips: "Aspek TIK menilai: cepat belajar teknologi baru + aktif membantu rekan lain beradaptasi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memperlihatkan literasi digital yang adaptif dan kepedulian membagikan keterampilan TIK kepada rekan kerja.",
    sumberReferensi: "Kisi-Kisi TKP TIK BKN"
  },
  {
    id: "TKP-025", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Keamanan Siber & Kerahasiaan Kredensial", kesulitan: "Sedang",
    soal: "Saat Anda sedang bertugas di luar kantor, rekan satu tim menelepon dan meminta nama pengguna serta kata sandi akun aplikasi keuangan Anda agar ia dapat menyetujui dokumen yang mendesak. Tindakan Anda adalah...",
    opsi: [
      "Menolak memberikan kata sandi pribadi secara tegas namun santun, lalu melakukan verifikasi langsung dari perangkat resmi Anda atau berkoordinasi dengan atasan untuk mekanisme pelimpahan wewenang resmi",
      "Memberikan kata sandi Anda sementara waktu dan segera menggantinya setelah rekan tersebut selesai menyetujui dokumen",
      "Mengirimkan kata sandi melalui pesan terenkripsi dengan syarat ia berjanji tidak memberitahukannya kepada siapa pun",
      "Menolak permintaan tersebut dan mematikan ponsel agar tidak terus dihubungi saat bertugas di luar",
      "Meminta rekan tersebut menggunakan akun milik pegawai lain yang sedang berada di kantor"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "Kata sandi akun dinas bersifat pribadi dan tidak boleh dibagikan kepada siapa pun (prinsip keamanan informasi).",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menjaga keamanan siber dan akuntabilitas jejak audit digital sekaligus tetap memberikan solusi penyelesaian dokumen.",
    sumberReferensi: "Peraturan BSSN tentang Keamanan Informasi SPBE"
  },
  {
    id: "TKP-026", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Deteksi Tautan Phishing di Email Dinas", kesulitan: "Sedang",
    soal: "Anda menerima surel (email) yang mengaku dari tim dukungan teknis pusat berisi tautan pembaruan akun dan meminta Anda segera memasukkan kata sandi serta kode OTP dalam waktu 10 menit. Langkah paling tepat yang Anda ambil adalah...",
    opsi: [
      "Tidak mengeklik tautan tersebut, memverifikasi kebenaran informasi melalui saluran resmi tim TI instansi, dan melaporkan indikasi phishing tersebut",
      "Segera mengeklik tautan dan mengisi data yang diminta agar akun dinas Anda tidak terblokir",
      "Meneruskan email tersebut ke seluruh grup rekan kerja untuk menanyakan apakah ada yang sudah mengisinya",
      "Menghapus email tersebut diam-diam tanpa melaporkannya kepada tim keamanan sistem informasi",
      "Membalas email pengirim untuk menanyakan identitas resmi petugas yang mengirimkannya"
    ],
    kunci: 0, skorOpsi: [5, 1, 3, 4, 2],
    tips: "Waspada social engineering/phishing: jangan klik tautan mencurigakan dan segera lapor ke tim TI resmi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) melindungi sistem informasi instansi dari serangan rekayasa sosial sekaligus mencegah rekan lain menjadi korban.",
    sumberReferensi: "Kisi-Kisi TKP TIK BKN"
  },
  {
    id: "TKP-027", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Pemanfaatan Otomasi Data untuk Efisiensi Kerja", kesulitan: "Sulit",
    soal: "Setiap akhir bulan, unit Anda menghabiskan waktu tiga hari untuk menggabungkan puluhan file spreadsheet laporan cabang secara manual yang rawan salah ketik. Anda memiliki kemampuan membuat skrip/rumus otomasi penggabungan data yang akurat. Sikap Anda adalah...",
    opsi: [
      "Merancang templat otomasi tersebut, menguji akurasi hasilnya, lalu mengusulkannya kepada atasan untuk digunakan bersama seluruh tim",
      "Menggunakan rumus otomasi hanya untuk bagian tugas Anda sendiri agar pekerjaan Anda selesai jauh lebih cepat daripada rekan lain",
      "Tetap mengerjakan secara manual mengikuti kebiasaan lama agar tidak dianggap mengubah prosedur kerja",
      "Membuatkan otomatisasinya namun meminta imbalan tambahan kepada rekan-rekan yang ingin memakainya",
      "Mengkritik cara kerja manual unit Anda dalam rapat tanpa menawarkan solusi teknis yang siap pakai"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Inovasi TIK yang teruji dan dibagikan untuk efisiensi organisasi selalu bernilai 5.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memanfaatkan kompetensi TIK untuk meningkatkan akurasi dan efisiensi kerja kolektif.",
    sumberReferensi: "Kisi-Kisi TKP TIK BKN"
  },
  {
    id: "TKP-028", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Etika Bermedia Sosial sebagai Aparatur Negara", kesulitan: "Mudah",
    soal: "Anda menemukan dokumen draf kebijakan fiskal yang masih bersifat rahasia/internal beredar dalam tangkapan layar di sebuah grup percakapan daring. Sikap Anda sebagai insan pengelola keuangan negara adalah...",
    opsi: [
      "Tidak ikut menyebarkannya, mengingatkan anggota grup secara bijak tentang kerahasiaan dokumen negara, dan melaporkannya kepada unit kepatuhan internal",
      "Menyimpan tangkapan layar tersebut di galeri pribadi untuk bahan diskusi bersama teman-teman kuliah",
      "Membagikannya ke grup lain sambil menanyakan apakah isi draf kebijakan tersebut benar",
      "Memberikan komentar opini pribadi mengenai isi draf tersebut di kolom komentar media sosial publik",
      "Keluar dari grup percakapan tersebut tanpa melakukan tindakan pencegahan apa pun"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "Jaga kerahasiaan informasi negara di ruang digital dan laporkan kebocoran melalui jalur resmi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menjaga kerahasiaan data pemerintah serta bertindak aktif mencegah penyebaran informasi rahasia lebih luas.",
    sumberReferensi: "UU Nomor 20 Tahun 2023 tentang ASN & Kode Etik Pegawai"
  },
  {
    id: "TKP-029", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Rapat Daring & Kolaborasi Cloud", kesulitan: "Sedang",
    soal: "Tim Anda bekerja secara hibrida dari beberapa lokasi berbeda dan sering mengalami tumpang tindih revisi dokumen laporan karena file dikirim bolak-balik lewat email. Solusi berbasis TIK yang paling tepat Anda terapkan adalah...",
    opsi: [
      "Menggunakan penyimpanan kolaboratif resmi instansi dengan pengaturan hak akses dan riwayat versi sehingga seluruh anggota dapat menyunting secara terpantau",
      "Menunjuk satu orang khusus untuk mengetik ulang seluruh masukan dari email setiap malam",
      "Mewajibkan seluruh anggota tim datang ke kantor pusat setiap hari meskipun jaraknya jauh",
      "Membatasi revisi dokumen hanya boleh dilakukan oleh ketua tim tanpa masukan anggota",
      "Menggunakan layanan penyimpanan awan pribadi yang tidak terdaftar di instansi demi kepraktisan"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Gunakan platform kolaborasi digital resmi instansi (bukan akun pribadi) agar keamanan dan versi dokumen terjaga.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memanfaatkan teknologi kolaborasi resmi secara aman dan terstruktur.",
    sumberReferensi: "Kisi-Kisi TKP TIK BKN"
  },
  {
    id: "TKP-030", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Literasi Informasi & Cek Fakta Digital", kesulitan: "Mudah",
    soal: "Beredar pesan berantai di aplikasi percakapan yang mencatut logo Kementerian Keuangan terkait pengumuman bantuan dana tunai dengan tautan pendaftaran mencurigakan. Sebagai calon aparatur pengelola keuangan negara, tindakan Anda adalah...",
    opsi: [
      "Memverifikasi informasi melalui kanal resmi Kementerian Keuangan dan membagikan klarifikasi resmi kepada lingkungan sekitar agar tidak tertipu",
      "Meneruskan pesan tersebut ke grup keluarga dengan tambahan keterangan 'belum tentu benar'",
      "Mengabaikan pesan tersebut karena merasa bukan tugas unit kerja Anda untuk meluruskannya",
      "Mencoba mengisi tautan pendaftaran tersebut dengan data palsu untuk menguji keasliannya",
      "Menyimpan tautan tersebut tanpa memperingatkan kerabat yang menanyakan kebenarannya"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 1, 4],
    tips: "Cek fakta di kanal resmi dan edukasi masyarakat sekitar agar terhindar dari penipuan digital.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan literasi digital yang bertanggung jawab dan kepedulian melindungi publik dari hoaks.",
    sumberReferensi: "Kisi-Kisi TKP TIK BKN"
  },
  {
    id: "TKP-031", subtes: "TKP", aspek: "Profesionalisme", topik: "Tenggat Waktu Mendadak vs Agenda Pribadi", kesulitan: "Mudah",
    soal: "Pada Jumat sore menjelang jam pulang kantor, atasan meminta Anda menyelesaikan ringkasan analisis anggaran yang harus diserahkan kepada pimpinan pada Sabtu pagi untuk rapat mendadak, padahal Anda sudah berjanji makan malam bersama teman. Sikap Anda adalah...",
    opsi: [
      "Menyampaikan permohonan maaf kepada teman untuk menjadwal ulang makan malam, lalu fokus menyelesaikan analisis anggaran dengan teliti hingga tuntas",
      "Menolak tugas tersebut dengan alasan sudah memasuki akhir pekan di luar jam kerja reguler",
      "Mengerjakan laporan secara terburu-buru dalam 15 menit tanpa memeriksa keakuratan angka agar tetap bisa pergi makan malam",
      "Meminta rekan kerja lain yang tidak memiliki acara untuk mengerjakan seluruh tugas yang diberikan kepada Anda",
      "Menjanjikan laporan selesai Sabtu siang setelah acara pribadi Anda berakhir"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 1, 4],
    tips: "Profesionalisme memprioritaskan tanggung jawab tugas negara yang mendesak di atas agenda hiburan pribadi dengan tetap menjaga kualitas hasil.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan komitmen tinggi terhadap tanggung jawab jabatan, ketelitian kerja, dan komunikasi yang baik.",
    sumberReferensi: "Kisi-Kisi TKP Profesionalisme BKN"
  },
  {
    id: "TKP-032", subtes: "TKP", aspek: "Profesionalisme", topik: "Mengakui & Memperbaiki Kesalahan Kerja", kesulitan: "Sedang",
    soal: "Saat memeriksa ulang draf nota dinas yang sudah Anda kirim ke meja atasan, Anda menemukan kesalahan input satu angka realisasi pagu anggaran. Dokumen tersebut belum ditandatangani atasan. Tindakan paling profesional yang Anda lakukan adalah...",
    opsi: [
      "Segera melapor kepada atasan secara jujur, menarik draf tersebut, dan menyerahkan versi perbaikan yang telah diverifikasi ulang",
      "Diam saja berharap atasan tidak menyadari perbedaan angka kecil tersebut",
      "Menyalahkan bagian pengolah data awal apabila nantinya kesalahan tersebut ditemukan saat rapat",
      "Menunggu hingga draf tersebut dikembalikan oleh atasan baru kemudian memperbaikinya",
      "Mengganti lembar halaman yang salah secara diam-diam tanpa memberi tahu atasan"
    ],
    kunci: 0, skorOpsi: [5, 1, 2, 3, 4],
    tips: "Profesionalisme = akuntabilitas penuh: segera akui kekeliruan secara terbuka dan langsung bawa perbaikannya.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) mencegah risiko kesalahan kebijakan sekaligus menunjukkan integritas dan tanggung jawab profesional.",
    sumberReferensi: "Kisi-Kisi TKP Profesionalisme BKN"
  },
  {
    id: "TKP-033", subtes: "TKP", aspek: "Profesionalisme", topik: "Menjaga Objektivitas Audit/Pemeriksaan", kesulitan: "Sulit",
    soal: "Ketika melaksanakan tugas pemeriksaan kepatuhan administrasi keuangan di suatu satuan kerja, kepala satuan kerja tersebut ternyata merupakan senior yang sangat membantu Anda saat masa orientasi kerja dahulu. Anda menemukan ketidaksesuaian bukti pertanggungjawaban belanja. Sikap Anda adalah...",
    opsi: [
      "Tetap mencatat temuan tersebut secara objektif sesuai standar pemeriksaan dan memintanya melengkapi bukti serta melakukan perbaikan sesuai ketentuan",
      "Menghapus temuan tersebut dari laporan resmi sebagai bentuk balas budi atas kebaikannya di masa lalu",
      "Meminta anggota tim pemeriksa lain yang menandatangani laporan temuan tersebut agar nama Anda tidak tercantum",
      "Menunda pencatatan temuan hingga periode pemeriksaan tahun depan agar ia punya waktu lama membereskannya",
      "Memberikan peringatan lisan saja tanpa menuangkannya dalam kertas kerja pemeriksaan"
    ],
    kunci: 0, skorOpsi: [5, 1, 3, 2, 4],
    tips: "Profesionalisme auditor/pengelola keuangan: objektif berdasarkan bukti dan aturan, tidak terpengaruh hubungan personal.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menjaga independensi dan objektivitas profesional tanpa bersikap arogan.",
    sumberReferensi: "Standar Pemeriksaan Keuangan Negara (SPKN)"
  },
  {
    id: "TKP-034", subtes: "TKP", aspek: "Profesionalisme", topik: "Manajemen Prioritas Multi-Tugas", kesulitan: "Sedang",
    soal: "Dalam satu hari yang sama, Anda menerima tiga tugas sekaligus: (1) verifikasi pencairan gaji pegawai yang jatuh tempo hari ini, (2) rekapitulasi inventaris barang untuk minggu depan, dan (3) undangan rapat evaluasi bulanan dua hari lagi. Langkah pengelolaan kerja yang paling tepat adalah...",
    opsi: [
      "Menyusun skala prioritas berdasarkan urgensi dan tenggat waktu, menuntaskan verifikasi pencairan gaji hari ini terlebih dahulu, lalu menjadwalkan dua tugas lainnya secara terstruktur",
      "Mengerjakan tugas yang paling mudah dan cepat selesai terlebih dahulu tanpa memperhatikan tenggat waktu",
      "Mengerjakan ketiganya secara bersamaan secara bergantian tiap 10 menit agar semuanya terlihat berjalan",
      "Meminta atasan membatalkan dua tugas lainnya karena Anda tidak sanggup mengatur jadwal",
      "Menunda verifikasi pencairan gaji hingga esok hari agar dapat menyusun bahan rapat evaluasi lebih awal"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Gunakan matriks urgensi-kepentingan: dahulukan tugas yang mendesak dan berdampak langsung pada hak orang banyak hari ini.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memperlihatkan kemampuan manajemen waktu dan penentuan prioritas kerja yang rasional.",
    sumberReferensi: "Kisi-Kisi TKP Profesionalisme BKN"
  },
  {
    id: "TKP-035", subtes: "TKP", aspek: "Profesionalisme", topik: "Pengembangan Kompetensi Berkelanjutan", kesulitan: "Mudah",
    soal: "Pemerintah menerbitkan regulasi baru terkait mekanisme pelaksanaan anggaran berbasis kinerja yang akan mulai berlaku bulan depan. Sikap Anda sebagai pelaksana perbendaharaan adalah...",
    opsi: [
      "Segera membaca naskah regulasi tersebut, mencatat poin-poin perubahannya, dan berdiskusi dengan rekan sejawat agar siap menerapkannya sejak hari pertama berlaku",
      "Menunggu hingga ada kasus kesalahan transaksi baru kemudian membuka peraturan terkait",
      "Tetap menggunakan aturan lama selama belum mendapat teguran tertulis dari pemeriksa internal",
      "Mengandalkan sepenuhnya pengetahuan rekan kerja lain setiap kali menemui transaksi berbasis aturan baru",
      "Mengeluhkan seringnya perubahan aturan yang membuat pegawai harus terus belajar ulang"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "ASN profesional selalu proaktif memutakhirkan pemahaman regulasi sebelum aturan diterapkan.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan semangat belajar berkelanjutan dan kesiapan teknis menjalankan tugas.",
    sumberReferensi: "Kisi-Kisi TKP Profesionalisme BKN"
  },
  {
    id: "TKP-036", subtes: "TKP", aspek: "Profesionalisme", topik: "Ketahanan Kerja di Bawah Tekanan", kesulitan: "Sedang",
    soal: "Menjelang penutupan tahun anggaran di bulan Desember, volume pengajuan surat perintah membayar meningkat tiga kali lipat dari hari biasa. Agar akurasi verifikasi tetap terjaga tanpa kelelahan berlebihan, strategi Anda adalah...",
    opsi: [
      "Menggunakan daftar periksa (checklist) verifikasi standar untuk setiap berkas, mengatur jeda fokus secara disiplin, dan berkoordinasi pembagian beban kerja dengan tim",
      "Mempercepat pemeriksaan dengan melewati pengecekan dokumen lampiran yang nilainya dianggap kecil",
      "Bekerja tanpa istirahat sama sekali selama berhari-hari meskipun konsentrasi mulai menurun drastis",
      "Membatasi jumlah berkas yang diterima per hari dan menolak sisanya meski masih dalam jam layanan",
      "Menyetujui seluruh pengajuan terlebih dahulu dan melakukan verifikasi kelengkapan di bulan Januari"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 4, 1],
    tips: "Di bawah tekanan tinggi, sistem kerja terukur (checklist + koordinasi) menjaga kualitas sekaligus ketahanan kerja.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menjamin akuntabilitas keuangan negara tetap terjaga di tengah lonjakan beban kerja.",
    sumberReferensi: "Kisi-Kisi TKP Profesionalisme BKN"
  },
  {
    id: "TKP-037", subtes: "TKP", aspek: "Profesionalisme", topik: "Netralitas Aparatur Sipil Negara", kesulitan: "Sulit",
    soal: "Menjelang pelaksanaan pemilihan kepala daerah, seorang kerabat mengajak Anda menghadiri acara deklarasi salah satu pasangan calon dengan mengenakan pakaian bebas di luar jam kerja. Sikap profesional Anda sebagai aparatur negara adalah...",
    opsi: [
      "Menolak ajakan tersebut secara santun dan menjelaskan bahwa aparatur negara wajib menjaga netralitas baik di dalam maupun di luar jam kerja",
      "Ikut hadir di barisan belakang asalkan tidak memakai atribut instansi dan tidak mengunggah foto di media sosial",
      "Menghadiri acara tersebut untuk menghormati kerabat namun tidak ikut bertepuk tangan saat orasi politik",
      "Mengirimkan sumbangan dana kampanye sebagai ganti ketidakhadiran Anda di acara deklarasi",
      "Menolak dengan nada marah dan memutus hubungan silaturahmi dengan kerabat tersebut"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 1, 4],
    tips: "Netralitas ASN berlaku penuh (tidak menghadiri deklarasi/kampanye) dan disampaikan dengan komunikasi yang santun.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) mematuhi ketentuan netralitas ASN dalam UU Nomor 20 Tahun 2023 secara tegas dan beretika.",
    sumberReferensi: "UU Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara"
  },
  {
    id: "TKP-038", subtes: "TKP", aspek: "Profesionalisme", topik: "Disiplin Waktu & Komitmen Kehadiran", kesulitan: "Mudah",
    soal: "Anda dijadwalkan menjadi penyaji materi utama pada rapat koordinasi pukul 08.00 WIB. Pada pagi hari terjadi hujan deras yang berpotensi menimbulkan kemacetan lalu lintas. Tindakan antisipatif Anda adalah...",
    opsi: [
      "Berangkat jauh lebih awal dari jadwal biasanya serta memastikan salinan materi presentasi sudah dikirimkan terlebih dahulu kepada panitia rapat",
      "Berangkat pada jam seperti biasa dan mengirimkan pesan izin terlambat jika terjebak macet di jalan",
      "Meminta rapat diundur satu jam melalui grup percakapan tanpa persetujuan pimpinan rapat",
      "Meminta rekan lain menggantikan Anda menyampaikan materi karena rumah Anda cukup jauh dari kantor",
      "Tetap berangkat santai karena menganggap hujan deras merupakan alasan maklum jika datang terlambat"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Profesionalisme ditunjukkan melalui antisipasi risiko sebelum masalah terjadi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) mencerminkan disiplin tinggi, mitigasi risiko, dan tanggung jawab terhadap kelancaran agenda bersama.",
    sumberReferensi: "PP Nomor 94 Tahun 2021 tentang Disiplin Pegawai Negeri Sipil"
  },
  {
    id: "TKP-039", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Menyikapi Paham Anti-Pancasila di Lingkungan Kerja", kesulitan: "Mudah",
    soal: "Seorang rekan kerja baru sering menyampaikan pandangan bahwa sistem pemerintahan dan dasar negara Pancasila tidak perlu dipatuhi karena dianggap bertentangan dengan keyakinan kelompoknya. Sikap yang paling tepat Anda lakukan adalah...",
    opsi: [
      "Mengajak berdialog secara tenang untuk meluruskan bahwa Pancasila menjamin kebebasan beragama sekaligus menjadi konsensus bernegara, serta melaporkan indikasi radikalisme kepada unit pembinaan pegawai",
      "Mengucilkan rekan tersebut dari seluruh pergaulan kantor dan melarang rekan lain berbicara dengannya",
      "Membiarkan pandangannya berkembang bebas karena menganggap kebebasan berpendapat mencakup penolakan dasar negara",
      "Berdebat dengan nada emosional di depan umum hingga memicu pertengkaran terbuka di ruang kerja",
      "Ikut menyebarkan pemikirannya kepada rekan lain agar segera mendapat perhatian pimpinan"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Anti radikalisme bernilai 5: tegas mempertahankan Pancasila + edukasi dialogis + pelaporan melalui mekanisme resmi instansi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memadukan ketegasan ideologis, pendekatan dialogis yang bijak, serta pelaporan berjenjang sesuai tata kelola ASN.",
    sumberReferensi: "SKB 11 Menteri tentang Penanganan Radikalisme ASN"
  },
  {
    id: "TKP-040", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Konten Ekstremisme di Grup Percakapan Alumni", kesulitan: "Sedang",
    soal: "Di dalam grup percakapan alumni sekolah, seorang anggota rutin membagikan artikel dan video yang membenarkan tindakan kekerasan atas nama ideologi tertentu serta menghasut kebencian terhadap kelompok lain. Tindakan Anda adalah...",
    opsi: [
      "Menyampaikan peringatan secara objektif bahwa konten tersebut melanggar hukum dan memecah belah persatuan, meminta admin menghapusnya, serta melaporkannya melalui kanal pengaduan konten negatif resmi",
      "Langsung keluar dari grup tersebut tanpa berkomentar apa pun agar tidak terlibat",
      "Menyimpan video tersebut dan meneruskannya ke grup lain untuk menanyakan pendapat teman-teman",
      "Membalas dengan kata-kata kasar dan ancaman fisik terhadap pengirim konten tersebut",
      "Mendiamkan saja karena merasa tidak enak menegur teman lama satu almamater"
    ],
    kunci: 0, skorOpsi: [5, 3, 1, 2, 4],
    tips: "Jangan pasif membiarkan propaganda ekstremisme, namun jangan pula membalas dengan kekerasan/ujaran kebencian.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan sikap proaktif memutus penyebaran paham radikal melalui edukasi dan pelaporan resmi.",
    sumberReferensi: "Pedoman Pencegahan Radikalisme, BNPT"
  },
  {
    id: "TKP-041", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Penolakan Penghormatan Simbol Negara", kesulitan: "Sedang",
    soal: "Saat pelaksanaan upacara bendera hari besar nasional di instansi, Anda melihat seorang pegawai di barisan sebelah sengaja tidak mau menghormat kepada bendera Merah Putih dengan alasan keyakinan pribadi. Langkah Anda setelah upacara selesai adalah...",
    opsi: [
      "Mendekatinya secara persuasif untuk mengingatkan bahwa penghormatan bendera merupakan wujud kesetiaan warga negara terhadap simbol kedaulatan NKRI, serta menyampaikan hal tersebut kepada pembina kepegawaian",
      "Menegurnya dengan suara keras di tengah barisan saat upacara sedang berlangsung khidmat",
      "Merekam tindakannya diam-diam lalu mengunggahnya ke media sosial agar viral dan mendapat sanksi publik",
      "Menganggap hal tersebut sebagai hak asasi mutlak yang tidak perlu dipersoalkan oleh siapa pun",
      "Menghasut pegawai lain untuk memboikot seluruh pekerjaan yang melibatkan pegawai tersebut"
    ],
    kunci: 0, skorOpsi: [5, 2, 1, 3, 4],
    tips: "Jaga kekhidmatan upacara terlebih dahulu, lalu lakukan pendekatan persuasif dan pelaporan pembinaan internal.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menegakkan nilai kebangsaan dan penghormatan simbol negara sesuai UU Nomor 24 Tahun 2009 secara tertib dan pembinaan.",
    sumberReferensi: "UU Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara"
  },
  {
    id: "TKP-042", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Kegiatan Ekstrakurikuler/Kajian Tertutup yang Menyimpang", kesulitan: "Sulit",
    soal: "Sebagai mahasiswa tingkat akhir di kampus kedinasan, Anda diajak oleh sekelompok orang dari luar kampus untuk mengikuti kajian tertutup yang mengajarkan sikap eksklusif, mengafirkan sesama warga negara, dan menolak kepemimpinan sah pemerintah. Sikap Anda adalah...",
    opsi: [
      "Menolak ajakan tersebut dengan tegas, memutus komunikasi dengan jaringan tersebut, dan melaporkan aktivitas perekrutan itu kepada unit kemahasiswaan/pembina kampus agar mahasiswa lain terlindungi",
      "Menolak ajakan tersebut secara halus untuk diri sendiri namun membiarkan mereka merekrut mahasiswa tingkat pertama",
      "Ikut hadir beberapa kali karena merasa penasaran ingin mengetahui sejauh mana pemikiran mereka",
      "Menyetujui sebagian gagasan mereka selama tidak melibatkan tindakan kekerasan fisik secara langsung",
      "Menyebarkan identitas pengajak tersebut ke papan pengumuman kampus tanpa melapor ke pihak berwenang"
    ],
    kunci: 0, skorOpsi: [5, 3, 2, 1, 4],
    tips: "Bentengi diri dari perekrutan kelompok eksklusif/radikal dan lindungi lingkungan sekitar melalui laporan ke otoritas resmi.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menunjukkan ketahanan ideologis pribadi sekaligus tanggung jawab melindungi ekosistem pendidikan kedinasan.",
    sumberReferensi: "Kisi-Kisi TKP Anti Radikalisme BKN"
  },
  {
    id: "TKP-043", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Menjaga Toleransi di Tengah Isu Intoleransi", kesulitan: "Mudah",
    soal: "Terjadi ketegangan di suatu lingkungan masyarakat akibat penolakan pendirian rumah ibadah kelompok minoritas yang sebenarnya telah mengantongi izin resmi pemerintah. Pandangan Anda terhadap peristiwa tersebut adalah...",
    opsi: [
      "Mendukung penyelesaian melalui dialog lintas tokoh masyarakat dan penegakan aturan hukum agar hak konstitusional warga negara beribadah tetap terlindungi",
      "Mendukung penolakan tersebut demi menjaga kenyamanan kelompok mayoritas di wilayah itu",
      "Menganggap negara tidak perlu campur tangan karena urusan tempat ibadah sepenuhnya urusan warga setempat",
      "Menyarankan kelompok minoritas tersebut menyembunyikan identitas keyakinannya agar tidak memicu masalah",
      "Membenarkan tindakan perusakan fasilitas sebagai bentuk ekspresi aspirasi masyarakat"
    ],
    kunci: 0, skorOpsi: [5, 2, 3, 4, 1],
    tips: "Konstitusi menjamin hak beribadah setiap warga negara (Pasal 29 ayat 2 UUD 1945) dan melarang tindakan main hakim sendiri.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) menjunjung tinggi supremasi hukum, moderasi beragama, dan hak konstitusional seluruh warga negara.",
    sumberReferensi: "UUD NRI Tahun 1945 Pasal 28E & Pasal 29"
  },
  {
    id: "TKP-044", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Literasi Kebangsaan untuk Menangkal Ujaran Kebencian", kesulitan: "Sedang",
    soal: "Anda diminta menjadi panitia kegiatan penguatan karakter bagi pegawai baru. Untuk mencegah masuknya paham intoleransi dan radikalisme, konsep kegiatan paling berdampak yang Anda usulkan adalah...",
    opsi: [
      "Menyelenggarakan lokakarya wawasan kebangsaan berbasis studi kasus nyata, literasi digital anti-hoaks, serta diskusi lintas budaya yang partisipatif",
      "Membagikan buku teks sejarah setebal 500 halaman untuk dibaca masing-masing tanpa sesi diskusi",
      "Mewajibkan seluruh peserta menghafal teks pidato tanpa membahas penerapannya dalam menghadapi ancaman hoaks masa kini",
      "Melakukan pemeriksaan ponsel pribadi seluruh pegawai baru tanpa dasar aturan dan surat tugas",
      "Menyerahkan seluruh materi pembinaan kepada narasumber eksternal tanpa menyelaraskannya dengan nilai dasar ASN"
    ],
    kunci: 0, skorOpsi: [5, 3, 4, 1, 2],
    tips: "Pencegahan radikalisme paling efektif melalui edukasi partisipatif, penguatan moderasi, dan literasi digital.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) membangun daya tangkal ideologis dan digital pegawai baru secara konstruktif dan sesuai koridor hukum.",
    sumberReferensi: "Kisi-Kisi TKP Anti Radikalisme BKN"
  },
  {
    id: "TKP-045", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Prinsip Moderasi & Kesetiaan pada Konsensus Nasional", kesulitan: "Sulit",
    soal: "Dalam suatu diskusi publik, seseorang berpendapat bahwa konsep Negara Kesatuan Republik Indonesia sudah usang dan harus diganti dengan sistem negara berdasarkan satu golongan tertentu demi ketertiban. Sikap yang mencerminkan integritas kebangsaan Anda adalah...",
    opsi: [
      "Menegaskan secara argumentatif bahwa NKRI dan Pancasila adalah konsensus final yang terbukti menjaga keutuhan bangsa majemuk, serta menolak segala upaya penggantian dasar negara",
      "Menyetujui pendapat tersebut secara sebagian karena merasa sistem saat ini memang masih memiliki banyak kekurangan teknis",
      "Menghindari diskusi kebangsaan agar tidak perlu menyatakan sikap di hadapan banyak orang",
      "Membalas pendapat tersebut dengan mencela latar belakang golongan pembicara",
      "Mengusulkan diadakannya referendum untuk mengubah bentuk negara kesatuan"
    ],
    kunci: 0, skorOpsi: [5, 2, 4, 3, 1],
    tips: "Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika adalah konsensus dasar yang tidak dapat ditawar oleh aparatur negara.",
    pembahasan: "Pilihan berskor tertinggi (5 poin) memperlihatkan komitmen tegas menjaga empat konsensus dasar bernegara dengan argumen yang rasional dan bermartabat.",
    sumberReferensi: "Ketetapan MPR & Empat Pilar Kehidupan Berbangsa dan Bernegara"
  },

  // -------------------- TPA (15 SOAL: TPA-001 s.d. TPA-015) --------------------
  {
    id: "TPA-001", subtes: "TPA", aspek: "TPA Verbal - Sinonim/Antonim", topik: "Kosakata Akademik", kesulitan: "Sedang",
    soal: "Kata 'BONAFIDE' memiliki makna yang paling berdekatan dengan...",
    opsi: ["Dapat dipercaya", "Berukuran besar", "Bersifat sementara", "Tidak teratur", "Berbiaya tinggi"],
    kunci: 0,
    tips: "Bonafide berasal dari bahasa Latin 'bona fide' yang berarti dengan iktikad baik / jujur / dapat dipercaya.",
    pembahasan: "Dalam KBBI, bonafide berarti dapat dipercaya dengan baik (tentang perusahaan, orang, dan sebagainya).",
    sumberReferensi: "KBBI VI & Modul TPA PKN STAN"
  },
  {
    id: "TPA-002", subtes: "TPA", aspek: "TPA Verbal - Sinonim/Antonim", topik: "Antonim Kata", kesulitan: "Sedang",
    soal: "Lawan kata (antonim) dari 'PROGRESIF' adalah...",
    opsi: ["Regresif", "Dinamis", "Agresif", "Kreatif", "Inovatif"],
    kunci: 0,
    tips: "Progresif = ke arah kemajuan; Regresif = bersifat mundur / kembali ke belakang.",
    pembahasan: "Progresif bermakna mengarah pada kemajuan atau peningkatan, sedangkan antonimnya adalah regresif (mengalami kemunduran).",
    sumberReferensi: "KBBI VI & Modul TPA PKN STAN"
  },
  {
    id: "TPA-003", subtes: "TPA", aspek: "TPA Verbal - Analogi", topik: "Analogi Ganda", kesulitan: "Sulit",
    soal: "FISKAL : PAJAK = MONETER : ...",
    opsi: ["Suku Bunga", "Belanja Negara", "Bea Cukai", "Penerimaan Bukan Pajak", "Subsidi Energi"],
    kunci: 0,
    tips: "Instrumen kebijakan fiskal = pajak & belanja pemerintah; Instrumen kebijakan moneter (Bank Sentral) = suku bunga & jumlah uang beredar.",
    pembahasan: "Pajak merupakan instrumen utama kebijakan fiskal, sebagaimana suku bunga acuan merupakan instrumen utama kebijakan moneter.",
    sumberReferensi: "Ilmu Ekonomi Makro & TPA Verbal"
  },
  {
    id: "TPA-004", subtes: "TPA", aspek: "TPA Kuantitatif - Aljabar", topik: "Persamaan Kuadrat & Nilai Ekspresi", kesulitan: "Sulit",
    soal: "Jika x + 1/x = 5, maka nilai dari x² + 1/x² adalah...",
    opsi: ["23", "25", "27", "21", "19"],
    kunci: 0,
    tips: "Kuadratkan kedua ruas: (x + 1/x)² = x² + 2 + 1/x² = 25, lalu kurangi 2.",
    pembahasan: "(x + 1/x)² = 5² => x² + 2(x)(1/x) + 1/x² = 25 => x² + 1/x² = 25 - 2 = 23.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-005", subtes: "TPA", aspek: "TPA Kuantitatif - Statistika", topik: "Rata-Rata Gabungan", kesulitan: "Sedang",
    soal: "Rata-rata nilai ujian 20 mahasiswa kelas A adalah 78, sedangkan rata-rata nilai 30 mahasiswa kelas B adalah 83. Rata-rata nilai gabungan kedua kelas tersebut adalah...",
    opsi: ["81", "80,5", "81,5", "80", "82"],
    kunci: 0,
    tips: "Gunakan bobot perbandingan jumlah siswa 20 : 30 = 2 : 3 agar hitungan jauh lebih kecil!",
    pembahasan: "Rata-rata gabungan = (2×78 + 3×83) / (2 + 3) = (156 + 249) / 5 = 405 / 5 = 81.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-006", subtes: "TPA", aspek: "TPA Kuantitatif - Peluang", topik: "Kombinasi & Peluang", kesulitan: "Sulit",
    soal: "Dari 6 calon auditor pria dan 4 calon auditor wanita akan dipilih tim beranggotakan 3 orang secara acak. Peluang terpilihnya tepat 2 pria dan 1 wanita adalah...",
    opsi: ["1/2", "3/5", "2/5", "1/3", "3/10"],
    kunci: 0,
    tips: "Hitung [C(6,2) × C(4,1)] / C(10,3).",
    pembahasan: "C(6,2) = 15, C(4,1) = 4, total cara terpilih = 15 × 4 = 60. Ruang sampel C(10,3) = (10 × 9 × 8) / 6 = 120. Peluang = 60/120 = 1/2.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-007", subtes: "TPA", aspek: "TPA Kuantitatif - Geometri", topik: "Perubahan Luas Lingkaran", kesulitan: "Sedang",
    soal: "Jika jari-jari sebuah lingkaran diperpanjang sebesar 20%, maka luas lingkaran tersebut akan bertambah sebesar...",
    opsi: ["44%", "20%", "40%", "24%", "36%"],
    kunci: 0,
    tips: "Luas sebanding dengan r²: (1,2)² = 1,44, artinya naik 44%.",
    pembahasan: "L_baru = π (1,2r)² = 1,44 π r², sehingga luas bertambah 44%.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-008", subtes: "TPA", aspek: "TPA Kuantitatif - Barisan", topik: "Deret Pecahan & Campuran", kesulitan: "Sulit",
    soal: "1/2, 3/4, 5/8, 7/16, 9/32, ...",
    opsi: ["11/64", "11/36", "10/64", "13/64", "11/48"],
    kunci: 0,
    tips: "Pecah pembilang (bilangan ganjil: 1, 3, 5, 7, 9, 11) dan penyebut (pangkat 2: 2, 4, 8, 16, 32, 64).",
    pembahasan: "Pembilang bertambah +2 (9 + 2 = 11) dan penyebut dikali 2 (32 × 2 = 64), sehingga suku berikutnya adalah 11/64.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-009", subtes: "TPA", aspek: "TPA Penalaran - Logis", topik: "Ekuivalensi Kontraposisi", kesulitan: "Sedang",
    soal: "Pernyataan 'Jika anggaran disetujui dan kas tersedia, maka proyek segera dimulai' ekuivalen dengan pernyataan...",
    opsi: [
      "Jika proyek tidak segera dimulai, maka anggaran tidak disetujui atau kas tidak tersedia",
      "Jika proyek tidak segera dimulai, maka anggaran tidak disetujui dan kas tidak tersedia",
      "Jika anggaran tidak disetujui atau kas tidak tersedia, maka proyek tidak segera dimulai",
      "Anggaran disetujui dan kas tersedia, tetapi proyek tidak segera dimulai",
      "Proyek segera dimulai meskipun anggaran tidak disetujui"
    ],
    kunci: 0,
    tips: "Kontraposisi (p ∧ q) => r adalah ~r => (~p ∨ ~q) (perhatikan 'dan' berubah menjadi 'atau' oleh Hukum De Morgan).",
    pembahasan: "Berdasarkan ekuivalensi implikasi dan Hukum De Morgan, ingkaran dari (p ∧ q) adalah (~p ∨ ~q), sehingga kontraposisinya adalah jika proyek tidak segera dimulai, maka anggaran tidak disetujui atau kas tidak tersedia.",
    sumberReferensi: "Logika Matematika & TPA Penalaran"
  },
  {
    id: "TPA-010", subtes: "TPA", aspek: "TPA Penalaran - Analitis", topik: "Kombinasi Jadwal Kuliah", kesulitan: "Sulit",
    soal: "Empat mata kuliah (Akuntansi, Pajak, Hukum Keuangan, Statistik) dijadwalkan pada sesi 1, 2, 3, dan 4. Pajak harus diajarkan sebelum Akuntansi. Hukum Keuangan tidak boleh berada di sesi 1 maupun sesi 4. Jika Statistik berada di sesi 1, maka mata kuliah yang berada di sesi 4 adalah...",
    opsi: ["Akuntansi", "Pajak", "Hukum Keuangan", "Statistik", "Pajak atau Hukum Keuangan"],
    kunci: 0,
    tips: "Sesi 1 = Statistik. Sesi tersisa: 2, 3, 4. Hukum Keuangan hanya boleh di 2 atau 3, dan Pajak harus sebelum Akuntansi -> Pajak(2/3), Hukum(2/3), Akuntansi pasti di sesi 4!",
    pembahasan: "Dengan Statistik di sesi 1, dua tempat antara Pajak dan Hukum Keuangan mengisi sesi 2 dan 3, sehingga Akuntansi wajib menempati sesi 4 agar berada setelah Pajak.",
    sumberReferensi: "Modul TPA Penalaran Analitis"
  },
  {
    id: "TPA-011", subtes: "TPA", aspek: "TPA Kuantitatif - Aritmatika", topik: "Himpunan & Diagram Venn", kesulitan: "Sedang",
    soal: "Dari 50 mahasiswa peserta bimbingan belajar, 32 orang menyukai materi TIU, 27 orang menyukai materi TWK, dan 6 orang tidak menyukai keduanya. Banyak mahasiswa yang menyukai kedua materi tersebut adalah...",
    opsi: ["15 orang", "9 orang", "12 orang", "18 orang", "21 orang"],
    kunci: 0,
    tips: "Total = (A + B - Irisan) + Luar => 50 = (32 + 27 - x) + 6.",
    pembahasan: "50 = 32 + 27 - x + 6 => 50 = 65 - x => x = 15 orang.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-012", subtes: "TPA", aspek: "TPA Kuantitatif - Eksponen", topik: "Persamaan Eksponen", kesulitan: "Sedang",
    soal: "Jika 3^(2x - 1) = 243, maka nilai dari 4x + 3 adalah...",
    opsi: ["15", "12", "11", "17", "13"],
    kunci: 0,
    tips: "Ingat 243 = 3^5, sehingga 2x - 1 = 5.",
    pembahasan: "3^(2x - 1) = 3^5 => 2x - 1 = 5 => 2x = 6 => x = 3. Maka 4(3) + 3 = 15.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-013", subtes: "TPA", aspek: "TPA Kuantitatif - Bunga & Keuangan", topik: "Bunga Tunggal Perbankan", kesulitan: "Mudah",
    soal: "Modal sebesar Rp4.000.000,00 disimpan di bank dengan suku bunga tunggal 6% per tahun. Besar bunga yang diperoleh setelah 8 bulan adalah...",
    opsi: ["Rp160.000,00", "Rp240.000,00", "Rp180.000,00", "Rp120.000,00", "Rp200.000,00"],
    kunci: 0,
    tips: "Bunga = (8/12) × 6% × 4.000.000 = 4% × 4.000.000.",
    pembahasan: "B = (8/12) × (6/100) × 4.000.000 = (4/100) × 4.000.000 = Rp160.000,00.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },
  {
    id: "TPA-014", subtes: "TPA", aspek: "TPA Verbal - Wacana", topik: "Penarikan Simpulan Bacaan", kesulitan: "Sedang",
    soal: "Sebagian besar penerima beasiswa ikatan dinas wajib menandatangani perjanjian penempatan di seluruh wilayah Indonesia. Semua lulusan program studi kebendaharaan negara merupakan penerima beasiswa ikatan dinas. Simpulan yang tepat adalah...",
    opsi: [
      "Sebagian besar lulusan program studi kebendaharaan negara wajib menandatangani perjanjian penempatan di seluruh wilayah Indonesia",
      "Tidak ada lulusan program studi kebendaharaan negara yang ditempatkan di luar pulau",
      "Semua penerima beasiswa ikatan dinas berasal dari program studi kebendaharaan negara",
      "Sebagian lulusan program studi kebendaharaan negara bukan penerima beasiswa",
      "Semua lulusan program studi kebendaharaan negara bebas memilih lokasi kerja sendiri"
    ],
    kunci: 0,
    tips: "Semua A adalah B, dan sebagian besar B bersifat C -> sebagian besar A bersifat C.",
    pembahasan: "Karena seluruh lulusan kebendaharaan negara adalah penerima beasiswa ikatan dinas, karakteristik mayoritas dari kelompok beasiswa berlaku pula pada kelompok lulusan tersebut.",
    sumberReferensi: "Modul TPA Verbal PKN STAN"
  },
  {
    id: "TPA-015", subtes: "TPA", aspek: "TPA Kuantitatif - Perbandingan", topik: "Kecepatan Rata-Rata Pulang Pergi", kesulitan: "Sulit",
    soal: "Seorang pegawai menempuh perjalanan berangkat kerja sejauh 30 km dengan kecepatan 60 km/jam, kemudian pulang melalui rute yang sama dengan kecepatan 40 km/jam. Kecepatan rata-rata seluruh perjalanan pulang-pergi tersebut adalah...",
    opsi: ["48 km/jam", "50 km/jam", "45 km/jam", "52 km/jam", "46 km/jam"],
    kunci: 0,
    tips: "Jangan dirata-rata biasa (60+40)/2 = 50! Gunakan rata-rata harmonik: (2 × v1 × v2) / (v1 + v2).",
    pembahasan: "v_rata = (2 × 60 × 40) / (60 + 40) = 4800 / 100 = 48 km/jam.",
    sumberReferensi: "Modul TPA Kuantitatif PKN STAN"
  },

  // -------------------- TBI (15 SOAL: TBI-001 s.d. TBI-015) --------------------
  {
    id: "TBI-001", subtes: "TBI", aspek: "TBI - Structure", topik: "Conditional Sentence Type 3", kesulitan: "Sedang",
    soal: "Had the central bank raised the benchmark interest rate earlier, the currency depreciation ______ so sharply.",
    opsi: [
      "would not have occurred",
      "will not occur",
      "would not occur",
      "had not occurred",
      "did not occur"
    ],
    kunci: 0,
    tips: "'Had + S + V3' adalah inversi Conditional Type 3 (past unreal), sehingga main clause wajib memakai 'would + have + V3'.",
    pembahasan: "Inversi 'Had the central bank raised...' setara dengan 'If the central bank had raised...' (Conditional Type 3), sehingga klausa utamanya membutuhkan 'would not have occurred'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-002", subtes: "TBI", aspek: "TBI - Structure", topik: "Subject-Verb Agreement (Concord)", kesulitan: "Mudah",
    soal: "The comprehensive report on annual fiscal revenues and regional transfers ______ submitted to the parliament yesterday.",
    opsi: [
      "was",
      "were",
      "have been",
      "are",
      "had"
    ],
    kunci: 0,
    tips: "Subjek inti adalah 'The comprehensive report' (tunggal), sedangkan 'on annual fiscal revenues...' hanyalah frasa preposisi penjelas.",
    pembahasan: "Karena inti subjek berbentuk tunggal ('report') dan penanda waktunya lampau ('yesterday'), kata kerja pasif yang tepat adalah 'was'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-003", subtes: "TBI", aspek: "TBI - Structure", topik: "Subjunctive Mood", kesulitan: "Sulit",
    soal: "The audit committee recommended that the procurement division ______ all vendor contracts before the end of the quarter.",
    opsi: [
      "review",
      "reviews",
      "reviewed",
      "is reviewing",
      "has reviewed"
    ],
    kunci: 0,
    tips: "Setelah kata kerja mendesak/menyarankan ('recommend/insist/require + that'), gunakan bare infinitive (V1 tanpa -s/-ed).",
    pembahasan: "Konstruksi subjunctive setelah 'recommended that' menuntut bentuk kata kerja dasar (bare infinitive) 'review' tanpa imbuhan '-s' atau '-ed'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-004", subtes: "TBI", aspek: "TBI - Structure", topik: "Negative Inversion", kesulitan: "Sulit",
    soal: "Not only ______ the tax reporting process, but the new digital platform also reduces administrative compliance costs.",
    opsi: [
      "does it simplify",
      "it simplifies",
      "it does simplify",
      "simplifies it",
      "is it simplify"
    ],
    kunci: 0,
    tips: "Jika kalimat diawali ekspresi negatif seperti 'Not only', susunan setelahnya wajib diinversi (Auxiliary + Subject + V1).",
    pembahasan: "Ekspresi negatif 'Not only' di awal kalimat memicu inversi subjek dan kata kerja bantu dalam Simple Present Tense: 'does it simplify'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-005", subtes: "TBI", aspek: "TBI - Structure", topik: "Parallel Structure", kesulitan: "Mudah",
    soal: "Effective public financial management requires transparency, accountability, and ______ in budget execution.",
    opsi: [
      "efficiency",
      "efficient",
      "efficiently",
      "to be efficient",
      "being efficiently"
    ],
    kunci: 0,
    tips: "Perhatikan kesetaraan kelas kata: 'transparency' (noun), 'accountability' (noun), maka yang ketiga juga harus noun ('efficiency').",
    pembahasan: "Struktur paralel menuntut bentuk gramatikal yang sama pada unsur-unsur yang dihubungkan konjungsi 'and', yaitu kata benda 'efficiency'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-006", subtes: "TBI", aspek: "TBI - Structure", topik: "Participial Phrase (Reduced Clause)", kesulitan: "Sedang",
    soal: "______ under strict international accounting standards, the financial statements gained strong confidence from global investors.",
    opsi: [
      "Prepared",
      "Preparing",
      "Having prepared",
      "To prepare",
      "Prepares"
    ],
    kunci: 0,
    tips: "Laporan keuangan 'disusun' (makna pasif), maka gunakan Past Participle (V3) di awal kalimat.",
    pembahasan: "Subjek klausa utama adalah 'the financial statements' yang menerima tindakan (disusun), sehingga bentuk reduksi pasif yang tepat adalah 'Prepared'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-007", subtes: "TBI", aspek: "TBI - Structure", topik: "Conjunctions: Despite vs Although", kesulitan: "Mudah",
    soal: "______ global economic headwinds, domestic tax revenue grew steadily throughout the fiscal year.",
    opsi: [
      "Despite",
      "Although",
      "Even though",
      "Whereas",
      "However"
    ],
    kunci: 0,
    tips: "'global economic headwinds' adalah frasa benda (noun phrase), bukan klausa berpredikat, sehingga gunakan preposisi 'Despite'.",
    pembahasan: "'Despite' diikuti oleh noun phrase ('global economic headwinds'), sedangkan 'although/even though/whereas' harus diikuti klausa (Subjek + Predikat).",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-008", subtes: "TBI", aspek: "TBI - Structure", topik: "Causative Verbs", kesulitan: "Sedang",
    soal: "The director had the junior analysts ______ the macroeconomic projections before the ministerial briefing.",
    opsi: [
      "recalculate",
      "to recalculate",
      "recalculated",
      "recalculating",
      "recalculates"
    ],
    kunci: 0,
    tips: "Causative aktif 'have + orang + V1 (bare infinitive)', berbeda dengan 'get + orang + to V1'.",
    pembahasan: "Pola causative aktif dengan 'had' diikuti objek pelaku ('the junior analysts') memerlukan bare infinitive 'recalculate'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-009", subtes: "TBI", aspek: "TBI - Structure", topik: "Relative Pronouns", kesulitan: "Sedang",
    soal: "The municipality ______ infrastructure bonds were oversubscribed last month plans to build two new water treatment facilities.",
    opsi: [
      "whose",
      "which",
      "whom",
      "who",
      "where"
    ],
    kunci: 0,
    tips: "Menunjukkan kepemilikan ('obligasi infrastruktur milik pemerintah kota tersebut') -> gunakan 'whose'.",
    pembahasan: "'Whose' digunakan sebagai relative pronoun posesif yang menghubungkan 'the municipality' dengan 'infrastructure bonds'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-010", subtes: "TBI", aspek: "TBI - Structure", topik: "Past Perfect vs Simple Past", kesulitan: "Mudah",
    soal: "By the time the external auditors arrived at the regional office, the accounting staff ______ all supporting vouchers.",
    opsi: [
      "had organized",
      "has organized",
      "will organize",
      "is organizing",
      "organizes"
    ],
    kunci: 0,
    tips: "'By the time + Simple Past' berpasangan dengan Past Perfect ('had + V3') untuk aksi yang selesai lebih dulu di masa lampau.",
    pembahasan: "Peristiwa penyusunan bukti terjadi sebelum auditor tiba di masa lampau, sehingga menggunakan Past Perfect 'had organized'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-011", subtes: "TBI", aspek: "TBI - Written Expression", topik: "Error Identification (Comparison)", kesulitan: "Sedang",
    soal: "Identify the incorrect part in the sentence: 'The newly implemented customs clearance system is much more faster than the previous manual procedure.'",
    opsi: [
      "more faster",
      "newly implemented",
      "customs clearance",
      "than",
      "manual procedure"
    ],
    kunci: 0,
    tips: "Double comparative tidak diperbolehkan: 'fast' cukup menjadi 'faster', tidak perlu ditambah 'more'.",
    pembahasan: "Kata sifat satu suku kata 'fast' membentuk komparatif menjadi 'faster', sehingga penambahan 'more' pada 'more faster' adalah kesalahan gramatikal.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-012", subtes: "TBI", aspek: "TBI - Written Expression", topik: "Error Identification (Uncountable Nouns)", kesulitan: "Sulit",
    soal: "Identify the incorrect part in the sentence: 'Several valuable equipments were purchased using the capital expenditure budget allocated for laboratory modernization.'",
    opsi: [
      "equipments",
      "valuable",
      "were purchased",
      "allocated",
      "modernization"
    ],
    kunci: 0,
    tips: "'Equipment' adalah uncountable noun (tidak pernah memakai akhiran -s).",
    pembahasan: "Kata 'equipment' termasuk uncountable noun dalam bahasa Inggris sehingga tidak memiliki bentuk jamak 'equipments'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-013", subtes: "TBI", aspek: "TBI - Reading Comprehension", topik: "Main Idea & Inference", kesulitan: "Sedang",
    soal: "Read the excerpt: 'Green bonds have emerged as a vital instrument for sovereign governments seeking to finance climate-resilient infrastructure. Unlike conventional debt instruments, proceeds from green bonds are strictly earmarked for environmentally sustainable projects and are subject to transparent impact reporting.' What distinguishes green bonds from conventional debt instruments?",
    opsi: [
      "Their funds are exclusively dedicated to eco-friendly projects with transparent reporting",
      "They offer guaranteed tax exemptions for all corporate bondholders",
      "They do not require repayment of principal upon maturity",
      "They can only be issued by private commercial banks",
      "They carry zero financial risk during economic recessions"
    ],
    kunci: 0,
    tips: "Cari kata kunci pembanding 'Unlike conventional debt instruments' di kalimat kedua.",
    pembahasan: "Teks secara eksplisit menyatakan bahwa dana green bonds dialokasikan khusus (earmarked) untuk proyek berkelanjutan lingkungan dengan pelaporan dampak yang transparan.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-014", subtes: "TBI", aspek: "TBI - Reading Comprehension", topik: "Vocabulary in Context", kesulitan: "Mudah",
    soal: "In the excerpt above ('...proceeds from green bonds are strictly earmarked for environmentally sustainable projects...'), the word 'earmarked' is closest in meaning to...",
    opsi: [
      "designated",
      "abandoned",
      "borrowed",
      "postponed",
      "taxed"
    ],
    kunci: 0,
    tips: "'Earmarked for' dalam konteks anggaran berarti dialokasikan / diperuntukkan secara khusus ('designated').",
    pembahasan: "Dalam terminologi keuangan publik, 'earmarked' berarti ditetapkan atau diperuntukkan secara khusus ('designated') bagi tujuan tertentu.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },
  {
    id: "TBI-015", subtes: "TBI", aspek: "TBI - Structure", topik: "Correlative Conjunctions", kesulitan: "Sulit",
    soal: "Neither the regional treasury head nor the budget officers ______ aware of the sudden revision in the disbursement schedule.",
    opsi: [
      "were",
      "was",
      "is",
      "has been",
      "be"
    ],
    kunci: 0,
    tips: "Pada pasangan 'Neither A nor B', kata kerja mengikuti subjek yang paling dekat dengannya ('the budget officers' = jamak).",
    pembahasan: "Aturan proximity pada 'Neither... nor...' menyelaraskan kata kerja dengan subjek terdekat setelah 'nor', yaitu 'the budget officers' (jamak), sehingga digunakan 'were'.",
    sumberReferensi: "Modul Tes Bahasa Inggris (TBI) PKN STAN"
  },

  // ==================== ADAPTASI LATIHAN POLA KLASIK SPMB PKN STAN 1999-2008 (60 SOAL) ====================
  {"id": "ARSIP-TWK-001", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Ejaan & Kata Baku (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Penulisan kata baku yang seluruhnya benar sesuai kaidah Bahasa Indonesia (EYD/KBBI) adalah...", "opsi": ["standardisasi, kuitansi, frekuensi", "standarisasi, kwitansi, frekuensi", "standardisasi, kwitansi, frekuensi", "standarrisasi, kuitansi, frekuensi", "standarisasi, kuitansi, frekwensi"], "kunci": 0, "tips": "Ingat akhiran '-isasi' dari 'standard' menjadi 'standardisasi', 'kwitansi' -> 'kuitansi', 'frekwensi' -> 'frekuensi'.", "pembahasan": "Sesuai KBBI dan EYD, penulisan yang baku adalah standardisasi (dari kata dasar standar + -isasi diserap dari standardization), kuitansi (bukan kwitansi), dan frekuensi (bukan frekwensi).", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (Bahasa Indonesia No. 137)", "isArchive": true},
  {"id": "ARSIP-TWK-002", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Peluluhan Imbuhan meN- (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Bentuk kata berimbuhan yang benar sesuai kaidah peluluhan fonem k-p-t-s dalam Bahasa Indonesia adalah...", "opsi": ["mengesampingkan dan mengetengahkan", "mengkesampingkan dan mengketengahkan", "mengsampingkan dan mengtengahkan", "mengenyampingkan dan mengenengahkan", "mengekesampingkan dan mengeketengahkan"], "kunci": 0, "tips": "Kata dasar gabungan 'ke samping' dan 'ke tengah' mendapat konfiks meN-...-kan: huruf 'k' pada 'ke' luluh menjadi 'mengesampingkan' dan 'mengetengahkan'.", "pembahasan": "Apabila gabungan kata 'ke samping' dan 'ke tengah' mendapat awalan meN- dan akhiran -kan, penulisannya dirangkai dan huruf 'k' luluh sehingga menjadi mengesampingkan dan mengetengahkan.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (Bahasa Indonesia No. 136)", "isArchive": true},
  {"id": "ARSIP-TWK-003", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Penulisan Kata Depan & Kata Baku (USM STAN 2008)", "kesulitan": "Mudah", "soal": "Manakah kalimat berikut yang penulisannya benar sesuai kaidah ejaan Bahasa Indonesia?", "opsi": ["Orang-orang di kota besar tampak mulai merasa asing di tengah masyarakatnya sendiri.", "Orang-orang dikota besar nampak mulai merasa asing di tengah masyarakatnya sendiri.", "Orang-orang dikota besar tampak mulai merasa asing di tengah masyarakatnya sendiri.", "Orang-orang di kota besar nampak mulai merasa asing di tengah masyarakatnya sendiri.", "Orang-orang di kota besar tampak mulai merasa asing ditengah masyarakatnya sendiri."], "kunci": 0, "tips": "Kata depan 'di' penunjuk tempat ditulis terpisah ('di kota', 'di tengah'), dan bentuk baku adalah 'tampak' (bukan 'nampak').", "pembahasan": "Kata depan 'di' harus dipisah dari kata tempat ('di kota', 'di tengah'), sedangkan kata baku dalam KBBI adalah 'tampak', bukan 'nampak'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (Bahasa Indonesia No. 139)", "isArchive": true},
  {"id": "ARSIP-TWK-004", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Penulisan Gelar Akademik (USM STAN 2007)", "kesulitan": "Mudah", "soal": "Manakah penulisan nama dan gelar akademik berikut yang paling tepat sesuai EYD?", "opsi": ["Prof. Dr. Agung Basuki, S.E., Ak., M.A.", "Prof. DR. Agung Basuki, SE., Ak., MA.", "Prof. Dr. Agung Basuki, SE., Ak., MA.", "Prof. DR. Agung Basuki, S.E., Ak., M.A.", "Prof Dr. Agung Basuki, S.E, Ak, M.A."], "kunci": 0, "tips": "Gelar Doktor ditulis 'Dr.' (bukan DR.), setiap singkatan huruf gelar diakhiri titik ('S.E.', 'M.A.'), dan dipisah koma dari nama.", "pembahasan": "Penulisan gelar yang benar: 'Prof.' (Profesor), 'Dr.' (Doktor, huruf r kecil), tanda koma setelah nama, diikuti 'S.E., Ak., M.A.' dengan titik pada tiap huruf singkatan.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (Bahasa Indonesia No. 123)", "isArchive": true},
  {"id": "ARSIP-TWK-005", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Kata Baku Serapan (USM STAN 2006)", "kesulitan": "Mudah", "soal": "Deretan kata berikut yang seluruhnya merupakan kata baku dalam Bahasa Indonesia adalah...", "opsi": ["kiblat, izin, zaman, sekadar", "qiblat, ijin, jaman, sekedar", "kiblat, izin, jaman, sekadar", "qiblat, izin, jaman, sekedar", "kiblat, ijin, zaman, sekedar"], "kunci": 0, "tips": "Hafalkan bentuk baku langganan STAN: izin (bukan ijin), zaman (bukan jaman), sekadar (bukan sekedar), kiblat (bukan qiblat).", "pembahasan": "Berdasarkan KBBI, bentuk kata baku yang tepat adalah kiblat, izin, zaman, dan sekadar.", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (Bahasa Indonesia No. 129)", "isArchive": true},
  {"id": "ARSIP-TWK-006", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Kata Baku (USM STAN 2005)", "kesulitan": "Sedang", "soal": "Deretan kata berikut yang seluruhnya baku sesuai KBBI adalah...", "opsi": ["asas, konkret, karisma, khazanah", "azas, kongkret, karisma, khazanah", "asas, konkret, kharisma, khasanah", "azas, kongkrit, karisma, khazanah", "asas, kongkret, kharisma, khazanah"], "kunci": 0, "tips": "Ingat: 'asas' (bukan azas), 'konkret' (bukan kongkret/kongkrit), 'karisma' (tanpa h), 'khazanah' (dengan z).", "pembahasan": "Bentuk baku dalam KBBI adalah asas, konkret, karisma, dan khazanah.", "sumberReferensi": "Arsip Soal USM PKN STAN 2005 (Bahasa Indonesia No. 130)", "isArchive": true},
  {"id": "ARSIP-TWK-007", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Kalimat Efektif Konjungsi (USM STAN 2004)", "kesulitan": "Sedang", "soal": "Manakah kalimat majemuk bertingkat berikut yang paling efektif sesuai kaidah Bahasa Indonesia?", "opsi": ["Walaupun manajemen perbankan sudah diatur sedemikian rupa, tetap saja terjadi berbagai kebocoran.", "Walaupun manajemen perbankan sudah diatur sedemikian rupa, namun tetap saja terjadi kebocoran.", "Walaupun manajemen perbankan sudah diatur sedemikian rupa, tetapi tetap saja terjadi berbagai kebocoran.", "Walaupun manajemen perbankan sudah diatur sedemikian rupa, akan tetapi tetap saja terjadi berbagai kebocoran.", "Meskipun manajemen perbankan sudah diatur sedemikian rupa, namun tetap saja terjadi kebocoran."], "kunci": 0, "tips": "Jangan pernah memakai dua konjungsi pertentangan sekaligus ('Walaupun..., namun/tetapi...'). Cukup satu di depan.", "pembahasan": "Kalimat efektif tidak boleh menggunakan konjungsi ganda ('walaupun' tidak boleh diikuti 'namun', 'tetapi', atau 'akan tetapi').", "sumberReferensi": "Arsip Soal USM PKN STAN 2004 (Bahasa Indonesia No. 134)", "isArchive": true},
  {"id": "ARSIP-TWK-008", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Pelaksana Tugas Kepresidenan (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Berdasarkan Pasal 8 ayat (3) UUD NRI Tahun 1945, jika Presiden dan Wakil Presiden mangkat, berhenti, diberhentikan, atau tidak dapat melakukan kewajibannya dalam masa jabatannya secara bersamaan, pelaksana tugas kepresidenan dipegang oleh...", "opsi": ["Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama", "Ketua Dewan Perwakilan Rakyat dan Ketua Majelis Permusyawaratan Rakyat", "Ketua Mahkamah Agung dan Ketua Mahkamah Konstitusi", "Menteri Koordinator Bidang Politik, Hukum, dan Keamanan", "Ketua Majelis Permusyawaratan Rakyat hingga terpilih Presiden baru"], "kunci": 0, "tips": "Triumvirat konstitusional Pasal 8 ayat (3): Menlu + Mendagri + Menhan.", "pembahasan": "Pasal 8 ayat (3) UUD NRI Tahun 1945 menetapkan bahwa pelaksana tugas kepresidenan secara bersama-sama adalah Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 49) & UUD 1945 Pasal 8(3)", "isArchive": true},
  {"id": "ARSIP-TWK-009", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Ciri Pemerintahan Presidensial (USM STAN 2007)", "kesulitan": "Mudah", "soal": "Berikut ini merupakan ciri-ciri sistem Pemerintahan Presidensial sebagaimana dianut Indonesia, KECUALI...", "opsi": ["Presiden bertanggung jawab kepada kekuasaan legislatif", "Menteri-menteri hanya bertanggung jawab kepada Presiden", "Presiden berkedudukan sebagai kepala negara sekaligus kepala pemerintahan", "Presiden memiliki hak prerogatif mengangkat dan memberhentikan menteri", "Masa jabatan Presiden dan DPR ditetapkan secara tetap (fixed term)"], "kunci": 0, "tips": "Dalam sistem presidensial, Presiden tidak bertanggung jawab kepada parlemen/legislatif (itu ciri parlementer).", "pembahasan": "Dalam sistem presidensial, Presiden tidak bertanggung jawab kepada legislatif/DPR melainkan bertanggung jawab kepada rakyat melalui konstitusi.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (TKU No. 109)", "isArchive": true},
  {"id": "ARSIP-TWK-010", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Undang-Undang Perbendaharaan Negara (USM STAN 2006)", "kesulitan": "Sedang", "soal": "Undang-Undang Republik Indonesia tentang Perbendaharaan Negara yang menjadi salah satu pilar paket UU Keuangan Negara adalah...", "opsi": ["UU Nomor 1 Tahun 2004", "UU Nomor 17 Tahun 2003", "UU Nomor 15 Tahun 2004", "UU Nomor 33 Tahun 2004", "UU Nomor 1 Tahun 2005"], "kunci": 0, "tips": "Paket 3 UU Keuangan Negara: UU 17/2003 (Keuangan Negara), UU 1/2004 (Perbendaharaan Negara), UU 15/2004 (Pemeriksaan Keuangan Negara).", "pembahasan": "UU Nomor 1 Tahun 2004 mengatur tentang Perbendaharaan Negara (sedangkan UU 17/2003 tentang Keuangan Negara dan UU 15/2004 tentang Pemeriksaan Pengelolaan & Tanggung Jawab Keuangan Negara).", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (TKU No. 105)", "isArchive": true},
  {"id": "ARSIP-TWK-011", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Nota Keuangan & RAPBN (USM STAN 2006)", "kesulitan": "Mudah", "soal": "Dokumen pengantar Rancangan Anggaran Pendapatan dan Belanja Negara (RAPBN) yang disampaikan oleh Pemerintah kepada DPR-RI setiap tahun disebut...", "opsi": ["Nota Keuangan", "RUU RAPBN", "Laporan Realisasi Anggaran", "Pengantar APBN", "Ikhtisar Keuangan Negara"], "kunci": 0, "tips": "Setiap 16 Agustus, Presiden menyampaikan Pidato Pengantar RAPBN beserta Nota Keuangan kepada DPR.", "pembahasan": "Nota Keuangan adalah dokumen resmi pemerintah yang berisi penjelasan, asumsi makro, dan latar belakang penyusunan RAPBN yang disampaikan kepada DPR.", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (TKU No. 112) & USM STAN 2001", "isArchive": true},
  {"id": "ARSIP-TWK-012", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Susunan MPR Pasca Amandemen (USM STAN 2004)", "kesulitan": "Mudah", "soal": "Berdasarkan Pasal 2 ayat (1) UUD NRI Tahun 1945 hasil amandemen, Majelis Permusyawaratan Rakyat (MPR) terdiri atas...", "opsi": ["Anggota DPR dan anggota DPD yang dipilih melalui pemilihan umum", "Anggota DPR, Utusan Daerah, dan Utusan Golongan", "Anggota DPR, DPD, dan perwakilan TNI/Polri", "Anggota DPR, Presiden, dan perwakilan Pemerintah Daerah", "Anggota DPR dan perwakilan partai politik pemenang pemilu"], "kunci": 0, "tips": "Pasca Amandemen ke-4 UUD 1945, tidak ada lagi Utusan Golongan/ABRI di MPR: hanya DPR + DPD.", "pembahasan": "Pasal 2 ayat (1) UUD NRI Tahun 1945 menyatakan MPR terdiri atas anggota DPR dan anggota DPD yang dipilih melalui pemilihan umum.", "sumberReferensi": "Arsip Soal USM PKN STAN 2004 (TKU No. 103)", "isArchive": true},
  {"id": "ARSIP-TWK-013", "subtes": "TWK", "aspek": "Nasionalisme", "topik": "Peran Laksamana Maeda dalam Proklamasi (USM STAN 2008)", "kesulitan": "Mudah", "soal": "Perwira tinggi Angkatan Laut Jepang yang memberikan kemudahan tempat di kediamannya (Jalan Imam Bonjol No. 1) bagi para tokoh bangsa dalam penyusunan naskah Proklamasi Kemerdekaan Indonesia adalah...", "opsi": ["Laksamana Muda Tadashi Maeda", "Jenderal Kuniaki Koiso", "Laksamana Isoroku Yamamoto", "Jenderal Kumakichi Harada", "Letnan Jenderal Hitoshi Imamura"], "kunci": 0, "tips": "Naskah proklamasi dirumuskan pada 16–17 Agustus 1945 dini hari di rumah Laksamana Tadashi Maeda.", "pembahasan": "Laksamana Muda Tadashi Maeda menyediakan kediamannya untuk perumusan teks Proklamasi Kemerdekaan RI oleh Soekarno, Hatta, dan Achmad Soebardjo.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 58)", "isArchive": true},
  {"id": "ARSIP-TWK-014", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Bahasa Negara dalam UUD 1945 (USM STAN 2002)", "kesulitan": "Mudah", "soal": "Ketentuan konstitusional yang menetapkan bahwa Bahasa Negara ialah Bahasa Indonesia tercantum dalam UUD NRI Tahun 1945 pada...", "opsi": ["Pasal 36", "Pasal 35", "Pasal 36A", "Pasal 36B", "Pasal 32"], "kunci": 0, "tips": "Hafalkan Bab XV UUD 1945: Pasal 35 = Bendera, Pasal 36 = Bahasa, Pasal 36A = Lambang Negara, Pasal 36B = Lagu Kebangsaan.", "pembahasan": "Pasal 36 UUD NRI Tahun 1945 berbunyi: 'Bahasa Negara ialah Bahasa Indonesia.'", "sumberReferensi": "Arsip Soal USM PKN STAN 2002 (Bahasa Indonesia No. 133)", "isArchive": true},
  {"id": "ARSIP-TWK-015", "subtes": "TWK", "aspek": "Integritas", "topik": "Pengertian Nepotisme (USM STAN 1999)", "kesulitan": "Mudah", "soal": "Dalam konteks pemberantasan KKN (Korupsi, Kolusi, dan Nepotisme), istilah 'Nepotisme' secara tepat didefinisikan sebagai...", "opsi": ["Kecenderungan pihak yang berkuasa untuk memberikan keistimewaan atau jabatan kepada anggota keluarga atau kerabat dekat secara melawan hukum", "Permufakatan rahasia antara dua pihak atau lebih untuk memanipulasi tender pemerintah", "Penyalahgunaan wewenang pejabat untuk memperkaya diri sendiri dari anggaran negara", "Upaya menutup-nutupi pelaporan kerugian keuangan negara dari pemeriksaan auditor", "Penghindaran kewajiban perpajakan oleh kelompok usaha besar"], "kunci": 0, "tips": "Nepotisme = mengutamakan keluarga/kerabat (dari kata Latin 'nepos' = keponakan); Kolusi = permufakatan jahat.", "pembahasan": "Sesuai UU No. 28 Tahun 1999, Nepotisme adalah setiap perbuatan penyelenggara negara secara melawan hukum yang menguntungkan kepentingan keluarganya dan atau kroninya di atas kepentingan masyarakat, bangsa, dan negara.", "sumberReferensi": "Arsip Soal USM PKN STAN 1999 (Pengetahuan Umum No. 30)", "isArchive": true},
  {"id": "ARSIP-TIU-001", "subtes": "TIU", "aspek": "Kemampuan Verbal - Analogi", "topik": "Analogi Tempat & Fasilitas (USM STAN 2008)", "kesulitan": "Mudah", "soal": "PANTAI : RESOR = ... : ...", "opsi": ["Gunung : Vila", "Gunung : Bukit", "Bukit : Laut", "Laut : Pesiar", "Hutan : Pohon"], "kunci": 0, "tips": "Buat kalimat jembatan: 'Resor adalah tempat penginapan wisata di Pantai', sama seperti 'Vila adalah tempat penginapan wisata di Gunung'.", "pembahasan": "Hubungan lokasi wisata dengan jenis akomodasi khasnya: resor berada di pantai, sedangkan vila berada di gunung.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 32)", "isArchive": true},
  {"id": "ARSIP-TIU-002", "subtes": "TIU", "aspek": "Kemampuan Verbal - Analogi", "topik": "Analogi Penggerak (USM STAN 2008)", "kesulitan": "Mudah", "soal": "LOKOMOTIF : KERETA API = ... : ...", "opsi": ["Kuda : Andong", "Pasar : Niaga", "Tentara : Pasukan", "Dokar : Kusir", "Roda : Mobil"], "kunci": 0, "tips": "Jembatan: 'Lokomotif menarik rangkaian Kereta Api', sama seperti 'Kuda menarik Andong'.", "pembahasan": "Lokomotif berfungsi sebagai penarik kereta api, sebagaimana kuda berfungsi sebagai penarik andong.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 33)", "isArchive": true},
  {"id": "ARSIP-TIU-003", "subtes": "TIU", "aspek": "Kemampuan Verbal - Analogi", "topik": "Analogi Pengurang/Pencegah (USM STAN 2005)", "kesulitan": "Sedang", "soal": "ANALGESIK : NYERI = ... : ...", "opsi": ["Pelumas : Gesekan", "Ketahanan : Perkakas", "Improvisasi : Musik", "Kepercayaan : Tipuan", "Obat : Apotek"], "kunci": 0, "tips": "Analgesik berfungsi mengurangi/menghilangkan nyeri; pelumas berfungsi mengurangi gesekan.", "pembahasan": "Hubungan fungsi meredakan/mengurangi: analgesik mengurangi nyeri, sedangkan pelumas mengurangi gesekan.", "sumberReferensi": "Arsip Soal USM PKN STAN 2005 (TKU No. 8)", "isArchive": true},
  {"id": "ARSIP-TIU-004", "subtes": "TIU", "aspek": "Kemampuan Verbal - Analogi", "topik": "Analogi Bagian Pembuka (USM STAN 2002)", "kesulitan": "Sedang", "soal": "KONSTITUSI : PREAMBUL = ... : ...", "opsi": ["Buku : Kata Pengantar", "Opera : Intermeso", "Legislatif : Pendahuluan", "Drama : Epilog", "Puisi : Bait"], "kunci": 0, "tips": "Konstitusi diawali oleh preambul (pembukaan), sama seperti buku diawali oleh kata pengantar.", "pembahasan": "Preambul adalah bagian pembuka dari konstitusi, sedangkan kata pengantar adalah bagian pembuka dari buku.", "sumberReferensi": "Arsip Soal USM PKN STAN 2002 (TKU No. 5)", "isArchive": true},
  {"id": "ARSIP-TIU-005", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Kontraposisi Implikasi (USM STAN 2008)", "kesulitan": "Mudah", "soal": "Jika wajahnya memerah, maka ia merasa malu. Pernyataan yang secara logis ekuivalen dengan pernyataan tersebut adalah...", "opsi": ["Jika ia tidak merasa malu, maka wajahnya tidak memerah", "Jika ia merasa malu, maka wajahnya memerah", "Jika wajahnya tidak memerah, maka ia tidak merasa malu", "Wajahnya memerah atau ia merasa malu", "Ia merasa malu meskipun wajahnya tidak memerah"], "kunci": 0, "tips": "Ingat hukum kontraposisi: p -> q ekuivalen dengan ~q -> ~p.", "pembahasan": "Implikasi p -> q selalu ekuivalen dengan kontraposisinya (~q -> ~p): jika ia tidak merasa malu, maka wajahnya tidak memerah.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 19)", "isArchive": true},
  {"id": "ARSIP-TIU-006", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Silogisme Hipotetis & Tollens (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Jika Adi meminum obat, maka ia sembuh. Jika Adi sembuh, maka ia berangkat ke sekolah. Ternyata, Adi tidak berangkat ke sekolah. Simpulan yang tepat adalah...", "opsi": ["Adi tidak meminum obat dan tidak sembuh", "Adi meminum obat dan tidak sembuh", "Adi meminum obat tetapi terlambat ke sekolah", "Adi sembuh namun tetap di rumah", "Adi tidak berangkat ke sekolah karena hari libur"], "kunci": 0, "tips": "p -> q -> r. Karena ~r terjadi, maka dengan Modus Tollens mundur didapat ~q (tidak sembuh) dan ~p (tidak meminum obat).", "pembahasan": "Dari q -> r dan ~r diperoleh ~q (Adi tidak sembuh). Dari p -> q dan ~q diperoleh ~p (Adi tidak meminum obat). Jadi Adi tidak meminum obat dan tidak sembuh.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 28)", "isArchive": true},
  {"id": "ARSIP-TIU-007", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Silogisme Kategoris (USM STAN 2006)", "kesulitan": "Mudah", "soal": "Semua binatang adalah makhluk hidup. Semua makhluk hidup akan mati. Tidak semua binatang berekor dapat memanjat. Kuda adalah binatang berekor. Simpulan yang pasti benar adalah...", "opsi": ["Kuda akan mati", "Kuda tidak mungkin mati", "Tidak semua binatang yang berekor mati", "Kuda dapat memanjat pohon", "Kuda bukan binatang"], "kunci": 0, "tips": "Abaikan premis pengecoh ('dapat memanjat'). Rangkai: Kuda -> binatang -> makhluk hidup -> akan mati.", "pembahasan": "Karena kuda adalah binatang, semua binatang adalah makhluk hidup, dan semua makhluk hidup akan mati, maka pasti kuda akan mati.", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (TKU No. 2)", "isArchive": true},
  {"id": "ARSIP-TIU-008", "subtes": "TIU", "aspek": "Kemampuan Verbal - Analitis", "topik": "Jadwal Kampanye 6 Kota (USM STAN 2004)", "kesulitan": "Sulit", "soal": "Seorang calon presiden merencanakan mengunjungi enam kota (J, K, L, M, N, O) masing-masing satu kali. Aturannya: (1) Ia dapat mengunjungi M hanya jika ia telah mengunjungi L dan N; (2) Ia tidak dapat mengunjungi N sebelum mengunjungi J; (3) Kota kedua yang dikunjungi adalah K. Manakah urutan kunjungan yang memenuhi seluruh syarat?", "opsi": ["J, K, N, L, O, M", "K, J, L, N, M, O", "O, K, M, L, J, N", "L, K, O, N, M, J", "O, K, N, J, L, M"], "kunci": 0, "tips": "Eliminasi cepat: syarat (3) K urutan ke-2 (B gugur); syarat (1) M setelah L & N (C gugur); syarat (2) J sebelum N (D & E gugur).", "pembahasan": "Hanya urutan J, K, N, L, O, M yang menempatkan K di posisi ke-2, J sebelum N, serta L dan N sebelum M.", "sumberReferensi": "Arsip Soal USM PKN STAN 2004 (TKU No. 12)", "isArchive": true},
  {"id": "ARSIP-TIU-009", "subtes": "TIU", "aspek": "Kemampuan Numerik - Deret", "topik": "Deret Kombinasi 3 Operasi (USM STAN 2008)", "kesulitan": "Sulit", "soal": "10, 30, 32, 16, 48, 50, ...", "opsi": ["25", "58", "32", "18", "100"], "kunci": 0, "tips": "Perhatikan siklus 3 operasi berulang: ×3, +2, ÷2.", "pembahasan": "Pola berulang (×3, +2, ÷2): 10×3=30, 30+2=32, 32÷2=16, 16×3=48, 48+2=50, maka berikutnya 50÷2 = 25.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 98)", "isArchive": true},
  {"id": "ARSIP-TIU-010", "subtes": "TIU", "aspek": "Kemampuan Numerik - Deret", "topik": "Deret Bertingkat (USM STAN 2008)", "kesulitan": "Mudah", "soal": "5, 7, ..., 17, 25, 35", "opsi": ["11", "8", "9", "13", "12"], "kunci": 0, "tips": "Cek selisih dari belakang: 35-25 = +10, 25-17 = +8, maka sebelumnya pasti +6 dan +4 dan +2!", "pembahasan": "Selisih antar suku adalah bilangan genap berurutan (+2, +4, +6, +8, +10): 5+2=7, 7+4=11, 11+6=17, 17+8=25, 25+10=35.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 99)", "isArchive": true},
  {"id": "ARSIP-TIU-011", "subtes": "TIU", "aspek": "Kemampuan Numerik - Deret", "topik": "Deret Fibonacci (USM STAN 2007)", "kesulitan": "Mudah", "soal": "1, 4, 5, 9, 14, 23, 37, ...", "opsi": ["60", "53", "57", "47", "61"], "kunci": 0, "tips": "Jumlahkan dua suku sebelumnya: 1+4=5, 4+5=9, ..., 23+37=?", "pembahasan": "Pola Fibonacci: setiap suku adalah jumlah dua suku sebelumnya, sehingga suku berikutnya 23 + 37 = 60.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (TKU No. 35)", "isArchive": true},
  {"id": "ARSIP-TIU-012", "subtes": "TIU", "aspek": "Kemampuan Numerik - Berhitung", "topik": "Sifat Distributif Perkalian (USM STAN 2007)", "kesulitan": "Mudah", "soal": "Hasil dari (146 × 117) + (173 × 146) + (146 × 210) adalah...", "opsi": ["73.000", "70.000", "71.000", "72.000", "74.000"], "kunci": 0, "tips": "Keluarkan angka 146 dengan sifat distributif: 146 × (117 + 173 + 210) = 146 × 500.", "pembahasan": "146 × (117 + 173 + 210) = 146 × 500 = 73.000.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (TKU No. 32)", "isArchive": true},
  {"id": "ARSIP-TIU-013", "subtes": "TIU", "aspek": "Kemampuan Numerik - Berhitung", "topik": "Faktorisasi Selisih (USM STAN 2005)", "kesulitan": "Mudah", "soal": "Hasil dari 162² - 161(162) adalah...", "opsi": ["162", "161", "0", "323", "1"], "kunci": 0, "tips": "Faktorkan 162: 162 × (162 - 161) = 162 × 1.", "pembahasan": "162² - 161(162) = 162(162 - 161) = 162 × 1 = 162.", "sumberReferensi": "Arsip Soal USM PKN STAN 2005 (TKU No. 75)", "isArchive": true},
  {"id": "ARSIP-TIU-014", "subtes": "TIU", "aspek": "Kemampuan Numerik - Berhitung", "topik": "Identitas Aljabar Pecahan (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Jika 1/a + 1/b = 7 dan 1/a - 1/b = 3, maka nilai dari 1/a² - 1/b² adalah...", "opsi": ["21", "10", "7", "4", "40"], "kunci": 0, "tips": "Tidak perlu mencari nilai a dan b! Langsung gunakan identitas x² - y² = (x + y)(x - y) = 7 × 3.", "pembahasan": "1/a² - 1/b² = (1/a + 1/b)(1/a - 1/b) = 7 × 3 = 21.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 96)", "isArchive": true},
  {"id": "ARSIP-TIU-015", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Kapasitas Tangki Pecahan (USM STAN 2008)", "kesulitan": "Mudah", "soal": "Sebuah tangki mula-mula terisi 1/3 bagian. Apabila diisi lagi dengan 6 liter air, isi tangki tersebut menjadi 1/2 bagian. Kapasitas penuh tangki tersebut adalah...", "opsi": ["36 liter", "18 liter", "24 liter", "54 liter", "48 liter"], "kunci": 0, "tips": "Selisih pecahan 1/2 - 1/3 = 1/6 bagian = 6 liter, jadi 1 tangki penuh = 6 × 6 liter.", "pembahasan": "(1/2 - 1/3)V = 6 => (1/6)V = 6 => V = 36 liter.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 64)", "isArchive": true},
  {"id": "ARSIP-TIU-016", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Sistem 3 Variabel Produksi Mesin (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Sebuah pabrik sepatu memiliki tiga mesin. Bila ketiga mesin bekerja bersamaan dihasilkan 340 pasang sepatu per hari. Jika mesin 2 tidak bekerja dihasilkan 215 pasang, sedangkan jika mesin 1 tidak bekerja dihasilkan 230 pasang. Banyak sepatu yang dihasilkan bila mesin 3 tidak bekerja adalah...", "opsi": ["235 pasang", "210 pasang", "230 pasang", "215 pasang", "225 pasang"], "kunci": 0, "tips": "M1 + M2 + M3 = 340. Karena M1 + M3 = 215 -> M2 = 125. Karena M2 + M3 = 230 -> M1 = 110. Jadi M1 + M2 = 110 + 125!", "pembahasan": "M2 = 340 - 215 = 125; M1 = 340 - 230 = 110. Bila mesin 3 tidak bekerja, hasil = M1 + M2 = 110 + 125 = 235 pasang.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 71)", "isArchive": true},
  {"id": "ARSIP-TIU-017", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Perbandingan Senilai Pompa (USM STAN 2007)", "kesulitan": "Sedang", "soal": "Sebanyak 6 buah pompa identik dengan kecepatan konstan mampu memindahkan lumpur sebanyak 67,5 m³ setiap menit. Dengan kecepatan yang sama, banyak lumpur yang dapat dipindahkan oleh 10 buah pompa selama 4 menit adalah...", "opsi": ["450 m³", "162 m³", "675 m³", "360 m³", "540 m³"], "kunci": 0, "tips": "Volume total = (10/6) × 67,5 × 4.", "pembahasan": "Debit 10 pompa per menit = (10/6) × 67,5 = 112,5 m³/menit. Selama 4 menit = 112,5 × 4 = 450 m³.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (TKU No. 4)", "isArchive": true},
  {"id": "ARSIP-TIU-018", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Pekerjaan Bersama (USM STAN 2007)", "kesulitan": "Sedang", "soal": "Seorang pekerja mampu menyelesaikan suatu pekerjaan dalam 25 jam, sedangkan pekerja lainnya mampu menyelesaikan pekerjaan yang sama dalam 15 jam. Jika keduanya bekerja bersama-sama, waktu yang diperlukan untuk menyelesaikan 2/3 bagian pekerjaan tersebut adalah...", "opsi": ["25/4 jam", "75/8 jam", "8/3 jam", "15/4 jam", "25/8 jam"], "kunci": 0, "tips": "Waktu 1 pekerjaan penuh bersama = (t1 × t2)/(t1 + t2) = (25×15)/40 = 75/8 jam. Kalikan 2/3!", "pembahasan": "Waktu penuh = (25 × 15)/(25 + 15) = 375/40 = 75/8 jam. Untuk 2/3 pekerjaan = (2/3) × (75/8) = 25/4 jam.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (TKU No. 5)", "isArchive": true},
  {"id": "ARSIP-TIU-019", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Perbandingan Umur (USM STAN 2008)", "kesulitan": "Sulit", "soal": "Pada tahun 2002, usia seorang anak sama dengan seperempat usia ibunya. Jika pada tahun 2006 usia anak tersebut menjadi sepertiga usia ibunya, maka anak tersebut lahir pada tahun...", "opsi": ["1994", "1990", "1992", "1988", "1996"], "kunci": 0, "tips": "Misal tahun 2002 usia anak = x, ibu = 4x. Tahun 2006: x + 4 = 1/3(4x + 4) -> 3x + 12 = 4x + 4 -> x = 8.", "pembahasan": "Pada 2002, usia anak x dan ibu 4x. Pada 2006 (4 tahun kemudian): x + 4 = 1/3(4x + 4) => 3x + 12 = 4x + 4 => x = 8 tahun. Tahun lahir = 2002 - 8 = 1994.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 86)", "isArchive": true},
  {"id": "ARSIP-TIU-020", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Diskon Bertingkat (USM STAN 2002)", "kesulitan": "Mudah", "soal": "Sejenis produk dijual dengan dua kali potongan harga (diskon) berturut-turut, yaitu 20% dan setelah itu 15%. Total diskon efektif yang diberikan adalah...", "opsi": ["32%", "35%", "30%", "34%", "33%"], "kunci": 0, "tips": "Rumus cepat diskon tunggal ekuivalen: d1 + d2 - (d1 × d2 / 100) = 20 + 15 - 3 = 32%.", "pembahasan": "Harga bayar = 80% × 85% = 68%, sehingga total diskon efektif = 100% - 68% = 32%.", "sumberReferensi": "Arsip Soal USM PKN STAN 2002 (TKU No. 71)", "isArchive": true},
  {"id": "ARSIP-TPA-001", "subtes": "TPA", "aspek": "TPA Verbal - Sinonim/Antonim", "topik": "Antonim Akademik (USM STAN 2008)", "kesulitan": "Mudah", "soal": "Lawan kata (antonim) dari 'KOHESI' adalah...", "opsi": ["Adhesi", "Agresi", "Swadesi", "Asimilasi", "Afiliasi"], "kunci": 0, "tips": "Kohesi = gaya tarik-menarik antarpartikel sejenis; Adhesi = gaya tarik-menarik antarpartikel berbeda jenis.", "pembahasan": "Dalam fisika dan bahasa baku, lawan kata kohesi (sejenis) adalah adhesi (berbeda jenis).", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 37)", "isArchive": true},
  {"id": "ARSIP-TPA-002", "subtes": "TPA", "aspek": "TPA Verbal - Sinonim/Antonim", "topik": "Antonim Akademik (USM STAN 2008)", "kesulitan": "Mudah", "soal": "Lawan kata (antonim) dari 'NISBI' adalah...", "opsi": ["Mutlak", "Abstrak", "Maya", "Stabil", "Relatif"], "kunci": 0, "tips": "Nisbi bersinonim dengan 'relatif', sehingga lawan katanya adalah 'mutlak' (absolut).", "pembahasan": "Nisbi berarti bergantung pada perbandingan (relatif), sehingga antonimnya adalah mutlak.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (TKU No. 38)", "isArchive": true},
  {"id": "ARSIP-TPA-003", "subtes": "TPA", "aspek": "TPA Verbal - Sinonim/Antonim", "topik": "Antonim Akademik (USM STAN 2001)", "kesulitan": "Sedang", "soal": "Lawan kata (antonim) dari 'SPORADIS' adalah...", "opsi": ["Kerap", "Jarang", "Jamur", "Sementara", "Acak"], "kunci": 0, "tips": "Sporadis berarti kadang-kadang / jarang / tidak tentu, maka lawan katanya adalah 'kerap' (sering).", "pembahasan": "Menurut KBBI, sporadis berarti keadaan penyebaran yang jarang atau tidak merata/kadang-kadang, sehingga antonimnya adalah kerap.", "sumberReferensi": "Arsip Soal USM PKN STAN 2001 (TKU No. 18)", "isArchive": true},
  {"id": "ARSIP-TPA-004", "subtes": "TPA", "aspek": "TPA Kuantitatif - Statistika", "topik": "Rata-Rata Setelah Penghapusan Data (USM STAN 2004)", "kesulitan": "Sedang", "soal": "Rata-rata aritmatika dari 6 angka adalah 25,5. Jika satu angka dibuang, rata-rata dari 5 angka yang tersisa menjadi 21,6. Angka yang dibuang tersebut adalah...", "opsi": ["45,0", "29,4", "30,0", "37,2", "42,5"], "kunci": 0, "tips": "Angka dibuang = (6 × 25,5) - (5 × 21,6).", "pembahasan": "Jumlah 6 angka = 6 × 25,5 = 153. Jumlah 5 angka = 5 × 21,6 = 108. Angka yang dibuang = 153 - 108 = 45,0.", "sumberReferensi": "Arsip Soal USM PKN STAN 2004 (TKU No. 19)", "isArchive": true},
  {"id": "ARSIP-TPA-005", "subtes": "TPA", "aspek": "TPA Kuantitatif - Statistika", "topik": "Perbandingan Rata-Rata Gabungan (USM STAN 2006)", "kesulitan": "Sedang", "soal": "Usia rata-rata sekelompok orang yang terdiri dari akuntan dan pengacara adalah 40 tahun. Jika usia rata-rata para akuntan adalah 35 tahun dan usia rata-rata para pengacara adalah 50 tahun, perbandingan jumlah akuntan terhadap jumlah pengacara adalah...", "opsi": ["2 : 1", "2 : 3", "3 : 2", "3 : 1", "1 : 2"], "kunci": 0, "tips": "Trik selisih silang: Akuntan : Pengacara = |50 - 40| : |40 - 35| = 10 : 5 = 2 : 1.", "pembahasan": "35A + 50P = 40(A + P) => 10P = 5A => A / P = 10 / 5 = 2 : 1.", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (TKU No. 62)", "isArchive": true},
  {"id": "ARSIP-TPA-006", "subtes": "TPA", "aspek": "TPA Kuantitatif - Geometri", "topik": "Kenaikan Luas & Sisi Persegi (USM STAN 2005)", "kesulitan": "Sedang", "soal": "Jika luas sebuah bujur sangkar dinaikkan sebesar 69%, maka panjang sisi bujur sangkar tersebut meningkat sebesar...", "opsi": ["30%", "13%", "39%", "69%", "34,5%"], "kunci": 0, "tips": "Luas baru = 1,69 L -> sisi baru = √1,69 = 1,3 s -> naik 30%.", "pembahasan": "Jika sisi awal 10 (luas 100), luas baru 169 memiliki sisi √169 = 13. Kenaikan sisi = (13 - 10)/10 × 100% = 30%.", "sumberReferensi": "Arsip Soal USM PKN STAN 2005 (TKU No. 57)", "isArchive": true},
  {"id": "ARSIP-TPA-007", "subtes": "TPA", "aspek": "TPA Kuantitatif - Aljabar", "topik": "Fungsi Operasi Khusus (USM STAN 2004)", "kesulitan": "Sulit", "soal": "Jika operasi @ didefinisikan dengan @a = a² - 2, maka nilai dari @(@5) adalah...", "opsi": ["527", "23", "529", "621", "525"], "kunci": 0, "tips": "Kerjakan dari dalam kurung dulu: @5 = 5² - 2 = 23, lalu hitung @23 = 23² - 2.", "pembahasan": "@5 = 25 - 2 = 23. Selanjutnya @23 = 23² - 2 = 529 - 2 = 527.", "sumberReferensi": "Arsip Soal USM PKN STAN 2004 (TKU No. 94)", "isArchive": true},
  {"id": "ARSIP-TPA-008", "subtes": "TPA", "aspek": "TPA Kuantitatif - Geometri", "topik": "Teorema Pythagoras Jarak Pesawat (USM STAN 2006)", "kesulitan": "Sedang", "soal": "Dua buah pesawat terbang meninggalkan bandara pada pukul 17.00. Pesawat pertama menuju arah timur dengan kecepatan 150 km/jam dan pesawat kedua menuju arah utara dengan kecepatan 200 km/jam. Jarak terpendek antara kedua pesawat pada pukul 19.00 adalah...", "opsi": ["500 km", "250 km", "350 km", "700 km", "450 km"], "kunci": 0, "tips": "Dalam 2 jam: timur = 300 km, utara = 400 km. Ingat tripel Pythagoras 3–4–5 -> 500 km!", "pembahasan": "Jarak ke timur = 150×2 = 300 km; ke utara = 200×2 = 400 km. Jarak antarkeduanya = √(300² + 400²) = 500 km.", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (TKU No. 78)", "isArchive": true},
  {"id": "ARSIP-TPA-009", "subtes": "TPA", "aspek": "TPA Kuantitatif - Perbandingan", "topik": "Kecepatan Rata-Rata Harmonik (USM STAN 2001)", "kesulitan": "Sedang", "soal": "Sebuah bus menempuh perjalanan dari kota P ke kota Q sejauh 120 km dengan kecepatan rata-rata 40 km/jam dan kembali melalui rute sama dengan kecepatan rata-rata 60 km/jam. Kecepatan rata-rata seluruh perjalanan pulang-pergi tersebut adalah...", "opsi": ["48 km/jam", "50 km/jam", "46 km/jam", "52 km/jam", "45 km/jam"], "kunci": 0, "tips": "v_rata = Jarak Total / Waktu Total = 240 / (3 + 2) = 48 km/jam.", "pembahasan": "Waktu pergi = 120/40 = 3 jam; waktu pulang = 120/60 = 2 jam. Kecepatan rata-rata = 240 / 5 = 48 km/jam.", "sumberReferensi": "Arsip Soal USM PKN STAN 2001 (TKU No. 39)", "isArchive": true},
  {"id": "ARSIP-TPA-010", "subtes": "TPA", "aspek": "TPA Kuantitatif - Himpunan", "topik": "Diagram Venn 2 Himpunan (USM STAN 2007)", "kesulitan": "Mudah", "soal": "Murid dalam suatu kelas yang berjumlah 30 orang memiliki hobi berenang atau bulu tangkis. Jika 27 murid hobi berenang dan 22 murid hobi bulu tangkis, banyak murid yang hobi keduanya adalah...", "opsi": ["19 murid", "11 murid", "8 murid", "5 murid", "15 murid"], "kunci": 0, "tips": "Irisan = (A + B) - Total = (27 + 22) - 30 = 19.", "pembahasan": "30 = (27 - x) + (22 - x) + x => 30 = 49 - x => x = 19 murid.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (TKU No. 1)", "isArchive": true},
  {"id": "ARSIP-TBI-001", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Gerund after 'Mind' (USM STAN 2008)", "kesulitan": "Mudah", "soal": "Would you mind ______, please?", "opsi": ["passing the sugar", "to pass the sugar", "pass me the sugar", "to pass me the sugar", "passed the sugar"], "kunci": 0, "tips": "Kata kerja 'mind' selalu diikuti Gerund (V-ing).", "pembahasan": "Ekspresi sopan 'Would you mind...' wajib diikuti oleh gerund (V-ing), yaitu 'passing the sugar'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (Bahasa Inggris No. 162)", "isArchive": true},
  {"id": "ARSIP-TBI-002", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Present Participle Modifier (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Completed in 1980, the G Hall is the oldest building now ______ on our campus.", "opsi": ["standing", "it stands", "has stood", "stood", "to stand"], "kunci": 0, "tips": "Kalimat sudah memiliki verb utama ('is'), sehingga butuh bentuk reduksi aktif 'which is now standing' -> 'now standing'.", "pembahasan": "Karena kata kerja utama kalimat sudah ada ('is'), klausa penjelas aktif 'that is now standing' direduksi menjadi participial phrase 'standing'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (Bahasa Inggris No. 165)", "isArchive": true},
  {"id": "ARSIP-TBI-003", "subtes": "TBI", "aspek": "TBI - Written Expression", "topik": "Error Identification: Subjunctive (USM STAN 2008)", "kesulitan": "Sulit", "soal": "Identify the incorrect part in the sentence: 'When a patient's blood pressure is much higher than it should be, a doctor usually insists that he will not smoke.'", "opsi": ["will not", "much", "higher than", "it should be", "usually insists"], "kunci": 0, "tips": "Setelah 'insists that', gunakan subjunctive negatif 'not + V1' ('not smoke'), bukan 'will not smoke'.", "pembahasan": "Kata kerja subjunctive 'insist that' diikuti bare infinitive (negatifnya: 'not smoke'), sehingga 'will not' salah.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (Bahasa Inggris No. 177)", "isArchive": true},
  {"id": "ARSIP-TBI-004", "subtes": "TBI", "aspek": "TBI - Written Expression", "topik": "Error Identification: Concord (USM STAN 2008)", "kesulitan": "Sedang", "soal": "Identify the incorrect part in the sentence: 'A body of volunteers have been organized to aid the helpless in their struggle for survival.'", "opsi": ["have been", "A body", "to aid", "the helpless", "their struggle"], "kunci": 0, "tips": "Subjek inti adalah 'A body' (tunggal), sehingga kata kerja bantu harus 'has been', bukan 'have been'.", "pembahasan": "Frasa 'A body of volunteers' memiliki inti subjek tunggal ('A body'), sehingga bentuk pasif yang benar adalah 'has been organized'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2008 (Bahasa Inggris No. 176)", "isArchive": true},
  {"id": "ARSIP-TBI-005", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Gerund after Preposition (USM STAN 2007)", "kesulitan": "Mudah", "soal": "After ______ an investigation for alleged tax violations, Spiro Agnew resigned the vice-presidency in 1973.", "opsi": ["undergoing", "to undergo", "been undergone", "underwent", "undergoes"], "kunci": 0, "tips": "Setelah preposisi ('after', 'before', 'without', 'by'), kata kerja wajib berbentuk Gerund (V-ing).", "pembahasan": "Preposisi 'After' diikuti langsung oleh gerund 'undergoing'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (Bahasa Inggris No. 163)", "isArchive": true},
  {"id": "ARSIP-TBI-006", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Past Continuous Passive (USM STAN 2007)", "kesulitan": "Sedang", "soal": "Michael's report ______ discussed when I called Prof. Smith this afternoon.", "opsi": ["was being", "have been", "been", "being", "were being"], "kunci": 0, "tips": "Aksi pasif yang sedang berlangsung saat kejadian lampau ('when I called') -> Past Continuous Passive: was/were + being + V3.", "pembahasan": "Subjek tunggal 'Michael's report' membutuhkan pola Past Continuous Passive 'was being discussed'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2007 (Bahasa Inggris No. 158)", "isArchive": true},
  {"id": "ARSIP-TBI-007", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Subjunctive 'It is essential that' (USM STAN 2006)", "kesulitan": "Sulit", "soal": "In the view of the STAN lecturers' union, it is essential that discipline ______ maintained in the classroom.", "opsi": ["be", "is", "is to be", "was", "being"], "kunci": 0, "tips": "Pola subjunctive 'It is essential/important/imperative that + S + V1/be'.", "pembahasan": "Konstruksi subjunctive setelah 'it is essential that' menuntut bentuk dasar 'be' (bukan 'is' atau 'was').", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (Bahasa Inggris No. 173)", "isArchive": true},
  {"id": "ARSIP-TBI-008", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Negative Inversion 'Not only' (USM STAN 2006)", "kesulitan": "Sulit", "soal": "Not only ______ a good thing; he did the right thing.", "opsi": ["did Sam do", "Sam did", "will Sam do", "Sam do", "was Sam doing"], "kunci": 0, "tips": "'Not only' di awal kalimat memicu inversi (Auxiliary + Subject + V1). Karena klausa kedua lampau ('did'), gunakan 'did Sam do'.", "pembahasan": "Aturan negative inversion mewajibkan susunan 'Not only + did + Sam + do' agar sejajar dengan Simple Past pada klausa berikutnya.", "sumberReferensi": "Arsip Soal USM PKN STAN 2006 (Bahasa Inggris No. 171)", "isArchive": true},
  {"id": "ARSIP-TBI-009", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Double Comparative (USM STAN 2005)", "kesulitan": "Sedang", "soal": "The more I think about philosophy, ______.", "opsi": ["the less I understand it", "I like it less", "better I like it", "it likes better", "less I understand it"], "kunci": 0, "tips": "Pola Double Comparative: 'The + comparative + S + V, the + comparative + S + V'.", "pembahasan": "Pasangan baku 'The more...' adalah 'the less...' diikuti subjek dan predikat ('the less I understand it').", "sumberReferensi": "Arsip Soal USM PKN STAN 2005 (Bahasa Inggris No. 169)", "isArchive": true},
  {"id": "ARSIP-TBI-010", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Conditional Type 2 (USM STAN 2004)", "kesulitan": "Mudah", "soal": "If I ______ you, I'd just go for dessert.", "opsi": ["were", "was", "am", "had been", "would be"], "kunci": 0, "tips": "Dalam formal English Conditional Type 2, semua subjek (termasuk I/he/she/it) menggunakan 'were'.", "pembahasan": "Conditional Sentence Type 2 ('I would go') menggunakan subjunctive 'were' untuk seluruh subjek.", "sumberReferensi": "Arsip Soal USM PKN STAN 2004 (Bahasa Inggris No. 165)", "isArchive": true},
  {"id": "ARSIP-TBI-011", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Inversion 'Not until' (USM STAN 2003)", "kesulitan": "Sulit", "soal": "Not until a monkey is several years old ______ to exhibit signs of independence from its mother.", "opsi": ["does it begin", "it begins", "and begins", "beginning", "did it begins"], "kunci": 0, "tips": "Kalimat diawali 'Not until + klausa' mewajibkan inversi pada induk kalimatnya: 'does it begin'.", "pembahasan": "Frasa negatif 'Not until...' di awal kalimat memicu inversi pada klausa utama dalam Simple Present Tense: 'does it begin'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2003 (Bahasa Inggris No. 171)", "isArchive": true},
  {"id": "ARSIP-TBI-012", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Past Perfect Continuous (USM STAN 2002)", "kesulitan": "Sedang", "soal": "The Titanic ______ for four days when a huge iceberg was suddenly spotted.", "opsi": ["had been sailing", "sailed", "was sailing", "has sailed", "is sailing"], "kunci": 0, "tips": "Ada durasi ('for four days') sebelum peristiwa lampau ('when a huge iceberg was spotted') -> Past Perfect Continuous ('had been + V-ing').", "pembahasan": "Past Perfect Continuous digunakan untuk menyatakan durasi kejadian yang sudah berlangsung sebelum titik waktu lampau lainnya.", "sumberReferensi": "Arsip Soal USM PKN STAN 2002 (Bahasa Inggris No. 167)", "isArchive": true},
  {"id": "ARSIP-TBI-013", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Inversion 'Only after' (USM STAN 2001)", "kesulitan": "Sulit", "soal": "Only after food has been dried and canned ______.", "opsi": ["should it be stored for later consumption", "it should be stored for later consumption", "that it should be stored for later consumption", "should be stored for later consumption", "it is stored for later consumption"], "kunci": 0, "tips": "'Only after...' di awal kalimat memicu inversi pada klausa utama: Modal + Subject + Verb ('should it be stored').", "pembahasan": "Ekspresi pembatas 'Only after...' di awal kalimat mengharuskan inversi subjek-modal pada induk kalimatnya: 'should it be stored for later consumption'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2001 (Bahasa Inggris No. 56)", "isArchive": true},
  {"id": "ARSIP-TBI-014", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Causative 'Make' (USM STAN 2001)", "kesulitan": "Mudah", "soal": "The government will make the businessman ______ his loan.", "opsi": ["pay", "pays", "to pay", "would pay", "paying"], "kunci": 0, "tips": "Causative 'make + objek orang + V1 (bare infinitive tanpa to/-s)'.", "pembahasan": "Kata kerja kausatif 'make' diikuti oleh objek ('the businessman') dan bare infinitive 'pay'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2001 (Bahasa Inggris No. 53)", "isArchive": true},
  {"id": "ARSIP-TBI-015", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Wish Clause Past Unreal (USM STAN 1999/2001)", "kesulitan": "Sedang", "soal": "Azis wishes he ______ to Ikranegara's play on the 30th of November last year.", "opsi": ["had gone", "went", "has gone", "were going", "would go"], "kunci": 0, "tips": "Pengandaian/penyesalan masa lampau ('last year') setelah 'wish' selalu memakai Past Perfect ('had + V3').", "pembahasan": "Karena terdapat keterangan waktu lampau 'last year', klausa setelah 'wishes' menggunakan Past Perfect 'had gone'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2001 (Bahasa Inggris No. 51)", "isArchive": true},
  // ==================== ARSIP SOAL SPMB PKN STAN 2009-2017 & TOEIC (30 SOAL) ====================
  {"id": "ARSIP-TPA-2017-01", "subtes": "TPA", "aspek": "TPA Verbal - Kosakata", "topik": "Kosakata Serapan (SPMB STAN 2017)", "kesulitan": "Mudah", "soal": "Kata 'TRIVIA' memiliki makna yang paling dekat dengan...", "opsi": ["Sesuatu yang kecil dan tidak terlalu penting", "Sesuatu yang mengandung makna ganda", "Sesuatu yang menjelaskan hal tertentu", "Sesuatu yang sangat penting untuk dibahas", "Sesuatu yang remang-remang atau tidak jelas"], "kunci": 0, "tips": "Ingat kata bahasa Inggris 'trivial' yang berarti sepele/kecil/tidak terlalu penting.", "pembahasan": "Menurut KBBI, trivia berarti sesuatu yang kecil dan tidak terlalu penting (perkara remeh-temeh).", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TPA No. 1)", "isArchive": true},
  {"id": "ARSIP-TPA-2017-02", "subtes": "TPA", "aspek": "TPA Verbal - Antonim", "topik": "Antonim Kata (SPMB STAN 2017)", "kesulitan": "Sedang", "soal": "Lawan kata (antonim) dari 'ACUH' adalah...", "opsi": ["Lalai", "Peduli", "Sabar", "Hirau", "Ingat"], "kunci": 0, "tips": "Hati-hati jebakan makna sehari-hari! Dalam KBBI, 'acuh' berarti peduli/mengindahkan, sehingga lawan katanya adalah 'lalai' (tidak peduli).", "pembahasan": "Dalam KBBI, acuh bermakna peduli atau menghiraukan; oleh karena itu antonim yang tepat adalah lalai.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TPA No. 12)", "isArchive": true},
  {"id": "ARSIP-TPA-2017-03", "subtes": "TPA", "aspek": "TPA Kuantitatif - Aljabar", "topik": "Akar Persamaan Kuadrat (SPMB STAN 2017)", "kesulitan": "Sedang", "soal": "Jika x₁ dan x₂ adalah akar-akar persamaan x² - 3x + 7 = 0, maka nilai dari x₁² + x₂² + 3x₁x₂ adalah...", "opsi": ["16", "4", "10", "23", "30"], "kunci": 0, "tips": "Ubah x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂, sehingga ekspresi menjadi (x₁ + x₂)² + x₁x₂.", "pembahasan": "x₁ + x₂ = 3 dan x₁x₂ = 7. Maka x₁² + x₂² + 3x₁x₂ = (x₁ + x₂)² + x₁x₂ = 3² + 7 = 9 + 7 = 16.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TPA No. 37)", "isArchive": true},
  {"id": "ARSIP-TPA-2017-04", "subtes": "TPA", "aspek": "TPA Kuantitatif - Berhitung", "topik": "Identitas Selisih Kuadrat (SPMB STAN 2017)", "kesulitan": "Mudah", "soal": "Nilai dari (56 × 56 - 47 × 47) / (56 × 47 - 47 × 56 + 56 - 47) adalah...", "opsi": ["103", "101", "102", "104", "105"], "kunci": 0, "tips": "Pada penyebut, 56×47 - 47×56 = 0, tersisa (56 - 47). Coret dengan pembilang (56 + 47)(56 - 47)!", "pembahasan": "Pembilang = (56 + 47)(56 - 47); penyebut = 0 + (56 - 47). Hasil = 56 + 47 = 103.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TPA No. 40)", "isArchive": true},
  {"id": "ARSIP-TPA-2016-01", "subtes": "TPA", "aspek": "TPA Verbal - Kosakata", "topik": "Kosakata Serapan (SPMB STAN 2016)", "kesulitan": "Sedang", "soal": "Kata 'SINTAS' memiliki arti yang paling dekat dengan...", "opsi": ["Bertahan hidup", "Berbalik arah", "Bercerai-berai", "Beranjak pergi", "Bereaksi cepat"], "kunci": 0, "tips": "Ingat kata turunannya: 'penyintas' (survivor) = orang yang berhasil bertahan hidup.", "pembahasan": "Dalam KBBI, sintas berarti terus bertahan hidup atau mampu mempertahankan keberadaannya.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2016 (TPA No. 4)", "isArchive": true},
  {"id": "ARSIP-TPA-2016-02", "subtes": "TPA", "aspek": "TPA Verbal - Antonim", "topik": "Antonim Akademik (SPMB STAN 2016)", "kesulitan": "Sedang", "soal": "Lawan kata (antonim) dari 'PROGNOSIS' adalah...", "opsi": ["Fakta", "Diagnosis", "Prediksi", "Analisis", "Fana"], "kunci": 0, "tips": "Prognosis adalah ramalan/perkiraan tentang peristiwa yang akan terjadi, sehingga lawan katanya adalah fakta.", "pembahasan": "Prognosis bermakna ramalan atau perkiraan kondisi di masa depan; lawan kata yang paling tepat adalah fakta (kenyataan yang sudah pasti).", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2016 (TPA No. 14)", "isArchive": true},
  {"id": "ARSIP-TPA-2016-03", "subtes": "TPA", "aspek": "TPA Kuantitatif - Aljabar", "topik": "Selisih Kuadrat Akar (SPMB STAN 2016)", "kesulitan": "Mudah", "soal": "Jika √x + √y = 11 dan √x - √y = 3, maka nilai dari x - y adalah...", "opsi": ["33", "8", "14", "66", "9"], "kunci": 0, "tips": "Langsung kalikan kedua persamaan: (√x + √y)(√x - √y) = x - y = 11 × 3.", "pembahasan": "Menggunakan identitas (a + b)(a - b) = a² - b², diperoleh x - y = (√x + √y)(√x - √y) = 11 × 3 = 33.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2016 (TPA No. 37)", "isArchive": true},
  {"id": "ARSIP-TPA-2015-01", "subtes": "TPA", "aspek": "TPA Verbal - Kosakata", "topik": "Kosakata Akademik (USM STAN 2015)", "kesulitan": "Mudah", "soal": "Kata 'ESOTERIS' memiliki arti yang paling dekat dengan...", "opsi": ["Bersifat khusus", "Bersifat menyeluruh", "Bersifat istimewa", "Bersifat merata", "Bersifat umum"], "kunci": 0, "tips": "Esoteris = bersifat khusus/rahasia/terbatas hanya bagi kalangan tertentu (lawan katanya: eksoteris/umum).", "pembahasan": "Menurut KBBI, esoteris berarti bersifat khusus (rahasia, terbatas pada kelompok tertentu).", "sumberReferensi": "Arsip Soal USM PKN STAN 2015 (TPA No. 3) & USM STAN 2011", "isArchive": true},
  {"id": "ARSIP-TPA-2014-01", "subtes": "TPA", "aspek": "TPA Verbal - Kosakata", "topik": "Kosakata Serapan (USM STAN 2014)", "kesulitan": "Sedang", "soal": "Kata 'NATIVISME' memiliki makna yang paling dekat dengan...", "opsi": ["Sikap menolak pengaruh kaum pendatang", "Pemikiran sekelompok orang tentang minoritas", "Modernitas yang memengaruhi suku pribumi", "Aliran penganut ilmu pengetahuan terbaru", "Paham tentang keterlibatan pihak luar"], "kunci": 0, "tips": "Nativisme (dari 'native' = asli) adalah sikap/kebijakan melindungi penduduk asli dengan menolak pengaruh atau kehadiran pendatang.", "pembahasan": "Dalam KBBI, nativisme adalah sikap menolak pengaruh, gagasan, atau kaum pendatang demi mempertahankan penduduk asli.", "sumberReferensi": "Arsip Soal USM STAN 2014 (TPA No. 2)", "isArchive": true},
  {"id": "ARSIP-TPA-2013-01", "subtes": "TPA", "aspek": "TPA Verbal - Antonim", "topik": "Antonim Akademik (USM STAN 2013)", "kesulitan": "Sedang", "soal": "Lawan kata (antonim) dari 'FILANTROPI' adalah...", "opsi": ["Kikir", "Ringan tangan", "Cekatan", "Kekuatan", "Pengampunan"], "kunci": 0, "tips": "Filantropi = cinta kasih / kedermawanan kepada sesama -> lawan katanya kikir.", "pembahasan": "Filantropi bermakna sifat dermawan atau cinta kasih kepada sesama manusia, sehingga lawan katanya adalah kikir.", "sumberReferensi": "Arsip Soal USM STAN 2013 (TPA No. 16)", "isArchive": true},
  {"id": "ARSIP-TPA-2011-01", "subtes": "TPA", "aspek": "TPA Verbal - Sinonim", "topik": "Sinonim Akademik (USM STAN 2011)", "kesulitan": "Mudah", "soal": "Padanan kata (sinonim) yang paling dekat dengan 'AKLIMATISASI' adalah...", "opsi": ["Adaptasi", "Depresi", "Regresi", "Resesi", "Asimilasi"], "kunci": 0, "tips": "Aklimatisasi (dari 'climate') adalah penyesuaian diri/adaptasi terhadap iklim atau lingkungan baru.", "pembahasan": "Menurut KBBI, aklimatisasi berarti penyesuaian diri dengan iklim, lingkungan, kondisi, atau suasana baru (adaptasi).", "sumberReferensi": "Arsip Soal USM STAN 2011 (TPA No. 7)", "isArchive": true},
  {"id": "ARSIP-TPA-2010-01", "subtes": "TPA", "aspek": "TPA Verbal - Kosakata", "topik": "Kosakata Ekonomi & Umum (USM STAN 2010)", "kesulitan": "Mudah", "soal": "Kata 'FAKULTATIF' memiliki makna yang paling dekat dengan...", "opsi": ["Tidak diwajibkan", "Tidak dianjurkan", "Masih dipertimbangkan", "Masih diperdebatkan", "Bersifat mutlak"], "kunci": 0, "tips": "Fakultatif = bersifat pilihan / tidak diwajibkan (sering dipakai dalam hukum dan akademik).", "pembahasan": "Dalam KBBI, fakultatif berarti tidak diwajibkan (tentang pelajaran, hari libur, aturan yang bersifat pilihan).", "sumberReferensi": "Arsip Soal USM STAN 2010 (TPA No. 2)", "isArchive": true},
  {"id": "ARSIP-TIU-2017-01", "subtes": "TIU", "aspek": "Kemampuan Numerik - Deret", "topik": "Deret Selisih Bilangan Prima (SPMB STAN 2017)", "kesulitan": "Sulit", "soal": "72, 70, 67, 62, 55, 44, ...", "opsi": ["31", "29", "33", "23", "35"], "kunci": 0, "tips": "Hitung selisih mundurnya: -2, -3, -5, -7, -11 (deret bilangan prima!). Maka berikutnya pasti -13.", "pembahasan": "Pola pengurangan menggunakan bilangan prima berurutan (-2, -3, -5, -7, -11, -13), sehingga 44 - 13 = 31.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TPA No. 81)", "isArchive": true},
  {"id": "ARSIP-TIU-2017-02", "subtes": "TIU", "aspek": "Kemampuan Numerik - Deret", "topik": "Deret Pengurangan Bilangan Kuadrat (SPMB STAN 2017)", "kesulitan": "Sedang", "soal": "151, 150, 146, 137, 121, 96, ...", "opsi": ["60", "64", "71", "47", "55"], "kunci": 0, "tips": "Cek selisihnya: -1, -4, -9, -16, -25 (kuadrat 1², 2², 3², 4², 5²), maka berikutnya -6² = -36.", "pembahasan": "Selisih tiap suku adalah -n²: 151-1=150, 150-4=146, 146-9=137, 137-16=121, 121-25=96, 96-36 = 60.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TPA No. 90)", "isArchive": true},
  {"id": "ARSIP-TIU-2017-03", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Silogisme Hipotetis & Tollens (SPMB STAN 2017)", "kesulitan": "Sedang", "soal": "Jika harga LPG 12 kg naik, maka permintaan LPG 3 kg akan naik. Jika permintaan LPG 3 kg naik, maka jumlah LPG 3 kg akan langka. Ternyata, jumlah LPG 3 kg di pasaran tidak langka. Simpulan yang sah adalah...", "opsi": ["Harga LPG 12 kg tidak naik", "Harga LPG 12 kg naik", "Harga LPG 3 kg naik", "Permintaan LPG 3 kg naik", "Harga LPG 3 kg tidak naik"], "kunci": 0, "tips": "p -> q dan q -> r menjadi p -> r. Karena ~r terjadi, maka simpulannya ~p.", "pembahasan": "Dengan silogisme hipotetis dan Modus Tollens, karena jumlah LPG 3 kg tidak langka (~r), maka harga LPG 12 kg tidak naik (~p).", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TPA No. 92)", "isArchive": true},
  {"id": "ARSIP-TIU-2016-01", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Proyek Terhenti & Tambahan Pekerja (SPMB STAN 2016)", "kesulitan": "Sedang", "soal": "Pembangunan sebuah gedung direncanakan selesai dalam 30 hari oleh 25 orang pekerja. Setelah dikerjakan selama 20 hari, pekerjaan dihentikan selama 8 hari. Agar gedung selesai tepat waktu, banyak pekerja tambahan yang dibutuhkan adalah...", "opsi": ["100 orang", "25 orang", "50 orang", "75 orang", "125 orang"], "kunci": 0, "tips": "Sisa beban = 10 hari × 25 pekerja = 250 orang-hari. Sisa waktu = 10 - 8 = 2 hari -> perlu 250/2 = 125 pekerja -> tambahan = 125 - 25 = 100 orang!", "pembahasan": "Sisa pekerjaan = (30 - 20) × 25 = 250 hari-orang. Sisa waktu efektif = 10 - 8 = 2 hari. Total pekerja dibutuhkan = 250/2 = 125 orang, sehingga tambahan pekerja = 125 - 25 = 100 orang.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2016 (TPA No. 67)", "isArchive": true},
  {"id": "ARSIP-TIU-2016-02", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Pekerjaan Bersama (SPMB STAN 2016)", "kesulitan": "Mudah", "soal": "Waktu yang dibutuhkan Ani untuk mencuci piring adalah 30 menit, sedangkan waktu yang dibutuhkan Budi adalah 60 menit. Jika keduanya bekerja bersama-sama, waktu yang dibutuhkan adalah...", "opsi": ["20 menit", "15 menit", "30 menit", "45 menit", "25 menit"], "kunci": 0, "tips": "Rumus cepat bersama: (t1 × t2) / (t1 + t2) = (30 × 60) / 90 = 20 menit.", "pembahasan": "1/t = 1/30 + 1/60 = 3/60 = 1/20 => t = 20 menit.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2016 (TPA No. 56)", "isArchive": true},
  {"id": "ARSIP-TIU-2014-01", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Diskon Bertingkat Mencari x (USM STAN 2014)", "kesulitan": "Sedang", "soal": "Sebuah buku mendapat diskon 2 kali berturut-turut, yaitu 20% dan x%. Jika diskon total efektif menjadi 36%, maka nilai x adalah...", "opsi": ["20", "16", "15", "12", "10"], "kunci": 0, "tips": "Harga bayar = 100% - 36% = 64%. Setelah diskon 20% sisa 80%. Maka 80% × (100% - x%) = 64% -> 100% - x% = 80% -> x = 20.", "pembahasan": "0,8 × (1 - x/100) = 1 - 0,36 = 0,64 => 1 - x/100 = 0,8 => x = 20%.", "sumberReferensi": "Arsip Soal USM STAN 2014 (TPA No. 56)", "isArchive": true},
  {"id": "ARSIP-TIU-2013-01", "subtes": "TIU", "aspek": "Kemampuan Numerik - Deret", "topik": "Deret Larik Ganda (USM STAN 2013)", "kesulitan": "Mudah", "soal": "8, 2, 16, 4, 24, 8, 32, 16, ..., ...", "opsi": ["40, 32", "40, 24", "32, 24", "48, 24", "48, 32"], "kunci": 0, "tips": "Larik ganjil: 8, 16, 24, 32 (+8 -> 40). Larik genap: 2, 4, 8, 16 (×2 -> 32).", "pembahasan": "Suku posisi ganjil selalu bertambah 8 (32 + 8 = 40), sedangkan suku posisi genap selalu dikali 2 (16 × 2 = 32).", "sumberReferensi": "Arsip Soal USM STAN 2013 (TPA No. 82)", "isArchive": true},
  {"id": "ARSIP-TIU-2009-01", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Kecepatan Menyusul (USM STAN 2009)", "kesulitan": "Sedang", "soal": "Moko berlari empat kali lebih cepat dari kecepatan Koko berjalan kaki. Koko menyelesaikan ujian pukul 13.00 WIB dan mulai berjalan pulang. Moko selesai pukul 13.12 WIB dan berlari mengejar Koko. Pada pukul berapakah Moko tepat menyusul Koko?", "opsi": ["13.16 WIB", "13.24 WIB", "13.28 WIB", "13.30 WIB", "13.20 WIB"], "kunci": 0, "tips": "Selisih waktu = 12 menit, kecepatan Moko = 4v, Koko = v. Waktu menyusul = (v × 12) / (4v - v) = 12 / 3 = 4 menit setelah 13.12!", "pembahasan": "t_susul = (v × 12 menit) / (4v - v) = 4 menit. Pukul 13.12 + 4 menit = 13.16 WIB.", "sumberReferensi": "Arsip Soal USM STAN 2009 (TPA No. 52)", "isArchive": true},
  {"id": "ARSIP-TBI-2017-01", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Negative Inversion 'Hardly ever' (SPMB STAN 2017)", "kesulitan": "Sulit", "soal": "Susan was self-reliant and hardly ever ______ any assistance from others.", "opsi": ["did she accept", "she accepted", "did she accepted", "she did accept", "accepted she"], "kunci": 0, "tips": "Ekspresi negatif 'hardly ever' memicu pola inversi: Auxiliary + Subject + V1 ('did she accept').", "pembahasan": "Karena kalimat berbentuk past tense ('was') dan terdapat negative adverb 'hardly ever', digunakan inversi 'did she accept'.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TBI No. 121)", "isArchive": true},
  {"id": "ARSIP-TBI-2017-02", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Subjunctive Passive 'Urged that' (SPMB STAN 2017)", "kesulitan": "Sulit", "soal": "The chairman urged that any objection during the meeting ______ politely by the members.", "opsi": ["be stated", "to be stated", "has stated", "is stated", "was stated"], "kunci": 0, "tips": "Kata kerja subjunctive 'urge + that' diikuti bentuk dasar 'be + V3' untuk kalimat pasif.", "pembahasan": "Struktur subjunctive pasif setelah 'urged that' adalah 'S + be + V3', yakni 'be stated'.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TBI No. 124)", "isArchive": true},
  {"id": "ARSIP-TBI-2017-03", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Inversion 'No sooner... than' (SPMB STAN 2017)", "kesulitan": "Sulit", "soal": "No sooner ______ the train station, than she changed her mind to go by bus.", "opsi": ["had she reached", "she had reached", "she reached", "did she reach", "has she reached"], "kunci": 0, "tips": "Pola baku 'No sooner + had + S + V3 + than + Simple Past'.", "pembahasan": "Ekspresi negatif 'No sooner' di awal kalimat diikuti inversi Past Perfect 'had she reached' sebelum klausa 'than + Simple Past'.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TBI No. 135)", "isArchive": true},
  {"id": "ARSIP-TBI-2017-04", "subtes": "TBI", "aspek": "TBI - Written Expression", "topik": "Error Recognition: Part of Speech (SPMB STAN 2017)", "kesulitan": "Sedang", "soal": "Identify the incorrect part in the sentence: 'Trustworthy legislators must be accountability for the promises they made to their voters.'", "opsi": ["accountability", "Trustworthy", "for", "their", "they made"], "kunci": 0, "tips": "Setelah 'must be' dibutuhkan kata sifat (adjective: 'accountable'), bukan kata benda ('accountability').", "pembahasan": "Kata 'accountability' (noun) harus diganti menjadi adjective 'accountable' karena berada setelah linking verb 'must be'.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2017 (TBI No. 152)", "isArchive": true},
  {"id": "ARSIP-TBI-2016-01", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Adverb of Place Inversion (SPMB STAN 2016)", "kesulitan": "Sulit", "soal": "In Indonesia's West Papua province ______ which is considered the global epicenter of tropical marine bio-diversity.", "opsi": ["lies Raja Ampat", "Raja Ampat lying", "Raja Ampat lies", "lying Raja Ampat", "does Raja Ampat lie"], "kunci": 0, "tips": "Jika kalimat diawali prepositional phrase penunjuk tempat ('In Indonesia's West Papua province'), pola inversi langsung Verb + Subject ('lies Raja Ampat').", "pembahasan": "Inversi adverb of place di awal kalimat menggunakan susunan Verb + Subject tanpa auxiliary: 'lies Raja Ampat'.", "sumberReferensi": "Arsip Soal SPMB PKN STAN 2016 (TBI No. 138)", "isArchive": true},
  {"id": "ARSIP-TBI-2015-01", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Passive Gerund after 'Avoid' (USM STAN 2015)", "kesulitan": "Sedang", "soal": "Although having excellent performance, some women avoid ______ so that they can take good care of their kids.", "opsi": ["being promoted", "to promote", "promoting", "having promoted", "promoted"], "kunci": 0, "tips": "'Avoid' diikuti gerund (V-ing); karena bermakna pasif ('dipromosikan'), gunakan 'being + V3'.", "pembahasan": "Kata kerja 'avoid' menuntut objek gerund; dalam bentuk pasif ('dipromosikan') menjadi 'being promoted'.", "sumberReferensi": "Arsip Soal USM PKN STAN 2015 (TBI No. 3)", "isArchive": true},
  {"id": "ARSIP-TBI-2014-01", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Conditional Type 3 Inversion (USM STAN 2014)", "kesulitan": "Sedang", "soal": "______ the announcement, he would have participated in the Balinese painting workshop.", "opsi": ["Had he known", "If he knew", "He had known", "If he has known", "Did he know"], "kunci": 0, "tips": "Main clause 'would have participated' menandakan Conditional Type 3 -> inversinya 'Had + S + V3'.", "pembahasan": "'Had he known' merupakan bentuk inversi resmi dari 'If he had known' pada Conditional Sentence Type 3.", "sumberReferensi": "Arsip Soal USM STAN 2014 (TBI No. 146)", "isArchive": true},
  {"id": "ARSIP-TBI-2013-01", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Multiple Number Comparison (USM STAN 2013)", "kesulitan": "Sedang", "soal": "Even though the next generation phone is thin, the program is ______ the last one.", "opsi": ["twice as complicated as", "as twice complicated as", "twice more complicated than", "more complicated than twice", "complicated twice as"], "kunci": 0, "tips": "Pola perbandingan kelipatan (half, twice, three times): Multiple + as + adj + as.", "pembahasan": "Bentuk baku perbandingan kelipatan adalah 'twice as + adjective + as', yaitu 'twice as complicated as'.", "sumberReferensi": "Arsip Soal USM STAN 2013 (TBI No. 131)", "isArchive": true},
  {"id": "ARSIP-TOEIC-01", "subtes": "TBI", "aspek": "TBI - Structure (TOEIC)", "topik": "Preposition of Deadline (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "All scholarship applicants must upload their verified transcripts ______ Friday afternoon to be included in the initial screening.", "opsi": ["by", "at", "within", "while", "on to"], "kunci": 0, "tips": "Untuk menyatakan batas waktu maksimal ('paling lambat Jumat sore'), gunakan preposisi 'by'.", "pembahasan": "Preposisi 'by' digunakan untuk menandai tenggat waktu (deadline) paling lambat pada titik waktu tertentu ('by Friday afternoon').", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Preposition of Deadline (Panduan Umum TOEIC / ETS)", "isArchive": true},
  {"id": "ARSIP-TOEIC-02", "subtes": "TBI", "aspek": "TBI - Written Expression (TOEIC)", "topik": "Error Recognition: Part of Speech (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Identify the incorrect part in the sentence: 'The annual budget briefing provides some usefulness guidance for newly appointed regional treasurers.'", "opsi": ["usefulness", "provides", "for", "newly appointed", "annual budget"], "kunci": 0, "tips": "Sebelum kata benda 'guidance' dibutuhkan kata sifat (adjective: 'useful'), bukan kata benda ('usefulness').", "pembahasan": "Frasa benda yang tepat adalah 'useful guidance' (adjective + noun), bukan 'usefulness guidance'.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Part of Speech: Adjective vs Noun (Panduan Umum TOEIC / ETS)", "isArchive": true},
  // ==================== ADAPTASI ORISINAL KOSAKATA AKADEMIK, GRAMMAR & READING (20 SOAL) ====================
  {"id": "ARSIP-TOEFL-VOC-01", "subtes": "TBI", "aspek": "TBI - Vocabulary (Confusing Words)", "topik": "Affect vs Effect (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Prolonged heavy rainfall can have a major ______ on harvest yields, and flooded roads often ______ intercity logistics.", "opsi": ["effect; affect", "affect; effect", "effect; effect", "affect; affect", "effective; affect"], "kunci": 0, "tips": "'Effect' umumnya kata benda (didahului 'a major ...'); 'affect' adalah kata kerja ('often ... intercity logistics').", "pembahasan": "Celah pertama membutuhkan kata benda (noun) 'effect' (dampak), sedangkan celah kedua membutuhkan kata kerja (verb) 'affect' (memengaruhi).", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Confusing Words (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-02", "subtes": "TBI", "aspek": "TBI - Vocabulary (Confusing Words)", "topik": "Infer vs Imply (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "Based on the auditor's cautious tone, the manager could ______ that the report needed revision, though the auditor did not explicitly ______ any wrongdoing.", "opsi": ["infer; imply", "imply; infer", "infer; infer", "imply; imply", "refer; imply"], "kunci": 0, "tips": "Pendengar/pembaca menyimpulkan ('infer'); pembicara/penulis menyiratkan ('imply').", "pembahasan": "'Infer' berarti menarik kesimpulan dari petunjuk yang diterima, sedangkan 'imply' berarti menyiratkan suatu maksud secara tidak langsung.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Confusing Words (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-03", "subtes": "TBI", "aspek": "TBI - Vocabulary (Confusing Words)", "topik": "Complementary vs Complimentary (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "The two departments offer ______ skills that strengthen the audit team, and every workshop attendee received a ______ digital handbook.", "opsi": ["complementary; complimentary", "complimentary; complementary", "complimentary; complimentary", "complementary; complementary", "complete; complimentary"], "kunci": 0, "tips": "'Complementary' (dengan 'e') = saling melengkapi; 'Complimentary' (dengan 'i') = gratis / cuma-cuma.", "pembahasan": "'Complementary skills' berarti keahlian yang saling melengkapi, sedangkan 'a complimentary digital handbook' berarti buku panduan digital gratis.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Confusing Words (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-04", "subtes": "TBI", "aspek": "TBI - Vocabulary (Confusing Words)", "topik": "Principal vs Principle (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Solar energy has become the island's ______ source of electricity, while the local council rejected coal subsidies on ______.", "opsi": ["principal; principle", "principle; principal", "principal; principal", "principle; principle", "principally; principle"], "kunci": 0, "tips": "'Principal' (berakhiran -al) = utama / pokok; 'Principle' (berakhiran -le) = prinsip / asas moral.", "pembahasan": "'Principal source' berarti sumber utama (adjective), sedangkan 'on principle' berarti berdasarkan prinsip/keyakinan moral (noun).", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Confusing Words (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-05", "subtes": "TBI", "aspek": "TBI - Vocabulary (Confusing Words)", "topik": "Disinterested vs Uninterested (Adaptasi Konsep)", "kesulitan": "Sulit", "soal": "To resolve the contract disagreement transparently, both companies agreed to consult a ______ mediator with no financial ties to either side.", "opsi": ["disinterested", "uninterested", "indifferent", "biased", "prejudiced"], "kunci": 0, "tips": "'Disinterested' dalam bahasa Inggris formal berarti netral/tidak memiliki kepentingan pribadi (impartial), berbeda dengan 'uninterested' (tidak tertarik).", "pembahasan": "'A disinterested mediator' berarti mediator yang objektif dan tidak memihak karena bebas dari benturan kepentingan.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Confusing Words (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-06", "subtes": "TBI", "aspek": "TBI - Vocabulary (Finance & Economy)", "topik": "Money & Finance: Tax Exemption (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Under the updated fiscal policy, certain medical supplies and school textbooks remain ______ from value-added tax to protect household purchasing power.", "opsi": ["exempt", "liable", "compulsory", "obliged", "mandatory"], "kunci": 0, "tips": "Kolokasi baku perpajakan: 'exempt from tax' (dibebaskan dari pajak) vs 'liable for tax' (wajib menanggung pajak).", "pembahasan": "Kata sifat 'exempt' yang diikuti preposisi 'from' menyatakan pembebasan dari kewajiban perpajakan tertentu.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Kosakata Keuangan & Ekonomi (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-07", "subtes": "TBI", "aspek": "TBI - Vocabulary (Finance & Economy)", "topik": "Money & Finance: Expenditure & Overdraft (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "Small business owners need to track operating revenue alongside weekly ______; withdrawing more cash than the available balance can trigger an expensive ______.", "opsi": ["expenditure; overdraft", "revenue; invoice", "receipt; dividend", "profit; mortgage", "salary; rebate"], "kunci": 0, "tips": "Pasangan 'revenue/income' (pemasukan) adalah 'expenditure' (pengeluaran); penarikan melebihi saldo rekening disebut 'overdraft' (cerukan).", "pembahasan": "'Expenditure' merujuk pada total pengeluaran/belanja, sedangkan 'overdraft' adalah kondisi penarikan dana melebihi saldo bank yang tersedia.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Kosakata Keuangan & Ekonomi (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-08", "subtes": "TBI", "aspek": "TBI - Vocabulary (Finance & Economy)", "topik": "Money & Finance: Idiom 'In the red / In the black' (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "After three consecutive quarters of declining ticket sales and rising fuel costs, the regional airline ended the fiscal year ______.", "opsi": ["in the red", "in the black", "on the level", "out of the question", "off the record"], "kunci": 0, "tips": "Idiom akuntansi: 'in the red' = defisit/rugi/saldo negatif; 'in the black' = surplus/untung/saldo positif.", "pembahasan": "Penurunan penjualan dan kenaikan biaya operasional menyebabkan kerugian, yang dalam idiom keuangan dinyatakan dengan 'in the red'.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Idiom Keuangan (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-09", "subtes": "TBI", "aspek": "TBI - Structure & Connectors", "topik": "Discourse Markers: Contrast (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Direct taxes such as income tax are levied on individuals and corporations, ______ indirect taxes are collected through the sale of goods and services.", "opsi": ["whereas", "unlike", "whereby", "moreover", "therefore"], "kunci": 0, "tips": "Karena diikuti klausa lengkap ('indirect taxes are collected...') yang menyatakan kontras, gunakan konjungsi 'whereas' (sedangkan).", "pembahasan": "'Whereas' menghubungkan dua klausa yang berlawanan secara setara, sedangkan 'unlike' hanya diikuti frasa benda (noun phrase).", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Discourse Markers (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-10", "subtes": "TBI", "aspek": "TBI - Structure & Connectors", "topik": "Condition & Requirement (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "Researchers may access the archived census dataset ______ they keep all individual respondent identities strictly confidential.", "opsi": ["on condition that", "in case of", "unless", "otherwise", "despite"], "kunci": 0, "tips": "Frasa syarat yang diikuti klausa Subjek + Verb ('they keep...') adalah 'on condition that' / 'provided that'.", "pembahasan": "'On condition that' (dengan syarat bahwa) tepat menghubungkan izin akses data dengan kewajiban menjaga kerahasiaan pada klausa berikutnya.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Conditional Connectors (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-11", "subtes": "TBI", "aspek": "TBI - Vocabulary (Phrasal Verbs)", "topik": "Phrasal Verbs in Academic Context (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "Thanks to automated cross-checking between tax and banking databases, shell companies can rarely ______ underreporting their annual revenue.", "opsi": ["get away with", "come down with", "look forward to", "run out of", "take after"], "kunci": 0, "tips": "'Get away with' = lolos dari hukuman atau sanksi atas pelanggaran yang dilakukan.", "pembahasan": "Phrasal verb 'get away with' berarti berhasil menghindari konsekuensi hukum atas tindakan yang melanggar aturan.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Phrasal Verbs Akademik (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-12", "subtes": "TBI", "aspek": "TBI - Vocabulary (Phrasal Verbs)", "topik": "Phrasal Verbs: Abolish / Eliminate (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "To speed up business licensing for micro-enterprises, several overlapping paper forms have been ______ by the ministry.", "opsi": ["done away with", "put up with", "caught up with", "fallen out with", "kept up with"], "kunci": 0, "tips": "'Do away with' bersinonim dengan 'abolish / eliminate' (menghapuskan/meniadakan).", "pembahasan": "Dalam bentuk pasif, 'have been done away with' berarti formulir kertas yang tumpang tindih tersebut telah dihapuskan.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Phrasal Verbs Akademik (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-13", "subtes": "TBI", "aspek": "TBI - Written Expression", "topik": "Word Forms: Nouns from Adjectives (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Identify the incorrect part in the sentence: 'Several economists emphasized the important of maintaining adequate foreign exchange reserves during global uncertainty.'", "opsi": ["important", "emphasized", "maintaining", "adequate", "during"], "kunci": 0, "tips": "Setelah artikel 'the' dan sebelum preposisi 'of' wajib berbentuk kata benda (noun: 'importance'), bukan kata sifat ('important').", "pembahasan": "Pola 'the + Noun + of' menuntut bentuk nomina 'importance', sehingga kata sifat 'important' harus diperbaiki.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Word Forms (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-14", "subtes": "TBI", "aspek": "TBI - Vocabulary (Synonyms)", "topik": "Academic Adjectives (Adaptasi Konsep)", "kesulitan": "Sulit", "soal": "In the sentence 'The minor fee adjustment had a negligible impact on daily commuter numbers,' the word 'negligible' is closest in meaning to...", "opsi": ["insignificant", "profound", "detrimental", "widespread", "compulsory"], "kunci": 0, "tips": "'Negligible' (berakar dari 'neglect' = dapat diabaikan) berarti sangat kecil / tidak signifikan ('insignificant').", "pembahasan": "'Negligible' bermakna terlalu kecil atau tidak cukup berarti untuk memengaruhi hasil secara nyata, sehingga bersinonim dengan 'insignificant'.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Academic Adjectives (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TOEFL-VOC-15", "subtes": "TBI", "aspek": "TBI - Vocabulary (Prefixes)", "topik": "Prefix 'Circum-' (Adaptasi Konsep)", "kesulitan": "Sulit", "soal": "Regulators continuously update procurement guidelines so that vendors cannot exploit technical loopholes to ______ competitive bidding rules.", "opsi": ["circumvent", "postpone", "cohabit", "transmute", "subordinate"], "kunci": 0, "tips": "Prefiks 'circum-' berarti mengelilingi/memutar; 'circumvent' = menyiasati atau menghindari aturan secara cerdik.", "pembahasan": "'Circumvent' bermakna mencari celah untuk menghindari atau mengelak dari suatu peraturan maupun prosedur resmi.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Prefixes Akademik (Wyatt, 2007)", "isArchive": true},
  {"id": "ARSIP-TWE-01", "subtes": "TBI", "aspek": "TBI - Reading Comprehension", "topik": "Vocabulary in Context: 'Deleterious' (Adaptasi Konsep)", "kesulitan": "Sulit", "soal": "Read the sentence: 'Sleep researchers warn that chronic exposure to bright smartphone screens late at night can have deleterious consequences for memory consolidation.' The word 'deleterious' is closest in meaning to...", "opsi": ["harmful", "entertaining", "temporary", "beneficial", "unavoidable"], "kunci": 0, "tips": "Perhatikan petunjuk konteks 'warn that chronic exposure...' -> dampak yang diperingatkan peneliti bersifat merugikan/berbahaya ('harmful').", "pembahasan": "Dalam kosakata akademik, 'deleterious' berarti menimbulkan kerusakan, kerugian, atau dampak buruk ('harmful / detrimental').", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Academic Reading & Essay Vocabulary (TWE / ETS)", "isArchive": true},
  {"id": "ARSIP-TWE-02", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Parallelism & Academic Comparison (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "Classroom lectures provide a foundation that is mainly conceptual, whereas laboratory internships offer training that is largely ______.", "opsi": ["practical", "practice", "practically", "practicing", "practitioner"], "kunci": 0, "tips": "Sejajarkan dengan kata sifat 'conceptual' -> klausa pembanding membutuhkan kata sifat 'practical'.", "pembahasan": "Struktur paralel kontras antara 'is mainly conceptual' (adjective) menuntut bentuk kata sifat 'practical' pada klausa kedua.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Parallelism dalam Esai Akademik (TWE / ETS)", "isArchive": true},
  {"id": "ARSIP-TWE-03", "subtes": "TBI", "aspek": "TBI - Reading Comprehension", "topik": "Main Argument Analysis (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Read the passage: 'Rapid urban growth has placed heavy pressure on municipal water supplies and green spaces. Because commuter rail networks remain limited in many growing districts, workers still depend largely on motorcycles and cars, intensifying congestion and air pollution.' Which policy aligns best with the author's concern?", "opsi": ["Expanding reliable public transit networks across developing urban districts", "Halting all residential construction near city centers permanently", "Removing sidewalks to create extra lanes for private vehicles", "Eliminating vehicle emissions inspections to cut commuter expenses", "Restricting commuter trains to weekend schedules only"], "kunci": 0, "tips": "Identifikasi akar masalah pada bacaan (keterbatasan kereta komuter -> ketergantungan kendaraan pribadi -> macet & polusi) -> solusi yang selaras adalah perluasan transportasi publik.", "pembahasan": "Penulis menyoroti bahwa terbatasnya jaringan rel komuter mendorong ketergantungan pada kendaraan pribadi, sehingga perluasan transportasi publik yang andal menjadi rekomendasi paling relevan.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Main Argument Analysis (TWE / ETS)", "isArchive": true},
  {"id": "ARSIP-TWE-04", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Subjunctive 'Recommend that' (Adaptasi Konsep)", "kesulitan": "Sedang", "soal": "The advisory panel recommended that first-year trainees ______ solely on memorizing formulas, since analytical judgment is equally critical in fieldwork.", "opsi": ["not rely", "do not rely", "will not rely", "did not rely", "not relying"], "kunci": 0, "tips": "Subjunctive negatif setelah 'recommended that': Subject + not + V1 (tanpa 'do/does/did/will').", "pembahasan": "Pola baku subjunctive negatif dalam bahasa Inggris formal adalah 'recommend that + Subject + not + bare infinitive' ('not rely').", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Subjunctive Mood (TWE / ETS)", "isArchive": true},
  {"id": "ARSIP-TWE-05", "subtes": "TBI", "aspek": "TBI - Reading Comprehension", "topik": "Vocabulary in Context: 'Indispensable' (Adaptasi Konsep)", "kesulitan": "Mudah", "soal": "Read the sentence: 'While automated dashboards accelerate financial monitoring, careful human verification remains indispensable for detecting subtle anomalies.' The word 'indispensable' is closest in meaning to...", "opsi": ["essential", "optional", "outdated", "expensive", "replaceable"], "kunci": 0, "tips": "'Indispensable' = mutlak diperlukan / tidak dapat digantikan ('essential / crucial').", "pembahasan": "'Indispensable' bermakna sangat penting dan tidak bisa ditiadakan, yang bersinonim langsung dengan 'essential'.", "sumberReferensi": "Diadaptasi secara orisinal dari konsep Academic Reading Vocabulary (TWE / ETS & Wyatt, 2007)", "isArchive": true},
  // ==================== REFERENSI ALL NEW TES CPNS 2018/2019 (TIM GARUDA EDUKA, 2018) (20 SOAL) ====================
  {"id": "ARSIP-CPNS-TWK-01", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Sejarah Konstitusi & Dekrit Presiden 5 Juli 1959", "kesulitan": "Mudah", "soal": "Kegagalan Badan Konstituante hasil Pemilu 1955 dalam merumuskan Undang-Undang Dasar baru mendorong Presiden Soekarno mengeluarkan Dekrit Presiden tanggal 5 Juli 1959. Salah satu isi pokok dekrit tersebut adalah...", "opsi": ["Pembubaran Konstituante serta pemberlakuan kembali UUD 1945 dan tidak berlakunya UUDS 1950", "Pembubaran DPR hasil Pemilu 1955 dan pembentukan negara serikat kembali", "Pengesahan Konstitusi RIS 1949 sebagai konstitusi tetap negara kesatuan", "Penetapan sistem pemerintahan parlementer dengan perdana menteri sebagai kepala pemerintahan", "Pelaksanaan amandemen pertama terhadap batang tubuh UUD 1945"], "kunci": 0, "tips": "3 isi Dekrit Presiden 5 Juli 1959: (1) Bubarkan Konstituante, (2) Berlakukan kembali UUD 1945 & tidak berlakunya UUDS 1950, (3) Bentuk MPRS & DPAS.", "pembahasan": "Dekrit Presiden 5 Juli 1959 menetapkan pembubaran Konstituante, berlakunya kembali UUD 1945 (menggantikan UUDS 1950), serta pembentukan MPRS dan DPAS dalam waktu sesingkat-singkatnya.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 24, 30, 69)", "isArchive": true},
  {"id": "ARSIP-CPNS-TWK-02", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Kesepakatan Dasar Amandemen UUD 1945", "kesulitan": "Sedang", "soal": "Dalam kurun waktu 1999–2002, MPR melaksanakan empat kali perubahan (amandemen) UUD 1945 dengan berpegang pada lima kesepakatan dasar. Berikut ini yang merupakan salah satu kesepakatan dasar dalam amandemen UUD 1945 adalah...", "opsi": ["Tidak mengubah Pembukaan UUD 1945 dan tetap mempertahankan bentuk Negara Kesatuan Republik Indonesia serta sistem presidensial", "Mengubah Pembukaan UUD 1945 agar selaras dengan sistem pemerintahan parlementer", "Menghapuskan seluruh batang tubuh lama dan menggantinya dengan naskah konstitusi baru secara total", "Mengubah bentuk negara kesatuan menjadi negara federasi guna memperluas otonomi daerah", "Mengembalikan kedudukan MPR sebagai lembaga tertinggi negara di atas seluruh lembaga lain"], "kunci": 0, "tips": "5 kesepakatan dasar amandemen: Pembukaan tetap, NKRI tetap, Presidensial tetap, Penjelasan normatif masuk pasal, perubahan secara adendum.", "pembahasan": "Lima kesepakatan dasar amandemen UUD 1945 adalah: tidak mengubah Pembukaan, mempertahankan NKRI, mempertegas sistem presidensial, memasukkan penjelasan normatif ke pasal-pasal, dan dilakukan secara adendum.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 31–34)", "isArchive": true},
  {"id": "ARSIP-CPNS-TWK-03", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Prinsip Bhinneka Tunggal Ika (Tantularisme)", "kesulitan": "Sulit", "soal": "Dalam prinsip Bhinneka Tunggal Ika yang berakar dari Kakawin Sutasoma karya Mpu Tantular, persatuan bangsa dibangun tanpa melebur atau membentuk agama/identitas baru dari unsur-unsur yang berbeda, melainkan mencari titik temu kesepakatan bersama (konvergen). Paham ini disebut juga sebagai...", "opsi": ["Tantularisme, bukan sinkretisme", "Sinkretisme, bukan inklusivisme", "Sektarianisme, bukan pluralisme", "Divergensi, bukan konvergensi", "Eksklusivisme, bukan akomodatif"], "kunci": 0, "tips": "Bhinneka Tunggal Ika = Tantularisme (mengakui tiap unsur apa adanya dan mencari common denominator), bukan sinkretisme (mencampur jadi satu ajaran baru).", "pembahasan": "Prinsip Bhinneka Tunggal Ika bersifat konvergen dan inklusif—tidak membentuk konsep/agama baru dari pencampuran unsur (sinkretisme), melainkan berpegang pada paham Tantularisme.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 37–38)", "isArchive": true},
  {"id": "ARSIP-CPNS-TWK-04", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Sifat Kedaulatan menurut Jean Bodin", "kesulitan": "Sedang", "soal": "Menurut Jean Bodin, kedaulatan sebagai kekuasaan tertinggi dalam negara memiliki empat sifat pokok. Sifat kedaulatan yang berarti kekuasaan itu tetap ada selama negara berdiri meskipun pemegang kekuasaannya berganti-ganti adalah...", "opsi": ["Abadi (permanen)", "Asli", "Tunggal", "Tidak terbatas", "Terbagi"], "kunci": 0, "tips": "4 sifat kedaulatan Jean Bodin: Asli (bukan dari kekuasaan lebih tinggi), Abadi (tetap ada selama negara berdiri), Tunggal (satu-satunya), Tidak terbatas.", "pembahasan": "Sifat 'abadi' (permanen) berarti kedaulatan tetap melekat pada negara selama negara tersebut berdiri walaupun kepala negara atau pemerintahannya silih berganti.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 42)", "isArchive": true},
  {"id": "ARSIP-CPNS-TWK-05", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Hak-Hak Dewan Perwakilan Rakyat (DPR)", "kesulitan": "Mudah", "soal": "Dalam menjalankan fungsi pengawasan terhadap pemerintah, hak DPR untuk melakukan penyelidikan terhadap kebijakan pemerintah yang penting dan strategis serta berdampak luas pada kehidupan bermasyarakat dan bernegara disebut...", "opsi": ["Hak angket", "Hak interpelasi", "Hak imunitas", "Hak budget", "Hak inisiatif"], "kunci": 0, "tips": "Bedakan 3 hak pengawasan DPR: Interpelasi = meminta keterangan; Angket = menyelidiki; Menyatakan pendapat = menindaklanjuti hasil interpelasi/angket.", "pembahasan": "Hak angket adalah hak DPR untuk melakukan penyelidikan terhadap pelaksanaan undang-undang/kebijakan pemerintah yang diduga bertentangan dengan peraturan perundang-undangan.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 45–46)", "isArchive": true},
  {"id": "ARSIP-CPNS-TWK-06", "subtes": "TWK", "aspek": "Nasionalisme", "topik": "Indische Partij & Tiga Serangkai", "kesulitan": "Mudah", "soal": "Organisasi politik pertama yang secara tegas memperjuangkan cita-cita kesatuan nasional Indonesia (Hindia) dan persamaan hak bagi semua golongan yang didirikan di Bandung pada 25 Desember 1912 oleh Tiga Serangkai adalah...", "opsi": ["Indische Partij", "Sarekat Dagang Islam", "Perhimpunan Indonesia", "Partai Indonesia Raya (Parindra)", "Gabungan Politik Indonesia (GAPI)"], "kunci": 0, "tips": "Tiga Serangkai (Douwes Dekker, dr. Cipto Mangunkusumo, Suwardi Suryaningrat / Ki Hajar Dewantara) mendirikan Indische Partij tahun 1912.", "pembahasan": "Indische Partij didirikan pada 25 Desember 1912 di Bandung oleh Tiga Serangkai dengan tujuan menumbuhkan kesatuan nasional dan persamaan hak seluruh penduduk Hindia.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 57)", "isArchive": true},
  {"id": "ARSIP-CPNS-TWK-07", "subtes": "TWK", "aspek": "Nasionalisme", "topik": "Konferensi Asia-Afrika (KAA) 1955", "kesulitan": "Sedang", "soal": "Konferensi Asia-Afrika yang berlangsung pada 18–25 April 1955 di Gedung Merdeka, Bandung, diprakarsai oleh lima negara sponsor (Konferensi Colombo dan Bogor) dan melahirkan sepuluh prinsip perdamaian dunia yang dikenal sebagai...", "opsi": ["Dasasila Bandung", "Deklarasi Bangkok", "Deklarasi Beograd", "Piagam Atlantik", "Piagam Jakarta"], "kunci": 0, "tips": "KAA 1955 = Dasasila Bandung; ASEAN 1967 = Deklarasi Bangkok; GNB 1961 = Deklarasi Beograd.", "pembahasan": "KAA Bandung tahun 1955 yang dihadiri 29 negara menghasilkan Dasasila Bandung (Bandung Declaration) sebagai pedoman hidup berdampingan secara damai dan antikolonialisme.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 77–78)", "isArchive": true},
  {"id": "ARSIP-CPNS-TWK-08", "subtes": "TWK", "aspek": "Nasionalisme", "topik": "Deklarasi ASEAN 8 Agustus 1967", "kesulitan": "Mudah", "soal": "Deklarasi Bangkok tanggal 8 Agustus 1967 yang menandai berdirinya ASEAN ditandatangani oleh lima menteri luar negeri negara pemrakarsa. Utusan dari Indonesia dan Singapura yang menandatangani deklarasi tersebut adalah...", "opsi": ["Adam Malik dan S. Rajaratnam", "Ali Sastroamidjoyo dan Lee Kuan Yew", "Mohammad Hatta dan Thanat Khoman", "Adam Malik dan Narciso Ramos", "Subandrio dan Tun Abdul Razak"], "kunci": 0, "tips": "5 pendiri ASEAN: Adam Malik (Indonesia), Tun Abdul Razak (Malaysia), S. Rajaratnam (Singapura), Narciso Ramos (Filipina), Thanat Khoman (Thailand).", "pembahasan": "Lima penandatangan Deklarasi ASEAN di Bangkok (1967) adalah Adam Malik (Indonesia), Tun Abdul Razak (Malaysia), S. Rajaratnam (Singapura), Narciso Ramos (Filipina), dan Thanat Khoman (Thailand).", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 78–79)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-01", "subtes": "TIU", "aspek": "Kemampuan Verbal - Sinonim", "topik": "Kosakata Akademik (Garuda Eduka, 2018)", "kesulitan": "Mudah", "soal": "Sinonim yang paling tepat untuk kata 'GALAT' adalah...", "opsi": ["Keliru / cacat", "Yakin", "Valid", "Pasti", "Mutlak"], "kunci": 0, "tips": "Trik eliminasi: empat opsi lainnya (yakin, valid, pasti, mutlak) bermakna sama/positif, hanya 'keliru/cacat' yang berbeda!", "pembahasan": "Dalam KBBI, galat berarti kekeliruan, kesalahan, atau cacat.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 84 & 89)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-02", "subtes": "TIU", "aspek": "Kemampuan Verbal - Sinonim", "topik": "Kosakata Akademik (Garuda Eduka, 2018)", "kesulitan": "Sedang", "soal": "Sinonim yang paling tepat untuk kata 'UGAHARI' adalah...", "opsi": ["Sederhana / sedang", "Mewah / berlebih", "Khayalan / utopis", "Jahat / virulen", "Puncak / zenit"], "kunci": 0, "tips": "Ugahari = bersahaja, sedang, pertengahan, tidak berlebihan (sederhana).", "pembahasan": "Menurut KBBI, ugahari bermakna sedang, pertengahan, atau sederhana (tidak berlebih-lebihan).", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 95)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-03", "subtes": "TIU", "aspek": "Kemampuan Verbal - Sinonim", "topik": "Kosakata Akademik (Garuda Eduka, 2018)", "kesulitan": "Sulit", "soal": "Kata 'SWATANTRA' memiliki persamaan makna yang paling dekat dengan...", "opsi": ["Otonomi", "Pengawasan", "Peralihan", "Kecenderungan", "Upacara"], "kunci": 0, "tips": "Swa- berarti sendiri; swatantra = pemerintahan sendiri / otonomi (daerah swatantra = daerah otonom).", "pembahasan": "Dalam tata negara dan KBBI, swatantra berarti pemerintahan sendiri atau otonomi.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 94)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-04", "subtes": "TIU", "aspek": "Kemampuan Verbal - Antonim", "topik": "Antonim Kata Arkais (Garuda Eduka, 2018)", "kesulitan": "Sulit", "soal": "Lawan kata (antonim) yang paling tepat untuk 'ANGGARA' adalah...", "opsi": ["Jinak", "Liar", "Buas", "Halus", "Malu"], "kunci": 0, "tips": "Anggara dalam KBBI berarti buas/liar (perhatikan opsi 'liar' dan 'buas' adalah sinonimnya, sehingga lawannya adalah 'jinak').", "pembahasan": "Anggara bermakna buas atau liar; oleh karena itu lawan katanya yang tepat adalah jinak.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 97–98)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-05", "subtes": "TIU", "aspek": "Kemampuan Verbal - Antonim", "topik": "Antonim Kata (Garuda Eduka, 2018)", "kesulitan": "Sulit", "soal": "Lawan kata (antonim) yang paling tepat untuk 'GEGAI' adalah...", "opsi": ["Kuat / kokoh", "Rapuh", "Longgar", "Fana", "Abstrak"], "kunci": 0, "tips": "Gegai berarti mudah lepas/tidak kuat buatannya (rapuh/longgar), maka antonimnya adalah kuat/kokoh.", "pembahasan": "Dalam KBBI, gegai bermakna tidak kukuh atau mudah lepas, sehingga lawan katanya adalah kuat atau kokoh.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 99)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-06", "subtes": "TIU", "aspek": "Kemampuan Verbal - Kelompok Kata", "topik": "Tes Kelompok Kata (Garuda Eduka, 2018)", "kesulitan": "Mudah", "soal": "Pilihlah satu kata berikut yang TIDAK termasuk dalam kelompoknya!", "opsi": ["Kuningan", "Tembaga", "Seng", "Aluminium", "Besi"], "kunci": 0, "tips": "Bandingkan sifat unsurnya: empat di antaranya adalah unsur logam murni, satu lainnya adalah logam paduan (aloi).", "pembahasan": "Tembaga, seng, aluminium, dan besi adalah logam murni (unsur kimia), sedangkan kuningan adalah logam paduan antara tembaga dan seng.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 105)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-07", "subtes": "TIU", "aspek": "Kemampuan Verbal - Kelompok Kata", "topik": "Tes Kelompok Kata (Garuda Eduka, 2018)", "kesulitan": "Mudah", "soal": "Pilihlah satu kata berikut yang TIDAK termasuk dalam kelompoknya!", "opsi": ["Marmer", "Kecubung", "Rubi", "Safir", "Opal"], "kunci": 0, "tips": "Kelompokkan berdasarkan kategori: empat lainnya adalah batu mulia/permata.", "pembahasan": "Kecubung, rubi, safir, dan opal tergolong batu mulia (permata), sedangkan marmer adalah batuan metamorf untuk konstruksi dan pahatan.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 106)", "isArchive": true},
  {"id": "ARSIP-CPNS-TIU-08", "subtes": "TIU", "aspek": "Kemampuan Numerik - Berhitung", "topik": "Konversi Satuan Waktu & Kuantitas (Garuda Eduka, 2018)", "kesulitan": "Mudah", "soal": "Seorang kolektor menyimpan arsip selama 2 windu ditambah 3 lustrum, lalu memesan 1,5 gros dan 3 kodi map arsip. Total lama penyimpanan arsip dan total jumlah map arsip berturut-turut adalah...", "opsi": ["31 tahun dan 276 buah", "26 tahun dan 240 buah", "31 tahun dan 216 buah", "29 tahun dan 276 buah", "34 tahun dan 260 buah"], "kunci": 0, "tips": "1 windu = 8 tahun, 1 lustrum = 5 tahun; 1 gros = 144 buah, 1 kodi = 20 buah.", "pembahasan": "Waktu = 2(8) + 3(5) = 16 + 15 = 31 tahun. Jumlah map = 1,5(144) + 3(20) = 216 + 60 = 276 buah.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 110–111)", "isArchive": true},
  {"id": "ARSIP-CPNS-TPA-01", "subtes": "TPA", "aspek": "TPA Verbal - Analogi", "topik": "Analogi Ganda Metamorfosis (Garuda Eduka, 2018)", "kesulitan": "Mudah", "soal": "BERUDU : ... = LARVA : ...", "opsi": ["Katak muda : Kepompong", "Kecebong : Pupa", "Telur : Daun", "Perubahan : Perkembangan", "Ikan : Kupu-kupu"], "kunci": 0, "tips": "Cari urutan tahap perkembangan/metamorfosis tepat setelah tahap pertama.", "pembahasan": "Tahap metamorfosis setelah berudu adalah katak muda, sebagaimana tahap metamorfosis setelah larva adalah kepompong.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 104)", "isArchive": true},
  {"id": "ARSIP-CPNS-TPA-02", "subtes": "TPA", "aspek": "TPA Kuantitatif - Aritmatika Sosial", "topik": "Bruto, Neto, Tara & Keuntungan (Garuda Eduka, 2018)", "kesulitan": "Sedang", "soal": "Seorang pedagang membeli sekarung beras dengan bruto 50 kg dan tara 2% seharga Rp588.000,00. Jika seluruh beras dijual kembali seharga Rp13.500,00 per kg neto, persentase keuntungan pedagang tersebut adalah...", "opsi": ["12,5%", "10%", "15%", "12%", "8,5%"], "kunci": 0, "tips": "Tara = 2% × 50 = 1 kg -> Neto = 49 kg. Harga beli per kg neto = 588.000 / 49 = Rp12.000. Untung = 1.500 / 12.000 = 1/8 = 12,5%!", "pembahasan": "Neto = 50 - (2% × 50) = 49 kg. Harga beli per kg neto = Rp588.000 / 49 = Rp12.000. Untung per kg = Rp13.500 - Rp12.000 = Rp1.500. Persentase untung = (1.500 / 12.000) × 100% = 12,5%.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 112)", "isArchive": true},
  {"id": "ARSIP-CPNS-TPA-03", "subtes": "TPA", "aspek": "TPA Kuantitatif - Statistika", "topik": "Kuartil Data Terurut (Garuda Eduka, 2018)", "kesulitan": "Sedang", "soal": "Diketahui data nilai simulasi 11 peserta yang telah diurutkan: 60, 65, 70, 72, 75, 80, 82, 85, 88, 90, 95. Selisih antara kuartil atas (Q₃) dan kuartil bawah (Q₁) data tersebut adalah...", "opsi": ["18", "15", "20", "16", "22"], "kunci": 0, "tips": "Untuk n = 11 (ganjil): Q₁ = data ke-¼(11+1) = data ke-3; Q₃ = data ke-¾(11+1) = data ke-9.", "pembahasan": "Q₁ = data ke-3 = 70; Q₃ = data ke-9 = 88. Maka jangkauan antarkuartil (Q₃ - Q₁) = 88 - 70 = 18.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 113)", "isArchive": true},
  {"id": "ARSIP-CPNS-TPA-04", "subtes": "TPA", "aspek": "TPA Kuantitatif - Geometri", "topik": "Volume Limas & Balok (Garuda Eduka, 2018)", "kesulitan": "Sedang", "soal": "Sebuah limas segi empat tegak memiliki alas persegi panjang berukuran panjang 12 cm dan lebar 8 cm serta tinggi limas 15 cm. Volume limas tersebut adalah...", "opsi": ["480 cm³", "1.440 cm³", "720 cm³", "360 cm³", "540 cm³"], "kunci": 0, "tips": "Volume limas = (1/3) × Luas alas × tinggi = (1/3) × (12 × 8) × 15.", "pembahasan": "V = (1/3) × (12 × 8) × 15 = 96 × 5 = 480 cm³.", "sumberReferensi": "Tim Garuda Eduka (2018), All New Tes CPNS 2018/2019 (hlm. 117)", "isArchive": true},
  // ==================== INTEGRASI 12+ BUKU REFERENSI AKADEMIK & BANK SOAL TERVERIFIKASI (30 SOAL) ====================
  {"id": "LIT-TWK-01", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Supremasi Konstitusi & Checks and Balances (Asshiddiqie, 2019)", "kesulitan": "Sulit", "soal": "Pasca perubahan UUD NRI Tahun 1945, sistem ketatanegaraan Indonesia tidak lagi menempatkan MPR sebagai lembaga tertinggi negara, melainkan menganut prinsip supremasi konstitusi dengan mekanisme checks and balances. Konsekuensi yuridis utama dari perubahan struktur tersebut adalah...", "opsi": ["Seluruh lembaga negara berkedudukan sederajat di bawah UUD 1945 dan saling mengawasi sesuai kewenangan konstitusional masing-masing", "Presiden memiliki kewenangan membubarkan DPR apabila rancangan undang-undang strategis ditolak", "Mahkamah Agung berwenang membatalkan putusan Mahkamah Konstitusi melalui upaya hukum peninjauan kembali", "MPR tetap berwenang menetapkan Garis-Garis Besar Haluan Negara yang mengikat langsung secara hukum terhadap Presiden", "Dewan Perwakilan Daerah memiliki hak penuh mengesahkan undang-undang APBN tanpa persetujuan DPR"], "kunci": 0, "tips": "Prinsip supremasi konstitusi (Jimly Asshiddiqie): UUD 1945 adalah hukum tertinggi; tidak ada lagi lembaga tertinggi negara—semua lembaga tinggi bersifat sejajar (horizontal) dan saling mengimbangi.", "pembahasan": "Setelah amandemen UUD 1945, supremasi MPR bergeser menjadi supremasi konstitusi. Lembaga-lembaga negara (MPR, DPR, DPD, Presiden, MA, MK, BPK) berkedudukan sejajar dan saling mengawasi (checks and balances).", "sumberReferensi": "Asshiddiqie, J. (2019). Pengantar Ilmu Hukum Tata Negara (ISBN 978-979-769-210-0)", "isBookLit": true},
  {"id": "LIT-TWK-02", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Sifat Putusan Mahkamah Konstitusi (Asshiddiqie, 2019)", "kesulitan": "Sedang", "soal": "Dalam hukum tata negara Indonesia, putusan Mahkamah Konstitusi dalam perkara pengujian undang-undang terhadap UUD 1945 bersifat 'final and binding' serta berlaku 'erga omnes'. Makna asas 'erga omnes' tersebut adalah...", "opsi": ["Putusan mengikat secara umum bagi seluruh warga negara dan lembaga negara, bukan hanya bagi pemohon perkara", "Putusan hanya berlaku bagi pihak pemohon yang mengajukan gugatan ke Mahkamah Konstitusi", "Putusan dapat diajukan banding ke Mahkamah Agung dalam jangka waktu 14 hari kerja", "Putusan baru berlaku efektif setelah mendapat persetujuan tertulis dari Presiden dan DPR", "Putusan berlaku surut membatalkan seluruh peristiwa hukum sejak tahun 1945"], "kunci": 0, "tips": "'Erga omnes' (bahasa Latin: terhadap semua) = mengikat seluruh rakyat dan penyelenggara negara secara umum.", "pembahasan": "Pengujian undang-undang di MK bersifat abstrak untuk kepentingan umum sehingga putusannya berlaku erga omnes (mengikat semua pihak) sejak diucapkan dalam sidang pleno terbuka.", "sumberReferensi": "Asshiddiqie, J. (2019). Pengantar Ilmu Hukum Tata Negara (ISBN 978-979-769-210-0)", "isBookLit": true},
  {"id": "LIT-TWK-03", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Konvensi Ketatanegaraan (Asshiddiqie, 2019)", "kesulitan": "Sedang", "soal": "Pidato Kenegaraan Presiden di hadapan sidang bersama DPR dan DPD setiap tanggal 16 Agustus menjelang peringatan Hari Kemerdekaan RI tidak diatur secara eksplisit dalam pasal UUD 1945, tetapi terus dilaksanakan secara ajek setiap tahun. Dalam ilmu hukum tata negara, praktik tersebut merupakan contoh...", "opsi": ["Konvensi ketatanegaraan (hukum dasar tidak tertulis)", "Peraturan Pemerintah Pengganti Undang-Undang", "Yurisprudensi tetap peradilan tata usaha negara", "Ketetapan Majelis Permusyawaratan Rakyat", "Keputusan Presiden bersifat mengatur (regeling)"], "kunci": 0, "tips": "Kebiasaan ketatanegaraan yang dilakukan berulang-ulang dan tidak bertentangan dengan UUD 1945 disebut Konvensi.", "pembahasan": "Konvensi ketatanegaraan adalah kebiasaan yang terpelihara dalam praktik penyelenggaraan negara untuk melengkapi kekosongan aturan tertulis tanpa bertentangan dengan UUD 1945.", "sumberReferensi": "Asshiddiqie, J. (2019). Pengantar Ilmu Hukum Tata Negara (ISBN 978-979-769-210-0)", "isBookLit": true},
  {"id": "LIT-TWK-04", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Fungsi APBN dalam Hukum Keuangan Negara (Tjandra, 2019)", "kesulitan": "Sedang", "soal": "Ketika pemerintah menggunakan instrumen APBN berupa pemberian subsidi energi tepat sasaran dan bantuan sosial untuk mengurangi kesenjangan pendapatan antarkelompok masyarakat, fungsi APBN yang sedang dijalankan secara dominan adalah...", "opsi": ["Fungsi distribusi", "Fungsi otorisasi", "Fungsi pengawasan", "Fungsi perencanaan", "Fungsi pencatatan"], "kunci": 0, "tips": "Bedakan 3 fungsi ekonomi APBN: Alokasi (pengadaan barang publik/lapangan kerja), Distribusi (pemerataan/keadilan via subsidi & bansos), Stabilisasi (menjaga inflasi/krisis ekonomi).", "pembahasan": "Sesuai Pasal 3 ayat (4) UU No. 17 Tahun 2003 dan teori Hukum Keuangan Negara (Tjandra), fungsi distribusi mengarahkan kebijakan anggaran untuk memperhatikan rasa keadilan dan kepatutan guna pemerataan kesejahteraan.", "sumberReferensi": "Tjandra, W. R. (2019). Hukum Keuangan Negara (ISBN 978-979-025-957-7)", "isBookLit": true},
  {"id": "LIT-TWK-05", "subtes": "TWK", "aspek": "Integritas", "topik": "Pemisahan Fungsi Pengelolaan Keuangan Negara (Tjandra, 2019)", "kesulitan": "Sulit", "soal": "Dalam asas pengendalian intern pengelolaan keuangan negara, dikenal pemisahan tegas antara pemegang kewenangan administratif (otorisator/ordonatur) dengan pemegang kewenangan kebendaharaan (bendaharawan). Tujuan utama pemisahan kewenangan tersebut adalah...", "opsi": ["Mencegah terjadinya penyalahgunaan wewenang dan kecurangan melalui mekanisme saling uji (check and balance) internal", "Mempercepat pencairan dana tunai tanpa perlu verifikasi bukti pertanggungjawaban belanja", "Menghilangkan kewajiban pemeriksaan eksternal oleh Badan Pemeriksa Keuangan", "Memusatkan seluruh tanggung jawab kerugian negara hanya pada staf pelaksana paling bawah", "Memungkinkan pejabat pembuat komitmen menyimpan langsung uang persediaan di rekening pribadi"], "kunci": 0, "tips": "Prinsip hukum keuangan negara (UU 1/2004): Pengguna Anggaran (administratif) dipisah dari Bendahara Umum/Bendahara (komptabel) untuk menciptakan sistem saling uji.", "pembahasan": "Pemisahan kewenangan administratif (Chief Operational Officer) dan kewenangan kebendaharaan (Chief Financial Officer) bertujuan mewujudkan mekanisme saling uji (internal check) dan akuntabilitas pengelolaan kas negara.", "sumberReferensi": "Tjandra, W. R. (2019). Hukum Keuangan Negara (ISBN 978-979-025-957-7)", "isBookLit": true},
  {"id": "LIT-TWK-06", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Asas Universalitas & Kesatuan APBN (Tjandra, 2019)", "kesulitan": "Sedang", "soal": "Asas pengelolaan anggaran negara yang mengharuskan setiap transaksi keuangan ditampilkan secara utuh dalam dokumen anggaran tanpa saling mengurangkan antara penerimaan dan pengeluaran (non-kompensasi) disebut asas...", "opsi": ["Asas universalitas", "Asas tahunan", "Asas spesialitas", "Asas desentralisasi", "Asas kerahasiaan"], "kunci": 0, "tips": "4 asas klasik APBN: Tahunan (1 tahun anggaran), Universalitas (utuh/bruto tanpa potongan langsung), Kesatuan (satu dokumen), Spesialitas (pos belanja jelas).", "pembahasan": "Asas universalitas (kelengkapan) menuntut agar seluruh penerimaan dan pengeluaran negara dicatat secara utuh (bruto) dalam dokumen APBN agar transparan dan dapat diaudit.", "sumberReferensi": "Tjandra, W. R. (2019). Hukum Keuangan Negara (ISBN 978-979-025-957-7)", "isBookLit": true},
  {"id": "LIT-TWK-07", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Kausalitas Asal Mula Pancasila (Kaelan, 2016)", "kesulitan": "Sulit", "soal": "Menurut Prof. Kaelan (mengacu teori kausalitas Notonagoro), nilai-nilai Pancasila sejatinya telah lama hidup dalam adat istiadat, kebudayaan, dan nilai religius bangsa Indonesia sendiri jauh sebelum negara merdeka. Asal mula bahan Pancasila tersebut dikenal dengan istilah...", "opsi": ["Causa materialis", "Causa formalis", "Causa efisien", "Causa finalis", "Causa aksidental"], "kunci": 0, "tips": "4 Causa Pancasila: Materialis (bahan dari budaya/agama bangsa), Formalis (bentuk rumusan di BPUPKI), Efisien (pengesahan oleh PPKI 18 Agt 1945), Finalis (tujuan sebagai dasar negara).", "pembahasan": "Causa materialis (asal mula bahan) menunjukkan bahwa unsur-unsur Pancasila digali dari nilai adat, budaya, dan religiositas bangsa Indonesia sendiri.", "sumberReferensi": "Kaelan. (2016). Pendidikan Pancasila (ISBN 978-979-8658-11-2)", "isBookLit": true},
  {"id": "LIT-TWK-08", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Susunan Hierarkis-Piramidal Pancasila (Kaelan, 2016)", "kesulitan": "Sedang", "soal": "Pancasila merupakan satu kesatuan sistem nilai yang bersifat hierarkis dan berbentuk piramidal. Makna dari susunan hierarkis-piramidal tersebut adalah...", "opsi": ["Sila-sila yang berada di depan menjiwai dan meliputi sila-sila di belakangnya, sedangkan sila di belakang dijiwai oleh sila-sila sebelumnya", "Sila kelima memiliki kedudukan hukum lebih tinggi daripada sila pertama dalam penyelenggaraan negara", "Setiap sila berdiri sendiri secara terpisah dan dapat diamalkan secara parsial sesuai kepentingan golongan", "Sila pertama hingga keempat dapat diubah melalui amandemen selama sila kelima tetap dipertahankan", "Hanya sila ketiga yang bersifat mengikat secara konstitusional bagi seluruh aparatur negara"], "kunci": 0, "tips": "Hierarkis-piramidal (Kaelan): Sila 1 menjadi basis moral yang menjiwai sila 2, 3, 4, 5 secara berjenjang dan tak terpisahkan.", "pembahasan": "Dalam susunan hierarkis-piramidal, setiap sila di depan mendasari dan menjiwai sila berikutnya (misalnya Kemanusiaan yang Adil dan Beradab dijiwai Ketuhanan YME dan menjiwai Persatuan Indonesia).", "sumberReferensi": "Kaelan. (2016). Pendidikan Pancasila (ISBN 978-979-8658-11-2)", "isBookLit": true},
  {"id": "LIT-TWK-09", "subtes": "TWK", "aspek": "Nasionalisme", "topik": "Penalaran Kasus Nasionalisme Ekonomi (Winartha, 2026)", "kesulitan": "Sedang", "soal": "Dalam era perdagangan digital global, produk impor murah membanjiri lokapasar domestik hingga mengancam keberlangsungan UMKM dalam negeri. Kebijakan pemerintah menerapkan bea masuk anti-dumping serta kewajiban Tingkat Komponen Dalam Negeri (TKDN) pada pengadaan pemerintah merupakan wujud implementasi...", "opsi": ["Nasionalisme ekonomi dan bela negara nonmiliter untuk melindungi kemandirian industri nasional", "Chauvinisme perdagangan yang menutup seluruh hubungan diplomatik dengan negara mitra", "Individualisme ekonomi yang menyerahkan sepenuhnya harga pasar tanpa regulasi negara", "Sentralisme absolut yang menghapuskan peran pemerintah daerah dalam pembinaan UMKM", "Proteksionisme ilegal yang melanggar amanat Pasal 33 UUD NRI Tahun 1945"], "kunci": 0, "tips": "Soal TWK modern berbasis penalaran kasus: cari opsi yang menghubungkan kebijakan fiskal/ekonomi dengan kemandirian bangsa secara proporsional.", "pembahasan": "Penerapan instrumen fiskal (bea masuk anti-dumping) dan afirmasi TKDN merupakan bentuk nyata bela negara di bidang ekonomi serta nasionalisme konstruktif sesuai Pasal 33 UUD 1945.", "sumberReferensi": "Winartha, D. A. (2026). Buku Paten Kisi-Kisi Resmi CPNS 2026 (ISBN 978-623-8618-21-7)", "isBookLit": true},
  {"id": "LIT-TKP-01", "subtes": "TKP", "aspek": "Profesionalisme", "topik": "Studi Kasus Pengambilan Keputusan Berbasis Data (Winartha, 2026)", "kesulitan": "Sedang", "soal": "Anda diminta menyiapkan rekomendasi alokasi anggaran kegiatan sosialisasi pada dua kecamatan. Pimpinan secara informal menyarankan agar porsi lebih besar diberikan ke kecamatan A karena dekat dengan kantor, padahal data lapangan menunjukkan tingkat ketidakpatuhan wajib pajak jauh lebih tinggi di kecamatan B. Sikap profesional Anda adalah...", "opsi": ["Menyajikan analisis data objektif mengenai urgensi kecamatan B secara santun kepada pimpinan disertai usulan skema pembagian anggaran yang proporsional dan efisien", "Langsung mengikuti saran informal pimpinan tanpa melampirkan data lapangan agar tidak dianggap membantah", "Mengalokasikan seluruh anggaran ke kecamatan B secara diam-diam tanpa mendiskusikannya kembali dengan pimpinan", "Menolak tugas penyusunan rekomendasi tersebut dan menyerahkannya kepada staf lain", "Membagi anggaran sama rata 50:50 tanpa mempertimbangkan temuan data agar aman dari perdebatan"], "kunci": 0, "skorOpsi": [5, 2, 1, 3, 4], "tips": "Profesionalisme modern = berbasis data/fakta + komunikatif santun kepada pimpinan + tetap menghormati hierarki pengambilan keputusan.", "pembahasan": "Pilihan berskor tertinggi (5 poin) menggabungkan integritas berbasis data, etika komunikasi dengan pimpinan, dan efektivitas penggunaan anggaran negara.", "sumberReferensi": "Winartha, D. A. (2026). Buku Paten Kisi-Kisi Resmi CPNS 2026 (ISBN 978-623-8618-21-7)", "isBookLit": true},
  {"id": "LIT-TKP-02", "subtes": "TKP", "aspek": "Pelayanan Publik", "topik": "Inklusivitas Layanan Digital bagi Masyarakat Awam (Winartha, 2026)", "kesulitan": "Mudah", "soal": "Instansi Anda mewajibkan pengajuan layanan secara daring, tetapi sebagian warga di wilayah kerja Anda masih terkendala kepemilikan gawai dan literasi internet. Usulan inovatif yang paling mencerminkan orientasi pelayanan publik adalah...", "opsi": ["Menyediakan anjungan mandiri (kiosk) dengan petugas pendamping di ruang layanan serta panduan visual sederhana agar seluruh warga tetap terlayani setara", "Tetap menolak seluruh warga yang belum bisa mengakses aplikasi secara mandiri agar mereka terpaksa belajar", "Membatalkan digitalisasi layanan sepenuhnya dan kembali ke sistem berkas kertas manual", "Meminta warga menggunakan jasa calo atau pihak ketiga di luar kantor untuk mengisikan formulir daring", "Membatasi layanan daring hanya untuk warga berpendidikan sarjana saja"], "kunci": 0, "skorOpsi": [5, 3, 4, 1, 2], "tips": "Transformasi digital pelayanan publik harus tetap inklusif (tidak meninggalkan warga yang gagap teknologi).", "pembahasan": "Pilihan berskor tertinggi (5 poin) memastikan digitalisasi berjalan seiring dengan inklusivitas pelayanan publik melalui fasilitasi pendampingan di kantor.", "sumberReferensi": "Winartha, D. A. (2026). Buku Paten Kisi-Kisi Resmi CPNS 2026 (ISBN 978-623-8618-21-7)", "isBookLit": true},
  {"id": "LIT-TIU-01", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Kesesatan Berpikir: Undistributed Middle (Mundiri, 2019)", "kesulitan": "Sulit", "soal": "Perhatikan dua premis berikut: (1) Semua pegawai berintegritas melaporkan harta kekayaannya tepat waktu. (2) Sebagian pengusaha swasta melaporkan harta kekayaannya tepat waktu. Berdasarkan kaidah logika formal (silogisme kategoris), simpulan yang sah adalah...", "opsi": ["Tidak dapat ditarik simpulan yang pasti mengenai hubungan antara pegawai berintegritas dan pengusaha swasta", "Sebagian pengusaha swasta pasti merupakan pegawai berintegritas", "Semua pengusaha swasta adalah pegawai berintegritas", "Tidak ada pengusaha swasta yang berintegritas", "Semua pegawai berintegritas adalah pengusaha swasta"], "kunci": 0, "tips": "Hukum Silogisme (Mundiri): Term penengah ('melaporkan harta kekayaan tepat waktu') pada kedua premis sama-sama berstatus predikat afirmatif (partikular/tidak terdistribusi) -> melanggar syarat silogisme, sehingga tidak sah ditarik simpulan!", "pembahasan": "Kedua premis hanya menempatkan kedua kelompok dalam himpunan pelapor tepat waktu tanpa menjamin keduanya beririsan (kesesatan undistributed middle). Maka tidak dapat ditarik simpulan pasti.", "sumberReferensi": "Mundiri. (2019). Logika (ISBN 979-421-398-5)", "isBookLit": true},
  {"id": "LIT-TIU-02", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Oposisi Proposisi: Kontradiksi (Mundiri, 2019)", "kesulitan": "Sedang", "soal": "Dalam logika tradisional (bujur sangkar oposisi), ingkaran (kontradiksi) yang tepat dari pernyataan 'Tidak ada satu pun berkas pengadaan yang lolos verifikasi tanpa tanda tangan pejabat' adalah...", "opsi": ["Ada berkas pengadaan yang lolos verifikasi tanpa tanda tangan pejabat", "Semua berkas pengadaan lolos verifikasi tanpa tanda tangan pejabat", "Sebagian berkas pengadaan tidak lolos verifikasi tanpa tanda tangan pejabat", "Semua berkas pengadaan memiliki tanda tangan pejabat", "Tidak ada berkas pengadaan yang memerlukan tanda tangan pejabat"], "kunci": 0, "tips": "Kontradiksi proposisi E ('Tidak ada S yang P') adalah proposisi I ('Ada/Sebagian S yang P').", "pembahasan": "Menurut hukum oposisi kontradiktori dalam Logika (Mundiri), negasi dari proposisi universal negatif ('Tidak ada satu pun...') adalah proposisi partikular afirmatif ('Ada / Beberapa...').", "sumberReferensi": "Mundiri. (2019). Logika (ISBN 979-421-398-5)", "isBookLit": true},
  {"id": "LIT-TIU-03", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Kesesatan Argumentum ad Hominem (Mundiri, 2019)", "kesulitan": "Sedang", "soal": "Dalam sebuah debat kebijakan fiskal, seseorang menolak argumen ekonomi lawannya bukan dengan membantah datanya, melainkan dengan berkata: 'Pendapatnya tidak perlu didengar karena ia masih terlalu muda dan belum pernah menjabat di pusat.' Kesesatan berpikir (fallacy) tersebut disebut...", "opsi": ["Argumentum ad hominem", "Silogisme hipotetis", "Generalisasi induktif", "Modus tollens", "Analogi proporsional"], "kunci": 0, "tips": "Ad hominem = menyerang pribadi/usia/latar belakang pembicara, bukan isi argumennya.", "pembahasan": "Argumentum ad hominem adalah kesesatan logika informal yang menyerang karakter, usia, atau kondisi pribadi lawan bicara alih-alih membantah substansi argumennya.", "sumberReferensi": "Mundiri. (2019). Logika (ISBN 979-421-398-5)", "isBookLit": true},
  {"id": "LIT-TPA-01", "subtes": "TPA", "aspek": "TPA Kuantitatif - Estimasi Cepat", "topik": "Trik Pendekatan Nilai Akar & Desimal (Amien, 2026)", "kesulitan": "Sedang", "soal": "Nilai pendekatan paling tepat dari √(0,000625) + (0,25)² adalah...", "opsi": ["0,0875", "0,2875", "0,0650", "0,0925", "0,1250"], "kunci": 0, "tips": "625 × 10⁻⁶ diakar menjadi 25 × 10⁻³ = 0,025. Sedangkan (0,25)² = 0,0625. Jumlahkan: 0,025 + 0,0625!", "pembahasan": "√(0,000625) = √(625 × 10⁻⁶) = 25 × 10⁻³ = 0,025. Kemudian (0,25)² = 0,0625. Total = 0,025 + 0,0625 = 0,0875.", "sumberReferensi": "Amien, M. (2026). Gercep TPA OTO Bappenas (ISBN 978-623-507-346-0)", "isBookLit": true},
  {"id": "LIT-TPA-02", "subtes": "TPA", "aspek": "TPA Kuantitatif - Deret", "topik": "Deret Bilangan Pangkat Tiga Modifikasi (Amien, 2026)", "kesulitan": "Sulit", "soal": "0, 7, 26, 63, 124, ...", "opsi": ["215", "216", "195", "225", "205"], "kunci": 0, "tips": "Kenali bilangan kubik (1, 8, 27, 64, 125, 216) yang masing-masing dikurangi 1: n³ - 1!", "pembahasan": "Pola Uₙ = n³ - 1: 1³-1=0, 2³-1=7, 3³-1=26, 4³-1=63, 5³-1=124, sehingga suku ke-6 = 6³ - 1 = 216 - 1 = 215.", "sumberReferensi": "Amien, M. (2026). Gercep TPA OTO Bappenas (ISBN 978-623-507-346-0)", "isBookLit": true},
  {"id": "LIT-TPA-03", "subtes": "TPA", "aspek": "TPA Kuantitatif - Aljabar", "topik": "Persamaan Pecahan & Perbandingan (OTO Bappenas)", "kesulitan": "Sedang", "soal": "Jika (2x - y) / (x + y) = 2/3, maka nilai perbandingan x : y adalah...", "opsi": ["5 : 4", "4 : 5", "3 : 2", "2 : 3", "5 : 2"], "kunci": 0, "tips": "Kali silang: 3(2x - y) = 2(x + y) -> 6x - 3y = 2x + 2y -> 4x = 5y -> x/y = 5/4.", "pembahasan": "3(2x - y) = 2(x + y) => 6x - 3y = 2x + 2y => 4x = 5y => x : y = 5 : 4.", "sumberReferensi": "Tim Garuda Eduka. (2016). 99% Lolos TPA Versi OTO BAPPENAS (ISBN 978-602-6992-22-2)", "isBookLit": true},
  {"id": "LIT-TPA-04", "subtes": "TPA", "aspek": "TPA Verbal - Analogi", "topik": "Analogi Kausalitas & Profesi (OTO Bappenas)", "kesulitan": "Mudah", "soal": "DEHIDRASI : AIR = ... : ...", "opsi": ["Anemia : Darah", "Hipotermia : Panas", "Insomnia : Obat", "Amnesia : Kepala", "Malnutrisi : Dokter"], "kunci": 0, "tips": "Dehidrasi = kondisi kekurangan cairan/air dalam tubuh; Anemia = kondisi kekurangan sel darah merah/darah.", "pembahasan": "Hubungan kondisi medis akibat kekurangan unsur vital: dehidrasi adalah kekurangan air, sebagaimana anemia adalah kekurangan darah (sel darah merah/hemoglobin).", "sumberReferensi": "Tim Garuda Eduka. (2016). 99% Lolos TPA Versi OTO BAPPENAS (ISBN 978-602-6992-22-2)", "isBookLit": true},
  {"id": "LIT-TPA-05", "subtes": "TPA", "aspek": "TPA Kuantitatif - Aritmatika", "topik": "Strategi Cepat Pecahan Berulang (Tim Smart PLC, 2020)", "kesulitan": "Sulit", "soal": "Bentuk pecahan biasa paling sederhana dari bilangan desimal berulang 0,363636... adalah...", "opsi": ["4/11", "9/25", "36/100", "3/11", "4/9"], "kunci": 0, "tips": "Trik cepat desimal berulang 2 angka (0,ababab...): langsung bagi 99! Jadi 36/99 -> sederhanakan dibagi 9 menjadi 4/11.", "pembahasan": "Misalkan x = 0,3636... => 100x = 36,3636... Kurangkan: 99x = 36 => x = 36/99 = 4/11.", "sumberReferensi": "Tim Smart PLC. (2020). Update Soal & Strategi Lolos SPMB PKN STAN 2020 (ISBN 978-602-5585-65-4)", "isBookLit": true},
  {"id": "LIT-TIU-04", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Rata-Rata & Penambahan Data (Tim Smart PLC, 2020)", "kesulitan": "Sedang", "soal": "Rata-rata nilai 15 peserta bimbingan belajar adalah 76. Setelah 5 peserta susulan mengikuti ujian, rata-rata nilai keseluruhan menjadi 78. Rata-rata nilai dari 5 peserta susulan tersebut adalah...", "opsi": ["84", "82", "80", "86", "85"], "kunci": 0, "tips": "Trik selisih beban: 15 orang naik +2 (total +30) ditanggung 5 orang baru -> tiap orang baru menyumbang 78 + (30/5) = 84!", "pembahasan": "Total 20 orang = 20 × 78 = 1.560. Total 15 orang = 15 × 76 = 1.140. Jumlah 5 orang susulan = 1.560 - 1.140 = 420. Rata-rata = 420 / 5 = 84.", "sumberReferensi": "Tim Smart PLC. (2020). Update Soal & Strategi Lolos SPMB PKN STAN 2020 (ISBN 978-602-5585-65-4)", "isBookLit": true},
  {"id": "LIT-TPA-06", "subtes": "TPA", "aspek": "TPA Kuantitatif - Perbandingan", "topik": "Perbandingan Bertingkat 3 Variabel (Praja Edukasi, 2019)", "kesulitan": "Sedang", "soal": "Perbandingan uang A dan B adalah 2 : 3, sedangkan perbandingan uang B dan C adalah 4 : 5. Jika jumlah uang A, B, dan C adalah Rp700.000,00, maka selisih uang C dan A adalah...", "opsi": ["Rp140.000,00", "Rp120.000,00", "Rp160.000,00", "Rp100.000,00", "Rp180.000,00"], "kunci": 0, "tips": "Samakan rasio B (KPK 3 dan 4 = 12): A : B : C = 8 : 12 : 15 (total 35 bagian). 1 bagian = 700.000/35 = 20.000 -> selisih C - A = 7 × 20.000!", "pembahasan": "A : B = 8 : 12 dan B : C = 12 : 15 => A : B : C = 8 : 12 : 15 (jumlah rasio = 35). Selisih C - A = ((15 - 8)/35) × 700.000 = (7/35) × 700.000 = Rp140.000,00.", "sumberReferensi": "Praja Edukasi. (2019). Panduan Resmi Tes SPMB PKN STAN (ISBN 978-602-6320-68-1)", "isBookLit": true},
  {"id": "LIT-TIU-05", "subtes": "TIU", "aspek": "Kemampuan Numerik - Berhitung", "topik": "Trik Akar Bersusun / Faktorisasi (Praja Edukasi, 2019)", "kesulitan": "Sedang", "soal": "Jika a = 12,5% dari 80 dan b = √(64 + 36) + 2³, maka hubungan yang tepat antara a dan b adalah...", "opsi": ["b = a + 8", "a = b", "a > b", "b = 2a", "a = b - 10"], "kunci": 0, "tips": "12,5% = 1/8 -> a = 10. Sedangkan √100 + 8 = 18 -> b = 18, jadi b = a + 8.", "pembahasan": "a = (1/8) × 80 = 10. b = √100 + 8 = 10 + 8 = 18. Maka b = a + 8.", "sumberReferensi": "Praja Edukasi. (2019). Panduan Resmi Tes SPMB PKN STAN (ISBN 978-602-6320-68-1)", "isBookLit": true},
  {"id": "LIT-TPA-07", "subtes": "TPA", "aspek": "TPA Kuantitatif - Eksponen & Akar", "topik": "Sifat Pangkat Pecahan (Modul Resmi SPMB STAN, 2019)", "kesulitan": "Sedang", "soal": "Hasil dari 27^(2/3) + 16^(3/4) - 25^(1/2) adalah...", "opsi": ["12", "14", "10", "16", "8"], "kunci": 0, "tips": "Ubah basis ke pangkat prima: 27 = 3³, 16 = 2⁴, 25 = 5² agar penyebut pangkatnya langsung habis dicoret!", "pembahasan": "(3³)^(2/3) + (2⁴)^(3/4) - (5²)^(1/2) = 3² + 2³ - 5¹ = 9 + 8 - 5 = 12.", "sumberReferensi": "Tim Garuda Eduka. (2019). Modul Resmi SPMB PKN STAN: Edisi Super Lengkap (ISBN 978-602-5710-31-5)", "isBookLit": true},
  {"id": "LIT-TKP-03", "subtes": "TKP", "aspek": "Jejaring Kerja", "topik": "Kolaborasi Lintas Instansi Daerah (Modul Resmi SPMB STAN, 2019)", "kesulitan": "Sedang", "soal": "Anda ditugaskan mewakili kantor pelayanan perbendaharaan dalam forum rekonsiliasi data bersama pemerintah daerah. Di tengah rapat, terjadi silang pendapat tajam mengenai perbedaan format laporan antara kedua instansi. Sikap Anda adalah...", "opsi": ["Menengahi diskusi dengan memetakan titik perbedaan format secara objektif dan mengusulkan pemetaan konversi data bersama agar rekonsiliasi tetap tuntas sesuai aturan", "Bersikeras mempertahankan format kantor Anda dan menutup ruang diskusi hingga pihak daerah mengalah", "Meminta rapat dibubarkan sementara karena suasana dinilai tidak kondusif", "Mengikuti saja format pihak daerah meskipun tidak sesuai dengan standar pelaporan pusat", "Tetap diam di belakang agar tidak terlibat dalam perdebatan antarinstansi"], "kunci": 0, "skorOpsi": [5, 2, 3, 1, 4], "tips": "Jejaring kerja lintas instansi bernilai 5 = solutif, menjembatani perbedaan teknis tanpa melanggar standar regulasi.", "pembahasan": "Pilihan berskor tertinggi (5 poin) menjaga sinergi kelembagaan sekaligus memastikan kepatuhan standar pelaporan keuangan negara.", "sumberReferensi": "Tim Garuda Eduka. (2019). Modul Resmi SPMB PKN STAN: Edisi Super Lengkap (ISBN 978-602-5710-31-5)", "isBookLit": true},
  {"id": "LIT-TBI-01", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Longman Skill 3: Appositives (Phillips, 2003)", "kesulitan": "Mudah", "soal": "______, George, is attending the financial management lecture this morning.", "opsi": ["My friend", "Happily", "Because of the time", "Right now", "He is my friend"], "kunci": 0, "tips": "Perhatikan tanda dua koma (', George,'): 'George' adalah appositive (keterangan tambahan), sehingga posisi sebelum koma pertama membutuhkan Subjek (noun phrase)!", "pembahasan": "Sesuai Longman Skill 3, kata benda yang diapit dua koma ('George') berfungsi sebagai appositive, bukan subjek utama. Maka kalimat membutuhkan subjek kata benda 'My friend'.", "sumberReferensi": "Phillips, D. (2003). Longman Preparation Course for the TOEFL Test: The Paper Test (Skill 3, ISBN 0-13-140886-0)", "isBookLit": true},
  {"id": "LIT-TBI-02", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Longman Skill 13: Reduced Adjective Clauses (Phillips, 2003)", "kesulitan": "Sedang", "soal": "The fiscal policy document ______ on the minister's desk contains the revised revenue projections for next year.", "opsi": ["lying", "is lying", "lain", "lies", "to lying"], "kunci": 0, "tips": "Kalimat sudah memiliki verb utama ('contains'). Bentuk reduksi aktif dari 'which is lying on the desk' adalah present participle 'lying'.", "pembahasan": "Sesuai Longman Skill 13, klausa ajektiva aktif 'which is lying' direduksi dengan menghilangkan 'which is', menyisakan 'lying'.", "sumberReferensi": "Phillips, D. (2003). Longman Preparation Course for the TOEFL Test: The Paper Test (Skill 13, ISBN 0-13-140886-0)", "isBookLit": true},
  {"id": "LIT-TBI-03", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Longman Skill 18: Inverted Subject-Verb in Conditionals (Phillips, 2003)", "kesulitan": "Sulit", "soal": "______ more time to audit the regional accounts, the inspectors would uncover every minor discrepancy.", "opsi": ["Were they given", "If they are given", "They were given", "Have they been given", "Should they gave"], "kunci": 0, "tips": "Main clause 'would uncover' = Conditional Type 2. Inversi tanpa 'if' untuk Tipe 2 selalu diawali 'Were + S + ...'.", "pembahasan": "Sesuai Longman Skill 18, Conditional Type 2 pasif ('If they were given...') dapat diinversi dengan menghilangkan 'if' dan memindahkan 'Were' ke depan subjek: 'Were they given'.", "sumberReferensi": "Phillips, D. (2003). Longman Preparation Course for the TOEFL Test: The Paper Test (Skill 18, ISBN 0-13-140886-0)", "isBookLit": true},
  {"id": "LIT-TBI-04", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Troublesome Verbs: Raise vs Rise (Azar, 2002)", "kesulitan": "Sedang", "soal": "Because global energy prices have steadily ______ over the past quarter, the logistics company decided to ______ its shipping rates.", "opsi": ["risen; raise", "raised; rise", "rose; raise", "risen; rise", "raised; raised"], "kunci": 0, "tips": "'Rise' (rose-risen) adalah intransitif (naik sendiri, tanpa objek); 'Raise' (raised-raised) adalah transitif (menaikkan sesuatu, butuh objek 'its shipping rates').", "pembahasan": "Celah pertama setelah 'have steadily' tanpa objek membutuhkan V3 intransitif 'risen'. Celah kedua setelah 'to' yang diikuti objek 'its shipping rates' membutuhkan V1 transitif 'raise'.", "sumberReferensi": "Azar, B. S. (2002). Understanding and Using English Grammar, 3rd ed. (Ch. 2-9, ISBN 0-13-097605-9)", "isBookLit": true},
  {"id": "LIT-TBI-05", "subtes": "TBI", "aspek": "TBI - Structure", "topik": "Used to vs Be Used to + Gerund (Azar, 2002)", "kesulitan": "Mudah", "soal": "After working at the customs inspection post for three years, the young officer is completely used to ______ under tight deadlines.", "opsi": ["operating", "operate", "operated", "be operate", "operates"], "kunci": 0, "tips": "Bedakan: 'used to + V1' (kebiasaan masa lalu) vs 'be/get used to + V-ing/Noun' (terbiasa melakukan sesuatu).", "pembahasan": "Karena terdapat 'is' sebelum 'used to' ('is completely used to'), kata 'to' berfungsi sebagai preposisi sehingga wajib diikuti Gerund 'operating'.", "sumberReferensi": "Azar, B. S. (2002). Understanding and Using English Grammar, 3rd ed. (Ch. 14-3, ISBN 0-13-097605-9)", "isBookLit": true},
  {"id": "LIT-TBI-06", "subtes": "TBI", "aspek": "TBI - Written Expression", "topik": "Cliffs TOEFL: 'Another' vs 'Other' (Pyle & Page, 1995)", "kesulitan": "Sedang", "soal": "Choose the sentence that contains a grammatical ERROR in the use of 'another' or 'other':", "opsi": ["The auditor requested another financial statements from the regional branch.", "The auditor requested another financial statement from the regional branch.", "The auditor requested other financial statements from the regional branch.", "The auditor requested another two financial statements from the regional branch.", "The auditor requested the other financial statements from the regional branch."], "kunci": 0, "tips": "'Another' langsung diikuti kata benda TUNGGAL ('another statement') atau angka + jamak ('another two statements'). Tidak boleh langsung diikuti jamak tanpa angka ('another statements' = SALAH)!", "pembahasan": "Sesuai kaidah Cliffs TOEFL & Azar, 'another' berarti 'one more' sehingga tidak boleh langsung diikuti kata benda jamak ('financial statements') tanpa penanda jumlah/angka di antaranya.", "sumberReferensi": "Pyle, M. A., & Page, M. E. M. (1995). Cliffs TOEFL Preparation Guide, 5th ed. (ISBN 0-8220-2081-5)", "isBookLit": true}
];

/* Tag STATIC_QUESTIONS secara otomatis:
   - TPA, TBI, dan soal yang secara spesifik menyebut PKN STAN / ikatan dinas -> tracks: ["STAN"]
   - Soal SKD umum (TWK, TIU, TKP) -> tracks: ["CPNS", "STAN"] (dibagi selektif tanpa menggabung kedua mode) */
STATIC_QUESTIONS.forEach(function tagInitialStanTracks(q) {
  if (Array.isArray(q.tracks) && q.tracks.length) return;
  const hay = `${q.topik || ""} ${q.soal || ""}`;
  if (q.subtes === "TPA" || q.subtes === "TBI" || /PKN\s*STAN|mahasiswa\s+ikatan\s+dinas/i.test(hay)) {
    q.tracks = ["STAN"];
  } else {
    q.tracks = ["CPNS", "STAN"];
  }
});

