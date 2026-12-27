/* ABB — Aplikasi Belajar Bersama v22.0 | by Reynaldi Julian | src/js/45-kedinasan-parametric-gen.js */
/* ============================================================================
   MESIN GENERATOR SOAL PARAMETRIK — 7 SEKOLAH KEDINASAN & PPPK (100% OFFLINE)
   - Menghasilkan soal dinamis dengan angka, parameter, & variasi kasus baru
     setiap kali tombol "+5 Soal Baru" diklik atau putaran di-reset.
   - Seluruh pembahasan bebas menyebut huruf opsi A-E (tahan-acak SE BKN 08/2023).
   - Mendukung bobot skor 4-3-2-1 untuk PPPK.
   ============================================================================ */
(function initKedinasanParametricGen(global) {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function uid(prefix) {
    return `${prefix}-${Date.now()}-${randInt(1000, 99999)}`;
  }

  function gcd(a, b) {
    let x = Math.abs(a), y = Math.abs(b);
    while (y) { const t = y; y = x % y; x = t; }
    return x;
  }

  function buildNumericOptions(correct, stepCandidates, formatter = (v) => String(v)) {
    const correctStr = formatter(correct);
    const set = new Set([correctStr]);
    const shuffledSteps = shuffle(stepCandidates);
    for (const s of shuffledSteps) {
      if (set.size >= 5) break;
      const cand = formatter(correct + s);
      if (cand !== correctStr) set.add(cand);
    }
    let k = 1;
    while (set.size < 5) {
      const cand = formatter(correct + k * (stepCandidates[0] || 2));
      if (cand !== correctStr) set.add(cand);
      k++;
    }
    const opsi = shuffle(Array.from(set));
    return { opsi, kunci: opsi.indexOf(correctStr) };
  }

  function buildMcqFromFacts(correctItem, pool, makeQuestionText, getOptionText, meta) {
    const others = shuffle(pool.filter(x => getOptionText(x) !== getOptionText(correctItem))).slice(0, 4);
    const rawOpts = shuffle([correctItem, ...others]).map(getOptionText);
    const kunci = rawOpts.indexOf(getOptionText(correctItem));
    return {
      id: uid(meta.prefix),
      tracks: [meta.modeKey],
      subtes: meta.subtes,
      aspek: meta.aspek,
      topik: meta.topik,
      kesulitan: meta.kesulitan || "Sedang",
      soal: makeQuestionText(correctItem),
      opsi: rawOpts,
      kunci,
      tips: meta.tips || "Pahami konsep inti regulasi atau rumus sebelum memilih jawaban.",
      pembahasan: meta.makeExp(correctItem),
      sumberReferensi: meta.ref,
      isParametric: true
    };
  }

  /* ===================== 1. POLSTAT STIS (KED_STIS) ===================== */
  function genStis() {
    const kind = randInt(1, 5);
    if (kind === 1) {
      // Kombinatorika / Peluang pengambilan bola
      const m = randInt(3, 6);
      const b = randInt(2, 5);
      const total = m + b;
      const num = m * (m - 1);
      const den = total * (total - 1);
      const g = gcd(num, den);
      const cNum = num / g;
      const cDen = den / g;
      const correctStr = `${cNum}/${cDen}`;
      const distractors = [
        `${m}/${total}`,
        `${b * (b - 1) / gcd(b * (b - 1), den)}/${den / gcd(b * (b - 1), den)}`,
        `${(m * b) / gcd(m * b, den / 2)}/${(den / 2) / gcd(m * b, den / 2)}`,
        `${Math.min(cNum + 1, cDen - 1)}/${cDen}`
      ];
      const set = new Set([correctStr]);
      for (const d of distractors) if (set.size < 5 && d !== correctStr) set.add(d);
      let extra = 1;
      while (set.size < 5) { set.add(`${cNum}/${cDen + extra}`); extra++; }
      const opsi = shuffle(Array.from(set));
      return {
        id: uid("GEN-STIS-PEL"),
        tracks: ["KED_STIS"],
        subtes: "STAT",
        aspek: "Teori Peluang Tanpa Pengembalian",
        topik: "Peluang Bersyarat Pengambilan Bola",
        kesulitan: "Sedang",
        soal: `Sebuah kotak berisi ${m} bola merah dan ${b} bola biru. Jika diambil 2 bola secara acak berturut-turut tanpa pengembalian, peluang kedua bola berwarna merah adalah...`,
        opsi,
        kunci: opsi.indexOf(correctStr),
        tips: "Kurangi jumlah bola tersisa di penyebut pada pengambilan kedua.",
        pembahasan: `Total bola awal = ${total}. Peluang bola pertama merah adalah ${m}/${total}. Setelah 1 bola merah diambil, tersisa ${m - 1} merah dari ${total - 1} bola. Maka peluang keduanya merah = (${m}/${total}) × (${m - 1}/${total - 1}) = ${num}/${den}, disederhanakan menjadi ${correctStr}.`,
        sumberReferensi: "OpenStax Introductory Statistics (CC-BY 4.0) [417]",
        isParametric: true
      };
    }
    if (kind === 2) {
      // Rata-rata gabungan
      const n1 = randInt(10, 20);
      const n2 = randInt(10, 20);
      const x1 = randInt(60, 80);
      const x2 = x1 + pick([4, 6, 8, 10]);
      const avg = Math.round(((n1 * x1 + n2 * x2) / (n1 + n2)) * 100) / 100;
      const fmt = v => v.toFixed(2).replace(".", ",");
      const { opsi, kunci } = buildNumericOptions(avg, [-2.5, -1.25, 1.5, 2.5, -3.5, 3.2], fmt);
      return {
        id: uid("GEN-STIS-AVG"),
        tracks: ["KED_STIS"],
        subtes: "STAT",
        aspek: "Statistika Deskriptif",
        topik: "Rata-Rata Gabungan",
        kesulitan: "Sedang",
        soal: `Nilai rata-rata statistika ${n1} mahasiswa kelas A adalah ${x1}, sedangkan rata-rata ${n2} mahasiswa kelas B adalah ${x2}. Rata-rata gabungan kedua kelas tersebut adalah...`,
        opsi,
        kunci,
        tips: "Kalikan masing-masing rata-rata dengan jumlah anggotanya sebelum dibagi total anggota.",
        pembahasan: `Rata-rata gabungan = ((${n1} × ${x1}) + (${n2} × ${x2})) / (${n1} + ${n2}) = (${n1 * x1} + ${n2 * x2}) / ${n1 + n2} = ${n1 * x1 + n2 * x2} / ${n1 + n2} = ${fmt(avg)}.`,
        sumberReferensi: "OpenStax Introductory Statistics (CC-BY 4.0) [417]",
        isParametric: true
      };
    }
    if (kind === 3) {
      // Z-Score
      const mu = pick([50, 60, 70, 80, 100]);
      const sd = pick([4, 5, 8, 10]);
      const zInt = pick([-2, -1, 1, 2, 3]);
      const x = mu + zInt * sd;
      const fmt = v => (v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1));
      const { opsi, kunci } = buildNumericOptions(zInt, [-1.5, -1, -0.5, 0.5, 1, 1.5, 2], fmt);
      return {
        id: uid("GEN-STIS-Z"),
        tracks: ["KED_STIS"],
        subtes: "STAT",
        aspek: "Distribusi Normal Baku",
        topik: "Perhitungan Z-Score",
        kesulitan: "Mudah",
        soal: `Sebuah distribusi normal memiliki rata-rata μ = ${mu} dan simpangan baku σ = ${sd}. Nilai baku (Z-score) untuk data pengamatan x = ${x} adalah...`,
        opsi,
        kunci,
        tips: "Gunakan rumus Z = (x − μ) / σ dan perhatikan tanda positif atau negatifnya.",
        pembahasan: `Z = (x − μ) / σ = (${x} − ${mu}) / ${sd} = ${x - mu} / ${sd} = ${fmt(zInt)}. Nilai ini menunjukkan pengamatan berada ${Math.abs(zInt)} simpangan baku di ${zInt >= 0 ? "atas" : "bawah"} rata-rata.`,
        sumberReferensi: "OpenStax Introductory Statistics (CC-BY 4.0) [417]",
        isParametric: true
      };
    }
    if (kind === 4) {
      // Turunan polinomial
      const a = randInt(2, 6);
      const n = randInt(2, 4);
      const b = randInt(2, 9);
      const x0 = randInt(1, 3);
      const val = a * n * Math.pow(x0, n - 1) - b;
      const { opsi, kunci } = buildNumericOptions(val, [-a, -2, 2, a, b, -b, 4]);
      return {
        id: uid("GEN-STIS-CAL"),
        tracks: ["KED_STIS"],
        subtes: "MAT_STIS",
        aspek: "Kalkulus Diferensial",
        topik: "Evaluasi Turunan Fungsi Polinomial",
        kesulitan: "Sedang",
        soal: `Diketahui f(x) = ${a}x^${n} − ${b}x + ${randInt(3, 12)}. Nilai turunan pertama f'(${x0}) adalah...`,
        opsi,
        kunci,
        tips: "Turunkan setiap suku memakai aturan pangkat d/dx(a·x^n) = a·n·x^(n−1).",
        pembahasan: `Turunan pertama f'(x) = ${a * n}x^${n - 1} − ${b}. Substitusikan x = ${x0}: f'(${x0}) = ${a * n}(${Math.pow(x0, n - 1)}) − ${b} = ${a * n * Math.pow(x0, n - 1)} − ${b} = ${val}.`,
        sumberReferensi: "OpenStax Calculus Vol. 1 (CC-BY 4.0) [418]",
        isParametric: true
      };
    }
    // Indeks Harga Laspeyres / Inflasi BPS
    const ihkPrev = pick([100, 105, 110, 112, 120, 125]);
    const rate = pick([2, 3, 4, 5, 6, 8]);
    const ihkCurr = Number((ihkPrev * (1 + rate / 100)).toFixed(2));
    const fmt = v => `${v.toFixed(2).replace(".", ",")}%`;
    const { opsi, kunci } = buildNumericOptions(rate, [-1.5, -1, -0.5, 0.5, 1, 1.5, 2], fmt);
    return {
      id: uid("GEN-STIS-IHK"),
      tracks: ["KED_STIS"],
      subtes: "SSN",
      aspek: "Indikator Statistik Ekonomi BPS",
      topik: "Laju Inflasi dari IHK",
      kesulitan: "Mudah",
      soal: `Jika Indeks Harga Konsumen (IHK) suatu daerah naik dari ${ihkPrev} pada periode sebelumnya menjadi ${ihkCurr} pada periode berjalan, maka laju inflasi periode tersebut adalah...`,
      opsi,
      kunci,
      tips: "Inflasi = ((IHK sekarang − IHK lalu) / IHK lalu) × 100%.",
      pembahasan: `Laju inflasi = ((${ihkCurr} − ${ihkPrev}) / ${ihkPrev}) × 100% = (${(ihkCurr - ihkPrev).toFixed(2)} / ${ihkPrev}) × 100% = ${fmt(rate)}.`,
      sumberReferensi: "Publikasi Resmi BPS RI & UU 16/1997 [414][425]",
      isParametric: true
    };
  }

  /* ===================== 2. PTB STMKG (KED_STMKG) ===================== */
  function genStmkg() {
    const kind = randInt(1, 4);
    if (kind === 1) {
      // Lapse rate atmosfer (0,65°C per 100 m)
      const t0 = pick([26, 28, 30, 32, 34]);
      const h = pick([400, 600, 800, 1000, 1200, 1600, 2000]);
      const th = Number((t0 - 0.65 * (h / 100)).toFixed(1));
      const fmt = v => `${v.toFixed(1).replace(".", ",")} °C`;
      const { opsi, kunci } = buildNumericOptions(th, [-2.6, -1.3, 1.3, 2.6, 3.9, -3.9], fmt);
      return {
        id: uid("GEN-STMKG-LAPSE"),
        tracks: ["KED_STMKG"],
        subtes: "MKG",
        aspek: "Meteorologi Fisika",
        topik: "Gradien Suhu Vertikal (Environmental Lapse Rate)",
        kesulitan: "Mudah",
        soal: `Suhu udara di permukaan laut tercatat ${t0} °C. Dengan laju penurunan suhu troposfer normal 0,65 °C setiap kenaikan 100 m, perkiraan suhu udara pada ketinggian ${h} m di atas permukaan laut adalah...`,
        opsi,
        kunci,
        tips: "Kurangi suhu permukaan dengan (ketinggian / 100) × 0,65 °C.",
        pembahasan: `Penurunan suhu = (${h} / 100) × 0,65 °C = ${(0.65 * h / 100).toFixed(1)} °C. Maka suhu di ketinggian ${h} m = ${t0} − ${(0.65 * h / 100).toFixed(1)} = ${fmt(th)}.`,
        sumberReferensi: "WMO-No. 49 Technical Regulations & OpenStax Physics [445][452]",
        isParametric: true
      };
    }
    if (kind === 2) {
      // Rumus Laska jarak episentrum gempa
      const diffMin = pick([2, 3, 4, 5, 6]);
      const diffSec = pick([0, 15, 30, 45]);
      const delta = Math.round(((diffMin + diffSec / 60) - 1) * 1000);
      const fmt = v => `${v.toLocaleString("id-ID")} km`;
      const { opsi, kunci } = buildNumericOptions(delta, [-1000, -500, -250, 250, 500, 1000], fmt);
      return {
        id: uid("GEN-STMKG-LASKA"),
        tracks: ["KED_STMKG"],
        subtes: "MKG",
        aspek: "Geofisika & Seismologi",
        topik: "Jarak Episentrum Gempa (Rumus Laska)",
        kesulitan: "Sedang",
        soal: `Stasiun seismograf mencatat selisih waktu tiba gelombang sekunder dan primer (S − P) sebesar ${diffMin} menit ${diffSec} detik. Menurut rumus Laska, jarak episentrum gempa dari stasiun adalah...`,
        opsi,
        kunci,
        tips: "Konversikan selisih waktu ke menit desimal, kurangi 1 menit, lalu kalikan 1.000 km.",
        pembahasan: `Selisih S − P = ${diffMin} menit + (${diffSec}/60) menit = ${(diffMin + diffSec / 60).toFixed(2)} menit. Rumus Laska: Δ = ((S − P) − 1) × 1.000 km = ${((diffMin + diffSec / 60) - 1).toFixed(2)} × 1.000 = ${fmt(delta)}.`,
        sumberReferensi: "BMKG Geofisika & OpenStax College Physics [449][452]",
        isParametric: true
      };
    }
    if (kind === 3) {
      // Tekanan hidrostatis
      const rho = 1000;
      const g = 10;
      const h = pick([2, 4, 5, 6, 8, 12, 15]);
      const pKpa = (rho * g * h) / 1000;
      const fmt = v => `${v} kPa`;
      const { opsi, kunci } = buildNumericOptions(pKpa, [-20, -10, 10, 20, 30, 40], fmt);
      return {
        id: uid("GEN-STMKG-HIDRO"),
        tracks: ["KED_STMKG"],
        subtes: "FIS_MKG",
        aspek: "Mekanika Fluida",
        topik: "Tekanan Hidrostatis",
        kesulitan: "Mudah",
        soal: `Sebuah sensor berada pada kedalaman ${h} meter di bawah permukaan air tawar (ρ = 1.000 kg/m³, g = 10 m/s²). Besar tekanan hidrostatis murni akibat kolom air tersebut adalah...`,
        opsi,
        kunci,
        tips: "Gunakan P = ρ · g · h, lalu bagi 1.000 untuk mengubah Pascal ke kiloPascal (kPa).",
        pembahasan: `P = ρ × g × h = 1.000 × 10 × ${h} = ${rho * g * h} Pa = ${pKpa} kPa.`,
        sumberReferensi: "OpenStax University Physics Vol. 1 (CC-BY 4.0) [452]",
        isParametric: true
      };
    }
    // Kinematika GLBB
    const v0 = pick([0, 4, 5, 10]);
    const a = pick([2, 3, 4, 5]);
    const t = pick([4, 5, 6, 8]);
    const s = v0 * t + 0.5 * a * t * t;
    const fmt = v => `${v} m`;
    const { opsi, kunci } = buildNumericOptions(s, [-16, -8, 8, 16, 20, -12], fmt);
    return {
      id: uid("GEN-STMKG-GLBB"),
      tracks: ["KED_STMKG"],
      subtes: "FIS_MKG",
      aspek: "Kinematika",
      topik: "Jarak Tempuh Gerak Lurus Berubah Beraturan",
      kesulitan: "Mudah",
      soal: `Sebuah benda bergerak lurus dengan kecepatan awal ${v0} m/s dan percepatan konstan ${a} m/s² selama ${t} detik. Jarak total yang ditempuh benda adalah...`,
      opsi,
      kunci,
      tips: "Terapkan s = v₀·t + ½·a·t².",
      pembahasan: `s = (${v0} × ${t}) + (½ × ${a} × ${t}²) = ${v0 * t} + ${0.5 * a * t * t} = ${s} m.`,
      sumberReferensi: "OpenStax University Physics Vol. 1 (CC-BY 4.0) [452]",
      isParametric: true
    };
  }

  /* ===================== 3. POLTEK SSN (KED_SSN) ===================== */
  function genSsn() {
    const kind = randInt(1, 4);
    if (kind === 1) {
      // Caesar Cipher
      const words = ["SANDI", "KUNCI", "SIBER", "DATA", "AMAN", "KODE", "HASH"];
      const word = pick(words);
      const shift = randInt(2, 7);
      const enc = word.split("").map(ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65)).join("");
      const makeBad = (sh) => word.split("").map(ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + sh + 26) % 26) + 65)).join("");
      const set = new Set([enc]);
      for (const ds of [-2, -1, 1, 2, 3, -3]) {
        if (set.size >= 5) break;
        const c = makeBad(shift + ds);
        if (c !== enc) set.add(c);
      }
      const opsi = shuffle(Array.from(set));
      return {
        id: uid("GEN-SSN-CAESAR"),
        tracks: ["KED_SSN"],
        subtes: "KRIPTO",
        aspek: "Kriptografi Klasik",
        topik: "Enkripsi Caesar Cipher",
        kesulitan: "Mudah",
        soal: `Plaintext "${word}" dienkripsi menggunakan Caesar Cipher dengan pergeseran k = +${shift} (A = 0, ..., Z = 25). Ciphertext yang dihasilkan adalah...`,
        opsi,
        kunci: opsi.indexOf(enc),
        tips: "Geser setiap huruf maju sebanyak k posisi dalam alfabet 26 huruf secara siklik.",
        pembahasan: `Dengan aturan C = (P + ${shift}) mod 26 pada setiap huruf "${word}", diperoleh hasil enkripsi "${enc}".`,
        sumberReferensi: "NIST SP 800-175B & Matematika Diskrit [475][481]",
        isParametric: true
      };
    }
    if (kind === 2) {
      // Aritmatika Modulo
      const n = pick([7, 9, 11, 13]);
      const a = randInt(20, 65);
      const b = randInt(12, 48);
      const ans = (a * b) % n;
      const { opsi, kunci } = buildNumericOptions(ans, [1, 2, 3, -1, -2, 4], (v) => String(((v % n) + n) % n));
      return {
        id: uid("GEN-SSN-MOD"),
        tracks: ["KED_SSN"],
        subtes: "DISK",
        aspek: "Matematika Diskrit",
        topik: "Kongruensi & Aritmatika Modular",
        kesulitan: "Sedang",
        soal: `Nilai terkecil non-negatif dari (${a} × ${b}) mod ${n} adalah...`,
        opsi,
        kunci,
        tips: "Reduksi masing-masing faktor terhadap mod n terlebih dahulu agar perhitungan ringan.",
        pembahasan: `${a} mod ${n} = ${a % n} dan ${b} mod ${n} = ${b % n}. Kalikan sisanya: ${a % n} × ${b % n} = ${(a % n) * (b % n)}. Diambil sisa pembagian oleh ${n}, diperoleh ${ans}.`,
        sumberReferensi: "Discrete Mathematics: An Open Introduction [360][481]",
        isParametric: true
      };
    }
    if (kind === 3) {
      // Konversi Biner ke Desimal / Heksa
      const num = randInt(18, 125);
      const bin = num.toString(2);
      const { opsi, kunci } = buildNumericOptions(num, [-8, -4, 4, 8, 2, -2]);
      return {
        id: uid("GEN-SSN-BIN"),
        tracks: ["KED_SSN"],
        subtes: "DISK",
        aspek: "Sistem Bilangan Komputer",
        topik: "Konversi Biner ke Desimal",
        kesulitan: "Mudah",
        soal: `Bilangan biner (${bin})₂ apabila dikonversikan ke dalam sistem bilangan desimal (basis 10) bernilai...`,
        opsi,
        kunci,
        tips: "Jumlahkan bobot pangkat 2 (…, 64, 32, 16, 8, 4, 2, 1) pada setiap posisi bit bernilai 1.",
        pembahasan: `Dengan menjumlahkan seluruh pangkat 2 pada bit 1 dari bilangan biner ${bin}, diperoleh nilai desimal ${num}.`,
        sumberReferensi: "Kurikulum Dasar Komputasi & Poltek SSN [471]",
        isParametric: true
      };
    }
    // Subnetting CIDR
    const cfg = pick([
      { cidr: 24, hosts: 254, mask: "255.255.255.0" },
      { cidr: 25, hosts: 126, mask: "255.255.255.128" },
      { cidr: 26, hosts: 62, mask: "255.255.255.192" },
      { cidr: 27, hosts: 30, mask: "255.255.255.224" },
      { cidr: 28, hosts: 14, mask: "255.255.255.240" },
      { cidr: 29, hosts: 6, mask: "255.255.255.248" }
    ]);
    const pool = [
      { cidr: 24, hosts: 254, mask: "255.255.255.0" },
      { cidr: 25, hosts: 126, mask: "255.255.255.128" },
      { cidr: 26, hosts: 62, mask: "255.255.255.192" },
      { cidr: 27, hosts: 30, mask: "255.255.255.224" },
      { cidr: 28, hosts: 14, mask: "255.255.255.240" },
      { cidr: 29, hosts: 6, mask: "255.255.255.248" }
    ];
    return buildMcqFromFacts(
      cfg,
      pool,
      (x) => `Jumlah alamat IP host yang dapat digunakan (usable hosts) pada blok jaringan IPv4 dengan notasi /${x.cidr} (${x.mask}) adalah...`,
      (x) => `${x.hosts} host`,
      {
        prefix: "GEN-SSN-CIDR",
        modeKey: "KED_SSN",
        subtes: "SIBER",
        aspek: "Jaringan & Keamanan Infrastruktur",
        topik: "Perhitungan Usable Host CIDR",
        tips: "Gunakan rumus 2^(32 − prefix) − 2 (kurangi network ID & broadcast).",
        makeExp: (x) => `Jumlah bit host = 32 − ${x.cidr} = ${32 - x.cidr}. Usable host = 2^${32 - x.cidr} − 2 = ${x.hosts + 2} − 2 = ${x.hosts} host.`,
        ref: "NIST SP 800 Series & Standar IETF CIDR [475]"
      }
    );
  }

  /* ===================== 4. SIPENCATAR KEMENHUB (KED_KEMENHUB) ===================== */
  function genKemenhub() {
    const kind = randInt(1, 3);
    if (kind === 1) {
      // Load factor angkutan umum
      const cap = pick([40, 50, 60, 80, 100]);
      const lfPct = pick([60, 65, 70, 75, 80, 85, 90]);
      const pax = Math.round((cap * lfPct) / 100);
      const fmt = v => `${v}%`;
      const { opsi, kunci } = buildNumericOptions(lfPct, [-15, -10, -5, 5, 10, 15], fmt);
      return {
        id: uid("GEN-HUB-LF"),
        tracks: ["KED_KEMENHUB"],
        subtes: "DARAT",
        aspek: "Manajemen Operasi Transportasi",
        topik: "Perhitungan Load Factor",
        kesulitan: "Mudah",
        soal: `Sebuah armada bus antar-kota berkapasitas ${cap} tempat duduk mengangkut ${pax} penumpang pada satu perjalanan. Besar tingkat keterisian (load factor) perjalanan tersebut adalah...`,
        opsi,
        kunci,
        tips: "Load factor = (Jumlah penumpang / Kapasitas total) × 100%.",
        pembahasan: `Load factor = (${pax} / ${cap}) × 100% = ${lfPct}%. Indikator ini dipakai Kemenhub untuk mengevaluasi efisiensi layanan angkutan.`,
        sumberReferensi: "Standar Kinerja Angkutan Kemenhub RI [528]",
        isParametric: true
      };
    }
    if (kind === 2) {
      // Konversi knot ke mil laut & waktu tempuh kapal
      const speedKt = pick([12, 15, 18, 20, 24]);
      const hrs = pick([3, 4, 5, 6, 8]);
      const distNm = speedKt * hrs;
      const fmt = v => `${v} jam`;
      const { opsi, kunci } = buildNumericOptions(hrs, [-2, -1, 1, 2, 3], fmt);
      return {
        id: uid("GEN-HUB-LAUT"),
        tracks: ["KED_KEMENHUB"],
        subtes: "LAUT",
        aspek: "Navigasi Pelayaran Dasar",
        topik: "Kecepatan Knot & Waktu Tempuh",
        kesulitan: "Mudah",
        soal: `Sebuah kapal berlayar dengan kecepatan rata-rata ${speedKt} knot (1 knot = 1 mil laut/jam) menempuh jarak ${distNm} mil laut. Waktu tempuh pelayaran tersebut adalah...`,
        opsi,
        kunci,
        tips: "Waktu tempuh = Jarak (mil laut) ÷ Kecepatan (knot).",
        pembahasan: `Karena 1 knot sama dengan 1 mil laut per jam, waktu tempuh = ${distNm} / ${speedKt} = ${hrs} jam.`,
        sumberReferensi: "Pedoman Navigasi Maritim IMO/COLREG [535]",
        isParametric: true
      };
    }
    // Headway kereta api
    const headway = pick([5, 6, 10, 12, 15, 20]);
    const freq = Math.round(60 / headway);
    const fmt = v => `${v} kereta/jam`;
    const { opsi, kunci } = buildNumericOptions(freq, [-2, -1, 1, 2, 3, 4], fmt);
    return {
      id: uid("GEN-HUB-KA"),
      tracks: ["KED_KEMENHUB"],
      subtes: "KA",
      aspek: "Operasi Perkeretaapian",
      topik: "Hubungan Headway & Frekuensi",
      kesulitan: "Mudah",
      soal: `Sebuah lintas komuter perkotaan beroperasi dengan jarak waktu antarkereta (headway) seragam sebesar ${headway} menit. Frekuensi keberangkatan kereta per jam pada lintas tersebut adalah...`,
      opsi,
      kunci,
      tips: "Frekuensi per jam = 60 menit ÷ headway (menit).",
      pembahasan: `Dengan headway ${headway} menit, dalam 60 menit terdapat 60 / ${headway} = ${freq} keberangkatan kereta per jam.`,
      sumberReferensi: "DJKA Kemenhub — Operasi Perkeretaapian [542]",
      isParametric: true
    };
  }

  /* ===================== 5. SPCP IPDN (KED_IPDN) ===================== */
  function genIpdn() {
    const facts = [
      { sub: "PEMDA", urusan: "Politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama", kat: "Urusan Pemerintahan Absolut (Pemerintah Pusat)", exp: "Menurut Pasal 10 ayat (1) UU No. 23 Tahun 2014, keenam urusan tersebut merupakan urusan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat." },
      { sub: "PEMDA", urusan: "Pendidikan, kesehatan, pekerjaan umum, perumahan rakyat, trantibumlinmas, dan sosial", kat: "Urusan Wajib Pelayanan Dasar", exp: "Keenam urusan tersebut merupakan urusan pemerintahan konkuren wajib yang berkaitan langsung dengan pelayanan dasar sesuai Pasal 12 ayat (1) UU No. 23 Tahun 2014." },
      { sub: "DESA", urusan: "Masa jabatan Kepala Desa dan anggota BPD menjadi 8 tahun (maksimal 2 kali masa jabatan)", kat: "UU No. 3 Tahun 2024 (Perubahan UU Desa)", exp: "UU No. 3 Tahun 2024 merevisi ketentuan masa jabatan Kepala Desa dan BPD menjadi 8 tahun paling banyak 2 kali masa jabatan secara berturut-turut maupun tidak." },
      { sub: "KPAM", urusan: "Asas pejabat dilarang mengambil keputusan karena kepentingan pribadi, golongan, atau diskriminasi", kat: "Asas Ketidakberpihakan (AUPB — UU 30/2014)", exp: "Asas ketidakberpihakan mewajibkan badan atau pejabat pemerintahan mempertimbangkan kepentingan para pihak secara adil dan tidak diskriminatif." },
      { sub: "PEMDA", urusan: "Penerbitan KTP-el, Kartu Keluarga, dan Akta Kelahiran wajib bebas biaya (gratis) bagi seluruh warga", kat: "UU No. 24 Tahun 2013 (Adminduk)", exp: "UU No. 24 Tahun 2013 menegaskan prinsip stelsel aktif dan pelarangan pemungutan biaya dalam pengurusan serta penerbitan dokumen kependudukan." },
      { sub: "DESA", urusan: "Lembaga yang membahas dan menyepakati Rancangan Peraturan Desa bersama Kepala Desa", kat: "Badan Permusyawaratan Desa (BPD)", exp: "BPD melaksanakan fungsi legislasi desa, menampung dan menyalurkan aspirasi masyarakat, serta mengawasi kinerja Kepala Desa." }
    ];
    const target = pick(facts);
    return buildMcqFromFacts(
      target,
      facts,
      (x) => `Berdasarkan regulasi pemerintahan Indonesia, ketentuan "${x.urusan}" merujuk secara tepat pada...`,
      (x) => x.kat,
      {
        prefix: "GEN-IPDN-GOV",
        modeKey: "KED_IPDN",
        subtes: target.sub,
        aspek: "Hukum & Tata Kelola Pemerintahan",
        topik: target.kat,
        tips: "Cocokkan kata kunci kewenangan dengan UU No. 23/2014, UU No. 3/2024, atau UU No. 30/2014.",
        makeExp: (x) => x.exp,
        ref: "JDIH BPK RI — UU 23/2014, UU 3/2024, UU 30/2014 [227][237][407]"
      }
    );
  }

  /* ===================== 6. PTB STIN (KED_STIN) ===================== */
  function genStin() {
    const kind = randInt(1, 2);
    if (kind === 1) {
      // Deret pola sandi angka intelijen
      const a = randInt(2, 6);
      const d1 = randInt(2, 5);
      const seq = [a];
      for (let i = 1; i < 6; i++) seq.push(seq[i - 1] + d1 + (i - 1) * 2);
      const shown = seq.slice(0, 5).join(", ");
      const ans = seq[5];
      const { opsi, kunci } = buildNumericOptions(ans, [-4, -2, 2, 4, 6, -3]);
      return {
        id: uid("GEN-STIN-SEQ"),
        tracks: ["KED_STIN"],
        subtes: "INTEL",
        aspek: "Penalaran Analitis Pola",
        topik: "Dekoding Deret Bertingkat",
        kesulitan: "Sedang",
        soal: `Perhatikan pola kode angka berikut: ${shown}, ... Angka berikutnya yang tepat untuk melengkapi rangkaian kode tersebut adalah...`,
        opsi,
        kunci,
        tips: "Hitung selisih antar suku berurutan; bila belum tetap, periksa selisih tingkat kedua.",
        pembahasan: `Selisih berurutan membentuk deret aritmetika naik +2: ${d1}, ${d1 + 2}, ${d1 + 4}, ${d1 + 6}. Selisih berikutnya adalah ${d1 + 8}, sehingga suku keenam = ${seq[4]} + ${d1 + 8} = ${ans}.`,
        sumberReferensi: "Latihan Penalaran Analitis STIN [500]",
        isParametric: true
      };
    }
    const facts = [
      { sub: "INTEL", clue: "Fungsi utama penyelidikan, pengamanan, dan penggalangan yang dilakukan untuk kepentingan keamanan nasional", ans: "Tiga Fungsi Utama Intelijen Negara (UU 17/2011)", exp: "UU No. 17 Tahun 2011 menetapkan tiga fungsi Intelijen Negara, yaitu penyelidikan, pengamanan, dan penggalangan." },
      { sub: "GEO", clue: "Kemampuan suatu bangsa mengelola kondisi geografis, demografi, dan sumber daya untuk menghadapi ancaman", ans: "Ketahanan Nasional (Lemhannas RI)", exp: "Ketahanan nasional mencakup kondisi dinamis ketangguhan bangsa dalam delapan gatra (Astagatra: Trigatra & Pancagatra)." },
      { sub: "MI", clue: "Kesadaran warga negara menjaga keutuhan NKRI berdasarkan Pancasila dan UUD NRI Tahun 1945", ans: "Bela Negara & Wawasan Kebangsaan", exp: "Pasal 27 ayat (3) UUD 1945 menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara." },
      { sub: "INTEL", clue: "Tahapan mengolah informasi mentah menjadi produk intelijen siap pakai bagi pengambil keputusan", ans: "Analisis & Produksi dalam Siklus Intelijen", exp: "Siklus intelijen berjalan berurutan: perencanaan/pengarahan, pengumpulan, pengolahan/analisis, dan diseminasi." },
      { sub: "GEO", clue: "Konsep persatuan wilayah laut sebagai penghubung antar pulau dalam NKRI", ans: "Wawasan Nusantara (Deklarasi Djuanda 1957)", exp: "Deklarasi Djuanda 13 Desember 1957 menegaskan laut di antara pulau-pulau merupakan satu kesatuan wilayah yang tak terpisahkan." }
    ];
    const target = pick(facts);
    return buildMcqFromFacts(
      target,
      facts,
      (x) => `Dalam kajian strategis intelijen dan kebangsaan, pernyataan "${x.clue}" paling tepat menggambarkan...`,
      (x) => x.ans,
      {
        prefix: "GEN-STIN-STRAT",
        modeKey: "KED_STIN",
        subtes: target.sub,
        aspek: "Intelijen & Geopolitik",
        topik: target.ans,
        tips: "Fokus pada istilah kunci UU Intelijen Negara 17/2011 atau doktrin Astagatra.",
        makeExp: (x) => x.exp,
        ref: "UU No. 17/2011 & Publikasi Lemhannas RI [495][505]"
      }
    );
  }

  /* ===================== 7. SPMB POLTEKPIN (KED_POLTEKPIN) ===================== */
  function genPoltekpin() {
    const kind = randInt(1, 2);
    if (kind === 1) {
      // Syarat 2/3 masa pidana Pembebasan Bersyarat (UU 22/2022)
      const years = pick([3, 6, 9, 12, 15]);
      const months = years * 12;
      const pbMonths = Math.round((2 / 3) * months);
      const fmt = v => `${v} bulan (${(v / 12).toFixed(1).replace(".0", "")} tahun)`;
      const { opsi, kunci } = buildNumericOptions(pbMonths, [-12, -6, 6, 12, 18], fmt);
      return {
        id: uid("GEN-PKP-PB"),
        tracks: ["KED_POLTEKPIN"],
        subtes: "PAS",
        aspek: "Pemasyarakatan (UU 22/2022)",
        topik: "Perhitungan Masa 2/3 Pidana Pembebasan Bersyarat",
        kesulitan: "Mudah",
        soal: `Berdasarkan syarat substantif Pembebasan Bersyarat (PB) dalam UU Pemasyarakatan, seorang narapidana dengan vonis pidana penjara ${years} tahun (${months} bulan) minimal telah menjalani 2/3 masa pidana, yaitu selama...`,
        opsi,
        kunci,
        tips: "Kalikan total bulan masa pidana dengan 2/3 (paling singkat juga minimal 9 bulan).",
        pembahasan: `2/3 dari ${months} bulan = (2 × ${months}) / 3 = ${pbMonths} bulan atau ${(pbMonths / 12).toFixed(1).replace(".0", "")} tahun (selama tidak kurang dari 9 bulan).`,
        sumberReferensi: "UU No. 22 Tahun 2022 tentang Pemasyarakatan [555]",
        isParametric: true
      };
    }
    const facts = [
      { sub: "HKM", clue: "Asas bahwa tiada perbuatan dapat dipidana kecuali berdasarkan ketentuan pidana yang telah ada sebelumnya", ans: "Asas Legalitas (Nullum Delictum)", exp: "Asas legalitas dijamin dalam Pasal 1 ayat (1) KUHP Baru (UU No. 1 Tahun 2023) untuk menjamin kepastian hukum." },
      { sub: "IMIG", clue: "Izin tinggal yang diberikan kepada Orang Asing untuk menetap sementara guna bekerja, belajar, atau penyatuan keluarga", ans: "Izin Tinggal Terbatas (ITAS)", exp: "Sesuai UU Keimigrasian, ITAS berlaku untuk jangka waktu tertentu sebelum dapat dialihstatuskan menjadi ITAP sesuai syarat." },
      { sub: "PAS", clue: "Standar minimum global PBB terkait perlakuan manusiawi terhadap tahanan dan narapidana", ans: "Nelson Mandela Rules (UNODC)", exp: "UNODC menerbitkan standar minimum PBB bagi perlakuan tahanan yang dikenal sebagai Nelson Mandela Rules." },
      { sub: "HKM", clue: "Pendekatan penyelesaian perkara pidana anak dengan melibatkan pelaku, korban, dan keluarga di luar pengadilan", ans: "Diversi & Keadilan Restoratif (UU SPPA)", exp: "UU No. 11 Tahun 2012 (SPPA) mengutamakan keadilan restoratif demi kepentingan terbaik bagi anak." },
      { sub: "IMIG", clue: "Fungsi keimigrasian yang meliputi pelayanan masyarakat, penegakan hukum, keamanan negara, dan fasilitator pembangunan", ans: "Tri Fungsi Keimigrasian Plus (UU 6/2011 jo. 63/2024)", exp: "Keempat pilar tersebut dikenal sebagai fungsi strategis keimigrasian dalam menjaga kedaulatan dan mendorong ekonomi nasional." }
    ];
    const target = pick(facts);
    return buildMcqFromFacts(
      target,
      facts,
      (x) => `Dalam hukum pemasyarakatan, keimigrasian, dan pidana Indonesia, deskripsi "${x.clue}" merujuk pada...`,
      (x) => x.ans,
      {
        prefix: "GEN-PKP-LAW",
        modeKey: "KED_POLTEKPIN",
        subtes: target.sub,
        aspek: "Hukum, Imigrasi & Pemasyarakatan",
        topik: target.ans,
        tips: "Cocokkan kata kunci dengan UU 22/2022, UU 1/2023, UU 63/2024, atau standar UNODC.",
        makeExp: (x) => x.exp,
        ref: "UU 22/2022, UU 1/2023, UU 63/2024 & UNODC [555][560][568]"
      }
    );
  }

  /* ===================== 8. PPPK (SKOR 4-3-2-1) ===================== */
  function genPppk() {
    const scenarios = [
      {
        sub: "MANAJERIAL",
        aspek: "Orientasi pada Hasil & Akuntabilitas",
        stem: "Menjelang akhir triwulan, target layanan unit Anda terancam meleset karena salah satu staf mengalami sakit mendadak. Langkah paling tepat adalah...",
        ranked: [
          "Memetakan ulang beban kerja tim secara adil, mendistribusikan tugas prioritas, dan mengkomunikasikan progres kepada pimpinan.",
          "Membantu langsung sebagian tugas penting sambil meminta staf lain ikut menyesuaikannya.",
          "Melaporkan kondisi ke atasan dan menunggu instruksi pembagian tugas baru.",
          "Menunda pekerjaan yang belum selesai ke triwulan berikutnya tanpa pemberitahuan."
        ],
        exp: "Pemimpin berorientasi hasil dan akuntabel proaktif memetakan prioritas, menggerakkan kolaborasi tim secara terukur, serta menjaga transparansi kepada pimpinan."
      },
      {
        sub: "SOSKUL",
        aspek: "Perekat Bangsa & Sensitivitas Kebhinekaan",
        stem: "Dalam rapat lintas unit terjadi perbedaan pendapat akibat latar belakang budaya kerja yang berbeda sehingga diskusi mulai memanas. Sikap Anda adalah...",
        ranked: [
          "Menjadi penengah yang menghargai seluruh sudut pandang, mengarahkan kembali pada tujuan bersama pelayanan publik, dan memfasilitasi kesepakatan.",
          "Mendengarkan kedua belah pihak lalu mengusulkan pemungutan suara agar rapat cepat selesai.",
          "Memilih diam agar tidak memperpanjang konflik antarkelompok.",
          "Mendukung pandangan rekan yang berasal dari latar belakang serupa dengan Anda."
        ],
        exp: "Kompetensi Sosial Kultural menuntut ASN bersikap netral, inklusif, mampu menjadi mediator, dan mengutamakan persatuan demi kepentingan publik."
      },
      {
        sub: "WAWANCARA",
        aspek: "Integritas & Anti-Gratifikasi",
        stem: "Seorang penerima layanan memberikan bingkisan bernilai cukup tinggi sebagai tanda terima kasih karena urusannya selesai tepat waktu. Tindakan Anda adalah...",
        ranked: [
          "Menolak secara sopan dan tegas, menjelaskan aturan kode etik ASN/anti-gratifikasi, serta memastikan layanan memang hak warga tanpa biaya.",
          "Menolak halus sambil menyarankan agar bingkisan dititipkan kepada satpam kantor.",
          "Menerima bingkisan tersebut agar tidak menyinggung perasaan warga lalu membaginya ke rekan kantor.",
          "Menerima bingkisan secara pribadi selama tidak merugikan keuangan negara."
        ],
        exp: "Integritas ASN menuntut penolakan tegas namun santun terhadap setiap bentuk gratifikasi yang berhubungan dengan jabatan."
      }
    ];
    const s = pick(scenarios);
    const items = s.ranked.map((text, idx) => ({ text, score: 4 - idx }));
    const shuffled = shuffle(items);
    const opsi = shuffled.map(x => x.text);
    const skorOpsi = shuffled.map(x => x.score);
    const kunci = skorOpsi.indexOf(4);
    return {
      id: uid("GEN-PPPK"),
      tracks: ["PPPK"],
      subtes: s.sub,
      aspek: s.aspek,
      topik: `Studi Kasus ${s.sub}`,
      kesulitan: "Sedang",
      soal: s.stem,
      opsi,
      kunci,
      skorOpsi,
      tips: "Pilih tindakan paling proaktif, netral, berintegritas, dan berorientasi pelayanan publik.",
      pembahasan: s.exp,
      sumberReferensi: "PermenPAN-RB Kompetensi Manajerial & Soskul ASN [214]",
      isParametric: true
    };
  }

  function generateOne(modeKey, subtes) {
    if (modeKey === "KED_STIS") return genStis();
    if (modeKey === "KED_STMKG") return genStmkg();
    if (modeKey === "KED_SSN") return genSsn();
    if (modeKey === "KED_KEMENHUB") return genKemenhub();
    if (modeKey === "KED_IPDN") return genIpdn();
    if (modeKey === "KED_STIN") return genStin();
    if (modeKey === "KED_POLTEKPIN") return genPoltekpin();
    if (modeKey === "PPPK") return genPppk();
    return null;
  }

  function generateByMode(modeKey, subtes = "ALL", count = 5) {
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < count && guard < count * 8) {
      guard++;
      const q = generateOne(modeKey, subtes);
      if (!q) break;
      const sig = q.soal.trim();
      if (!seen.has(sig) || guard > count * 4) {
        seen.add(sig);
        out.push(q);
      }
    }
    return out;
  }

  global.KedinasanParametricGen = {
    SUPPORTED_MODES: ["KED_IPDN", "KED_STIS", "KED_STMKG", "KED_SSN", "KED_STIN", "KED_KEMENHUB", "KED_POLTEKPIN", "PPPK"],
    generateOne,
    generateByMode
  };
})(typeof window !== "undefined" ? window : globalThis);
