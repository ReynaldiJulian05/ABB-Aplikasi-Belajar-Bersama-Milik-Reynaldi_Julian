/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/05-gen-snbt.js */
/* ============================================================================
   MESIN GENERATOR SOAL ALGORITMIK UTBK-SNBT (7 SUBTES RESMI SNPMB — 100% OFFLINE)
   ============================================================================ */
class SnbtQuestionGenerator {
  static randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  static pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  static shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  static uid(prefix) { return `${prefix}-${Date.now()}-${this.randInt(1000, 9999)}`; }
  static uniqueOptions(correctVal, genFn, fmt = (v) => String(v)) {
    const set = new Set([fmt(correctVal)]);
    let guard = 0;
    while (set.size < 5 && guard < 100) {
      const cand = fmt(genFn());
      if (cand !== fmt(correctVal)) set.add(cand);
      guard++;
    }
    let step = 1;
    while (set.size < 5) { set.add(fmt(Number(correctVal) + step * 3)); step++; }
    return Array.from(set);
  }

  // 1. PU: Penalaran Umum (Pola Deret Bertingkat & Perbandingan Harga Satuan)
  static generatePU() {
    if (Math.random() < 0.5) {
      const start = this.randInt(3, 18);
      const d1 = this.randInt(2, 6);
      const inc = this.randInt(2, 4);
      const seq = [start];
      let d = d1;
      for (let i = 0; i < 5; i++) { seq.push(seq[seq.length - 1] + d); d += inc; }
      const ans = seq[5];
      return {
        id: this.uid("GEN-SNBT-PU"), subtes: "PU", aspek: "Penalaran Kuantitatif (PU)",
        topik: "Pola Barisan Bertingkat (Generator SNBT)", kesulitan: "Sedang",
        soal: `Perhatikan pola barisan bilangan berikut: ${seq.slice(0, 5).join(", ")}, ... Bilangan yang tepat untuk melanjutkan pola tersebut adalah...`,
        opsi: this.uniqueOptions(ans, () => ans + this.pick([-4, -2, 2, 4, 6])),
        kunci: 0,
        tips: `Hitung selisih antarsuku: +${d1}, +${d1 + inc}, +${d1 + 2 * inc}, +${d1 + 3 * inc} (selalu bertambah +${inc}).`,
        pembahasan: `Selisih suku bertambah tetap +${inc}, sehingga suku ke-6 adalah ${seq[4]} + ${d1 + 4 * inc} = ${ans}.`,
        sumberReferensi: "BPPP Kemendikbudristek — Kerangka Asesmen UTBK-SNBT (PU)",
        isGenerated: true
      };
    } else {
      const pA = this.pick([6500, 7000, 7500, 8000]);
      const pB = pA - 500;
      const pC = pA + 500;
      const qA = 4, qB = 5, qC = 3;
      return {
        id: this.uid("GEN-SNBT-PU"), subtes: "PU", aspek: "Penalaran Kuantitatif (PU)",
        topik: "Evaluasi Efisiensi Harga Satuan (Generator SNBT)", kesulitan: "Mudah",
        soal: `Toko A menjual ${qA} buku tulis seharga Rp${(pA * qA).toLocaleString("id-ID")},00. Toko B menjual ${qB} buku tulis yang sama seharga Rp${(pB * qB).toLocaleString("id-ID")},00. Toko C menjual ${qC} buku tulis yang sama seharga Rp${(pC * qC).toLocaleString("id-ID")},00. Simpulan yang paling tepat adalah...`,
        opsi: [
          "Toko B menawarkan harga satuan paling murah dibandingkan Toko A dan Toko C",
          "Toko A menawarkan harga satuan lebih murah daripada Toko B",
          "Toko C menawarkan harga satuan paling murah di antara ketiganya",
          "Harga satuan di Toko A dan Toko B sama besar",
          "Selisih harga satuan Toko C dan Toko B adalah Rp2.000,00"
        ],
        kunci: 0,
        tips: "Bagi total harga dengan jumlah barang di tiap toko untuk mendapatkan harga per 1 buku.",
        pembahasan: `Harga satuan: Toko A = Rp${pA.toLocaleString("id-ID")}, Toko B = Rp${pB.toLocaleString("id-ID")}, Toko C = Rp${pC.toLocaleString("id-ID")}. Jadi Toko B paling murah.`,
        sumberReferensi: "Tim Master Eduka — Top Modul & Bank Soal HOTS UTBK-SNBT",
        isGenerated: true
      };
    }
  }

  // 2. PPU: Pengetahuan & Pemahaman Umum (Bahasa Hipotetis / Sandi)
  static generatePPU() {
    const nouns = this.shuffle([["mora", "buku"], ["sora", "baju"], ["nala", "meja"], ["tika", "tas"]]).slice(0, 2);
    const adjs = this.shuffle([["teli", "baru"], ["kani", "tebal"], ["rivo", "besar"], ["zema", "biru"]]).slice(0, 2);
    const [[wN1, mN1], [wN2, mN2]] = nouns;
    const [[wA1, mA1], [wA2, mA2]] = adjs;
    const ans = `${wN2} ${wA2}`;
    const distractors = [`${wA2} ${wN2}`, `${wA1} ${wA2}`, `${wN1} ${wN2}`, `${wA2} ${wN1}`];
    return {
      id: this.uid("GEN-SNBT-PPU"), subtes: "PPU", aspek: "Bahasa Hipotetis / Sandi",
      topik: "Struktur Frasa Bahasa Buatan (Generator SNBT)", kesulitan: "Sulit",
      soal: `Dalam suatu bahasa buatan: '${wN1} ${wA1}' berarti '${mN1} ${mA1}', '${wN2} ${wA1}' berarti '${mN2} ${mA1}', dan '${wN1} ${wA2}' berarti '${mN1} ${mA2}'. Bagaimana cara menyatakan '${mN2} ${mA2}' dalam bahasa buatan tersebut?`,
      opsi: [ans, ...distractors],
      kunci: 0,
      tips: `Bandingkan dua frasa yang memiliki arti sama: '${wA1}' = ${mA1}, '${wN1}' = ${mN1}, '${wN2}' = ${mN2}, '${wA2}' = ${mA2} dengan urutan Benda + Sifat.`,
      pembahasan: `Dari perbandingan frasa diperoleh struktur D-M (Benda + Sifat): ${wN2} (${mN2}) + ${wA2} (${mA2}) = '${ans}'.`,
      sumberReferensi: "Tim Edu Penguin — Kompas & Master Strategi Lulus UTBK-SNBT",
      isGenerated: true
    };
  }

  // 3. PBM: Pemahaman Bacaan & Menulis (Kaidah EYD Edisi V & KBBI VI)
  static generatePBM() {
    const pairs = [
      { baku: "pascasarjana", salah: "pasca sarjana" },
      { baku: "antardisiplin", salah: "antar disiplin" },
      { baku: "hierarki", salah: "hirarki" },
      { baku: "miliar", salah: "milyar" },
      { baku: "hipotesis", salah: "hipotesa" },
      { baku: "autentik", salah: "otentik" },
      { baku: "apotek", salah: "apotik" },
      { baku: "atlet", salah: "atlit" },
      { baku: "risiko", salah: "resiko" },
      { baku: "analisis", salah: "analisa" }
    ];
    const p = this.shuffle(pairs).slice(0, 5);
    return {
      id: this.uid("GEN-SNBT-PBM"), subtes: "PBM", aspek: "Kaidah EYD Edisi V",
      topik: "Ketepatan Kata Baku & Bentuk Terikat (Generator SNBT)", kesulitan: "Sedang",
      soal: "Manakah pasangan kata berikut yang KEDUANYA ditulis secara BAKU sesuai kaidah EYD Edisi V dan KBBI VI?",
      opsi: [
        `${p[0].baku} dan ${p[1].baku}`,
        `${p[0].salah} dan ${p[1].baku}`,
        `${p[2].salah} dan ${p[3].baku}`,
        `${p[3].baku} dan ${p[4].salah}`,
        `${p[0].salah} dan ${p[2].salah}`
      ],
      kunci: 0,
      tips: "Periksa setiap kata serapan dan bentuk terikat (pasca-, antar- ditulis serangkai; hierarki, miliar, hipotesis, autentik).",
      pembahasan: `Sesuai KBBI VI dan EYD V, bentuk baku yang tepat adalah "${p[0].baku}" (bukan "${p[0].salah}") dan "${p[1].baku}" (bukan "${p[1].salah}").`,
      sumberReferensi: "Badan Bahasa — EYD Edisi V & KBBI VI Daring",
      isGenerated: true
    };
  }

  // 4. PK: Pengetahuan Kuantitatif (Fungsi Komposisi & Transformasi Statistika)
  static generatePK() {
    if (Math.random() < 0.5) {
      const m = this.randInt(2, 4);
      const c = this.randInt(1, 5);
      const x0 = this.randInt(2, 6);
      const fx0 = m * x0 - c;
      const ans = fx0 * fx0 + 1;
      return {
        id: this.uid("GEN-SNBT-PK"), subtes: "PK", aspek: "Aljabar & Fungsi",
        topik: "Fungsi Komposisi (Generator SNBT)", kesulitan: "Sedang",
        soal: `Diketahui fungsi f(x) = ${m}x - ${c} dan g(x) = x² + 1. Nilai dari (g ∘ f)(${x0}) adalah...`,
        opsi: this.uniqueOptions(ans, () => ans + this.pick([-6, -3, 3, 6, 9])),
        kunci: 0,
        tips: `Hitung f(${x0}) terlebih dahulu, lalu substitusikan hasilnya ke dalam g(x) = x² + 1.`,
        pembahasan: `f(${x0}) = ${m}(${x0}) - ${c} = ${fx0}. Maka g(f(${x0})) = (${fx0})² + 1 = ${ans}.`,
        sumberReferensi: "Kemendikbudristek — Buku Teks Matematika SMA Kurikulum Merdeka",
        isGenerated: true
      };
    } else {
      const mean = this.randInt(25, 50);
      const range = this.randInt(8, 16);
      const k = this.randInt(2, 4);
      const sub = this.randInt(3, 9);
      const newMean = mean * k - sub;
      const newRange = range * k;
      const ans = `${newMean} dan ${newRange}`;
      const distractors = [
        `${newMean} dan ${newRange - sub}`,
        `${mean * k} dan ${newRange}`,
        `${mean * k} dan ${newRange - sub}`,
        `${newMean - 2} dan ${newRange + 2}`
      ];
      return {
        id: this.uid("GEN-SNBT-PK"), subtes: "PK", aspek: "Statistika",
        topik: "Transformasi Data Rata-Rata & Jangkauan (Generator SNBT)", kesulitan: "Sulit",
        soal: `Suatu data memiliki rata-rata ${mean} dan jangkauan ${range}. Jika setiap nilai data dikalikan ${k} kemudian dikurangi ${sub}, maka rata-rata dan jangkauan data yang baru berturut-turut adalah...`,
        opsi: [ans, ...distractors],
        kunci: 0,
        tips: "Rata-rata berubah terhadap perkalian & pengurangan; jangkauan HANYA berubah terhadap perkalian!",
        pembahasan: `Rata-rata baru = ${k}(${mean}) - ${sub} = ${newMean}. Jangkauan baru = ${k}(${range}) = ${newRange}.`,
        sumberReferensi: "BPPP Kemendikbudristek — Kerangka Asesmen UTBK-SNBT (PK)",
        isGenerated: true
      };
    }
  }

  // 5. LBI: Literasi dalam Bahasa Indonesia (Evaluasi Data & Fakta vs Opini)
  static generateLBI() {
    const pct1 = this.randInt(35, 65);
    const pct2 = this.randInt(10, 25);
    const topik = this.pick(["pembayaran digital QRIS", "literasi membaca buku nonfiksi", "penggunaan transportasi publik"]);
    return {
      id: this.uid("GEN-SNBT-LBI"), subtes: "LBI", aspek: "Evaluasi Teks Informasi",
      topik: "Inferensi & Evaluasi Fakta Teks (Generator SNBT)", kesulitan: "Sedang",
      soal: `Bacalah kutipan laporan berikut: 'Survei nasional menunjukkan bahwa tingkat adopsi ${topik} pada kelompok usia muda meningkat hingga ${pct1}% dalam dua tahun terakhir. Namun, tingkat pemahaman pengguna terhadap aspek keamanan dan pengelolaan risikonya baru mencapai ${pct2}%.' Simpulan paling tepat yang didukung oleh teks tersebut adalah...`,
      opsi: [
        `Peningkatan adopsi ${topik} belum diimbangi oleh pemahaman keamanan dan pengelolaan risiko yang memadai`,
        `Seluruh pengguna usia muda menolak memanfaatkan ${topik} karena faktor risiko`,
        `Tingkat pemahaman keamanan ${topik} sudah melampaui tingkat adopsinya`,
        `Kelompok usia lanjut memiliki tingkat adopsi ${topik} sebesar ${pct1}%`,
        `Pemerintah melarang penggunaan ${topik} sebelum tingkat pemahaman mencapai 100%`
      ],
      kunci: 0,
      tips: `Bandingkan dua angka pada teks (${pct1}% adopsi vs ${pct2}% pemahaman) yang dihubungkan kata pertentangan 'Namun'.`,
      pembahasan: `Adopsi sebesar ${pct1}% jauh lebih tinggi daripada pemahaman risiko sebesar ${pct2}%, sehingga peningkatan adopsi belum diimbangi pemahaman keamanan yang memadai.`,
      sumberReferensi: "BPPP Kemendikbudristek — Kerangka Asesmen UTBK-SNBT (LBI)",
      isGenerated: true
    };
  }

  // 6. LBE: Literasi dalam Bahasa Inggris (Vocabulary in Context & Academic Inference)
  static generateLBE() {
    const items = [
      { word: "ubiquitous", ctx: "In modern cities, smartphone payment systems have become ubiquitous, appearing in everything from large supermarkets to street food stalls.", syn: "widespread / found everywhere", d: ["rare / uncommon", "expensive / costly", "temporary / brief", "restricted / forbidden"] },
      { word: "mitigate", ctx: "Planting coastal mangrove forests helps mitigate the destructive impact of storm surges on low-lying villages.", syn: "reduce / lessen the severity of", d: ["accelerate / speed up", "ignore / overlook", "measure / calculate", "replace / substitute"] },
      { word: "prudent", ctx: "Given the uncertain global economic outlook, financial analysts advise households to adopt a prudent approach to borrowing.", syn: "wise / cautious and sensible", d: ["reckless / careless", "aggressive / hostile", "wasteful / extravagant", "indifferent / apathetic"] }
    ];
    const it = this.pick(items);
    return {
      id: this.uid("GEN-SNBT-LBE"), subtes: "LBE", aspek: "Reading Comprehension",
      topik: "Vocabulary in Context (Generator SNBT)", kesulitan: "Sedang",
      soal: `Read the sentence: '${it.ctx}' The word '${it.word}' is closest in meaning to...`,
      opsi: [it.syn, ...it.d],
      kunci: 0,
      tips: "Gunakan petunjuk konteks kalimat sebelum dan sesudah kata bercetak miring/bertanda kutip.",
      pembahasan: `Berdasarkan konteks kalimat, '${it.word}' bermakna '${it.syn}'.`,
      sumberReferensi: "ETS — Academic Reading Comprehension Framework & SNPMB LBE",
      isGenerated: true
    };
  }

  // 7. PM: Penalaran Matematika (Pemodelan Titik Impas / Tabungan Aritmetika)
  static generatePM() {
    if (Math.random() < 0.5) {
      const margin = this.pick([4000, 5000, 6000, 8000]);
      const costUnit = this.pick([3000, 4000, 5000]);
      const sellUnit = costUnit + margin;
      const units = this.randInt(15, 35);
      const fixedCost = margin * units;
      return {
        id: this.uid("GEN-SNBT-PM"), subtes: "PM", aspek: "Pemodelan Fungsi Linear",
        topik: "Titik Impas / Break-Even Point (Generator SNBT)", kesulitan: "Sedang",
        soal: `Sebuah stan bazar pelajar mengeluarkan biaya sewa tetap sebesar Rp${fixedCost.toLocaleString("id-ID")},00 dan biaya produksi Rp${costUnit.toLocaleString("id-ID")},00 per porsi. Jika tiap porsi dijual seharga Rp${sellUnit.toLocaleString("id-ID")},00, jumlah minimal porsi yang harus terjual agar mencapai titik impas (balik modal) adalah...`,
        opsi: this.uniqueOptions(`${units} porsi`, () => `${Math.max(5, units + this.pick([-6, -4, -2, 2, 4, 6]))} porsi`),
        kunci: 0,
        tips: `Margin per porsi = Harga Jual - Biaya Variabel = Rp${margin.toLocaleString("id-ID")}. Bagi Biaya Tetap dengan Margin!`,
        pembahasan: `Margin = ${sellUnit} - ${costUnit} = ${margin}. Titik impas = ${fixedCost} / ${margin} = ${units} porsi.`,
        sumberReferensi: "Sahrul dkk. (2025) — Jurnal Abdimas Bina Bangsa & SNPMB PM",
        isGenerated: true
      };
    } else {
      const a = this.pick([10000, 15000, 20000]);
      const b = this.pick([2000, 3000, 5000]);
      const n = this.pick([8, 10, 12]);
      const total = (n / 2) * (2 * a + (n - 1) * b);
      const fmt = (v) => `Rp${v.toLocaleString("id-ID")},00`;
      return {
        id: this.uid("GEN-SNBT-PM"), subtes: "PM", aspek: "Pemodelan Barisan & Deret",
        topik: "Akumulasi Tabungan Bertahap (Generator SNBT)", kesulitan: "Sedang",
        soal: `Untuk membeli buku latihan UTBK, seorang siswa menabung selama ${n} minggu. Minggu pertama ia menabung ${fmt(a)}, dan setiap minggu berikutnya ia menambah tabungannya sebesar ${fmt(b)} dari minggu sebelumnya. Total tabungan siswa tersebut setelah ${n} minggu adalah...`,
        opsi: this.uniqueOptions(fmt(total), () => fmt(total + this.pick([-15000, -10000, 10000, 15000, 20000]))),
        kunci: 0,
        tips: `Gunakan rumus deret aritmetika Sₙ = (n/2) × [2a + (n - 1)b] dengan a = ${a}, b = ${b}, n = ${n}.`,
        pembahasan: `S_${n} = (${n}/2) × [2(${a}) + ${n - 1}(${b})] = ${fmt(total)}.`,
        sumberReferensi: "Kemendikbudristek — Buku Teks Matematika SMA & SNPMB PM",
        isGenerated: true
      };
    }
  }

  static generateBySubtes(subtes = "ALL", count = 5) {
    const map = {
      PU: () => this.generatePU(),
      PPU: () => this.generatePPU(),
      PBM: () => this.generatePBM(),
      PK: () => this.generatePK(),
      LBI: () => this.generateLBI(),
      LBE: () => this.generateLBE(),
      PM: () => this.generatePM()
    };
    const keys = Object.keys(map);
    const out = [];
    for (let i = 0; i < count; i++) {
      const k = (subtes && subtes !== "ALL" && map[subtes]) ? subtes : keys[i % keys.length];
      out.push(map[k]());
    }
    return out;
  }
}

