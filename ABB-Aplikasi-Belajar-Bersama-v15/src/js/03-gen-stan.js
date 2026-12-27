/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/03-gen-stan.js */
/* ============================================================================
   2. MESIN GENERATOR SOAL BLUEPRINT RESMI SPMB PKN STAN 2026 (100% OFFLINE)
      Seluruh generator mengacu pada kisi-kisi resmi:
      - PermenPAN-RB No. 13 Tahun 2026 (5 Aspek TWK, 10 Tipe TIU, 6 Aspek TKP)
      - KepmenPAN-RB No. 406 Tahun 2026 (Ambang Batas SKD)
      - PENG-2/PP/2026 (Seleksi Lanjutan I: TPA & TBI PKN STAN)
   ============================================================================ */
class QuestionGenerator {
  static randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  static shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  static uid(prefix) {
    return `${prefix}-${Date.now()}-${this.randInt(1000, 9999)}`;
  }

  static uniqueOptions(correctVal, generatorFn, formatter = (v) => String(v)) {
    const set = new Set([formatter(correctVal)]);
    let guard = 0;
    while (set.size < 5 && guard < 100) {
      const candidate = formatter(generatorFn());
      if (candidate !== formatter(correctVal)) set.add(candidate);
      guard++;
    }
    let fallbackStep = 1;
    while (set.size < 5) {
      set.add(formatter(Number(correctVal) + fallbackStep * 3));
      fallbackStep++;
    }
    return Array.from(set);
  }

  /* ===================== A. GENERATOR TWK (5 ASPEK RESMI) ===================== */
  static generateTwkPilarNegara() {
    const facts = [
      {
        pasal: "Pasal 23 ayat (1) UUD NRI Tahun 1945",
        substansi: "Anggaran pendapatan dan belanja negara sebagai wujud dari pengelolaan keuangan negara ditetapkan setiap tahun dengan undang-undang dan dilaksanakan secara terbuka dan bertanggung jawab untuk sebesar-besarnya kemakmuran rakyat",
        topik: "APBN & Keuangan Negara (Pasal 23)",
        level: "Mudah"
      },
      {
        pasal: "Pasal 23A UUD NRI Tahun 1945",
        substansi: "Pajak dan pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan undang-undang",
        topik: "Landasan Konstitusional Perpajakan (Pasal 23A)",
        level: "Mudah"
      },
      {
        pasal: "Pasal 23E ayat (1) UUD NRI Tahun 1945",
        substansi: "Untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan yang bebas dan mandiri",
        topik: "Kedudukan BPK (Pasal 23E)",
        level: "Sedang"
      },
      {
        pasal: "Pasal 24C ayat (1) UUD NRI Tahun 1945",
        substansi: "Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilu",
        topik: "Kewenangan Mahkamah Konstitusi (Pasal 24C)",
        level: "Sedang"
      },
      {
        pasal: "Pasal 24A ayat (1) UUD NRI Tahun 1945",
        substansi: "Mahkamah Agung berwenang mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang",
        topik: "Kewenangan Mahkamah Agung (Pasal 24A)",
        level: "Sedang"
      },
      {
        pasal: "Pasal 28I ayat (1) UUD NRI Tahun 1945",
        substansi: "Hak untuk hidup, tidak disiksa, kemerdekaan pikiran dan hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, dan tidak dituntut atas dasar hukum yang berlaku surut merupakan HAM yang tidak dapat dikurangi dalam keadaan apa pun",
        topik: "HAM Non-Derogable (Pasal 28I)",
        level: "Sulit"
      },
      {
        pasal: "Pasal 33 ayat (3) UUD NRI Tahun 1945",
        substansi: "Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat",
        topik: "Perekonomian Nasional (Pasal 33)",
        level: "Mudah"
      },
      {
        pasal: "Pasal 1 ayat (3) UUD NRI Tahun 1945",
        substansi: "Negara Indonesia adalah negara hukum (rechtsstaat) yang menempatkan konstitusi dan peraturan perundang-undangan sebagai panglima",
        topik: "Prinsip Negara Hukum (Pasal 1 ayat 3)",
        level: "Mudah"
      }
    ];
    const target = this.pick(facts);
    const others = this.shuffle(facts.filter(f => f.pasal !== target.pasal)).slice(0, 4);
    const askPasal = Math.random() < 0.5;

    if (askPasal) {
      return {
        id: this.uid("GEN-TWK-PILAR"),
        subtes: "TWK", aspek: "Pilar Negara", topik: target.topik + " (Generator Resmi)", kesulitan: target.level,
        soal: `Ketentuan konstitusional yang menegaskan bahwa "${target.substansi}" tercantum secara resmi dalam...`,
        opsi: [target.pasal, ...others.map(o => o.pasal)],
        kunci: 0,
        tips: `Fokus pada kata kunci materi (${target.topik.split("(")[0].trim()}) untuk langsung mencocokkannya dengan nomor pasal UUD NRI 1945.`,
        pembahasan: `Berdasarkan naskah resmi UUD NRI Tahun 1945, ketentuan mengenai "${target.substansi}" diatur secara eksplisit dalam ${target.pasal}.`,
        sumberReferensi: target.pasal,
        isGenerated: true
      };
    } else {
      return {
        id: this.uid("GEN-TWK-PILAR"),
        subtes: "TWK", aspek: "Pilar Negara", topik: target.topik + " (Generator Resmi)", kesulitan: target.level,
        soal: `Substansi utama yang diatur dalam ${target.pasal} adalah...`,
        opsi: [target.substansi, ...others.map(o => o.substansi)],
        kunci: 0,
        tips: `Ingat klaster bab UUD 1945: Bab VIII Keuangan (Pasal 23–23E), Bab IX Kehakiman (Pasal 24–24C), Bab XA HAM (Pasal 28A–28J), Bab XIV Perekonomian (Pasal 33–34).`,
        pembahasan: `${target.pasal} mengatur secara tegas bahwa ${target.substansi}.`,
        sumberReferensi: target.pasal,
        isGenerated: true
      };
    }
  }

  static generateTwkBahasaNegara() {
    const bakuPairs = [
      { baku: "risiko", salah: "resiko", kalBaku: "Tim manajemen telah memetakan risiko operasional proyek secara menyeluruh.", kalSalah: "Tim manajemen telah memetakan resiko operasional proyek secara menyeluruh." },
      { baku: "teknis", salah: "tehnis", kalBaku: "Petunjuk teknis penyaluran anggaran telah diterbitkan pada awal tahun.", kalSalah: "Petunjuk tehnis penyaluran anggaran telah diterbitkan pada awal tahun." },
      { baku: "analisis", salah: "analisa", kalBaku: "Laporan analisis kebijakan fiskal tersebut dipresentasikan di hadapan pimpinan.", kalSalah: "Laporan analisa kebijakan fiskal tersebut dipresentasikan di hadapan pimpinan." },
      { baku: "praktik", salah: "praktek", kalBaku: "Seluruh unit pelayanan wajib menerapkan praktik tata kelola yang transparan.", kalSalah: "Seluruh unit pelayanan wajib menerapkan praktek tata kelola yang transparan." },
      { baku: "sistem", salah: "sistim", kalBaku: "Integrasi sistem informasi kepegawaian mempercepat verifikasi layanan publik.", kalSalah: "Integrasi sistim informasi kepegawaian mempercepat verifikasi layanan publik." },
      { baku: "kuitansi", salah: "kwitansi", kalBaku: "Bendahara memverifikasi kuitansi pembayaran barang sesuai bukti transaksi.", kalSalah: "Bendahara memverifikasi kwitansi pembayaran barang sesuai bukti transaksi." },
      { baku: "izin", salah: "ijin", kalBaku: "Permohonan izin operasional diajukan secara daring melalui portal resmi.", kalSalah: "Permohonan ijin operasional diajukan secara daring melalui portal resmi." },
      { baku: "jadwal", salah: "jadual", kalBaku: "Panitia mengumumkan jadwal pelaksanaan seleksi kompetensi secara terbuka.", kalSalah: "Panitia mengumumkan jadual pelaksanaan seleksi kompetensi secara terbuka." },
      { baku: "standar", salah: "standart", kalBaku: "Setiap kantor pelayanan wajib mematuhi standar pelayanan minimal yang berlaku.", kalSalah: "Setiap kantor pelayanan wajib mematuhi standart pelayanan minimal yang berlaku." },
      { baku: "antarkementerian", salah: "antar kementerian", kalBaku: "Rapat koordinasi antarkementerian menghasilkan kesepakatan sinkronisasi data nasional.", kalSalah: "Rapat koordinasi antar kementerian menghasilkan kesepakatan sinkronisasi data nasional." },
      { baku: "bertanggung jawab", salah: "bertanggungjawab", kalBaku: "Pejabat pembuat komitmen bertanggung jawab atas ketepatan pelaksanaan kontrak.", kalSalah: "Pejabat pembuat komitmen bertanggungjawab atas ketepatan pelaksanaan kontrak." },
      { baku: "objektif", salah: "obyektif", kalBaku: "Penilaian kinerja pegawai dilakukan secara objektif berdasarkan indikator terukur.", kalSalah: "Penilaian kinerja pegawai dilakukan secara obyektif berdasarkan indikator terukur." },
      { baku: "kualitas", salah: "kwalitas", kalBaku: "Peningkatan kualitas pelayanan publik menjadi prioritas utama reformasi birokrasi.", kalSalah: "Peningkatan kwalitas pelayanan publik menjadi prioritas utama reformasi birokrasi." },
      { baku: "hierarki", salah: "hirarki", kalBaku: "Penyusunan peraturan daerah wajib memperhatikan hierarki peraturan perundang-undangan.", kalSalah: "Penyusunan peraturan daerah wajib memperhatikan hirarki peraturan perundang-undangan." },
      { baku: "nasihat", salah: "nasehat", kalBaku: "Atasan memberikan nasihat konstruktif terkait etika komunikasi pelayanan.", kalSalah: "Atasan memberikan nasehat konstruktif terkait etika komunikasi pelayanan." }
    ];
    const picked = this.shuffle(bakuPairs).slice(0, 5);
    const target = picked[0];
    const wrongs = picked.slice(1);
    const mode = this.randInt(1, 2);

    if (mode === 1) {
      return {
        id: this.uid("GEN-TWK-BHS"),
        subtes: "TWK", aspek: "Bahasa Negara", topik: "Kata Baku Sesuai KBBI VI & EYD V (Generator)", kesulitan: "Mudah",
        tracks: ["CPNS", "STAN"],
        docRefIds: ["DOC-EYD-V"],
        ieeeRefNos: [219],
        soal: "Manakah pasangan bentuk kata berikut yang seluruh penulisannya BAKU sesuai Kamus Besar Bahasa Indonesia (KBBI VI) dan EYD Edisi V?",
        opsi: [
          `${target.baku} dan ${wrongs[0].baku}`,
          `${target.salah} dan ${wrongs[0].baku}`,
          `${wrongs[1].salah} dan ${wrongs[2].baku}`,
          `${wrongs[2].baku} dan ${wrongs[3].salah}`,
          `${target.salah} dan ${wrongs[1].salah}`
        ],
        analisisOpsi: [
          `BENAR — "${target.baku}" dan "${wrongs[0].baku}" seluruhnya baku sesuai KBBI VI & EYD V.`,
          `Pengecoh — "${target.salah}" tidak baku (bentuk bakunya "${target.baku}").`,
          `Pengecoh — "${wrongs[1].salah}" tidak baku (bentuk bakunya "${wrongs[1].baku}").`,
          `Pengecoh — "${wrongs[3].salah}" tidak baku (bentuk bakunya "${wrongs[3].baku}").`,
          `Pengecoh — "${target.salah}" dan "${wrongs[1].salah}" keduanya tidak baku.`
        ],
        kunci: 0,
        tips: "Periksa satu per satu kata serapan/gabungan. Jika satu kata saja tidak baku (misal 'resiko', 'analisa', 'sistim', 'praktek'), langsung eliminasi opsinya.",
        pembahasan: `Bentuk baku sesuai KBBI VI & EYD V adalah "${target.baku}" (bukan "${target.salah}") dan "${wrongs[0].baku}" (bukan "${wrongs[0].salah}").`,
        sumberReferensi: "EYD Edisi V & KBBI VI, Badan Pengembangan dan Pembinaan Bahasa",
        isGenerated: true
      };
    } else {
      return {
        id: this.uid("GEN-TWK-BHS"),
        subtes: "TWK", aspek: "Bahasa Negara", topik: "Penerapan EYD V dalam Kalimat Dinas (Generator)", kesulitan: "Sedang",
        tracks: ["CPNS", "STAN"],
        docRefIds: ["DOC-EYD-V"],
        ieeeRefNos: [219, 257],
        soal: "Perhatikan lima kalimat laporan kedinasan berikut. Kalimat yang seluruh penulisan katanya telah efektif dan BAKU sesuai EYD Edisi V serta KBBI VI adalah...",
        opsi: [
          target.kalBaku,
          wrongs[0].kalSalah,
          wrongs[1].kalSalah,
          wrongs[2].kalSalah,
          wrongs[3].kalSalah
        ],
        analisisOpsi: [
          `BENAR — Seluruh ejaan baku, termasuk penulisan "${target.baku}".`,
          `Pengecoh — Memuat bentuk tidak baku "${wrongs[0].salah}" (seharusnya "${wrongs[0].baku}").`,
          `Pengecoh — Memuat bentuk tidak baku "${wrongs[1].salah}" (seharusnya "${wrongs[1].baku}").`,
          `Pengecoh — Memuat bentuk tidak baku "${wrongs[2].salah}" (seharusnya "${wrongs[2].baku}").`,
          `Pengecoh — Memuat bentuk tidak baku "${wrongs[3].salah}" (seharusnya "${wrongs[3].baku}").`
        ],
        kunci: 0,
        tips: "Pindai kata serapan dan gabungan kata berimbuhan/bentuk terikat pada tiap kalimat.",
        pembahasan: `Hanya kalimat dengan penulisan "${target.baku}" yang seluruh ejaan dan strukturnya baku. Empat kalimat lainnya memuat bentuk tidak baku: "${wrongs[0].salah}" (baku: "${wrongs[0].baku}"), "${wrongs[1].salah}" (baku: "${wrongs[1].baku}"), "${wrongs[2].salah}" (baku: "${wrongs[2].baku}"), dan "${wrongs[3].salah}" (baku: "${wrongs[3].baku}").`,
        sumberReferensi: "EYD Edisi V & KBBI VI, Badan Pengembangan dan Pembinaan Bahasa",
        isGenerated: true
      };
    }
  }

  static generateTwkIntegritasBela() {
    const cases = [
      {
        aspek: "Integritas",
        topik: "Klasifikasi Tindak Pidana Korupsi (UU Tipikor)",
        level: "Sedang",
        soal: `Seorang ${this.pick(["petugas pelayanan pajak", "pejabat pengadaan", "pemeriksa kepabeanan"])} secara aktif meminta imbalan uang kepada pemohon layanan dengan ancaman akan memperlambat penerbitan dokumen jika permintaannya tidak dipenuhi. Berdasarkan UU Nomor 31 Tahun 1999 jo. UU Nomor 20 Tahun 2001, perbuatan tersebut tergolong...`,
        opsi: [
          "Pemerasan dalam jabatan (Pasal 12 huruf e)",
          "Gratifikasi yang wajib dilaporkan dalam 30 hari kerja",
          "Pelanggaran disiplin ringan yang diselesaikan secara lisan",
          "Tindakan diskresi administratif untuk percepatan layanan",
          "Penggelapan pajak oleh wajib pajak badan"
        ],
        tips: "Jika inisiatif memaksa/mengancam datang dari pejabat publik = Pemerasan dalam jabatan.",
        pembahasan: "Pasal 12 huruf e UU Tipikor menetapkan bahwa pegawai negeri/penyelenggara negara yang memaksa seseorang memberikan sesuatu untuk menguntungkan diri sendiri/orang lain secara melawan hukum melakukan pemerasan dalam jabatan.",
        ref: "UU Nomor 31 Tahun 1999 jo. UU Nomor 20 Tahun 2001"
      },
      {
        aspek: "Bela Negara",
        topik: "4 Jalur Bela Negara (UU No. 23 Tahun 2019)",
        level: "Sedang",
        soal: `Lulusan PKN STAN yang menjaga ketahanan fiskal negara dengan mencegah kebocoran penerimaan pajak dan penyelundupan kepabeanan merupakan implementasi keikutsertaan warga negara dalam Bela Negara melalui jalur...`,
        opsi: [
          "Pengabdian sesuai dengan profesi",
          "Pelatihan dasar kemiliteran secara wajib",
          "Pengabdian sebagai prajurit TNI sukarela",
          "Mobilisasi komponen cadangan bersenjata",
          "Keanggotaan organisasi keamanan internasional"
        ],
        tips: "Pasal 6 ayat (2) UU 23/2019 memuat 4 jalur Bela Negara; menjalankan tugas profesi sipil secara berintegritas = Pengabdian sesuai profesi.",
        pembahasan: "Berdasarkan Pasal 6 ayat (2) huruf d UU Nomor 23 Tahun 2019 tentang PSDN, pengabdian sesuai dengan profesi merupakan salah satu jalur resmi pelaksanaan Bela Negara.",
        ref: "UU Nomor 23 Tahun 2019 Pasal 6 ayat (2)"
      },
      {
        aspek: "Nasionalisme",
        topik: "Tonggak Pergerakan Nasional Indonesia",
        level: "Mudah",
        soal: `Peristiwa bersejarah yang menegaskan ikrar satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia sehingga melampaui sekat-sekat kedaerahan adalah...`,
        opsi: [
          "Kongres Pemuda II tanggal 28 Oktober 1928 (Sumpah Pemuda)",
          "Berdirinya Boedi Oetomo tanggal 20 Mei 1908",
          "Sidang pertama BPUPKI tanggal 29 Mei–1 Juni 1945",
          "Perundingan Linggarjati tanggal 15 November 1946",
          "Konferensi Meja Bundar di Den Haag tahun 1949"
        ],
        tips: "Ingat 3 tonggak besar: 1908 Kebangkitan Nasional, 1928 Sumpah Pemuda (persatuan & bahasa), 1945 Proklamasi.",
        pembahasan: "Kongres Pemuda II pada 27–28 Oktober 1928 melahirkan ikrar Sumpah Pemuda yang menyatukan seluruh organisasi pemuda kedaerahan dalam satu identitas kebangsaan Indonesia.",
        ref: "Sejarah Nasional Indonesia & Modul Kebangsaan BPIP"
      }
    ];
    const c = this.pick(cases);
    return {
      id: this.uid("GEN-TWK-CASE"),
      subtes: "TWK", aspek: c.aspek, topik: c.topik + " (Generator)", kesulitan: c.level,
      soal: c.soal, opsi: c.opsi, kunci: 0, tips: c.tips, pembahasan: c.pembahasan,
      sumberReferensi: c.ref, isGenerated: true
    };
  }

  /* ===================== B. GENERATOR TIU (10 TIPE RESMI BKN) ===================== */
  static generateTiuAnalogi() {
    const relations = [
      { pair: "AUDITOR : LAPORAN KEUANGAN", ans: "Kurator : Pameran Seni", rel: "profesi yang memeriksa/menyeleksi objeknya", wrong: ["Dokter : Resep Obat", "Hakim : Palu Sidang", "Arsitek : Semen", "Nelayan : Pantai"] },
      { pair: "BAROMETER : TEKANAN UDARA", ans: "Higrometer : Kelembapan Udara", rel: "alat ukur dan besaran yang diukur", wrong: ["Termometer : Panas Matahari", "Kompas : Peta Dunia", "Speedometer : Bahan Bakar", "Timbangan : Harga Barang"] },
      { pair: "INFLASI : DAYA BELI", ans: "Erosi : Kesuburan Tanah", rel: "fenomena yang menurunkan kualitas objeknya", wrong: ["Irigasi : Hasil Panen", "Imunisasi : Daya Tahan", "Investasi : Aset", "Reboisasi : Hutan"] },
      { pair: "PAJAK : PENERIMAAN NEGARA", ans: "Obligasi : Instrumen Pasar Modal", rel: "bagian/komponen dari kategori induknya", wrong: ["Defisit : Surplus", "Hibah : Utang Luar Negeri", "Subsidi : Penerimaan Pajak", "Ekspor : Bea Masuk"] },
      { pair: "MONETER : BANK SENTRAL", ans: "Fiskal : Kementerian Keuangan", rel: "kebijakan dan otoritas pelaksananya", wrong: ["Yudikatif : DPR", "Legislatif : Mahkamah Agung", "Eksekutif : BPK", "Diplomatik : Kepolisian"] }
    ];
    const r = this.pick(relations);
    return {
      id: this.uid("GEN-TIU-ANA"),
      subtes: "TIU", aspek: "Kemampuan Verbal - Analogi", topik: "Hubungan Padanan Kata (Generator)", kesulitan: "Sedang",
      soal: `${r.pair} = ... : ...`,
      opsi: [r.ans, ...r.wrong],
      kunci: 0,
      tips: `Cari pola hubungan spesifik antara dua kata pertama (${r.rel}), lalu cocokkan arah hubungannya (kiri -> kanan).`,
      pembahasan: `Hubungan antara ${r.pair} adalah ${r.rel}, yang sepadan tepat dengan pasangan ${r.ans}.`,
      sumberReferensi: "Kisi-Kisi Resmi TIU Verbal CAT BKN",
      isGenerated: true
    };
  }

  static generateTiuAnalitis() {
    const names = this.shuffle(["Andi", "Bima", "Citra", "Dita", "Eka", "Fajar", "Gita", "Hana"]).slice(0, 5);
    // Urutan pasti dari tertinggi ke terendah: names[0] > names[1] > names[2] > names[3] > names[4]
    const [n1, n2, n3, n4, n5] = names;
    const askType = this.randInt(1, 3);
    let questionAsk = "", ans = "";
    if (askType === 1) { questionAsk = "Peserta dengan skor tertinggi kedua adalah..."; ans = n2; }
    else if (askType === 2) { questionAsk = "Peserta yang berada tepat di posisi tengah (peringkat ketiga) adalah..."; ans = n3; }
    else { questionAsk = "Peserta dengan skor terendah kedua adalah..."; ans = n4; }

    const wrongNames = names.filter(x => x !== ans);
    return {
      id: this.uid("GEN-TIU-ANL"),
      subtes: "TIU", aspek: "Kemampuan Verbal - Analitis", topik: "Pemeringkatan Multi-Syarat (Generator)", kesulitan: "Sedang",
      soal: `Dalam simulasi CAT SKD PKN STAN, diperoleh data skor lima peserta sebagai berikut: (1) Skor ${n3} lebih tinggi daripada ${n4}, tetapi lebih rendah daripada ${n2}; (2) Skor ${n1} lebih tinggi daripada ${n2}; (3) Skor ${n4} lebih tinggi daripada ${n5}. ${questionAsk}`,
      opsi: [ans, ...wrongNames],
      kunci: 0,
      tips: "Rangkai semua pernyataan menjadi satu garis pertidaksamaan berantai dari tertinggi ke terendah.",
      pembahasan: `Dari ketiga syarat diperoleh urutan tunggal yang pasti dari tertinggi ke terendah: ${n1} > ${n2} > ${n3} > ${n4} > ${n5}. Sehingga jawabannya adalah ${ans}.`,
      sumberReferensi: "Kisi-Kisi Resmi TIU Penalaran Analitis BKN",
      isGenerated: true
    };
  }

  static generateDeret() {
    const type = this.randInt(1, 4);
    const id = this.uid("GEN-TIU-DERET");
    if (type === 1) {
      const start = this.randInt(2, 15);
      const d1 = this.randInt(2, 6);
      const step = this.randInt(2, 4);
      const seq = [start];
      let diff = d1;
      for (let i = 0; i < 5; i++) {
        seq.push(seq[seq.length - 1] + diff);
        diff += step;
      }
      const ans = seq[5];
      const shown = seq.slice(0, 5).join(", ") + ", ...";
      const opsi = this.uniqueOptions(ans, () => ans + this.pick([-4, -2, 2, 4, 6, -6]));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Aritmatika Bertingkat (Generator)",
        kesulitan: "Sedang", soal: shown, opsi, kunci: 0,
        tips: `Hitung selisih antar suku: +${d1}, +${d1 + step}, +${d1 + 2 * step}, +${d1 + 3 * step}. Selisih selalu bertambah +${step}.`,
        pembahasan: `Pola selisih bertingkat +${step}: ${seq[0]} (+${d1}) = ${seq[1]}, (+${d1 + step}) = ${seq[2]}, (+${d1 + 2 * step}) = ${seq[3]}, (+${d1 + 3 * step}) = ${seq[4]}, maka berikutnya ${seq[4]} + ${d1 + 4 * step} = ${ans}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Deret Angka BKN", isGenerated: true
      };
    } else if (type === 2) {
      const a0 = this.randInt(3, 12), da = this.randInt(3, 7);
      const b0 = this.randInt(50, 95), db = this.randInt(4, 9);
      const seq = [a0, b0, a0 + da, b0 - db, a0 + 2 * da, b0 - 2 * db, a0 + 3 * da];
      const ans = b0 - 3 * db;
      const shown = seq.join(", ") + ", ...";
      const opsi = this.uniqueOptions(ans, () => ans + this.pick([-db, db, -3, 3, 5]));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Larik Ganda (Generator)",
        kesulitan: "Sedang", soal: shown, opsi, kunci: 0,
        tips: `Pisahkan suku posisi genap: ${b0}, ${b0 - db}, ${b0 - 2 * db} (selalu berkurang ${db}).`,
        pembahasan: `Larik ganjil naik +${da}, sedangkan larik genap turun -${db}: ${b0} -> ${b0 - db} -> ${b0 - 2 * db} -> ${ans}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Deret Angka BKN", isGenerated: true
      };
    } else if (type === 3) {
      const u0 = this.randInt(2, 5);
      const k = this.pick([1, 2, 3, -1]);
      const seq = [u0];
      for (let i = 0; i < 5; i++) seq.push(seq[seq.length - 1] * 2 + k);
      const ans = seq[5];
      const shown = seq.slice(0, 5).join(", ") + ", ...";
      const opsi = this.uniqueOptions(ans, () => ans + this.pick([-2, -1, 1, 2, 4]));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Kombinasi Perkalian (Generator)",
        kesulitan: "Sulit", soal: shown, opsi, kunci: 0,
        tips: `Setiap suku mengikuti pola 2 × suku sebelumnya ${k >= 0 ? "+ " + k : "- " + Math.abs(k)}.`,
        pembahasan: `Dengan rumus U(n+1) = 2·U(n) ${k >= 0 ? "+ " + k : "- " + Math.abs(k)}, suku ke-6 adalah 2(${seq[4]}) ${k >= 0 ? "+ " + k : "- " + Math.abs(k)} = ${ans}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Deret Angka BKN", isGenerated: true
      };
    } else {
      // Fibonacci / Lucas modifikasi
      const f1 = this.randInt(1, 5), f2 = this.randInt(2, 7);
      const seq = [f1, f2];
      for (let i = 0; i < 5; i++) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
      const ans = seq[6];
      const shown = seq.slice(0, 6).join(", ") + ", ...";
      const opsi = this.uniqueOptions(ans, () => ans + this.pick([-4, -2, 2, 4, 6]));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Deret", topik: "Deret Fibonacci Modifikasi (Generator)",
        kesulitan: "Sulit", soal: shown, opsi, kunci: 0,
        tips: "Cek apakah setiap suku merupakan jumlah dari dua suku tepat sebelumnya (Uₙ = Uₙ₋₁ + Uₙ₋₂).",
        pembahasan: `Pola penjumlahan dua suku sebelumnya: ${seq[4]} + ${seq[5]} = ${ans}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Deret Angka BKN", isGenerated: true
      };
    }
  }

  static generateAljabar() {
    const mode = this.randInt(1, 2);
    const id = this.uid("GEN-TIU-ALG");
    if (mode === 1) {
      const a = this.randInt(15, 45);
      const b = this.randInt(4, a - 4);
      const ans = a - b;
      const soal = `Nilai dari (${a}² - ${b}²) / (${a} + ${b}) adalah...`;
      const opsi = this.uniqueOptions(ans, () => ans + this.pick([-4, -2, 2, 4, 6]));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Berhitung", topik: "Identitas Selisih Kuadrat (Generator)",
        kesulitan: "Mudah", soal, opsi, kunci: 0,
        tips: `Gunakan rumus a² - b² = (a - b)(a + b), lalu coret (${a} + ${b}) sehingga tersisa ${a} - ${b}.`,
        pembahasan: `(${a}² - ${b}²) / (${a} + ${b}) = (${a} - ${b})(${a} + ${b}) / (${a} + ${b}) = ${a} - ${b} = ${ans}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Numerik BKN", isGenerated: true
      };
    } else {
      // Sistem persamaan simetris: 3a + 2b = M, 2a + 3b = N -> tanya a^2 - b^2
      const a = this.randInt(5, 11);
      const b = this.randInt(2, a - 1);
      const eq1 = 3 * a + 2 * b;
      const eq2 = 2 * a + 3 * b;
      const ans = a * a - b * b;
      const opsi = this.uniqueOptions(ans, () => ans + this.pick([-10, -5, 5, 10, 15]));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Berhitung", topik: "Sistem Persamaan Simetris (Generator)",
        kesulitan: "Sulit",
        soal: `Jika 3a + 2b = ${eq1} dan 2a + 3b = ${eq2}, maka nilai dari a² - b² adalah...`,
        opsi, kunci: 0,
        tips: "Jumlahkan kedua persamaan untuk mencari (a + b), lalu kurangkan kedua persamaan untuk mencari (a - b), kemudian kalikan keduanya!",
        pembahasan: `Jumlahkan: 5(a + b) = ${eq1 + eq2} => a + b = ${a + b}. Kurangkan: a - b = ${a - b}. Maka a² - b² = (${a + b}) × (${a - b}) = ${ans}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Numerik BKN", isGenerated: true
      };
    }
  }

  static generatePerbandingan() {
    const id = this.uid("GEN-TIU-CMP");
    if (Math.random() < 0.25) {
      // Kasus tak dapat ditentukan (kuadrat)
      const r1 = this.randInt(4, 9);
      const r2 = this.randInt(3, 8);
      const yVal = this.randInt(0, 3);
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif", topik: "Persamaan Kuadrat & Ketidakpastian (Generator)",
        kesulitan: "Sulit",
        soal: `Diketahui a² = ${r1 * r1} dan b² = ${r2 * r2}. Jika X = a + b dan Y = ${yVal}, maka hubungan yang tepat antara X dan Y adalah...`,
        opsi: [
          "Hubungan X dan Y tidak dapat ditentukan",
          "X > Y",
          "X < Y",
          "X = Y",
          "X = 2Y"
        ],
        kunci: 0,
        tips: `Ingat: a² = ${r1 * r1} berarti a bisa +${r1} atau -${r1}! Uji kedua kombinasi tanda.`,
        pembahasan: `Jika a = ${r1} dan b = ${r2}, maka X = ${r1 + r2} > ${yVal}. Namun jika a = -${r1} dan b = -${r2}, maka X = -${r1 + r2} < ${yVal}. Karena hubungan tidak tunggal, hubungan X dan Y tidak dapat ditentukan.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Perbandingan Kuantitatif BKN", isGenerated: true
      };
    }

    const pct = this.pick([
      { label: "12,5%", num: 1, den: 8 },
      { label: "25%", num: 1, den: 4 },
      { label: "37,5%", num: 3, den: 8 },
      { label: "20%", num: 1, den: 5 }
    ]);
    const baseA = pct.den * this.randInt(8, 22);
    const xVal = (pct.num * baseA) / pct.den;
    const denB = this.pick([3, 5, 6, 7]);
    const numB = this.randInt(1, denB - 1);
    const baseB = denB * this.randInt(9, 24);
    const yVal = (numB * baseB) / denB;

    let ans = "X = Y";
    if (xVal > yVal) ans = "X > Y";
    else if (xVal < yVal) ans = "X < Y";

    const opsi = [
      ans,
      ans === "X > Y" ? "X < Y" : "X > Y",
      ans === "X = Y" ? "X < Y" : "X = Y",
      "X = 2Y",
      "Hubungan X dan Y tidak dapat ditentukan"
    ];
    return {
      id, subtes: "TIU", aspek: "Kemampuan Numerik - Perbandingan Kuantitatif", topik: "Perbandingan Pecahan & Persen (Generator)",
      kesulitan: "Sedang",
      soal: `Diketahui X = ${pct.label} dari ${baseA} dan Y = ${numB}/${denB} dari ${baseB}. Hubungan yang tepat antara X dan Y adalah...`,
      opsi, kunci: 0,
      tips: `Ubah ${pct.label} menjadi pecahan biasa ${pct.num}/${pct.den} agar mudah dicoret dengan ${baseA}.`,
      pembahasan: `X = (${pct.num}/${pct.den}) × ${baseA} = ${xVal}. Sedangkan Y = (${numB}/${denB}) × ${baseB} = ${yVal}. Maka ${ans}.`,
      sumberReferensi: "Kisi-Kisi Resmi TIU Perbandingan Kuantitatif BKN", isGenerated: true
    };
  }

  static generateSoalCerita() {
    const id = this.uid("GEN-TIU-STR");
    const mode = this.randInt(1, 3);
    if (mode === 1) {
      // Berbalik nilai (pekerja)
      const w1 = this.pick([12, 15, 18, 20, 24]);
      const p1 = this.pick([6, 8, 9, 10, 12]);
      const totalManDays = w1 * p1;
      const divisors = [];
      for (let d = 4; d < w1; d++) {
        if (totalManDays % d === 0 && totalManDays / d > p1) divisors.push(d);
      }
      const w2 = divisors.length ? this.pick(divisors) : w1 / 2;
      const p2 = totalManDays / w2;
      const extra = p2 - p1;

      const opsi = this.uniqueOptions(`${extra} orang`, () => `${Math.max(1, extra + this.pick([-3, -2, -1, 1, 2, 4]))} orang`);
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Perbandingan Berbalik Nilai (Generator)",
        kesulitan: "Sedang",
        soal: `Sebuah pekerjaan penginputan arsip dapat diselesaikan oleh ${p1} orang dalam waktu ${w1} hari. Jika pimpinan meminta pekerjaan tersebut selesai dalam waktu ${w2} hari, banyak tambahan pekerja yang diperlukan adalah...`,
        opsi, kunci: 0,
        tips: `Gunakan rumus berbalik nilai: (${p1} × ${w1}) / ${w2} = total pekerja, lalu kurangi ${p1}.`,
        pembahasan: `Total pekerja dibutuhkan = (${p1} × ${w1}) / ${w2} = ${p2} orang. Tambahan pekerja = ${p2} - ${p1} = ${extra} orang.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Soal Cerita BKN", isGenerated: true
      };
    } else if (mode === 2) {
      // Berpapasan (JKW)
      const v1 = this.pick([40, 45, 50, 55, 60]);
      const v2 = this.pick([40, 50, 55, 60, 65]);
      const hours = this.pick([1.5, 2, 2.5, 3]);
      const dist = Math.round((v1 + v2) * hours);
      const startHour = this.pick([7, 8]);
      const totalMin = startHour * 60 + Math.round(hours * 60);
      const hh = String(Math.floor(totalMin / 60)).padStart(2, "0");
      const mm = String(totalMin % 60).padStart(2, "0");
      const ans = `${hh}.${mm}`;
      const fmtMin = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`;
      const opsi = this.uniqueOptions(ans, () => fmtMin(totalMin + this.pick([-45, -30, -15, 15, 30, 45])));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Kecepatan & Waktu Berpapasan (Generator)",
        kesulitan: "Sedang",
        soal: `Jarak Kota P dan Kota Q adalah ${dist} km. Kendaraan A berangkat dari Kota P pukul 0${startHour}.00 dengan kecepatan ${v1} km/jam menuju Kota Q. Pada waktu yang sama, kendaraan B berangkat dari Kota Q menuju Kota P melalui rute sama dengan kecepatan ${v2} km/jam. Keduanya berpapasan pada pukul...`,
        opsi, kunci: 0,
        tips: `Waktu berpapasan = Jarak Total / (v1 + v2) = ${dist} / (${v1} + ${v2}).`,
        pembahasan: `t = ${dist} / ${v1 + v2} = ${hours} jam. Pukul 0${startHour}.00 + ${hours} jam = pukul ${ans}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Soal Cerita BKN", isGenerated: true
      };
    } else {
      // Diskon bertingkat
      const base = this.pick([200000, 250000, 300000, 400000, 500000]);
      const d1 = this.pick([10, 20, 25]);
      const d2 = this.pick([10, 20]);
      const finalPrice = Math.round(base * (1 - d1 / 100) * (1 - d2 / 100));
      const fmtRp = (v) => `Rp${v.toLocaleString("id-ID")},00`;
      const opsi = this.uniqueOptions(fmtRp(finalPrice), () => fmtRp(finalPrice + this.pick([-15000, -10000, -5000, 5000, 10000, 20000])));
      return {
        id, subtes: "TIU", aspek: "Kemampuan Numerik - Soal Cerita", topik: "Diskon Bertingkat (Generator)",
        kesulitan: "Sedang",
        soal: `Sebuah toko memberikan diskon ${d1}% untuk sebuah perangkat kerja seharga ${fmtRp(base)}, kemudian memberikan diskon tambahan ${d2}% dari harga setelah diskon pertama. Harga akhir yang harus dibayar adalah...`,
        opsi, kunci: 0,
        tips: `Diskon bertingkat dikalikan berurutan: (100% - ${d1}%) × (100% - ${d2}%) × harga awal.`,
        pembahasan: `Setelah diskon ${d1}% = ${fmtRp(base * (1 - d1 / 100))}. Setelah diskon tambahan ${d2}% = ${fmtRp(finalPrice)}.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Soal Cerita BKN", isGenerated: true
      };
    }
  }

  static generateSilogisme() {
    const id = this.uid("GEN-TIU-SIL");
    const nama = this.pick(["Budi", "Rani", "Dimas", "Sari", "Fikri", "Nadia"]);
    const scenarios = [
      {
        p1: "Semua peserta yang lolos seleksi administrasi memperoleh kartu ujian elektronik.",
        p2: `${nama} tidak memperoleh kartu ujian elektronik.`,
        ans: `${nama} tidak lolos seleksi administrasi.`,
        d1: `${nama} lolos seleksi administrasi tetapi lupa mencetak kartu.`,
        d2: "Sebagian peserta yang tidak lolos memperoleh kartu ujian.",
        d3: `${nama} adalah panitia pelaksana ujian.`,
        d4: `Kartu ujian ${nama} sedang dalam proses penerbitan.`
      },
      {
        p1: "Jika anggaran belanja modal cair tepat waktu, maka pembangunan gedung layanan selesai sebelum Desember.",
        p2: "Pembangunan gedung layanan tidak selesai sebelum Desember.",
        ans: "Anggaran belanja modal tidak cair tepat waktu.",
        d1: "Anggaran belanja modal cair tepat waktu tetapi kontraktor terlambat.",
        d2: "Pembangunan gedung layanan dilanjutkan pada bulan November.",
        d3: "Anggaran belanja modal dialihkan ke pos belanja pegawai.",
        d4: "Semua pembangunan gedung selesai tepat waktu."
      },
      {
        p1: "Semua calon pegawai yang ditempatkan di kantor pelayanan wajib mengikuti pelatihan layanan prima.",
        p2: "Sebagian lulusan tahun ini ditempatkan di kantor pelayanan.",
        ans: "Sebagian lulusan tahun ini wajib mengikuti pelatihan layanan prima.",
        d1: "Semua lulusan tahun ini wajib mengikuti pelatihan layanan prima.",
        d2: "Tidak ada lulusan tahun ini yang mengikuti pelatihan layanan prima.",
        d3: "Semua peserta pelatihan layanan prima adalah lulusan tahun ini.",
        d4: "Sebagian lulusan tahun ini tidak ditempatkan di mana pun."
      },
      {
        p1: "Setiap mahasiswa ikatan dinas wajib menjaga integritas akademik atau dikenai sanksi pemberhentian.",
        p2: `${nama} adalah mahasiswa ikatan dinas yang tidak dikenai sanksi pemberhentian.`,
        ans: `${nama} menjaga integritas akademik.`,
        d1: `${nama} tidak menjaga integritas akademik namun diberi keringanan.`,
        d2: "Sebagian mahasiswa yang menjaga integritas akademik dikenai sanksi.",
        d3: `${nama} telah lulus sebelum aturan diberlakukan.`,
        d4: "Tidak dapat ditarik kesimpulan dari kedua premis."
      }
    ];
    const sc = this.pick(scenarios);
    return {
      id, subtes: "TIU", aspek: "Kemampuan Verbal - Silogisme", topik: "Penarikan Kesimpulan Deduktif (Generator)",
      kesulitan: "Sedang",
      soal: `${sc.p1} ${sc.p2} Simpulan yang paling tepat adalah...`,
      opsi: [sc.ans, sc.d1, sc.d2, sc.d3, sc.d4],
      kunci: 0,
      tips: "Terapkan aturan logika deduktif murni (Modus Tollens / Disjungtif / Kategoris) tanpa menambah asumsi di luar premis.",
      pembahasan: `Berdasarkan kaidah penarikan kesimpulan sah dari kedua premis, simpulan pasti benar adalah: "${sc.ans}"`,
      sumberReferensi: "Kisi-Kisi Resmi TIU Silogisme BKN", isGenerated: true
    };
  }

  static generateFiguralSvg() {
    const id = this.uid("GEN-TIU-FIG");
    const mode = this.randInt(1, 2);
    if (mode === 1) {
      // Serial Rotasi Panah
      const startAngle = this.pick([0, 45, 90]);
      const stepAngle = this.pick([45, 90]);
      const nextAngle = (startAngle + 3 * stepAngle) % 360;
      const color = this.pick(["#1d4ed8", "#15803d", "#b91c1c", "#7e22ce"]);

      const box = (x, angle) => `
        <rect x="${x}" y="10" width="80" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="2"/>
        <g transform="translate(${x + 40}, 50) rotate(${angle})">
          <line x1="0" y1="0" x2="0" y2="-26" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
          <polygon points="0,-31 -6,-21 6,-21" fill="${color}"/>
          <circle cx="0" cy="0" r="4" fill="#0f172a"/>
        </g>
      `;
      const svg = `<svg width="460" height="100" viewBox="0 0 460 100" xmlns="http://www.w3.org/2000/svg">
        ${box(5, startAngle)}
        ${box(105, (startAngle + stepAngle) % 360)}
        ${box(205, (startAngle + 2 * stepAngle) % 360)}
        <rect x="305" y="10" width="80" height="80" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="5,4"/>
        <text x="345" y="58" font-size="28" font-weight="bold" text-anchor="middle" fill="#b45309">?</text>
      </svg>`;

      const dirMap = {
        0: "lurus ke atas (0° / pukul 12)",
        45: "diagonal kanan atas (45° / pukul 1.30)",
        90: "lurus ke kanan (90° / pukul 3)",
        135: "diagonal kanan bawah (135° / pukul 4.30)",
        180: "lurus ke bawah (180° / pukul 6)",
        225: "diagonal kiri bawah (225° / pukul 7.30)",
        270: "lurus ke kiri (270° / pukul 9)",
        315: "diagonal kiri atas (315° / pukul 10.30)"
      };
      const correctDesc = `Panah mengarah ${dirMap[nextAngle]}`;
      const otherAngles = Object.keys(dirMap).map(Number).filter(a => a !== nextAngle);
      const distractors = this.shuffle(otherAngles).slice(0, 4).map(a => `Panah mengarah ${dirMap[a]}`);

      return {
        id, subtes: "TIU", aspek: "Kemampuan Figural - Serial", topik: "Rotasi Panah Terukur (Generator SVG)",
        kesulitan: "Sedang",
        soal: `Perhatikan pola rotasi anak panah pada ketiga kotak berikut. Posisi panah pada kotak keempat (?) seharusnya adalah...`,
        svg, opsi: [correctDesc, ...distractors], kunci: 0,
        tips: `Setiap langkah panah berputar searah jarum jam sebesar ${stepAngle}°.`,
        pembahasan: `Dimulai dari sudut ${startAngle}°, setiap kotak berputar +${stepAngle}° searah jarum jam sehingga pada kotak ke-4 sudutnya menjadi ${nextAngle}° (${dirMap[nextAngle]}).`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Figural Serial BKN", isGenerated: true
      };
    } else {
      // Ketidaksamaan SVG: 4 titik di dalam bangun, 1 titik di luar bangun (posisi acak 1-5)
      const oddIdx = this.randInt(0, 4);
      const shapes = [
        (cx) => `<circle cx="${cx}" cy="48" r="22"/>`,
        (cx) => `<rect x="${cx - 20}" y="28" width="40" height="40"/>`,
        (cx) => `<polygon points="${cx},24 ${cx - 22},68 ${cx + 22},68"/>`,
        (cx) => `<polygon points="${cx},22 ${cx + 22},48 ${cx},74 ${cx - 22},48"/>`,
        (cx) => `<polygon points="${cx},24 ${cx + 22},38 ${cx + 14},68 ${cx - 14},68 ${cx - 22},38"/>`
      ];
      const boxes = shapes.map((fn, i) => {
        const x = 5 + i * 93;
        const cx = x + 41;
        const dotX = i === oddIdx ? x + 15 : cx;
        const dotY = i === oddIdx ? 75 : 48;
        const dotColor = "#0f172a";
        return `
          <rect x="${x}" y="8" width="82" height="82" rx="6" fill="#fff"/>
          ${fn(cx)}
          <circle cx="${dotX}" cy="${dotY}" r="4.5" fill="${dotColor}" stroke="none"/>
          <text x="${x + 7}" y="22" stroke="none" fill="#1d4ed8">(${i + 1})</text>
        `;
      }).join("");
      const svg = `<svg width="470" height="100" viewBox="0 0 470 100" xmlns="http://www.w3.org/2000/svg"><g stroke="#0f172a" stroke-width="2" fill="none" font-size="12" font-weight="bold">${boxes}</g></svg>`;
      const nums = [1, 2, 3, 4, 5];
      const ansNum = oddIdx + 1;
      const others = nums.filter(n => n !== ansNum);
      return {
        id, subtes: "TIU", aspek: "Kemampuan Figural - Ketidaksamaan", topik: "Posisi Relatif Titik & Bangun (Generator SVG)",
        kesulitan: "Sedang",
        soal: `Perhatikan kelima gambar berlabel (1) sampai (5) berikut. Satu gambar memiliki sifat posisi elemen yang berbeda dari empat gambar lainnya, yaitu...`,
        svg,
        opsi: [
          `Gambar (${ansNum}), karena titik berada di luar bangun sedangkan empat lainnya tepat di pusat bangun`,
          ...others.map(n => `Gambar (${n}), karena bentuk sisi bangunnya berbeda dari yang lain`)
        ],
        kunci: 0,
        tips: "Fokus pada relasi posisi titik kecil terhadap bangun utama (di dalam pusat vs di luar bangun).",
        pembahasan: `Pada empat gambar lainnya, titik berada tepat di pusat dalam bangun. Hanya pada Gambar (${ansNum}) titik berada di luar bangun.`,
        sumberReferensi: "Kisi-Kisi Resmi TIU Figural Ketidaksamaan BKN", isGenerated: true
      };
    }
  }

  /* ===================== B2. GENERATOR TIU BARU 2026 ===================== */
  static generateTiuPenalaranInduktif() {
    const scenarios = [
      {
        topik: "TIU Penalaran Induktif — Generalisasi Data Layanan (BARU 2026)",
        soal: "Selama empat triwulan berturut-turut, lima kantor layanan yang mengaktifkan antrean daring mencatat penurunan rata-rata waktu tunggu sebesar 28%, sedangkan tiga kantor yang masih memakai antrean manual tidak mengalami perubahan signifikan. Simpulan induktif yang PALING DIDUKUNG data tersebut adalah...",
        opsi: [
          "Penerapan sistem antrean daring berasosiasi kuat dengan penurunan waktu tunggu layanan pada periode pengamatan",
          "Seluruh kantor layanan di Indonesia pasti akan menurunkan waktu tunggu tepat 28% jika memakai sistem daring",
          "Kantor dengan antrean manual selalu memberikan kualitas pelayanan yang buruk kepada masyarakat",
          "Jumlah petugas loket tidak memiliki pengaruh apa pun terhadap kecepatan pelayanan publik",
          "Waktu tunggu layanan tidak mungkin turun tanpa mengganti seluruh gedung kantor"
        ],
        tips: "Pada penalaran induktif, pilih simpulan yang PROPORSIONAL sesuai sampel & periode — hindari klaim absolut ('seluruh', 'pasti', 'tidak mungkin').",
        pembahasan: "Data hanya mencakup 8 kantor selama 4 triwulan. Oleh karena itu, simpulan induktif yang paling kuat dan sah secara ilmiah menyatakan adanya asosiasi kuat antara antrean daring dan penurunan waktu tunggu pada periode pengamatan, tanpa menggeneralisasi mutlak."
      },
      {
        topik: "TIU Penalaran Induktif — Evaluasi Hipotesis Kebijakan (BARU 2026)",
        soal: "Setelah program pelatihan literasi digital rutin dilaksanakan bagi pegawai operasional, tingkat kesalahan input data turun dari 9% menjadi 2%, namun beban lembur tim verifikasi justru tidak berubah. Penjelasan induktif yang PALING MUNGKIN atas fenomena tersebut adalah...",
        opsi: [
          "Jumlah total transaksi yang masuk meningkat tajam pada periode yang sama sehingga volume verifikasi tetap tinggi",
          "Pelatihan literasi digital menyebabkan pegawai operasional berhenti bekerja sama dengan tim verifikasi",
          "Penurunan kesalahan input dari 9% menjadi 2% secara matematis selalu meningkatkan jam lembur",
          "Tim verifikasi tidak perlu memeriksa data yang diinput secara digital",
          "Program pelatihan literasi digital tidak memberikan manfaat apa pun bagi instansi"
        ],
        tips: "Cari variabel ketiga yang secara logis mampu menjelaskan mengapa kualitas membaik (error turun) tetapi total waktu kerja (lembur) tetap tinggi.",
        pembahasan: "Meskipun tingkat kesalahan per berkas turun drastis (9% → 2%), kenaikan volume transaksi masuk secara bersamaan dapat mempertahankan jumlah beban kerja verifikasi sehingga lembur belum berkurang."
      },
      {
        topik: "TIU Penalaran Induktif — Analogi Kausalitas (BARU 2026)",
        soal: "Studi internal menunjukkan bahwa tim yang rutin melakukan reviu sejawat mingguan menyelesaikan dokumen kebijakan 35% lebih sedikit revisi. Pada unit keuangan, audit berkala bulanan juga berhasil menekan temuan administrasi berulang. Pola induktif yang menghubungkan kedua fakta tersebut adalah...",
        opsi: [
          "Mekanisme umpan balik berkala cenderung mengurangi frekuensi kesalahan berulang dalam proses kerja organisasi",
          "Dokumen kebijakan dan laporan keuangan memiliki format penulisan yang identik",
          "Reviu mingguan wajib menggantikan seluruh fungsi pengawasan auditor eksternal",
          "Semakin jarang evaluasi dilakukan, semakin cepat pekerjaan diselesaikan tanpa revisi",
          "Audit bulanan hanya efektif apabila diterapkan pada unit kebijakan publik"
        ],
        tips: "Abstraksikan kesamaan mekanisme di balik kedua kasus yang berbeda konteks (reviu sejawat ↔ audit berkala).",
        pembahasan: "Baik reviu sejawat mingguan maupun audit berkala bulanan sama-sama merupakan mekanisme umpan balik teratur yang efektif menekan kesalahan/revisi berulang."
      }
    ];
    const s = this.pick(scenarios);
    return {
      id: this.uid("GEN-TIU-IND"),
      subtes: "TIU",
      aspek: "Kemampuan Verbal - Penalaran Induktif",
      topik: s.topik,
      kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"],
      isBaru2026: true,
      docRefIds: ["DOC-KEPMEN-674-2026"],
      ieeeRefNos: [197, 200],
      soal: s.soal,
      opsi: s.opsi,
      kunci: 0,
      tips: s.tips,
      pembahasan: s.pembahasan,
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — TIU Penalaran Induktif",
      isGenerated: true
    };
  }

  static generateTiuPerbandingan3Data() {
    const k = this.randInt(3, 9);
    const a = this.randInt(2, 5);
    const b = this.randInt(1, 4);
    const xVal = a * k;
    const yVal = (a + 1) * k - b;
    const zVal = a * k + b;
    const vals = [
      { name: "X", v: xVal, expr: `${a} × ${k}` },
      { name: "Y", v: yVal, expr: `${a + 1} × ${k} − ${b}` },
      { name: "Z", v: zVal, expr: `${a} × ${k} + ${b}` }
    ];
    const sorted = [...vals].sort((p, q) => p.v - q.v);
    let correctStr = "";
    if (sorted[0].v < sorted[1].v && sorted[1].v < sorted[2].v) {
      correctStr = `${sorted[0].name} < ${sorted[1].name} < ${sorted[2].name}`;
    } else if (sorted[0].v === sorted[1].v && sorted[1].v < sorted[2].v) {
      correctStr = `${sorted[0].name} = ${sorted[1].name} < ${sorted[2].name}`;
    } else if (sorted[0].v < sorted[1].v && sorted[1].v === sorted[2].v) {
      correctStr = `${sorted[0].name} < ${sorted[1].name} = ${sorted[2].name}`;
    } else {
      correctStr = "X = Y = Z";
    }
    const candidates = [
      "X < Y < Z", "X < Z < Y", "Y < X < Z", "Y < Z < X", "Z < X < Y", "Z < Y < X",
      "X = Y < Z", "X < Y = Z", "X = Z < Y", "X = Y = Z"
    ].filter(c => c !== correctStr);
    const opsi = [correctStr, ...this.shuffle(candidates).slice(0, 4)];
    return {
      id: this.uid("GEN-TIU-3D"),
      subtes: "TIU",
      aspek: "Kemampuan Numerik - Perbandingan Kuantitatif 3 Data",
      topik: "Perbandingan Kuantitatif 3 Data (X, Y, Z) (BARU 2026)",
      kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"],
      isBaru2026: true,
      docRefIds: ["DOC-KEPMEN-674-2026"],
      ieeeRefNos: [197, 200],
      soal: `Diketahui tiga besaran berikut: X = ${a} × ${k}, Y = ${a + 1} × ${k} − ${b}, dan Z = ${a} × ${k} + ${b}. Urutan hubungan kuantitatif yang tepat antara X, Y, dan Z adalah...`,
      opsi,
      kunci: 0,
      tips: "Hitung nilai ketiga besaran secara langsung (atau kurangkan nilai bersama a×k untuk perbandingan cepat!).",
      pembahasan: `Hitung masing-masing: X = ${xVal}, Y = ${yVal}, Z = ${zVal}. Jadi urutan yang tepat adalah ${correctStr}.`,
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — Perbandingan 3 Variabel (X, Y, Z)",
      isGenerated: true
    };
  }

  static generateTiuMatriks3x3Svg() {
    const startAngle = this.pick([0, 45, 90, 180]);
    const rowStep = this.pick([45, 90]);
    const colStep = this.pick([45, 90]);
    const cellSvg = (ang, dots, fill, isMissing) => {
      if (isMissing) {
        return `<rect x="2" y="2" width="60" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/><text x="32" y="40" font-size="24" font-weight="800" text-anchor="middle" fill="#b45309">?</text>`;
      }
      let dotMarkup = "";
      for (let d = 0; d < dots; d++) {
        dotMarkup += `<circle cx="${16 + d * 11}" cy="52" r="3" fill="#0f172a"/>`;
      }
      return `<rect x="2" y="2" width="60" height="60" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
        <g transform="translate(32,26) rotate(${ang})">
          <line x1="0" y1="12" x2="0" y2="-13" stroke="${fill}" stroke-width="3.2" stroke-linecap="round"/>
          <polygon points="0,-17 -5,-9 5,-9" fill="${fill}"/>
        </g>${dotMarkup}`;
    };
    const colors = ["#1d4ed8", "#059669", "#7c3aed"];
    let gridBody = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const ang = (startAngle + r * rowStep + c * colStep) % 360;
        const dots = c + 1;
        const isMiss = r === 2 && c === 2;
        gridBody += `<g transform="translate(${8 + c * 68}, ${8 + r * 68})">${cellSvg(ang, dots, colors[r], isMiss)}</g>`;
      }
    }
    const svg = `<svg viewBox="0 0 216 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriks Figural 3x3" style="width:100%;max-width:250px;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1;">${gridBody}</svg>`;
    const targetAng = (startAngle + 2 * rowStep + 2 * colStep) % 360;
    const targetDots = 3;
    const targetCol = colors[2];
    const mkThumb = (ang, dots, col) =>
      `<svg viewBox="0 0 64 64" width="52" height="52" xmlns="http://www.w3.org/2000/svg">${cellSvg(ang, dots, col, false)}</svg>`;

    const variants = [
      { ang: targetAng, dots: targetDots, col: targetCol, desc: `Panah ${targetAng}°, ${targetDots} titik, warna baris 3` },
      { ang: (targetAng + 90) % 360, dots: targetDots, col: targetCol, desc: `Panah ${(targetAng + 90) % 360}°, ${targetDots} titik, warna baris 3` },
      { ang: targetAng, dots: 2, col: targetCol, desc: `Panah ${targetAng}°, 2 titik, warna baris 3` },
      { ang: (targetAng + 180) % 360, dots: targetDots, col: targetCol, desc: `Panah ${(targetAng + 180) % 360}°, ${targetDots} titik, warna baris 3` },
      { ang: targetAng, dots: targetDots, col: colors[1], desc: `Panah ${targetAng}°, ${targetDots} titik, warna baris 2` }
    ];
    return {
      id: this.uid("GEN-TIU-M3X3"),
      subtes: "TIU",
      aspek: "Kemampuan Figural - Penalaran Matriks 3×3",
      topik: "Matriks Figural 3×3 Multi-Atribut (BARU 2026)",
      kesulitan: "Sulit",
      tracks: ["CPNS", "STAN"],
      isBaru2026: true,
      docRefIds: ["DOC-KEPMEN-674-2026"],
      ieeeRefNos: [197, 200],
      soal: "Amati pola pada matriks figural 3×3 di bawah ini (perhatikan arah panah, jumlah titik hitam, dan warna panah tiap baris). Gambar yang tepat untuk mengisi kotak (?) adalah...",
      svg,
      visualSvg: svg,
      opsi: variants.map(v => v.desc),
      opsiSvg: variants.map(v => mkThumb(v.ang, v.dots, v.col)),
      kunci: 0,
      tips: `Cek 3 aturan terpisah: (1) Kolom ke kanan: +${colStep}° & jumlah titik 1→2→3; (2) Baris ke bawah: +${rowStep}° & warna tetap per baris.`,
      pembahasan: `Pola matriks 3×3: arah panah bertambah +${colStep}° ke kanan dan +${rowStep}° ke bawah sehingga sel (3,3) bersudut ${targetAng}°. Jumlah titik mengikuti nomor kolom (kolom 3 = 3 titik). Warna panah konsisten mengikuti baris ke-3.`,
      sumberReferensi: "Kisi-Kisi SKD CPNS 2026 — TIU Figural Matriks 3×3",
      isGenerated: true
    };
  }

  /* ===================== C. GENERATOR TKP (6 ASPEK RESMI • 24 TEMPLATE) ===================== */
  static generateTkpScenario(trackContext = "STAN") {
    const unit = trackContext === "CPNS"
      ? this.pick(["Dinas Kependudukan & Pencatatan Sipil", "Kantor Pelayanan Terpadu Satu Pintu (PTSP)", "Unit Layanan Pengadaan Kementerian", "Biro Perencanaan & Keuangan Instansi"])
      : this.pick(["KPP Pratama (Pajak)", "KPPN (Perbendaharaan)", "KPPBC (Bea Cukai)", "KPKNL (Kekayaan Negara)"]);
    const templates = [
      // 1. Pelayanan Publik (4)
      {
        aspek: "Pelayanan Publik", topik: "Aksesibilitas Layanan Disabilitas (SJT)", level: "Sedang",
        soal: `Anda bertugas di loket layanan ${unit}. Saat antrean ramai, seorang penyandang disabilitas datang sendiri untuk mengurus dokumen perizinan dan tampak kesulitan menjangkau meja formulir standar. Sikap terbaik Anda adalah...`,
        opsi: [
          "Segera menyambut dengan ramah, mengarahkannya ke jalur/kursi prioritas, dan membantunya melengkapi formulir sesuai prosedur tanpa mengganggu antrean umum",
          "Mendahulukannya di loket reguler secara sepihak tanpa memberi penjelasan kepada antrean lain",
          "Menyarankannya pulang dan meminta anggota keluarga mewakilinya besok hari",
          "Meminta petugas keamanan menyuruhnya menunggu hingga antrean reguler sepi di sore hari",
          "Memberikan formulir dari balik meja dan memintanya mengisi sendiri semampunya"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Pelayanan publik poin 5 = ramah + jalur prioritas kelompok rentan + tetap tertib SOP.",
        pembahasan: "Pilihan bernilai 5 memadukan pelayanan inklusif bagi kelompok rentan dengan tata kelola antrean yang profesional."
      },
      {
        aspek: "Pelayanan Publik", topik: "Penanganan Keluhan di Loket (SJT)", level: "Sedang",
        soal: `Seorang pemohon layanan di ${unit} menyampaikan keluhan dengan nada tinggi karena proses verifikasi berkasnya tertunda akibat kekurangan satu lampiran persyaratan. Langkah paling tepat Anda adalah...`,
        opsi: [
          "Mendengarkan dengan tenang tanpa memotong, memohon maaf atas ketidaknyamanan, menunjukkan rincian kekurangan secara jelas, dan menawarkan jalur tindak lanjut tercepat",
          "Menjelaskan secara sopan bahwa aturan mengharuskan berkas lengkap dan memintanya kembali setelah dilengkapi",
          "Memanggil atasan langsung untuk mengambil alih percakapan agar situasi cepat selesai",
          "Mengarahkan pemohon membaca papan informasi persyaratan di sudut ruang tunggu",
          "Menjawab dengan nada tegas agar pemohon menghargai antrean peserta lain"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "De-eskalasi keluhan = empati + transparansi + solusi praktis sesuai SOP.",
        pembahasan: "Skor 5 menenangkan emosi pemohon sambil tetap menjaga kepatuhan persyaratan dan memberi solusi nyata."
      },
      {
        aspek: "Pelayanan Publik", topik: "Gangguan Sistem Antrean (SJT)", level: "Sulit",
        soal: `Sistem antrean elektronik di ${unit} mengalami gangguan saat ruang tunggu penuh pada jam puncak. Sikap Anda yang paling berorientasi pelayanan adalah...`,
        opsi: [
          "Mengumumkan estimasi pemulihan secara transparan, segera mengaktifkan penomoran manual sementara agar layanan tetap berjalan, dan melaporkan tiket prioritas ke unit TI",
          "Segera menghubungi unit TI dan memantau pemulihan sistem agar antrean daring aktif kembali secepatnya",
          "Membuka meja informasi untuk mencatat nama pemohon yang ingin menjadwalkan ulang kedatangan",
          "Mengarahkan pemohon kembali pada sesi sore setelah jaringan stabil",
          "Menunggu instruksi tertulis dari pimpinan sebelum mengambil tindakan apa pun"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Keberlangsungan layanan (service continuity) + eskalasi akar masalah = skor 5.",
        pembahasan: "Mengaktifkan layanan manual cadangan menjaga hak pemohon tetap terlayani selagi tim TI memulihkan sistem."
      },
      {
        aspek: "Pelayanan Publik", topik: "Tolak Gratifikasi Secara Santun (SJT)", level: "Sedang",
        soal: `Setelah Anda membantu mempercepat verifikasi berkas yang memang sudah lengkap di ${unit}, seorang pengguna layanan menyelipkan bingkisan bernilai sebagai ucapan terima kasih. Tindakan Anda adalah...`,
        opsi: [
          "Menolak secara santun sambil menjelaskan bahwa layanan gratis tanpa imbalan apa pun merupakan komitmen integritas instansi, lalu mengucapkan terima kasih atas apresiasinya",
          "Menolak dengan sopan dan menyarankan agar bingkisan tersebut disalurkan saja ke panti asuhan",
          "Menerimanya agar tidak menyinggung perasaan lalu langsung melaporkannya ke UPG instansi",
          "Menitipkannya di meja resepsionis tanpa mencatat identitas pemberi",
          "Menerimanya karena berkas sudah selesai diverifikasi sesuai aturan"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Tolak gratifikasi sejak awal dengan komunikasi yang ramah & edukatif (skor 5).",
        pembahasan: "Menolak secara halus dan mengedukasi masyarakat tentang layanan bebas biaya mencegah potensi gratifikasi sejak dini."
      },
      // 2. Jejaring Kerja (4)
      {
        aspek: "Jejaring Kerja", topik: "Sinergi Format Data Lintas Unit (SJT)", level: "Sedang",
        soal: `Dua unit mitra mengirimkan format tabel laporan yang berbeda kepada ${unit} dua hari sebelum tenggat konsolidasi nasional. Langkah terbaik Anda adalah...`,
        opsi: [
          "Berkoordinasi dengan narahubung kedua unit untuk menyepakati konversi cepat periode ini sekaligus membagikan templat baku otomatis untuk bulan berikutnya",
          "Mengolah konversi data bersama tim agar tenggat aman, lalu mengirim umpan balik format ke kedua unit pekan depan",
          "Mengundang kedua unit rapat daring singkat untuk menyosialisasikan kembali standar nasional",
          "Mengirim surat resmi permohonan perbaikan data sesuai prosedur administrasi",
          "Melaporkan keterlambatan kedua unit kepada pimpinan tanpa menghubungi mereka terlebih dahulu"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Skor 5 menuntaskan masalah hari ini SEKALIGUS mencegah kejadian berulang bersama mitra.",
        pembahasan: "Kolaborasi terbuka dengan templat baku preventif memperkuat jejaring kerja lintas unit."
      },
      {
        aspek: "Jejaring Kerja", topik: "Perbedaan Pendapat Tim Proyek (SJT)", level: "Sedang",
        soal: `Dalam tim lintas bagian di ${unit}, terjadi silang pendapat antara dua anggota mengenai prioritas fitur layanan yang paling mendesak. Peran terbaik Anda adalah...`,
        opsi: [
          "Memfasilitasi diskusi berbasis data kebutuhan pengguna dan batasan sumber daya agar tim menyepakati urutan prioritas yang objektif",
          "Menyarankan kedua pihak memaparkan argumen masing-masing untuk diputuskan melalui musyawarah tim",
          "Meminta ketua tim langsung mengambil keputusan agar rapat tidak berlarut-larut",
          "Mengusulkan penundaan keputusan hingga pekan depan",
          "Memilih diam agar tidak terlibat perselisihan antarrekan"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Jejaring kerja = mediator objektif berbasis data, bukan pasif atau memihak.",
        pembahasan: "Skor 5 menjaga kekompakan tim dengan mengarahkan konflik ke kriteria objektif bersama."
      },
      {
        aspek: "Jejaring Kerja", topik: "Membantu Rekan Lintas Seksi (SJT)", level: "Mudah",
        soal: `Rekan dari seksi berbeda di ${unit} mengalami lonjakan beban kerja menjelang akhir triwulan, sementara tugas rutin Anda sudah selesai lebih awal. Sikap Anda adalah...`,
        opsi: [
          "Menawarkan bantuan secara proaktif kepada rekan tersebut dengan berkoordinasi bersama atasan langsung agar pembagian tugas tetap jelas",
          "Membantu menyelesaikan sebagian pekerjaan teknis ringan yang diminta rekan tersebut",
          "Memberikan daftar referensi dan contoh dokumen agar rekan tersebut lebih cepat bekerja",
          "Mengusulkan kepada pimpinan agar menambah personel sementara di seksi tersebut",
          "Tetap fokus pada tugas seksi sendiri karena bukan tanggung jawab uraian jabatan Anda"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Gotong royong lintas seksi + koordinasi resmi = skor 5.",
        pembahasan: "Koordinasi dengan atasan memastikan bantuan tetap terukur, akuntabel, dan mendukung target bersama instansi."
      },
      {
        aspek: "Jejaring Kerja", topik: "Membangun Komunikasi dengan Mitra Daerah (SJT)", level: "Sedang",
        soal: `Anda baru dipindahtugaskan ke tim koordinasi wilayah ${unit} yang bermitra dengan banyak pemerintah daerah. Hal pertama yang sebaiknya Anda lakukan adalah...`,
        opsi: [
          "Memetakan pemangku kepentingan utama, menjadwalkan perkenalan hangat, serta mempelajari riwayat kerja sama dan kendala yang pernah terjadi",
          "Menyapa seluruh narahubung mitra melalui grup resmi dan menawarkan kesiapan koordinasi",
          "Membaca seluruh arsip nota kesepahaman sebelum menghubungi mitra",
          "Menunggu jadwal rapat koordinasi triwulanan berikutnya untuk berkenalan",
          "Berkomunikasi hanya jika terdapat permasalahan mendesak yang perlu diklarifikasi"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Proaktif membangun jejaring + memahami konteks historis = skor 5.",
        pembahasan: "Pendekatan terstruktur mempercepat terbangunnya kepercayaan dan sinergi dengan mitra kerja."
      },
      // 3. Sosial Budaya (4)
      {
        aspek: "Sosial Budaya", topik: "Komunikasi Inklusif Multibahasa (SJT)", level: "Sedang",
        soal: `Saat melakukan sosialisasi kebijakan dari ${unit} di daerah pedesaan, sebagian besar peserta lebih fasih berbahasa daerah setempat. Sikap Anda adalah...`,
        opsi: [
          "Menggunakan bahasa Indonesia sederhana dilengkapi media visual serta menggandeng tokoh lokal sebagai pendamping penerjemah agar pesan akurat dan akrab",
          "Membuka sosialisasi dengan sapaan ramah bahasa daerah lalu menjelaskan materi secara perlahan",
          "Menyiapkan brosur bergambar dan membuka tanya jawab dalam kelompok kecil",
          "Meminta kepala desa merangkumkan isi paparan setelah acara berakhir",
          "Menyampaikan materi persis sesuai teks resmi pusat tanpa penyesuaian"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Adaptif terhadap budaya lokal tanpa mengorbankan akurasi kebijakan = skor 5.",
        pembahasan: "Pendamping lokal + bahasa sederhana + visual menjamin inklusivitas dan ketepatan informasi."
      },
      {
        aspek: "Sosial Budaya", topik: "Menghormati Ibadah & Keberagaman Tim (SJT)", level: "Mudah",
        soal: `Rapat evaluasi bulanan di ${unit} bertepatan dengan waktu ibadah seorang anggota tim yang beragama berbeda. Langkah yang paling tepat adalah...`,
        opsi: [
          "Mengusulkan penyesuaian jeda atau jadwal rapat yang menghormati waktu ibadah seluruh anggota tanpa menghambat target penyelesaian rapat",
          "Memberikan izin kepada rekan tersebut untuk beribadah terlebih dahulu lalu menyampaikan ringkasan hasil rapat kepadanya",
          "Mencatat masukan rekan tersebut sebelum rapat dimulai agar tetap terwakili",
          "Melanjutkan rapat sesuai jadwal namun tetap membuka ruang saran susulan melalui surat elektronik",
          "Tetap mewajibkan kehadiran penuh dengan alasan agenda kantor lebih utama"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "ASN Perekat Bangsa menyeimbangkan toleransi beragama dan produktivitas tim.",
        pembahasan: "Penyesuaian jadwal menunjukkan penghormatan hak beribadah sekaligus menjaga partisipasi setara seluruh tim."
      },
      {
        aspek: "Sosial Budaya", topik: "Adaptasi Penempatan Lintas Daerah (SJT)", level: "Mudah",
        soal: `Anda ditempatkan di kantor cabang ${unit} pada provinsi dengan adat istiadat yang sangat berbeda dari daerah asal Anda. Sikap terbaik Anda adalah...`,
        opsi: [
          "Belajar memahami norma setempat secara terbuka, aktif bersosialisasi secara santun dengan warga dan rekan kerja, serta tetap menjunjung etika ASN",
          "Menghormati kebiasaan setempat dan menyesuaikan perilaku selama jam kerja maupun kegiatan kantor",
          "Fokus menyelesaikan pekerjaan dengan baik sambil mengamati budaya sekitar secara perlahan",
          "Lebih sering berinteraksi dengan sesama perantau agar merasa lebih nyaman",
          "Tetap mempertahankan kebiasaan asal meski kurang sesuai dengan adat masyarakat setempat"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Keterbukaan budaya (cultural agility) & partisipasi positif = skor 5.",
        pembahasan: "ASN yang adaptif dan menghargai kearifan lokal mempererat persatuan di seluruh wilayah NKRI."
      },
      {
        aspek: "Sosial Budaya", topik: "Candaan Stereotip di Ruang Kerja (SJT)", level: "Sulit",
        soal: `Di ruang istirahat ${unit}, seorang rekan melontarkan candaan yang menyinggung stereotip suku tertentu sehingga membuat suasana menjadi canggung. Respons Anda adalah...`,
        opsi: [
          "Mengalihkan pembicaraan dengan elegan dan mengingatkan secara pribadi dengan santun agar saling menghormati keberagaman demi kenyamanan bersama",
          "Menyatakan secara tenang bahwa semua suku memiliki keunikan positif dan sebaiknya candaan tidak mengarah ke fisik/latar belakang",
          "Mendekati rekan yang merasa tidak nyaman untuk memberikan dukungan moril",
          "Tetap tenang dan tidak ikut tertawa agar rekan tersebut menyadari ketidaktepatannya",
          "Ikut tertawa ringan demi menjaga suasana santai agar tidak canggung"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Tegur dengan santun dan bermartabat — jangan biarkan stereotip berkembang menjadi perpecahan.",
        pembahasan: "Skor 5 memelihara harmoni ruang kerja tanpa mempermalukan siapa pun di depan umum."
      },
      // 4. Teknologi Informasi dan Komunikasi (4 — Fokus BARU 2026)
      {
        aspek: "Teknologi Informasi dan Komunikasi", topik: "Keamanan Kredensial & Pendampingan Digital (BARU 2026)", level: "Sedang", isBaru2026: true,
        soal: `Unit ${unit} baru menerapkan sistem pelaporan elektronik terintegrasi. Seorang rekan senior kesulitan mengunggah lampiran dan meminta Anda mengerjakannya menggunakan kata sandi miliknya. Tindakan Anda adalah...`,
        opsi: [
          "Menolak menerima kata sandinya demi keamanan informasi, lalu mendampinginya langkah demi langkah agar ia mampu mengunggah sendiri menggunakan akunnya",
          "Memberinya panduan tertulis resmi dan siap membantu dari samping tanpa menyentuh kata sandinya",
          "Menyarankan agar rekan tersebut mengikuti klinik pelatihan TI dari unit sistem informasi",
          "Menerima kata sandinya sekali ini saja agar laporan selesai sebelum tenggat waktu",
          "Menyarankannya tetap menyerahkan berkas cetak manual kepada atasan"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Keamanan siber (zero password sharing) + pemberdayaan rekan = skor 5.",
        pembahasan: "Opsi bernilai 5 menjaga prinsip keamanan informasi SPBE sekaligus meningkatkan literasi digital rekan kerja."
      },
      {
        aspek: "Teknologi Informasi dan Komunikasi", topik: "Perlindungan Data Pribadi UU PDP (BARU 2026)", level: "Sulit", isBaru2026: true,
        soal: `Seorang vendor meminta daftar nomor telepon dan NIK warga dari basis data ${unit} dikirimkan melalui grup percakapan pribadi tanpa enkripsi untuk mempercepat survei layanan. Sikap Anda adalah...`,
        opsi: [
          "Menolak pengiriman melalui jalur tidak resmi sesuai prinsip UU Pelindungan Data Pribadi, dan mengusulkan mekanisme resmi berbasis persetujuan/anonimisasi bersama unit TI",
          "Mengarahkan vendor mengajukan surat permohonan resmi kepada pejabat pengelola data instansi",
          "Menghapus kolom NIK dan hanya berencana mengirim data agregat setelah mendapat izin lisan atasan",
          "Menanyakan rekan satu tim apakah pengiriman seperti itu pernah dilakukan sebelumnya",
          "Mengirimkan berkas Excel lengkap tanpa kata sandi agar survei cepat selesai"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Kepatuhan UU PDP No. 27/2022: jangan pernah kirim PII lewat jalur tidak terenkripsi.",
        pembahasan: "Melindungi data pribadi warga serta menyediakan jalur agregat/anonim yang sah bernilai tertinggi."
      },
      {
        aspek: "Teknologi Informasi dan Komunikasi", topik: "Deteksi Phishing & Rekayasa Sosial (BARU 2026)", level: "Sulit", isBaru2026: true,
        soal: `Anda menerima surel berlogo ${unit} yang meminta seluruh pegawai segera memverifikasi kata sandi akun dinas melalui tautan domain asing yang mencurigakan. Langkah terbaik Anda adalah...`,
        opsi: [
          "Tidak mengklik tautan, memverifikasi keaslian melalui saluran resmi, segera melapor ke tim keamanan siber/CSIRT instansi, dan memperingatkan rekan unit",
          "Langsung menghapus surel tersebut dan mengabarkan atasan mengenai adanya indikasi phishing",
          "Mengabaikan surel tersebut tanpa mengklik tautan apa pun",
          "Meneruskan surel tersebut ke grup besar untuk bertanya apakah surel itu asli",
          "Membuka tautan tersebut hanya untuk memeriksa tampilan halamannya"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Tanggap insiden siber: jangan klik + lapor CSIRT + cegah korban lain = skor 5.",
        pembahasan: "Respons cepat dan pelaporan terstruktur memutus rantai serangan phishing di lingkungan instansi."
      },
      {
        aspek: "Teknologi Informasi dan Komunikasi", topik: "Adopsi AI & Verifikasi Informasi (BARU 2026)", level: "Sulit", isBaru2026: true,
        soal: `Saat menyusun draf ringkasan regulasi di ${unit}, rekan Anda menyalin mentah hasil keluaran alat kecerdasan buatan (AI) generatif tanpa memeriksa ulang nomor pasal dan sumber resminya. Tindakan Anda adalah...`,
        opsi: [
          "Mengingatkan secara santun bahwa AI hanyalah alat bantu, lalu bersama-sama memverifikasi setiap kutipan pasal terhadap dokumen hukum resmi serta memastikan tidak ada data rahasia yang diunggah",
          "Memeriksa ulang nomor pasal pada draf yang dikirimkan rekan dan melampirkan koreksi tertulis",
          "Menyarankan rekan agar membaca pedoman etika pemanfaatan AI instansi sebelum mengumpulkan draf",
          "Menulis ulang ringkasan dari awal tanpa memberi tahu rekan tersebut",
          "Membiarkan draf langsung dikirim karena bahasa tulisan AI sudah terlihat rapi"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Literasi AI ASN: cek halusinasi fakta terhadap sumber primer + lindungi data internal.",
        pembahasan: "Skor 5 mengoptimalkan efisiensi teknologi sambil menjaga akurasi hukum dan kerahasiaan data."
      },
      // 5. Profesionalisme (4)
      {
        aspek: "Profesionalisme", topik: "Akuntabilitas & Ketelitian Laporan (SJT)", level: "Sedang",
        soal: `Menjelang batas akhir pengiriman laporan keuangan ${unit}, Anda menemukan selisih pencatatan kecil yang belum terverifikasi bukti fisiknya. Sikap Anda adalah...`,
        opsi: [
          "Segera menelusuri bukti pendukung dan memperbaiki selisih tersebut secara teliti sebelum dikirim, serta melapor ke atasan bila butuh tambahan waktu singkat",
          "Mengirimkan laporan awal beserta catatan tertulis adanya pos yang masih dalam tahap verifikasi lanjutan",
          "Meminta bantuan rekan memeriksa ulang arsip transaksi terkait sambil menyiapkan draf perbaikan",
          "Langsung mengirim laporan apa adanya agar unit mendapat predikat tepat waktu",
          "Menyesuaikan angka secara manual tanpa bukti fisik supaya neraca terlihat seimbang"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Akurasi berbasis bukti tidak boleh dikompromikan demi sekadar terlihat cepat.",
        pembahasan: "Skor 5 menjamin validitas laporan dan komunikasi transparan kepada pimpinan."
      },
      {
        aspek: "Profesionalisme", topik: "Manajemen Prioritas Tenggat Ganda (SJT)", level: "Sedang",
        soal: `Di ${unit}, Anda menerima tugas mendadak dari atasan untuk menyiapkan bahan paparan rapat siang ini, padahal Anda juga memiliki tenggat verifikasi rutin pukul 16.00. Sikap Anda adalah...`,
        opsi: [
          "Memetakan estimasi waktu kedua tugas, memprioritaskan paparan siang, dan langsung mengonfirmasi rencana penyelesaian tugas sore (termasuk dukungan tim bila perlu) kepada atasan",
          "Menyelesaikan paparan siang lebih dulu lalu mempercepat verifikasi rutin sore dengan tetap menjaga ketelitian",
          "Berkoordinasi dengan rekan satu seksi untuk berbagi sebagian verifikasi rutin",
          "Menyampaikan secara sopan kepada atasan bahwa ada dua tenggat dan meminta beliau memilihkan prioritas",
          "Mengerjakan verifikasi rutin sampai selesai dulu lalu baru menyentuh bahan paparan siang"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Profesionalisme = mandiri memetakan prioritas + bawa rencana solusi ke atasan.",
        pembahasan: "Skor 5 meminimalkan risiko keterlambatan kedua tugas melalui perencanaan terukur dan komunikasi proaktif."
      },
      {
        aspek: "Profesionalisme", topik: "Integritas Netralitas ASN (SJT)", level: "Sulit",
        soal: `Kerabat dekat Anda meminta Anda menggunakan akun media sosial pribadi untuk membagikan kampanye dukungan kepada salah satu kandidat politik pada masa pemilihan. Sebagai pegawai ${unit}, sikap Anda adalah...`,
        opsi: [
          "Menolak secara santun dengan menjelaskan kewajiban netralitas ASN sesuai UU No. 20 Tahun 2023 beserta risikonya bagi karier dan kepercayaan publik",
          "Menolak permintaan tersebut tanpa berdebat panjang demi menjaga hubungan keluarga",
          "Memilih tidak menanggapi pesan kampanye tersebut selama masa pemilihan berlangsung",
          "Membagikannya secara terbatas kepada teman dekat saja",
          "Ikut menyukai unggahan kampanye tersebut menggunakan akun kedua"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Netralitas ASN mutlak — berlaku baik di akun publik maupun akun pribadi.",
        pembahasan: "Penolakan tegas, santun, dan edukatif mencerminkan profesionalisme serta kepatuhan hukum ASN."
      },
      {
        aspek: "Profesionalisme", topik: "Koreksi Diri atas Kesalahan Minor (SJT)", level: "Sedang",
        soal: `Dua jam setelah mengirim rekapitulasi mingguan di ${unit}, Anda menemukan satu angka subkategori tertukar baris meskipun total akhirnya tetap benar. Langkah terbaik Anda adalah...`,
        opsi: [
          "Segera mengirimkan versi revisi resmi beserta ringkasan transparan bagian yang diperbaiki, permohonan maaf singkat, dan memperbarui daftar cek pribadi agar tidak terulang",
          "Mengabarkan kekeliruan kepada atasan/sekretaris lebih dulu sebelum mengirimkan revisi pada hari yang sama",
          "Mengirimkan berkas perbaikan dengan catatan bahwa angka total keseluruhan tidak berubah",
          "Mencatat koreksi untuk disampaikan pada rapat evaluasi mingguan berikutnya",
          "Membiarkannya karena angka total akhirnya sudah benar"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Akuntabilitas = akui segera + revisi transparan + pencegahan sistemik.",
        pembahasan: "Transparansi koreksi menjaga kualitas keputusan pimpinan dan kredibilitas pribadi."
      },
      // 6. Anti Radikalisme (4)
      {
        aspek: "Anti Radikalisme", topik: "Deteksi Intoleransi di Grup Pegawai (SJT)", level: "Sulit",
        soal: `Di grup percakapan informal pegawai ${unit}, seorang rekan membagikan tautan artikel yang merendahkan kelompok agama lain dan mempertanyakan relevansi Pancasila sebagai dasar negara. Langkah paling tepat Anda adalah...`,
        opsi: [
          "Mengingatkan secara santun dan objektif agar menjaga persatuan serta netralitas ASN, meluruskan fakta dengan rujukan resmi, dan melaporkan melalui saluran pembinaan kepegawaian bila berulang",
          "Menghubungi rekan pengirim secara pribadi untuk menyarankan agar konten tersebut dihapus dan berdiskusi secara sejuk",
          "Meminta admin grup mengingatkan seluruh anggota tentang etika komunikasi ASN",
          "Langsung meninggalkan grup tanpa memberikan respons apa pun",
          "Membalas dengan komentar emosional di hadapan seluruh anggota grup"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "TKP Anti Radikalisme poin 5: tegas menolak intoleransi + komunikasi bermartabat + jalur pembinaan resmi.",
        pembahasan: "Pilihan bernilai 5 mencegah penyebaran paham intoleran secara tertib, edukatif, dan sesuai tata kelola ASN."
      },
      {
        aspek: "Anti Radikalisme", topik: "Waspada Ajakan Organisasi Terlarang (SJT)", level: "Sulit",
        soal: `Seorang kenalan baru mengajak Anda menghadiri kajian tertutup yang secara tersirat menolak sistem pemerintahan konstitusional dan melarang menghormati bendera negara. Sikap Anda adalah...`,
        opsi: [
          "Menolak tegas dengan sopan, menjauhi forum tersebut, serta melaporkan indikasi penyebaran paham bertentangan dengan Pancasila kepada unit berwenang sesuai prosedur",
          "Menolak dengan santun serta menegaskan komitmen Anda terhadap Pancasila dan NKRI",
          "Menolak hadir dengan alasan kesibukan pekerjaan tanpa menindaklanjuti",
          "Menanyakan lebih lanjut kepada rekan lain untuk memastikan kebenaran ajarannya",
          "Datang sekali saja karena merasa penasaran dengan isinya"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Ketahanan ideologis pribadi + kewaspadaan dini + lapor berjenjang = skor 5.",
        pembahasan: "Skor 5 melindungi diri sekaligus ekosistem instansi dari infiltrasi paham radikal."
      },
      {
        aspek: "Anti Radikalisme", topik: "Klarifikasi Hoaks Kebijakan Pemecah Belah (SJT)", level: "Sedang",
        soal: `Beredar potongan video menyesatkan di grup alumni mengenai kebijakan ${unit} yang memicu narasi kebencian antarwarga. Respons terbaik Anda sebagai ASN adalah...`,
        opsi: [
          "Meluruskan di grup secara tenang dan santun menggunakan tautan rujukan resmi terverifikasi, serta mengajak anggota mengutamakan persatuan dan tabayun",
          "Membagikan infografis klarifikasi resmi tanpa menyinggung langsung pengirim video",
          "Menghubungi pengirim secara pribadi untuk menjelaskan fakta yang sebenarnya",
          "Meminta admin grup menyaring berita yang berpotensi memicu provokasi",
          "Membiarkannya beredar karena merasa bukan urusan kantor"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Luruskan misinformasi di ruang yang sama tempat berita keliru beredar, dengan nada sejuk berbasis data.",
        pembahasan: "Klarifikasi berbasis rujukan resmi mencegah pembaca diam (silent readers) ikut terprovokasi."
      },
      {
        aspek: "Anti Radikalisme", topik: "Menjaga Empat Konsensus Kebangsaan (SJT)", level: "Sulit",
        soal: `Dalam sebuah diskusi internal ${unit}, seorang pegawai baru berpendapat bahwa nilai-nilai kearifan lokal dan Bhinneka Tunggal Ika menghambat penyeragaman aturan kerja. Tanggapan terbaik Anda adalah...`,
        opsi: [
          "Menjelaskan secara argumentatif dan ramah bahwa Bhinneka Tunggal Ika justru menjadi kekuatan persatuan nasional, sementara standar pelayanan tetap seragam dan adil bagi semua",
          "Menyarankan pegawai baru tersebut mengikuti pembekalan wawasan kebangsaan yang diselenggarakan BPSDM",
          "Berbagi pengalaman positif bekerja dengan tim lintas budaya di unit sebelumnya",
          "Menghormati pendapatnya tanpa menjelaskan keterkaitan dengan konsensus dasar bernegara",
          "Menyatakan bahwa ia keliru dengan nada tinggi di hadapan rekan kerja lain"
        ], skorOpsi: [5, 4, 3, 2, 1],
        tips: "Edukasi argumentatif, merangkul, dan menjaga marwah empat konsensus = skor 5.",
        pembahasan: "Skor 5 membangun pemahaman ideologis yang sehat melalui dialog rasional dan bermartabat."
      }
    ];
    const t = this.pick(templates);
    return {
      id: this.uid("GEN-TKP"),
      subtes: "TKP",
      aspek: t.aspek,
      topik: t.topik,
      kesulitan: t.level,
      tracks: [trackContext === "CPNS" ? "CPNS" : "STAN", trackContext === "CPNS" ? "STAN" : "CPNS"],
      isBaru2026: !!t.isBaru2026,
      docRefIds: t.isBaru2026 ? ["DOC-UU-PDP-2022", "DOC-KEPMEN-674-2026"] : ["DOC-UU-ASN-2023"],
      ieeeRefNos: t.isBaru2026 ? [213, 200] : [202, 200],
      soal: t.soal,
      opsi: t.opsi,
      kunci: 0,
      skorOpsi: t.skorOpsi,
      tips: t.tips,
      pembahasan: t.pembahasan,
      sumberReferensi: "Kisi-Kisi Resmi TKP PermenPAN-RB & KepmenPAN-RB 2026",
      isGenerated: true
    };
  }

  /* ===================== D. GENERATOR TPA & TBI (SELEKSI LANJUTAN I) ===================== */
  static generateTpa() {
    const id = this.uid("GEN-TPA");
    const mode = this.randInt(1, 3);
    if (mode === 1) {
      // Aljabar x + 1/x = k -> x^2 + 1/x^2
      const k = this.randInt(3, 12);
      const ans = k * k - 2;
      const opsi = this.uniqueOptions(ans, () => ans + this.pick([-4, -2, 2, 4, 6]));
      return {
        id, subtes: "TPA", aspek: "TPA Kuantitatif - Aljabar", topik: "Identitas Kuadrat Resiprokal (Generator)",
        kesulitan: "Sulit",
        soal: `Jika x + 1/x = ${k}, maka nilai dari x² + 1/x² adalah...`,
        opsi, kunci: 0,
        tips: `Gunakan rumus cepat: jika x + 1/x = k, maka x² + 1/x² = k² - 2.`,
        pembahasan: `(x + 1/x)² = ${k}² => x² + 2 + 1/x² = ${k * k} => x² + 1/x² = ${k * k} - 2 = ${ans}.`,
        sumberReferensi: "Blueprint TPA Seleksi Lanjutan I PKN STAN (PENG-2/PP/2026)", isGenerated: true
      };
    } else if (mode === 2) {
      // Perubahan luas persegi/lingkaran
      const p = this.pick([10, 20, 30, 40, 50]);
      const ans = Math.round(((1 + p / 100) ** 2 - 1) * 100);
      const opsi = this.uniqueOptions(`${ans}%`, () => `${ans + this.pick([-12, -8, -4, 4, 8, 10])}%`);
      return {
        id, subtes: "TPA", aspek: "TPA Kuantitatif - Geometri", topik: "Persentase Perubahan Luas (Generator)",
        kesulitan: "Sedang",
        soal: `Jika jari-jari sebuah lingkaran diperpanjang sebesar ${p}%, maka luas lingkaran tersebut bertambah sebesar...`,
        opsi, kunci: 0,
        tips: `Rumus cepat perubahan luas: 2p + (p² / 100)%.`,
        pembahasan: `Luas baru = (1 + ${p / 100})² × L = ${(1 + p / 100) ** 2} × L, sehingga bertambah ${ans}%.`,
        sumberReferensi: "Blueprint TPA Seleksi Lanjutan I PKN STAN (PENG-2/PP/2026)", isGenerated: true
      };
    } else {
      // Kecepatan rata-rata pulang pergi (harmonik)
      const pairs = [[60, 40, 48], [30, 60, 40], [45, 90, 60], [40, 120, 60], [20, 30, 24]];
      const [v1, v2, ans] = this.pick(pairs);
      const opsi = this.uniqueOptions(`${ans} km/jam`, () => `${ans + this.pick([-6, -3, 2, 4, 6])} km/jam`);
      return {
        id, subtes: "TPA", aspek: "TPA Kuantitatif - Perbandingan", topik: "Rata-Rata Harmonik Kecepatan (Generator)",
        kesulitan: "Sulit",
        soal: `Seorang auditor menempuh perjalanan berangkat menuju kantor cabang dengan kecepatan ${v1} km/jam, lalu pulang melalui rute yang sama dengan kecepatan ${v2} km/jam. Kecepatan rata-rata seluruh perjalanan pulang-pergi tersebut adalah...`,
        opsi, kunci: 0,
        tips: "Untuk jarak berangkat dan pulang sama, gunakan rumus harmonik: (2 × v1 × v2) / (v1 + v2).",
        pembahasan: `v_rata = (2 × ${v1} × ${v2}) / (${v1} + ${v2}) = ${2 * v1 * v2} / ${v1 + v2} = ${ans} km/jam.`,
        sumberReferensi: "Blueprint TPA Seleksi Lanjutan I PKN STAN (PENG-2/PP/2026)", isGenerated: true
      };
    }
  }

  static generateTbi() {
    const id = this.uid("GEN-TBI");
    const bank = [
      {
        aspek: "TBI - Structure", topik: "Conditional Type 3 Inversion (Generator)", level: "Sulit",
        soal: "Had the Ministry of Finance issued the green sukuk earlier, the infrastructure project ______ ahead of schedule.",
        opsi: ["would have been completed", "will be completed", "would be completed", "had been completed", "was completed"],
        tips: "'Had + S + V3' = Conditional Type 3 -> main clause wajib 'would have + V3 / would have been + V3'.",
        pembahasan: "Inversi Conditional Type 3 berpasangan dengan modal perfect pasif 'would have been completed'."
      },
      {
        aspek: "TBI - Structure", topik: "Subjunctive Mood (Generator)", level: "Sulit",
        soal: "The Inspectorate General insisted that every regional treasury office ______ its quarterly reconciliation report transparently.",
        opsi: ["submit", "submits", "submitted", "is submitting", "has submitted"],
        tips: "Setelah kata kerja 'insist/recommend/demand + that', selalu gunakan bare infinitive (V1 murni tanpa -s/-ed).",
        pembahasan: "Konstruksi subjunctive setelah 'insisted that' menuntut bare infinitive 'submit'."
      },
      {
        aspek: "TBI - Structure", topik: "Negative Inversion (Generator)", level: "Sulit",
        soal: "Rarely ______ such a rapid recovery in domestic tax compliance following a digital reform.",
        opsi: ["have economists observed", "economists have observed", "economists observed", "did economists observed", "has economists observed"],
        tips: "Adverb negatif di awal kalimat ('Rarely', 'Seldom', 'Never', 'Not only') memicu inversi: Auxiliary + Subject + Verb.",
        pembahasan: "'Rarely' di awal kalimat mewajibkan pola inversi dengan subjek jamak 'economists': 'have economists observed'."
      },
      {
        aspek: "TBI - Structure", topik: "Subject-Verb Agreement (Generator)", level: "Mudah",
        soal: "The collection of audited balance sheets and tax invoices ______ stored securely in the central archive.",
        opsi: ["is", "are", "were", "have been", "be"],
        tips: "Fokus pada inti subjek sebelum preposisi 'of': 'The collection' (tunggal) -> gunakan 'is'.",
        pembahasan: "Inti subjek adalah 'The collection' (singular), sehingga kata kerja bantu yang tepat adalah 'is'."
      }
    ];
    const b = this.pick(bank);
    return {
      id, subtes: "TBI", aspek: b.aspek, topik: b.topik, kesulitan: b.level,
      soal: b.soal, opsi: b.opsi, kunci: 0, tips: b.tips, pembahasan: b.pembahasan,
      sumberReferensi: "Blueprint TBI Seleksi Lanjutan I PKN STAN (PENG-2/PP/2026)", isGenerated: true
    };
  }

  static generateBySubtes(subtes = "TIU", count = 10, trackContext = "STAN") {
    const map = {
      TWK: [() => this.generateTwkPilarNegara(), () => this.generateTwkBahasaNegara(), () => this.generateTwkIntegritasBela()],
      TIU: [
        () => this.generateTiuAnalogi(),
        () => this.generateSilogisme(),
        () => this.generateTiuAnalitis(),
        () => this.generateTiuPenalaranInduktif(),
        () => this.generateAljabar(),
        () => this.generateDeret(),
        () => this.generatePerbandingan(),
        () => this.generateTiuPerbandingan3Data(),
        () => this.generateSoalCerita(),
        () => this.generateFiguralSvg(),
        () => this.generateTiuMatriks3x3Svg()
      ],
      TKP: [() => this.generateTkpScenario(trackContext)],
      TPA: [() => this.generateTpa()],
      TBI: [() => this.generateTbi()],
      BARU_2026: [
        () => this.generateTiuPenalaranInduktif(),
        () => this.generateTiuPerbandingan3Data(),
        () => this.generateTiuMatriks3x3Svg(),
        () => this.generateTkpScenario(trackContext)
      ]
    };
    const gens = subtes === "ALL"
      ? [...map.TWK, ...map.TIU, ...map.TKP, ...map.TPA, ...map.TBI]
      : (map[subtes] || map.TIU);
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(gens[i % gens.length]());
    }
    return out;
  }

  static generateBatch(count = 10, trackContext = "STAN") {
    return this.generateBySubtes("TIU", count, trackContext);
  }
}



