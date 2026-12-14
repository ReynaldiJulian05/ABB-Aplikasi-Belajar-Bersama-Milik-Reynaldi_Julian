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
      { baku: "risiko", salah: "resiko" },
      { baku: "teknis", salah: "tehnis" },
      { baku: "analisis", salah: "analisa" },
      { baku: "praktik", salah: "praktek" },
      { baku: "sistem", salah: "sistim" },
      { baku: "kuitansi", salah: "kwitansi" },
      { baku: "izin", salah: "ijin" },
      { baku: "jadwal", salah: "jadual" },
      { baku: "standar", salah: "standart" },
      { baku: "antarkementerian", salah: "antar kementerian" },
      { baku: "bertanggung jawab", salah: "bertanggungjawab" },
      { baku: "objektif", salah: "obyektif" },
      { baku: "kualitas", salah: "kwalitas" },
      { baku: "hierarki", salah: "hirarki" },
      { baku: "nasihat", salah: "nasehat" }
    ];
    const picked = this.shuffle(bakuPairs).slice(0, 5);
    const target = picked[0];
    const wrongs = picked.slice(1);
    const mode = this.randInt(1, 2);

    if (mode === 1) {
      return {
        id: this.uid("GEN-TWK-BHS"),
        subtes: "TWK", aspek: "Bahasa Negara", topik: "Kata Baku Sesuai KBBI VI & EYD V (Generator)", kesulitan: "Mudah",
        soal: `Manakah pasangan atau bentuk kata berikut yang seluruh penulisannya BAKU sesuai Kamus Besar Bahasa Indonesia (KBBI VI) dan EYD Edisi V?`,
        opsi: [
          `${target.baku} dan ${wrongs[0].baku}`,
          `${target.salah} dan ${wrongs[0].baku}`,
          `${wrongs[1].salah} dan ${wrongs[2].baku}`,
          `${wrongs[2].baku} dan ${wrongs[3].salah}`,
          `${target.salah} dan ${wrongs[1].salah}`
        ],
        kunci: 0,
        tips: "Periksa satu per satu kata serapan/gabungan. Jika satu kata saja tidak baku (misal 'resiko', 'analisa', 'sistim', 'praktek'), langsung eliminasi opsinya.",
        pembahasan: `Bentuk baku sesuai KBBI VI & EYD V adalah "${target.baku}" (bukan "${target.salah}") dan "${wrongs[0].baku}" (bukan "${wrongs[0].salah}").`,
        sumberReferensi: "EYD Edisi V & KBBI VI, Badan Pengembangan dan Pembinaan Bahasa",
        isGenerated: true
      };
    } else {
      const subjek = this.pick(["Pemeriksa pajak", "Auditor internal", "Bendahara pengeluaran", "Analis anggaran"]);
      return {
        id: this.uid("GEN-TWK-BHS"),
        subtes: "TWK", aspek: "Bahasa Negara", topik: "Penerapan EYD V dalam Kalimat Dinas (Generator)", kesulitan: "Sedang",
        soal: `Perhatikan lima kalimat laporan kedinasan berikut. Kalimat yang seluruh penulisan katanya telah baku sesuai EYD Edisi V adalah...`,
        opsi: [
          `${subjek} menyusun laporan ${target.baku} secara menyeluruh sesuai ketentuan.`,
          `${subjek} mengevaluasi ${wrongs[0].salah} anggaran pada akhir triwulan.`,
          `Seluruh pegawai wajib menerapkan ${wrongs[1].salah} pengendalian intern.`,
          `Dokumen ${wrongs[2].salah} tersebut telah diverifikasi oleh kepala seksi.`,
          `Koordinasi ${wrongs[3].salah} berjalan efektif sepanjang tahun anggaran.`
        ],
        kunci: 0,
        tips: "Cari kata tidak baku yang disisipkan pada 4 opsi pengecoh.",
        pembahasan: `Hanya opsi dengan kata "${target.baku}" yang seluruh ejaannya baku. Keempat opsi lainnya memuat bentuk tidak baku: "${wrongs[0].salah}", "${wrongs[1].salah}", "${wrongs[2].salah}", dan "${wrongs[3].salah}".`,
        sumberReferensi: "EYD Edisi V & KBBI VI, Badan Bahasa",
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
        const dotColor = i === oddIdx ? "#dc2626" : "#0f172a";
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

  /* ===================== C. GENERATOR TKP (6 ASPEK RESMI) ===================== */
  static generateTkpScenario() {
    const unit = this.pick(["KPP Pratama (Pajak)", "KPPN (Perbendaharaan)", "KPPBC (Bea Cukai)", "KPKNL (Kekayaan Negara)"]);
    const templates = [
      {
        aspek: "Pelayanan Publik",
        topik: "Aksesibilitas & Kecepatan Layanan (Generator)",
        level: "Sedang",
        soal: `Anda bertugas di loket layanan ${unit}. Saat antrean ramai, seorang penyandang disabilitas datang sendiri untuk mengurus dokumen perizinan dan tampak kesulitan menjangkau meja formulir standar. Sikap terbaik Anda adalah...`,
        opsi: [
          "Segera menyambut dengan ramah, mengarahkannya ke jalur/kursi prioritas, dan membantunya melengkapi formulir sesuai prosedur tanpa mengganggu antrean umum",
          "Meminta petugas keamanan menyuruhnya menunggu hingga antrean reguler sepi di sore hari",
          "Memberikan formulir dari balik meja dan memintanya mengisi sendiri semampunya",
          "Mendahulukannya di loket reguler secara sepihak tanpa memberi penjelasan kepada antrean lain",
          "Menyarankannya pulang dan meminta anggota keluarga mewakilinya besok hari"
        ],
        skorOpsi: [5, 2, 1, 4, 3],
        tips: "Pelayanan publik poin 5 = ramah + jalur prioritas kelompok rentan + tetap tertib SOP.",
        pembahasan: "Opsi bernilai 5 memadukan pelayanan inklusif bagi kelompok rentan dengan tata kelola antrean yang profesional."
      },
      {
        aspek: "Teknologi Informasi dan Komunikasi",
        topik: "Adaptasi Sistem Digital & Keamanan Data (Generator)",
        level: "Sedang",
        soal: `Unit ${unit} tempat Anda bekerja baru menerapkan sistem pelaporan elektronik terintegrasi. Seorang rekan senior kesulitan mengunggah lampiran dan meminta Anda mengerjakannya menggunakan akun miliknya dengan menyerahkan kata sandinya. Tindakan Anda adalah...`,
        opsi: [
          "Menolak menerima kata sandinya demi keamanan informasi, lalu mendampinginya langkah demi langkah agar ia dapat mengunggah sendiri menggunakan akunnya",
          "Menerima kata sandinya sekali ini saja agar laporan cepat selesai sebelum tenggat waktu",
          "Menolak membantunya sama sekali karena penguasaan sistem digital adalah tanggung jawab pribadi",
          "Menyuruhnya meminta bantuan staf magang untuk mengetikkan datanya",
          "Menyarankannya tetap menyerahkan berkas cetak manual kepada atasan"
        ],
        skorOpsi: [5, 2, 1, 3, 4],
        tips: "Kunci TKP TIK: jaga keamanan kredensial (jangan pakai password orang lain) + berdayakan/ajari rekan secara aktif.",
        pembahasan: "Opsi bernilai 5 menjaga prinsip keamanan informasi SPBE sekaligus meningkatkan literasi digital rekan kerja."
      },
      {
        aspek: "Anti Radikalisme",
        topik: "Deteksi & Pencegahan Intoleransi di Instansi (Generator)",
        level: "Sulit",
        soal: `Di grup percakapan informal pegawai ${unit}, seorang rekan membagikan tautan artikel yang merendahkan kelompok agama lain dan mempertanyakan relevansi Pancasila sebagai dasar negara. Langkah paling tepat yang Anda lakukan adalah...`,
        opsi: [
          "Mengingatkan secara santun dan objektif agar menjaga persatuan serta netralitas ASN, meminta konten dihapus, dan melaporkannya melalui saluran pembinaan kepegawaian resmi",
          "Langsung meninggalkan grup tanpa memberikan respons agar tidak ikut terseret",
          "Membalas dengan komentar emosional dan kata-kata kasar di hadapan seluruh anggota grup",
          "Membiarkannya karena menganggap hal tersebut merupakan hak kebebasan berpendapat di grup informal",
          "Meneruskan artikel tersebut ke grup lain untuk menanyakan tanggapan rekan di unit berbeda"
        ],
        skorOpsi: [5, 3, 2, 4, 1],
        tips: "TKP Anti Radikalisme poin 5: tegas menolak intoleransi + komunikasi bermartabat + lapor jalur resmi.",
        pembahasan: "Opsi bernilai 5 mencegah penyebaran paham intoleran/radikal secara tertib, edukatif, dan sesuai mekanisme pembinaan ASN."
      },
      {
        aspek: "Profesionalisme",
        topik: "Akuntabilitas & Ketelitian Anggaran (Generator)",
        level: "Sedang",
        soal: `Menjelang batas akhir pengiriman laporan keuangan ${unit}, Anda menemukan selisih pencatatan kecil pada satu pos belanja yang belum terverifikasi bukti pendukungnya. Rekan Anda menyarankan agar laporan langsung dikirim saja supaya tidak terlambat. Sikap Anda adalah...`,
        opsi: [
          "Segera menelusuri bukti pendukung dan memperbaiki selisih tersebut secara teliti sebelum dikirim, serta melapor ke atasan bila butuh tambahan waktu singkat",
          "Langsung mengirim laporan apa adanya agar unit mendapat predikat tepat waktu",
          "Menyesuaikan angka secara manual tanpa bukti fisik supaya neraca terlihat seimbang",
          "Menyerahkan keputusan sepenuhnya kepada rekan tersebut agar Anda tidak menanggung risiko",
          "Menunda pengiriman hingga minggu depan tanpa memberitahukan atasan"
        ],
        skorOpsi: [5, 2, 1, 3, 4],
        tips: "Profesionalisme pengelola keuangan negara: akurasi dan akuntabilitas berbasis bukti tidak boleh dikompromikan.",
        pembahasan: "Opsi bernilai 5 menjamin validitas laporan keuangan negara dan komunikasi transparan kepada pimpinan."
      }
    ];
    const t = this.pick(templates);
    return {
      id: this.uid("GEN-TKP"),
      subtes: "TKP", aspek: t.aspek, topik: t.topik, kesulitan: t.level,
      soal: t.soal, opsi: t.opsi, kunci: 0, skorOpsi: t.skorOpsi,
      tips: t.tips, pembahasan: t.pembahasan,
      sumberReferensi: "Kisi-Kisi Resmi TKP PermenPAN-RB No. 13 Tahun 2026",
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

  static generateBySubtes(subtes = "TIU", count = 10) {
    const map = {
      TWK: [() => this.generateTwkPilarNegara(), () => this.generateTwkBahasaNegara(), () => this.generateTwkIntegritasBela()],
      TIU: [() => this.generateTiuAnalogi(), () => this.generateSilogisme(), () => this.generateTiuAnalitis(), () => this.generateAljabar(), () => this.generateDeret(), () => this.generatePerbandingan(), () => this.generateSoalCerita(), () => this.generateFiguralSvg()],
      TKP: [() => this.generateTkpScenario()],
      TPA: [() => this.generateTpa()],
      TBI: [() => this.generateTbi()]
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

  static generateBatch(count = 10) {
    return this.generateBySubtes("TIU", count);
  }
}



