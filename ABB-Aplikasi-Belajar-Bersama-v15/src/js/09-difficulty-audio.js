/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/09-difficulty-audio.js */
/* ============================================================================
   UPGRADE PATCH v8 (NON-DESTRUCTIVE):
   1. 3 Referensi Terverifikasi Baru (No. 38–40: Webb DOK, Haladyna & Downing, W3C Web Audio)
   2. Bank Soal HARD Unik (Anti-Kloning & TKP 5 Opsi Positif Panjang Seimbang)
   3. SoundEffectEngine (Web Audio API — 100% Offline, Kontrol di Tab Pengaturan)
   4. TryOutDeduplicator (ID + Normalized Text + templateId + Jaccard 3-gram <= 0.55 + Recent IDs)
   5. Mode Try-Out v8: 3 Level (Easy / Medium / Hard) + Kuota Wajib SVG (Body & opsiSvg)
   ============================================================================ */

if (typeof VERIFIED_REFERENCES !== "undefined" && VERIFIED_REFERENCES.length < 40) {
  const existingNos = new Set(VERIFIED_REFERENCES.map(r => r.no));
  [
    { no: 38, mode: "INTL", kat: "Psikometri Ujian & HOTS Internasional", text: "Webb, N. L. (2002). Depth-of-Knowledge Levels for Four Content Areas. Madison, WI: Wisconsin Center for Education Research (WCER), University of Wisconsin–Madison. (Dasar kalibrasi kompleksitas kognitif DOK 1–4 pada level Easy, Medium, dan Hard)." },
    { no: 39, mode: "INTL", kat: "Psikometri Ujian & HOTS Internasional", text: "Haladyna, T. M., & Downing, S. M. (2004). Construct-Irrelevant Variance in High-Stakes Testing. Educational Measurement: Issues and Practice, 23(1), 17–27. (Wiley / Google Scholar — rujukan kaidah penulisan soal pilihan ganda, pengecoh kompetitif, dan keseimbangan panjang opsi)." },
    { no: 40, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "World Wide Web Consortium (W3C). Web Audio API Specification (w3.org/TR/webaudio/) — Standar resmi sintesis dan pemrosesan efek suara prosedural langsung di browser tanpa berkas audio eksternal." }
  ].forEach(ref => { if (!existingNos.has(ref.no)) VERIFIED_REFERENCES.push(ref); });
}

const V8_HARD_STAN_QUESTIONS = [{"id": "V8-TWK-H01", "templateId": "v8-twk-h01", "subtes": "TWK", "aspek": "Integritas", "topik": "Dilema Benturan Kepentingan & Pengadaan (DOK 3)", "kesulitan": "Sulit", "soal": "Seorang ketua pokja pengadaan mendapati vendor dengan skor teknis tertinggi dan harga paling efisien ternyata menggunakan subkontraktor logistik milik kakak iparnya. Secara formal, nama kakak iparnya tidak tercantum dalam akta pendirian vendor utama. Langkah yang paling mencerminkan integritas konstitusional dan pencegahan conflict of interest adalah...", "opsi": ["Melaporkan potensi benturan kepentingan tidak langsung secara tertulis kepada atasan/UKPBJ dan mengajukan penggantian dirinya dari panel evaluasi paket tersebut", "Tetap menetapkan vendor tersebut sebagai pemenang karena hubungan kekerabatan hanya berada pada level subkontraktor dan secara harga paling menguntungkan negara", "Langsung menggugurkan penawaran vendor utama pada tahap administrasi agar tidak memunculkan kecurigaan auditor maupun media massa di kemudian hari", "Meminta vendor utama mengganti subkontraktor logistiknya secara lisan sebelum pengumuman pemenang tanpa mencatatnya dalam berita acara klarifikasi", "Melanjutkan evaluasi seperti biasa namun menambahkan klausul audit khusus pascakontrak agar objektivitas proses tetap dapat dipertanggungjawabkan"], "kunci": 0, "tips": "Benturan kepentingan mencakup afiliasi langsung maupun tidak langsung. Standar tata kelola adalah deklarasi tertulis + recusal (menarik diri).", "pembahasan": "Menggugurkan sepihak melanggar asas keadilan pengadaan, sedangkan diam saja membuka celah moral hazard. Deklarasi tertulis dan penarikan diri (recusal) menjaga integritas sekaligus keabsahan lelang.", "sumberReferensi": "PermenPAN-RB tentang Penanganan Benturan Kepentingan & Perpres Pengadaan Barang/Jasa"}, {"id": "V8-TWK-H02", "templateId": "v8-twk-h02", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Pengujian Peraturan & Batas Kewenangan MK vs MA (DOK 3)", "kesulitan": "Sulit", "soal": "Sebuah asosiasi UMKM menilai ketentuan tarif retribusi dalam Peraturan Daerah bertentangan langsung dengan prinsip keadilan ekonomi pada Pasal 33 UUD NRI Tahun 1945 sekaligus melampaui batas maksimal yang diatur dalam UU HKPD. Jalur pengujian konstitusional yang tepat berdasarkan pemisahan kewenangan kehakiman adalah...", "opsi": ["Mengajukan permohonan hak uji materiil Peraturan Daerah tersebut ke Mahkamah Agung dengan batu uji UU HKPD", "Mengajukan permohonan uji materiil Peraturan Daerah tersebut langsung ke Mahkamah Konstitusi dengan batu uji Pasal 33 UUD 1945", "Mengajukan sengketa kewenangan lembaga negara ke Mahkamah Konstitusi terhadap DPRD dan Kepala Daerah setempat", "Meminta Badan Pemeriksa Keuangan membatalkan Peraturan Daerah tersebut melalui laporan hasil pemeriksaan kepatuhan", "Mengajukan keberatan kolektif kepada Presiden agar menerbitkan Perppu pembatalan Peraturan Daerah tersebut"], "kunci": 0, "tips": "Objeknya adalah Perda (di bawah UU). Sesuai Pasal 24A(1) UUD 1945, segala peraturan di bawah UU hanya dapat diuji oleh Mahkamah Agung terhadap UU.", "pembahasan": "Mahkamah Konstitusi hanya berwenang menguji UU terhadap UUD (Pasal 24C). Karena objek sengketa adalah Peraturan Daerah, pengujian materiil wajib diajukan ke Mahkamah Agung terhadap peraturan yang lebih tinggi (UU HKPD).", "sumberReferensi": "UUD NRI Tahun 1945 Pasal 24A & 24C; Asshiddiqie (2019)"}, {"id": "V8-TWK-H03", "templateId": "v8-twk-h03", "subtes": "TWK", "aspek": "Nasionalisme", "topik": "Hilirisasi Mineral & Nasionalisme Ekonomi (DOK 3)", "kesulitan": "Sulit", "soal": "Kebijakan pelarangan ekspor bijih mineral mentah demi mendorong hilirisasi industri dalam negeri sempat menghadapi gugatan dagang internasional. Dari perspektif nasionalisme ekonomi Pancasila, rasionalisasi konstitusional paling kuat atas kebijakan tersebut adalah...", "opsi": ["Mewujudkan amanat penguasaan negara atas kekayaan alam untuk nilai tambah domestik dan sebesar-besar kemakmuran rakyat", "Menghentikan ketergantungan pada hukum perdagangan internasional dengan menutup seluruh arus ekspor-impor strategis", "Memberikan hak monopoli permanen kepada satu perusahaan swasta nasional agar mampu bersaing di pasar global", "Menurunkan standar perlindungan lingkungan sementara waktu supaya biaya pembangunan smelter lebih kompetitif", "Mengalihkan seluruh kewenangan izin pertambangan kepada asosiasi pengusaha daerah penghasil mineral"], "kunci": 0, "tips": "Hilirisasi berakar pada Pasal 33 ayat (3) & (4) UUD 1945: kemandirian ekonomi, nilai tambah, dan kemakmuran rakyat tanpa anti-perdagangan global.", "pembahasan": "Nasionalisme ekonomi Indonesia bersifat konstitusional dan berkeadilan—meningkatkan nilai tambah sumber daya alam di dalam negeri untuk kemakmuran rakyat sesuai Pasal 33 UUD NRI Tahun 1945.", "sumberReferensi": "UUD NRI Tahun 1945 Pasal 33 ayat (3)–(4) & Modul BPIP"}, {"id": "V8-TWK-H04", "templateId": "v8-twk-h04", "subtes": "TWK", "aspek": "Bela Negara", "topik": "Ancaman Hibrida & Kedaulatan Data Fiskal (DOK 3)", "kesulitan": "Sulit", "soal": "Serangan ransomware terkoordinasi terhadap pusat data layanan perpajakan yang disertai kampanye disinformasi bahwa kas negara kosong termasuk kategori ancaman hibrida. Wujud aktualisasi nilai 'kemampuan awal bela negara' secara nonfisik oleh ASN pengelola keuangan adalah...", "opsi": ["Menerapkan protokol keamanan siber berlapis, melakukan pencadangan data terverifikasi, dan menjaga kerahasiaan kredensial internal", "Menyebarkan tangkapan layar kondisi server internal ke media sosial untuk membuktikan bahwa sistem sedang diperbaiki", "Menonaktifkan seluruh kanal layanan pajak digital selama satu bulan penuh sambil kembali ke pencatatan manual", "Melakukan serangan balik digital secara mandiri terhadap alamat IP luar negeri yang dicurigai sebagai pelaku", "Menunggu instruksi tertulis dari kementerian pertahanan sebelum melaporkan kejanggalan akses akun kerja"], "kunci": 0, "tips": "Kemampuan awal bela negara nonfisik mencakup kesiapsiagaan profesional, etika digital, dan kepatuhan keamanan informasi.", "pembahasan": "Dalam menghadapi ancaman hibrida siber, langkah profesional ASN sesuai profesi adalah memperkuat higienitas siber, backup data, dan melapor lewat CSIRT/unit TI resmi tanpa bertindak gegabah.", "sumberReferensi": "UU Nomor 23 Tahun 2019 (PSDN) & Perpres SPBE"}, {"id": "V8-TWK-H05", "templateId": "v8-twk-h05", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Kalimat Efektif & Kesejajaran Bentuk (DOK 3)", "kesulitan": "Sulit", "soal": "Manakah kalimat berikut yang paling efektif, baku sesuai EYD Edisi V, serta memenuhi syarat kesejajaran (paralelisme) dan kelogisan semantis?", "opsi": ["Optimalisasi penerimaan negara memerlukan perluasan basis pajak, peningkatan kepatuhan sukarela, dan penguatan pengawasan digital.", "Untuk mengefisienkan waktu rapat, pimpinan langsung memaparkan evaluasi realisasi belanja modal triwulan ketiga.", "Penelitian fiskal tersebut menganalisa dampak subsidi energi terhadap daya beli masyarakat di wilayah pasca bencana.", "Baik auditor internal maupun pemeriksa eksternal harus bertanggungjawab atas keabsahan laporan yang disusunnya.", "Meskipun defisit anggaran berhasil ditekan, namun pemerintah tetap mewaspadai risiko volatilitas suku bunga global."], "kunci": 0, "tips": "Cek paralelisme imbuhan peN-...-an berimbuhan peN-...-an ('perluasan', 'peningkatan', 'penguatan') serta eliminasi pilihan yang tidak sejajar.", "pembahasan": "Kalimat kunci memenuhi seluruh kaidah kalimat efektif: paralelisme nomina ('perluasan, peningkatan, penguatan'), subjek-predikat jelas, dan seluruh kata baku.", "sumberReferensi": "EYD Edisi V & Tata Bahasa Baku Bahasa Indonesia, Badan Bahasa"}, {"id": "V8-TWK-H06", "templateId": "v8-twk-h06", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Pembatasan HAM Derogable (Pasal 28J ayat 2) (DOK 4)", "kesulitan": "Sulit", "soal": "Pada kondisi wabah penyakit menular berskala nasional, pemerintah membatasi sementara kebebasan berkumpul dan mobilitas antarwilayah melalui instrumen hukum. Secara konstitusional, pembatasan tersebut sah apabila memenuhi syarat Pasal 28J ayat (2) UUD NRI Tahun 1945, yaitu...", "opsi": ["Ditetapkan dengan undang-undang semata-mata untuk menjamin penghormatan hak orang lain dan memenuhi tuntutan yang adil sesuai kesehatan/keamanan umum", "Ditetapkan melalui surat edaran kepala daerah tanpa dasar undang-undang selama didukung mayoritas warga setempat", "Dapat menangguhkan pula hak untuk tidak disiksa dan hak beragama selama status darurat belum dicabut", "Berlaku permanen setelah wabah berakhir guna memudahkan pemantauan ketertiban sosial oleh aparat", "Diterapkan secara selektif hanya kepada kelompok masyarakat yang mengkritik kebijakan penanganan wabah"], "kunci": 0, "tips": "Pasal 28J(2): pembatasan HAM hanya boleh 'dengan undang-undang' dan proporsional demi moral, agama, keamanan, ketertiban umum.", "pembahasan": "Kebebasan berkumpul termasuk derogable rights yang dapat dibatasi secara sah berdasarkan UU sesuai Pasal 28J ayat (2), tanpa mengurangi hak non-derogable pada Pasal 28I ayat (1).", "sumberReferensi": "UUD NRI Tahun 1945 Pasal 28I ayat (1) & Pasal 28J ayat (2)"}, {"id": "V8-TWK-H07", "templateId": "v8-twk-h07", "subtes": "TWK", "aspek": "Bahasa Negara", "topik": "Pemakaian Tanda Baca & Kapital (DOK 3)", "kesulitan": "Sulit", "soal": "Penggunaan huruf kapital dan tanda baca yang seluruhnya tepat sesuai EYD Edisi V terdapat pada kalimat...", "opsi": ["Rapat itu membahas tiga agenda utama: penyusunan rencana kerja tahunan; evaluasi serapan anggaran; dan penetapan indikator kinerja.", "Gubernur Jawa Barat menghadiri peresmian jembatan di kabupaten Garut bersama Menteri Pekerjaan Umum.", "Setiap warga negara—apa pun latar belakang sukunya, berhak memperoleh perlindungan hukum yang setara.", "Buku Pengantar Ilmu Hukum Tata Negara karya Prof. Dr. Jimly Asshiddiqie, S.H. terbit di Jakarta.", "Karena tingkat inflasi inti menurun, Bank Indonesia memutuskan untuk mempertahankan suku bunga acuan."], "kunci": 4, "tips": "Anak kalimat mendahului induk kalimat dipisah koma, nama lembaga 'Bank Indonesia' kapital.", "pembahasan": "Kalimat E sepenuhnya sesuai EYD Edisi V: konjungsi intrakalimat di awal diikuti koma setelah anak kalimat, dan kapitalisasi nama lembaga resmi tepat.", "sumberReferensi": "EYD Edisi V, Badan Pengembangan dan Pembinaan Bahasa"}, {"id": "V8-TWK-H08", "templateId": "v8-twk-h08", "subtes": "TWK", "aspek": "Pilar Negara", "topik": "Makna Adendum dalam Amandemen UUD 1945 (DOK 3)", "kesulitan": "Sulit", "soal": "Salah satu kesepakatan dasar MPR saat mengamandemen UUD 1945 pada 1999–2002 adalah melakukan perubahan dengan cara adendum. Implikasi praktis dari metode adendum terhadap naskah konstitusi Indonesia adalah...", "opsi": ["Naskah asli UUD 1945 tetap dipertahankan, sedangkan naskah perubahannya dilekatkan secara berurutan pada naskah asli tersebut", "Pasal-pasal lama yang diubah dihapus permanen dari arsip negara dan digantikan satu naskah terkodifikasi baru tanpa riwayat", "Setiap perubahan pasal otomatis harus diikuti dengan perubahan Pembukaan UUD 1945 agar selaras secara historis", "Penjelasan UUD 1945 tetap dipertahankan sebagai lampiran terpisah yang memiliki kekuatan hukum lebih tinggi dari batang tubuh", "Perubahan konstitusi hanya berlaku sementara selama lima tahun dan wajib disahkan ulang melalui referendum nasional"], "kunci": 0, "tips": "Adendum = naskah asli tetap utuh sebagai referensi historis, naskah Perubahan I–IV dilampirkan melekat.", "pembahasan": "Metode adendum mempertahankan naskah asli UUD 1945 dan menempatkan naskah Perubahan I, II, III, dan IV secara berurutan agar konteks historisnya tetap terjaga.", "sumberReferensi": "Panduan Pemasyarakatan UUD NRI Tahun 1945, MPR RI"}, {"id": "V8-TIU-H01", "templateId": "v8-tiu-h01", "subtes": "TIU", "aspek": "Kemampuan Verbal - Silogisme", "topik": "Silogisme 3 Premis & Hukum De Morgan (DOK 3)", "kesulitan": "Sulit", "soal": "Perhatikan premis berikut:\n(1) Jika audit kepatuhan selesai tepat waktu dan tidak ditemukan salah saji material, maka instansi memperoleh opini WTP.\n(2) Jika instansi memperoleh opini WTP, maka tunjangan kinerja pegawai tidak dipotong.\n(3) Ternyata, tunjangan kinerja pegawai pada tahun ini dipotong.\nSimpulan yang PASTI BENAR secara logika adalah...", "opsi": ["Audit kepatuhan tidak selesai tepat waktu atau ditemukan salah saji material", "Audit kepatuhan tidak selesai tepat waktu dan ditemukan salah saji material", "Audit kepatuhan selesai tepat waktu, tetapi ditemukan salah saji material", "Instansi memperoleh opini WTP meskipun ditemukan salah saji material", "Audit kepatuhan tidak dilaksanakan karena terdapat pemotongan tunjangan"], "kunci": 0, "tips": "(p ∧ q) ⇒ r ⇒ s. Karena ~s, maka ~r, lalu ~(p ∧ q) ≡ ~p ∨ ~q ('atau', bukan 'dan'!).", "pembahasan": "Dari Modus Tollens berantai diperoleh ~(p ∧ q). Menurut Hukum De Morgan, ingkaran konjungsi 'dan' adalah disjungsi 'atau': audit tidak selesai tepat waktu ATAU ditemukan salah saji material.", "sumberReferensi": "Mundiri (2019), Logika & Kisi-Kisi TIU BKN"}, {"id": "V8-TIU-H02", "templateId": "v8-tiu-h02", "subtes": "TIU", "aspek": "Kemampuan Verbal - Analitis", "topik": "Penjadwalan 6 Entitas Multi-Syarat (DOK 4)", "kesulitan": "Sulit", "soal": "Enam berkas anggaran (A, B, C, D, E, F) diperiksa berurutan nomor 1 sampai 6 dengan syarat:\n• A harus diperiksa sebelum D, tetapi setelah C.\n• B harus diperiksa tepat sebelum E.\n• F tidak boleh diperiksa pada urutan pertama maupun terakhir.\nJika D diperiksa pada urutan ke-4, maka berkas yang PASTI diperiksa pada urutan ke-5 dan ke-6 berturut-turut adalah...", "opsi": ["B dan E", "E dan B", "F dan E", "B dan F", "C dan A"], "kunci": 0, "tips": "Di depan D(4) ada posisi 1, 2, 3. C < A < D butuh 2 slot, tersisa 1 slot di depan D. Pasangan berurutan (B,E) hanya muat di (5,6)!", "pembahasan": "Karena D di urutan 4, C dan A wajib di antara {1,2,3}, menyisakan hanya 1 slot kosong di depan D. Pasangan berurutan B–E pasti di urutan 5 dan 6.", "sumberReferensi": "Kisi-Kisi TIU Penalaran Analitis HOTS BKN"}, {"id": "V8-TIU-H03", "templateId": "v8-tiu-h03", "subtes": "TIU", "aspek": "Kemampuan Numerik - Deret", "topik": "Deret 3 Larik Campuran (DOK 3)", "kesulitan": "Sulit", "soal": "4, 90, 3, 7, 81, 6, 12, 72, 12, 19, 63, ..., ...", "opsi": ["24, 28", "24, 26", "18, 28", "21, 27", "24, 30"], "kunci": 0, "tips": "Lompat 2 suku (3 larik): L1 = 4, 7, 12, 19 (+3,+5,+7,+9 → 28); L2 = 90, 81, 72, 63 (-9); L3 = 3, 6, 12 (×2 → 24).", "pembahasan": "Suku ke-12 milik larik ke-3: 12 × 2 = 24. Suku ke-13 milik larik ke-1: 19 + 9 = 28. Jadi 24, 28.", "sumberReferensi": "Kisi-Kisi TIU Deret Angka HOTS"}, {"id": "V8-TIU-H04", "templateId": "v8-tiu-h04", "subtes": "TIU", "aspek": "Kemampuan Numerik - Perbandingan Kuantitatif", "topik": "Jebakan Pecahan Negatif & Pangkat (DOK 3)", "kesulitan": "Sulit", "soal": "Diketahui -1 < x < 0. Jika P = x³ - x² dan Q = x² - x, maka hubungan yang tepat antara P dan Q adalah...", "opsi": ["P < Q", "P > Q", "P = Q", "P + Q = 0", "Hubungan P dan Q tidak dapat ditentukan"], "kunci": 0, "tips": "Substitusi cepat x = -1/2: P = -1/8 - 1/4 = -3/8 (negatif), Q = 1/4 - (-1/2) = +3/4 (positif)!", "pembahasan": "Untuk setiap -1 < x < 0, P = x³ - x² selalu negatif sedangkan Q = x² - x selalu positif. Maka pasti P < Q.", "sumberReferensi": "Modul TIU & TPA Kuantitatif HOTS"}, {"id": "V8-TIU-H05", "templateId": "v8-tiu-h05", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Campuran Larutan & Persentase (DOK 3)", "kesulitan": "Sulit", "soal": "Sebanyak 40 liter larutan disinfektan memiliki kadar alkohol 25%. Berapa liter alkohol murni (100%) yang harus ditambahkan agar kadar alkohol dalam campuran baru menjadi 40%?", "opsi": ["10 liter", "6 liter", "8 liter", "12 liter", "15 liter"], "kunci": 0, "tips": "(40 × 25%) + x = (40 + x) × 40% → 10 + x = 16 + 0,4x → 0,6x = 6.", "pembahasan": "Alkohol awal = 10 liter. (10 + x)/(40 + x) = 0,4 ⇒ 10 + x = 16 + 0,4x ⇒ x = 10 liter.", "sumberReferensi": "Kisi-Kisi TIU Soal Cerita HOTS BKN"}, {"id": "V8-TIU-H06", "templateId": "v8-tiu-h06", "subtes": "TIU", "aspek": "Kemampuan Numerik - Soal Cerita", "topik": "Pekerjaan 3 Orang Bergantian (DOK 4)", "kesulitan": "Sulit", "soal": "Andi dapat menyelesaikan audit berkas dalam 12 hari, Budi dalam 15 hari, dan Citra dalam 20 hari. Mereka bertiga bekerja bersama selama 3 hari pertama, lalu Andi dan Budi dipindahtugaskan. Sisa pekerjaan diselesaikan Citra seorang diri dalam waktu...", "opsi": ["8 hari", "6 hari", "7 hari", "9 hari", "10 hari"], "kunci": 0, "tips": "Total beban = KPK(12,15,20) = 60 unit. A=5, B=4, C=3 (12 unit/hari). 3 hari = 36 unit, sisa 24 unit → 24/3 = 8 hari!", "pembahasan": "Laju gabungan = 1/12 + 1/15 + 1/20 = 1/5 per hari. Dalam 3 hari selesai 3/5; sisa 2/5 dikerjakan Citra = (2/5) × 20 = 8 hari.", "sumberReferensi": "Kisi-Kisi TIU Soal Cerita HOTS BKN"}, {"id": "V8-TKP-H01", "templateId": "v8-tkp-h01", "subtes": "TKP", "aspek": "Pelayanan Publik", "topik": "Dilema Antrean Prioritas vs Batas Sistem Harian (Hard)", "kesulitan": "Sulit", "soal": "Lima menit sebelum sistem verifikasi ditutup otomatis, seorang ibu membawa bayi sekaligus berkas pengajuan keringanan yang kurang satu lembar fotokopi KTP. Mesin fotokopi umum berada di seberang jalan dan antrean reguler masih tersisa dua orang. Prioritas tindakan Anda adalah...", "opsi": ["Mengonfirmasi identitas asli dan membantu mencetak salinan internal sesuai diskresi SOP layanan prioritas sambil tetap memproses dua pemohon tersisa", "Mempersilakan beliau segera memfotokopi di seberang jalan dan berjanji menahan tombol penutupan sistem sementara waktu hingga beliau kembali", "Memproses dua pemohon reguler yang berkasnya sudah lengkap lebih dahulu lalu mengarahkan ibu tersebut mendaftar antrean prioritas esok pagi", "Menerima berkas yang ada sebagai tanda terima sementara tanpa menginput ke sistem agar beliau bisa mengirim fotokopi lewat pesan resmi besok", "Menjelaskan batas waktu penutupan sistem dengan sangat empatik dan membantu mencarikan nomor layanan konsultasi daring untuk pengajuan ulang"], "kunci": 0, "skorOpsi": [5, 3, 4, 2, 1], "tips": "Semua opsi terdengar baik! Skor 5 menyelesaikan masalah tuntas hari itu juga dengan empati, tetap dalam koridor SOP, tanpa merugikan pemohon lain.", "pembahasan": "Opsi skor 5 paling solutif dan inklusif karena memanfaatkan fasilitas verifikasi internal secara sah agar ibu tersebut tidak bolak-balik sekaligus tetap menyelesaikan antrean tersisa.", "sumberReferensi": "Kalibrasi TKP HOTS — Haladyna & Downing (2004)"}, {"id": "V8-TKP-H02", "templateId": "v8-tkp-h02", "subtes": "TKP", "aspek": "Profesionalisme", "topik": "Koreksi Metodologi Atasan Menjelang Rapat Pimpinan (Hard)", "kesulitan": "Sulit", "soal": "Satu jam sebelum rapat koordinasi lintas eselon, Anda menemukan rumus proyeksi penerimaan pada salindia presentasi yang disusun langsung oleh atasan mengandung kesalahan referensi sel sehingga angka terlihat 8% lebih optimistis. Sikap paling tepat adalah...", "opsi": ["Menemui atasan secara privat sambil membawa perbandingan angka asli dan hasil koreksi, serta menyiapkan salindia revisi yang siap langsung dipakai", "Mengirimkan pesan singkat berisi rincian sel yang keliru kepada atasan dan menunggu keputusan beliau apakah angka presentasi perlu diperbarui", "Berdiskusi cepat dengan rekan senior satu tim untuk memastikan temuan rumus tersebut akurat sebelum menyampaikannya usai rapat koordinasi selesai", "Menyiapkan catatan kaki koreksi pada lembar lampiran cetak sehingga angka utama salindia tetap utuh namun data benar tetap terdokumentasi", "Meminta izin menyampaikan klarifikasi asumsi perhitungan secara diplomatis saat sesi tanya jawab jika ada peserta rapat yang menanyakan angkanya"], "kunci": 0, "skorOpsi": [5, 4, 2, 3, 1], "tips": "Menjaga akurasi data negara SEBELUM rapat dimulai + menjaga wibawa atasan (privat) + langsung membawa solusi siap pakai = skor 5.", "pembahasan": "Opsi skor 5 memadukan ketegasan profesional terhadap akurasi data fiskal, etika komunikasi hierarkis secara privat, dan inisiatif menyiapkan revisi.", "sumberReferensi": "Kalibrasi TKP HOTS — Haladyna & Downing (2004)"}, {"id": "V8-TKP-H03", "templateId": "v8-tkp-h03", "subtes": "TKP", "aspek": "Jejaring Kerja", "topik": "Perbedaan Indikator Kinerja Tim Lintas Direktorat (Hard)", "kesulitan": "Sulit", "soal": "Anda mewakili unit Anda dalam proyek integrasi data bersama dua direktorat lain. Direktorat mitra menginginkan rilis cepat dengan validasi minimal demi mengejar target triwulan mereka, sedangkan unit Anda mengutamakan verifikasi menyeluruh. Langkah Anda adalah...", "opsi": ["Mengusulkan skema rilis bertahap yang memprioritaskan modul data tervalidasi lebih dulu agar target triwulan mitra dan standar kualitas tetap terjaga", "Menyepakati jadwal rilis cepat sesuai kebutuhan direktorat mitra dengan syarat mereka menandatangani pernyataan tanggung jawab atas risiko data", "Mempertahankan jadwal verifikasi penuh unit Anda secara argumentatif sambil menawarkan laporan progres mingguan agar mitra tetap terinformasi", "Mengajukan surat eskalasi langsung kepada pimpinan gabungan kedua direktorat agar penetapan prioritas diputuskan secara resmi dari tingkat atas", "Meminta perpanjangan waktu proyek selama dua minggu kepada seluruh pemangku kepentingan agar kedua tim dapat menyelesaikan standar masing-masing"], "kunci": 0, "skorOpsi": [5, 2, 4, 3, 1], "tips": "Kolaborasi tingkat lanjut mencari win-win solution berbasis kompromi teknis cerdas (rilis bertahap) tanpa mengorbankan kualitas.", "pembahasan": "Skema rilis bertahap (phased release) memenuhi kebutuhan tenggat mitra tanpa menurunkan standar akurasi data unit sendiri.", "sumberReferensi": "Kalibrasi TKP HOTS — Jejaring Kerja ASN"}, {"id": "V8-TKP-H04", "templateId": "v8-tkp-h04", "subtes": "TKP", "aspek": "Sosial Budaya", "topik": "Konflik Jadwal Acara Adat Lokal & Tenggat Layanan (Hard)", "kesulitan": "Sulit", "soal": "Di daerah penempatan baru Anda, masyarakat setempat memiliki tradisi upacara adat tahunan yang membuat sebagian besar pegawai lokal mengajukan izin bersamaan, padahal hari tersebut bertepatan dengan batas akhir pelaporan layanan rutin. Sikap Anda adalah...", "opsi": ["Berkoordinasi dengan pimpinan dan rekan untuk menyusun jadwal piket bergilir serta mengoptimalkan layanan daring agar tradisi dan layanan tetap berjalan", "Menyarankan seluruh pegawai lokal tetap masuk penuh selama jam layanan inti lalu menutup kantor lebih awal agar semua bisa menghadiri penutupan adat", "Menawarkan diri menangani seluruh loket layanan sendirian sepanjang hari agar rekan-rekan lokal dapat mengikuti rangkaian upacara dengan tenang", "Mengusulkan pengumuman resmi pemindahan batas akhir pelaporan layanan ke hari kerja berikutnya sebagai bentuk penghormatan pada kearifan lokal", "Mengikuti ketentuan cuti tahunan secara ketat berdasarkan urutan pengajuan pertama tanpa mempertimbangkan peran pegawai dalam upacara adat"], "kunci": 0, "skorOpsi": [5, 4, 3, 2, 1], "tips": "Hormati kearifan lokal tanpa menghentikan pelayanan publik dan tanpa mengorbankan kendali kualitas (overwork sendirian).", "pembahasan": "Jadwal piket bergilir + dukungan layanan daring menyeimbangkan penghormatan budaya lokal dengan keberlanjutan layanan negara secara realistis.", "sumberReferensi": "Kalibrasi TKP HOTS — Sosial Budaya ASN"}, {"id": "V8-TKP-H05", "templateId": "v8-tkp-h05", "subtes": "TKP", "aspek": "Teknologi Informasi dan Komunikasi", "topik": "Temuan Celah Keamanan Minor pada Aplikasi Baru (Hard)", "kesulitan": "Sulit", "soal": "Saat menguji portal layanan internal yang baru diluncurkan, Anda menemukan bahwa mengubah parameter angka pada alamat URL memungkinkan pegawai melihat ringkasan tiket pengaduan milik seksi lain. Tindakan paling tepat yang Anda lakukan adalah...", "opsi": ["Mendokumentasikan bukti temuan secukupnya tanpa mengunduh data, lalu segera melaporkannya melalui kanal resmi tim keamanan siber/TI instansi", "Menyampaikan peringatan di grup besar seluruh pegawai agar mereka sementara tidak mengunggah dokumen sensitif hingga sistem selesai diperbaiki", "Mencoba menguji beberapa parameter URL lainnya terlebih dahulu untuk memastikan seberapa luas cakupan data yang dapat diakses sebelum melapor", "Menghubungi rekan programmer yang Anda kenal secara informal lewat pesan pribadi agar celah dapat segera ditambal tanpa membuat laporan panjang", "Menutup peramban dan tidak mengakses tautan tersebut lagi karena yakin tim pengembang pusat akan menemukannya saat audit keamanan berkala"], "kunci": 0, "skorOpsi": [5, 2, 3, 4, 1], "tips": "Prinsip responsible disclosure: jangan eksploitasi lebih jauh, jangan sebar ke grup publik, laporkan cepat lewat kanal resmi CSIRT/TI.", "pembahasan": "Mendokumentasikan secukupnya tanpa mengambil data dan melapor via jalur resmi mencegah kebocoran informasi sekaligus mempercepat mitigasi.", "sumberReferensi": "Peraturan BSSN tentang Keamanan Informasi SPBE"}, {"id": "V8-TKP-H06", "templateId": "v8-tkp-h06", "subtes": "TKP", "aspek": "Anti Radikalisme", "topik": "Framing Polarisasi Halus di Forum Diskusi Internal (Hard)", "kesulitan": "Sulit", "soal": "Dalam sebuah forum berbagi buku daring antarpegawai, seorang peserta secara halus mengarahkan diskusi bahwa loyalitas terhadap aturan negara bersifat opsional apabila berbeda dengan tafsir eksklusif kelompoknya. Suasana forum mulai canggung. Respons Anda sebagai moderator adalah...", "opsi": ["Meluruskan diskusi secara sejuk dengan menegaskan kembali konsensus Pancasila dan sumpah ASN, menjaga forum tetap kondusif, lalu mencatatnya untuk pembina", "Langsung memutus sambungan mikrofon peserta tersebut dan menutup sesi tanya jawab lebih cepat agar gagasan serupa tidak semakin meluas", "Mengalihkan topik pembicaraan ke bab buku berikutnya dengan halus tanpa menanggapi pernyataannya supaya suasana diskusi tidak menjadi tegang", "Membuka sesi debat terbuka selama lima belas menit agar peserta lain dapat membantah pandangan tersebut secara langsung di hadapan forum", "Membiarkan peserta menyelesaikan paparannya secara penuh lalu mengirimkan tautan artikel moderasi beragama secara pribadi keesokan harinya"], "kunci": 0, "skorOpsi": [5, 2, 3, 1, 4], "tips": "Moderator ASN yang kuat meluruskan tenang + menjaga forum kondusif + mencatat untuk pembina kepegawaian.", "pembahasan": "Opsi skor 5 menegakkan ketegasan ideologis ASN secara elegan, edukatif, dan terukur tanpa menciptakan polarisasi baru di forum.", "sumberReferensi": "SKB 11 Menteri tentang Penanganan Radikalisme ASN"}, {"id": "V8-TKP-H07", "templateId": "v8-tkp-h07", "subtes": "TKP", "aspek": "Pelayanan Publik", "topik": "Permintaan Data Publik yang Bersinggungan Privasi (Hard)", "kesulitan": "Sulit", "soal": "Seorang jurnalis mengajukan permohonan data terperinci penerima subsidi daerah untuk keperluan liputan investigasi, termasuk nama lengkap dan alamat rumah warga penerima. Sikap Anda selaku petugas pengelola informasi publik adalah...", "opsi": ["Menyediakan data agregat dan statistik terverifikasi yang terbuka untuk publik sambil menjelaskan pengecualian data pribadi sesuai UU KIP dan UU PDP", "Menyerahkan seluruh daftar penerima secara lengkap dengan syarat jurnalis menandatangani surat pernyataan tidak memublikasikan alamat rumah", "Menolak seluruh permohonan data secara tertulis karena setiap informasi terkait penerima bantuan sosial sepenuhnya bersifat rahasia negara", "Meminta jurnalis mengajukan permohonan ulang langsung ke kementerian pusat agar tanggung jawab pembukaan data tidak berada di unit Anda", "Menjanjikan penyerahan data penuh setelah Anda menghapus kolom nomor telepon sambil tetap mencantumkan nama lengkap dan alamat warga"], "kunci": 0, "skorOpsi": [5, 2, 4, 3, 1], "tips": "Seimbangkan transparansi informasi publik (UU KIP) dengan pelindungan data pribadi (UU PDP).", "pembahasan": "Memberikan data agregat/statistik yang terbuka sembari melindungi data pribadi (PII) merupakan implementasi akurat keterbukaan informasi yang patuh hukum.", "sumberReferensi": "UU Nomor 14 Tahun 2008 (KIP) & UU Nomor 27 Tahun 2022 (PDP)"}, {"id": "V8-TKP-H08", "templateId": "v8-tkp-h08", "subtes": "TKP", "aspek": "Profesionalisme", "topik": "Menjaga Kualitas di Tengah Rotasi Mendadak (Hard)", "kesulitan": "Sulit", "soal": "Anda mendapat surat mutasi mendadak ke bagian analisis kebijakan yang mulai efektif minggu depan, sementara berkas rekonsiliasi tahunan di meja Anda baru selesai 70% dan pengganti Anda belum ditunjuk. Langkah paling bertanggung jawab adalah...", "opsi": ["Memaksimalkan penyelesaian berkas selama sisa hari kerja, menyusun berita acara serah terima plus panduan status tiap berkas, lalu melapor ke atasan", "Mengajukan surat permohonan penundaan tanggal efektif mutasi selama satu bulan penuh agar Anda dapat menuntaskan seluruh berkas hingga 100%", "Fokus mempelajari regulasi di unit kerja baru pada sore hari sambil menyelesaikan bagian berkas lama yang paling mendesak pada pagi hari", "Menitipkan seluruh folder berkas lama kepada rekan satu meja terdekat dengan penjelasan singkat secara lisan pada hari terakhir Anda bertugas", "Membawa salinan dokumen kerja lama ke unit baru untuk diselesaikan diam-diam di luar jam kantor hingga seluruh proses rekonsiliasi rampung"], "kunci": 0, "skorOpsi": [5, 3, 4, 2, 1], "tips": "Transisi jabatan profesional = tuntaskan semaksimal mungkin + dokumentasi serah terima terstruktur (handover) + koordinasi atasan.", "pembahasan": "Menyusun handover terdokumentasi mencegah terputusnya proses kerja dan memastikan akuntabilitas tetap terjaga tanpa membawa dokumen keluar wewenang.", "sumberReferensi": "Kode Etik & Budaya Kerja ASN BerAKHLAK"}, {"id": "V8-TKP-H09", "templateId": "v8-tkp-h09", "subtes": "TKP", "aspek": "Jejaring Kerja", "topik": "Umpan Balik Kinerja untuk Rekan Sebaya yang Menurun (Hard)", "kesulitan": "Sulit", "soal": "Dalam dua pekan terakhir, akurasi input data seorang rekan akrab satu tim Anda menurun sehingga Anda harus sering melakukan perbaikan ulang sebelum laporan dikirim. Anda mengetahui ia sedang menghadapi persoalan keluarga. Sikap Anda adalah...", "opsi": ["Mengajaknya berbicara empat mata dengan penuh empati, menyampaikan dampak koreksi secara objektif, dan menyepakati langkah pengecekan bersama", "Terus membantu memperbaiki kesalahannya secara diam-diam tanpa memberitahunya agar beban pikirannya tidak semakin bertambah saat ini", "Melaporkan langsung penurunan kinerjanya kepada kepala seksi sambil memohon agar beban tugasnya segera dialihkan ke anggota tim lain", "Mengirimkan daftar lengkap seluruh kesalahannya melalui email tim agar ia menyadari pentingnya ketelitian meskipun sedang ada masalah pribadi", "Mengembalikan setiap berkas yang keliru ke mejanya dengan catatan revisi standar tanpa menanyakan kondisi pribadi agar tetap profesional"], "kunci": 0, "skorOpsi": [5, 3, 2, 1, 4], "tips": "Komunikasi asertif + empatik secara personal + solusi pencegahan bersama.", "pembahasan": "Berdialog empat mata dengan empati dan objektif membantu rekan memperbaiki kualitas kerja sekaligus menjaga kepercayaan tim.", "sumberReferensi": "Kalibrasi TKP HOTS — Jejaring Kerja & Empati"}, {"id": "V8-TKP-H10", "templateId": "v8-tkp-h10", "subtes": "TKP", "aspek": "Teknologi Informasi dan Komunikasi", "topik": "Pemanfaatan AI Generatif & Kerahasiaan Data Dinas (Hard)", "kesulitan": "Sulit", "soal": "Untuk mempercepat penyusunan ringkasan laporan pemeriksaan, seorang rekan mengusulkan agar seluruh naskah mentah yang memuat identitas wajib pajak diunggah ke layanan AI publik gratis di internet. Respons paling tepat Anda adalah...", "opsi": ["Menolak pengunggahan data rahasia ke layanan publik, lalu mengusulkan penggunaan data anonim/simulasi atau alat internal resmi untuk membantu drafting", "Menyetujui usulan tersebut khusus untuk bagian pendahuluan dan kesimpulan saja tanpa menghapus nama perusahaan agar konteks analisis tetap utuh", "Melarang keras segala bentuk pemanfaatan teknologi AI dalam pekerjaan kantor karena seluruh layanan digital berisiko membocorkan rahasia negara", "Mengizinkan pengunggahan naskah mentah sementara asalkan riwayat percakapan pada akun AI publik tersebut segera dihapus setelah selesai", "Meminta rekan tersebut menggunakan komputer pribadi dan jaringan internet luar kantor agar aktivitasnya tidak tercatat di server instansi"], "kunci": 0, "skorOpsi": [5, 2, 4, 3, 1], "tips": "ASN melek TIK bukan anti-teknologi, melainkan memanfaatkannya secara aman (anonimisasi data / platform resmi).", "pembahasan": "Menghapus riwayat chat di AI publik tidak menjamin keamanan data rahasia. Opsi skor 5 menjaga kerahasiaan negara sambil tetap adaptif terhadap teknologi.", "sumberReferensi": "UU PDP & Pedoman Keamanan Siber Penggunaan AI di Instansi Pemerintah"}];
const V8_HARD_SNBT_QUESTIONS = [{"id": "V8-SNBT-PU-H01", "templateId": "v8-snbt-pu-h01", "subtes": "PU", "aspek": "Penalaran Induktif - Evaluasi Argumen", "topik": "Confounding Variable & Kausalitas (DOK 3)", "kesulitan": "Sulit", "soal": "Data Dinas Perhubungan Kota X menunjukkan bahwa enam bulan setelah jalur sepeda diperluas di kawasan pusat bisnis, jumlah kecelakaan lalu lintas di kawasan tersebut turun 18%. Oleh karena itu, pemerintah menyimpulkan perluasan jalur sepeda merupakan penyebab utama turunnya kecelakaan. Manakah pernyataan berikut yang PALING MEMPERLEMAH simpulan tersebut?", "opsi": ["Pada periode yang sama, pemerintah memberlakukan batas kecepatan maksimal baru 30 km/jam dan kamera tilang elektronik di seluruh pusat bisnis", "Jumlah pengguna sepeda harian di kawasan pusat bisnis meningkat sebesar 25% dibandingkan enam bulan sebelumnya", "Sebagian besar pengendara sepeda menyatakan merasa lebih aman melintas di jalur khusus yang dilengkapi pembatas fisik", "Biaya pembangunan jalur sepeda lebih rendah dibandingkan biaya pelebaran jalan raya untuk kendaraan bermotor", "Kota Y yang belum memperluas jalur sepeda juga berencana menerapkan program transportasi ramah lingkungan tahun depan"], "kunci": 0, "tips": "Untuk memperlemah klaim sebab-akibat, cari faktor penyebab alternatif (confounding variable) yang terjadi bersamaan!", "pembahasan": "Pemberlakuan batas kecepatan 30 km/jam dan kamera tilang elektronik pada periode yang sama merupakan variabel pengganggu (confounding variable).", "sumberReferensi": "Kerangka Asesmen SNPMB — Penalaran Umum HOTS"}, {"id": "V8-SNBT-PU-H02", "templateId": "v8-snbt-pu-h02", "subtes": "PU", "aspek": "Penalaran Deduktif", "topik": "Syarat Perlu 'Hanya Jika' & Kontraposisi (DOK 3)", "kesulitan": "Sulit", "soal": "Sebuah proposal riset memperoleh dana hibah HANYA JIKA lulus uji etik dan memiliki mitra industri. Proposal milik Tim K tidak memiliki mitra industri, tetapi mendapatkan skor metodologi tertinggi. Simpulan yang paling tepat adalah...", "opsi": ["Proposal Tim K tidak memperoleh dana hibah", "Proposal Tim K tidak lulus uji etik", "Proposal Tim K memperoleh dana hibah karena skor metodologinya tertinggi", "Sebagian proposal tanpa mitra industri tetap memperoleh dana hibah", "Tidak dapat disimpulkan apakah Tim K memperoleh dana hibah"], "kunci": 0, "tips": "'A hanya jika (B ∧ C)' berarti A ⇒ (B ∧ C). Karena ~C, maka ~A!", "pembahasan": "Memiliki mitra industri adalah syarat perlu untuk memperoleh dana hibah. Karena Tim K tidak memenuhinya, proposal Tim K pasti tidak memperoleh dana hibah.", "sumberReferensi": "Kerangka Asesmen SNPMB — Penalaran Umum Deduktif"}, {"id": "V8-SNBT-PPU-H01", "templateId": "v8-snbt-ppu-h01", "subtes": "PPU", "aspek": "Semantik & Sikap Penulis", "topik": "Makna Kontekstual & Nada Kritis (DOK 3)", "kesulitan": "Sulit", "soal": "Bacalah kalimat berikut: 'Kendati algoritma rekomendasi mempermudah pembaca menemukan artikel relevan, kurasi otomatis yang terlalu sempit justru berpotensi mengurung publik dalam ruang gema informasi yang menumpulkan daya kritis.' Sikap penulis dalam kalimat tersebut adalah...", "opsi": ["Kritis dan berhati-hati terhadap dampak samping teknologi", "Menolak sepenuhnya penggunaan algoritma rekomendasi digital", "Optimistis tanpa syarat terhadap kemajuan kurasi otomatis", "Netral dan sekadar memaparkan data statistik pembaca", "Apatis terhadap perubahan kebiasaan membaca masyarakat"], "kunci": 0, "tips": "Perhatikan penanda konsesif 'Kendati..., justru berpotensi...' — mengakui manfaat sekaligus memperingatkan risiko.", "pembahasan": "Penulis mengakui sisi positif tetapi menekankan risiko serius, yang mencerminkan sikap kritis dan berhati-hati.", "sumberReferensi": "Kerangka Asesmen SNPMB — PPU"}, {"id": "V8-SNBT-PBM-H01", "templateId": "v8-snbt-pbm-h01", "subtes": "PBM", "aspek": "EYD V & Inti Kalimat", "topik": "Reduksi Inti Kalimat Panjang (DOK 3)", "kesulitan": "Sulit", "soal": "Perhatikan kalimat berikut: 'Kebijakan transisi energi bersih yang telah disepakati oleh negara-negara berkembang dalam forum iklim internasional tahun lalu menuntut dukungan pembiayaan jangka panjang yang terjangkau.' Inti kalimat tersebut adalah...", "opsi": ["Kebijakan transisi energi bersih menuntut dukungan pembiayaan.", "Negara-negara berkembang menyepakati kebijakan transisi energi bersih.", "Forum iklim internasional menuntut pembiayaan jangka panjang.", "Dukungan pembiayaan jangka panjang telah disepakati tahun lalu.", "Kebijakan transisi energi bersih terjangkau oleh negara berkembang."], "kunci": 0, "tips": "Coret sementara seluruh perluasan 'yang...' dan keterangan 'dalam... tahun lalu' untuk menyisakan S–P–O utama!", "pembahasan": "Subjek inti: 'Kebijakan transisi energi bersih'; Predikat inti: 'menuntut'; Objek inti: 'dukungan pembiayaan'.", "sumberReferensi": "EYD Edisi V & Kerangka Asesmen SNPMB — PBM"}, {"id": "V8-SNBT-PK-H01", "templateId": "v8-snbt-pk-h01", "subtes": "PK", "aspek": "Data Sufficiency (Kecukupan Data)", "topik": "Jebakan x = 0 dan Bilangan Negatif (DOK 4)", "kesulitan": "Sulit", "soal": "Apakah xy > 0?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x²y > 0\n(2) xy² < 0", "opsi": ["DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan saja tidak cukup", "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup", "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup", "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup", "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan"], "kunci": 0, "tips": "(1) ⇒ y > 0. (2) ⇒ x < 0. Gabungkan: xy < 0 (PASTI menjawab 'TIDAK')!", "pembahasan": "Dari (1) didapat y > 0, x ≠ 0. Dari (2) didapat x < 0, y ≠ 0. Digabung, xy pasti negatif (cukup bersama-sama).", "sumberReferensi": "Kerangka Asesmen SNPMB — Pengetahuan Kuantitatif HOTS"}, {"id": "V8-SNBT-PK-H02", "templateId": "v8-snbt-pk-h02", "subtes": "PK", "aspek": "Aljabar & Matriks", "topik": "Matriks Singular & Jumlah Akar (DOK 3)", "kesulitan": "Sulit", "soal": "Diketahui matriks A = [[k - 1, 3], [2, k - 2]]. Jika matriks A tidak memiliki invers (singular), maka jumlah seluruh nilai k yang memenuhi adalah...", "opsi": ["3", "-3", "4", "-4", "2"], "kunci": 0, "tips": "Singular ⇒ det= 0 ⇒ k² - 3k - 4 = 0. Jumlah akar = -b/a = 3!", "pembahasan": "det= (k - 1)(k - 2) - 6 = k² - 3k - 4 = 0. Dengan rumus Vieta, k₁ + k₂ = 3.", "sumberReferensi": "Kerangka Asesmen SNPMB — Pengetahuan Kuantitatif"}, {"id": "V8-SNBT-LBI-H01", "templateId": "v8-snbt-lbi-h01", "subtes": "LBI", "aspek": "Literasi Teks Informasi", "topik": "Inferensi & Jebakan Kata Ekstrem (DOK 3)", "kesulitan": "Sulit", "soal": "Bacalah kutipan berikut: 'Penerapan tarif parkir progresif di beberapa kota metropolitan Eropa terbukti mengurangi durasi parkir kendaraan pribadi hingga 30%, tetapi hanya efektif menurunkan kemacetan di koridor yang telah terhubung dengan angkutan massal berfrekuensi tinggi.' Simpulan yang paling tepat berdasarkan kutipan tersebut adalah...", "opsi": ["Keberhasilan tarif parkir progresif dalam mengurai kemacetan bergantung pada ketersediaan angkutan massal yang andal", "Tarif parkir progresif selalu gagal mengurangi durasi parkir di kota yang belum memiliki kereta bawah tanah", "Seluruh kota di Eropa telah berhasil menghapus kemacetan hanya melalui kebijakan tarif parkir progresif", "Angkutan massal berfrekuensi tinggi tidak lagi dibutuhkan apabila tarif parkir dinaikkan secara signifikan", "Kemacetan di koridor pinggiran kota pasti meningkat 30% setelah tarif parkir progresif diberlakukan"], "kunci": 0, "tips": "Eliminasi opsi dengan kata ekstrem ('selalu', 'seluruh', 'hanya', 'pasti meningkat').", "pembahasan": "Teks menegaskan bahwa penurunan kemacetan hanya terjadi jika tarif parkir progresif didampingi angkutan massal berfrekuensi tinggi.", "sumberReferensi": "OECD PISA Reading Framework & SNPMB LBI"}, {"id": "V8-SNBT-LBE-H01", "templateId": "v8-snbt-lbe-h01", "subtes": "LBE", "aspek": "Academic Reading - Inference", "topik": "Unstated Detail & Paraphrase (ETS DOK 3)", "kesulitan": "Sulit", "soal": "Read the excerpt: 'While biodegradable plastics are frequently marketed as an effortless remedy for marine pollution, many commercial variants require industrial composting temperatures exceeding 55°C to break down effectively. In cold ocean waters, these materials can persist for years, fragmenting into microplastics much like conventional polymers.' What can be most reasonably inferred from the passage?", "opsi": ["Marketing claims about biodegradable plastics may overstate their effectiveness in natural ocean environments", "Conventional plastic polymers decompose faster than biodegradable plastics inside industrial composting facilities", "Raising ocean temperatures above 55°C is proposed as a viable solution to eliminate marine microplastics", "Biodegradable plastics never break down under any temperature conditions on land or at sea", "All governments have banned the commercial labeling of biodegradable plastic packaging"], "kunci": 0, "tips": "Perhatikan kontras 'marketed as an effortless remedy' vs 'In cold ocean waters... persist for years'.", "pembahasan": "Simpulan kunci adalah parafrasa inferensi paling proporsional tanpa distorsi logika atau kata ekstrem.", "sumberReferensi": "ETS Academic Reading Comprehension Framework & SNPMB LBE"}, {"id": "V8-SNBT-PM-H01", "templateId": "v8-snbt-pm-h01", "subtes": "PM", "aspek": "Penalaran Matematika - Pemodelan PISA", "topik": "Optimasi BEP & Perubahan Biaya Variabel (DOK 4)", "kesulitan": "Sulit", "soal": "Sebuah usaha katering sehat memiliki biaya tetap Rp6.000.000 per bulan, biaya variabel Rp25.000 per kotak, dan harga jual Rp40.000 per kotak. Bulan depan, harga bahan baku naik sehingga biaya variabel meningkat 20%. Jika pemilik usaha ingin titik impas (BEP) dalam unit TETAP SAMA seperti bulan ini, maka harga jual baru per kotak harus menjadi...", "opsi": ["Rp45.000", "Rp43.000", "Rp44.000", "Rp46.000", "Rp48.000"], "kunci": 0, "tips": "Margin awal = 15.000. Biaya variabel baru = 25.000 × 1,2 = 30.000 → harga jual baru = 30.000 + 15.000 = 45.000!", "pembahasan": "Agar BEP unit tetap (400 unit) saat biaya variabel naik Rp5.000 menjadi Rp30.000, harga jual juga harus naik tepat Rp5.000 menjadi Rp45.000.", "sumberReferensi": "OECD PISA (2023) Mathematics Framework & SNPMB PM"}];

(function registerV8Banks() {
  const stanIds = new Set(STATIC_QUESTIONS.map(q => q.id));
  V8_HARD_STAN_QUESTIONS.forEach(q => { if (!stanIds.has(q.id)) STATIC_QUESTIONS.push(q); });
  const snbtIds = new Set(SNBT_QUESTIONS.map(q => q.id));
  V8_HARD_SNBT_QUESTIONS.forEach(q => { if (!snbtIds.has(q.id)) SNBT_QUESTIONS.push(q); });
})();

/* --- SOUND EFFECT ENGINE (WEB AUDIO API, 100% OFFLINE) --- */
class SoundEffectEngine {
  static load() {
    if (typeof this.enabled === "undefined") this.enabled = true;
    if (typeof this.volume === "undefined") this.volume = 0.45;
    try {
      const saved = JSON.parse(localStorage.getItem("rj_sound_config") || "null");
      if (saved && typeof saved === "object") {
        this.enabled = saved.enabled !== false;
        const v = Number(saved.volume);
        this.volume = isNaN(v) ? 0.45 : Math.min(1, Math.max(0, v));
      }
    } catch (_) {}
  }

  static save() {
    try {
      localStorage.setItem("rj_sound_config", JSON.stringify({ enabled: this.enabled, volume: this.volume }));
    } catch (_) {}
  }

  static _getCtx() {
    if (!this.enabled || this.volume <= 0) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    } catch (_) {
      return null;
    }
  }

  static _tone(freq, dur, type, delay, gainScale, freqEnd) {
    const ctx = this._getCtx();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + (delay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd !== undefined && freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
      }
      const peak = Math.max(0.0001, this.volume * (gainScale || 0.25));
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  static select() { this._tone(520, 0.055, "sine", 0, 0.22, 620); }
  static nav() { this._tone(380, 0.045, "triangle", 0, 0.16, 460); }
  static chime() {
    this._tone(660, 0.09, "sine", 0, 0.18, null);
    this._tone(880, 0.13, "sine", 0.07, 0.16, null);
  }
  static correct() {
    this._tone(523.25, 0.09, "sine", 0, 0.24, null);
    this._tone(659.25, 0.09, "sine", 0.08, 0.24, null);
    this._tone(783.99, 0.18, "sine", 0.16, 0.26, null);
  }
  static wrong() {
    this._tone(310, 0.12, "triangle", 0, 0.20, 260);
    this._tone(235, 0.18, "triangle", 0.10, 0.18, 200);
  }
  static finish() {
    this._tone(523.25, 0.10, "sine", 0, 0.24, null);
    this._tone(659.25, 0.10, "sine", 0.09, 0.24, null);
    this._tone(783.99, 0.10, "sine", 0.18, 0.24, null);
    this._tone(1046.5, 0.28, "sine", 0.27, 0.28, null);
  }
  static warn() {
    this._tone(740, 0.14, "sine", 0, 0.26, null);
    this._tone(740, 0.14, "sine", 0.22, 0.26, null);
  }
  static pomodoro() {
    this._tone(880, 0.22, "sine", 0, 0.26, null);
    this._tone(659.25, 0.22, "sine", 0.22, 0.24, null);
    this._tone(880, 0.34, "sine", 0.44, 0.26, null);
  }
}

/* --- EXTEND PROCEDURAL AIG ENGINE (HARD VARIANTS + TRY-OUT BATCH) --- */
ProceduralAIGEngine.stanRavenMatrixHard = function(variantIdx) {
  const vIdx = variantIdx || 0;
  const shapes = ["arrow", "triangle", "diamond"];
  const fills = ["solid", "striped", "outline"];
  const shape = shapes[vIdx % shapes.length];
  const startRot = this.pick([0, 45, 90, 135]);
  const stepCol = this.pick([45, 90, 135]);
  const stepRow = this.pick([45, 90]);
  const dotOffset = this.randInt(0, 2);

  let cells = "";
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const x = 14 + c * 94, y = 12 + r * 84;
      if (r === 2 && c === 2) {
        cells += '<rect x="' + x + '" y="' + y + '" width="84" height="76" rx="8" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,4"/>' +
                 '<text x="' + (x + 42) + '" y="' + (y + 49) + '" font-size="28" font-weight="800" text-anchor="middle" fill="#dc2626">?</text>';
      } else {
        const rot = (startRot + c * stepCol + r * stepRow) % 360;
        const cnt = ((r + c + dotOffset) % 3) + 1;
        const fl = fills[(r * 2 + c) % 3];
        cells += '<rect x="' + x + '" y="' + y + '" width="84" height="76" rx="8" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.7"/>' +
                 this._drawGlyph(x + 42, y + 34, shape, rot, cnt, fl);
      }
    }
  }
  const svg = '<svg viewBox="0 0 302 272" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriks Pola 3x3 Hard">' + cells + '</svg>';
  const ansRot = (startRot + 2 * stepCol + 2 * stepRow) % 360;
  const ansCnt = ((2 + 2 + dotOffset) % 3) + 1;
  const ansFill = fills[0];
  const altFill = fills[1];
  const flLab = { solid: "penuh", striped: "arsir tipis", outline: "kosong" };
  const r2 = (ansRot + stepCol) % 360;
  const r3 = (ansRot + 360 - stepRow) % 360;
  const c2 = (ansCnt % 3) + 1;
  const cands = [
    { rot: ansRot, cnt: ansCnt, fl: ansFill, d: "Rotasi " + ansRot + "°, " + ansCnt + " titik, isi " + flLab[ansFill] },
    { rot: r2, cnt: ansCnt, fl: ansFill, d: "Rotasi " + r2 + "°, " + ansCnt + " titik, isi " + flLab[ansFill] },
    { rot: r3, cnt: ansCnt, fl: ansFill, d: "Rotasi " + r3 + "°, " + ansCnt + " titik, isi " + flLab[ansFill] },
    { rot: ansRot, cnt: c2, fl: ansFill, d: "Rotasi " + ansRot + "°, " + c2 + " titik, isi " + flLab[ansFill] },
    { rot: ansRot, cnt: ansCnt, fl: altFill, d: "Rotasi " + ansRot + "°, " + ansCnt + " titik, isi " + flLab[altFill] }
  ];
  const shapeLabel = shape === "arrow" ? "panah" : (shape === "triangle" ? "segitiga" : "belah ketupat");
  return {
    id: this.uid("AIG-STAN-RAVH"),
    templateId: "aig-stan-ravh-" + vIdx,
    subtes: "TIU",
    aspek: "Kemampuan Figural - Matriks 3×3 HOTS",
    topik: "Matriks Raven 3×3 (" + shapeLabel + ", 3 Aturan Siklik)",
    kesulitan: "Sulit",
    visualType: "aig-raven-3x3-hard",
    visualSvg: svg,
    svg: svg,
    soal: "Amati matriks 3×3 berbentuk " + shapeLabel + " berikut (varian #" + (vIdx + 1) + "). Setiap sel dikendalikan oleh rotasi berbeda per baris & kolom, siklus jumlah titik kuning, serta pergeseran arsiran. Pilih gambar paling tepat untuk kotak kanan bawah (?):",
    opsi: cands.map(c => c.d),
    opsiSvg: cands.map(c => this._miniSvg(shape, c.rot, c.cnt, c.fl)),
    kunci: 0,
    tips: "Beda rotasi kolom +" + stepCol + "°, baris +" + stepRow + "°. Jumlah titik mengikuti Latin square (1,2,3 unik tiap baris/kolom). Pengecoh hanya berbeda 1 atribut!",
    pembahasan: "Sel (3,3): sudut = (" + startRot + " + 2×" + stepCol + " + 2×" + stepRow + ") mod 360 = " + ansRot + "°; jumlah titik = " + ansCnt + "; pola isi = " + flLab[ansFill] + ".",
    sumberReferensi: "ProceduralAIGEngine v8 — Matzen et al. (2010) & Arendasy & Sommer (2005)",
    isGenerated: true
  };
};

ProceduralAIGEngine.stanDataBarHard = function() {
  const labels = ["Q1", "Q2", "Q3", "Q4"];
  const vals = [this.randInt(40, 60), this.randInt(65, 90), this.randInt(50, 75), this.randInt(85, 115)];
  let bars = "";
  vals.forEach((v, i) => {
    const h = Math.round((v / 120) * 115);
    const x = 58 + i * 74, y = 148 - h;
    const fill = i % 2 === 0 ? "#2563eb" : "#0891b2";
    bars += '<rect x="' + x + '" y="' + y + '" width="44" height="' + h + '" rx="5" fill="' + fill + '"/>' +
            '<text x="' + (x + 22) + '" y="' + (y - 6) + '" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">' + v + '</text>' +
            '<text x="' + (x + 22) + '" y="166" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">' + labels[i] + '</text>';
  });
  const svg = '<svg viewBox="0 0 370 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik Realisasi Pajak Triwulanan">' +
              '<text x="185" y="18" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">Realisasi Penerimaan (Miliar Rp) per Triwulan</text>' +
              '<line x1="42" y1="30" x2="42" y2="148" stroke="currentColor" stroke-width="1.8"/>' +
              '<line x1="42" y1="148" x2="345" y2="148" stroke="currentColor" stroke-width="1.8"/>' +
              bars + '</svg>';
  const sem1 = vals[0] + vals[1], sem2 = vals[2] + vals[3];
  const diff = Math.abs(sem2 - sem1);
  const pct = Math.round((diff / sem1) * 100);
  const dir = sem2 >= sem1 ? "kenaikan" : "penurunan";
  return {
    id: this.uid("AIG-STAN-BAR"),
    templateId: "aig-stan-bar-sem",
    subtes: "TIU",
    aspek: "Kemampuan Numerik - Interpretasi Data",
    topik: "Perbandingan Realisasi Semester I vs II (Grafik SVG)",
    kesulitan: "Sedang",
    visualType: "aig-bar-chart",
    visualSvg: svg,
    svg: svg,
    soal: "Berdasarkan diagram batang realisasi penerimaan di atas, persentase " + dir + " total penerimaan Semester II (Q3 + Q4) dibandingkan Semester I (Q1 + Q2) mendekati...",
    opsi: [pct + "%", (pct + 7) + "%", Math.max(1, pct - 6) + "%", (pct + 13) + "%", Math.max(2, pct - 11) + "%"],
    kunci: 0,
    tips: "Semester I = " + vals[0] + " + " + vals[1] + " = " + sem1 + ", Semester II = " + vals[2] + " + " + vals[3] + " = " + sem2 + ". Hitung (|S2 - S1| / S1) × 100%.",
    pembahasan: "S1 = " + sem1 + ", S2 = " + sem2 + ", selisih = " + diff + ". Persentase " + dir + " = (" + diff + " / " + sem1 + ") × 100% ≈ " + pct + "%.",
    sumberReferensi: "ProceduralAIGEngine v8 — TIU Interpretasi Data",
    isGenerated: true
  };
};

ProceduralAIGEngine.snbtLinearSystemGraph = function() {
  const a = this.pick([2, 3, 4]), b = this.pick([4, 6]);
  const topY = 145 - a * 24;
  const rightX = 100 + b * 32;
  const svg = '<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik Pertidaksamaan Linear">' +
              '<polygon points="100,145 100,' + topY + ' ' + rightX + ',145" fill="rgba(16,185,129,0.22)"/>' +
              '<line x1="50" y1="145" x2="325" y2="145" stroke="currentColor" stroke-width="1.8"/>' +
              '<line x1="100" y1="20" x2="100" y2="175" stroke="currentColor" stroke-width="1.8"/>' +
              '<line x1="100" y1="' + topY + '" x2="' + rightX + '" y2="145" stroke="#059669" stroke-width="3"/>' +
              '<circle cx="100" cy="' + topY + '" r="4.5" fill="#ef4444"/>' +
              '<circle cx="' + rightX + '" cy="145" r="4.5" fill="#ef4444"/>' +
              '<text x="64" y="' + (topY + 4) + '" font-size="12" font-weight="700" fill="#ef4444">(0,' + a + ')</text>' +
              '<text x="' + (rightX - 8) + '" y="164" font-size="12" font-weight="700" fill="#ef4444">(' + b + ',0)</text>' +
              '<text x="330" y="149" font-size="11" font-weight="700" fill="currentColor">X</text>' +
              '<text x="106" y="28" font-size="11" font-weight="700" fill="currentColor">Y</text></svg>';
  const ab = a * b;
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const d = gcd(a, b);
  const sa = a / d, sb = b / d, sab = ab / d;
  return {
    id: this.uid("AIG-SNBT-LIN"),
    templateId: "aig-snbt-linear-region",
    subtes: "PK",
    aspek: "Aljabar & Pertidaksamaan Linear",
    topik: "Menentukan Pertidaksamaan Daerah Arsir (Grafik SVG)",
    kesulitan: "Sedang",
    visualType: "aig-linear-graph",
    visualSvg: svg,
    svg: svg,
    soal: "Daerah segitiga yang diarsir hijau pada kuadran I bidang Kartesius di atas dibatasi oleh sumbu X, sumbu Y, dan garis yang melalui (0, " + a + ") serta (" + b + ", 0). Pertidaksamaan garis batas yang memenuhi daerah arsir adalah...",
    opsi: [
      sa + "x + " + sb + "y ≤ " + sab,
      sa + "x + " + sb + "y ≥ " + sab,
      sb + "x + " + sa + "y ≤ " + sab,
      sa + "x - " + sb + "y ≤ " + sab,
      sb + "x + " + sa + "y ≥ " + sab
    ],
    kunci: 0,
    tips: "Rumus cepat: garis melalui (0,a) dan (b,0) adalah ax + by = ab. Karena (0,0) masuk daerah arsir, tandanya ≤.",
    pembahasan: a + "x + " + b + "y ≤ " + ab + ". Disederhanakan dibagi " + d + " menjadi " + sa + "x + " + sb + "y ≤ " + sab + ".",
    sumberReferensi: "ProceduralAIGEngine v8 — SNPMB Pengetahuan Kuantitatif",
    isGenerated: true
  };
};

ProceduralAIGEngine.generateForTryOut = function(mode, difficulty, scope) {
  if (mode === "STAN") {
    const list = [
      this.stanRavenMatrixHard(0),
      this.stanRavenMatrixHard(1),
      this.stanMirrorAnalogy(),
      this.stanOddOneOutAig(),
      this.stanDataBarHard()
    ];
    list[2].templateId = "aig-stan-mirror-1";
    list[3].templateId = "aig-stan-odd-1";
    if (typeof VisualQuestionEngine !== "undefined") {
      const v1 = VisualQuestionEngine.stanFiguralRotation(); v1.templateId = "vqe-stan-rot";
      const v2 = VisualQuestionEngine.stanFiguralOddOneOut(); v2.templateId = "vqe-stan-odd";
      list.push(v1, v2);
    }
    return list;
  } else {
    const pkList = [this.snbtGeometryParametric(), this.snbtParabolaGraph(), this.snbtLinearSystemGraph()];
    pkList[0].templateId = "aig-snbt-geo-1";
    pkList[1].templateId = "aig-snbt-par-1";
    const pmList = [this.snbtPieChartData()];
    pmList[0].templateId = "aig-snbt-pie-1";
    const puList = [];
    if (typeof VisualQuestionEngine !== "undefined") {
      const t1 = VisualQuestionEngine.snbtGeometryTriangle(); t1.templateId = "vqe-snbt-tri"; t1.subtes = "PK";
      const v1 = VisualQuestionEngine.snbtVennDiagram(); v1.templateId = "vqe-snbt-venn"; v1.subtes = "PU";
      const c1 = VisualQuestionEngine.snbtCartesianGraph(); c1.templateId = "vqe-snbt-cart"; c1.subtes = "PM";
      pkList.push(t1); puList.push(v1); pmList.push(c1);
    }
    if (scope === "PK") return pkList;
    if (scope === "PM") return pmList;
    if (scope === "PU") return puList;
    if (scope === "ALL") return pkList.concat(pmList, puList);
    return [];
  }
};

/* --- MESIN ANTI-DUPLIKASI & ANTI-KLONING TEMPLATE (TryOutDeduplicator) --- */
class TryOutDeduplicator {
  static normalize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\b(kpp pratama|kppn|kppbc|kpknl|pajak|perbendaharaan|bea cukai|kekayaan negara)\b/g, "UNIT")
      .replace(/\s+/g, " ")
      .trim();
  }

  static shingles(text, k) {
    const size = k || 3;
    const words = this.normalize(text).split(" ").filter(Boolean);
    const set = new Set();
    if (words.length < size) {
      words.forEach(w => set.add(w));
      return set;
    }
    for (let i = 0; i <= words.length - size; i++) {
      set.add(words[i] + " " + words[i + 1] + " " + words[i + 2]);
    }
    return set;
  }

  static jaccard(setA, setB) {
    if (!setA.size || !setB.size) return 0;
    let inter = 0;
    setA.forEach(x => { if (setB.has(x)) inter++; });
    return inter / (setA.size + setB.size - inter);
  }

  static getTemplateKey(q) {
    if (q.templateId) return q.templateId;
    if (q.isGenerated && q.aspek && q.topik) {
      return (q.subtes + "|" + q.aspek + "|" + q.topik).toLowerCase();
    }
    return "";
  }

  static scoreByDifficulty(q, targetDiff, recentSet) {
    const lvl = (q.kesulitan || "Sedang").toLowerCase();
    let score = 0;
    if (targetDiff === "EASY") {
      score = lvl.includes("mudah") ? 30 : (lvl.includes("sedang") ? 18 : 5);
    } else if (targetDiff === "HARD") {
      score = lvl.includes("sulit") ? 35 : (lvl.includes("sedang") ? 15 : 3);
    } else {
      score = lvl.includes("sedang") ? 30 : (lvl.includes("sulit") ? 20 : 18);
    }
    if (recentSet && recentSet.has(q.id)) score -= 22;
    return score + Math.random() * 8;
  }

  static selectUnique(candidates, needed, targetDiff, recentSet, maxJaccard, seedList) {
    const limit = typeof maxJaccard === "number" ? maxJaccard : 0.55;
    const picked = Array.isArray(seedList) ? seedList.slice() : [];
    const usedIds = new Set(picked.map(q => q.id));
    const usedNorm = new Set(picked.map(q => this.normalize(q.soal)));
    const usedTpl = new Set(picked.map(q => this.getTemplateKey(q)).filter(Boolean));
    const usedShingles = picked.map(q => this.shingles(q.soal, 3));

    const ranked = candidates.slice().sort((a, b) =>
      this.scoreByDifficulty(b, targetDiff, recentSet) - this.scoreByDifficulty(a, targetDiff, recentSet)
    );

    const tryAdd = (q, threshold) => {
      if (!q || !q.soal || usedIds.has(q.id)) return false;
      const nm = this.normalize(q.soal);
      if (usedNorm.has(nm)) return false;
      const tpl = this.getTemplateKey(q);
      if (tpl && usedTpl.has(tpl)) return false;
      const sh = this.shingles(q.soal, 3);
      for (let i = 0; i < usedShingles.length; i++) {
        if (this.jaccard(sh, usedShingles[i]) > threshold) return false;
      }
      usedIds.add(q.id);
      usedNorm.add(nm);
      if (tpl) usedTpl.add(tpl);
      usedShingles.push(sh);
      picked.push(q);
      return true;
    };

    for (let i = 0; i < ranked.length; i++) {
      if (picked.length >= needed) break;
      tryAdd(ranked[i], limit);
    }
    if (picked.length < needed) {
      for (let i = 0; i < ranked.length; i++) {
        if (picked.length >= needed) break;
        const q = ranked[i];
        if (!q || usedIds.has(q.id)) continue;
        const nm = this.normalize(q.soal);
        if (usedNorm.has(nm)) continue;
        usedIds.add(q.id);
        usedNorm.add(nm);
        picked.push(q);
      }
    }
    return picked.slice(0, needed);
  }
}

/* --- EXTEND APP OBJECT DENGAN FITUR v8 --- */
(function upgradeAppToV8() {
  const _v7Init = app.init.bind(app);
  const _v7AnswerStudy = app.answerStudyQuestion.bind(app);
  const _v7NavStudy = app.navStudy.bind(app);
  const _v7ToggleBookmark = app.toggleBookmarkQuestion.bind(app);
  const _v7CheckAutoReset = app.checkAutoReset.bind(app);
  const _v7CheckLks1 = app.checkLks1.bind(app);
  const _v7CheckLks2 = app.checkLks2.bind(app);
  const _v7CheckSnbtLks1 = app.checkSnbtLks1.bind(app);
  const _v7CheckSnbtLks2 = app.checkSnbtLks2.bind(app);
  const _v7SwitchTab = app.switchTab.bind(app);

  const DIFF_META = {
    EASY: { label: "🟢 Easy (Dasar Ujian Asli)", cls: "diff-badge-easy", desc: "DOK 2 / C2–C3 • Batas bawah ujian asli (1–2 langkah analisis)" },
    MEDIUM: { label: "🟡 Medium (Standar Ujian Riil)", cls: "diff-badge-medium", desc: "DOK 2–3 / C3–C4 • Setara CAT BKN SKD & UTBK-SNBT (2–3 langkah)" },
    HARD: { label: "🔴 Hard (HOTS+ Seleksi Ketat)", cls: "diff-badge-hard", desc: "DOK 3–4 / C4–C6 • Multi-hop, lintas konsep & pengecoh near-miss" }
  };

  Object.assign(app, {
    selectedTryOutDiff: "MEDIUM",
    _fiveMinWarned: false,

    init() {
      SoundEffectEngine.load();
      _v7Init();
      this.syncSoundSettingsUI();
    },

    syncSoundSettingsUI() {
      const tog = document.getElementById("soundEnabledToggle");
      const lab = document.getElementById("soundEnabledLabel");
      const sld = document.getElementById("soundVolumeSlider");
      const vlab = document.getElementById("soundVolumeLabel");
      if (tog) tog.checked = SoundEffectEngine.enabled;
      if (lab) lab.textContent = SoundEffectEngine.enabled ? "Efek Suara Aktif" : "Efek Suara Nonaktif (Senyap)";
      const pct = Math.round(SoundEffectEngine.volume * 100);
      if (sld) sld.value = pct;
      if (vlab) vlab.textContent = pct + "%";
    },

    toggleSoundEnabled(isOn) {
      SoundEffectEngine.enabled = !!isOn;
      SoundEffectEngine.save();
      this.syncSoundSettingsUI();
      if (isOn) SoundEffectEngine.select();
    },

    setSoundVolume(val) {
      const pct = Math.min(100, Math.max(0, parseInt(val, 10) || 0));
      SoundEffectEngine.volume = pct / 100;
      SoundEffectEngine.save();
      const vlab = document.getElementById("soundVolumeLabel");
      if (vlab) vlab.textContent = pct + "%";
    },

    testSoundEffects() {
      const st = document.getElementById("soundTestStatus");
      if (!SoundEffectEngine.enabled) {
        if (st) st.textContent = "Aktifkan sakelar efek suara terlebih dahulu.";
        return;
      }
      SoundEffectEngine.correct();
      if (st) st.textContent = "🔔 Nada pratinjau diputar!";
      setTimeout(() => { if (st) st.textContent = ""; }, 1800);
    },

    setTryOutDifficulty(lvl) {
      this.selectedTryOutDiff = ["EASY", "MEDIUM", "HARD"].includes(lvl) ? lvl : "MEDIUM";
      SoundEffectEngine.select();
      ["EASY", "MEDIUM", "HARD"].forEach(k => {
        const el = document.getElementById("diffCard_" + k);
        if (!el) return;
        el.classList.remove("active-easy", "active-medium", "active-hard");
        if (k === this.selectedTryOutDiff) el.classList.add("active-" + k.toLowerCase());
      });
    },

    _renderDiffPickerHtml() {
      const cards = ["EASY", "MEDIUM", "HARD"].map(k => {
        const m = DIFF_META[k];
        const act = this.selectedTryOutDiff === k ? "active-" + k.toLowerCase() : "";
        return '<button type="button" id="diffCard_' + k + '" class="diff-card ' + act + '" onclick="app.setTryOutDifficulty(\'' + k + '\')">' +
               '<div style="font-weight:800; font-size:0.93rem;">' + m.label + '</div>' +
               '<div style="font-size:0.78rem; color:var(--text-muted); margin-top:3px;">' + m.desc + '</div></button>';
      }).join("");
      return '<div style="margin-bottom:6px;"><label class="field-label">Pilih Tingkat Kesulitan Try-Out (Terkalibrasi Bloom &amp; Webb\'s DOK)</label><div class="diff-picker">' + cards + '</div></div>';
    },

    switchTab(tabId) {
      _v7SwitchTab(tabId);
      if (tabId === "pengaturan") this.syncSoundSettingsUI();
    },

    renderTryOutSetup() {
      document.getElementById("tryoutActive").style.display = "none";
      document.getElementById("tryoutResult").style.display = "none";
      const setup = document.getElementById("tryoutSetup");
      setup.style.display = "block";

      if (this.activeMode === "STAN") {
        setup.innerHTML =
          '<div class="card-header"><h2 class="card-title">⏱️ Simulasi Try-Out SPMB PKN STAN (110 Soal SKD CAT BKN)</h2></div>' +
          '<p style="margin-top:0; font-size:0.92rem;">Dilengkapi <strong>soal bergambar &lt;svg&gt; (min. 7 soal TIU)</strong>, <strong>mesin anti-duplikasi &amp; anti-kloning</strong>, dan <strong>3 tingkat kesulitan</strong>. Di akhir ujian langsung tampil evaluasi Passing Grade SKD.</p>' +
          '<div class="grid-3" style="margin-bottom:10px;">' +
          '<div><label class="field-label">Nama Peserta</label><input type="text" id="toParticipant" value="Pejuang PKN STAN" /></div>' +
          '<div><label class="field-label">Jalur Pendaftaran</label><select id="toTrack"><option value="REGULER">Reguler/Pembibitan (TWK≥65, TIU≥80, TKP≥156)</option><option value="AFIRMASI">Afirmasi (Total≥281 &amp; TIU≥55)</option></select></div>' +
          '<div><label class="field-label">Durasi</label><select id="toDuration"><option value="90" selected>90 Menit (Speed Drill)</option><option value="100">100 Menit (Standar CAT BKN)</option></select></div>' +
          '</div>' + this._renderDiffPickerHtml() +
          '<button class="btn btn-primary" onclick="app.startTryOut()">🚀 Mulai Try-Out SKD (110 Soal)</button>';
      } else {
        setup.innerHTML =
          '<div class="card-header"><h2 class="card-title">⏱️ Simulasi Try-Out UTBK-SNBT (Paket Penuh / Per Subtes)</h2></div>' +
          '<p style="margin-top:0; font-size:0.92rem;">Dilengkapi <strong>kuota soal bergambar &lt;svg&gt; otomatis (PK, PM, PU)</strong>, <strong>anti-duplikasi</strong>, dan <strong>3 tingkat kesulitan</strong>.</p>' +
          '<div class="grid-2" style="margin-bottom:10px;">' +
          '<div><label class="field-label">Nama Peserta</label><input type="text" id="toParticipant" value="Pejuang UTBK-SNBT" /></div>' +
          '<div><label class="field-label">Paket Simulasi SNBT</label><select id="toSnbtScope">' +
          '<option value="ALL">Paket Penuh 7 Subtes Resmi (49 Soal — 60 Menit)</option>' +
          '<option value="PU">Subtes PU — Penalaran Umum (7 Soal — 12 Menit)</option>' +
          '<option value="PPU">Subtes PPU — Pengetahuan &amp; Pemahaman Umum (7 Soal — 12 Menit)</option>' +
          '<option value="PBM">Subtes PBM — Pemahaman Bacaan &amp; Menulis (7 Soal — 12 Menit)</option>' +
          '<option value="PK">Subtes PK — Pengetahuan Kuantitatif (7 Soal — 12 Menit)</option>' +
          '<option value="LBI">Subtes LBI — Literasi Bahasa Indonesia (7 Soal — 12 Menit)</option>' +
          '<option value="LBE">Subtes LBE — Literasi Bahasa Inggris (7 Soal — 12 Menit)</option>' +
          '<option value="PM">Subtes PM — Penalaran Matematika (7 Soal — 12 Menit)</option>' +
          '</select></div></div>' + this._renderDiffPickerHtml() +
          '<button class="btn btn-primary" style="background:#0891b2; border-color:#0891b2;" onclick="app.startTryOut()">🚀 Mulai Try-Out UTBK-SNBT</button>';
      }
    },

    startTryOut() {
      SoundEffectEngine.chime();
      const participant = document.getElementById("toParticipant").value.trim() || "Peserta";
      const diff = this.selectedTryOutDiff || "MEDIUM";
      const prog = this.getCurrentProgress();
      const recentSet = new Set(Array.isArray(prog.recentTryOutIds) ? prog.recentTryOutIds : []);
      let questions = [];
      let durationMin = 90;
      let track = "REGULER";

      if (this.activeMode === "STAN") {
        track = document.getElementById("toTrack").value;
        durationMin = parseInt(document.getElementById("toDuration").value, 10) || 90;

        const twkPool = STATIC_QUESTIONS.filter(q => q.subtes === "TWK");
        const tiuStatic = STATIC_QUESTIONS.filter(q => q.subtes === "TIU");
        const tkpPool = STATIC_QUESTIONS.filter(q => q.subtes === "TKP");
        const freshTiuVisual = ProceduralAIGEngine.generateForTryOut("STAN", diff, "TIU");
        const freshTiuNum = QuestionGenerator.generateBySubtes("TIU", 6).map((q, idx) => Object.assign({}, q, { templateId: "gen-tiu-num-" + idx + "-" + q.aspek }));

        const pickedTwk = TryOutDeduplicator.selectUnique(twkPool, 30, diff, recentSet, 0.55, []);
        const tiuVisSeed = TryOutDeduplicator.selectUnique(
          freshTiuVisual.concat(tiuStatic.filter(q => q.visualSvg || q.svg)),
          7, diff, recentSet, 0.55, []
        );
        const pickedTiu = TryOutDeduplicator.selectUnique(
          tiuStatic.concat(freshTiuNum),
          35, diff, recentSet, 0.55, tiuVisSeed
        );
        const pickedTkp = TryOutDeduplicator.selectUnique(tkpPool, 45, diff, recentSet, 0.55, []);

        questions = pickedTwk.concat(this.shuffleArray(pickedTiu), pickedTkp)
          .map(q => this.shuffleQuestionOptions(q));
      } else {
        const scope = document.getElementById("toSnbtScope").value;
        track = scope === "ALL" ? "SNBT Paket Penuh" : "SNBT Subtes " + scope;
        durationMin = scope === "ALL" ? 60 : 12;
        const freshVis = ProceduralAIGEngine.generateForTryOut("SNBT", diff, scope);

        if (scope === "ALL") {
          const subOrder = ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"];
          subOrder.forEach(s => {
            const subSrc = SNBT_QUESTIONS.filter(q => q.subtes === s);
            const subVis = freshVis.filter(q => q.subtes === s).concat(subSrc.filter(q => q.visualSvg || q.svg));
            const visQuota = (s === "PK" || s === "PM") ? 2 : (s === "PU" ? 1 : 0);
            const seed = visQuota > 0 ? TryOutDeduplicator.selectUnique(subVis, visQuota, diff, recentSet, 0.55, []) : [];
            const chosen = TryOutDeduplicator.selectUnique(subSrc, 7, diff, recentSet, 0.55, seed);
            questions = questions.concat(this.shuffleArray(chosen));
          });
          questions = questions.map(q => this.shuffleQuestionOptions(q));
        } else {
          const subSrc = SNBT_QUESTIONS.filter(q => q.subtes === scope);
          const subVis = freshVis.concat(subSrc.filter(q => q.visualSvg || q.svg));
          const visQuota = (scope === "PK" || scope === "PM" || scope === "PU") ? 2 : 0;
          const seed = visQuota > 0 ? TryOutDeduplicator.selectUnique(subVis, visQuota, diff, recentSet, 0.55, []) : [];
          questions = TryOutDeduplicator.selectUnique(subSrc, 7, diff, recentSet, 0.55, seed)
            .map(q => this.shuffleQuestionOptions(q));
        }
      }

      this._fiveMinWarned = false;
      this.toState = {
        mode: this.activeMode, participant: participant, track: track, difficulty: diff,
        durationMin: durationMin, remainingSec: durationMin * 60,
        questions: questions, answers: {}, doubts: {}, currentIdx: 0, finished: false
      };

      document.getElementById("tryoutSetup").style.display = "none";
      document.getElementById("tryoutResult").style.display = "none";
      document.getElementById("tryoutActive").style.display = "block";
      document.getElementById("catParticipantLabel").textContent = participant;
      const dm = DIFF_META[diff] || DIFF_META.MEDIUM;
      const trackEl = document.getElementById("catTrackLabel");
      if (trackEl) {
        trackEl.textContent = track + " • " + dm.label;
        trackEl.className = "badge " + dm.cls;
      }
      document.getElementById("catTotalCount").textContent = questions.length;

      this.renderCatNumGrid();
      this.renderCatQuestion();
      this.startTryOutTimer();
    },

    startTryOutTimer() {
      if (this.toTimerId) clearInterval(this.toTimerId);
      const tick = () => {
        const el = document.getElementById("catTimer");
        if (!el || !this.toState) return;
        el.textContent = this.formatTime(this.toState.remainingSec);
        el.classList.remove("warn", "danger");
        if (this.toState.remainingSec <= 300) el.classList.add("danger");
        else if (this.toState.remainingSec <= 900) el.classList.add("warn");
      };
      tick();
      this.toTimerId = setInterval(() => {
        if (!this.toState || this.toState.finished) { clearInterval(this.toTimerId); return; }
        this.toState.remainingSec--;
        if (this.toState.remainingSec === 300 && !this._fiveMinWarned) {
          this._fiveMinWarned = true;
          SoundEffectEngine.warn();
        }
        tick();
        if (this.toState.remainingSec <= 0) {
          clearInterval(this.toTimerId);
          SoundEffectEngine.warn();
          alert("Waktu habis! Jawaban dikumpulkan otomatis.");
          this.finishTryOut();
        }
      }, 1000);
    },

    toggleCatDoubt(idx) {
      this.toState.doubts[idx] = !this.toState.doubts[idx];
      SoundEffectEngine.chime();
      this.renderCatQuestion();
      this.renderCatNumGrid();
    },

    renderCatQuestion() {
      const st = this.toState, i = st.currentIdx, q = st.questions[i], sel = st.answers[i], letters = ["A", "B", "C", "D", "E"];
      const lvl = q.kesulitan || "Sedang";
      const hasVis = !!(q.visualSvg || q.svg || (Array.isArray(q.opsiSvg) && q.opsiSvg.length));
      const optsHtml = q.opsi.map((o, oi) => {
        const optSvg = (Array.isArray(q.opsiSvg) && q.opsiSvg[oi]) ? VisualQuestionEngine.sanitizeSvg(q.opsiSvg[oi]) : "";
        const body = optSvg
          ? '<div class="opt-svg-wrap"><div class="opt-svg-thumb">' + optSvg + '</div><span>' + this.escapeHtml(o) + '</span></div>'
          : '<span style="flex:1;">' + this.escapeHtml(o) + '</span>';
        return '<button type="button" class="option-item ' + (sel === oi ? "selected" : "") + '" onclick="app.selectCatOption(' + oi + ')"><span class="option-letter">' + letters[oi] + '</span>' + body + '</button>';
      }).join("");

      document.getElementById("catQuestionCard").innerHTML =
        '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px; padding-bottom:10px; border-bottom:1px solid var(--border);">' +
        '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">' +
        '<strong>Soal ' + (i + 1) + ' / ' + st.questions.length + '</strong>' +
        '<span class="badge badge-' + q.subtes.toLowerCase() + '">' + q.subtes + '</span>' +
        '<span class="badge badge-' + lvl.toLowerCase() + '">' + lvl + '</span>' +
        (hasVis ? '<span class="badge" style="background:#e0f2fe;color:#0369a1;">🖼️ Visual</span>' : '') +
        '</div><span style="font-size:0.82rem; color:var(--text-muted);">Shortcut: A–E / Panah</span></div>' +
        '<div class="question-text">' + this.escapeHtml(q.soal) + '</div>' +
        this.renderQuestionVisual(q) +
        '<div class="options-list">' + optsHtml + '</div>' +
        '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-top:18px; padding-top:12px; border-top:1px solid var(--border);">' +
        '<div style="display:flex; gap:6px;">' +
        '<button class="btn" ' + (i === 0 ? "disabled" : "") + ' onclick="app.goToCatQuestion(' + (i - 1) + ')">⬅️ Sebelumnya</button>' +
        '<button class="btn btn-warning" onclick="app.toggleCatDoubt(' + i + ')">🟨 ' + (st.doubts[i] ? "Batal Ragu" : "Ragu") + '</button>' +
        '</div><button class="btn btn-primary" onclick="app.saveAndNextCat()">Simpan &amp; Lanjut ➡️</button></div>';
    },

    selectCatOption(oi) {
      this.toState.answers[this.toState.currentIdx] = oi;
      SoundEffectEngine.select();
      this.renderCatQuestion();
      this.renderCatNumGrid();
    },

    goToCatQuestion(i) {
      if (i >= 0 && i < this.toState.questions.length) {
        this.toState.currentIdx = i;
        SoundEffectEngine.nav();
        this.renderCatQuestion();
        this.renderCatNumGrid();
      }
    },

    finishTryOut() {
      clearInterval(this.toTimerId);
      const st = this.toState;
      if (!st) return;
      st.finished = true;
      SoundEffectEngine.finish();

      st.questions.forEach((q, i) => {
        const a = st.answers[i];
        const isOptimal = (a !== undefined) && ((q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? q.skorOpsi[a] === 5 : (a === q.kunci));
        this.recordOutcomeToAnalytics(q, isOptimal);
      });

      const prog = this.getCurrentProgress();
      const prevRec = Array.isArray(prog.recentTryOutIds) ? prog.recentTryOutIds : [];
      prog.recentTryOutIds = st.questions.map(q => q.id).concat(prevRec).slice(0, st.mode === "STAN" ? 160 : 80);

      document.getElementById("tryoutActive").style.display = "none";
      const resDiv = document.getElementById("tryoutResult");
      resDiv.style.display = "block";
      const letters = ["A", "B", "C", "D", "E"];
      const dm = DIFF_META[st.difficulty || "MEDIUM"] || DIFF_META.MEDIUM;

      const subStats = {};
      const diffStats = { Mudah: { r: 0, t: 0 }, Sedang: { r: 0, t: 0 }, Sulit: { r: 0, t: 0 } };
      let totalCorrect = 0, twk = 0, tiu = 0, tkp = 0, visCount = 0;

      st.questions.forEach((q, i) => {
        const a = st.answers[i];
        if (q.visualSvg || q.svg) visCount++;
        if (!subStats[q.subtes]) subStats[q.subtes] = { right: 0, total: 0, pts: 0 };
        subStats[q.subtes].total++;
        const dk = (q.kesulitan === "Mudah" || q.kesulitan === "Sulit") ? q.kesulitan : "Sedang";
        diffStats[dk].t++;
        let pts = 0, isOpt = false;
        if (a !== undefined) {
          if (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) {
            pts = q.skorOpsi[a] || 0;
            if (pts === 5) { subStats[q.subtes].right++; isOpt = true; }
          } else if (a === q.kunci) {
            pts = 5; subStats[q.subtes].right++; totalCorrect++; isOpt = true;
          }
        }
        if (isOpt) diffStats[dk].r++;
        subStats[q.subtes].pts += pts;
        if (q.subtes === "TWK") twk += pts;
        else if (q.subtes === "TIU") tiu += pts;
        else if (q.subtes === "TKP") tkp += pts;
      });

      let summaryBanner = "";
      if (st.mode === "STAN") {
        const total = twk + tiu + tkp;
        const passed = st.track === "REGULER" ? (twk >= 65 && tiu >= 80 && tkp >= 166) : (total >= 281 && tiu >= 55);
        this.progressStan.history.unshift({ date: new Date().toLocaleString("id-ID"), difficulty: st.difficulty || "MEDIUM", total: total, passed: passed });
        this.saveModeProgress();
        const bg = passed ? "var(--success-soft)" : "var(--danger-soft)";
        const fg = passed ? "var(--success)" : "var(--danger)";
        summaryBanner =
          '<div style="padding:14px; border-radius:10px; margin-bottom:14px; background:' + bg + '; border-left:5px solid ' + fg + ';">' +
          '<strong style="font-size:1.1rem; color:' + fg + ';">' + (passed ? "🎉 LULUS PASSING GRADE SKD!" : "⚠️ BELUM LULUS PASSING GRADE — TERUS BERLATIH!") + '</strong>' +
          '<div style="font-size:0.83rem; margin-top:4px;">Level: <strong>' + dm.label + '</strong> &bull; Soal Visual SVG: <strong>' + visCount + '</strong> &bull; Anti-Duplikasi: <strong>Aktif</strong></div></div>' +
          '<div class="grid-4" style="margin-bottom:16px;">' +
          '<div class="stat-box"><div class="label">TWK (PG 65)</div><div class="val">' + twk + '</div></div>' +
          '<div class="stat-box"><div class="label">TIU (PG 80)</div><div class="val">' + tiu + '</div></div>' +
          '<div class="stat-box"><div class="label">TKP (PG 166)</div><div class="val">' + tkp + '</div></div>' +
          '<div class="stat-box"><div class="label">Total SKD</div><div class="val">' + total + ' / 550</div></div></div>';
      } else {
        const acc = Math.round((totalCorrect / st.questions.length) * 100);
        const estIrt = Math.round(300 + (acc / 100) * 550);
        this.progressSnbt.history.unshift({ date: new Date().toLocaleString("id-ID"), difficulty: st.difficulty || "MEDIUM", acc: acc, estIrt: estIrt });
        this.saveModeProgress();
        summaryBanner =
          '<div style="font-size:0.84rem; color:var(--text-muted); margin-bottom:10px;">Level: <strong>' + dm.label + '</strong> &bull; Soal Visual SVG: <strong>' + visCount + '</strong> &bull; Anti-Duplikasi: <strong>Aktif</strong></div>' +
          '<div class="grid-3" style="margin-bottom:16px;">' +
          '<div class="stat-box"><div class="label">Jawaban Benar</div><div class="val">' + totalCorrect + ' / ' + st.questions.length + '</div></div>' +
          '<div class="stat-box"><div class="label">Akurasi Total</div><div class="val">' + acc + '%</div></div>' +
          '<div class="stat-box"><div class="label">Estimasi Skor UTBK</div><div class="val">' + estIrt + '</div></div></div>';
      }

      const barsHtml = Object.entries(subStats).map(([s, d]) => {
        const pct = Math.round((d.right / d.total) * 100);
        return '<div style="margin-bottom:8px;"><div style="display:flex;justify-content:space-between;font-size:0.86rem;"><strong>' + s + '</strong><span>' + d.right + '/' + d.total + ' (' + pct + '%)</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;"></div></div></div>';
      }).join("");

      const diffSummaryHtml = '<div class="grid-3" style="margin-top:12px;">' + ["Mudah", "Sedang", "Sulit"].map(dk => {
        const d = diffStats[dk];
        const pct = d.t ? Math.round((d.r / d.t) * 100) : 0;
        return '<div class="stat-box"><div class="label">Level ' + dk + '</div><div class="val" style="font-size:1.12rem;">' + d.r + ' / ' + d.t + ' (' + pct + '%)</div></div>';
      }).join("") + '</div>';

      const fmtOpt = (q, idx) => {
        if (idx === undefined) return "Kosong";
        const svg = (Array.isArray(q.opsiSvg) && q.opsiSvg[idx]) ? '<span class="opt-svg-thumb">' + VisualQuestionEngine.sanitizeSvg(q.opsiSvg[idx]) + '</span>' : "";
        return '<span class="review-opt-svg">' + svg + '<span>' + letters[idx] + '. ' + this.escapeHtml(q.opsi[idx]) + '</span></span>';
      };

      const reviewHtml = st.questions.map((q, i) => {
        const a = st.answers[i];
        const ok = q.subtes === "TKP" && Array.isArray(q.skorOpsi) ? q.skorOpsi[a] === 5 : a === q.kunci;
        return '<details class="materi-acc" ' + (!ok ? "open" : "") + '>' +
          '<summary><span>No. ' + (i + 1) + ' [' + q.subtes + ' &bull; ' + (q.kesulitan || "Sedang") + '] — ' + this.escapeHtml(q.topik || q.aspek) + '</span>' +
          '<span class="badge ' + (ok ? "badge-mudah" : "badge-sulit") + '">' + (ok ? "Optimal" : "Perlu Review") + '</span></summary>' +
          '<div class="materi-body"><div style="white-space:pre-line;">' + this.escapeHtml(q.soal) + '</div>' +
          this.renderQuestionVisual(q) +
          '<div style="margin-top:8px;">Jawabanmu: <strong>' + fmtOpt(q, a) + '</strong></div>' +
          '<div style="margin-top:6px;">Kunci Optimal: <strong>' + fmtOpt(q, q.kunci) + '</strong></div>' +
          '<div class="explanation-box"><strong>Pembahasan:</strong> ' + this.escapeHtml(q.pembahasan) + '</div></div></details>';
      }).join("");

      resDiv.innerHTML =
        '<div class="card"><div class="card-header"><h2 class="card-title">📋 Laporan Hasil Try-Out (' + this.escapeHtml(st.track) + ')</h2>' +
        '<div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">' +
        '<button class="btn btn-sm" onclick="app.switchTab(\'analitik\')">📊 Analitik &amp; Buku Salah</button>' +
        '<button class="btn btn-sm" onclick="window.print()">🖨️ Cetak</button>' +
        '<button class="btn btn-primary btn-sm" onclick="app.renderTryOutSetup()">🔄 Try-Out Baru</button>' +
        '</div></div>' + summaryBanner + '<h4>Akurasi per Subtes</h4>' + barsHtml +
        '<h4 style="margin-top:14px;">Rincian Akurasi per Tingkat Kesulitan</h4>' + diffSummaryHtml + '</div>' +
        '<div class="card"><h3 class="card-title" style="margin-bottom:12px;">📝 Review &amp; Pembahasan Lengkap (Termasuk Visual SVG)</h3>' + reviewHtml + '</div>';
    },

    answerStudyQuestion(qId, optIdx) {
      const q = this.studyFiltered.find(item => item.id === qId) || this.getCurrentPool().find(item => item.id === qId);
      if (q) {
        const isOpt = (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? q.skorOpsi[optIdx] === 5 : (optIdx === q.kunci);
        if (isOpt) SoundEffectEngine.correct(); else SoundEffectEngine.wrong();
      }
      _v7AnswerStudy(qId, optIdx);
    },

    navStudy(step) {
      const prog = this.getCurrentProgress();
      const next = prog.index + step;
      if (next >= 0 && next < this.studyFiltered.length) SoundEffectEngine.nav();
      _v7NavStudy(step);
    },

    toggleBookmarkQuestion(qId) {
      SoundEffectEngine.chime();
      _v7ToggleBookmark(qId);
    },

    checkAutoReset() {
      const wasShown = this.autoResetShownForSet;
      _v7CheckAutoReset();
      if (!wasShown && this.autoResetShownForSet) SoundEffectEngine.finish();
    },

    checkLks1() { _v7CheckLks1(); SoundEffectEngine.chime(); },
    checkLks2() { _v7CheckLks2(); SoundEffectEngine.chime(); },
    checkSnbtLks1() { _v7CheckSnbtLks1(); SoundEffectEngine.chime(); },
    checkSnbtLks2() { _v7CheckSnbtLks2(); SoundEffectEngine.chime(); },

    togglePomodoroRun() {
      const st = this.pomoState;
      if (st.running) {
        clearInterval(st.timerId);
        st.running = false;
        SoundEffectEngine.nav();
      } else {
        st.running = true;
        SoundEffectEngine.select();
        st.timerId = setInterval(() => {
          st.remainingSec--;
          if (st.remainingSec <= 0) {
            clearInterval(st.timerId);
            st.running = false;
            SoundEffectEngine.pomodoro();
            const nextPhase = st.phase === "focus" ? "break" : "focus";
            alert(st.phase === "focus" ? "🍅 Sesi fokus 25 menit selesai! Saatnya istirahat 5 menit." : "⚡ Istirahat 5 menit selesai! Siap lanjut sesi fokus berikutnya.");
            st.phase = nextPhase;
            st.remainingSec = nextPhase === "focus" ? 25 * 60 : 5 * 60;
          }
          this.updatePomodoroUI();
        }, 1000);
      }
      this.updatePomodoroUI();
    }
  });
})();


