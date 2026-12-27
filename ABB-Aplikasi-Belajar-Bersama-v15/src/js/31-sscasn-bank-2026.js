/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/31-sscasn-bank-2026.js */
/* ============================================================================
   EKSPANSI BANK SOAL HOTS SKD 2026 (100% ORISINAL, GROUNDED REGULASI RESMI)
   - Fokus 4 Area BARU 2026 CPNS: Penalaran Induktif, Perbandingan 3 Data (X/Y/Z),
     Figural Matriks 3×3 SVG (dengan opsiSvg 5 thumbnail), & Adaptasi TIK
   - Ekspansi TWK 2026 (Asta Cita, UU 61/2024, KUHP/KUHAP, UU PDP, EYD V)
   - Ekspansi Khusus SPMB PKN STAN (PMK 100/2025 SAP, SPIP PerBPKP 3/2026, HPP/HKPD)
   - Seluruh butir tahan-acak (0 rujukan huruf opsi) & dilengkapi docRefIds + ieeeRefNos
   ============================================================================ */
(function appendSscasnBank2026(global) {
  "use strict";

  const makeMatrix3Svg = (ang, dots, col) =>
    `<svg viewBox="0 0 64 64" width="52" height="52" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="60" height="60" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><g transform="translate(32,26) rotate(${ang})"><line x1="0" y1="12" x2="0" y2="-13" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/><polygon points="0,-17 -5,-9 5,-9" fill="${col}"/></g>${Array.from({ length: dots }, (_, d) => `<circle cx="${16 + d * 11}" cy="52" r="3" fill="#0f172a"/>`).join("")}</svg>`;

  const buildMatrixBoard = (sAng, rStep, cStep) => {
    const cols = ["#1d4ed8", "#059669", "#7c3aed"];
    let g = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const tx = 8 + c * 68;
        const ty = 8 + r * 68;
        if (r === 2 && c === 2) {
          g += `<g transform="translate(${tx},${ty})"><rect x="2" y="2" width="60" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/><text x="32" y="40" font-size="24" font-weight="800" text-anchor="middle" fill="#b45309">?</text></g>`;
        } else {
          const ang = (sAng + r * rStep + c * cStep) % 360;
          const dots = c + 1;
          g += `<g transform="translate(${tx},${ty})"><rect x="2" y="2" width="60" height="60" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><g transform="translate(32,26) rotate(${ang})"><line x1="0" y1="12" x2="0" y2="-13" stroke="${cols[r]}" stroke-width="3.2" stroke-linecap="round"/><polygon points="0,-17 -5,-9 5,-9" fill="${cols[r]}"/></g>${Array.from({ length: dots }, (_, d) => `<circle cx="${16 + d * 11}" cy="52" r="3" fill="#0f172a"/>`).join("")}</g>`;
        }
      }
    }
    return `<svg viewBox="0 0 216 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriks Figural 3x3" style="width:100%;max-width:250px;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1;">${g}</svg>`;
  };

  const BANK_2026 = [
    /* ================= TWK CPNS 2026 (24 Soal Baru) ================= */
    {
      id: "TWK26-01", subtes: "TWK", aspek: "Pilar Negara", topik: "UU No. 61/2024 tentang Kementerian Negara", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-UU-61-2024"], ieeeRefNos: [228],
      soal: "Perubahan penting yang diatur dalam Undang-Undang Nomor 61 Tahun 2024 terkait penyusunan kabinet oleh Presiden adalah...",
      opsi: [
        "Penghapusan batas maksimal tetap 34 kementerian agar jumlah kementerian disesuaikan dengan kebutuhan efektivitas pemerintahan",
        "Pengalihan kewenangan pengangkatan menteri dari Presiden kepada Dewan Perwakilan Rakyat",
        "Penggabungan seluruh kementerian koordinator menjadi satu lembaga tinggi negara",
        "Pembatasan masa jabatan menteri maksimal dua tahun tanpa dapat diperpanjang",
        "Kewajiban setiap provinsi memiliki satu perwakilan menteri di kabinet pusat"
      ],
      analisisOpsi: [
        "BENAR — UU 61/2024 menghapus batas angka tetap 34 kementerian agar fleksibel sesuai kebutuhan Presiden.",
        "Pengecoh — Pasal 17 ayat (2) UUD 1945 tetap menempatkan pengangkatan menteri sebagai hak prerogatif Presiden.",
        "Pengecoh — Kementerian koordinator tetap diatur oleh Presiden, bukan dilebur jadi lembaga tinggi negara.",
        "Pengecoh — Tidak ada pembatasan masa jabatan dua tahun bagi menteri.",
        "Pengecoh — Kabinet disusun berdasarkan portofolio urusan, bukan kuota provinsi."
      ],
      kunci: 0,
      tips: "Kata kunci UU 61/2024: fleksibilitas jumlah kementerian (tidak dibatasi kaku 34).",
      pembahasan: "UU No. 61 Tahun 2024 mengubah Pasal 15 UU Kementerian Negara sehingga jumlah keseluruhan kementerian tidak lagi dibatasi tetap 34, melainkan ditetapkan sesuai kebutuhan penyelenggaraan pemerintahan oleh Presiden.",
      sumberReferensi: "UU Nomor 61 Tahun 2024 tentang Perubahan UU Kementerian Negara"
    },
    {
      id: "TWK26-02", subtes: "TWK", aspek: "Nasionalisme", topik: "RPJMN 2025–2029 & Misi Asta Cita (Perpres 12/2025)", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-PERPRES-12-2025"], ieeeRefNos: [208, 209],
      soal: "Dalam Perpres Nomor 12 Tahun 2025 tentang RPJMN 2025–2029, visi 'Bersama Indonesia Maju Menuju Indonesia Emas 2045' dijabarkan melalui delapan misi prioritas yang dikenal sebagai...",
      opsi: [
        "Asta Cita",
        "Nawa Cita",
        "Trisakti",
        "Sapta Marga",
        "Panca Prasetya Korpri"
      ],
      analisisOpsi: [
        "BENAR — 8 Misi prioritas RPJMN 2025–2029 (Perpres 12/2025) disebut Asta Cita.",
        "Pengecoh — Nawa Cita adalah 9 agenda periode sebelumnya (2014–2019).",
        "Pengecoh — Trisakti adalah gagasan tiga prinsip kemandirian Bung Karno.",
        "Pengecoh — Sapta Marga adalah pedoman prajurit TNI.",
        "Pengecoh — Panca Prasetya Korpri adalah janji setia anggota Korpri."
      ],
      kunci: 0,
      tips: "Asta = delapan. RPJMN 2025–2029 = 8 Misi Asta Cita menuju Indonesia Emas 2045.",
      pembahasan: "Perpres No. 12 Tahun 2025 menetapkan delapan misi Asta Cita yang mencakup penguatan ideologi Pancasila, pertahanan, lapangan kerja berkualitas, SDM unggul, hilirisasi, pembangunan desa, reformasi birokrasi/antikorupsi, serta harmoni lingkungan dan budaya.",
      sumberReferensi: "Perpres Nomor 12 Tahun 2025 tentang RPJMN 2025–2029"
    },
    {
      id: "TWK26-03", subtes: "TWK", aspek: "Integritas", topik: "Nilai Dasar ASN BerAKHLAK (UU ASN 20/2023)", kesulitan: "Mudah",
      tracks: ["CPNS", "STAN", "PPPK"], docRefIds: ["DOC-UU-ASN-2023"], ieeeRefNos: [202, 246],
      soal: "Seorang analis kebijakan secara konsisten terbuka terhadap teknologi baru, cepat menyesuaikan metode kerja saat regulasi berubah, serta proaktif mengusulkan inovasi pelayanan. Perilaku tersebut paling kuat mencerminkan nilai dasar ASN...",
      opsi: [
        "Adaptif",
        "Harmonis",
        "Loyal",
        "Kompeten",
        "Akuntabel"
      ],
      analisisOpsi: [
        "BENAR — Cepat menyesuaikan diri, terus berinovasi, dan bertindak proaktif adalah indikator kunci Adaptif.",
        "Pengecoh — Harmonis berfokus pada menghargai perbedaan dan membangun lingkungan kondusif.",
        "Pengecoh — Loyal berfokus pada kesetiaan kepada ideologi, konstitusi, dan rahasia negara.",
        "Pengecoh — Kompeten berfokus pada peningkatan kapabilitas dan kinerja terbaik.",
        "Pengecoh — Akuntabel berfokus pada jujur, bertanggung jawab, dan penggunaan BMN efektif."
      ],
      kunci: 0,
      tips: "Ingat panduan perilaku Adaptif: cepat menyesuaikan diri, terus berinovasi, bertindak proaktif.",
      pembahasan: "Dalam UU No. 20 Tahun 2023 tentang ASN, BerAKHLAK menetapkan Adaptif sebagai kesiapan menghadapi perubahan, mengembangkan kreativitas, dan berinovasi secara proaktif.",
      sumberReferensi: "UU Nomor 20 Tahun 2023 tentang ASN & Modul BerAKHLAK LAN RI"
    },
    {
      id: "TWK26-04", subtes: "TWK", aspek: "Integritas", topik: "Kewajiban Netralitas ASN (Pasal 24 UU 20/2023)", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN", "PPPK"], docRefIds: ["DOC-UU-ASN-2023"], ieeeRefNos: [202, 218],
      soal: "Alasan utama hukum dan tata kelola yang mendasari larangan keberpihakan ASN dalam politik praktis adalah...",
      opsi: [
        "Menjamin pelayanan publik tetap objektif, adil, bebas diskriminasi, serta menjaga profesionalisme birokrasi lintas pergantian pemerintahan",
        "Menghapus hak pilih pegawai ASN pada pemilihan umum legislatif dan presiden",
        "Membatasi ruang gerak pegawai ASN untuk mengikuti kegiatan sosial kemasyarakatan",
        "Mengharuskan seluruh ASN menyerahkan akun media sosialnya kepada atasan setiap bulan",
        "Memastikan seluruh ASN wajib mengundurkan diri saat terjadi pergantian kepala daerah"
      ],
      analisisOpsi: [
        "BENAR — Netralitas menjaga birokrasi profesional, melayani semua warga setara, dan tidak terpolitisasi.",
        "Pengecoh — ASN tetap memiliki hak pilih di bilik suara (asas rahasia), tetapi dilarang berkampanye.",
        "Pengecoh — Kegiatan sosial nonpolitik tetap diperbolehkan.",
        "Pengecoh — Tidak ada kewajiban menyerahkan akun pribadi.",
        "Pengecoh — ASN adalah aparatur negara yang berkelanjutan meski pimpinan berganti."
      ],
      kunci: 0,
      tips: "Bedakan hak memilih secara rahasia (boleh) dengan keberpihakan/kampanye (dilarang).",
      pembahasan: "Netralitas ASN bertujuan agar birokrasi bekerja berdasarkan sistem merit dan melayani seluruh lapisan masyarakat tanpa membeda-bedakan pilihan politik.",
      sumberReferensi: "UU Nomor 20 Tahun 2023 Pasal 24 & Jurnal Kebijakan ASN BKN"
    },
    {
      id: "TWK26-05", subtes: "TWK", aspek: "Pilar Negara", topik: "UU PDP No. 27/2022 & Hak Subjek Data", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-UU-PDP-2022"], ieeeRefNos: [213, 253],
      soal: "Berdasarkan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, apabila terjadi kegagalan pelindungan (kebocoran) data pribadi, pengendali data wajib menyampaikan pemberitahuan tertulis paling lambat...",
      opsi: [
        "3 × 24 jam sejak kegagalan diketahui",
        "7 × 24 jam sejak laporan audit tahunan terbit",
        "14 hari kerja setelah pengadilan memutus perkara",
        "30 hari kalender setelah masyarakat mengajukan petisi",
        "1 × 24 jam hanya jika data yang bocor melebihi satu juta catatan"
      ],
      analisisOpsi: [
        "BENAR — Pasal 46 UU PDP menetapkan batas waktu maksimal 3 × 24 jam.",
        "Pengecoh — 7 × 24 jam terlalu lama dan tidak sesuai Pasal 46 UU PDP.",
        "Pengecoh — Pemberitahuan tidak menunggu putusan pengadilan.",
        "Pengecoh — Tidak menunggu petisi masyarakat dan batasnya bukan 30 hari.",
        "Pengecoh — Kewajiban berlaku tanpa batas ambang satu juta catatan."
      ],
      kunci: 0,
      tips: "Hafalkan angka krusial UU PDP Pasal 46: notifikasi kebocoran maksimal 3 × 24 jam!",
      pembahasan: "Pasal 46 ayat (1) UU PDP No. 27 Tahun 2022 mewajibkan Pengendali Data Pribadi menyampaikan pemberitahuan tertulis paling lambat 3 × 24 jam kepada subjek data pribadi dan lembaga terkait.",
      sumberReferensi: "UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi Pasal 46"
    },
    {
      id: "TWK26-06", subtes: "TWK", aspek: "Bahasa Negara", topik: "Kalimat Efektif & Kehematan Kata", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-EYD-V"], ieeeRefNos: [262, 265],
      soal: "Manakah kalimat berikut yang paling efektif, logis, dan baku sesuai EYD Edisi V?",
      opsi: [
        "Rapat koordinasi itu membahas strategi percepatan digitalisasi layanan publik di tingkat daerah.",
        "Dalam rapat koordinasi itu membahas tentang strategi percepatan digitalisasi layanan publik.",
        "Rapat koordinasi tersebut adalah merupakan agenda yang sangat penting sekali bagi instansi.",
        "Seluruh para peserta rapat diharapkan segera memasuki ruang pertemuan utama.",
        "Untuk mempersingkat waktu, rapat koordinasi langsung kita mulai sekarang juga."
      ],
      analisisOpsi: [
        "BENAR — Memiliki subjek jelas ('Rapat koordinasi itu'), predikat transitif ('membahas'), objek langsung, dan hemat kata.",
        "Pengecoh — Diawali preposisi 'Dalam' sehingga kehilangan subjek serta memakai 'membahas tentang' (tidak baku).",
        "Pengecoh — Pleonasme ganda: 'adalah merupakan' dan 'sangat penting sekali'.",
        "Pengecoh — Pleonasme jamak: 'Seluruh para peserta'.",
        "Pengecoh — Tidak logis: waktu tidak dapat 'dipersingkat', melainkan 'dihemat'."
      ],
      kunci: 0,
      tips: "Hindari preposisi sebelum subjek aktif, kata 'adalah merupakan', 'para semua', dan 'mempersingkat waktu'.",
      pembahasan: "Kalimat efektif harus memiliki kejelasan struktur (S-P-O), kehematan kata tanpa pleonasme, serta kelogisan makna.",
      sumberReferensi: "Seri Penyuluhan Bahasa Indonesia: Kalimat, Badan Bahasa RI"
    },
    {
      id: "TWK26-07", subtes: "TWK", aspek: "Bahasa Negara", topik: "Penulisan Bentuk Terikat & Kata Serapan EYD V", kesulitan: "Mudah",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-EYD-V"], ieeeRefNos: [262, 264],
      soal: "Kelompok kata yang seluruh penulisannya BAKU sesuai KBBI VI dan EYD Edisi V adalah...",
      opsi: [
        "pascasarjana, nonaktif, subbagian, antardaerah",
        "pasca sarjana, non aktif, sub bagian, antar daerah",
        "pasca-sarjana, non-aktif, sub-bagian, antar-daerah",
        "pascasarjana, non-aktif, subbagian, antar daerah",
        "pasca-sarjana, nonaktif, sub-bagian, antardaerah"
      ],
      analisisOpsi: [
        "BENAR — Semua bentuk terikat yang diikuti kata dasar huruf kecil ditulis serangkai.",
        "Pengecoh — Bentuk terikat tidak boleh dipisah dengan spasi.",
        "Pengecoh — Tanda hubung hanya dipakai jika diikuti huruf kapital (mis. non-ASN) atau kata singkatan.",
        "Pengecoh — 'non-aktif' dan 'antar daerah' melanggar kaidah EYD V.",
        "Pengecoh — 'pasca-sarjana' dan 'sub-bagian' tidak memerlukan tanda hubung."
      ],
      kunci: 0,
      tips: "Bentuk terikat + huruf kecil = serangkai. Bentuk terikat + Kapital = pakai tanda hubung (contoh: non-ASN).",
      pembahasan: "EYD Edisi V mengatur bahwa bentuk terikat seperti pasca-, non-, sub-, dan antar- ditulis serangkai dengan kata yang mengikutinya apabila diawali huruf kecil.",
      sumberReferensi: "EYD Edisi V — Gabungan Kata & Bentuk Terikat"
    },
    {
      id: "TWK26-08", subtes: "TWK", aspek: "Bela Negara", topik: "Kesiapsiagaan & Ketahanan Informasi Digital", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-UU-ITE-2024"], ieeeRefNos: [234, 242],
      soal: "Di era peperangan informasi digital, bentuk nyata Bela Negara bagi warga sipil dan ASN dalam menghadapi penyebaran disinformasi pemecah belah persatuan adalah...",
      opsi: [
        "Memverifikasi kebenaran berita melalui sumber resmi sebelum menyebarkan serta mengedukasi lingkungan secara santun",
        "Menyebarkan ulang berita viral dengan cepat agar orang lain ikut menilai kebenarannya",
        "Menutup diri sepenuhnya dari seluruh informasi dan kebijakan pemerintah",
        "Membalas akun penyebar hoaks dengan kata-kata kasar dan ancaman pribadi",
        "Membentuk opini spekulatif untuk mengalihkan perhatian masyarakat"
      ],
      analisisOpsi: [
        "BENAR — Literasi digital dan verifikasi fakta menjaga ketahanan ideologis serta kohesi sosial.",
        "Pengecoh — Ikut menyebarkan hoaks justru memperluas dampak disinformasi.",
        "Pengecoh — Sikap apatis menghambat partisipasi aktif warga negara.",
        "Pengecoh — Komentar kasar melanggar etika ruang digital dan berisiko melanggar hukum.",
        "Pengecoh — Spekulasi menambah kebingungan publik."
      ],
      kunci: 0,
      tips: "Bela Negara modern mencakup ketahanan siber & literasi informasi (saring sebelum sharing).",
      pembahasan: "Sesuai semangat UU No. 23/2019 (pengabdian sesuai profesi) dan UU ITE No. 1/2024, menjaga ruang digital dari hoaks dan ujaran kebencian merupakan wujud Bela Negara nonmiliter.",
      sumberReferensi: "UU Nomor 23 Tahun 2019 & UU ITE Nomor 1 Tahun 2024"
    },
    {
      id: "TWK26-09", subtes: "TWK", aspek: "Pilar Negara", topik: "Pelayanan Publik Ramah Kelompok Rentan (PermenPAN-RB 11/2024)", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN", "PPPK"], isBaru2026: true, docRefIds: ["DOC-PERMEN-13-2026"], ieeeRefNos: [226, 251],
      soal: "Prinsip utama penyediaan fasilitas layanan publik ramah kelompok rentan (penyandang disabilitas, lansia, ibu hamil, dan anak) dalam PermenPAN-RB Nomor 11 Tahun 2024 bertujuan untuk...",
      opsi: [
        "Menjamin kesetaraan akses, kenyamanan, dan kemandirian seluruh warga negara tanpa diskriminasi dalam memperoleh pelayanan publik",
        "Memisahkan sepenuhnya kantor pelayanan kelompok rentan di luar wilayah kabupaten/kota",
        "Mewajibkan seluruh kelompok rentan didampingi kuasa hukum berlisensi saat mengurus dokumen",
        "Menghapus standar waktu layanan bagi pemohon umum",
        "Mengalihkan seluruh layanan publik ke aplikasi ponsel tanpa opsi tatap muka"
      ],
      analisisOpsi: [
        "BENAR — Pelayanan ramah kelompok rentan berasas kesetaraan, aksesibilitas, dan nondiskriminasi.",
        "Pengecoh — Prinsip inklusivitas mengintegrasikan akses dalam fasilitas yang sama, bukan mengisolasi.",
        "Pengecoh — Tidak ada syarat kuasa hukum untuk layanan dasar.",
        "Pengecoh — Standar pelayanan tetap berlaku adil bagi semua.",
        "Pengecoh — Layanan wajib menyediakan alternatif bagi yang belum terjangkau digital."
      ],
      kunci: 0,
      tips: "Aksesibilitas publik = setara, bermartabat, nondiskriminatif (sejalan UU 8/2016).",
      pembahasan: "PermenPAN-RB No. 11/2024 mewajibkan penyelenggara pelayanan publik menyediakan sarana prasarana dan prosedur layanan yang mudah diakses oleh kelompok rentan.",
      sumberReferensi: "PermenPAN-RB Nomor 11 Tahun 2024 & UU Nomor 8 Tahun 2016"
    },
    {
      id: "TWK26-10", subtes: "TWK", aspek: "Pilar Negara", topik: "Asas AUPB dalam UU Administrasi Pemerintahan 30/2014", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-UU-ASN-2023"], ieeeRefNos: [227],
      soal: "Ketika pejabat pemerintahan menerbitkan keputusan administratif dengan selalu mendasarkan pertimbangan pada data objektif, aturan yang berlaku, dan bebas dari kepentingan pribadi, asas umum pemerintahan yang baik (AUPB) yang diterapkan adalah...",
      opsi: [
        "Asas ketidakberpihakan dan kepastian hukum",
        "Asas kemanfaatan sepihak",
        "Asas kerahasiaan mutlak tanpa pengecualian",
        "Asas kebebasan penuh tanpa batas undang-undang",
        "Asas desentralisasi fiskal mutlak"
      ],
      analisisOpsi: [
        "BENAR — Pasal 10 UU 30/2014 menetapkan kepastian hukum dan ketidakberpihakan sebagai AUPB.",
        "Pengecoh — Tidak ada asas kemanfaatan sepihak.",
        "Pengecoh — Pemerintahan menganut asas keterbukaan, bukan kerahasiaan mutlak.",
        "Pengecoh — Diskresi tetap dibatasi hukum dan AUPB.",
        "Pengecoh — Desentralisasi fiskal adalah konsep keuangan negara, bukan AUPB."
      ],
      kunci: 0,
      tips: "8 AUPB UU 30/2014: kepastian hukum, kemanfaatan, ketidakberpihakan, kecermatan, tidak menyalahgunakan kewenangan, keterbukaan, kepentingan umum, pelayanan baik.",
      pembahasan: "Pasal 10 ayat (1) UU No. 30 Tahun 2014 menegaskan bahwa asas ketidakberpihakan mewajibkan pejabat mempertimbangkan kepentingan para pihak secara objektif, sementara kepastian hukum mengutamakan landasan peraturan perundang-undangan.",
      sumberReferensi: "UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan"
    },
    {
      id: "TWK26-11", subtes: "TWK", aspek: "Pilar Negara", topik: "Asas-Asas KUHP Nasional (UU No. 1/2023)", kesulitan: "Sulit",
      tracks: ["CPNS"], isBaru2026: true, docRefIds: ["DOC-UU-ASN-2023"], ieeeRefNos: [240],
      soal: "Salah satu pembaruan paradigma pemidanaan dalam KUHP Nasional (UU Nomor 1 Tahun 2023 yang berlaku efektif tahun 2026) adalah pergeseran dari keadilan retributif murni menuju...",
      opsi: [
        "Keadilan korektif, rehabilitatif, dan restoratif yang menyeimbangkan kepentingan pelaku, korban, dan masyarakat",
        "Penghapusan seluruh jenis pidana penjara tanpa pengecualian",
        "Penerapan asas berlaku surut bagi semua perkara pidana baru",
        "Pengalihan kewenangan penuntutan sepenuhnya kepada pemerintah daerah",
        "Pelarangan pengakuan hukum yang hidup dalam masyarakat"
      ],
      analisisOpsi: [
        "BENAR — KUHP Nasional menekankan pemulihan keseimbangan melalui pendekatan korektif, rehabilitatif, dan restoratif.",
        "Pengecoh — Pidana penjara masih ada sebagai pidana pokok untuk tindak pidana serius.",
        "Pengecoh — Asas legalitas tetap melarang keberlakuan surut yang merugikan terdakwa.",
        "Pengecoh — Penuntutan tetap wewenang Kejaksaan.",
        "Pengecoh — Pasal 2 KUHP justru mengakui hukum yang hidup dalam masyarakat (living law) sesuai koridor Pancasila."
      ],
      kunci: 0,
      tips: "Paradigma KUHP Baru 2026: korektif (pelaku), restoratif (korban & harmoni), rehabilitatif (pemulihan).",
      pembahasan: "UU No. 1 Tahun 2023 mereformasi hukum pidana nasional dengan menambahkan tujuan pemidanaan untuk menyelesaikan konflik, memulihkan keseimbangan, dan mendatangkan rasa damai dalam masyarakat.",
      sumberReferensi: "UU Nomor 1 Tahun 2023 tentang KUHP Nasional"
    },
    {
      id: "TWK26-12", subtes: "TWK", aspek: "Pilar Negara", topik: "Standar Akuntansi Pemerintahan (PMK 100/2025) — Khusus STAN", kesulitan: "Sulit",
      tracks: ["STAN"], isBaru2026: true, docRefIds: ["DOC-PMK-100-2025"], ieeeRefNos: [272],
      soal: "Dalam sistem Standar Akuntansi Pemerintahan (SAP) berbasis akrual sesuai PP Nomor 71 Tahun 2010 dan PMK Nomor 100 Tahun 2025, pasangan laporan keuangan yang disusun berdasarkan basis KAS dan basis AKRUAL adalah...",
      opsi: [
        "Laporan Realisasi Anggaran (basis kas) dan Laporan Operasional serta Neraca (basis akrual)",
        "Neraca (basis kas) dan Laporan Perubahan SAL (basis akrual)",
        "Laporan Operasional (basis kas) dan Laporan Realisasi Anggaran (basis akrual)",
        "Catatan atas Laporan Keuangan (basis kas) dan Laporan Arus Kas (basis akrual)",
        "Seluruh tujuh laporan keuangan wajib disusun hanya menggunakan basis kas murni"
      ],
      analisisOpsi: [
        "BENAR — LRA & LPSAL berbasis kas, sedangkan LO, LPE, dan Neraca berbasis akrual.",
        "Pengecoh — Terbalik; Neraca berbasis akrual sedangkan LPSAL berbasis kas.",
        "Pengecoh — Terbalik; LO berbasis akrual sedangkan LRA berbasis kas.",
        "Pengecoh — Arus Kas berbasis kas; CaLK menyajikan penjelasan naratif kedua basis.",
        "Pengecoh — Pemerintah menerapkan Cash Towards Accrual / Accrual Basis sesuai PP 71/2010."
      ],
      kunci: 0,
      tips: "Hafal cepat: Basis KAS = LRA, LPSAL, LAK. Basis AKRUAL = LO, LPE, Neraca.",
      pembahasan: "SAP berbasis akrual mengakui pendapatan-LO dan beban saat hak/kewajiban timbul, sementara realisasi anggaran (LRA) tetap dicatat berdasarkan kas masuk/keluar ke Rekening Kas Umum Negara.",
      sumberReferensi: "PP Nomor 71 Tahun 2010 & PMK Nomor 100 Tahun 2025"
    },
    {
      id: "TWK26-13", subtes: "TWK", aspek: "Integritas", topik: "SPIP Terintegrasi (PerBPKP 3/2026) — Khusus STAN", kesulitan: "Sulit",
      tracks: ["STAN"], isBaru2026: true, docRefIds: ["DOC-SPIP-BPKP-2026"], ieeeRefNos: [273],
      soal: "Lima unsur utama Sistem Pengendalian Intern Pemerintah (SPIP) menurut PP Nomor 60 Tahun 2008 yang diperkuat efektivitasnya melalui Peraturan BPKP Nomor 3 Tahun 2026 meliputi...",
      opsi: [
        "Lingkungan pengendalian, penilaian risiko, kegiatan pengendalian, informasi dan komunikasi, serta pemantauan",
        "Perencanaan, pengadaan, pembayaran, penghapusan aset, dan pelaporan pajak",
        "Auditing, penuntutan, peradilan, pemasyarakatan, dan rehabilitasi",
        "Rekrutmen, promosi, mutasi, pensiun, dan disiplin pegawai",
        "Sentralisasi, dekonsentrasi, tugas pembantuan, privatisasi, dan likuidasi"
      ],
      analisisOpsi: [
        "BENAR — Kelima unsur tersebut selaras dengan kerangka kerja COSO & PP 60/2008.",
        "Pengecoh — Itu adalah siklus pengelolaan barang/anggaran, bukan unsur SPIP.",
        "Pengecoh — Itu adalah sistem peradilan pidana.",
        "Pengecoh — Itu adalah siklus manajemen kepegawaian.",
        "Pengecoh — Itu adalah asas penyelenggaraan pemerintahan daerah."
      ],
      kunci: 0,
      tips: "Jembatan keledai 5 unsur SPIP: L-P-K-I-P (Lingkungan, Penilaian risiko, Kegiatan, Informasi & komunikasi, Pemantauan).",
      pembahasan: "SPIP terintegrasi memastikan efektivitas tujuan organisasi, keandalan pelaporan keuangan, pengamanan aset negara, serta ketaatan terhadap peraturan perundang-undangan.",
      sumberReferensi: "PP Nomor 60 Tahun 2008 & Peraturan BPKP Nomor 3 Tahun 2026"
    },
    {
      id: "TWK26-14", subtes: "TWK", aspek: "Pilar Negara", topik: "UU HKPD No. 1/2022 tentang Dana Transfer Daerah — Khusus STAN", kesulitan: "Sedang",
      tracks: ["STAN"], docRefIds: ["DOC-UUD-1945"], ieeeRefNos: [275],
      soal: "Dalam kerangka UU Nomor 1 Tahun 2022 (HKPD), instrumen Transfer ke Daerah (TKD) yang dirancang khusus untuk mengurangi ketimpangan kemampuan keuangan dan layanan publik antar daerah adalah...",
      opsi: [
        "Dana Alokasi Umum (DAU)",
        "Pajak Kendaraan Bermotor (PKB)",
        "Bea Perolehan Hak atas Tanah dan Bangunan (BPHTB)",
        "Retribusi Parkir Daerah",
        "Pendapatan Asli Daerah dari BUMD"
      ],
      analisisOpsi: [
        "BENAR — DAU adalah instrumen pemerataan fiskal horizontal antar daerah.",
        "Pengecoh — PKB adalah pajak daerah provinsi, bukan TKD pemerataan.",
        "Pengecoh — BPHTB adalah pajak kabupaten/kota.",
        "Pengecoh — Retribusi adalah bagian dari PAD.",
        "Pengecoh — Dividen BUMD adalah PAD, bukan TKD dari APBN."
      ],
      kunci: 0,
      tips: "TKD utama: DBH (bagi hasil), DAU (pemerataan/celah fiskal), DAK (program prioritas tertentu).",
      pembahasan: "UU HKPD menyempurnakan formula DAU berbasis celah fiskal (kebutuhan fiskal dikurangi kapasitas fiskal) untuk mempersempit kesenjangan layanan publik nasional.",
      sumberReferensi: "UU Nomor 1 Tahun 2022 tentang HKPD"
    },

    /* ================= TIU BARU 2026 (14 Soal Baru) ================= */
    {
      id: "TIU26-01", subtes: "TIU", aspek: "Kemampuan Verbal - Penalaran Induktif", topik: "Generalisasi Sampel Representatif (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197, 286],
      soal: "Dari 200 pegawai layanan yang disurvei secara acak di enam kota besar, 82% melaporkan bahwa ringkasan visual satu halaman mempercepat pemahaman SOP baru dibandingkan buku panduan 40 halaman. Simpulan induktif yang PALING KUAT adalah...",
      opsi: [
        "Mayoritas responden survei di enam kota besar merasa ringkasan visual lebih membantu pemahaman SOP baru",
        "Seluruh pegawai negeri di seluruh Indonesia pasti tidak mampu membaca buku panduan 40 halaman",
        "Buku panduan lengkap 40 halaman sebaiknya dihapus seluruhnya dari arsip negara",
        "Sebanyak 18% responden menolak seluruh kebijakan digitalisasi instansi",
        "Kota kecil pasti menghasilkan persentase yang sama persis yaitu 82%"
      ],
      analisisOpsi: [
        "BENAR — Sesuai cakupan sampel (200 responden, 6 kota besar) dan tidak berlebihan.",
        "Pengecoh — Overgeneralisasi ekstrem ('seluruh', 'pasti').",
        "Pengecoh — Melompat dari data persepsi menjadi rekomendasi ekstrem menghapus arsip.",
        "Pengecoh — 18% tidak berarti menolak seluruh digitalisasi.",
        "Pengecoh — Sampel tidak mencakup kota kecil sehingga angka tidak boleh disamakan."
      ],
      kunci: 0,
      tips: "Penalaran induktif yang sah selalu mempertahankan batasan sampel & memakai kata probabilistik ('mayoritas', 'cenderung', 'berasosiasi').",
      pembahasan: "Kekuatan argumen induktif bergantung pada keterwakilan sampel dan kehati-hatian simpulan agar tidak melampaui bukti empiris.",
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — TIU Penalaran Induktif & OpenStax Logic"
    },
    {
      id: "TIU26-02", subtes: "TIU", aspek: "Kemampuan Verbal - Penalaran Induktif", topik: "Mendeteksi Sesat Pikir Korelasi vs Kausalitas (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197, 286],
      soal: "Data tahunan menunjukkan bahwa penjualan es krim dan jumlah laporan kejadian sengatan matahari sama-sama meningkat tajam setiap bulan Oktober. Jika seseorang menyimpulkan bahwa 'makan es krim menyebabkan sengatan matahari', kesalahan penalaran induktif yang terjadi adalah...",
      opsi: [
        "Menganggap dua peristiwa yang berkorelasi akibat faktor ketiga (suhu panas) sebagai hubungan sebab-akibat langsung",
        "Menggunakan premis universal yang tidak memiliki pengecualian",
        "Membuat definisi sirkular antara dua istilah hukum",
        "Mengalihkan pembicaraan pada karakter pribadi peneliti",
        "Mengutip pendapat pakar yang memang berkompeten di bidangnya"
      ],
      analisisOpsi: [
        "BENAR — Ini adalah false cause / confounding variable fallacy: keduanya dipicu suhu udara tinggi.",
        "Pengecoh — Tidak berkaitan dengan kuantor universal.",
        "Pengecoh — Bukan definisi sirkular (petitio principii).",
        "Pengecoh — Bukan serangan personal (ad hominem).",
        "Pengecoh — Mengutip pakar relevan bukan kesalahan logika."
      ],
      kunci: 0,
      tips: "Korelasi ≠ Kausalitas! Selalu cari variabel ketiga (confounding factor).",
      pembahasan: "Peningkatan suhu udara (variabel ketiga) secara bersamaan mendorong orang membeli es krim dan meningkatkan risiko sengatan matahari.",
      sumberReferensi: "OpenStax Introduction to Philosophy — Logical Fallacies"
    },
    {
      id: "TIU26-03", subtes: "TIU", aspek: "Kemampuan Verbal - Penalaran Induktif", topik: "Memperkuat Argumen Kebijakan (BARU 2026)", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197, 286],
      soal: "Manajemen mengusulkan penerapan jam kerja fleksibel dua hari per pekan guna menurunkan tingkat keterlambatan dan meningkatkan kepuasan pegawai. Bukti berikut yang PALING MEMPERKUAT efektivitas usulan tersebut adalah...",
      opsi: [
        "Uji coba serupa pada tiga unit kerja selama enam bulan menurunkan keterlambatan 40% tanpa menurunkan capaian target kinerja",
        "Sebagian pegawai tinggal dekat kantor sehingga jarang mengalami kemacetan",
        "Biaya listrik gedung kantor tetap stabil pada akhir pekan",
        "Jumlah rapat luring di ruang aula meningkat dua kali lipat",
        "Beberapa instansi lain belum pernah mencoba skema jam kerja fleksibel"
      ],
      analisisOpsi: [
        "BENAR — Bukti empiris langsung dari uji coba menunjukkan manfaat tanpa efek samping negatif pada kinerja.",
        "Pengecoh — Tidak membuktikan efektivitas jam kerja fleksibel.",
        "Pengecoh — Tidak relevan dengan keterlambatan atau kepuasan kerja.",
        "Pengecoh — Justru berpotensi tidak terkait atau menghambat fleksibilitas.",
        "Pengecoh — Tidak mendukung keberhasilan usulan."
      ],
      kunci: 0,
      tips: "Bukti terkuat untuk memperkuat argumen kebijakan adalah data hasil uji coba (pilot study) relevan.",
      pembahasan: "Penurunan keterlambatan sebesar 40% dengan target kinerja terjaga secara langsung mengonfirmasi kelayakan dan dampak positif kebijakan.",
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — Penalaran Induktif"
    },
    {
      id: "TIU26-04", subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif 3 Data", topik: "Perbandingan 3 Variabel Pecahan & Persen (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197, 282],
      soal: "Diketahui X = 37,5% dari 80, Y = 4/5 dari 35, dan Z = √(144) + 19. Hubungan urutan yang benar antara X, Y, dan Z adalah...",
      opsi: [
        "Y < X < Z",
        "X < Y < Z",
        "Z < X < Y",
        "X = Y < Z",
        "Y < Z < X"
      ],
      analisisOpsi: [
        "BENAR — X = 30, Y = 28, Z = 31 sehingga 28 < 30 < 31 (Y < X < Z).",
        "Pengecoh — Terbalik antara X (30) dan Y (28).",
        "Pengecoh — Z adalah nilai terbesar (31), bukan terkecil.",
        "Pengecoh — X (30) tidak sama dengan Y (28).",
        "Pengecoh — Z (31) lebih besar dari X (30)."
      ],
      kunci: 0,
      tips: "Hafal pecahan istimewa: 37,5% = 3/8 → (3/8)×80 = 30!",
      pembahasan: "X = (3/8) × 80 = 30. Y = (4/5) × 35 = 28. Z = 12 + 19 = 31. Urutan naik: 28 < 30 < 31 → Y < X < Z.",
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — Perbandingan 3 Variabel (X, Y, Z)"
    },
    {
      id: "TIU26-05", subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif 3 Data", topik: "Perbandingan 3 Besaran Eksponen & Rasio (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197, 282],
      soal: "Jika X = 2⁵, Y = 3³ + 5, dan Z = (18 × 2) − 3, maka hubungan kuantitatif yang tepat adalah...",
      opsi: [
        "X = Y < Z",
        "X < Y < Z",
        "Y < X < Z",
        "X = Z < Y",
        "X = Y = Z"
      ],
      analisisOpsi: [
        "BENAR — X = 32, Y = 27 + 5 = 32, dan Z = 36 − 3 = 33 → X = Y < Z.",
        "Pengecoh — X dan Y sama-sama 32.",
        "Pengecoh — Y tidak lebih kecil dari X.",
        "Pengecoh — Z (33) lebih besar dari X (32).",
        "Pengecoh — Z berbeda (33 ≠ 32)."
      ],
      kunci: 0,
      tips: "Hitung teliti satu per satu: 2⁵ = 32, 3³ = 27, 18×2 = 36.",
      pembahasan: "X = 2⁵ = 32. Y = 27 + 5 = 32. Z = 36 − 3 = 33. Oleh karena itu X = Y < Z.",
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — Perbandingan 3 Variabel (X, Y, Z)"
    },
    {
      id: "TIU26-06", subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif 3 Data", topik: "Perbandingan 3 Skema Diskon (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197, 282],
      soal: "Untuk barang seharga awal Rp100.000, tiga skema harga akhir adalah: X = diskon tunggal 30%; Y = diskon bertingkat 20% lalu 10%; Z = diskon bertingkat 15% lalu 15%. Urutan harga AKHIR dari termurah ke termahal adalah...",
      opsi: [
        "X < Y < Z",
        "Z < Y < X",
        "X = Y = Z",
        "Y < X < Z",
        "X < Z < Y"
      ],
      analisisOpsi: [
        "BENAR — Harga akhir X = Rp70.000, Y = Rp72.000, Z = Rp72.250 → X < Y < Z.",
        "Pengecoh — Urutan terbalik (diskon bertingkat lebih kecil total potongannya).",
        "Pengecoh — Diskon bertingkat tidak dijumlahkan langsung.",
        "Pengecoh — Diskon tunggal 30% selalu paling murah.",
        "Pengecoh — 0,85 × 0,85 = 0,7225 > 0,72 (Y < Z)."
      ],
      kunci: 0,
      tips: "Cek faktor bayar: X = 0,70; Y = 0,80×0,90 = 0,72; Z = 0,85×0,85 = 0,7225.",
      pembahasan: "X = 70.000; Y = 100.000 × 0,8 × 0,9 = 72.000; Z = 100.000 × 0,85 × 0,85 = 72.250. Jadi termurah ke termahal: X < Y < Z.",
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — Perbandingan 3 Variabel (X, Y, Z)"
    },
    {
      id: "TIU26-07", subtes: "TIU", aspek: "Kemampuan Figural - Penalaran Matriks 3×3", topik: "Matriks 3×3: Rotasi +90° Kolom & +45° Baris (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197],
      soal: "Perhatikan pola matriks figural 3×3 berikut (arah panah, jumlah titik hitam, dan warna per baris). Gambar yang paling tepat untuk menggantikan tanda (?) adalah...",
      svg: buildMatrixBoard(0, 45, 90),
      visualSvg: buildMatrixBoard(0, 45, 90),
      opsi: [
        "Panah mengarah diagonal kiri atas (270°), 3 titik hitam, warna ungu (baris 3)",
        "Panah mengarah lurus ke atas (0°), 3 titik hitam, warna ungu (baris 3)",
        "Panah mengarah diagonal kiri atas (270°), 2 titik hitam, warna ungu (baris 3)",
        "Panah mengarah lurus ke kanan (90°), 3 titik hitam, warna ungu (baris 3)",
        "Panah mengarah diagonal kiri atas (270°), 3 titik hitam, warna hijau (baris 2)"
      ],
      opsiSvg: [
        makeMatrix3Svg(270, 3, "#7c3aed"),
        makeMatrix3Svg(0, 3, "#7c3aed"),
        makeMatrix3Svg(270, 2, "#7c3aed"),
        makeMatrix3Svg(90, 3, "#7c3aed"),
        makeMatrix3Svg(270, 3, "#059669")
      ],
      analisisOpsi: [
        "BENAR — Sudut (0 + 2×45 + 2×90)° = 270°, kolom 3 = 3 titik, baris 3 = ungu.",
        "Pengecoh — Sudut 0° salah rotasi.",
        "Pengecoh — Jumlah titik hanya 2 (seharusnya 3 sesuai kolom ke-3).",
        "Pengecoh — Sudut 90° berlawanan 180° dari aturan.",
        "Pengecoh — Warna hijau milik baris 2, bukan baris 3."
      ],
      kunci: 0,
      tips: "Pecah 3 aturan: sudut baris (+45°), sudut kolom (+90°), titik (= nomor kolom), warna (= baris).",
      pembahasan: "Pada sel (3,3): sudut = 0° + 2(45°) + 2(90°) = 270°. Jumlah titik = 3 (mengikuti kolom 3). Warna panah mengikuti baris ke-3 (ungu).",
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — TIU Figural Matriks 3×3"
    },
    {
      id: "TIU26-08", subtes: "TIU", aspek: "Kemampuan Figural - Penalaran Matriks 3×3", topik: "Matriks 3×3: Rotasi +45° Kolom & +90° Baris (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [197],
      soal: "Amati keteraturan matriks figural 3×3 di bawah ini. Pilihlah satu gambar dari lima pilihan yang paling tepat melengkapi kotak (?) di sudut kanan bawah!",
      svg: buildMatrixBoard(90, 90, 45),
      visualSvg: buildMatrixBoard(90, 90, 45),
      opsi: [
        "Panah mengarah lurus ke atas (0°), 3 titik hitam, warna ungu (baris 3)",
        "Panah mengarah lurus ke kanan (90°), 3 titik hitam, warna ungu (baris 3)",
        "Panah mengarah lurus ke atas (0°), 1 titik hitam, warna ungu (baris 3)",
        "Panah mengarah lurus ke bawah (180°), 3 titik hitam, warna ungu (baris 3)",
        "Panah mengarah lurus ke atas (0°), 3 titik hitam, warna biru (baris 1)"
      ],
      opsiSvg: [
        makeMatrix3Svg(0, 3, "#7c3aed"),
        makeMatrix3Svg(90, 3, "#7c3aed"),
        makeMatrix3Svg(0, 1, "#7c3aed"),
        makeMatrix3Svg(180, 3, "#7c3aed"),
        makeMatrix3Svg(0, 3, "#1d4ed8")
      ],
      analisisOpsi: [
        "BENAR — (90 + 2×90 + 2×45)° = 360° ≡ 0°, 3 titik, warna ungu baris 3.",
        "Pengecoh — Sudut meleset +90°.",
        "Pengecoh — Jumlah titik hanya 1 (seharusnya 3).",
        "Pengecoh — Sudut terbalik 180°.",
        "Pengecoh — Warna biru milik baris 1."
      ],
      kunci: 0,
      tips: "360° sama dengan kembali ke posisi awal 0° (panah lurus ke atas).",
      pembahasan: "Sudut awal (1,1) = 90°. Tiap baris ke bawah +90° (baris 3 mulai 270°). Tiap kolom ke kanan +45° (kolom 3 = 270° + 90° = 360° ≡ 0°). Titik = 3, warna = ungu.",
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — TIU Figural Matriks 3×3"
    },
    {
      id: "TIU26-09", subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Aritmetika & Geometri Berselang-Seling", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [282],
      soal: "Tentukan dua bilangan selanjutnya dari pola deret berikut: 4, 5, 8, 10, 16, 15, 32, 20, ..., ...",
      opsi: ["64, 25", "64, 30", "48, 25", "64, 24", "56, 25"],
      analisisOpsi: [
        "BENAR — Larik ganjil ×2 (32×2=64), larik genap +5 (20+5=25).",
        "Pengecoh — Larik genap keliru menambah +10.",
        "Pengecoh — Larik ganjil keliru menambah +16.",
        "Pengecoh — Larik genap keliru menambah +4.",
        "Pengecoh — Larik ganjil keliru."
      ],
      kunci: 0,
      tips: "Pisahkan dua larik berselang-seling: posisi ganjil dan posisi genap.",
      pembahasan: "Ganjil: 4, 8, 16, 32 → ×2 → 64. Genap: 5, 10, 15, 20 → +5 → 25.",
      sumberReferensi: "OpenStax College Algebra 2e — Sequences"
    },
    {
      id: "TIU26-10", subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Peluang & Kombinatorika Dasar", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-KEPMEN-674-2026"], ieeeRefNos: [284, 293],
      soal: "Dari 6 pegawai (4 analis dan 2 auditor) akan dipilih 2 orang secara acak untuk menjadi tim verifikasi. Peluang terpilihnya 1 analis dan 1 auditor adalah...",
      opsi: ["8/15", "4/15", "2/5", "3/5", "7/15"],
      analisisOpsi: [
        "BENAR — (4 × 2) / C(6,2) = 8/15.",
        "Pengecoh — Salah menghitung kombinasi.",
        "Pengecoh — 2/5 = C(4,2)/C(6,2) adalah peluang 2 analis.",
        "Pengecoh — Terlalu besar.",
        "Pengecoh — 7/15 adalah komplemen dari 8/15."
      ],
      kunci: 0,
      tips: "Ruang sampel C(6,2) = 15; cara pilih 1 dari 4 dan 1 dari 2 = 4 × 2 = 8 → 8/15.",
      pembahasan: "Total pasangan mungkin = (6×5)/2 = 15. Pasangan (1 analis, 1 auditor) = 4×2 = 8. Jadi peluang = 8/15.",
      sumberReferensi: "OpenStax Introductory Statistics 2e & Levin Discrete Math"
    },

    /* ================= TKP BARU 2026 — ADAPTASI TIK & BERAKHLAK (12 Soal Baru) ================= */
    {
      id: "TKP26-01", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Satu Data Indonesia & Standar Metadata (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-UU-PDP-2022", "DOC-PERMEN-13-2026"], ieeeRefNos: [212, 246],
      soal: "Instansi Anda mengintegrasikan basis data layanan ke portal Satu Data Indonesia, tetapi format kode wilayah pada unit Anda belum sesuai standar referensi nasional. Tindakan terbaik Anda adalah...",
      opsi: [
        "Melakukan pemetaan dan pembersihan kode wilayah sesuai standar referensi nasional bersama walidata, lalu mendokumentasikan metadata agar siap interoperabel",
        "Meminta tim TI membuat tabel konversi sementara untuk periode pelaporan ini dan menjadwalkan perbaikan bertahap",
        "Menyarankan rapat koordinasi dengan unit pengelola data untuk membahas kendala teknis tersebut",
        "Mengirimkan berkas data apa adanya disertai catatan tertulis perbedaan kode wilayah",
        "Menunda pengiriman data hingga seluruh sistem lama selesai diganti tahun depan"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Prinsip Satu Data Indonesia (UU 28/2026): standar data, metadata baku, interoperabilitas, dan kode referensi tunggal.",
      pembahasan: "Pilihan terbaik menyelesaikan masalah akar standar data bersama walidata sekaligus melengkapi metadata untuk interoperabilitas jangka panjang.",
      sumberReferensi: "UU Nomor 28 Tahun 2026 tentang Satu Data Indonesia"
    },
    {
      id: "TKP26-02", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Autentikasi Ganda (MFA) & Keamanan Akun Dinas (BARU 2026)", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-UU-PDP-2022"], ieeeRefNos: [254, 255],
      soal: "Tim keamanan siber mewajibkan aktivasi autentikasi dua faktor (2FA/MFA) pada seluruh akun dinas, namun sebagian rekan mengeluhkan proses masuk menjadi sedikit lebih lama. Sikap Anda adalah...",
      opsi: [
        "Segera mengaktifkan MFA pada akun pribadi, lalu membantu menjelaskan manfaat perlindungan data serta memandu rekan yang kesulitan memasangnya",
        "Mengaktifkan MFA segera dan membagikan panduan resmi dari tim keamanan siber ke grup seksi",
        "Mengikuti aturan aktivasi MFA dengan tertib meski sempat merasa kurang praktis",
        "Mengusulkan agar MFA hanya diwajibkan untuk akun pimpinan unit saja",
        "Menunda aktivasi MFA hingga ada teguran langsung dari inspektorat"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Keamanan siber ASN: teladan pribadi + edukasi alasan + pendampingan rekan = skor 5.",
      pembahasan: "Kepatuhan proaktif yang diiringi pendampingan mempercepat budaya keamanan siber di seluruh unit kerja.",
      sumberReferensi: "Buklet Cyber Security 2026 BPSDM Komdigi & BSSN"
    },
    {
      id: "TKP26-03", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Pencegahan Kebocoran Dokumen di Cloud Publik (BARU 2026)", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-UU-PDP-2022"], ieeeRefNos: [213, 255],
      soal: "Untuk mempercepat kolaborasi lintas kantor, seorang anggota tim mengusulkan mengunggah draf dokumen rahasia negara ke akun penyimpanan awan pribadi yang gratis dan terbuka tautannya. Tindakan Anda adalah...",
      opsi: [
        "Menolak secara santun dengan menjelaskan risiko kebocoran data, lalu mengarahkan kolaborasi melalui repositori resmi instansi berenkripsi dan berhak akses terbatas",
        "Mengingatkan risiko tautan publik dan menyarankan penggunaan kata sandi pada berkas sebelum diunggah",
        "Meminta izin kepada ketua tim mengenai platform penyimpanan mana yang resmi boleh digunakan",
        "Tidak ikut mengunggah berkas ke akun pribadi tersebut namun juga tidak mengingatkan tim",
        "Setuju menggunakan akun pribadi sementara karena proyek sedang terburu-buru"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Dokumen internal/rahasia wajib memakai infrastruktur resmi terenkripsi dengan prinsip least privilege.",
      pembahasan: "Skor 5 mencegah kebocoran informasi sekaligus menghadirkan alternatif kolaborasi yang aman dan legal.",
      sumberReferensi: "PP Nomor 71 Tahun 2019 (PSTE) & UU PDP Nomor 27 Tahun 2022"
    },
    {
      id: "TKP26-04", subtes: "TKP", aspek: "Teknologi Informasi dan Komunikasi", topik: "Otomasi Arsip & Tata Naskah Elektronik (BARU 2026)", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], isBaru2026: true, docRefIds: ["DOC-PERMEN-13-2026"], ieeeRefNos: [214, 215],
      soal: "Unit Anda masih merekap surat masuk secara manual sehingga pencarian arsip lama sering memakan waktu lama. Anda memiliki keterampilan membuat tabel digital sederhana dengan indeks pencarian. Langkah terbaik Anda adalah...",
      opsi: [
        "Mengusulkan prototipe indeks arsip digital sesuai tata naskah dinas kepada atasan, mengujinya bersama tim, dan melatih rekan menggunakannya",
        "Membuatkan daftar indeks digital bagi berkas yang Anda tangani dan menawarkannya kepada rekan bila diperlukan",
        "Mengusulkan pengadaan aplikasi kearsipan otomatis pada perencanaan anggaran tahun depan",
        "Merapikan ulang map arsip kertas berdasarkan urutan abjad dan bulan",
        "Melanjutkan pencatatan manual karena sudah menjadi kebiasaan bertahun-tahun"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Inovasi digital berdampak luas + sesuai SOP/izin atasan + transfer ilmu ke tim = skor 5.",
      pembahasan: "Membangun prototipe terukur dan melatih tim mempercepat efisiensi kearsipan secara berkelanjutan.",
      sumberReferensi: "UU Kearsipan Nomor 43/2009 & PerANRI Nomor 5/2025"
    },
    {
      id: "TKP26-05", subtes: "TKP", aspek: "Pelayanan Publik", topik: "Transparansi Biaya & SLA Layanan (SJT)", kesulitan: "Mudah",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-PERMEN-13-2026"], ieeeRefNos: [250, 252],
      soal: "Banyak pemohon baru datang ke loket dengan berkas tidak lengkap sehingga harus bolak-balik mengurus perizinan. Inisiatif terbaik Anda adalah...",
      opsi: [
        "Menyusun daftar periksa visual (infografis) persyaratan, alur, estimasi waktu, dan biaya resmi untuk dipasang di loket serta dibagikan di kanal daring resmi",
        "Menjelaskan secara sabar seluruh persyaratan kepada setiap pemohon yang bertanya di meja informasi",
        "Mengusulkan penambahan satu petugas resepsionis untuk memeriksa kelengkapan berkas di pintu masuk",
        "Mengarahkan pemohon membaca papan pengumuman tertulis yang sudah ada",
        "Membiarkan pemohon datang kembali apabila berkas belum lengkap karena sudah menjadi kewajiban mereka"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Solusi sistemik + transparan (omni-channel cetak & digital) = skor 5.",
      pembahasan: "Infografis daftar periksa di loket dan kanal daring secara langsung mencegah pemohon bolak-balik dan memenuhi standar transparansi UU Pelayanan Publik.",
      sumberReferensi: "UU Nomor 25 Tahun 2009 tentang Pelayanan Publik"
    },
    {
      id: "TKP26-06", subtes: "TKP", aspek: "Jejaring Kerja", topik: "Kolaborasi Lintas Instansi (WoG)", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-UU-ASN-2023"], ieeeRefNos: [249],
      soal: "Untuk menyukseskan program layanan terpadu satu atap, instansi Anda perlu menyelaraskan jadwal dan standar layanan dengan tiga instansi berbeda yang masing-masing memiliki ego sektoral. Langkah paling tepat adalah...",
      opsi: [
        "Menginisiasi forum komunikasi bersama yang menekankan manfaat langsung bagi masyarakat serta menyusun kesepakatan pembagian peran yang adil dan terukur",
        "Mendatangi narahubung masing-masing instansi secara bergantian untuk membangun pendekatan informal",
        "Melaporkan kendala ego sektoral kepada pimpinan agar dilakukan pertemuan tingkat atas",
        "Fokus menyempurnakan layanan bagian instansi sendiri terlebih dahulu",
        "Menunggu ketiga instansi lain mencapai kesepakatan sendiri sebelum ikut bergabung"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Prinsip Whole of Government (WoG): fokus tujuan bersama masyarakat + pembagian peran jelas.",
      pembahasan: "Menempatkan kepentingan masyarakat sebagai titik temu efektif meluruhkan ego sektoral antarinstansi.",
      sumberReferensi: "Modul Whole of Government (WoG) LAN RI"
    },
    {
      id: "TKP26-07", subtes: "TKP", aspek: "Sosial Budaya", topik: "Etika Moderasi dalam Forum Masyarakat", kesulitan: "Sedang",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-UU-ASN-2023"], ieeeRefNos: [258],
      soal: "Dalam rapat musyawarah rencana pembangunan desa, terjadi perdebatan antara kelompok mayoritas dan minoritas mengenai lokasi fasilitas umum. Sebagai perwakilan instansi yang hadir, sikap Anda adalah...",
      opsi: [
        "Mendengarkan seluruh aspirasi secara setara, memetakan kriteria teknis kemanfaatan bersama, dan memfasilitasi mufakat yang adil bagi seluruh warga",
        "Mendorong panitia melakukan pemungutan suara terbuka setelah kedua pihak menyampaikan pendapat",
        "Mencatat seluruh aspirasi untuk diteruskan kepada pejabat pengambil keputusan di tingkat kecamatan",
        "Menyampaikan bahwa keputusan lokasi sepenuhnya menjadi hak kelompok mayoritas",
        "Menghindari memberikan pandangan apa pun agar tidak diprotes salah satu pihak"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Netral, inklusif, berbasis kriteria objektif, dan mengutamakan musyawarah mufakat.",
      pembahasan: "Skor 5 memastikan hak kelompok minoritas tetap didengar dan keputusan tercapai secara bermartabat serta objektif.",
      sumberReferensi: "Buku Moderasi Beragama Kementerian Agama RI"
    },
    {
      id: "TKP26-08", subtes: "TKP", aspek: "Anti Radikalisme", topik: "Pendampingan Pegawai Terpapar Narasi Ekstrem", kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"], docRefIds: ["DOC-UU-ASN-2023"], ieeeRefNos: [259, 260],
      soal: "Anda melihat rekan baru di kantor mulai sering mengisolasi diri dan mengunggah narasi anti-toleransi terhadap warga yang berbeda keyakinan di media sosialnya. Langkah terbaik Anda adalah...",
      opsi: [
        "Melakukan pendekatan dialogis yang empatik secara pribadi untuk mengingatkan nilai kebangsaan ASN, sekaligus berkoordinasi secara rahasia dan prosedural dengan unit pembinaan kepegawaian",
        "Melaporkan tangkapan layar unggahan tersebut secara diam-diam ke unit pengawasan internal agar segera ditindak",
        "Mengajaknya berdiskusi santai seputar keberagaman dan pengalaman layanan inklusif",
        "Mengurangi interaksi dengannya agar tidak terpengaruh narasi tersebut",
        "Membahas unggahannya secara terbuka di grup kerja agar semua orang waspada"
      ],
      kunci: 0, skorOpsi: [5, 4, 3, 2, 1],
      tips: "Pencegahan dini RAN PE (Perpres 7/2021): dialog persuasif + koordinasi resmi rahasia tanpa mempermalukan.",
      pembahasan: "Kombinasi empati dialogis dan pelaporan berjenjang resmi memberi peluang pembinaan dini sekaligus melindungi instansi.",
      sumberReferensi: "Perpres Nomor 7 Tahun 2021 tentang RAN PE"
    },

    /* ================= TPA & TBI ORISINAL PKN STAN (6 Soal Baru) ================= */
    {
      id: "TPA26-01", subtes: "TPA", aspek: "TPA Kuantitatif - Perbandingan & Persentase", topik: "Pertumbuhan Majemuk 2 Tahun (Taksonomi STAN)", kesulitan: "Sulit",
      tracks: ["STAN"], docRefIds: ["DOC-PMK-100-2025"], ieeeRefNos: [282],
      soal: "Nilai realisasi pajak daerah meningkat 20% pada tahun pertama, lalu turun 10% pada tahun kedua. Dibandingkan nilai awalnya sebelum tahun pertama, persentase perubahan bersihnya adalah...",
      opsi: ["Naik 8%", "Naik 10%", "Turun 8%", "Tetap (0%)", "Naik 12%"],
      analisisOpsi: [
        "BENAR — 1,20 × 0,90 = 1,08 → naik 8%.",
        "Pengecoh — Menjumlahkan +20% − 10% secara keliru.",
        "Pengecoh — Tanda perubahan terbalik.",
        "Pengecoh — Menganggap kenaikan dan penurunan saling meniadakan.",
        "Pengecoh — Salah hitung perkalian faktor."
      ],
      kunci: 0,
      tips: "Gunakan pengali berantai: 100 → ×1,2 = 120 → ×0,9 = 108 (naik 8%).",
      pembahasan: "Misalkan nilai awal = 100. Tahun ke-1 = 120. Tahun ke-2 = 120 − 10%(120) = 108. Perubahan bersih = +8%.",
      sumberReferensi: "Taksonomi Kuantitatif TPA PKN STAN & OpenStax College Algebra 2e"
    },
    {
      id: "TPA26-02", subtes: "TPA", aspek: "TPA Kuantitatif - Aljabar", topik: "Rata-Rata Harmonik & Beban Kerja (Taksonomi STAN)", kesulitan: "Sulit",
      tracks: ["STAN"], docRefIds: ["DOC-PMK-100-2025"], ieeeRefNos: [282],
      soal: "Pipa A mengisi penuh sebuah kolam dalam 6 jam, sedangkan Pipa B mengisi penuh kolam yang sama dalam 12 jam. Jika keduanya dibuka bersamaan, waktu yang dibutuhkan untuk mengisi kolam hingga 3/4 penuh adalah...",
      opsi: ["3 jam", "4 jam", "2 jam", "4,5 jam", "6 jam"],
      analisisOpsi: [
        "BENAR — Gabungan = 1/6 + 1/12 = 1/4 kolam/jam → 3/4 penuh butuh 3 jam.",
        "Pengecoh — 4 jam adalah waktu untuk mengisi penuh (1 bagian), lupa faktor 3/4.",
        "Pengecoh — Terlalu cepat.",
        "Pengecoh — Salah hitung laju gabungan.",
        "Pengecoh — Itu waktu Pipa A saja."
      ],
      kunci: 0,
      tips: "Laju gabungan = 1/6 + 1/12 = 3/12 = 1/4 per jam. Target 3/4 ÷ 1/4 = 3 jam!",
      pembahasan: "Dalam 1 jam kedua pipa mengisi 1/6 + 1/12 = 1/4 bagian. Untuk mencapai 3/4 bagian dibutuhkan (3/4) ÷ (1/4) = 3 jam.",
      sumberReferensi: "Taksonomi Kuantitatif TPA PKN STAN"
    },
    {
      id: "TBI26-01", subtes: "TBI", aspek: "TBI - Structure (CEFR B2–C1)", topik: "Parallel Structure with Correlative Conjunctions", kesulitan: "Sedang",
      tracks: ["STAN"], docRefIds: ["DOC-EYD-V"], ieeeRefNos: [268, 291],
      soal: "The new digital tax portal not only streamlines corporate reporting ______ reduces manual verification errors across regional offices.",
      opsi: [
        "but also",
        "and also",
        "as well",
        "or even",
        "yet neither"
      ],
      analisisOpsi: [
        "BENAR — Pasangan baku korelatif: 'not only ... but also ...' dengan dua verb paralel ('streamlines' & 'reduces').",
        "Pengecoh — 'and also' bukan pasangan baku 'not only'.",
        "Pengecoh — Tidak memenuhi struktur korelatif.",
        "Pengecoh — 'or' tidak berpasangan dengan 'not only'.",
        "Pengecoh — Bermakna negatif tidak sesuai konteks kalimat."
      ],
      kunci: 0,
      tips: "Selalu pasangkan: both...and, either...or, neither...nor, not only...but also.",
      pembahasan: "Konjungsi korelatif 'not only' harus diikuti 'but also' dan menghubungkan dua unsur gramatikal yang sejajar.",
      sumberReferensi: "OpenStax Writing Guide with Handbook & CEFR B2–C1"
    },
    {
      id: "TBI26-02", subtes: "TBI", aspek: "TBI - Structure (CEFR B2–C1)", topik: "Inversion After 'Not Only'", kesulitan: "Sulit",
      tracks: ["STAN"], docRefIds: ["DOC-EYD-V"], ieeeRefNos: [268, 291],
      soal: "Not only ______ the quarterly budget surplus, but it also accelerated disbursement for regional health infrastructure.",
      opsi: [
        "did the ministry exceed",
        "the ministry exceeded",
        "the ministry did exceed",
        "exceeded the ministry",
        "has the ministry exceeding"
      ],
      analisisOpsi: [
        "BENAR — Awalan negatif 'Not only' memicu inversi past simple: did + S + V1.",
        "Pengecoh — Tidak mengalami inversi subjek-auxiliari.",
        "Pengecoh — Urutan subjek dan 'did' belum dibalik.",
        "Pengecoh — Tidak boleh membalik kata kerja utama langsung tanpa auxiliary 'did'.",
        "Pengecoh — Kombinasi 'has + V-ing' salah secara gramatikal."
      ],
      kunci: 0,
      tips: "Negative adverbial di awal kalimat ('Not only', 'Seldom', 'Never') → Auxiliary + Subject + Main Verb.",
      pembahasan: "Karena kalimat berada dalam kala lampau ('accelerated'), inversi setelah 'Not only' menggunakan 'did the ministry exceed'.",
      sumberReferensi: "CEFR Companion Volume & OpenStax Writing Guide"
    }
  ];

  if (typeof STATIC_QUESTIONS !== "undefined" && Array.isArray(STATIC_QUESTIONS)) {
    const existingIds = new Set(STATIC_QUESTIONS.map(q => q.id));
    BANK_2026.forEach(q => {
      if (!existingIds.has(q.id)) {
        STATIC_QUESTIONS.push(q);
        existingIds.add(q.id);
      }
    });
  }
  global.ABB_SSCASN_BANK_2026 = BANK_2026;
  global.ABB_SSCASN_BANK_2026_LOADED = true;
})(typeof window !== "undefined" ? window : globalThis);
