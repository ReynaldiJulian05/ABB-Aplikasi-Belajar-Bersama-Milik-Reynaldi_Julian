/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/15-difficulty-dok.js */
/* ============================================================================
   v14 TAHAP 2 UPGRADE PATCH (NON-DESTRUCTIVE):
   KALIBRASI ULANG & PENINGKATAN LEVEL KESULITAN (SPMB PKN STAN & UTBK-SNBT)
   - Geser standar DIFF_META (DOK 2 / DOK 2-3 / DOK 3-4)
   - Dukungan parameter difficulty ('EASY' | 'MEDIUM' | 'HARD') di ABB_V13_ENGINE
   - Pemilih tingkat kesulitan di panel Atur Sesi Belajar (STAN & SNBT)
   - Template generator multi-langkah MEDIUM & HARD (STAN: TWK/TIU/TKP SJT 5 opsi
     positif + figural transformasi ganda; SNBT: 7 subtes termasuk Kecukupan Data,
     P vs Q, sandi 2 tahap, paragraf bernomor, LBI 2 indikator, LBE passage, PM 3 langkah)
   - Anti-downgrade di mode HARD (tidak mengisi kekurangan dengan soal Mudah) +
     label transparan komposisi tier kesulitan pada laporan hasil Try-Out
   - Tambahan 24 soal statis STAN SKD (8 TWK, 8 TIU, 8 TKP) & 21 soal SNBT (3x7)
   - Default Try-Out SKD STAN: 100 menit (PG 65/80/166) + opsi paket SNBT lengkap realistis
   - TIDAK mengubah fitur v13 maupun Try-Out SD Tahap 1
   ============================================================================ */
(function applyV14Stage2DifficultyPatch() {
  "use strict";

  const V14_STAN_QUESTIONS = [{"id":"V14-TWK-01","templateId":"v14-twk-01","subtes":"TWK","aspek":"Pilar Negara","topik":"Pengujian Perppu & Batas Kewenangan DPR–MK (DOK 3)","kesulitan":"Sulit","soal":"Presiden menerbitkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) terkait stabilitas sistem keuangan saat krisis likuiditas global. Sebelum masa sidang DPR berikutnya berakhir, sebuah koalisi masyarakat sipil mengajukan pengujian materiil terhadap norma Perppu tersebut ke Mahkamah Konstitusi. Berdasarkan UUD NRI Tahun 1945 Pasal 22 dan yurisprudensi MK (Putusan No. 138/PUU-VII/2009), pernyataan hukum yang paling tepat adalah...","opsi":["MK berwenang menguji Perppu tersebut karena Perppu menimbulkan norma hukum baru yang kekuatan mengikatnya setara undang-undang, sembari DPR tetap memegang kewenangan politik menyetujui atau menolak pada sidang berikutnya","MK wajib menolak permohonan karena Perppu hanya dapat diuji oleh Mahkamah Agung sampai memperoleh persetujuan resmi dari DPR menjadi undang-undang","Permohonan pengujian ke MK otomatis membekukan keberlakuan Perppu hingga DPR mengeluarkan ketetapan pencabutan atau pengesahan","DPR kehilangan kewenangan menolak Perppu apabila MK telah terlebih dahulu menyatakan syarat kegentingan memaksa terpenuhi","Presiden wajib meminta pertimbangan tertulis Dewan Perwakilan Daerah sebelum Perppu dapat didaftarkan sebagai objek sengketa di MK"],"kunci":0,"tips":"Bedakan kewenangan yudisial (MK menguji norma setara UU sejak Perppu berlaku) dengan kewenangan legislatif-politik DPR pada masa sidang berikutnya (Pasal 22 ayat 2–3 UUD 1945).","pembahasan":"Langkah 1: Berdasarkan Pasal 22 UUD 1945, Perppu berlaku segera dan harus mendapat persetujuan DPR pada persidangan berikutnya. Langkah 2: Melalui Putusan MK No. 138/PUU-VII/2009, MK menegaskan berwenang menguji Perppu karena daya ikatnya setara UU. Alasan pengecoh salah: • MA hanya menguji peraturan di bawah UU; • uji materi di MK tidak otomatis membekukan norma sebelum putusan; • persetujuan politik DPR tetap independen; • tidak ada syarat pertimbangan DPD untuk registrasi perkara MK.","sumberReferensi":"UUD NRI Tahun 1945 Pasal 22 & Pasal 24C; Putusan MK No. 138/PUU-VII/2009","catatanBuku":{"konsep":"Kewenangan MK atas Perppu vs Persetujuan DPR","kenapaBenar":"Perppu setara UU sehingga dapat diuji MK sejak diundangkan, tanpa menghapus hak DPR menyetujui/menolak.","ringkasan":"Perppu = objek uji MK (hukum) + persetujuan DPR (politik)."},"analisisOpsi":["BENAR — Perppu setara UU sehingga dapat diuji MK sejak diundangkan, tanpa menghapus hak DPR menyetujui/menolak.","Pengecoh — MA hanya menguji peraturan di bawah UU","Pengecoh — uji materi di MK tidak otomatis membekukan norma sebelum putusan","Pengecoh — persetujuan politik DPR tetap independen","Pengecoh — tidak ada syarat pertimbangan DPD untuk registrasi perkara MK"]},{"id":"V14-TWK-02","templateId":"v14-twk-02","subtes":"TWK","aspek":"Pilar Negara","topik":"Asas Pengelolaan APBN — UU No. 17/2003 (DOK 3)","kesulitan":"Sulit","soal":"Sebuah unit pelaksana teknis kementerian menggunakan langsung sebagian penerimaan layanan sertifikasi (PNBP) untuk membiayai renovasi ruang rapat tanpa menyetorkannya terlebih dahulu ke Rekening Kas Umum Negara dan tanpa mekanisme alokasi dalam DIPA (unit tersebut bukan BLU). Asas klasik pengelolaan keuangan negara menurut UU No. 17 Tahun 2003 yang paling langsung dilanggar adalah...","opsi":["Asas universalitas dan asas kesatuan, karena seluruh penerimaan serta pengeluaran negara wajib disajikan secara utuh dalam satu dokumen APBN tanpa saling mengompensasi secara langsung","Asas tahunan, karena renovasi gedung hanya boleh dianggarkan melalui skema kontrak tahun jamak lintas periode APBN","Asas spesialitas, karena unit kerja dilarang memiliki lebih dari satu jenis belanja modal dalam satu tahun anggaran","Asas desentralisasi fiskal, karena seluruh PNBP wajib dibagihasilkan minimal 50% kepada pemerintah kabupaten/kota lokasi layanan","Asas profesionalitas perbendaharaan, karena renovasi ruang rapat seharusnya dibiayai melalui pinjaman komersial perbankan"],"kunci":0,"tips":"Asas Universalitas = setiap transaksi keuangan ditampilkan utuh (bruto, tidak boleh net-off / pakai langsung kecuali pengecualian UU seperti BLU). Asas Kesatuan = semua pendapatan/belanja dalam satu dokumen APBN.","pembahasan":"Langkah 1: Identifikasi pelanggaran — penggunaan langsung PNBP (non-BLU) tanpa setor ke RKUN dan tanpa tercatat bruto di DIPA. Langkah 2: Cocokkan dengan 4 asas klasik UU No. 17/2003 (tahunan, universalitas, kesatuan, spesialitas). Alasan pengecoh salah: • asas tahunan membatasi masa berlaku 1 tahun, bukan pelarangan renovasi; • asas spesialitas mewajibkan kredit anggaran jelas peruntukannya, bukan melarang >1 belanja modal; • tidak semua PNBP dibagihasilkan 50%; • belanja operasional/renovasi rutin tidak dibiayai pinjaman komersial unit.","sumberReferensi":"UU Nomor 17 Tahun 2003 tentang Keuangan Negara (Penjelasan Umum)","catatanBuku":{"konsep":"4 Asas Klasik APBN (UU No. 17/2003)","kenapaBenar":"Non-BLU wajib setor bruto ke RKUN sesuai asas universalitas & kesatuan.","ringkasan":"Universalitas = utuh/bruto | Kesatuan = 1 dokumen APBN."},"analisisOpsi":["BENAR — Non-BLU wajib setor bruto ke RKUN sesuai asas universalitas & kesatuan.","Pengecoh — asas tahunan membatasi masa berlaku 1 tahun, bukan pelarangan renovasi","Pengecoh — asas spesialitas mewajibkan kredit anggaran jelas peruntukannya, bukan melarang >1 belanja modal","Pengecoh — tidak semua PNBP dibagihasilkan 50%","Pengecoh — belanja operasional/renovasi rutin tidak dibiayai pinjaman komersial unit"]},{"id":"V14-TWK-03","templateId":"v14-twk-03","subtes":"TWK","aspek":"Pilar Negara","topik":"Independensi Bank Sentral — Pasal 23D UUD 1945 (DOK 3)","kesulitan":"Sedang","soal":"Ketika laju inflasi inti meningkat tajam, sebuah usulan muncul agar Bank Indonesia diwajibkan membeli seluruh surat utang pemerintah jangka panjang di pasar perdana setiap tahun dengan bunga 0% guna menekan beban APBN. Ditinjau dari Pasal 23D UUD NRI Tahun 1945 dan prinsip independensi bank sentral, risiko konstitusional dan ekonomi utama usulan tersebut adalah...","opsi":["Menggerus independensi bank sentral dalam menjaga stabilitas nilai rupiah serta berpotensi memicu monetisasi defisit yang memperburuk inflasi","Menghapus kewenangan DPR dalam membahas dan menyetujui Rancangan APBN tahunan bersama Presiden","Mengalihkan kewenangan pemeriksaan laporan keuangan pemerintah pusat dari BPK kepada Otoritas Jasa Keuangan","Bertentangan dengan Pasal 23A karena surat utang negara tergolong pungutan pajak yang bersifat memaksa","Menyebabkan seluruh bank umum milik negara otomatis dibubarkan karena kehilangan fungsi penyaluran kredit"],"kunci":0,"tips":"Hubungkan Pasal 23D (bank sentral independen) dengan dampak fiskal-moneter: pembiayaan defisit langsung permanen oleh bank sentral = monetisasi defisit → inflasi naik.","pembahasan":"Bank Indonesia berwenang menjaga stabilitas nilai rupiah secara independen. Kewajiban permanen membeli SBN di pasar perdana berbunga 0% mengganggu independensi moneter dan memperluas uang beredar saat inflasi tinggi. Pengecoh salah: • DPR tetap membahas APBN; • BPK tetap memeriksa LKPP; • SBN bersifat sukarela, bukan pajak memaksa Pasal 23A; • bank BUMN tidak otomatis bubar.","sumberReferensi":"UUD NRI Tahun 1945 Pasal 23D & UU Bank Indonesia / UU P2SK","catatanBuku":{"konsep":"Independensi Bank Sentral & Stabilitas Rupiah","kenapaBenar":"Pemaksaan pembelian SBN permanen 0% = monetisasi defisit yang mengganggu independensi moneter.","ringkasan":"Pasal 23D: BI independen menjaga stabilitas nilai rupiah."},"analisisOpsi":["BENAR — Pemaksaan pembelian SBN permanen 0% = monetisasi defisit yang mengganggu independensi moneter.","Pengecoh — DPR tetap membahas APBN","Pengecoh — BPK tetap memeriksa LKPP","Pengecoh — SBN bersifat sukarela, bukan pajak memaksa Pasal 23A","Pengecoh — bank BUMN tidak otomatis bubar"]},{"id":"V14-TWK-04","templateId":"v14-twk-04","subtes":"TWK","aspek":"Integritas","topik":"Pemisahan Fungsi Pengelolaan Keuangan Negara (DOK 3)","kesulitan":"Sulit","soal":"Pada suatu satuan kerja, Bendahara Pengeluaran merangkap jabatan sebagai Pejabat Penandatangan Surat Perintah Membayar (PPSPM) sekaligus menyetujui sendiri bukti pertanggungjawaban pembelian barang. Menurut prinsip pengendalian intern dalam UU No. 1 Tahun 2004 tentang Perbendaharaan Negara, kelemahan struktural terbesar praktik tersebut adalah...","opsi":["Hilangnya prinsip checks and balances antara fungsi ordonatur (penguji/penerbit perintah bayar) dan fungsi bendaharawan (penyimpan/pembayar uang), sehingga membuka celah kecurangan tanpa deteksi silang","Terhambatnya kecepatan pencairan anggaran karena seluruh dokumen harus melalui verifikasi berlapis di tiga kementerian berbeda","Melanggar ketentuan bahwa Bendahara Pengeluaran wajib dijabat oleh auditor eksternal dari Badan Pemeriksa Keuangan","Menghilangkan kewajiban satuan kerja untuk menyusun Laporan Operasional berbasis akrual pada akhir tahun anggaran","Mengakibatkan seluruh transaksi otomatis menjadi utang luar negeri yang memerlukan persetujuan Mahkamah Agung"],"kunci":0,"tips":"Ingat pemisahan fungsi perbendaharaan UU 1/2004: Otorisator/Ordonatur (KPA/PPK/PPSPM) TIDAK BOLEH merangkap Bendaharawan (comptabel).","pembahasan":"UU No. 1 Tahun 2004 menerapkan pemisahan fungsi tegas (segregation of duties) antara pemegang kewenangan administratif (KPA, PPK, PPSPM) dan pemegang kewenangan kebendaharaan (Bendahara). Penggabungan PPSPM dan Bendahara meniadakan kontrol silang. Pengecoh salah: • justru terlalu longgar, bukan berbelit 3 kementerian; • BPK auditor eksternal, bukan bendahara; • kewajiban LO tetap ada; • tidak terkait utang luar negeri/MA.","sumberReferensi":"UU Nomor 1 Tahun 2004 tentang Perbendaharaan Negara Pasal 10","catatanBuku":{"konsep":"Segregation of Duties — UU No. 1/2004","kenapaBenar":"Ordonatur/PPSPM dilarang merangkap Bendahara agar kontrol silang berjalan.","ringkasan":"Otorisator ≠ Ordonatur ≠ Bendaharawan."},"analisisOpsi":["BENAR — Ordonatur/PPSPM dilarang merangkap Bendahara agar kontrol silang berjalan.","Pengecoh — justru terlalu longgar, bukan berbelit 3 kementerian","Pengecoh — BPK auditor eksternal, bukan bendahara","Pengecoh — kewajiban LO tetap ada","Pengecoh — tidak terkait utang luar negeri/MA"]},{"id":"V14-TWK-05","templateId":"v14-twk-05","subtes":"TWK","aspek":"Pilar Negara","topik":"Tindak Lanjut Hasil Pemeriksaan BPK (DOK 3)","kesulitan":"Sedang","soal":"Setelah BPK menyerahkan Laporan Hasil Pemeriksaan (LHP) atas laporan keuangan pemerintah daerah yang memuat temuan kerugian daerah akibat kelebihan bayar proyek infrastruktur, mekanisme konstitusional dan legal tindak lanjut yang paling tepat adalah...","opsi":["Pejabat terkait wajib menindaklanjuti rekomendasi BPK paling lambat 60 hari setelah LHP diterima, dan bila terdapat unsur pidana BPK melaporkannya kepada instansi penegak hukum yang berwenang","BPK langsung melakukan penyitaan aset pribadi kontraktor dan menjatuhkan vonis pidana penjara berdasarkan sifat putusannya yang final","DPRD dapat menghapuskan temuan kerugian daerah tersebut melalui voting mayoritas sederhana tanpa pengembalian ke kas daerah","Laporan BPK cukup disimpan sebagai arsip internal kepala daerah selama opini keseluruhan masih Wajar Dengan Pengecualian","Kementerian Dalam Negeri wajib membatalkan seluruh APBD tahun berikutnya sebelum kontraktor mengembalikan kelebihan bayar"],"kunci":0,"tips":"Pasal 20 ayat (3) UU No. 15/2004: batas tindak lanjut rekomendasi BPK = 60 hari; unsur pidana dilaporkan ke instansi berwenang (KPK/Kejaksaan/Polri).","pembahasan":"BPK bersifat pemeriksa independen, bukan lembaga peradilan pidana. Sesuai UU No. 15/2004, pejabat wajib menindaklanjuti rekomendasi selambat-lambatnya 60 hari, dan indikasi tindak pidana diteruskan ke aparat penegak hukum. Pengecoh salah: • BPK tidak memvonis pidana; • DPRD tidak boleh menghapus temuan secara sepihak; • opini WDP tidak menggugurkan kewajiban tindak lanjut; • tidak otomatis membatalkan seluruh APBD.","sumberReferensi":"UUD NRI Tahun 1945 Pasal 23E; UU Nomor 15 Tahun 2004 Pasal 8 & Pasal 20","catatanBuku":{"konsep":"Tindak Lanjut LHP BPK (UU No. 15/2004)","kenapaBenar":"Batas tindak lanjut rekomendasi BPK adalah 60 hari; indikasi pidana diteruskan ke APH.","ringkasan":"LHP BPK → tindak lanjut ≤ 60 hari | Pidana → APH."},"analisisOpsi":["BENAR — Batas tindak lanjut rekomendasi BPK adalah 60 hari; indikasi pidana diteruskan ke APH.","Pengecoh — BPK tidak memvonis pidana","Pengecoh — DPRD tidak boleh menghapus temuan secara sepihak","Pengecoh — opini WDP tidak menggugurkan kewajiban tindak lanjut","Pengecoh — tidak otomatis membatalkan seluruh APBD"]},{"id":"V14-TWK-06","templateId":"v14-twk-06","subtes":"TWK","aspek":"Nasionalisme","topik":"Keseimbangan Desentralisasi & Negara Kesatuan (DOK 3)","kesulitan":"Sedang","soal":"Sebuah daerah penghasil sumber daya alam tinggi menuntut agar 100% penerimaan pajak dan royalti dari wilayahnya hanya digunakan di daerah tersebut tanpa kontribusi bagi daerah kepulauan terluar. Ditinjau dari Pasal 1 ayat (1) dan Pasal 18A ayat (2) UUD NRI Tahun 1945, sikap konstitusional yang tepat terhadap tuntutan tersebut adalah...","opsi":["Menjaga keseimbangan dana bagi hasil yang adil dan selaras bagi daerah penghasil sekaligus mempertahankan fungsi pemerataan fiskal nasional dalam kerangka NKRI","Mengabulkan seluruh tuntutan karena otonomi daerah seluas-luasnya berarti kedaulatan fiskal terpisah layaknya negara konfederasi","Menghapus seluruh dana bagi hasil daerah penghasil dan mengembalikannya ke sistem sentralisasi penuh tanpa otonomi","Menyerahkan penentuan persentase bagi hasil sepenuhnya kepada perusahaan tambang yang beroperasi di daerah tersebut","Mengubah status provinsi tersebut menjadi negara bagian agar memiliki undang-undang perpajakan sendiri di luar DPR"],"kunci":0,"tips":"Pasal 18A(2): hubungan keuangan pusat–daerah diatur dan dilaksanakan secara ADIL dan SELARAS berdasarkan UU, tetap dalam bentuk NKRI.","pembahasan":"Indonesia adalah negara kesatuan (Pasal 1 ayat 1) yang desentralistik. Daerah penghasil berhak atas Dana Bagi Hasil (DBH) yang proporsional, tetapi tetap solidaritas fiskal (DAU/DAK) dibutuhkan untuk pemerataan. Pengecoh salah: • mengarah ke konfederasi/federal; • mengingkari Pasal 18 tentang otonomi; • kewenangan publik tidak boleh diserahkan ke korporasi.","sumberReferensi":"UUD NRI Tahun 1945 Pasal 1 ayat (1) & Pasal 18A ayat (2); UU No. 1/2022 (HKPD)","catatanBuku":{"konsep":"Hubungan Keuangan Pusat–Daerah (NKRI)","kenapaBenar":"Keadilan bagi daerah penghasil (DBH) harus selaras dengan pemerataan nasional (DAU/DAK).","ringkasan":"Pasal 18A(2): adil & selaras dalam NKRI."},"analisisOpsi":["BENAR — Keadilan bagi daerah penghasil (DBH) harus selaras dengan pemerataan nasional (DAU/DAK).","Pengecoh — &(E) mengarah ke konfederasi/federal","Pengecoh — mengingkari Pasal 18 tentang otonomi","Pengecoh — kewenangan publik tidak boleh diserahkan ke korporasi","Pengecoh — mengarah ke konfederasi/federal"]},{"id":"V14-TWK-07","templateId":"v14-twk-07","subtes":"TWK","aspek":"Integritas","topik":"Benturan Kepentingan Pascajabatan (Revolving Door) (DOK 3)","kesulitan":"Sulit","soal":"Seorang pejabat perumus regulasi tarif cukai mengundurkan diri dari instansi pemerintah dan keesokan harinya langsung menjadi konsultan eksternal bagi asosiasi industri yang baru saja ia susun aturannya, sambil membawa salinan analisis internal yang belum dipublikasikan. Pelanggaran etika dan hukum yang paling akurat menggambarkan kasus tersebut adalah...","opsi":["Penyalahgunaan informasi rahasia jabatan dan potensi benturan kepentingan pascajabatan (post-employment conflict of interest) yang merusak integritas kebijakan publik","Gratifikasi yang sah sepanjang penghasilan konsultan tersebut telah dilaporkan dalam SPT Tahunan PPh Orang Pribadi","Kebebasan memilih pekerjaan sesuai Pasal 27 ayat (2) UUD 1945 tanpa batasan kerahasiaan dokumen negara setelah status ASN berakhir","Pelanggaran disiplin ringan karena yang bersangkutan telah mengajukan surat pengunduran diri sebelum menandatangani kontrak konsultan","Inovasi kemitraan pemerintah dan badan usaha (KPBU) dalam mempercepat sosialisasi regulasi cukai terbaru"],"kunci":0,"tips":"Kewajiban menjaga rahasia jabatan dan larangan membawa dokumen internal TIDAK otomatis gugur saat seorang ASN berhenti/pensiun.","pembahasan":"Meskipun warga negara berhak memilih pekerjaan, mantan pejabat tetap terikat kewajiban kerahasiaan jabatan (cooling-off / post-employment ethics) dan dilarang memanfaatkan data internal nonpublik untuk kepentingan privat. Pengecoh salah: • pelaporan pajak tidak melegalkan penyalahgunaan data rahasia; • hak bekerja tidak menghapus kerahasiaan negara; • membawa dokumen rahasia bukan pelanggaran ringan; • KPBU memiliki mekanisme resmi, bukan perpindahan sepihak membawa data.","sumberReferensi":"UU ASN & Pedoman Penanganan Benturan Kepentingan KemenPAN-RB","catatanBuku":{"konsep":"Etika Pascajabatan & Kerahasiaan Informasi","kenapaBenar":"Rahasia jabatan tetap mengikat meski ASN sudah mengundurkan diri.","ringkasan":"Post-employment conflict of interest = dilarang bawa/eksploitasi data internal."},"analisisOpsi":["BENAR — Rahasia jabatan tetap mengikat meski ASN sudah mengundurkan diri.","Pengecoh — pelaporan pajak tidak melegalkan penyalahgunaan data rahasia","Pengecoh — hak bekerja tidak menghapus kerahasiaan negara","Pengecoh — membawa dokumen rahasia bukan pelanggaran ringan","Pengecoh — KPBU memiliki mekanisme resmi, bukan perpindahan sepihak membawa data"]},{"id":"V14-TWK-08","templateId":"v14-twk-08","subtes":"TWK","aspek":"Bahasa Negara","topik":"Analisis Kalimat Efektif, Kohesi & EYD V (DOK 3)","kesulitan":"Sulit","soal":"Perhatikan kalimat berikut: 'Berdasarkan hasil audit yang dilakukan oleh tim gabungan menunjukkan bahwa efektivitas penyaluran subsidi energi di wilayah non-perkotaan masih perlu ditingkatkan, sedangkan pengawasan di tingkat distributor belum berjalan secara optimal.' Perbaikan paling tepat agar kalimat tersebut efektif dan baku sesuai EYD Edisi V adalah...","opsi":["Menghilangkan kata 'Berdasarkan' agar subjek kalimat jelas, serta menulis 'nonperkotaan' serangkai tanpa tanda hubung","Menambahkan tanda koma sebelum kata 'bahwa' dan mengubah 'efektivitas' menjadi 'efektifitas'","Mengganti kata 'sedangkan' menjadi 'namun' tanpa mengubah struktur awal kalimat","Menghilangkan kata 'bahwa' dan mengubah 'non-perkotaan' menjadi 'non perkotaan' (dipisah)","Memindahkan kata 'menunjukkan' ke awal kalimat sebelum kata 'Berdasarkan'"],"kunci":0,"tips":"Dua kesalahan inti: (1) 'Berdasarkan ... menunjukkan ...' membuat kalimat TANPA subjek; (2) bentuk terikat 'non-' ditulis serangkai dengan kata bukan kapital ('nonperkotaan').","pembahasan":"Langkah 1: Hilangkan preposisi 'Berdasarkan' agar frasa 'Hasil audit yang dilakukan oleh tim gabungan' berfungsi sebagai Subjek yang jelas bagi Predikat 'menunjukkan'. Langkah 2: Sesuai EYD V, bentuk terikat 'non-' dirangkai tanpa tanda hubung jika diikuti kata dasar nonkapital ('nonperkotaan'). Pengecoh salah: • sebelum 'bahwa' tanpa koma & 'efektifitas' tidak baku; • subjek tetap hilang & 'namun' konjungsi antarkalimat; • 'non-' tidak dipisah; • struktur tetap rancu.","sumberReferensi":"EYD Edisi V & KBBI VI, Badan Pengembangan dan Pembinaan Bahasa","catatanBuku":{"konsep":"Kejelasan Subjek & Bentuk Terikat EYD V","kenapaBenar":"Jangan mengawali subjek dengan 'Berdasarkan/Menurut/Dalam' jika predikatnya aktif transitif.","ringkasan":"non- + perkotaan = nonperkotaan | efektivitas (baku)."},"analisisOpsi":["BENAR — Jangan mengawali subjek dengan 'Berdasarkan/Menurut/Dalam' jika predikatnya aktif transitif.","Pengecoh — sebelum 'bahwa' tanpa koma & 'efektifitas' tidak baku","Pengecoh — subjek tetap hilang & 'namun' konjungsi antarkalimat","Pengecoh — 'non-' tidak dipisah","Pengecoh — struktur tetap rancu"]},{"id":"V14-TIU-01","templateId":"v14-tiu-01","subtes":"TIU","aspek":"Kemampuan Numerik - Deret","topik":"Deret Dua Tingkat Bertambah (DOK 3)","kesulitan":"Sedang","soal":"Tentukan dua suku berikutnya dari barisan bilangan: 5, 8, 14, 23, 35, 50, ..., ...","opsi":["68, 89","66, 85","68, 86","65, 83","70, 92"],"kunci":0,"tips":"Hitung selisih tingkat 1: +3, +6, +9, +12, +15. Selisih tingkat 2 tetap +3!","pembahasan":"Beda tingkat 1 membentuk kelipatan 3: 8−5=3, 14−8=6, 23−14=9, 35−23=12, 50−35=15. Maka beda berikutnya +18 dan +21. Suku ke-7 = 50 + 18 = 68; suku ke-8 = 68 + 21 = 89. Pengecoh salah: • salah tambah +16/+19; • mengulang +18; • mengulang +15; • tambah +20/+22.","sumberReferensi":"Kisi-Kisi TIU Numerik — Deret Bertingkat BKN","catatanBuku":{"konsep":"Deret Aritmetika Tingkat Dua","kenapaBenar":"Selisih tingkat 1 naik konstan +3 (+15 → +18 → +21).","ringkasan":"50 + 18 = 68; 68 + 21 = 89."},"analisisOpsi":["BENAR — Selisih tingkat 1 naik konstan +3 (+15 → +18 → +21).","Pengecoh — salah tambah +16/+19","Pengecoh — mengulang +18","Pengecoh — mengulang +15","Pengecoh — tambah +20/+22"]},{"id":"V14-TIU-02","templateId":"v14-tiu-02","subtes":"TIU","aspek":"Kemampuan Numerik - Deret","topik":"Deret Fibonacci Berpola (+1) (DOK 3)","kesulitan":"Sulit","soal":"Tentukan suku selanjutnya dari barisan: 2, 3, 6, 10, 17, 28, 46, ...","opsi":["75","74","73","76","72"],"kunci":0,"tips":"Bandingkan jumlah dua suku berurutan dengan suku ketiga: 2+3=5 (hasil 6 → +1), 3+6=9 (hasil 10 → +1).","pembahasan":"Aturan rekursif: Uₙ = Uₙ₋₁ + Uₙ₋₂ + 1. Cek: 2+3+1=6; 3+6+1=10; 6+10+1=17; 10+17+1=28; 17+28+1=46. Maka U₈ = 28 + 46 + 1 = 75. Pengecoh salah: • lupa +1 (Fibonacci murni 28+46=74); • dikurangi 1; • +2; • salah hitung.","sumberReferensi":"Kisi-Kisi TIU Numerik HOTS — Deret Rekursif","catatanBuku":{"konsep":"Fibonacci Modifikasi (Uₙ = Uₙ₋₁ + Uₙ₋₂ + c)","kenapaBenar":"Konstanta koreksi +1 muncul konsisten di setiap langkah.","ringkasan":"28 + 46 + 1 = 75."},"analisisOpsi":["BENAR — Konstanta koreksi +1 muncul konsisten di setiap langkah.","Pengecoh — lupa +1 (Fibonacci murni 28+46=74)","Pengecoh — dikurangi 1","Pengecoh — +2","Pengecoh — salah hitung"]},{"id":"V14-TIU-03","templateId":"v14-tiu-03","subtes":"TIU","aspek":"Kemampuan Numerik - Deret","topik":"Deret Selang-Seling 2 Larik (Geometri + Aritmetika) (DOK 3)","kesulitan":"Sulit","soal":"Tentukan dua bilangan berikutnya: 3, 95, 6, 86, 12, 75, 24, 62, ..., ...","opsi":["48, 47","48, 49","36, 47","48, 45","42, 49"],"kunci":0,"tips":"Pisahkan larik ganjil (3, 6, 12, 24 → ×2) dan larik genap (95, 86, 75, 62 → −9, −11, −13).","pembahasan":"Larik ganjil (pola ×2): 24 × 2 = 48. Larik genap (beda bertingkat −9, −11, −13, berikutnya −15): 62 − 15 = 47. Jadi 48, 47. Pengecoh salah: • memakai beda −13 lagi; • mengira larik ganjil +12; • memakai −17; • salah kedua larik.","sumberReferensi":"Kisi-Kisi TIU Numerik HOTS — Deret 2 Larik","catatanBuku":{"konsep":"Deret 2 Larik Campuran","kenapaBenar":"Larik ganjil geometri (×2), larik genap aritmetika bertingkat (−9, −11, −13, −15).","ringkasan":"24×2=48; 62−15=47."},"analisisOpsi":["BENAR — Larik ganjil geometri (×2), larik genap aritmetika bertingkat (−9, −11, −13, −15).","Pengecoh — memakai beda −13 lagi","Pengecoh — mengira larik ganjil +12","Pengecoh — memakai −17","Pengecoh — salah kedua larik"]},{"id":"V14-TIU-04","templateId":"v14-tiu-04","subtes":"TIU","aspek":"Kemampuan Verbal - Silogisme","topik":"Silogisme 3 Premis: Kuantor Sebagian & Modus Tollens (DOK 3)","kesulitan":"Sulit","soal":"Perhatikan tiga premis berikut:\n(1) Semua analis fiskal yang bertugas di tim proyeksi wajib menguasai ekonometrika.\n(2) Sebagian pegawai baru di Direktorat X ditugaskan di tim proyeksi.\n(3) Tidak ada pegawai yang menguasai ekonometrika yang gagal dalam uji pemodelan dasar.\nSimpulan yang PASTI BENAR adalah...","opsi":["Sebagian pegawai baru di Direktorat X tidak gagal dalam uji pemodelan dasar","Semua pegawai baru di Direktorat X menguasai ekonometrika","Semua pegawai yang lulus uji pemodelan dasar adalah analis fiskal tim proyeksi","Sebagian pegawai baru di Direktorat X pasti gagal dalam uji pemodelan dasar","Tidak ada pegawai baru di Direktorat X yang mengikuti uji pemodelan dasar"],"kunci":0,"tips":"Rangkai dari premis partikular (2): Sebagian pegawai baru ∈ Tim Proyeksi ⊂ Ekonometrika ⊂ Tidak Gagal Uji.","pembahasan":"Misalkan P = pegawai baru Dir. X, T = tim proyeksi, E = kuasai ekonometrika, G = gagal uji. Premis: (1) T → E, (2) ∃x(Px ∧ Tx), (3) E → ~G. Rantai: ∃x(Px ∧ Tx ∧ Ex ∧ ~Gx), artinya sebagian pegawai baru Dir. X tidak gagal uji pemodelan dasar. Pengecoh salah: • overgeneralisasi ke 'semua'; • membalik implikasi (converse error); • 'sebagian A adalah B' tidak memastikan 'sebagian A bukan B'; • kontradiksi.","sumberReferensi":"Logika Kategoris & TIU Verbal HOTS BKN","catatanBuku":{"konsep":"Silogisme 3 Premis dengan Kuantor Eksistensial","kenapaBenar":"Kesimpulan mengikuti premis terlemah (partikular 'sebagian').","ringkasan":"∃P∈T, T→E, E→~G ⊢ ∃P(~G)."},"analisisOpsi":["BENAR — Kesimpulan mengikuti premis terlemah (partikular 'sebagian').","Pengecoh — overgeneralisasi ke 'semua'","Pengecoh — membalik implikasi (converse error)","Pengecoh — 'sebagian A adalah B' tidak memastikan 'sebagian A bukan B'","Pengecoh — kontradiksi"]},{"id":"V14-TIU-05","templateId":"v14-tiu-05","subtes":"TIU","aspek":"Kemampuan Numerik - Soal Cerita","topik":"Proyek Terhenti & Tambahan Pekerja (DOK 3)","kesulitan":"Sedang","soal":"Sebuah proyek digitalisasi arsip direncanakan selesai oleh 18 orang dalam 30 hari. Setelah bekerja selama 10 hari, proyek dihentikan selama 5 hari karena pemeliharaan server. Agar proyek tetap selesai tepat waktu sesuai rencana awal, banyak TAMBAHAN pekerja dengan kecepatan kerja sama yang dibutuhkan adalah...","opsi":["6 orang","24 orang","4 orang","8 orang","9 orang"],"kunci":0,"tips":"Rumus cepat: Tambahan = (Pekerja awal × Hari libur) ÷ Sisa hari kerja efektif.","pembahasan":"Langkah 1: Total beban = 18 × 30 = 540 orang-hari. Langkah 2: Sudah selesai 10 hari = 18 × 10 = 180; sisa beban = 360. Langkah 3: Sisa waktu efektif = 30 − 10 − 5 = 15 hari. Langkah 4: Pekerja dibutuhkan = 360 ÷ 15 = 24 orang → tambahan = 24 − 18 = 6 orang. Pengecoh salah: • lupa mengurangi 18 pekerja awal; pengecoh lainnya salah sisa hari efektif.","sumberReferensi":"Kisi-Kisi TIU Numerik — Perbandingan Berbalik Nilai","catatanBuku":{"konsep":"Proyek Terhenti (Berbalik Nilai)","kenapaBenar":"Tambahan = (18 × 5) / (30 − 10 − 5) = 90 / 15 = 6 orang.","ringkasan":"ΔP = (P × t_henti) / t_sisa."},"analisisOpsi":["BENAR — Tambahan = (18 × 5) / (30 − 10 − 5) = 90 / 15 = 6 orang.","Pengecoh — lupa mengurangi 18 pekerja awal","Pengecoh — ,(D),(E) salah sisa hari efektif","Pengecoh — ,(E) salah sisa hari efektif","Pengecoh — salah sisa hari efektif"]},{"id":"V14-TIU-06","templateId":"v14-tiu-06","subtes":"TIU","aspek":"Kemampuan Numerik - Soal Cerita","topik":"Diskon Ganda + Pajak PPN & Margin (DOK 3)","kesulitan":"Sulit","soal":"Sebuah perangkat pemindai dokumen berlabel harga Rp2.500.000,00 mendapat diskon toko 20% dan diskon tambahan 10% khusus instansi pendidikan. Setelah kedua diskon diterapkan, transaksi dikenai pajak 11%. Berapa total harga yang harus dibayar?","opsi":["Rp1.998.000,00","Rp1.942.500,00","Rp2.025.000,00","Rp1.800.000,00","Rp1.980.000,00"],"kunci":0,"tips":"Hitung berurutan: Harga × 0,8 × 0,9 = Rp1.800.000, baru dikali 1,11 (bukan diskon 30% dan bukan 1 − 0,30 + 0,11).","pembahasan":"Langkah 1: Setelah diskon 20% = 0,8 × 2.500.000 = Rp2.000.000. Langkah 2: Setelah diskon 10% = 0,9 × 2.000.000 = Rp1.800.000. Langkah 3: Pajak 11% = 0,11 × 1.800.000 = Rp198.000. Total = Rp1.998.000. Pengecoh salah: • menjumlahkan diskon jadi 30% (1.750.000 × 1,11); • 2.500.000 × (1 − 0,20 − 0,10 + 0,11); • lupa pajak; • salah hitung 10% pajak.","sumberReferensi":"Kisi-Kisi TIU Aritmetika Sosial HOTS","catatanBuku":{"konsep":"Diskon Bertingkat + Pajak","kenapaBenar":"Faktor pengali berantai: 0,8 × 0,9 × 1,11 = 0,7992.","ringkasan":"2.500.000 × 0,8 × 0,9 × 1,11 = 1.998.000."},"analisisOpsi":["BENAR — Faktor pengali berantai: 0,8 × 0,9 × 1,11 = 0,7992.","Pengecoh — menjumlahkan diskon jadi 30% (1","Pengecoh — 2","Pengecoh — lupa pajak","Pengecoh — salah hitung 10% pajak"]},{"id":"V14-TIU-07","templateId":"v14-tiu-07","subtes":"TIU","aspek":"Kemampuan Numerik - Perbandingan Bertingkat","topik":"Perbandingan 3 Variabel & Selisih (DOK 3)","kesulitan":"Sedang","soal":"Perbandingan anggaran pelatihan Unit A dan Unit B adalah 3 : 4, sedangkan perbandingan anggaran Unit B dan Unit C adalah 6 : 5. Jika jumlah seluruh anggaran ketiga unit adalah Rp465.000.000,00, selisih anggaran Unit B dan Unit A adalah...","opsi":["Rp45.000.000,00","Rp30.000.000,00","Rp60.000.000,00","Rp15.000.000,00","Rp50.000.000,00"],"kunci":0,"tips":"Samakan rasio B dengan KPK(4, 6) = 12 → A : B : C = 9 : 12 : 10 (total 31 bagian).","pembahasan":"Langkah 1: A:B = 3:4 = 9:12; B:C = 6:5 = 12:10 → A:B:C = 9:12:10. Langkah 2: Total rasio = 9+12+10 = 31 bagian = Rp465 juta → 1 bagian = Rp15 juta. Langkah 3: Selisih B − A = (12 − 9) × 15 juta = 3 × 15 = Rp45 juta. Pengecoh salah: • selisih B−C (2 bagian); • 4 bagian; • 1 bagian; • salah pembagian.","sumberReferensi":"Kisi-Kisi TIU Numerik — Rasio Bertingkat","catatanBuku":{"konsep":"Menyamakan Variabel Penghubung Rasio","kenapaBenar":"KPK(4,6)=12 menyatukan A:B:C = 9:12:10.","ringkasan":"B − A = (3/31) × 465 jt = 45 jt."},"analisisOpsi":["BENAR — KPK(4,6)=12 menyatukan A:B:C = 9:12:10.","Pengecoh — selisih B−C (2 bagian)","Pengecoh — 4 bagian","Pengecoh — 1 bagian","Pengecoh — salah pembagian"]},{"id":"V14-TIU-08","templateId":"v14-tiu-08","subtes":"TIU","aspek":"Kemampuan Figural - Transformasi Ganda","topik":"Figural SVG: Rotasi +90° & Jumlah Titik & Arsiran (DOK 4)","kesulitan":"Sulit","soal":"Amati 3 kotak pertama berikut yang mengalami TIGA aturan sekaligus (arah panah merah, jumlah titik hitam, dan warna isi lingkaran). Kombinasi yang tepat untuk kotak ke-4 (?) adalah...","svg":"<svg viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:400px;background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;'><rect x='8' y='12' width='70' height='66' rx='8' fill='#fff' stroke='#334155' stroke-width='2'/><circle cx='43' cy='45' r='16' fill='#3b82f6' stroke='#1e3a8a' stroke-width='2'/><g transform='rotate(0 43 45)'><line x1='43' y1='45' x2='43' y2='21' stroke='#dc2626' stroke-width='3.5'/><polygon points='43,16 38,24 48,24' fill='#dc2626'/></g><circle cx='20' cy='68' r='3.5' fill='#0f172a'/><text x='43' y='92' font-size='9.5' text-anchor='middle'>1 (Solid)</text><rect x='88' y='12' width='70' height='66' rx='8' fill='#fff' stroke='#334155' stroke-width='2'/><circle cx='123' cy='45' r='16' fill='#bfdbfe' stroke='#1e3a8a' stroke-width='2' stroke-dasharray='3,2'/><g transform='rotate(90 123 45)'><line x1='123' y1='45' x2='123' y2='21' stroke='#dc2626' stroke-width='3.5'/><polygon points='123,16 118,24 128,24' fill='#dc2626'/></g><circle cx='100' cy='68' r='3.5' fill='#0f172a'/><circle cx='110' cy='68' r='3.5' fill='#0f172a'/><text x='123' y='92' font-size='9.5' text-anchor='middle'>2 (Tipis)</text><rect x='168' y='12' width='70' height='66' rx='8' fill='#fff' stroke='#334155' stroke-width='2'/><circle cx='203' cy='45' r='16' fill='none' stroke='#1e3a8a' stroke-width='2'/><g transform='rotate(180 203 45)'><line x1='203' y1='45' x2='203' y2='21' stroke='#dc2626' stroke-width='3.5'/><polygon points='203,16 198,24 208,24' fill='#dc2626'/></g><circle cx='180' cy='68' r='3.5' fill='#0f172a'/><circle cx='190' cy='68' r='3.5' fill='#0f172a'/><circle cx='200' cy='68' r='3.5' fill='#0f172a'/><text x='203' y='92' font-size='9.5' text-anchor='middle'>3 (Kosong)</text><rect x='248' y='12' width='70' height='66' rx='8' fill='#fef08a' stroke='#ca8a04' stroke-width='2' stroke-dasharray='4,3'/><text x='283' y='53' font-size='26' font-weight='bold' text-anchor='middle' fill='#854d0e'>?</text><text x='283' y='92' font-size='9.5' text-anchor='middle'>4 (?)</text></svg>","opsi":["Panah ke kiri (270°), 4 titik hitam, lingkaran isi biru solid (siklus ulang)","Panah ke kiri (270°), 4 titik hitam, lingkaran kosong tanpa isi","Panah ke atas (0°), 4 titik hitam, lingkaran isi biru solid","Panah ke kiri (270°), 3 titik hitam, lingkaran isi biru solid","Panah ke kanan (90°), 4 titik hitam, lingkaran isi biru tipis putus-putus"],"kunci":0,"tips":"Dekomposisi 3 atribut terpisah: (1) Panah: 0°→90°→180°→270° (kiri); (2) Titik: 1→2→3→4; (3) Isi siklus-3: Solid→Tipis→Kosong→Solid.","pembahasan":"Rotasi bertambah +90° searah jarum jam (ke-4 = 270° / kiri). Titik bertambah +1 per langkah (ke-4 = 4 titik). Warna isi mengikuti siklus periode 3 (Solid → Tipis → Kosong → kembali ke Solid). Pengecoh pengecoh lainnya adalah near-miss distractor yang hanya salah 1 atribut.","sumberReferensi":"Matzen et al. (2010), Behavior Research Methods — Multi-Rule Figural","catatanBuku":{"konsep":"Figural Transformasi Ganda (3 Atribut)","kenapaBenar":"Cek rotasi, kuantitas, dan siklus arsiran satu per satu.","ringkasan":"270° (kiri) + 4 titik + Solid."}},{"id":"V14-TKP-01","templateId":"v14-tkp-01","subtes":"TKP","aspek":"Pelayanan Publik","topik":"SJT: Gangguan Antrean Daring Saat Jam Puncak (DOK 3)","kesulitan":"Sulit","soal":"[SJT • Semua opsi positif] Sistem pemanggilan antrean daring di loket pelayanan mengalami gangguan teknis selama 30 menit saat ruang tunggu penuh. Beberapa pemohon yang mengambil cuti kerja mulai khawatir jadwalnya terlewat. Tindakan yang paling mencerminkan prioritas pelayanan publik Anda adalah...","opsi":["Menginformasikan estimasi pemulihan secara transparan, mengaktifkan nomor antrean cadangan manual bersama tim agar layanan tetap berjalan, dan melaporkan tiket prioritas ke unit TI","Menyampaikan permohonan maaf dengan ramah kepada seluruh pemohon serta membuka meja informasi sementara untuk mencatat keluhan dan jadwal ulang","Segera menghubungi tim TI melalui jalur prioritas dan memantau proses pemulihan server agar antrean daring dapat aktif kembali secepatnya","Mengarahkan pemohon yang memiliki keterbatasan waktu untuk mendaftar ulang pada sesi sore atau hari kerja berikutnya dengan bukti kedatangan","Menjaga suasana ruang tunggu tetap tenang dengan memberikan air minum dan meminta pemohon menunggu informasi resmi setelah sistem pulih"],"kunci":0,"skorOpsi":[5,3,4,2,1],"tips":"Urutkan berdasarkan keberlangsungan layanan (service continuity) + transparansi + koordinasi tim/TI.","pembahasan":"Skor 5: Transparan + mitigasi langsung (antrean manual cadangan agar layanan tidak berhenti) + eskalasi TI. Skor 4: Fokus pemulihan akar masalah TI namun layanan sempat terhenti. Skor 3: Empatik & informatif tetapi baru mencatat jadwal ulang. Skor 2: Mengalihkan jadwal pemohon. Skor 1: Ramah namun paling pasif menunggu.","sumberReferensi":"Standar SJT Pelayanan Publik ASN — PermenPAN-RB","catatanBuku":{"konsep":"TKP Pelayanan Publik (Service Continuity)","kenapaBenar":"Kombinasi transparansi + fallback manual + eskalasi TI memberi dampak tertinggi.","ringkasan":"Inisiatif cepat + layanan tetap jalan = 5 poin."}},{"id":"V14-TKP-02","templateId":"v14-tkp-02","subtes":"TKP","aspek":"Jejaring Kerja","topik":"SJT: Sinkronisasi Data Lintas Instansi (DOK 3)","kesulitan":"Sulit","soal":"[SJT • Semua opsi positif] Dua instansi mitra mengirimkan format tabel data bulanan yang berbeda dari standar nasional sehingga memperlambat proses konsolidasi laporan pimpinan dua hari lagi. Langkah terbaik Anda adalah...","opsi":["Menghubungi narahubung kedua mitra dengan santun untuk menyepakati konversi cepat periode ini, sekaligus membagikan templat baku otomatis agar bulan depan seragam","Menyusun skrip pembersihan data sendiri bersama rekan tim agar laporan tepat waktu, lalu mengirimkan umpan balik tertulis kepada kedua mitra pekan depan","Mengadakan rapat koordinasi daring singkat untuk menjelaskan ulang pedoman format nasional kepada tim teknis kedua instansi mitra","Mengonversi data yang sudah masuk secara hati-hati sesuai standar dan melampirkan catatan penyesuaian pada laporan pimpinan","Mengirimkan surat resmi yang sopan kepada kedua instansi mitra berisi permohonan pengiriman ulang data menggunakan format baku"],"kunci":0,"skorOpsi":[5,4,3,2,1],"tips":"Skor 5 menyelesaikan tenggat jangka pendek (2 hari lagi) SEKALIGUS pencegahan sistemik jangka panjang bersama mitra.","pembahasan":"Skor 5: Kolaboratif, tenggat aman, dan menghasilkan templat baku preventif. Skor 4: Proaktif & tepat waktu, umpan balik menyusul. Skor 3: Koordinasi baik namun belum langsung menyelesaikan konversi data saat ini. Skor 2: Akurat secara internal tetapi tidak membangun perbaikan bersama mitra. Skor 1: Prosedural namun berisiko melewati tenggat 2 hari.","sumberReferensi":"Standar SJT Jejaring Kerja ASN BerAKHLAK","catatanBuku":{"konsep":"TKP Jejaring Kerja (Solusi Jangka Pendek + Sistemik)","kenapaBenar":"Kolaborasi aktif + pencegahan berulang bernilai maksimal.","ringkasan":"Tuntas sekarang + sistem rapi ke depan = 5 poin."}},{"id":"V14-TKP-03","templateId":"v14-tkp-03","subtes":"TKP","aspek":"Profesionalisme","topik":"SJT: Prioritas Dua Tenggat Penting Bersamaan (DOK 3)","kesulitan":"Sedang","soal":"[SJT • Semua opsi positif] Pada pagi hari, Anda mendapat penugasan mendadak dari atasan untuk menyiapkan bahan paparan rapat siang ini, sementara Anda juga memiliki tenggat verifikasi berkas rutin pada pukul 16.00. Sikap paling profesional Anda adalah...","opsi":["Memetakan estimasi waktu kedua tugas, memprioritaskan bahan paparan siang, dan langsung mengonfirmasi rencana penyelesaian berkas rutin (atau dukungan tim bila perlu) kepada atasan","Segera menyelesaikan bahan paparan hingga tuntas menjelang siang, lalu mempercepat verifikasi berkas rutin pada sore hari dengan tetap menjaga ketelitian","Berdiskusi dengan rekan satu seksi untuk berbagi sebagian beban verifikasi berkas rutin sambil Anda fokus menyusun bahan paparan","Menyelesaikan sebagian berkas rutin yang paling mendesak lebih dulu selama satu jam, kemudian beralih mengerjakan bahan paparan rapat","Menyampaikan secara sopan kepada atasan bahwa Anda memiliki tenggat sore dan menanyakan tugas mana yang perlu didahulukan"],"kunci":0,"skorOpsi":[5,4,3,2,1],"tips":"Profesionalisme matang = analisis prioritas mandiri + komunikasi proaktif membawa rencana solusi kepada atasan.","pembahasan":"Skor 5: Terukur (estimasi waktu), tepat prioritas, dan mengomunikasikan rencana mitigasi ke atasan. Skor 4: Mandiri dan teliti namun tanpa koordinasi risiko tenggat. Skor 3: Kolaboratif tetapi belum melapor ke atasan. Skor 2: Urutan prioritas kurang optimal untuk rapat siang. Skor 1: Sopan namun menyerahkan sepenuhnya pemetaan prioritas ke atasan.","sumberReferensi":"Standar SJT Profesionalisme ASN BerAKHLAK","catatanBuku":{"konsep":"TKP Profesionalisme (Manajemen Prioritas)","kenapaBenar":"Hadir ke atasan dengan rencana prioritas terukur, bukan sekadar bertanya.","ringkasan":"Peta waktu + prioritas + konfirmasi atasan = 5 poin."}},{"id":"V14-TKP-04","templateId":"v14-tkp-04","subtes":"TKP","aspek":"Teknologi Informasi dan Komunikasi","topik":"SJT: Adopsi Sistem Pelaporan Digital Baru (DOK 3)","kesulitan":"Sulit","soal":"[SJT • Semua opsi positif] Instansi Anda meluncurkan aplikasi pelaporan kinerja versi baru dengan alur otorisasi berbeda. Anda cepat memahaminya, tetapi beberapa rekan di seksi lain masih memerlukan waktu adaptasi menjelang batas pelaporan mingguan. Tindakan Anda adalah...","opsi":["Menyusun panduan ringkas visual satu halaman sesuai buku manual resmi, membagikannya dengan izin atasan, dan membuka sesi pendampingan singkat bersama","Menawarkan bantuan praktik langsung kepada rekan seksi lain yang menghubungi Anda di sela-sela waktu penyelesaian tugas utama","Mengusulkan kepada koordinator SDM agar diadakan sosialisasi ulang yang lebih teknis sebelum batas waktu pelaporan mingguan","Membagikan tautan video tutorial resmi dari tim pengembang ke grup koordinasi disertai daftar poin perubahan terpenting","Menyelesaikan laporan kinerja unit sendiri lebih awal sebagai contoh praktik baik yang dapat dijadikan rujukan oleh rekan lain"],"kunci":0,"skorOpsi":[5,4,3,2,1],"tips":"Dampak kolektif terluas + sesuai pedoman resmi + inisiatif langsung (tanpa menunggu orang lain) = skor 5.","pembahasan":"Skor 5: Proaktif, terstruktur (panduan visual resmi), tertib koordinasi (izin atasan), dan berdampak luas (sesi pendampingan). Skor 4: Membantu langsung namun masih menunggu dihubungi (reaktif). Skor 3: Usulan baik tetapi bergantung pada unit SDM. Skor 2: Informatif tetapi tanpa pendampingan praktik. Skor 1: Baik untuk diri sendiri namun dampak ke rekan paling kecil.","sumberReferensi":"Standar SJT Literasi Digital & TIK ASN","catatanBuku":{"konsep":"TKP TIK (Transformasi Digital Kolektif)","kenapaBenar":"Panduan ringkas + pendampingan mempercepat adopsi seluruh unit.","ringkasan":"Cepat adaptasi + bantu tim secara terstruktur = 5 poin."}},{"id":"V14-TKP-05","templateId":"v14-tkp-05","subtes":"TKP","aspek":"Sosial Budaya","topik":"SJT: Komunikasi Sosialisasi di Wilayah Multibahasa (DOK 3)","kesulitan":"Sedang","soal":"[SJT • Semua opsi positif] Anda ditugaskan menyosialisasikan aturan administrasi baru kepada pelaku usaha mikro di wilayah pedesaan yang sebagian besar lebih nyaman berkomunikasi menggunakan bahasa daerah setempat. Pendekatan terbaik Anda adalah...","opsi":["Menggunakan bahasa Indonesia yang sederhana dengan materi visual menarik, serta menggandeng tokoh/pegawai lokal sebagai pendamping penerjemah agar pesan akurat dan akrab","Menyiapkan brosur bergambar dalam bahasa Indonesia populer lalu membuka sesi tanya jawab santai per kelompok kecil","Mempelajari beberapa ungkapan sapaan ramah bahasa daerah setempat untuk membuka acara, kemudian menyampaikan materi secara perlahan","Berkoordinasi dengan kepala desa agar menyampaikan ringkasan inti sosialisasi kepada warga setelah paparan resmi selesai","Menyampaikan materi secara runtut sesuai salindia resmi pusat agar tidak terjadi perbedaan penafsiran istilah hukum"],"kunci":0,"skorOpsi":[5,3,4,2,1],"tips":"Gabungkan akurasi substansi hukum + kepekaan budaya lokal + kemudahan pemahaman audiens.","pembahasan":"Skor 5: Bahasa sederhana + visual + kolaborasi pendamping lokal menjaga akurasi sekaligus kedekatan budaya. Skor 4: Menunjukkan empati budaya (sapaan lokal) dan tempo komunikatif. Skor 3: Visual & diskusi kecil efektif namun belum menjembatani hambatan bahasa. Skor 2: Mengandalkan pihak lain di akhir acara. Skor 1: Kaku pada teks pusat.","sumberReferensi":"Standar SJT Sosial Budaya ASN BerAKHLAK","catatanBuku":{"konsep":"TKP Sosial Budaya (Komunikasi Inklusif)","kenapaBenar":"Kolaborasi pendamping lokal + visual membuat pesan akurat dan diterima hangat.","ringkasan":"Adaptif budaya + jaga akurasi aturan = 5 poin."}},{"id":"V14-TKP-06","templateId":"v14-tkp-06","subtes":"TKP","aspek":"Anti Radikalisme","topik":"SJT: Klarifikasi Informasi Hoaks Kebijakan di Grup Alumni (DOK 3)","kesulitan":"Sulit","soal":"[SJT • Semua opsi positif] Di grup percakapan alumni sekolah, seorang anggota membagikan potongan artikel yang memelintir kebijakan negara dengan narasi yang berpotensi memecah belah kerukunan antarwarga. Sebagai ASN, respons terbaik Anda adalah...","opsi":["Menanggapi dengan tenang dan santun menggunakan tautan rujukan resmi terverifikasi untuk meluruskan fakta, serta mengajak diskusi yang menyejukkan dan menjaga persatuan","Menghubungi anggota pengirim pesan secara pribadi dengan sopan untuk berbagi informasi resmi dan menyarankan klarifikasi di grup","Meminta admin grup secara baik-baik agar mengingatkan seluruh anggota tentang etika verifikasi informasi sebelum membagikan berita","Membagikan infografis resmi terkait kebijakan tersebut di grup tanpa menyinggung langsung pesan yang sebelumnya dikirim","Menjaga suasana grup tetap kondusif dengan tidak membalas komentar emosional dan fokus mencatat isu tersebut bila relevan dengan tugas humas"],"kunci":0,"skorOpsi":[5,4,3,2,1],"tips":"Meluruskan di ruang yang sama tempat hoaks beredar dengan santun, berbasis data resmi, dan menyejukkan mencegah misinformasi menyebar ke pembaca diam (silent readers).","pembahasan":"Skor 5: Edukatif, santun, berbasis rujukan resmi, langsung menjangkau seluruh anggota grup. Skor 4: Sopan dan menjaga perasaan namun pembaca lain belum langsung tahu faktanya. Skor 3: Mengaktifkan peran admin grup. Skor 2: Halus tetapi pembaca bisa tidak menyadari kaitannya dengan klaim keliru. Skor 1: Tenang tetapi membiarkan disinformasi beredar tanpa klarifikasi.","sumberReferensi":"SKB 11 Menteri & Modul Anti Radikalisme ASN","catatanBuku":{"konsep":"TKP Anti Radikalisme (Literasi & Klarifikasi Sejuk)","kenapaBenar":"Luruskan di ruang publik yang sama secara santun dan berbasis data resmi.","ringkasan":"Santun + fakta resmi + jaga persatuan = 5 poin."}},{"id":"V14-TKP-07","templateId":"v14-tkp-07","subtes":"TKP","aspek":"Pelayanan Publik","topik":"SJT: Aksesibilitas Layanan bagi Penyandang Disabilitas (DOK 3)","kesulitan":"Sedang","soal":"[SJT • Semua opsi positif] Seorang pemohon tunanetra datang seorang diri untuk mengurus pemutakhiran data dan tampak kesulitan menggunakan mesin kios mandiri layar sentuh. Sikap Anda yang paling tepat adalah...","opsi":["Menyambut ramah, menawarkan bantuan dengan sopan sebelum menyentuh/memandu, mendampingi proses hingga selesai sesuai SOP, dan mengusulkan fitur audio/braille pada evaluasi layanan","Segera menghampiri dengan ramah, membantu menginputkan data pada mesin kios sesuai arahan lisan beliau, dan mengantar hingga kursi ruang tunggu","Mempersilakan beliau langsung menuju loket layanan prioritas yang dijaga petugas agar proses berjalan lebih cepat dan nyaman","Menjelaskan secara lisan tahapan pengurusan dengan jelas lalu memanggil petugas keamanan untuk mendampingi menuju loket","Memberikan nomor antrean prioritas dan memastikan nama beliau dipanggil dengan suara lantang serta jelas saat giliran tiba"],"kunci":0,"skorOpsi":[5,4,3,2,1],"tips":"Etika disabilitas profesional: tawarkan bantuan dulu (hormati otonomi) + dampingi tuntas + usulkan perbaikan sistemik aksesibilitas.","pembahasan":"Skor 5: Menerapkan etika interaksi disabilitas yang tepat, tuntas, dan mendorong perbaikan jangka panjang (audio/braille). Skor 4: Sangat membantu langsung tetapi belum ada perbaikan sistemik. Skor 3: Baik memanfaatkan loket prioritas. Skor 2: Mengalihkan pendampingan ke petugas lain. Skor 1: Membantu sebagian namun kurang proaktif pada kendala awal.","sumberReferensi":"UU Nomor 8 Tahun 2016 tentang Penyandang Disabilitas & SOP Pelayanan Publik","catatanBuku":{"konsep":"TKP Pelayanan Publik Inklusif","kenapaBenar":"Tawarkan bantuan sopan + dampingi tuntas + usulan perbaikan aksesibilitas.","ringkasan":"Hormati otonomi + tuntas + sistemik = 5 poin."}},{"id":"V14-TKP-08","templateId":"v14-tkp-08","subtes":"TKP","aspek":"Profesionalisme","topik":"SJT: Menemukan Kesalahan Minor pada Dokumen yang Sudah Terkirim (DOK 3)","kesulitan":"Sulit","soal":"[SJT • Semua opsi positif] Dua jam setelah Anda mengirimkan laporan rekapitulasi mingguan ke pimpinan, Anda menyadari terdapat satu angka subkategori yang tertukar baris meskipun total akhirnya tetap benar. Langkah paling berintegritas dan profesional adalah...","opsi":["Segera mengirimkan versi revisi resmi disertai ringkasan transparan bagian yang diperbaiki, permohonan maaf singkat, dan memperbarui daftar cek pribadi agar tidak terulang","Menghubungi pimpinan atau sekretaris terlebih dahulu untuk mengabarkan kekeliruan baris tersebut sebelum mengirimkan berkas revisi pada hari yang sama","Menyiapkan berkas perbaikan yang sudah rapi dan mengirimkannya segera disertai catatan bahwa angka total keseluruhan tidak berubah","Mencatat koreksi tersebut untuk disampaikan pada pembukaan rapat evaluasi mingguan besok pagi sambil membawa salinan baru","Melakukan penyesuaian pada laporan pekan berikutnya disertai catatan kaki penjelasan mengenai pertukaran baris pekan sebelumnya"],"kunci":0,"skorOpsi":[5,4,3,2,1],"tips":"Akuntabilitas data = koreksi segera + transparan menunjukkan letak perubahan + langkah pencegahan berulang.","pembahasan":"Skor 5: Cepat, transparan, akuntabel, langsung disertai versi revisi dan perbaikan proses (checklist). Skor 4: Cepat berkoordinasi sebelum kirim revisi. Skor 3: Baik namun kurang menekankan mitigasi agar tidak terulang. Skor 2: Menunda hingga besok pagi (risiko data keliru terpakai). Skor 1: Penundaan terlalu lama hingga pekan depan.","sumberReferensi":"Standar SJT Integritas & Profesionalisme ASN","catatanBuku":{"konsep":"TKP Profesionalisme (Akuntabilitas Koreksi)","kenapaBenar":"Total benar tidak menutupi pentingnya akurasi rincian subkategori.","ringkasan":"Koreksi cepat + transparan + cegah berulang = 5 poin."}}];
  const V14_SNBT_QUESTIONS = [{"id":"V14-SNBT-PU-01","templateId":"v14-snbt-pu-01","subtes":"PU","aspek":"Penalaran Induktif - Asumsi Tersembunyi","topik":"Identifikasi Asumsi Tersembunyi Argumen (DOK 3)","kesulitan":"Sulit","soal":"Sebuah kampus berencana mengganti seluruh buku ajar cetak dengan buku elektronik (e-book) karena hasil survei menunjukkan 85% mahasiswa memiliki telepon pintar. Rektorat menyimpulkan bahwa kebijakan tersebut akan langsung meningkatkan rata-rata nilai ujian mahasiswa semester depan. Asumsi tersembunyi yang PALING diperlukan agar simpulan tersebut valid adalah...","opsi":["Kepemilikan telepon pintar memadai bagi mahasiswa untuk membaca dan memahami materi akademik seefektif atau lebih efektif daripada buku cetak","Harga langganan buku elektronik di seluruh penerbit internasional lebih murah minimal 50% dibandingkan buku cetak","Sebanyak 15% mahasiswa yang belum memiliki telepon pintar berasal dari program studi non-eksakta","Dosen di kampus tersebut seluruhnya telah menulis minimal satu buku ajar dalam lima tahun terakhir","Perpustakaan fisik kampus akan ditutup permanen segera setelah buku elektronik diluncurkan"],"kunci":0,"tips":"Cari jembatan logika yang hilang antara premis ('punya HP') dan simpulan ('nilai ujian langsung naik').","pembahasan":"Argumen melompat dari kepemilikan gawai ke peningkatan pemahaman/nilai ujian. Jembatan wajibnya adalah gawai tersebut benar-benar efektif untuk membaca & memahami materi akademik dibanding buku cetak. Pengecoh • –• membahas biaya, profil 15%, produktivitas dosen, dan penutupan perpustakaan yang tidak menjembatani kenaikan nilai.","sumberReferensi":"Kerangka Asesmen SNPMB — Penalaran Umum (Critical Reasoning)","catatanBuku":{"konsep":"Asumsi Tersembunyi (Hidden Assumption)","kenapaBenar":"Asumsi menghubungkan premis (kepemilikan HP) dengan konklusi (nilai naik).","ringkasan":"Uji negasi: jika HP tidak efektif untuk belajar, argumen runtuh."}},{"id":"V14-SNBT-PU-02","templateId":"v14-snbt-pu-02","subtes":"PU","aspek":"Penalaran Induktif - Korelasi vs Kausalitas","topik":"Membedakan Korelasi & Kausalitas (DOK 3)","kesulitan":"Sulit","soal":"Data kesehatan di 12 kota menunjukkan bahwa kota dengan jumlah kedai kopi per kapita lebih tinggi cenderung memiliki angka harapan hidup penduduk yang lebih tinggi pula. Seorang kolumnis menyimpulkan bahwa mengonsumsi kopi secara rutin di kedai memperpanjang usia warga kota. Manakah pernyataan berikut yang PALING MEMPERLEMAH argumen tersebut?","opsi":["Kota dengan jumlah kedai kopi tinggi umumnya memiliki tingkat pendapatan per kapita dan akses fasilitas kesehatan rumah sakit yang jauh lebih baik","Sebagian penduduk di kota-kota tersebut lebih menyukai memesan minuman teh dan cokelat panas saat berkunjung ke kedai kopi","Penelitian lain menunjukkan kandungan kafein dalam kopi dapat meningkatkan kewaspadaan jangka pendek saat bekerja","Harga rata-rata secangkir kopi di 12 kota tersebut meningkat 10% dalam tiga tahun terakhir","Penduduk di kota beriklim sejuk cenderung menghabiskan waktu lebih lama di dalam ruangan"],"kunci":0,"tips":"Cari variabel ketiga (third/confounding variable) yang menyebabkan KEDUA hal (banyak kedai kopi DAN harapan hidup tinggi) sekaligus.","pembahasan":"Pendapatan per kapita dan akses rumah sakit adalah common cause (confounding variable) yang memicu menjamurnya kedai kopi sekaligus meningkatkan harapan hidup. Pengecoh • melemahkan sebagian tetapi lebih lemah dari penjelasan kausal alternatif • ; • justru cenderung mendukung; • ,• tidak relevan.","sumberReferensi":"Kerangka Asesmen SNPMB — Penalaran Umum HOTS","catatanBuku":{"konsep":"Korelasi ≠ Kausalitas (Common Cause)","kenapaBenar":"Faktor ekonomi & layanan kesehatan menjelaskan kedua tren sekaligus.","ringkasan":"A berkorelasi dengan B bisa karena faktor C."},"analisisOpsi":["BENAR — Faktor ekonomi & layanan kesehatan menjelaskan kedua tren sekaligus.","Pengecoh — melemahkan sebagian tetapi lebih lemah dari penjelasan kausal alternatif (A)","Pengecoh — justru cenderung mendukung","Pengecoh — ,(E) tidak relevan","Pengecoh — tidak relevan"]},{"id":"V14-SNBT-PU-03","templateId":"v14-snbt-pu-03","subtes":"PU","aspek":"Penalaran Deduktif","topik":"Ingkaran Implikasi & Kuantor Majemuk (DOK 3)","kesulitan":"Sedang","soal":"Pernyataan: 'Semua peserta yang lolos tahap wawancara menguasai analisis data atau memiliki pengalaman proyek.' Negasi (ingkaran) yang paling tepat secara logika dari pernyataan tersebut adalah...","opsi":["Ada peserta yang lolos tahap wawancara yang tidak menguasai analisis data dan tidak memiliki pengalaman proyek","Semua peserta yang lolos tahap wawancara tidak menguasai analisis data dan tidak memiliki pengalaman proyek","Ada peserta yang tidak lolos tahap wawancara yang menguasai analisis data atau memiliki pengalaman proyek","Ada peserta yang lolos tahap wawancara yang tidak menguasai analisis data atau tidak memiliki pengalaman proyek","Tidak ada peserta yang lolos tahap wawancara yang memiliki pengalaman proyek"],"kunci":0,"tips":"Ingkaran 'Semua x (P ∨ Q)' adalah 'Ada x (~P ∧ ~Q)' (Hukum De Morgan: 'atau' berubah menjadi 'dan').","pembahasan":"Langkah 1: Negasi kuantor universal 'Semua' adalah 'Ada/Beberapa'. Langkah 2: Negasi disjungsi (P ∨ Q) menurut De Morgan adalah (~P ∧ ~Q). Jadi: Ada peserta lolos wawancara yang TIDAK menguasai analisis data DAN TIDAK memiliki pengalaman proyek. Pengecoh • salah kuantor; • menegasi subjek; • lupa mengubah 'atau' jadi 'dan'; • terlalu ekstrem.","sumberReferensi":"Logika Proposisional & SNPMB Penalaran Umum","catatanBuku":{"konsep":"Negasi Kuantor + De Morgan","kenapaBenar":"~[∀x(P∨Q)] ≡ ∃x(~P∧~Q).","ringkasan":"Semua → Ada | atau → dan."},"analisisOpsi":["BENAR — ~[∀x(P∨Q)] ≡ ∃x(~P∧~Q).","Pengecoh — salah kuantor","Pengecoh — menegasi subjek","Pengecoh — lupa mengubah 'atau' jadi 'dan'","Pengecoh — terlalu ekstrem"]},{"id":"V14-SNBT-PPU-01","templateId":"v14-snbt-ppu-01","subtes":"PPU","aspek":"Bahasa Panda / Sandi 2 Tahap","topik":"Sandi Substitusi: Geser +2 lalu Balik Urutan (DOK 3)","kesulitan":"Sulit","soal":"Dalam suatu bahasa sandi, kata 'KOTA' dikodekan menjadi 'CVQM' dan kata 'BUKU' dikodekan menjadi 'WMWD'. Dengan aturan sandi dua tahap yang sama, kata 'DANA' dikodekan menjadi...","opsi":["CPCF","FCPC","BOMB","CPDF","DPCE"],"kunci":0,"tips":"Uji tahap 1 geser +2 tiap huruf pada KOTA → MQVC, lalu tahap 2 balik urutannya → CVQM!","pembahasan":"Langkah 1: Cek BUKU (+2) → D-W-M-W → dibalik = WMWD (cocok!). Langkah 2: Terapkan ke DANA: D(+2)=F, A(+2)=C, N(+2)=P, A(+2)=C → FCPC. Langkah 3: Balik urutan → CPCF. Pengecoh salah: • lupa membalik urutan; • geser +1; • ,• salah hitung 1 huruf.","sumberReferensi":"Pola Bahasa Panda UTBK-SNBT — PPU","catatanBuku":{"konsep":"Sandi 2 Tahap (Caesar + Reverse)","kenapaBenar":"DANA → +2 (FCPC) → balik (CPCF).","ringkasan":"Selalu uji 2 tahap: geser huruf lalu cek urutan balik."},"analisisOpsi":["BENAR — DANA → +2 (FCPC) → balik (CPCF).","Pengecoh — lupa membalik urutan","Pengecoh — geser +1","Pengecoh — ,(E) salah hitung 1 huruf","Pengecoh — salah hitung 1 huruf"]},{"id":"V14-SNBT-PPU-02","templateId":"v14-snbt-ppu-02","subtes":"PPU","aspek":"Morfologi & Afiksasi","topik":"Kesejajaran Fungsi Konfiks ke-...-an (DOK 3)","kesulitan":"Sedang","soal":"Kata berimbuhan 'ke-...-an' pada kalimat 'Sebagian warga pesisir mengalami KEBANJIRAN saat pasang maksimum' memiliki makna gramatikal yang SEJAJAR dengan kata bercetak kapital pada kalimat...","opsi":["Pendaki itu terpaksa mendirikan tenda darurat karena KEMALAMAN di jalur puncak","Pemerintah mempercepat pembangunan gedung KEMENTERIAN di kawasan inti","Tingkat KEPATUHAN wajib pajak meningkat setelah layanan daring diperbarui","KEINDAHAN terumbu karang di taman nasional menarik peneliti mancanegara","Baju seragam yang dibeli kemarin ternyata agak KEBESARAN di bagian bahu"],"kunci":0,"tips":"Bedakan makna 'ke-...-an': terkena/mengalami tidak sengaja (kebanjiran, kemalaman), tempat (kementerian), hal abstrak (kepatuhan, keindahan), dan terlalu (kebesaran).","pembahasan":"'Kebanjiran' bermakna mengalami/terkena peristiwa banjir secara tidak sengaja. Makna yang tepat sejajar adalah 'kemalaman' (terkena/terlanjur malam). Pengecoh: • tempat; • hal/keadaan abstrak; • bermakna 'terlalu besar'.","sumberReferensi":"Tata Bahasa Baku Bahasa Indonesia & SNPMB PPU","catatanBuku":{"konsep":"Polisemi Konfiks ke-...-an","kenapaBenar":"Kebanjiran ≡ kemalaman (terkena/mengalami tidak sengaja).","ringkasan":"ke-...-an: terkena | tempat | hal | terlalu."},"analisisOpsi":["BENAR — Kebanjiran ≡ kemalaman (terkena/mengalami tidak sengaja).","Pengecoh — tempat","Pengecoh — &(D) hal/keadaan abstrak","Pengecoh — hal/keadaan abstrak","Pengecoh — bermakna 'terlalu besar'"]},{"id":"V14-SNBT-PPU-03","templateId":"v14-snbt-ppu-03","subtes":"PPU","aspek":"Semantik & Analogi Bertingkat","topik":"Analogi Relasi Konseptual (DOK 3)","kesulitan":"Sulit","soal":"KATALIS : REAKSI KIMIA = ... : ...","opsi":["Insentif : Produktivitas Kerja","Antidotum : Kekebalan Tubuh","Rem : Jarak Tempuh","Kompas : Kecepatan Kapal","Pagar : Luas Halaman"],"kunci":0,"tips":"Katalis = faktor yang mempercepat laju reaksi kimia tanpa ikut habis/mengubah produk dasarnya.","pembahasan":"Katalis berfungsi mempercepat/mendorong peningkatan laju reaksi kimia, sepadan dengan insentif yang berfungsi mendorong/mempercepat peningkatan produktivitas kerja. Pengecoh: • antidotum menetralkan racun; • rem memperlambat; • kompas penunjuk arah, bukan kecepatan; • pagar pembatas, bukan pendorong.","sumberReferensi":"Kerangka Asesmen SNPMB — PPU","catatanBuku":{"konsep":"Analogi Hubungan Fungsi Pendorong","kenapaBenar":"Katalis → mempercepat reaksi; Insentif → mendorong produktivitas.","ringkasan":"Buat kalimat jembatan yang spesifik arahnya."},"analisisOpsi":["BENAR — Katalis → mempercepat reaksi; Insentif → mendorong produktivitas.","Pengecoh — antidotum menetralkan racun","Pengecoh — rem memperlambat","Pengecoh — kompas penunjuk arah, bukan kecepatan","Pengecoh — pagar pembatas, bukan pendorong"]},{"id":"V14-SNBT-PBM-01","templateId":"v14-snbt-pbm-01","subtes":"PBM","aspek":"Paragraf Mini & Kalimat Efektif","topik":"Deteksi Kalimat Tidak Efektif & Pleonasme (DOK 3)","kesulitan":"Sulit","soal":"Bacalah paragraf berikut:\n(1) Riset transportasi perkotaan menunjukkan bahwa kepadatan lalu lintas mencapai puncaknya pada pukul 07.00–08.30 WIB. (2) Oleh karena itu, pemerintah daerah mulai mengintegrasikan jadwal bus pengumpan dengan kereta komuter. (3) Meskipun demikian, tetapi masih banyak komuter yang memilih kendaraan pribadi karena keterbatasan tempat parkir di stasiun. (4) Penambahan fasilitas park-and-ride diharapkan dapat meningkatkan minat masyarakat menggunakan angkutan umum.\nKalimat yang TIDAK EFEKTIF akibat penggunaan konjungsi ganda adalah kalimat nomor...","opsi":["(3)","(1)","(2)","(4)","Semua kalimat sudah efektif"],"kunci":0,"tips":"Perhatikan dua konjungsi pertentangan yang dipakai berurutan dalam satu kalimat.","pembahasan":"Kalimat (3) mengandung konjungsi ganda pertentangan: 'Meskipun demikian' (antarkalimat) dan 'tetapi' (intrakalimat). Seharusnya cukup: 'Meskipun demikian, masih banyak komuter...'. Pengecoh: (1), (2), dan (4) memiliki struktur S–P jelas dan konjungsi tunggal yang baku.","sumberReferensi":"EYD Edisi V & Kerangka Asesmen SNPMB — PBM","catatanBuku":{"konsep":"Anti-Konjungsi Ganda (Pleonasme)","kenapaBenar":"'Meskipun demikian' tidak boleh diikuti 'tetapi/namun'.","ringkasan":"Pilih satu: Meskipun..., ... ATAU ..., tetapi ..."}},{"id":"V14-SNBT-PBM-02","templateId":"v14-snbt-pbm-02","subtes":"PBM","aspek":"Keambiguan & Konjungsi","topik":"Konjungsi Antarkalimat vs Intrakalimat (DOK 3)","kesulitan":"Sedang","soal":"Perhatikan kalimat berikut: 'Tingkat literasi digital pelajar meningkat pesat dalam tiga tahun terakhir, ... kemampuan memverifikasi sumber berita ilmiah masih memerlukan pendampingan guru.' Konjungsi yang paling tepat mengisi bagian rumpang tersebut adalah...","opsi":["sedangkan","namun","oleh karena itu","meskipun demikian","selain itu"],"kunci":0,"tips":"Bagian rumpang berada di TENGAH satu kalimat setelah tanda koma (bukan awal kalimat baru) → wajib konjungsi INTRAKALIMAT!","pembahasan":"'Sedangkan' adalah konjungsi intrakalimat yang didahului tanda koma untuk mengontraskan dua klausa setara. Pengecoh: • 'namun', • 'oleh karena itu', • 'meskipun demikian', dan • 'selain itu' semuanya adalah konjungsi ANTARKALIMAT yang seharusnya diawali titik (.) dan diikuti koma (,).","sumberReferensi":"EYD Edisi V — Tanda Koma & Konjungsi","catatanBuku":{"konsep":"Konjungsi Intrakalimat vs Antarkalimat","kenapaBenar":"Di tengah kalimat: sedangkan, melainkan, tetapi. Di awal kalimat: Namun, Oleh karena itu.","ringkasan":"..., sedangkan ... | . Namun, ..."},"analisisOpsi":["BENAR — Di tengah kalimat: sedangkan, melainkan, tetapi. Di awal kalimat: Namun, Oleh karena itu.","Pengecoh — 'namun', (C) 'oleh karena itu', (D) 'meskipun demikian', dan (E) 'selain itu' semuanya adalah konjungsi ANTARKALIMAT yang seharusnya diawali titik (","Pengecoh — 'oleh karena itu', (D) 'meskipun demikian', dan (E) 'selain itu' semuanya adalah konjungsi ANTARKALIMAT yang seharusnya diawali titik (","Pengecoh — 'meskipun demikian', dan (E) 'selain itu' semuanya adalah konjungsi ANTARKALIMAT yang seharusnya diawali titik (","Pengecoh — 'selain itu' semuanya adalah konjungsi ANTARKALIMAT yang seharusnya diawali titik ("]},{"id":"V14-SNBT-PBM-03","templateId":"v14-snbt-pbm-03","subtes":"PBM","aspek":"Gabungan Ejaan EYD V & KBBI VI","topik":"Penulisan Partikel pun, Bilangan & Kata Serapan (DOK 3)","kesulitan":"Sulit","soal":"Manakah kalimat berikut yang SELURUH penulisan ejaan, partikel, dan kata serapannya baku sesuai EYD Edisi V dan KBBI VI?","opsi":["Apa pun risiko yang muncul, tim peneliti tetap melakukan analisis data secara objektif di laboratorium.","Apapun resiko yang muncul, tim peneliti tetap melakukan analisa data secara obyektif di laboratorium.","Apa pun resiko yang muncul, tim peneliti tetap melakukan analisis data secara objektif di laboratorium.","Walaupun demikian, satu kalipun peserta tidak diperkenankan membawa ijasah fotokopi tanpa legalisir.","Sebanyak dua puluh lima atlit mengikuti tahap diagnosa kebugaran sebelum bertanding di tingkat antarkota."],"kunci":0,"tips":"Cek 4 kata sekaligus: 'apa pun' (dipisah), 'risiko' (i), 'analisis' (-is), 'objektif' (j).","pembahasan":"Pilihan kunci baku 100%: 'apa pun' (dipisah karena bukan konjungsi padu), 'risiko', 'analisis', 'objektif'. Pengecoh salah: • empat kesalahan; • 'resiko'; • 'satu kali pun' dipisah, 'ijazah', 'legalisasi'; • 'atlet', 'diagnosis'.","sumberReferensi":"EYD Edisi V & KBBI VI, Badan Bahasa","catatanBuku":{"konsep":"Checklist Kata Baku Langganan PBM","kenapaBenar":"apa pun, risiko, analisis, objektif, ijazah, legalisasi, atlet, diagnosis.","ringkasan":"Partikel 'pun' dipisah kecuali konjungsi padu."},"analisisOpsi":["BENAR — apa pun, risiko, analisis, objektif, ijazah, legalisasi, atlet, diagnosis.","Pengecoh — empat kesalahan","Pengecoh — 'resiko'","Pengecoh — 'satu kali pun' dipisah, 'ijazah', 'legalisasi'","Pengecoh — 'atlet', 'diagnosis'"]},{"id":"V14-SNBT-PK-01","templateId":"v14-snbt-PK-01","subtes":"PK","aspek":"Data Sufficiency (Kecukupan Data)","topik":"Kecukupan Data: Nilai Bilangan Bulat x (DOK 4)","kesulitan":"Sulit","soal":"Jika x adalah bilangan bulat, berapakah nilai x?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x² − 5x + 6 = 0\n(2) 2x − 5 > 0","opsi":["DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan saja tidak cukup","Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup","Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup","Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan"],"kunci":0,"tips":"Uji (1) sendiri: (x−2)(x−3)=0 → ada 2 nilai (belum tunggal). Uji (2) sendiri: x > 2,5 → tak hingga bilangan bulat. Gabungkan!","pembahasan":"Dari (1): x ∈ {2, 3} (tidak cukup karena belum unik). Dari (2): x > 2,5 → x ∈ {3, 4, 5, ...} (tidak cukup). Gabungan (1) & (2): satu-satunya irisan adalah x = 3 (CUKUP bersama-sama → A pada urutan ini).","sumberReferensi":"Kerangka Asesmen SNPMB — Pengetahuan Kuantitatif (DS)","catatanBuku":{"konsep":"Data Sufficiency: Irisan Himpunan Solusi","kenapaBenar":"{2,3} ∩ {x > 2,5} = {3} (tunggal/unik).","ringkasan":"Nilai unik = CUKUP; lebih dari 1 nilai = BELUM CUKUP."}},{"id":"V14-SNBT-PK-02","templateId":"v14-snbt-PK-02","subtes":"PK","aspek":"Fungsi Komposisi & Invers","topik":"Komposisi & Invers Fungsi Linear (DOK 3)","kesulitan":"Sedang","soal":"Diketahui f(x) = 2x − 3 dan g(x) = x + 4. Jika (f ∘ g)⁻¹(k) = 5, maka nilai k adalah...","opsi":["15","11","17","13","7"],"kunci":0,"tips":"Gunakan sifat invers tanpa repot mencari rumus inversnya: h⁻¹(k) = 5 ⇔ k = h(5) = f(g(5))!","pembahasan":"Langkah 1: (f ∘ g)⁻¹(k) = 5 ekuivalen dengan k = (f ∘ g)(5) = f(g(5)). Langkah 2: g(5) = 5 + 4 = 9. Langkah 3: f(9) = 2(9) − 3 = 18 − 3 = 15. Pengecoh salah: • menghitung g(f(5)) = 7+4=11; • 2(9)−1; • 2(5)+3; • hanya f(5).","sumberReferensi":"Kerangka Asesmen SNPMB — Pengetahuan Kuantitatif","catatanBuku":{"konsep":"Trik Cepat Invers Komposisi","kenapaBenar":"(f∘g)⁻¹(k) = a ⇔ k = f(g(a)).","ringkasan":"g(5)=9 → f(9)=15."},"analisisOpsi":["BENAR — (f∘g)⁻¹(k) = a ⇔ k = f(g(a)).","Pengecoh — menghitung g(f(5)) = 7+4=11","Pengecoh — 2(9)−1","Pengecoh — 2(5)+3","Pengecoh — hanya f(5)"]},{"id":"V14-SNBT-PK-03","templateId":"v14-snbt-PK-03","subtes":"PK","aspek":"Geometri SVG — Luas Daerah Diarsir","topik":"Persegi Dikurangi Seperempat Lingkaran (DOK 3)","kesulitan":"Sulit","soal":"Perhatikan gambar persegi berukuran sisi 14 cm dengan seperempat lingkaran berjari-jari 14 cm di sudut kiri bawah (π = 22/7). Jika P adalah luas daerah yang diarsir biru dan Q = 45 cm², hubungan yang tepat antara P dan Q adalah...","svg":"<svg viewBox='0 0 180 150' xmlns='http://www.w3.org/2000/svg' style='width:210px;background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;'><rect x='35' y='18' width='100' height='100' fill='#93c5fd' stroke='#1d4ed8' stroke-width='2.5'/><path d='M35,118 L135,118 A100,100 0 0,0 35,18 Z' fill='#ffffff' stroke='#1d4ed8' stroke-width='2'/><text x='85' y='136' font-size='12' font-weight='bold' text-anchor='middle' fill='#0f172a'>s = 14 cm</text></svg>","opsi":["P < Q","P > Q","P = Q","P = Q − 10","Informasi tidak cukup untuk menentukan hubungan P dan Q"],"kunci":0,"tips":"Luas arsir P = Luas persegi − ¼ Luas lingkaran = 14² − ¼ × (22/7) × 14².","pembahasan":"Langkah 1: Luas persegi = 14 × 14 = 196 cm². Langkah 2: Luas ¼ lingkaran = ¼ × (22/7) × 196 = ¼ × 616 = 154 cm². Langkah 3: P = 196 − 154 = 42 cm². Karena Q = 45 cm², maka 42 < 45 (P < Q). Pengecoh • salah karena P = Q − 3.","sumberReferensi":"Kerangka Asesmen SNPMB — PK Geometri & Perbandingan P vs Q","catatanBuku":{"konsep":"Luas Daerah Diarsir (Komplemen)","kenapaBenar":"P = 196 − 154 = 42 cm² < Q (45 cm²).","ringkasan":"L_arsir = L_luar − L_dalam."}},{"id":"V14-SNBT-LBI-01","templateId":"v14-snbt-lbi-01","subtes":"LBI","aspek":"Literasi Data & Inferensi","topik":"Jebakan Persentase vs Jumlah Absolut (DOK 4)","kesulitan":"Sulit","soal":"Bacalah paragraf berikut:\n'Sepanjang tahun 2025, Kabupaten Maju mencatat kenaikan jumlah pengunjung perpustakaan daerah sebesar 40%, dari 5.000 menjadi 7.000 orang. Pada periode yang sama, Kota Sentosa hanya mencatat kenaikan sebesar 15%, namun jumlah pengunjungnya meningkat dari 40.000 menjadi 46.000 orang. Kedua daerah sama-sama meluncurkan layanan peminjaman buku daring pada awal tahun. Meskipun demikian, sebagian besar pengunjung baru di Kabupaten Maju berasal dari kunjungan rombongan sekolah dasar, sedangkan di Kota Sentosa didominasi mahasiswa.'\nManakah inferensi yang PALING TEPAT berdasarkan teks tersebut?","opsi":["Meskipun laju pertumbuhan persentase Kabupaten Maju lebih tinggi, tambahan jumlah pengunjung absolut di Kota Sentosa tiga kali lebih besar","Layanan peminjaman buku daring di Kota Sentosa kurang berhasil dibandingkan Kabupaten Maju karena persentase kenaikannya lebih kecil","Seluruh pengunjung perpustakaan di Kabupaten Maju pada tahun 2025 merupakan siswa sekolah dasar","Jumlah mahasiswa di Kota Sentosa pada tahun 2025 tepat berjumlah 46.000 orang","Kabupaten Maju akan melampaui total pengunjung Kota Sentosa dalam waktu dua tahun ke depan"],"kunci":0,"tips":"Hitung tambahan absolut: Kab. Maju = 7.000 − 5.000 = 2.000; Kota Sentosa = 46.000 − 40.000 = 6.000 (3× lipat!).","pembahasan":"Langkah 1: Tambahan absolut Kab. Maju = 2.000 orang (+40%). Langkah 2: Tambahan absolut Kota Sentosa = 6.000 orang (+15%). Rasio 6.000 ÷ 2.000 = 3 kali lebih besar. Pengecoh salah: • terjebak bias persentase; • kata ekstrem 'seluruh' (teks: sebagian besar pengunjung baru); • 46.000 adalah total semua pengunjung; • proyeksi tidak didukung.","sumberReferensi":"OECD PISA Reading Framework & SNPMB LBI","catatanBuku":{"konsep":"Inferensi Dua Indikator (% vs Absolut)","kenapaBenar":"Persentase besar dari basis kecil bisa lebih sedikit secara absolut.","ringkasan":"Sentosa (+6.000) = 3 × Maju (+2.000)."},"analisisOpsi":["BENAR — Persentase besar dari basis kecil bisa lebih sedikit secara absolut.","Pengecoh — terjebak bias persentase","Pengecoh — kata ekstrem 'seluruh' (teks: sebagian besar pengunjung baru)","Pengecoh — 46","Pengecoh — proyeksi tidak didukung"]},{"id":"V14-SNBT-LBI-02","templateId":"v14-snbt-lbi-02","subtes":"LBI","aspek":"Evaluasi Klaim Teks Informasi","topik":"Fakta, Opini & Sikap Penulis (DOK 3)","kesulitan":"Sedang","soal":"Bacalah kutipan berikut:\n'(1) Pemanfaatan panel surya atap di sektor rumah tangga Indonesia tumbuh rata-rata 28% per tahun sejak 2022. (2) Penurunan harga modul fotovoltaik global membuat biaya investasi awal semakin terjangkau. (3) Namun, tanpa skema insentif ekspor listrik yang menarik dan kepastian regulasi jangka panjang, adopsi massal di kalangan menengah dikhawatirkan berjalan lambat. (4) Oleh karena itu, penyelarasan kebijakan tarif menjadi langkah strategis yang layak segera dipertimbangkan.'\nPernyataan yang tepat mengenai struktur fakta dan opini dalam paragraf tersebut adalah...","opsi":["Kalimat (1) merupakan fakta kuantitatif, sedangkan kalimat (3) dan (4) memuat prediksi serta rekomendasi penulis","Seluruh kalimat dalam paragraf merupakan fakta objektif karena membahas teknologi energi terbarukan","Kalimat (4) merupakan fakta historis yang telah terbukti menurunkan tarif listrik nasional","Penulis menolak sepenuhnya pengembangan panel surya atap karena biaya investasinya tidak mungkin turun","Kalimat (2) bertentangan langsung dengan data pertumbuhan pada kalimat (1)"],"kunci":0,"tips":"Cari angka/data terverifikasi (fakta) vs penanda sikap 'dikhawatirkan', 'layak dipertimbangkan' (opini/rekomendasi).","pembahasan":"Kalimat (1) memuat data terukur (28% per tahun sejak 2022). Kalimat (3) memuat kekhawatiran/prediksi ('dikhawatirkan'), dan kalimat (4) memuat rekomendasi normatif ('layak segera dipertimbangkan'). Pengecoh • –• menyalahi isi eksplisit teks.","sumberReferensi":"Kerangka Asesmen SNPMB — LBI","catatanBuku":{"konsep":"Distingsi Fakta vs Prediksi/Rekomendasi","kenapaBenar":"Penanda modalitas ('dikhawatirkan', 'layak') menandai opini analitis.","ringkasan":"Angka historis = fakta | 'layak/sebaiknya' = opini."}},{"id":"V14-SNBT-LBI-03","templateId":"v14-snbt-lbi-03","subtes":"LBI","aspek":"Literasi Grafik Ganda SVG","topik":"Perbandingan Rasio & Total dari Grafik (DOK 3)","kesulitan":"Sulit","soal":"Grafik di bawah menunjukkan total produksi sampah harian (ton) dan persentase yang berhasil didaur ulang di dua kota. Selisih jumlah sampah yang BERHASIL DIDAUR ULANG per hari antara Kota B dan Kota A adalah...","svg":"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:340px;background:#f0fdf4;border-radius:12px;border:1.5px solid #cbd5e1;'><text x='150' y='17' font-size='10.5' font-weight='bold' text-anchor='middle' fill='#14532d'>PRODUKSI &amp; DAUR ULANG SAMPAH/HARI</text><rect x='34' y='30' width='102' height='74' rx='8' fill='#ffffff' stroke='#16a34a' stroke-width='2'/><text x='85' y='49' font-size='11' font-weight='bold' text-anchor='middle' fill='#166534'>KOTA A</text><text x='85' y='70' font-size='11' text-anchor='middle'>Total: 200 ton</text><text x='85' y='89' font-size='11' font-weight='bold' text-anchor='middle' fill='#1d4ed8'>Daur ulang: 30%</text><rect x='164' y='30' width='102' height='74' rx='8' fill='#ffffff' stroke='#0284c7' stroke-width='2'/><text x='215' y='49' font-size='11' font-weight='bold' text-anchor='middle' fill='#0369a1'>KOTA B</text><text x='215' y='70' font-size='11' text-anchor='middle'>Total: 500 ton</text><text x='215' y='89' font-size='11' font-weight='bold' text-anchor='middle' fill='#1d4ed8'>Daur ulang: 18%</text></svg>","opsi":["30 ton","12 ton","60 ton","90 ton","300 ton"],"kunci":0,"tips":"Jangan mengurangkan 30% − 18%! Hitung ton masing-masing kota dulu.","pembahasan":"Kota A = 30% × 200 = 60 ton. Kota B = 18% × 500 = 90 ton. Selisih = 90 − 60 = 30 ton. Pengecoh salah: • 30−18; • hanya Kota A; • hanya Kota B; • selisih total sampah 500−200.","sumberReferensi":"Kerangka Asesmen SNPMB — LBI Literasi Data","catatanBuku":{"konsep":"Selisih Nilai Absolut dari Dua Persentase","kenapaBenar":"18% × 500 (90) − 30% × 200 (60) = 30 ton.","ringkasan":"Beda basis → wajib konversi ke satuan asli."},"analisisOpsi":["BENAR — 18% × 500 (90) − 30% × 200 (60) = 30 ton.","Pengecoh — 30−18","Pengecoh — hanya Kota A","Pengecoh — hanya Kota B","Pengecoh — selisih total sampah 500−200"]},{"id":"V14-SNBT-LBE-01","templateId":"v14-snbt-lbe-01","subtes":"LBE","aspek":"Academic Reading - Inference","topik":"Inference & Nuanced Academic Claim (DOK 3)","kesulitan":"Sulit","soal":"Read the passage:\n'Urban tree canopies are widely praised for lowering street-level temperatures by shading asphalt and releasing moisture through transpiration. However, a recent longitudinal study of four coastal cities revealed that planting dense rows of fast-growing, non-native trees along narrow, congested avenues can inadvertently trap vehicle exhaust at pedestrian height. Researchers therefore caution that municipal greening programs should match tree species and spacing to local street geometry rather than maximizing canopy coverage alone.'\nWhat can be most reasonably inferred from the passage?","opsi":["Increasing the number of urban trees without considering road layout may worsen localized air quality for pedestrians","Non-native tree species are completely incapable of reducing street-level heat in coastal cities","Municipal governments should halt all urban tree-planting initiatives until electric vehicles replace combustion engines","Wide boulevards always experience worse exhaust trapping than narrow, congested avenues","The longitudinal study concluded that shading asphalt has no measurable cooling benefit"],"kunci":0,"tips":"Perhatikan kontras 'inadvertently trap vehicle exhaust at pedestrian height' & rekomendasi 'match tree species and spacing to local street geometry'.","pembahasan":"Teks menyiratkan bahwa penanaman pohon secara masif tanpa mempertimbangkan geometri jalan/jarak tanam dapat menjebak polusi kendaraan di ketinggian pejalan kaki (Pilihan kunci). Pengecoh pengecoh lainnya ,• mengandung kata ekstrem ('completely', 'halt all', 'always', 'no measurable') yang bertentangan dengan nada hati-hati teks.","sumberReferensi":"ETS Academic Reading Framework & SNPMB LBE","catatanBuku":{"konsep":"LBE Inference (Avoid Extreme Modifiers)","kenapaBenar":"Pilihan kunci menangkap risiko kontekstual tanpa menggeneralisasi berlebihan.","ringkasan":"Eliminasi: completely, always, halt all, no measurable."},"analisisOpsi":["BENAR — Pilihan kunci menangkap risiko kontekstual tanpa menggeneralisasi berlebihan.","Pengecoh — ,(C),(D),(E) mengandung kata ekstrem ('completely', 'halt all', 'always', 'no measurable') yang bertentangan dengan nada hati-hati teks","Pengecoh — ,(D),(E) mengandung kata ekstrem ('completely', 'halt all', 'always', 'no measurable') yang bertentangan dengan nada hati-hati teks","Pengecoh — ,(E) mengandung kata ekstrem ('completely', 'halt all', 'always', 'no measurable') yang bertentangan dengan nada hati-hati teks","Pengecoh — mengandung kata ekstrem ('completely', 'halt all', 'always', 'no measurable') yang bertentangan dengan nada hati-hati teks"]},{"id":"V14-SNBT-LBE-02","templateId":"v14-snbt-lbe-02","subtes":"LBE","aspek":"Academic Reading - Vocabulary in Context","topik":"Polysemous Word in Academic Context (DOK 3)","kesulitan":"Sedang","soal":"Read the excerpt:\n'Although early prototypes of sodium-ion batteries were dismissed due to their modest energy density, recent breakthroughs in cathode chemistry have tempered skepticism among automakers. Because sodium is far more abundant than lithium, analysts view the technology as a pragmatic complement for affordable city vehicles.'\nThe word 'tempered' in the first sentence is closest in meaning to...","opsi":["moderated","heated","angered","eliminated","ignored"],"kunci":0,"tips":"Secara kamus umum 'temper' bisa berarti marah/memanaskan logam, tetapi diikuti 'skepticism' artinya melunakkan/mengurangi kadar keraguan.","pembahasan":"'Tempered skepticism' berarti melunakkan/meredakan/mengurangi sikap skeptis ('moderated'). Pengecoh • makna metalurgi; • makna emosi 'bad temper'; • 'eliminated' terlalu kuat; • tidak sesuai hubungan sebab-akibat.","sumberReferensi":"ETS Academic Reading Framework & SNPMB LBE","catatanBuku":{"konsep":"Vocabulary in Context (Secondary Meaning)","kenapaBenar":"temper (v.) + negative noun = soften / moderate / reduce.","ringkasan":"tempered skepticism = moderated doubt."},"analisisOpsi":["BENAR — temper (v.) + negative noun = soften / moderate / reduce.","Pengecoh — makna metalurgi","Pengecoh — makna emosi 'bad temper'","Pengecoh — 'eliminated' terlalu kuat","Pengecoh — tidak sesuai hubungan sebab-akibat"]},{"id":"V14-SNBT-LBE-03","templateId":"v14-snbt-lbe-03","subtes":"LBE","aspek":"Academic Reading - Attitude & EXCEPT","topik":"Author's Tone / Unstated Detail (DOK 3)","kesulitan":"Sulit","soal":"Read the passage:\n'Interleaved practice—mixing distinct problem types within a single study session—often feels more frustrating to students than blocked practice, where one skill is drilled repeatedly. Consequently, learners frequently misinterpret this short-term struggle as evidence that interleaving is ineffective. Yet randomized classroom trials consistently demonstrate that interleaved learners outperform blocked learners on delayed cumulative exams, largely because mixing problems trains students to select the appropriate strategy rather than mechanically applying the most recent formula.'\nAll of the following are supported by the passage EXCEPT...","opsi":["Students typically report higher immediate confidence during interleaved sessions than during blocked sessions","Blocked practice focuses on repeating one type of skill before moving to another","Short-term difficulty can mislead learners about how much they are actually retaining","Interleaving strengthens a learner's ability to identify which solution strategy fits a problem","Benefits of interleaving are consistently observed on delayed cumulative assessments"],"kunci":0,"tips":"Cari opsi yang BERLAWANAN dengan kalimat 1 ('more frustrating to students than blocked practice').","pembahasan":"Teks menyatakan interleaving terasa lebih membuat frustrasi dalam jangka pendek sehingga siswa keliru mengiranya tidak efektif — jadi Pilihan kunci (kepercayaan diri langsung lebih tinggi) TIDAK didukung/bertentangan. Opsi • –• semuanya diparafrasakan akurat dari teks.","sumberReferensi":"Rohrer et al. (2020) & SNPMB LBE Academic Reading","catatanBuku":{"konsep":"LBE Negative Factual (EXCEPT)","kenapaBenar":"Interleaving = terasa lebih sulit saat latihan, lebih unggul saat ujian kumulatif.","ringkasan":"Bandingkan tiap opsi; cari yang membalik fakta teks."}},{"id":"V14-SNBT-PM-01","templateId":"v14-snbt-pm-01","subtes":"PM","aspek":"Penalaran Matematika - Tarif Progresif","topik":"Pemodelan Tarif Air Progresif 3 Blok (DOK 3)","kesulitan":"Sedang","soal":"PDAM menetapkan tarif air bulanan progresif sebagai berikut: 10 m³ pertama Rp3.000/m³, 10 m³ berikutnya (11–20 m³) Rp4.500/m³, dan pemakaian di atas 20 m³ sebesar Rp6.500/m³, ditambah biaya abonemen tetap Rp15.000/bulan. Jika tagihan bulan ini sebesar Rp122.500, total volume air yang digunakan keluarga tersebut adalah...","opsi":["25 m³","20 m³","24 m³","26 m³","28 m³"],"kunci":0,"tips":"Kurangkan abonemen dulu (122.500 − 15.000 = 107.500), lalu habiskan blok 1 (30.000) dan blok 2 (45.000).","pembahasan":"Langkah 1: Biaya pemakaian = 122.500 − 15.000 = Rp107.500. Langkah 2: Blok 1 (10 m³) = Rp30.000; Blok 2 (10 m³) = Rp45.000; subtotal 20 m³ = Rp75.000. Langkah 3: Sisa biaya = 107.500 − 75.000 = Rp32.500 → volume blok 3 = 32.500 ÷ 6.500 = 5 m³. Total = 20 + 5 = 25 m³.","sumberReferensi":"OECD PISA Mathematics Framework & SNPMB PM","catatanBuku":{"konsep":"Tarif Progresif Invers (Cari Volume)","kenapaBenar":"Abonemen + Blok 1 + Blok 2 = 90.000; sisa 32.500 ÷ 6.500 = 5 m³.","ringkasan":"10 + 10 + 5 = 25 m³."}},{"id":"V14-SNBT-PM-02","templateId":"v14-snbt-pm-02","subtes":"PM","aspek":"Penalaran Matematika - Rata-Rata Gabungan","topik":"Perubahan Rata-Rata & Nilai Tambahan (DOK 3)","kesulitan":"Sulit","soal":"Rata-rata nilai ujian 24 siswa di Kelas A adalah 76. Setelah 6 siswa susulan ikut ujian, rata-rata seluruh kelas naik menjadi 78. Jika nilai terendah di antara 6 siswa susulan adalah 80 dan semua nilainya bilangan bulat (maksimal 100), berapakah nilai rata-rata keenam siswa susulan tersebut?","opsi":["86","84","88","82","85"],"kunci":0,"tips":"Trik jungkat-jungkit: 24 siswa naik +2 poin (+48 total), yang harus 'disumbangkan' oleh 6 siswa susulan → +48 ÷ 6 = +8 di atas rata-rata baru 78!","pembahasan":"Langkah 1: Jumlah nilai awal = 24 × 76 = 1.824. Langkah 2: Jumlah nilai baru = 30 × 78 = 2.340. Langkah 3: Jumlah 6 siswa susulan = 2.340 − 1.824 = 516 → rata-rata = 516 ÷ 6 = 86. Pengecoh: • 78+6; • 80+8; • 76+6; • salah bagi.","sumberReferensi":"Kerangka Asesmen SNPMB — Penalaran Matematika","catatanBuku":{"konsep":"Trik Keseimbangan Rata-Rata Gabungan","kenapaBenar":"x̄_baru + (n₁ × Δx̄) / n₂ = 78 + (24×2)/6 = 86.","ringkasan":"516 ÷ 6 = 86."},"analisisOpsi":["BENAR — x̄_baru + (n₁ × Δx̄) / n₂ = 78 + (24×2)/6 = 86.","Pengecoh — 78+6","Pengecoh — 80+8","Pengecoh — 76+6","Pengecoh — salah bagi"]},{"id":"V14-SNBT-PM-03","templateId":"v14-snbt-pm-03","subtes":"PM","aspek":"Penalaran Matematika - Debit Dua Pipa","topik":"Pengisian Tangki dengan Pipa Masuk & Kuras (DOK 4)","kesulitan":"Sulit","soal":"Sebuah tangki berkapasitas 360 liter kosong. Pipa A dapat mengisi penuh tangki dalam 12 menit, Pipa B dapat mengisi penuh dalam 18 menit, sedangkan katup C di dasar tangki dapat menguras penuh tangki dalam 36 menit. Jika Pipa A, Pipa B, dan katup C dibuka bersamaan, berapa menit waktu yang diperlukan agar tangki terisi tepat 2/3 bagian?","opsi":["6 menit","9 menit","4 menit","8 menit","12 menit"],"kunci":0,"tips":"Hitung debit (liter/menit): A = +30, B = +20, C = −10 → neto = +40 liter/menit. Target hanya 2/3 × 360 = 240 liter!","pembahasan":"Langkah 1: Debit A = 360/12 = 30 L/mnt; B = 360/18 = 20 L/mnt; C = −360/36 = −10 L/mnt. Langkah 2: Debit neto = 30 + 20 − 10 = 40 L/mnt. Langkah 3: Target volume = 2/3 × 360 = 240 liter → waktu = 240 ÷ 40 = 6 menit. Pengecoh salah: • lupa faktor 2/3 (penuh = 9 mnt); • menambah katup C (+60 L/mnt); • ,• salah pecahan.","sumberReferensi":"OECD PISA Mathematics Framework & SNPMB PM","catatanBuku":{"konsep":"Debit Gabungan (Masuk − Keluar)","kenapaBenar":"Selalu cek apakah soal menanyakan penuh (1) atau sebagian (2/3).","ringkasan":"Neto 40 L/mnt; 240 ÷ 40 = 6 menit."},"analisisOpsi":["BENAR — Selalu cek apakah soal menanyakan penuh (1) atau sebagian (2/3).","Pengecoh — lupa faktor 2/3 (penuh = 9 mnt)","Pengecoh — menambah katup C (+60 L/mnt)","Pengecoh — ,(E) salah pecahan","Pengecoh — salah pecahan"]}];

  // 1. Inject static questions (idempotent, deduplicated by id)
  if (typeof STATIC_QUESTIONS !== "undefined" && Array.isArray(STATIC_QUESTIONS)) {
    const existing = new Set(STATIC_QUESTIONS.map(q => q.id));
    V14_STAN_QUESTIONS.forEach(q => { if (!existing.has(q.id)) STATIC_QUESTIONS.push(q); });
  }
  if (typeof SNBT_QUESTIONS !== "undefined" && Array.isArray(SNBT_QUESTIONS)) {
    const existing = new Set(SNBT_QUESTIONS.map(q => q.id));
    V14_SNBT_QUESTIONS.forEach(q => { if (!existing.has(q.id)) SNBT_QUESTIONS.push(q); });
  }

  const V14_DIFF_META = {
    EASY: {
      label: "🟢 Easy (Dasar Ujian Asli)",
      cls: "diff-badge-easy",
      kesulitan: "Mudah",
      desc: "DOK 2 / C2–C3 • Batas bawah ujian asli (1–2 langkah analisis)"
    },
    MEDIUM: {
      label: "🟡 Medium (Standar Ujian Riil)",
      cls: "diff-badge-medium",
      kesulitan: "Sedang",
      desc: "DOK 2–3 / C3–C4 • Setara CAT BKN SKD & UTBK-SNBT (2–3 langkah)"
    },
    HARD: {
      label: "🔴 Hard (HOTS+ Seleksi Ketat)",
      cls: "diff-badge-hard",
      kesulitan: "Sulit",
      desc: "DOK 3–4 / C4–C6 • Multi-hop, lintas konsep & pengecoh near-miss"
    }
  };

  function normDiff(raw) {
    const u = String(raw || "MEDIUM").toUpperCase();
    if (u === "EASY" || u === "MUDAH") return "EASY";
    if (u === "HARD" || u === "SULIT" || u === "HOTS") return "HARD";
    return "MEDIUM";
  }

  function diffToKesulitan(d) {
    const nd = normDiff(d);
    return nd === "HARD" ? "Sulit" : (nd === "EASY" ? "Mudah" : "Sedang");
  }

  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function fmtRp(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
  function shuffle(arr) {
    return (window.ABB_V13_ENGINE && window.ABB_V13_ENGINE.durstenfeldShuffle)
      ? window.ABB_V13_ENGINE.durstenfeldShuffle(arr)
      : arr.slice().sort(() => Math.random() - 0.5);
  }
  let _v14Uid = 0;
  function mkId(p) { _v14Uid += 1; return `${p}-${Date.now().toString(36)}-${_v14Uid.toString(36)}`; }

  function mkOpts(correct, dists) {
    const seen = new Set([String(correct).trim().toLowerCase()]);
    const pool = [];
    for (const d of shuffle(dists)) {
      const s = String(d).trim();
      if (s && !seen.has(s.toLowerCase())) { seen.add(s.toLowerCase()); pool.push(s); }
      if (pool.length === 4) break;
    }
    const labels = shuffle([String(correct).trim()].concat(pool));
    const keys = ["A", "B", "C", "D", "E"];
    return { options: labels.map((l, i) => ({ key: keys[i], label: l })), answerIndex: labels.indexOf(String(correct).trim()) };
  }

  function mkNumOpts(ans, fmt, hints, floor) {
    const f = fmt || (v => String(v));
    const minV = typeof floor === "number" ? floor : -Infinity;
    const set = new Set([ans]);
    (hints || []).forEach(h => { if (Number.isFinite(h) && h >= minV) set.add(h); });
    let g = 0;
    while (set.size < 5 && g < 80) {
      g += 1;
      const cand = ans + rand(1, Math.max(3, Math.round(Math.abs(ans) * 0.2))) * (Math.random() < 0.5 ? -1 : 1);
      if (cand >= minV) set.add(cand);
    }
    const vals = shuffle(Array.from(set).slice(0, 5));
    const keys = ["A", "B", "C", "D", "E"];
    return { options: vals.map((v, i) => ({ key: keys[i], label: f(v) })), answerIndex: vals.indexOf(ans) };
  }

  function mkTkp(pairs) {
    const sh = shuffle(pairs);
    const keys = ["A", "B", "C", "D", "E"];
    const options = sh.map((p, i) => ({ key: keys[i], label: p.label, score: p.score }));
    return { options, answerIndex: options.findIndex(o => o.score === 5), scoringType: "tkp_1_5" };
  }

  function mkGenItem(cfg) {
    const d = normDiff(cfg.difficulty || "HARD");
    return {
      id: mkId("v14-" + cfg.mode),
      mode: cfg.mode,
      kelas: null,
      fase: null,
      mapel: cfg.displaySubject || cfg.mapel,
      subtes: cfg.displaySubject || cfg.mapel,
      tipe: cfg.svg ? "visual" : "text",
      difficulty: d,
      kesulitan: diffToKesulitan(d),
      templateId: cfg.templateId,
      topik: cfg.topik + ` [${d}]`,
      question: cfg.question,
      ttsText: cfg.question,
      svg: cfg.svg || null,
      options: cfg.options,
      answerIndex: cfg.answerIndex,
      scoringType: cfg.scoringType || "binary",
      tip: cfg.tip,
      catatanBuku: {
        konsep: cfg.topik,
        kenapaBenar: cfg.kenapaBenar,
        ringkasan: cfg.ringkasan
      },
      isGenerated: true,
      isV14Tiered: true
    };
  }

  function svgBox(w, h, bg, body) {
    return `<svg viewBox='0 0 ${w} ${h}' xmlns='http://www.w3.org/2000/svg' role='img' style='width:100%;max-width:390px;height:auto;display:block;margin:0 auto;background:${bg};border-radius:12px;border:1.5px solid #cbd5e1;'>${body}</svg>`;
  }

  function caesar(word, sh) {
    return word.toUpperCase().replace(/[A-Z]/g, c => String.fromCharCode(((c.charCodeAt(0) - 65 + sh + 26) % 26) + 65));
  }

  // 2. Multi-step MEDIUM/HARD generator templates for STAN & SNBT
  const TIERED_HANDLERS = {
    pknstan: {
      "TWK": {
        text: [
          (diff, disp) => {
            const cases = [
              {
                q: "Sebuah Peraturan Daerah mengatur pungutan retribusi baru yang dinilai melampaui ketentuan UU HKPD sekaligus bertentangan dengan Pasal 33 UUD 1945. Jalur pengujian materiil yang tepat sesuai sistem peradilan Indonesia adalah...",
                ans: "Mengajukan hak uji materiil ke Mahkamah Agung dengan batu uji UU HKPD karena objeknya peraturan di bawah undang-undang",
                dist: [
                  "Mengajukan uji materiil langsung ke Mahkamah Konstitusi dengan batu uji Pasal 33 UUD NRI Tahun 1945",
                  "Mengajukan sengketa kewenangan lembaga negara ke Mahkamah Konstitusi terhadap DPRD setempat",
                  "Meminta Badan Pemeriksa Keuangan membatalkan Perda melalui Laporan Hasil Pemeriksaan kepatuhan",
                  "Mengajukan gugatan ke Komisi Yudisial agar membatalkan keberlakuan Perda tersebut secara nasional"
                ],
                why: "Pasal 24A(1) UUD 1945: peraturan di bawah UU (termasuk Perda) diuji oleh MA terhadap UU. MK hanya menguji UU terhadap UUD (Pasal 24C).",
                ring: "Perda vs UU → MA | UU vs UUD → MK."
              },
              {
                q: "Dalam penyusunan APBN, kementerian teknis mengusulkan dana cadangan khusus yang tidak dicantumkan rinciannya dalam dokumen anggaran agar fleksibel dipakai sewaktu-waktu. Usulan tersebut paling langsung bertentangan dengan asas UU No. 17 Tahun 2003, yaitu...",
                ans: "Asas spesialitas dan transparansi, karena setiap kredit anggaran wajib ditetapkan secara jelas jenis, jumlah, dan peruntukannya",
                dist: [
                  "Asas kesatuan mata uang, karena belanja negara harus seluruhnya dalam bentuk mata uang asing stabil",
                  "Asas dekonsentrasi, karena dana cadangan hanya boleh dikelola oleh pemerintah desa secara otonom",
                  "Asas retroaktif, karena anggaran tahun berjalan wajib berlaku surut untuk menutup utang lima tahun lalu",
                  "Asas moneter independen, karena penetapan pos belanja kementerian merupakan kewenangan Bank Indonesia"
                ],
                why: "Asas spesialitas mewajibkan setiap alokasi anggaran ditentukan jelas peruntukannya (tidak boleh pos gelap tanpa rincian).",
                ring: "Asas spesialitas = peruntukan anggaran jelas & terukur."
              },
              {
                q: "Ketika DPR menolak Rancangan APBN yang diajukan Presiden untuk tahun anggaran mendatang, sementara pelayanan publik dan pembayaran gaji ASN harus terus berjalan pada 1 Januari, langkah konstitusional sesuai Pasal 23 ayat (3) UUD 1945 adalah...",
                ans: "Pemerintah menjalankan APBN tahun yang lalu sebagai dasar pengeluaran negara sementara waktu",
                dist: [
                  "Presiden membubarkan DPR dan menetapkan RAPBN baru melalui Keputusan Presiden",
                  "Menteri Keuangan menghentikan seluruh belanja pegawai hingga tercapai kompromi politik baru",
                  "Mahkamah Agung mengambil alih fungsi pengesahan anggaran melalui penetapan yudisial",
                  "Bank Indonesia mencetak uang baru tanpa persetujuan legislatif untuk menutup seluruh belanja"
                ],
                why: "Pasal 23 ayat (3) UUD 1945 menjamin keberlanjutan negara dengan menjalankan APBN tahun lalu jika RAPBN tidak disetujui DPR.",
                ring: "RAPBN ditolak DPR → jalankan APBN tahun lalu (Pasal 23 ayat 3)."
              }
            ];
            const c = pick(cases);
            const o = mkOpts(c.ans, c.dist);
            return mkGenItem({
              mode: "pknstan", mapel: "TWK", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_twk_case", topik: "TWK — Studi Kasus Konstitusi & APBN",
              question: c.q, options: o.options, answerIndex: o.answerIndex,
              tip: "Identifikasi objek hukum & kewenangan lembaga negara pada UUD 1945.",
              kenapaBenar: c.why, ringkasan: c.ring
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const rows = [
              { obj: "UU vs UUD 1945", ans: "Mahkamah Konstitusi (MK)" },
              { obj: "Perda vs UU", ans: "Mahkamah Agung (MA)" },
              { obj: "Audit LKPP (APBN)", ans: "Badan Pemeriksa Keuangan (BPK)" },
              { obj: "Stabilitas Nilai Rupiah", ans: "Bank Indonesia (Bank Sentral)" }
            ];
            const target = pick(rows);
            const svg = svgBox(320, 108, "#f8fafc",
              `<text x='160' y='18' font-size='10.5' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>MATRIKS KEWENANGAN KONSTITUSIONAL</text>` +
              `<rect x='18' y='34' width='128' height='50' rx='8' fill='#dbeafe' stroke='#1d4ed8' stroke-width='2'/><text x='82' y='63' font-size='10.5' font-weight='bold' text-anchor='middle'>${target.obj}</text>` +
              `<text x='160' y='64' font-size='18' font-weight='bold' text-anchor='middle'>→</text>` +
              `<rect x='174' y='34' width='128' height='50' rx='8' fill='#fef08a' stroke='#ca8a04' stroke-width='2'/><text x='238' y='63' font-size='11' font-weight='bold' text-anchor='middle'>[ Lembaga ? ]</text>`
            );
            const o = mkOpts(target.ans, rows.map(r => r.ans).concat(["Komisi Yudisial (KY)", "Dewan Pertimbangan Presiden"]));
            return mkGenItem({
              mode: "pknstan", mapel: "TWK", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_twk_v_lembaga", topik: "TWK — Matriks Lembaga Negara",
              question: `Berdasarkan skema kewenangan konstitusional di atas, lembaga yang berwenang menangani "${target.obj}" adalah...`,
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "Cermati objek sengketa/fungsi pada kotak kiri.",
              kenapaBenar: `Sesuai UUD NRI Tahun 1945, "${target.obj}" merupakan kewenangan ${target.ans}.`,
              ringkasan: `${target.obj} → ${target.ans}.`
            });
          }
        ]
      },
      "TIU": {
        text: [
          (diff, disp) => {
            const isHard = diff === "HARD";
            if (isHard) {
              // Deret 2 larik: geometri x2 + aritmetika bertingkat
              const a = rand(2, 5), b = rand(80, 110), d0 = rand(6, 10);
              const seq = [a, b, a * 2, b - d0, a * 4, b - d0 - (d0 + 2), a * 8, b - d0 - (d0 + 2) - (d0 + 4)];
              const ans1 = a * 16, ans2 = seq[7] - (d0 + 6);
              const ans = `${ans1}, ${ans2}`;
              const o = mkOpts(ans, [
                `${ans1}, ${seq[7] - (d0 + 4)}`,
                `${a * 12}, ${ans2}`,
                `${ans1}, ${ans2 - 2}`,
                `${ans1 + a}, ${ans2 + 2}`
              ]);
              return mkGenItem({
                mode: "pknstan", mapel: "TIU", displaySubject: disp, difficulty: diff,
                templateId: "v14_stan_tiu_2larik", topik: "TIU — Deret 2 Larik Campuran",
                question: `Tentukan dua suku berikutnya: ${seq.join(", ")}, ..., ...`,
                options: o.options, answerIndex: o.answerIndex,
                tip: "Pisahkan larik ganjil (×2) dan larik genap (beda bertingkat).",
                kenapaBenar: `Larik ganjil ×2 → ${seq[6]}×2=${ans1}. Larik genap −${d0}, −${d0+2}, −${d0+4}, −${d0+6} → ${seq[7]}−${d0+6}=${ans2}.`,
                ringkasan: `2 larik: ${ans}.`
              });
            }
            // Deret 2 tingkat
            const s = rand(3, 12), d1 = rand(2, 5), step = rand(2, 4);
            const seq = [s];
            for (let i = 0; i < 5; i++) seq.push(seq[i] + d1 + i * step);
            const ans = seq[5] + d1 + 5 * step;
            const o = mkNumOpts(ans, String, [ans - step, ans + step, ans - 2, ans + 2], 1);
            return mkGenItem({
              mode: "pknstan", mapel: "TIU", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_tiu_2tingkat", topik: "TIU — Deret Dua Tingkat",
              question: `Tentukan suku selanjutnya: ${seq.join(", ")}, ...`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Cari selisih tingkat pertama, lalu cek kenaikan tetapnya.",
              kenapaBenar: `Beda terakhir ${d1 + 4 * step}, naik +${step} menjadi +${d1 + 5 * step} → ${seq[5]} + ${d1 + 5 * step} = ${ans}.`,
              ringkasan: `U₇ = ${ans}.`
            });
          },
          (diff, disp) => {
            // Pekerja-waktu-proyek terhenti
            const sisaEfektif = pick([10, 12, 15, 20]);
            const mult = rand(2, 5);
            const pAwal = (sisaEfektif * mult) / pick([2, 3, 4, 5]);
            const p = Number.isInteger(pAwal) && pAwal >= 6 ? pAwal : 18;
            const henti = pick([4, 5, 6]);
            const jalan = rand(6, 10);
            const totalHari = jalan + henti + sisaEfektif;
            const exactAdd = (p * henti) / sisaEfektif;
            if (!Number.isInteger(exactAdd)) {
              // Fallback clean integer
              const o = mkNumOpts(6, v => `${v} orang`, [24, 4, 8, 9], 1);
              return mkGenItem({
                mode: "pknstan", mapel: "TIU", displaySubject: disp, difficulty: diff,
                templateId: "v14_stan_tiu_proyek", topik: "TIU — Proyek Terhenti",
                question: "Suatu proyek selesai oleh 18 pekerja dalam 30 hari. Setelah 10 hari bekerja, proyek terhenti 5 hari. Agar selesai tepat waktu, tambahan pekerja yang diperlukan adalah...",
                options: o.options, answerIndex: o.answerIndex,
                tip: "Tambahan = (P × t_henti) ÷ t_sisa_efektif.",
                kenapaBenar: "(18 × 5) ÷ (30 − 10 − 5) = 90 ÷ 15 = 6 orang.",
                ringkasan: "Tambahan = 6 orang."
              });
            }
            const o = mkNumOpts(exactAdd, v => `${v} orang`, [p + exactAdd, exactAdd + 2, Math.max(1, exactAdd - 2), exactAdd + 3], 1);
            return mkGenItem({
              mode: "pknstan", mapel: "TIU", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_tiu_proyek", topik: "TIU — Proyek Terhenti (Multi-Langkah)",
              question: `Suatu proyek direncanakan selesai oleh ${p} pekerja dalam ${totalHari} hari. Setelah berjalan ${jalan} hari, pekerjaan terhenti ${henti} hari. Agar selesai tepat waktu, banyak TAMBAHAN pekerja yang dibutuhkan adalah...`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Tambahan = (Pekerja awal × hari berhenti) ÷ sisa hari efektif.",
              kenapaBenar: `Sisa hari efektif = ${totalHari} − ${jalan} − ${henti} = ${sisaEfektif}. Tambahan = (${p} × ${henti}) ÷ ${sisaEfektif} = ${exactAdd} orang.`,
              ringkasan: `Tambahan = ${exactAdd} orang.`
            });
          },
          (diff, disp) => {
            // Silogisme 3 premis dengan kuantor sebagian + modus tollens
            const sets = [
              ["pegawai baru", "tim audit investigatif", "sertifikasi forensik", "gagal uji kepatuhan"],
              ["mahasiswa tingkat akhir", "asisten laboratorium", "pelatihan K3", "dilarang masuk ruang uji"],
              ["peserta magang", "divisi analisis data", "penguasaan SQL", "gagal evaluasi awal"]
            ];
            const [P, T, E, G] = pick(sets);
            const ans = `Sebagian ${P} tidak ${G}`;
            const o = mkOpts(ans, [
              `Semua ${P} memiliki ${E}`,
              `Sebagian ${P} pasti ${G}`,
              `Semua yang tidak ${G} adalah anggota ${T}`,
              `Tidak ada ${P} yang memiliki ${E}`
            ]);
            return mkGenItem({
              mode: "pknstan", mapel: "TIU", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_tiu_silog3", topik: "TIU — Silogisme 3 Premis & Kuantor",
              question: `(1) Semua anggota ${T} wajib memiliki ${E}.
(2) Sebagian ${P} adalah anggota ${T}.
(3) Tidak ada pemilik ${E} yang ${G}.
Simpulan yang PASTI BENAR adalah...`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Ikuti rantai dari premis 'sebagian': ∃P ∈ T → E → ~G.",
              kenapaBenar: `Sebagian ${P} masuk ${T}, sehingga memiliki ${E}, dan karenanya tidak ${G}.`,
              ringkasan: "∃P∈T, T→E, E→~G ⊢ ∃P(~G)."
            });
          }
        ],
        visual: [
          (diff, disp) => {
            // Figural SVG transformasi ganda: rotasi + jumlah titik + siklus warna isi
            const stepDeg = pick([45, 90, 135]);
            const startDeg = pick([0, 45, 90]);
            const fills = [
              { name: "biru solid", fill: "#2563eb", dash: "" },
              { name: "biru muda tipis", fill: "#bfdbfe", dash: "3,2" },
              { name: "kosong (outline)", fill: "none", dash: "" }
            ];
            const frames = [0, 1, 2].map(i => {
              const cx = 44 + i * 78, deg = (startDeg + i * stepDeg) % 360, f = fills[i % 3];
              let dots = "";
              for (let d = 0; d <= i; d++) dots += `<circle cx='${cx - 18 + d * 10}' cy='69' r='3.2' fill='#0f172a'/>`;
              return `<rect x='${cx - 34}' y='12' width='68' height='66' rx='8' fill='#fff' stroke='#334155' stroke-width='2'/>` +
                     `<circle cx='${cx}' cy='42' r='15' fill='${f.fill}' stroke='#1e3a8a' stroke-width='2' ${f.dash ? `stroke-dasharray='${f.dash}'` : ""}/>` +
                     `<g transform='rotate(${deg} ${cx} 42)'><line x1='${cx}' y1='42' x2='${cx}' y2='20' stroke='#dc2626' stroke-width='3.2'/><polygon points='${cx},15 ${cx-4.5},22 ${cx+4.5},22' fill='#dc2626'/></g>` +
                     `${dots}<text x='${cx}' y='92' font-size='9' text-anchor='middle'>Pola ${i+1}</text>`;
            }).join("");
            const ansDeg = (startDeg + 3 * stepDeg) % 360;
            const ansFill = fills[3 % 3].name;
            const svg = svgBox(326, 100, "#f1f5f9",
              `${frames}<rect x='244' y='12' width='68' height='66' rx='8' fill='#fef08a' stroke='#ca8a04' stroke-width='2' stroke-dasharray='4,3'/>` +
              `<text x='278' y='52' font-size='26' font-weight='bold' text-anchor='middle' fill='#854d0e'>?</text>` +
              `<text x='278' y='92' font-size='9' text-anchor='middle'>Pola 4</text>`
            );
            const ans = `Sudut ${ansDeg}°, 4 titik hitam, isi ${ansFill}`;
            const o = mkOpts(ans, [
              `Sudut ${ansDeg}°, 4 titik hitam, isi kosong (outline)`,
              `Sudut ${(ansDeg + stepDeg) % 360}°, 4 titik hitam, isi ${ansFill}`,
              `Sudut ${ansDeg}°, 3 titik hitam, isi ${ansFill}`,
              `Sudut ${(ansDeg + 90) % 360}°, 4 titik hitam, isi biru muda tipis`
            ]);
            return mkGenItem({
              mode: "pknstan", mapel: "TIU", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_tiu_v_multi", topik: "TIU Figural — Transformasi Ganda",
              question: "Pola mengalami 3 aturan bersamaan (rotasi panah merah dari 0°=atas, jumlah titik hitam, dan siklus-3 warna isi). Pola 4 (?) adalah...",
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "Periksa 3 atribut satu per satu: rotasi, jumlah titik, dan siklus isi (Solid→Tipis→Kosong→Solid).",
              kenapaBenar: `Rotasi +${stepDeg}° → ${ansDeg}°; titik +1 → 4; siklus isi ke-4 kembali ke ${ansFill}.`,
              ringkasan: `${ans}.`
            });
          }
        ]
      },
      "TKP": {
        text: [
          (diff, disp) => {
            const sjts = [
              {
                aspek: "Pelayanan Publik (SJT)",
                q: "Antrean konsultasi daring melonjak dua kali lipat menjelang batas pelaporan tahunan sehingga waktu respons chat melambat. Kelima langkah berikut sopan dan profesional; mana yang paling tepat Anda prioritaskan?",
                opts: [
                  { label: "Menyusun templat jawaban FAQ resmi bersama tim untuk pertanyaan berulang, mengaktifkan estimasi waktu tunggu, dan mengusulkan penambahan petugas bantu ke atasan", score: 5 },
                  { label: "Meningkatkan fokus membalas tiket masuk satu per satu secara ringkas, akurat, dan tetap ramah sepanjang jam kerja", score: 4 },
                  { label: "Mengusulkan kepada pimpinan agar jam layanan konsultasi daring diperpanjang sementara menjelang batas akhir", score: 3 },
                  { label: "Memublikasikan ulang tautan buku panduan resmi di halaman depan portal agar pemohon dapat membaca mandiri", score: 2 },
                  { label: "Menyampaikan permohonan maaf atas keterlambatan respons dan mempersilakan pemohon menunggu sesuai urutan tiket", score: 1 }
                ]
              },
              {
                aspek: "Jejaring Kerja & TIK (SJT)",
                q: "Saat proyek kolaborasi lintas unit memasuki tahap uji coba, ditemukan perbedaan definisi satu indikator kinerja antara dokumen unit Anda dan unit mitra. Sikap terbaik Anda adalah...",
                opts: [
                  { label: "Menginisiasi rapat klarifikasi singkat dengan membawa rujukan regulasi resmi kedua pihak untuk menyepakati definisi tunggal tertulis sebelum rilis", score: 5 },
                  { label: "Mengirimkan dokumen perbandingan kedua definisi tersebut secara rinci kepada ketua tim mitra agar segera ditinjau", score: 4 },
                  { label: "Melaporkan perbedaan definisi kepada atasan langsung untuk memperoleh arahan resmi sebelum melanjutkan uji coba", score: 3 },
                  { label: "Menambahkan catatan penjelasan pada kedua definisi di dasbor uji coba agar pengguna memahami perbedaannya", score: 2 },
                  { label: "Mengikuti definisi sementara yang paling umum dipakai sambil menunggu rapat evaluasi bulanan berikutnya", score: 1 }
                ]
              }
            ];
            const sc = pick(sjts), tkp = mkTkp(sc.opts);
            return mkGenItem({
              mode: "pknstan", mapel: "TKP", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_tkp_sjt", topik: `TKP — ${sc.aspek} (5 Opsi Positif)`,
              question: `[${sc.aspek}] ${sc.q}`,
              options: tkp.options, answerIndex: tkp.answerIndex, scoringType: tkp.scoringType,
              tip: "Semua opsi bernuansa positif. Pilih yang memadukan inisiatif cepat, dampak sistemik, koordinasi, dan kepatuhan SOP.",
              kenapaBenar: `Skor 5: "${tkp.options[tkp.answerIndex].label}" karena paling sistemik, proaktif, dan kolaboratif.`,
              ringkasan: "SJT Skor 5 = Inisiatif + Sistemik + Kolaboratif + Patuh SOP."
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const svg = svgBox(316, 102, "#f0fdf4",
              `<text x='158' y='18' font-size='10' font-weight='bold' text-anchor='middle' fill='#14532d'>ALUR ESKALASI TIKET (SLA 24 JAM)</text>` +
              `<rect x='10' y='34' width='68' height='44' rx='7' fill='#dcfce7' stroke='#16a34a'/><text x='44' y='59' font-size='8.5' text-anchor='middle'>1. Tiket Masuk</text>` +
              `<rect x='86' y='34' width='68' height='44' rx='7' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='120' y='53' font-size='8.2' font-weight='bold' text-anchor='middle'>2. Triase</text><text x='120' y='66' font-size='7.5' text-anchor='middle'>(Penumpukan)</text>` +
              `<rect x='162' y='34' width='68' height='44' rx='7' fill='#dcfce7' stroke='#16a34a'/><text x='196' y='59' font-size='8.5' text-anchor='middle'>3. Penyelesaian</text>` +
              `<rect x='238' y='34' width='68' height='44' rx='7' fill='#dcfce7' stroke='#16a34a'/><text x='272' y='59' font-size='8.5' text-anchor='middle'>4. Konfirmasi</text>`
            );
            const tkp = mkTkp([
              { label: "Mengusulkan kategorisasi otomatis formulir awal + pembagian giliran piket triase lintas anggota agar SLA 24 jam terjaga", score: 5 },
              { label: "Membantu memproses antrean triase yang mendekati batas SLA 24 jam bersama rekan satu tim", score: 4 },
              { label: "Membuat laporan analisis penyebab penumpukan tahap triase untuk dibahas pada rapat pekan ini", score: 3 },
              { label: "Mengirimkan notifikasi sopan mengenai status antrean tiket kepada seluruh pemohon yang menunggu", score: 2 },
              { label: "Menjaga akurasi pemrosesan tiket sesuai urutan masuk meski sebagian melewati estimasi awal", score: 1 }
            ]);
            return mkGenItem({
              mode: "pknstan", mapel: "TKP", displaySubject: disp, difficulty: diff,
              templateId: "v14_stan_tkp_v_sjt", topik: "TKP — SJT Alur Layanan (5 Opsi Positif)",
              question: "Berdasarkan bagan SLA 24 jam di atas (penumpukan di tahap Triase), usulan paling optimal adalah...",
              svg, options: tkp.options, answerIndex: tkp.answerIndex, scoringType: tkp.scoringType,
              tip: "Semua opsi profesional; pilih yang mengurai akar penumpukan tahap 2 secara sistemik.",
              kenapaBenar: "Opsi skor 5 menggabungkan otomasi formulir awal dan kolaborasi piket triase.",
              ringkasan: "Urai bottleneck secara sistemik & kolaboratif = 5 poin."
            });
          }
        ]
      }
    },

    snbt: {
      "Penalaran Umum": {
        text: [
          (diff, disp) => {
            const items = [
              {
                q: "Setelah aplikasi presensi wajah diterapkan di 20 kantor cabang, tingkat keterlambatan turun 22%. Manajemen menyimpulkan bahwa fitur pengenalan wajah adalah penyebab utama penurunan tersebut. Pernyataan yang PALING MEMPERLEMAH simpulan adalah...",
                ans: "Pada bulan yang sama, manajemen menerapkan kebijakan jam kerja fleksibel 60 menit dan tunjangan ketepatan waktu baru",
                dist: [
                  "Sebagian besar pegawai menyatakan antarmuka aplikasi presensi wajah mudah digunakan",
                  "Biaya pemeliharaan server aplikasi lebih hemat dibandingkan mesin kartu fisik",
                  "Lima kantor cabang lain berencana mengadopsi aplikasi serupa tahun depan",
                  "Waktu pemindaian wajah rata-rata hanya memerlukan kurang dari dua detik"
                ],
                why: "Jam kerja fleksibel dan tunjangan baru adalah confounding variable (penyebab alternatif) yang terjadi bersamaan.",
                ring: "Memperlemah kausalitas → cari variabel pengganggu."
              },
              {
                q: "Ingkaran (negasi) yang sah dari pernyataan 'Semua peserta lolos seleksi memiliki skor literasi tinggi dan lulus uji wawancara' adalah...",
                ans: "Ada peserta lolos seleksi yang tidak memiliki skor literasi tinggi atau tidak lulus uji wawancara",
                dist: [
                  "Semua peserta lolos seleksi tidak memiliki skor literasi tinggi dan tidak lulus uji wawancara",
                  "Ada peserta lolos seleksi yang tidak memiliki skor literasi tinggi dan tidak lulus uji wawancara",
                  "Ada peserta yang tidak lolos seleksi yang memiliki skor literasi tinggi",
                  "Tidak ada peserta lolos seleksi yang lulus uji wawancara"
                ],
                why: "Negasi ∀x(P ∧ Q) menurut De Morgan adalah ∃x(~P ∨ ~Q).",
                ring: "Semua → Ada | dan → atau."
              }
            ];
            const c = pick(items), o = mkOpts(c.ans, c.dist);
            return mkGenItem({
              mode: "snbt", mapel: "Penalaran Umum", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pu_crit", topik: "PU — Evaluasi Argumen & Logika",
              question: c.q, options: o.options, answerIndex: o.answerIndex,
              tip: "Cek variabel pengganggu (induktif) atau Hukum De Morgan (deduktif).",
              kenapaBenar: c.why, ringkasan: c.ring
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const aOnly = rand(18, 28), both = rand(12, 22), bOnly = rand(15, 25), total = 100;
            const out = total - aOnly - both - bOnly;
            const n = pick([200, 250, 300, 400]);
            const ans = Math.round((out / 100) * n);
            const svg = svgBox(290, 118, "#f8fafc",
              `<text x='145' y='16' font-size='10' font-weight='bold' text-anchor='middle' fill='#1e293b'>SURVEI ${n} RESPONDEN (%)</text>` +
              `<circle cx='116' cy='62' r='34' fill='#3b82f6' fill-opacity='0.25' stroke='#2563eb' stroke-width='2'/><circle cx='164' cy='62' r='34' fill='#16a34a' fill-opacity='0.25' stroke='#16a34a' stroke-width='2'/>` +
              `<text x='98' y='66' font-size='12' font-weight='bold' text-anchor='middle'>${aOnly}%</text>` +
              `<text x='140' y='66' font-size='12' font-weight='bold' text-anchor='middle'>${both}%</text>` +
              `<text x='182' y='66' font-size='12' font-weight='bold' text-anchor='middle'>${bOnly}%</text>` +
              `<text x='246' y='100' font-size='10' font-weight='bold' fill='#dc2626'>Luar: ?%</text>`
            );
            const o = mkNumOpts(ans, v => `${v} orang`, [out, Math.round(((out + both) / 100) * n), Math.round(((100 - aOnly - bOnly) / 100) * n), ans + 10], 1);
            return mkGenItem({
              mode: "snbt", mapel: "Penalaran Umum", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pu_v_vennpct", topik: "PU — Diagram Venn Persentase (2 Langkah)",
              question: `Berdasarkan diagram persentase di atas, banyak responden yang TIDAK memilih keduanya adalah...`,
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "Cari persentase di luar dulu (100% − jumlah 3 wilayah), lalu kalikan total responden.",
              kenapaBenar: `Luar = 100% − (${aOnly}+${both}+${bOnly})% = ${out}%. Jumlah = ${out}% × ${n} = ${ans} orang.`,
              ringkasan: `${out}% × ${n} = ${ans}.`
            });
          }
        ]
      },
      "Pengetahuan & Pemahaman Umum": {
        text: [
          (diff, disp) => {
            const sh = rand(2, 4);
            const ex = "DATA", target = pick(["LOGIKA", "NORMA", "KARYA", "PAJAK", "SAINS", "MODAL"]);
            const encode = w => caesar(w, sh).split("").reverse().join("");
            const ans = encode(target);
            const o = mkOpts(ans, [
              caesar(target, sh), // lupa reverse
              caesar(target, sh + 1).split("").reverse().join(""),
              caesar(target, sh - 1).split("").reverse().join(""),
              target.split("").reverse().join("")
            ]);
            return mkGenItem({
              mode: "snbt", mapel: "Pengetahuan & Pemahaman Umum", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_ppu_sandi2", topik: "PPU — Sandi 2 Tahap (Geser + Balik)",
              question: `Dalam bahasa sandi 2 tahap, "${ex}" ditulis "${encode(ex)}". Dengan pola yang sama, "${target}" ditulis...`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Geser setiap huruf maju terlebih dahulu, lalu balik urutan hurufnya dari belakang ke depan.",
              kenapaBenar: `Geser +${sh} → "${caesar(target, sh)}", lalu balik urutan → "${ans}".`,
              ringkasan: `+${sh} lalu reverse.`
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const svg = svgBox(300, 104, "#fdf2f8",
              `<text x='150' y='18' font-size='10' font-weight='bold' text-anchor='middle' fill='#831843'>RELASI MAKNA BERTINGKAT</text>` +
              `<rect x='16' y='36' width='78' height='40' rx='7' fill='#fce7f3' stroke='#db2777'/><text x='55' y='60' font-size='9.5' font-weight='bold' text-anchor='middle'>KEHUJANAN</text>` +
              `<text x='106' y='60' font-size='14' text-anchor='middle'>≡</text>` +
              `<rect x='116' y='36' width='78' height='40' rx='7' fill='#fef08a' stroke='#ca8a04' stroke-width='2'/><text x='155' y='60' font-size='10' font-weight='bold' text-anchor='middle'>[ ? ]</text>` +
              `<text x='204' y='60' font-size='14' text-anchor='middle'>≠</text>` +
              `<rect x='214' y='36' width='72' height='40' rx='7' fill='#e2e8f0' stroke='#64748b'/><text x='250' y='60' font-size='9' text-anchor='middle'>KEBESARAN</text>`
            );
            const o = mkOpts("Kepanasan", ["Kekecilan", "Kementerian", "Keadilan", "Kemahalan"]);
            return mkGenItem({
              mode: "snbt", mapel: "Pengetahuan & Pemahaman Umum", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_ppu_v_afiks", topik: "PPU — Kesejajaran Makna Afiks",
              question: "Kata yang tepat mengisi [ ? ] agar sejajar makna imbuhannya dengan KEHUJANAN adalah...",
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "Kehujanan = mengalami/terkena (bukan 'terlalu' seperti kebesaran).",
              kenapaBenar: "'Kepanasan' bermakna terkena/mengalami panas, sejajar dengan 'kehujanan'.",
              ringkasan: "ke-...-an (terkena): kehujanan ≡ kepanasan."
            });
          }
        ]
      },
      "Pemahaman Bacaan & Menulis": {
        text: [
          (diff, disp) => {
            const cases = [
              {
                q: "(1) Pemerintah mempercepat digitalisasi arsip nasional sejak tahun lalu. (2) Langkah ini bertujuan meningkatkan efisiensi layanan publik. (3) Walaupun anggaran terbatas, namun seluruh target triwulan berhasil tercapai. (4) Evaluasi berkala terus dilakukan untuk menjaga keamanan data.\nKalimat yang TIDAK EFEKTIF adalah...",
                ans: "Kalimat (3) karena konjungsi ganda 'Walaupun... namun...'",
                dist: [
                  "Kalimat (1) karena menggunakan keterangan waktu 'sejak tahun lalu'",
                  "Kalimat (2) karena tidak memiliki tanda koma di tengah kalimat",
                  "Kalimat (4) karena memakai bentuk pasif 'terus dilakukan'",
                  "Seluruh kalimat sudah efektif dan baku"
                ],
                why: "'Walaupun' dan 'namun' tidak boleh hadir bersamaan dalam satu kalimat.",
                ring: "Hapus 'namun' pada kalimat (3)."
              },
              {
                q: "(1) Para peneliti melakukan analisis kualitas udara di lima koridor utama. (2) Data diambil secara berkala selama enam bulan. (3) Hasilnya menunjukkan, bahwa konsentrasi partikel halus meningkat saat jam pulang kerja. (4) Temuan tersebut menjadi dasar penataan jalur hijau.\nKesalahan tanda baca sesuai EYD V terdapat pada...",
                ans: "Kalimat (3) karena tanda koma tidak boleh dipakai sebelum kata 'bahwa'",
                dist: [
                  "Kalimat (1) karena kata 'analisis' seharusnya ditulis 'analisa'",
                  "Kalimat (2) karena bilangan 'enam' wajib ditulis dengan angka '6'",
                  "Kalimat (4) karena tidak diakhiri tanda seru (!)",
                  "Kalimat (1) karena kata 'Para' wajib diikuti tanda koma"
                ],
                why: "Menurut EYD V, tanda koma tidak dipakai memisahkan predikat dengan anak kalimat objek yang diawali 'bahwa'.",
                ring: "Dilarang memakai koma sebelum 'bahwa'."
              }
            ];
            const c = pick(cases), o = mkOpts(c.ans, c.dist);
            return mkGenItem({
              mode: "snbt", mapel: "Pemahaman Bacaan & Menulis", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pbm_para", topik: "PBM — Sunting Paragraf Bernomor (EYD V)",
              question: c.q, options: o.options, answerIndex: o.answerIndex,
              tip: "Periksa konjungsi ganda, koma sebelum 'bahwa', dan kejelasan S–P.",
              kenapaBenar: c.why, ringkasan: c.ring
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const svg = svgBox(316, 114, "#eef2ff",
              `<rect x='12' y='10' width='292' height='94' rx='10' fill='#fff' stroke='#4f46e5' stroke-width='2'/>` +
              `<text x='158' y='28' font-size='10' font-weight='bold' text-anchor='middle' fill='#3730a3'>LEMBAR SUNTING PARAGRAF</text>` +
              `<text x='24' y='48' font-size='8.8' fill='#0f172a'>(1) Tim audit meninjau aktifitas unit layanan.</text>` +
              `<text x='24' y='64' font-size='8.8' fill='#0f172a'>(2) Semua dokumen telah diperiksa secara teliti.</text>` +
              `<text x='24' y='80' font-size='8.8' fill='#0f172a'>(3) Apapun hasilnya, laporan tetap objektif.</text>`
            );
            const o = mkOpts("Kalimat (1) 'aktivitas' dan kalimat (3) 'Apa pun'", [
              "Hanya kalimat (1) 'aktifitas' → 'aktivitas'",
              "Hanya kalimat (3) 'objektif' → 'obyektif'",
              "Kalimat (2) 'diperiksa' → 'di periksa'",
              "Tidak ada kesalahan ejaan"
            ]);
            return mkGenItem({
              mode: "snbt", mapel: "Pemahaman Bacaan & Menulis", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pbm_v_para", topik: "PBM — Koreksi Ejaan Ganda (EYD V)",
              question: "Perbaikan ejaan gabungan yang PALING LENGKAP pada lembar sunting di atas adalah...",
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "Periksa kata serapan (-ivitas) DAN penulisan partikel 'pun'.",
              kenapaBenar: "'aktifitas' → 'aktivitas' (KBBI VI) dan 'Apapun' → 'Apa pun' (EYD V, dipisah).",
              ringkasan: "aktivitas + Apa pun."
            });
          }
        ]
      },
      "Pengetahuan Kuantitatif": {
        text: [
          (diff, disp) => {
            // Kecukupan Data (Data Sufficiency)
            const r1 = rand(2, 5), r2 = r1 + 1;
            const b = r1 + r2, c = r1 * r2;
            const mid2 = r1 + r2; // 2x > r1+r2 => x > r1 + 0.5 => selects r2!
            const ans = "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup";
            const o = mkOpts(ans, [
              "Pernyataan (1) SAJA cukup, tetapi pernyataan (2) saja tidak cukup",
              "Pernyataan (2) SAJA cukup, tetapi pernyataan (1) saja tidak cukup",
              "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup",
              "Pernyataan (1) dan pernyataan (2) tidak cukup"
            ]);
            return mkGenItem({
              mode: "snbt", mapel: "Pengetahuan Kuantitatif", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pk_ds", topik: "PK — Kecukupan Data (Data Sufficiency)",
              question: `Jika x adalah bilangan bulat, berapakah nilai x?
(1) x² − ${b}x + ${c} = 0
(2) 2x > ${mid2}`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Uji (1) sendiri, uji (2) sendiri, baru gabungkan jika keduanya belum menghasilkan nilai tunggal.",
              kenapaBenar: `(1) menghasilkan x ∈ {${r1}, ${r2}} (belum tunggal). (2) menghasilkan x > ${(mid2/2).toFixed(1)} (tak hingga). Digabung → x = ${r2} (tunggal/cukup).`,
              ringkasan: `Irisan solusi = ${r2}.`
            });
          },
          (diff, disp) => {
            // Perbandingan P vs Q pada fungsi komposisi
            const a = rand(2, 4), b = rand(1, 5), x = rand(2, 6);
            const gx = x + b, P = a * gx - 1;
            const delta = pick([-3, 0, 3]);
            const Q = P + delta;
            const ans = P > Q ? "P > Q" : (P < Q ? "P < Q" : "P = Q");
            const o = mkOpts(ans, ["P > Q", "P < Q", "P = Q", "P = 2Q", "Informasi tidak cukup untuk menentukan hubungan"]);
            return mkGenItem({
              mode: "snbt", mapel: "Pengetahuan Kuantitatif", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pk_pq", topik: "PK — Perbandingan P vs Q (Komposisi)",
              question: `Diketahui f(x) = ${a}x − 1 dan g(x) = x + ${b}. Jika P = (f ∘ g)(${x}) dan Q = ${Q}, hubungan yang tepat antara P dan Q adalah...`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Hitung dari dalam ke luar: g(x) dulu, baru masukkan ke f.",
              kenapaBenar: `g(${x}) = ${gx} → P = f(${gx}) = ${a}(${gx}) − 1 = ${P}. Bandingkan dengan Q = ${Q} → ${ans}.`,
              ringkasan: `P=${P}, Q=${Q} → ${ans}.`
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const s = pick([7, 14]), r = s;
            const lSq = s * s, lQ = (22 * r * r) / (7 * 4);
            const arsir = lSq - lQ;
            const svg = svgBox(190, 142, "#eff6ff",
              `<rect x='45' y='16' width='96' height='96' fill='#60a5fa' stroke='#1d4ed8' stroke-width='2.5'/>` +
              `<path d='M45,112 L141,112 A96,96 0 0,0 45,16 Z' fill='#ffffff' stroke='#1d4ed8' stroke-width='2'/>` +
              `<text x='93' y='131' font-size='11.5' font-weight='bold' text-anchor='middle'>s = r = ${s} cm</text>`
            );
            const o = mkNumOpts(arsir, v => `${v} cm²`, [lSq, lQ, arsir + 7, Math.max(1, arsir - 4)], 1);
            return mkGenItem({
              mode: "snbt", mapel: "Pengetahuan Kuantitatif", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pk_v_arsir", topik: "PK — Luas Daerah Diarsir",
              question: `Luas daerah berwarna biru pada persegi di atas (π = 22/7) adalah...`,
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "L_arsir = s² − ¼πr².",
              kenapaBenar: `L = ${lSq} − ¼×(22/7)×${lSq} = ${lSq} − ${lQ} = ${arsir} cm².`,
              ringkasan: `L_arsir = ${arsir} cm².`
            });
          }
        ]
      },
      "Literasi dalam Bahasa Indonesia": {
        text: [
          (diff, disp) => {
            const baseA = pick([200, 400, 500]), pctA = pick([30, 40]);
            const baseB = baseA * 4, pctB = pick([15, 20]);
            const incA = (baseA * pctA) / 100, incB = (baseB * pctB) / 100;
            const diffAB = incB - incA;
            const ans = `Tambahan absolut Wilayah B lebih besar ${diffAB} unit daripada Wilayah A meskipun persentasenya lebih kecil`;
            const o = mkOpts(ans, [
              `Tambahan absolut Wilayah A lebih besar karena ${pctA}% > ${pctB}%`,
              `Selisih tambahan kedua wilayah tepat ${pctA - pctB} unit`,
              `Total akhir Wilayah A melampaui total akhir Wilayah B`,
              `Tidak ada kenaikan jumlah absolut pada Wilayah B`
            ]);
            return mkGenItem({
              mode: "snbt", mapel: "Literasi dalam Bahasa Indonesia", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_lbi_2ind", topik: "LBI — Inferensi % vs Jumlah Absolut",
              question: `"Pada tahun 2025, jumlah pelanggan transportasi listrik di Wilayah A meningkat ${pctA}% dari basis awal ${baseA} unit. Pada periode yang sama, Wilayah B mencatat kenaikan ${pctB}% dari basis awal ${baseB} unit." Inferensi yang tepat adalah...`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Konversi kedua persentase menjadi jumlah unit tambahan sebelum membandingkan.",
              kenapaBenar: `Tambahan A = ${incA} unit; tambahan B = ${incB} unit. Selisih = ${incB} − ${incA} = ${diffAB} unit lebih besar B.`,
              ringkasan: `B (+${incB}) vs A (+${incA}).`
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const tA = pick([200, 300]), pA = 30, tB = pick([500, 600]), pB = 20;
            const vA = (tA * pA) / 100, vB = (tB * pB) / 100, ans = vB - vA;
            const svg = svgBox(300, 114, "#f0fdf4",
              `<text x='150' y='18' font-size='10' font-weight='bold' text-anchor='middle' fill='#14532d'>PERBANDINGAN DUA INDIKATOR</text>` +
              `<rect x='28' y='32' width='108' height='68' rx='8' fill='#fff' stroke='#16a34a' stroke-width='2'/><text x='82' y='50' font-size='10.5' font-weight='bold' text-anchor='middle'>UNIT A</text><text x='82' y='69' font-size='10' text-anchor='middle'>Total: ${tA} berkas</text><text x='82' y='86' font-size='10' font-weight='bold' text-anchor='middle' fill='#1d4ed8'>Digital: ${pA}%</text>` +
              `<rect x='164' y='32' width='108' height='68' rx='8' fill='#fff' stroke='#0284c7' stroke-width='2'/><text x='218' y='50' font-size='10.5' font-weight='bold' text-anchor='middle'>UNIT B</text><text x='218' y='69' font-size='10' text-anchor='middle'>Total: ${tB} berkas</text><text x='218' y='86' font-size='10' font-weight='bold' text-anchor='middle' fill='#1d4ed8'>Digital: ${pB}%</text>`
            );
            const o = mkNumOpts(ans, v => `${v} berkas`, [pA - pB, vA, vB, tB - tA], 1);
            return mkGenItem({
              mode: "snbt", mapel: "Literasi dalam Bahasa Indonesia", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_lbi_v_cmp", topik: "LBI — Perbandingan Dua Tabel SVG",
              question: "Selisih jumlah berkas DIGITAL antara Unit B dan Unit A adalah...",
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "Hitung berkas digital masing-masing unit terlebih dahulu.",
              kenapaBenar: `Unit B = ${pB}%×${tB} = ${vB}; Unit A = ${pA}%×${tA} = ${vA}. Selisih = ${ans} berkas.`,
              ringkasan: `${vB} − ${vA} = ${ans}.`
            });
          }
        ]
      },
      "Literasi dalam Bahasa Inggris": {
        text: [
          (diff, disp) => {
            const ps = [
              {
                q: "Passage: 'While automated grading software substantially reduces turnaround time for large university courses, critics note that current algorithms struggle to evaluate unconventional reasoning or subtle irony. Accordingly, many educators advocate a hybrid model in which software flags mechanical errors while human instructors assess depth of argument.'\nWhat is the author's overall tone toward automated grading software?",
                ans: "Balanced and cautious, acknowledging efficiency while noting evaluative limits",
                dist: [
                  "Strongly hostile, demanding an immediate ban across all universities",
                  "Uncritically enthusiastic, claiming human instructors are obsolete",
                  "Indifferent, refusing to mention either benefits or drawbacks",
                  "Sarcastic, mocking students who submit essays online"
                ],
                why: "Contrast markers ('While...', 'critics note...', 'Accordingly, hybrid model') signal a balanced, cautious tone.",
                ring: "While [pro], [con] → balanced/cautious tone."
              }
            ];
            const c = pick(ps), o = mkOpts(c.ans, c.dist);
            return mkGenItem({
              mode: "snbt", mapel: "Literasi dalam Bahasa Inggris", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_lbe_tone", topik: "LBE — Author's Tone & Academic Reading",
              question: c.q, options: o.options, answerIndex: o.answerIndex,
              tip: "Look at transition words like 'While', 'However', and 'Accordingly'.",
              kenapaBenar: c.why, ringkasan: c.ring
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const svg = svgBox(316, 112, "#e0f2fe",
              `<rect x='12' y='10' width='292' height='92' rx='10' fill='#fff' stroke='#0369a1' stroke-width='2'/>` +
              `<text x='158' y='28' font-size='9.5' font-weight='bold' text-anchor='middle' fill='#0c4a6e'>RESEARCH ABSTRACT EXCERPT</text>` +
              `<text x='22' y='49' font-size='8.5' fill='#0f172a'>"Short retrieval quizzes improved 30-day recall by 34%</text>` +
              `<text x='22' y='65' font-size='8.5' fill='#0f172a'>over rereading, yet yielded lower confidence ratings</text>` +
              `<text x='22' y='81' font-size='8.5' fill='#0f172a'>immediately after the study session (N = 412)."</text>`
            );
            const o = mkOpts("Immediate confidence does not always reflect long-term retention", [
              "Rereading produced 34% higher 30-day recall than quizzing",
              "Students refused to complete the retrieval quizzes",
              "Long-term retention cannot be measured after 30 days",
              "Confidence ratings always predict exam performance accurately"
            ]);
            return mkGenItem({
              mode: "snbt", mapel: "Literasi dalam Bahasa Inggris", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_lbe_v_abs", topik: "LBE — Abstract Inference",
              question: "Which inference is best supported by the research abstract above?",
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "Contrast 'improved 30-day recall' with 'lower confidence ratings immediately'.",
              kenapaBenar: "Quizzing raised 30-day recall despite lower immediate confidence → confidence ≠ long-term learning.",
              ringkasan: "Higher recall + lower immediate confidence."
            });
          }
        ]
      },
      "Penalaran Matematika": {
        text: [
          (diff, disp) => {
            // Tarif progresif 2 blok + biaya tetap (3 langkah)
            const tetap = 10000, b1 = 3000, b2 = 5000, extra = rand(4, 12);
            const totalVol = 10 + extra;
            const tagihan = tetap + 10 * b1 + extra * b2;
            const o = mkNumOpts(totalVol, v => `${v} m³`, [extra, Math.round(tagihan / b2), totalVol + 2, totalVol - 2], 1);
            return mkGenItem({
              mode: "snbt", mapel: "Penalaran Matematika", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pm_prog", topik: "PM — Tarif Progresif (3 Langkah)",
              question: `Tarif air terdiri dari biaya tetap ${fmtRp(tetap)}, 10 m³ pertama ${fmtRp(b1)}/m³, dan selebihnya ${fmtRp(b2)}/m³. Jika tagihan bulan ini ${fmtRp(tagihan)}, total pemakaian air adalah...`,
              options: o.options, answerIndex: o.answerIndex,
              tip: "Kurangkan biaya tetap dan blok 1 (Rp30.000), lalu bagi tarif blok 2, kemudian tambah 10 m³.",
              kenapaBenar: `Sisa = ${fmtRp(tagihan - tetap - 30000)} ÷ ${fmtRp(b2)} = ${extra} m³ → total = 10 + ${extra} = ${totalVol} m³.`,
              ringkasan: `Total = ${totalVol} m³.`
            });
          }
        ],
        visual: [
          (diff, disp) => {
            const y1 = 80, y2 = 100, y3 = 125;
            const ans = 25; // (125-100)/100 * 100%
            const svg = svgBox(280, 118, "#fefce8",
              `<text x='140' y='17' font-size='10' font-weight='bold' text-anchor='middle' fill='#854d0e'>OMZET KOPERASI (JUTA RP)</text>` +
              `<line x1='30' y1='94' x2='250' y2='94' stroke='#0f172a' stroke-width='2'/>` +
              `<rect x='52' y='52' width='36' height='42' fill='#94a3b8'/><text x='70' y='47' font-size='9.5' font-weight='bold' text-anchor='middle'>${y1}</text><text x='70' y='108' font-size='9.5' text-anchor='middle'>2024</text>` +
              `<rect x='122' y='42' width='36' height='52' fill='#f59e0b'/><text x='140' y='37' font-size='9.5' font-weight='bold' text-anchor='middle'>${y2}</text><text x='140' y='108' font-size='9.5' text-anchor='middle'>2025</text>` +
              `<rect x='192' y='29' width='36' height='65' fill='#16a34a'/><text x='210' y='24' font-size='9.5' font-weight='bold' text-anchor='middle'>${y3}</text><text x='210' y='108' font-size='9.5' text-anchor='middle'>2026</text>`
            );
            const o = mkNumOpts(ans, v => `${v}%`, [20, 45, 56, 30], 1);
            return mkGenItem({
              mode: "snbt", mapel: "Penalaran Matematika", displaySubject: disp, difficulty: diff,
              templateId: "v14_snbt_pm_v_growth", topik: "PM — Persentase Pertumbuhan Multitahun",
              question: "Persentase kenaikan omzet koperasi dari tahun 2025 ke tahun 2026 adalah...",
              svg, options: o.options, answerIndex: o.answerIndex,
              tip: "((Nilai 2026 − Nilai 2025) ÷ Nilai 2025) × 100%.",
              kenapaBenar: `((125 − 100) ÷ 100) × 100% = 25%.`,
              ringkasan: "Pertumbuhan = Δ / nilai awal × 100%."
            });
          }
        ]
      }
    }
  };

  // 3. Extend ABB_V13_ENGINE with difficulty parameter (EASY | MEDIUM | HARD)
  const eng = window.ABB_V13_ENGINE;
  if (eng && eng.Factory && eng.SessionBuilder) {
    eng.version = "13.2.0-v14";
    eng.DIFF_META = V14_DIFF_META;

    const _origGenOne = eng.Factory.generateOne.bind(eng.Factory);
    eng.Factory.generateOne = function (opts) {
      const req = Object.assign({}, opts);
      const mk = String(req.mode || "").toLowerCase().includes("stan") ? "pknstan"
        : (String(req.mode || "").toLowerCase().startsWith("sd") ? "sd" : "snbt");
      const d = normDiff(req.difficulty || (typeof app !== "undefined" && app.selectedStudyDiff) || "MEDIUM");
      if (mk !== "sd" && (d === "MEDIUM" || d === "HARD")) {
        const canon = eng.normalizeSubject(mk, req.subject);
        const bucket = TIERED_HANDLERS[mk] && TIERED_HANDLERS[mk][canon];
        if (bucket) {
          const fmt = (req.format === "visual" || req.format === "text")
            ? req.format
            : (Math.random() < 0.38 ? "visual" : "text");
          const fns = bucket[fmt] || [];
          if (fns.length) {
            const item = pick(fns)(d, req.displaySubject || canon);
            if (item) return item;
          }
        }
      }
      const base = _origGenOne(req);
      if (base && mk !== "sd") {
        base.difficulty = d;
        base.kesulitan = diffToKesulitan(d);
      }
      return base;
    };

    const _origGenBatch = eng.Factory.generateBatch.bind(eng.Factory);
    eng.Factory.generateBatch = function (opts) {
      const prev = typeof app !== "undefined" ? app._activeGenDiff : undefined;
      if (typeof app !== "undefined" && opts && opts.difficulty) app._activeGenDiff = normDiff(opts.difficulty);
      const res = _origGenBatch(opts);
      if (res && Array.isArray(res.items) && opts && opts.difficulty && !String(opts.mode || "").toLowerCase().startsWith("sd")) {
        const d = normDiff(opts.difficulty);
        res.items.forEach(it => { it.difficulty = d; it.kesulitan = diffToKesulitan(d); });
      }
      if (typeof app !== "undefined") app._activeGenDiff = prev;
      return res;
    };

    const _origBuildSession = eng.SessionBuilder.buildSession.bind(eng.SessionBuilder);
    eng.SessionBuilder.buildSession = function (opts) {
      const req = Object.assign({}, opts);
      const isSd = String(req.mode || "").toLowerCase().startsWith("sd");
      if (!isSd && req.difficulty && Array.isArray(req.staticPool)) {
        const d = normDiff(req.difficulty);
        if (d === "HARD") {
          req.staticPool = req.staticPool.filter(q => (q.kesulitan || "") === "Sulit");
        } else if (d === "MEDIUM") {
          req.staticPool = req.staticPool.filter(q => (q.kesulitan || "") !== "Mudah");
        }
      }
      const built = _origBuildSession(req);
      if (built) built.difficulty = normDiff(req.difficulty || "MEDIUM");
      return built;
    };
  }

  if (typeof app === "undefined") return;

  // 4. Patch Study Panel & Try-Out (STAN & SNBT only; SD untouched from Tahap 1)
  const _t1RenderTryOutSetup = app.renderTryOutSetup.bind(app);
  const _t1StartTryOut = app.startTryOut.bind(app);
  const _t1FinishTryOut = app.finishTryOut.bind(app);
  const _t1V13Apply = app.v13ApplyAndStartSession ? app.v13ApplyAndStartSession.bind(app) : null;
  const _t1V13GenBatch = app.v13GenerateBatch ? app.v13GenerateBatch.bind(app) : null;

  function toEngineFormatToApp(it, subCode) {
    const opts = (it.options || []).map(o => (typeof o === "object" ? o.label : String(o)));
    const skor = (it.scoringType === "tkp_1_5") ? (it.options || []).map(o => o.score || 1) : undefined;
    return {
      id: it.id,
      templateId: it.templateId || it.id,
      subtes: subCode,
      aspek: it.topik || subCode,
      topik: it.topik || subCode,
      kesulitan: it.kesulitan || "Sulit",
      difficulty: it.difficulty || "HARD",
      soal: it.question,
      svg: it.svg || null,
      opsi: opts,
      kunci: it.answerIndex,
      skorOpsi: skor,
      tips: it.tip || "",
      pembahasan: (it.catatanBuku && it.catatanBuku.kenapaBenar) || "",
      catatanBuku: it.catatanBuku || {},
      sumberReferensi: "ABB_V13_ENGINE v14 Tiered Generator",
      isGenerated: true
    };
  }

  function pickStrictTiered(pool, quota, diff, recentSet, modeName, subCode, visQuota) {
    const usedIds = new Set();
    const chosen = [];
    const byKes = (k) => shuffle(pool.filter(q => (q.kesulitan || "Sedang") === k && !usedIds.has(q.id) && !recentSet.has(q.id)));
    const byKesOld = (k) => shuffle(pool.filter(q => (q.kesulitan || "Sedang") === k && !usedIds.has(q.id) && recentSet.has(q.id)));

    const takeFrom = (arr, limit, needVisOnly) => {
      for (const q of arr) {
        if (chosen.length >= limit) break;
        if (usedIds.has(q.id)) continue;
        if (needVisOnly && !(q.svg || q.visualSvg)) continue;
        usedIds.add(q.id);
        chosen.push(q);
      }
    };

    const engSubMap = {
      TWK: "TWK", TIU: "TIU", TKP: "TKP",
      PU: "Penalaran Umum", PPU: "Pengetahuan & Pemahaman Umum",
      PBM: "Pemahaman Bacaan & Menulis", PK: "Pengetahuan Kuantitatif",
      LBI: "Literasi dalam Bahasa Indonesia", LBE: "Literasi dalam Bahasa Inggris",
      PM: "Penalaran Matematika"
    };
    const engSub = engSubMap[subCode] || subCode;
    const engMode = modeName === "STAN" ? "pknstan" : "snbt";

    if (diff === "HARD") {
      // Strictly Sulit static first, NEVER Mudah!
      if (visQuota > 0) takeFrom(byKes("Sulit"), Math.min(quota, visQuota), true);
      takeFrom(byKes("Sulit"), quota, false);
      takeFrom(byKesOld("Sulit"), quota, false);
      // Fill deficit with HARD tiered engine generator
      const deficit = quota - chosen.length;
      if (deficit > 0 && eng && eng.Factory) {
        const visNeed = Math.max(0, visQuota - chosen.filter(q => q.svg || q.visualSvg).length);
        if (visNeed > 0) {
          const gv = eng.Factory.generateBatch({ mode: engMode, subject: engSub, format: "visual", count: visNeed, difficulty: "HARD", seenHashes: new Set() });
          (gv.items || []).forEach(it => { if (chosen.length < quota) chosen.push(toEngineFormatToApp(it, subCode)); });
        }
        const rem = quota - chosen.length;
        if (rem > 0) {
          const gt = eng.Factory.generateBatch({ mode: engMode, subject: engSub, format: "mixed", count: rem, difficulty: "HARD", seenHashes: new Set() });
          (gt.items || []).forEach(it => { if (chosen.length < quota) chosen.push(toEngineFormatToApp(it, subCode)); });
        }
      }
      // Last-resort fallback: ONLY Sedang (never Mudah)
      if (chosen.length < quota) takeFrom(byKes("Sedang"), quota, false);
    } else if (diff === "MEDIUM") {
      if (visQuota > 0) takeFrom(byKes("Sedang").concat(byKes("Sulit")), Math.min(quota, visQuota), true);
      takeFrom(byKes("Sedang"), Math.ceil(quota * 0.7), false);
      takeFrom(byKes("Sulit"), quota, false);
      takeFrom(byKes("Sedang"), quota, false);
      const deficit = quota - chosen.length;
      if (deficit > 0 && eng && eng.Factory) {
        const gm = eng.Factory.generateBatch({ mode: engMode, subject: engSub, format: "mixed", count: deficit, difficulty: "MEDIUM", seenHashes: new Set() });
        (gm.items || []).forEach(it => { if (chosen.length < quota) chosen.push(toEngineFormatToApp(it, subCode)); });
      }
      if (chosen.length < quota) takeFrom(byKesOld("Sedang"), quota, false);
    } else {
      // EASY = Dasar Ujian Asli (DOK 2): campuran Mudah + Sedang
      takeFrom(byKes("Mudah"), Math.ceil(quota * 0.65), false);
      takeFrom(byKes("Sedang"), quota, false);
      takeFrom(byKesOld("Mudah"), quota, false);
      const deficit = quota - chosen.length;
      if (deficit > 0 && eng && eng.Factory) {
        const ge = eng.Factory.generateBatch({ mode: engMode, subject: engSub, format: "mixed", count: deficit, difficulty: "EASY", seenHashes: new Set() });
        (ge.items || []).forEach(it => { if (chosen.length < quota) chosen.push(toEngineFormatToApp(it, subCode)); });
      }
    }
    return chosen.slice(0, quota);
  }

  Object.assign(app, {
    selectedStudyDiff: "MEDIUM",

    _renderDiffPickerHtml() {
      const cur = normDiff(this.selectedTryOutDiff || "MEDIUM");
      return '<label class="field-label">Tingkat Kesulitan (Kalibrasi v14 — DOK / IRT / Near-Miss Distractor):</label>' +
        '<div class="diff-picker">' +
        ["EASY", "MEDIUM", "HARD"].map(k => {
          const m = V14_DIFF_META[k];
          const act = cur === k ? "active-" + k.toLowerCase() : "";
          return `<button type="button" id="diffCard_${k}" class="diff-card ${act}" onclick="app.selectTryOutDiff('${k}')">` +
            `<strong style="display:block;font-size:0.88rem;">${m.label}</strong>` +
            `<small style="color:var(--text-muted);font-size:0.76rem;line-height:1.35;display:block;margin-top:3px;">${m.desc}</small>` +
          `</button>`;
        }).join("") +
        '</div>';
    },

    v14PickStudyDiff(lvl) {
      this.selectedStudyDiff = normDiff(lvl);
      document.querySelectorAll("#studyDiffPills .v13-chip").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-diff") === this.selectedStudyDiff);
      });
      const modeKey = this.activeMode === "SNBT" ? "snbt" : "pknstan";
      if (eng && eng.SessionBuilder) {
        const p = eng.SessionBuilder.loadPrefs(modeKey, null);
        p.difficulty = this.selectedStudyDiff;
        eng.SessionBuilder.savePrefs(modeKey, null, p);
      }
    },

    v13ApplyAndStartSession(target, customSession, isRetryWrong) {
      if (target === "study" && !customSession) {
        this._activeGenDiff = this.selectedStudyDiff || "MEDIUM";
        const sel = document.getElementById("studyDiff");
        if (sel) sel.value = this.selectedStudyDiff === "HARD" ? "Sulit" : (this.selectedStudyDiff === "EASY" ? "ALL" : "Sedang");
      }
      const res = _t1V13Apply ? _t1V13Apply(target, customSession, isRetryWrong) : null;
      this._activeGenDiff = undefined;
      return res;
    },

    v13GenerateBatch(target, format) {
      if (target === "study") this._activeGenDiff = this.selectedStudyDiff || "MEDIUM";
      const res = _t1V13GenBatch ? _t1V13GenBatch(target, format) : null;
      this._activeGenDiff = undefined;
      return res;
    },

    renderTryOutSetup() {
      if (this.activeMode === "SD") return _t1RenderTryOutSetup();
      _t1RenderTryOutSetup();
      const setup = document.getElementById("tryoutSetup");
      if (!setup) return;
      if (this.activeMode === "STAN") {
        setup.innerHTML =
          '<div class="card-header"><h2 class="card-title">⏱️ Simulasi Try-Out SPMB PKN STAN (110 Soal SKD • Default 100 Menit)</h2></div>' +
          '<p style="margin-top:0; font-size:0.9rem;">Komposisi resmi: <strong>30 TWK, 35 TIU (termasuk figural SVG transformasi ganda), 45 TKP (SJT 5 opsi positif)</strong> &bull; Skor maks. <strong>550</strong> &bull; Kalibrasi <strong>HARD anti-downgrade</strong> (tidak mengisi kekurangan dengan soal Mudah).</p>' +
          '<div class="grid-3" style="margin-bottom:10px;">' +
          '<div><label class="field-label">Nama Peserta</label><input type="text" id="toParticipant" value="Pejuang PKN STAN" /></div>' +
          '<div><label class="field-label">Jalur Pendaftaran</label><select id="toTrack"><option value="REGULER">Reguler/Umum (PG: TWK≥65, TIU≥80, TKP≥166)</option><option value="AFIRMASI">Afirmasi (Total≥281 &amp; TIU≥55)</option></select></div>' +
          '<div><label class="field-label">Durasi</label><select id="toDuration"><option value="100" selected>100 Menit (Standar Resmi CAT BKN)</option><option value="90">90 Menit (Speed Drill)</option></select></div>' +
          '</div>' + this._renderDiffPickerHtml() +
          '<button class="btn btn-primary" onclick="app.startTryOut()">🚀 Mulai Try-Out SKD (110 Soal • 100 Menit)</button>' +
          '<div style="margin-top:12px; padding:9px 12px; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border); font-size:0.83rem; display:flex; flex-wrap:wrap; align-items:center; gap:8px;">' +
          '<button type="button" class="btn btn-sm" onclick="app.runBreathCue()">🧘 Napas Fokus 12 Detik</button>' +
          '<span id="breathCueText" style="color:var(--text-muted);">Tips anti-cemas ujian: tenangkan napas sebelum menekan Mulai.</span></div>';
      } else if (this.activeMode === "SNBT") {
        setup.innerHTML =
          '<div class="card-header"><h2 class="card-title">⏱️ Simulasi Try-Out UTBK-SNBT (7 Subtes Resmi SNPMB)</h2></div>' +
          '<p style="margin-top:0; font-size:0.9rem;">Tersedia paket cepat (49 soal), <strong>paket penuh realistis SNPMB (160 soal • 194 menit)</strong>, dan latihan per subtes dengan bobot waktu resmi serta <strong>kalibrasi HARD anti-downgrade</strong>.</p>' +
          '<div class="grid-2" style="margin-bottom:10px;">' +
          '<div><label class="field-label">Nama Peserta</label><input type="text" id="toParticipant" value="Pejuang UTBK-SNBT" /></div>' +
          '<div><label class="field-label">Paket Simulasi SNBT</label><select id="toSnbtScope">' +
          '<option value="ALL_REAL" selected>Paket Penuh Realistis 7 Subtes (160 Soal — 194 Menit)</option>' +
          '<option value="ALL">Paket Ringkas 7 Subtes (49 Soal — 60 Menit)</option>' +
          '<option value="PU">Subtes PU — Penalaran Umum (30 Soal — 30 Menit)</option>' +
          '<option value="PPU">Subtes PPU — Pengetahuan &amp; Pemahaman Umum (20 Soal — 15 Menit)</option>' +
          '<option value="PBM">Subtes PBM — Pemahaman Bacaan &amp; Menulis (20 Soal — 25 Menit)</option>' +
          '<option value="PK">Subtes PK — Pengetahuan Kuantitatif (20 Soal — 20 Menit)</option>' +
          '<option value="LBI">Subtes LBI — Literasi Bahasa Indonesia (30 Soal — 42 Menit)</option>' +
          '<option value="LBE">Subtes LBE — Literasi Bahasa Inggris (20 Soal — 20 Menit)</option>' +
          '<option value="PM">Subtes PM — Penalaran Matematika (20 Soal — 42 Menit)</option>' +
          '</select></div></div>' + this._renderDiffPickerHtml() +
          '<button class="btn btn-primary" style="background:#0891b2; border-color:#0891b2;" onclick="app.startTryOut()">🚀 Mulai Try-Out UTBK-SNBT</button>' +
          '<div style="margin-top:12px; padding:9px 12px; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border); font-size:0.83rem; display:flex; flex-wrap:wrap; align-items:center; gap:8px;">' +
          '<button type="button" class="btn btn-sm" onclick="app.runBreathCue()">🧘 Napas Fokus 12 Detik</button>' +
          '<span id="breathCueText" style="color:var(--text-muted);">Tips anti-cemas ujian: tenangkan napas sebelum menekan Mulai.</span></div>';
      }
    },

    startTryOut() {
      if (this.activeMode === "SD") return _t1StartTryOut();
      if (typeof IntegrityGuard !== "undefined" && IntegrityGuard.verify && !IntegrityGuard.verify()) return;

      const diff = normDiff(this.selectedTryOutDiff || "MEDIUM");
      const participant = (document.getElementById("toParticipant").value || "").trim() || "Peserta";
      const prog = this.getCurrentProgress();
      const recentSet = new Set(Array.isArray(prog.recentTryOutIds) ? prog.recentTryOutIds : []);
      let questions = [];
      let durationMin = 100;
      let track = "REGULER";

      if (this.activeMode === "STAN") {
        track = document.getElementById("toTrack").value;
        durationMin = parseInt(document.getElementById("toDuration").value, 10) || 100;
        const pTwk = pickStrictTiered(STATIC_QUESTIONS.filter(q => q.subtes === "TWK"), 30, diff, recentSet, "STAN", "TWK", 4);
        const pTiu = pickStrictTiered(STATIC_QUESTIONS.filter(q => q.subtes === "TIU"), 35, diff, recentSet, "STAN", "TIU", 7);
        const pTkp = pickStrictTiered(STATIC_QUESTIONS.filter(q => q.subtes === "TKP"), 45, diff, recentSet, "STAN", "TKP", 3);
        questions = pTwk.concat(shuffle(pTiu), pTkp).map(q => this.shuffleQuestionOptions(q));
      } else {
        const scope = document.getElementById("toSnbtScope").value;
        const realSpec = {
          PU:  { q: 30, m: 30, v: 4 },
          PPU: { q: 20, m: 15, v: 2 },
          PBM: { q: 20, m: 25, v: 3 },
          PK:  { q: 20, m: 20, v: 5 },
          LBI: { q: 30, m: 42, v: 4 },
          LBE: { q: 20, m: 20, v: 2 },
          PM:  { q: 20, m: 42, v: 5 }
        };
        if (scope === "ALL_REAL") {
          track = "SNBT Paket Penuh Realistis (160 Soal)";
          durationMin = 194;
          Object.entries(realSpec).forEach(([s, sp]) => {
            questions = questions.concat(pickStrictTiered(SNBT_QUESTIONS.filter(q => q.subtes === s), sp.q, diff, recentSet, "SNBT", s, sp.v));
          });
        } else if (scope === "ALL") {
          track = "SNBT Paket Ringkas (49 Soal)";
          durationMin = 60;
          Object.keys(realSpec).forEach(s => {
            const vq = (s === "PK" || s === "PM") ? 2 : (s === "PU" ? 1 : 0);
            questions = questions.concat(pickStrictTiered(SNBT_QUESTIONS.filter(q => q.subtes === s), 7, diff, recentSet, "SNBT", s, vq));
          });
        } else {
          const sp = realSpec[scope] || { q: 20, m: 25, v: 3 };
          track = `SNBT Subtes ${scope} (${sp.q} Soal)`;
          durationMin = sp.m;
          questions = pickStrictTiered(SNBT_QUESTIONS.filter(q => q.subtes === scope), sp.q, diff, recentSet, "SNBT", scope, sp.v);
        }
        questions = questions.map(q => this.shuffleQuestionOptions(q));
      }

      // Record transparent tier composition
      const tierStats = { Sulit: 0, Sedang: 0, Mudah: 0, staticCount: 0, generatedCount: 0 };
      questions.forEach(q => {
        const k = q.kesulitan === "Sulit" ? "Sulit" : (q.kesulitan === "Mudah" ? "Mudah" : "Sedang");
        tierStats[k] += 1;
        if (q.isGenerated) tierStats.generatedCount += 1;
        else tierStats.staticCount += 1;
      });

      prog.recentTryOutIds = Array.from(new Set(questions.map(q => q.id).concat(prog.recentTryOutIds || []))).slice(0, 220);
      this.saveCurrentProgress(prog);

      this.timerHidden = false;
      this._fiveMinWarned = false;
      const activeDiv = document.getElementById("tryoutActive");
      if (activeDiv) activeDiv.className = "";
      const timerEl = document.getElementById("catTimer");
      if (timerEl) timerEl.style.visibility = "visible";
      const tBtn = document.getElementById("toggleTimerVisBtn");
      if (tBtn) tBtn.textContent = "👁️";

      this.toState = {
        mode: this.activeMode,
        participant: participant,
        track: track,
        difficulty: diff,
        tierStats: tierStats,
        durationMin: durationMin,
        remainingSec: durationMin * 60,
        questions: questions,
        answers: {},
        doubts: {},
        currentIdx: 0,
        finished: false,
        timeSpent: {}
      };
      this._catQuestionStartMs = Date.now();

      document.getElementById("tryoutSetup").style.display = "none";
      document.getElementById("tryoutResult").style.display = "none";
      activeDiv.style.display = "block";
      document.getElementById("catParticipantLabel").textContent = participant;
      const dm = V14_DIFF_META[diff];
      const trackEl = document.getElementById("catTrackLabel");
      trackEl.textContent = `${track} • ${dm.label}`;
      trackEl.className = "badge " + dm.cls;
      trackEl.style.cssText = "";
      document.getElementById("catTotalCount").textContent = questions.length;

      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.chime) SoundEffectEngine.chime();
      this.renderCatQuestion();
      this.renderCatNumGrid();
      this.startTryOutTimer();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    finishTryOut() {
      if (this.toState && this.toState.isSd) return _t1FinishTryOut();
      const ts = this.toState ? this.toState.tierStats : null;
      const diff = this.toState ? normDiff(this.toState.difficulty) : "MEDIUM";
      _t1FinishTryOut();
      const resDiv = document.getElementById("tryoutResult");
      if (!resDiv || !ts) return;
      const dm = V14_DIFF_META[diff];
      const box = document.createElement("div");
      box.className = "card";
      box.style.cssText = "padding:12px 16px; border-left:5px solid var(--primary); background:var(--surface-alt);";
      box.innerHTML =
        `<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; font-size:0.86rem;">` +
        `<strong>📊 Transparansi Komposisi Tier Kesulitan (${dm.label}):</strong>` +
        `<div style="display:flex; flex-wrap:wrap; gap:6px;">` +
        `<span class="badge badge-sulit">🔴 Sulit: ${ts.Sulit}</span>` +
        `<span class="badge badge-sedang">🟡 Sedang: ${ts.Sedang}</span>` +
        `<span class="badge badge-mudah">🟢 Mudah: ${ts.Mudah}</span>` +
        `<span class="badge badge-custom">📚 Statis: ${ts.staticCount} &bull; ⚙️ Generator v14: ${ts.generatedCount}</span>` +
        `</div></div>`;
      if (resDiv.children.length > 1) resDiv.insertBefore(box, resDiv.children[1]);
      else resDiv.appendChild(box);
    }
  });
})();


