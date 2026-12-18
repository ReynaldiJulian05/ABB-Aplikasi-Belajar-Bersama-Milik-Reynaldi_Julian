/* ============================================================================
   27-smpsma-labs-lks.js — Interactive SVG Formula Labs & Auto-Graded LKS
   for SMP (Kelas 7–9) & SMA (Kelas 10–12) inside Ringkasan Materi.
   100% offline Vanilla JS, zero dependencies, pure unit-testable engines.
   ============================================================================ */
(function (global) {
  "use strict";

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  /* ------------------------------------------------------------------------
     1. PURE INTERACTIVE SVG FORMULA LAB ENGINES
     ------------------------------------------------------------------------ */
  function computePythagorasLab(aVal, bVal) {
    const a = Math.max(1, Math.min(20, Number(aVal) || 6));
    const b = Math.max(1, Math.min(20, Number(bVal) || 8));
    const cRaw = Math.sqrt(a * a + b * b);
    const c = round2(cRaw);
    const isTriple = Math.abs(cRaw - Math.round(cRaw)) < 1e-9;
    const area = round2(0.5 * a * b);
    const perimeter = round2(a + b + cRaw);
    const sinT = round2(b / cRaw);
    const cosT = round2(a / cRaw);
    const tanT = round2(b / a);

    // Scale into SVG box (width 320, height 195)
    const maxW = 195;
    const maxH = 125;
    const scale = Math.min(maxW / a, maxH / b);
    const pxA = Math.round(a * scale);
    const pxB = Math.round(b * scale);
    const x0 = 58;
    const y0 = 158;
    const x1 = x0 + pxA;
    const y1 = y0 - pxB;

    const svg = `
      <svg viewBox="0 0 320 195" class="abb-lab-svg" role="img" aria-label="Diagram interaktif segitiga siku-siku Pythagoras">
        <rect x="0" y="0" width="320" height="195" rx="12" class="svg-canvas-bg" />
        <polygon points="${x0},${y0} ${x1},${y0} ${x0},${y1}" class="svg-fill-primary" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round" />
        <rect x="${x0}" y="${y0 - 14}" width="14" height="14" fill="none" stroke="#2563eb" stroke-width="1.8" />
        <text x="${x0 + pxA / 2}" y="${y0 + 20}" text-anchor="middle" font-size="13" font-weight="700" class="svg-label">a = ${a}</text>
        <text x="${x0 - 12}" y="${y0 - pxB / 2 + 4}" text-anchor="end" font-size="13" font-weight="700" class="svg-label-accent">b = ${b}</text>
        <text x="${x0 + pxA / 2 + 12}" y="${y0 - pxB / 2 - 6}" text-anchor="start" font-size="13" font-weight="800" fill="#2563eb">c = ${c}</text>
        <text x="${x1 - 24}" y="${y0 - 7}" font-size="11" font-weight="700" class="svg-label-muted">θ</text>
      </svg>`;

    return {
      a, b, c, isTriple, area, perimeter, sinT, cosT, tanT,
      svg,
      formulaText: `c = √(${a}² + ${b}²) = √(${a * a + b * b}) = ${c}`
    };
  }

  function computeWaveLab(ampVal, freqVal, lambdaVal) {
    const amp = Math.max(1, Math.min(5, Number(ampVal) || 3));
    const freq = Math.max(1, Math.min(6, Number(freqVal) || 2));
    const lambda = Math.max(1, Math.min(12, Number(lambdaVal) || 4));
    const speed = round2(lambda * freq);
    const period = round2(1 / freq);

    const w = 320, h = 185, midY = 95;
    const pxAmp = amp * 12;
    const cycles = Math.max(1.5, Math.min(4.5, freq * 0.75 + 1));
    let pts = [];
    for (let x = 26; x <= 298; x += 3) {
      const t = (x - 26) / (298 - 26);
      const y = midY - Math.sin(t * cycles * Math.PI * 2) * pxAmp;
      pts.push(`${x},${round2(y)}`);
    }
    const oneWavePx = Math.round((298 - 26) / cycles);
    const lStart = 26;
    const lEnd = Math.min(294, lStart + oneWavePx);

    const svg = `
      <svg viewBox="0 0 ${w} ${h}" class="abb-lab-svg" role="img" aria-label="Diagram interaktif gelombang transversal">
        <rect x="0" y="0" width="${w}" height="${h}" rx="12" class="svg-canvas-bg" />
        <line x1="20" y1="${midY}" x2="302" y2="${midY}" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.4" />
        <polyline points="${pts.join(" ")}" fill="none" stroke="#0891b2" stroke-width="3" stroke-linecap="round" />
        <line x1="${lStart + Math.round(oneWavePx / 4)}" y1="${midY}" x2="${lStart + Math.round(oneWavePx / 4)}" y2="${midY - pxAmp}" stroke="#dc2626" stroke-width="2" />
        <text x="${lStart + Math.round(oneWavePx / 4) + 6}" y="${midY - pxAmp / 2 + 4}" font-size="11.5" font-weight="700" fill="#dc2626">A = ${amp} cm</text>
        <line x1="${lStart}" y1="24" x2="${lEnd}" y2="24" stroke="#7c3aed" stroke-width="2" />
        <line x1="${lStart}" y1="19" x2="${lStart}" y2="29" stroke="#7c3aed" stroke-width="2" />
        <line x1="${lEnd}" y1="19" x2="${lEnd}" y2="29" stroke="#7c3aed" stroke-width="2" />
        <text x="${Math.round((lStart + lEnd) / 2)}" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">λ = ${lambda} m</text>
        <text x="160" y="172" text-anchor="middle" font-size="12" font-weight="700" class="svg-label">v = λ · f = ${speed} m/s  •  T = ${period} s</text>
      </svg>`;

    return { amp, freq, lambda, speed, period, svg };
  }

  function computeOhmLab(vVal, r1Val, r2Val, modeVal) {
    const v = Math.max(1, Math.min(36, Number(vVal) || 12));
    const r1 = Math.max(1, Math.min(30, Number(r1Val) || 6));
    const r2 = Math.max(1, Math.min(30, Number(r2Val) || 3));
    const mode = modeVal === "paralel" ? "paralel" : "seri";

    const rTotal = mode === "seri"
      ? round2(r1 + r2)
      : round2((r1 * r2) / (r1 + r2));
    const current = round2(v / rTotal);
    const power = round2(v * current);

    const circuitBody = mode === "seri"
      ? `
        <path d="M52,55 L95,55 M145,55 L178,55 M228,55 L268,55 L268,140 L52,140 L52,110 M52,82 L52,55" fill="none" stroke="#2563eb" stroke-width="2.5" />
        <rect x="95" y="43" width="50" height="24" rx="5" class="svg-resistor" stroke="#ea580c" stroke-width="2" />
        <text x="120" y="59" text-anchor="middle" font-size="11.5" font-weight="700" class="svg-label">R₁=${r1}Ω</text>
        <rect x="178" y="43" width="50" height="24" rx="5" class="svg-resistor" stroke="#ea580c" stroke-width="2" />
        <text x="203" y="59" text-anchor="middle" font-size="11.5" font-weight="700" class="svg-label">R₂=${r2}Ω</text>
      `
      : `
        <path d="M52,55 L110,55 L110,38 L138,38 M192,38 L220,38 L220,55 L268,55 L268,140 L52,140 L52,110 M52,82 L52,55 M110,55 L110,82 L138,82 M192,82 L220,82 L220,55" fill="none" stroke="#2563eb" stroke-width="2.5" />
        <rect x="138" y="26" width="54" height="24" rx="5" class="svg-resistor" stroke="#ea580c" stroke-width="2" />
        <text x="165" y="42" text-anchor="middle" font-size="11.5" font-weight="700" class="svg-label">R₁=${r1}Ω</text>
        <rect x="138" y="70" width="54" height="24" rx="5" class="svg-resistor" stroke="#ea580c" stroke-width="2" />
        <text x="165" y="86" text-anchor="middle" font-size="11.5" font-weight="700" class="svg-label">R₂=${r2}Ω</text>
      `;

    const svg = `
      <svg viewBox="0 0 320 185" class="abb-lab-svg" role="img" aria-label="Diagram interaktif rangkaian listrik Hukum Ohm">
        <rect x="0" y="0" width="320" height="185" rx="12" class="svg-canvas-bg" />
        ${circuitBody}
        <line x1="38" y1="82" x2="66" y2="82" stroke="#16a34a" stroke-width="3.2" />
        <line x1="44" y1="92" x2="60" y2="92" stroke="#dc2626" stroke-width="2.5" />
        <line x1="52" y1="92" x2="52" y2="110" stroke="#2563eb" stroke-width="2.5" />
        <text x="20" y="99" font-size="12" font-weight="800" fill="#16a34a">${v}V</text>
        <text x="160" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">→ Arus I = ${current} A →</text>
        <text x="160" y="168" text-anchor="middle" font-size="12" font-weight="700" class="svg-label">R_total = ${rTotal} Ω  •  Daya P = ${power} W</text>
      </svg>`;

    return { v, r1, r2, mode, rTotal, current, power, svg };
  }

  function computeEquilibriumLab(shiftDVal, shiftSVal) {
    const dShift = Math.max(-3, Math.min(3, Number(shiftDVal) || 0));
    const sShift = Math.max(-3, Math.min(3, Number(shiftSVal) || 0));

    // Demand: P = (10 + dShift) - Q; Supply: P = (2 - sShift) + Q
    // Equilibrium: 2Q = 8 + dShift + sShift -> Q* = 4 + (dShift + sShift)/2
    // P* = (10 + dShift) - Q* = 6 + (dShift - sShift)/2
    const qStar = round2(4 + (dShift + sShift) / 2);
    const pStar = round2(6 + (dShift - sShift) / 2);

    const toX = (q) => round2(46 + q * 28);
    const toY = (p) => round2(158 - p * 12);

    const dY1 = toY(Math.min(11, Math.max(1, 10 + dShift - 1)));
    const dY2 = toY(Math.min(11, Math.max(1, 10 + dShift - 7)));
    const sY1 = toY(Math.min(11, Math.max(1, 2 - sShift + 1)));
    const sY2 = toY(Math.min(11, Math.max(1, 2 - sShift + 7)));
    const ex = toX(qStar);
    const ey = toY(pStar);

    let insight = "Pasar berada di titik keseimbangan awal (P*=6, Q*=4).";
    if (dShift > 0 && sShift === 0) insight = "Permintaan naik (kurva D geser kanan) → Harga P* naik & Kuantitas Q* bertambah.";
    else if (dShift < 0 && sShift === 0) insight = "Permintaan turun (kurva D geser kiri) → Harga P* turun & Kuantitas Q* berkurang.";
    else if (sShift > 0 && dShift === 0) insight = "Penawaran naik (kurva S geser kanan) → Harga P* turun & Kuantitas Q* bertambah.";
    else if (sShift < 0 && dShift === 0) insight = "Penawaran turun (kurva S geser kiri) → Harga P* naik & Kuantitas Q* berkurang.";
    else if (dShift !== 0 || sShift !== 0) insight = `Pergeseran ganda: Harga keseimbangan baru P* = ${pStar} ribu, Kuantitas Q* = ${qStar} unit.`;

    const svg = `
      <svg viewBox="0 0 320 185" class="abb-lab-svg" role="img" aria-label="Diagram interaktif kurva permintaan dan penawaran">
        <rect x="0" y="0" width="320" height="185" rx="12" class="svg-canvas-bg" />
        <line x1="46" y1="22" x2="46" y2="158" stroke="#64748b" stroke-width="2" />
        <line x1="46" y1="158" x2="292" y2="158" stroke="#64748b" stroke-width="2" />
        <text x="36" y="28" text-anchor="end" font-size="11" font-weight="700" class="svg-label">P</text>
        <text x="292" y="173" text-anchor="end" font-size="11" font-weight="700" class="svg-label">Q</text>
        <line x1="${toX(1)}" y1="${toY(9)}" x2="${toX(7)}" y2="${toY(3)}" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.4" />
        <line x1="${toX(1)}" y1="${toY(3)}" x2="${toX(7)}" y2="${toY(9)}" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.4" />
        <line x1="${toX(1)}" y1="${dY1}" x2="${toX(7)}" y2="${dY2}" stroke="#dc2626" stroke-width="2.8" />
        <text x="${toX(7) + 6}" y="${dY2 + 4}" font-size="12" font-weight="800" fill="#dc2626">D</text>
        <line x1="${toX(1)}" y1="${sY1}" x2="${toX(7)}" y2="${sY2}" stroke="#16a34a" stroke-width="2.8" />
        <text x="${toX(7) + 6}" y="${sY2 + 4}" font-size="12" font-weight="800" fill="#16a34a">S</text>
        <line x1="46" y1="${ey}" x2="${ex}" y2="${ey}" stroke="#2563eb" stroke-dasharray="3 3" stroke-width="1.5" />
        <line x1="${ex}" y1="${ey}" x2="${ex}" y2="158" stroke="#2563eb" stroke-dasharray="3 3" stroke-width="1.5" />
        <circle cx="${ex}" cy="${ey}" r="5.5" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
        <text x="${ex + 8}" y="${ey - 6}" font-size="11.5" font-weight="800" fill="#2563eb">E(${qStar}, ${pStar})</text>
      </svg>`;

    return { dShift, sShift, qStar, pStar, insight, svg };
  }

  /* ------------------------------------------------------------------------
     2. GRADE-SPECIFIC INTERACTIVE LKS WORKSHEETS (KELAS 7–12)
     ------------------------------------------------------------------------ */
  const LKS_BY_GRADE = {
    7: {
      title: "LKS Interaktif Kelas 7 SMP — Aljabar, Ekosistem & Teks Deskripsi",
      items: [
        { id: "l7-1", mapel: "Matematika", type: "number", prompt: "Selesaikan persamaan linear: 3x + 5 = 20. Berapakah nilai x?", answer: 5, explain: "3x = 20 - 5 = 15, maka x = 15 / 3 = 5." },
        { id: "l7-2", mapel: "IPA", type: "select", prompt: "Hubungan antara ikan remora (untung) dan ikan hiu (tidak dirugikan/diuntungkan) disebut simbiosis...", options: ["Mutualisme", "Komensalisme", "Parasitisme", "Predasi"], answer: "Komensalisme", explain: "Komensalisme menguntungkan satu pihak sedangkan pihak lain netral." },
        { id: "l7-3", mapel: "Matematika", type: "number", prompt: "Suhu ruang awalnya -4°C lalu naik 11°C. Suhu akhir ruang adalah ... °C.", answer: 7, explain: "-4 + 11 = 7°C." },
        { id: "l7-4", mapel: "Pendidikan Pancasila", type: "select", prompt: "Tanggal lahirnya Pancasila yang diperingati setiap tahun berdasarkan pidato Bung Karno di BPUPKI adalah...", options: ["17 Agustus 1945", "18 Agustus 1945", "1 Juni 1945", "22 Juni 1945"], answer: "1 Juni 1945", explain: "Bung Karno menyampaikan rumusan Pancasila pada 1 Juni 1945." }
      ]
    },
    8: {
      title: "LKS Interaktif Kelas 8 SMP — Pythagoras, Usaha-Gelombang & Eksplanasi",
      items: [
        { id: "l8-1", mapel: "Matematika", type: "number", prompt: "Segitiga siku-siku memiliki alas a = 9 cm dan tinggi b = 12 cm. Panjang sisi miring c adalah ... cm.", answer: 15, explain: "c = √(9² + 12²) = √(81 + 144) = √225 = 15 cm." },
        { id: "l8-2", mapel: "IPA", type: "number", prompt: "Gelombang memiliki frekuensi f = 4 Hz dan panjang gelombang λ = 5 m. Cepat rambat gelombang v = ... m/s.", answer: 20, explain: "v = λ × f = 5 × 4 = 20 m/s." },
        { id: "l8-3", mapel: "IPA", type: "number", prompt: "Gaya F = 30 N mendorong balok berpindah sejauh s = 4 m. Besar usaha W = ... Joule.", answer: 120, explain: "W = F × s = 30 × 4 = 120 J." },
        { id: "l8-4", mapel: "Bahasa Indonesia", type: "select", prompt: "Teks yang menjelaskan proses terjadinya fenomena alam atau sosial secara sebab-akibat disebut teks...", options: ["Deskripsi", "Eksplanasi", "Prosedur", "Persuasi"], answer: "Eksplanasi", explain: "Teks eksplanasi berfokus pada hubungan sebab-akibat fenomena." }
      ]
    },
    9: {
      title: "LKS Interaktif Kelas 9 SMP — Bangun Ruang, Listrik & Pewarisan Sifat",
      items: [
        { id: "l9-1", mapel: "IPA", type: "number", prompt: "Dua resistor R₁ = 6 Ω dan R₂ = 4 Ω dirangkai SERI pada tegangan 20 V. Arus listrik I = ... Ampere.", answer: 2, explain: "R_total = 6 + 4 = 10 Ω. I = V / R = 20 / 10 = 2 A." },
        { id: "l9-2", mapel: "Matematika", type: "number", prompt: "Fungsi kuadrat f(x) = x² - 6x + 8 memiliki sumbu simetri x = ...", answer: 3, explain: "x_p = -b / (2a) = 6 / 2 = 3." },
        { id: "l9-3", mapel: "IPA", type: "select", prompt: "Persilangan monohibrid dominan penuh Aa × Aa menghasilkan rasio fenotipe dominan : resesif sebesar...", options: ["1 : 1", "2 : 1", "3 : 1", "9 : 3 : 3 : 1"], answer: "3 : 1", explain: "Genotipe AA, Aa, Aa tampil dominan (3) dan aa tampil resesif (1)." },
        { id: "l9-4", mapel: "IPS", type: "select", prompt: "Kebijakan pemerintah membatasi jumlah fisik barang impor yang boleh masuk ke dalam negeri disebut...", options: ["Tarif", "Kuota", "Subsidi", "Dumping"], answer: "Kuota", explain: "Kuota adalah pembatasan volume/jumlah barang impor." }
      ]
    },
    10: {
      title: "LKS Interaktif Kelas 10 SMA — Eksponen, GLBB, Atom & Equilibrium",
      items: [
        { id: "l10-1", mapel: "Matematika", type: "number", prompt: "Hitung nilai dari ²log(32) = ...", answer: 5, explain: "Karena 2⁵ = 32, maka ²log(32) = 5." },
        { id: "l10-2", mapel: "Fisika", type: "number", prompt: "Mobil diam (v₀ = 0) dipercepat a = 3 m/s² selama t = 6 s. Kecepatan akhirnya v_t = ... m/s.", answer: 18, explain: "v_t = v₀ + a·t = 0 + 3 × 6 = 18 m/s." },
        { id: "l10-3", mapel: "Kimia", type: "select", prompt: "Atom Natrium (₁₁Na) memiliki konfigurasi elektron kulit K, L, M yaitu...", options: ["2, 8, 1", "2, 8, 2", "2, 7, 2", "2, 6, 3"], answer: "2, 8, 1", explain: "Jumlah elektron 11 mengisi kulit K=2, L=8, M=1 (elektron valensi 1)." },
        { id: "l10-4", mapel: "Ekonomi", type: "select", prompt: "Jika kurva permintaan (D) bergeser ke kanan sementara penawaran (S) tetap, maka harga keseimbangan (P*) akan...", options: ["Tetap", "Naik", "Turun", "Menjadi nol"], answer: "Naik", explain: "Kenaikan permintaan mendorong harga keseimbangan P* dan kuantitas Q* naik." }
      ]
    },
    11: {
      title: "LKS Interaktif Kelas 11 SMA — Turunan, Fluida, pH & Pendapatan Nasional",
      items: [
        { id: "l11-1", mapel: "Matematika", type: "number", prompt: "Jika f(x) = 3x² + 4x - 5, berapakah nilai turunan pertama f'(2)?", answer: 16, explain: "f'(x) = 6x + 4, sehingga f'(2) = 6(2) + 4 = 16." },
        { id: "l11-2", mapel: "Fisika", type: "number", prompt: "Tekanan hidrostatis air (ρ = 1000 kg/m³, g = 10 m/s²) pada kedalaman h = 3 m adalah ... kPa.", answer: 30, explain: "P = ρ·g·h = 1000 × 10 × 3 = 30.000 Pa = 30 kPa." },
        { id: "l11-3", mapel: "Kimia", type: "number", prompt: "Larutan asam kuat HCl 0,01 M (10⁻² M) memiliki nilai pH sebesar...", answer: 2, explain: "pH = -log[H⁺] = -log(10⁻²) = 2." },
        { id: "l11-4", mapel: "Biologi", type: "select", prompt: "Pembuluh darah yang membawa darah kaya CO₂ dari bilik kanan jantung menuju paru-paru adalah...", options: ["Aorta", "Arteri pulmonalis", "Vena pulmonalis", "Vena kava"], answer: "Arteri pulmonalis", explain: "Arteri pulmonalis mengalirkan darah kotor dari jantung ke paru-paru." }
      ]
    },
    12: {
      title: "LKS Interaktif Kelas 12 SMA — Integral, Listrik Dinamis, Genetika & SIG",
      items: [
        { id: "l12-1", mapel: "Matematika", type: "number", prompt: "Hitung nilai integral tentu ∫₀² (3x² + 2x) dx = ...", answer: 12, explain: "[x³ + x²]₀² = (8 + 4) - 0 = 12." },
        { id: "l12-2", mapel: "Fisika", type: "number", prompt: "Dua resistor 6 Ω dan 3 Ω dipasang PARALEL pada sumber 12 V. Kuat arus total I = ... Ampere.", answer: 6, explain: "R_p = (6×3)/(6+3) = 2 Ω. I = V / R_p = 12 / 2 = 6 A." },
        { id: "l12-3", mapel: "Geografi", type: "select", prompt: "Teknik menumpangsusunkan beberapa layer peta tematik dalam Sistem Informasi Geografis (SIG) disebut...", options: ["Buffering", "Overlay", "Interpolasi", "Digitasi"], answer: "Overlay", explain: "Overlay menggabungkan beberapa layer peta untuk analisis keruangan." },
        { id: "l12-4", mapel: "Kimia", type: "select", prompt: "Pada sel volta (galvani), reaksi oksidasi selalu terjadi di elektroda...", options: ["Katoda (+)", "Anoda (-)", "Jembatan garam", "Larutan elektrolit"], answer: "Anoda (-)", explain: "Ingat KRAO (Katoda Reduksi, Anoda Oksidasi); pada sel volta Anoda bermuatan negatif." }
      ]
    }
  };

  function gradeLksSubmission(grade, answersMap) {
    const sheet = LKS_BY_GRADE[grade] || LKS_BY_GRADE[8];
    const ans = answersMap || {};
    let correct = 0;
    const details = sheet.items.map((item) => {
      const raw = ans[item.id];
      let ok = false;
      if (raw !== undefined && raw !== null && String(raw).trim() !== "") {
        if (item.type === "number") {
          const parsed = Number(String(raw).replace(",", "."));
          ok = Number.isFinite(parsed) && Math.abs(parsed - item.answer) < 0.01;
        } else {
          ok = String(raw).trim().toLowerCase() === String(item.answer).trim().toLowerCase();
        }
      }
      if (ok) correct++;
      return { id: item.id, ok, expected: item.answer, explain: item.explain };
    });
    const total = sheet.items.length;
    return {
      grade,
      correct,
      total,
      scorePct: total ? Math.round((correct / total) * 100) : 0,
      details
    };
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE LAB + LKS UI CONTROLLER INSIDE SMP/SMA RINGKASAN MATERI
     ------------------------------------------------------------------------ */
  const LabsController = {
    activePanel: "labs", // "labs" | "lks" | "ringkasan"
    activeLab: "pythagoras",
    params: {
      pythagoras: { a: 6, b: 8 },
      wave: { amp: 3, freq: 2, lambda: 4 },
      ohm: { v: 12, r1: 6, r2: 3, mode: "paralel" },
      equilibrium: { dShift: 1, sShift: 0 }
    },
    lksChecked: {},

    computePythagorasLab,
    computeWaveLab,
    computeOhmLab,
    computeEquilibriumLab,

    setMateriPanel(panel) {
      this.activePanel = panel || "labs";
      if (typeof app !== "undefined" && typeof app.renderSmpSmaStageOnly === "function") {
        app.renderSmpSmaStageOnly();
      }
    },

    focusLab(labId) {
      this.activePanel = "labs";
      this.activeLab = labId || "pythagoras";
      if (typeof app !== "undefined" && typeof app.renderSmpSmaStageOnly === "function") {
        app.renderSmpSmaStageOnly();
      }
    },

    updateParam(labId, key, val) {
      if (!this.params[labId]) return;
      this.params[labId][key] = key === "mode" ? String(val) : Number(val);
      this.renderActiveLabBody();
    },

    renderActiveLabBody() {
      const host = document.getElementById("abbActiveLabBody");
      if (!host) return;
      const lab = this.activeLab;

      if (lab === "pythagoras") {
        const p = this.params.pythagoras;
        const res = computePythagorasLab(p.a, p.b);
        host.innerHTML = `
          <div class="abb-lab-grid">
            <div class="abb-lab-visual">${res.svg}</div>
            <div class="abb-lab-controls">
              <div class="abb-lab-badge-row">
                <span class="badge badge-tiu">Matematika SMP &amp; SMA</span>
                ${res.isTriple ? `<span class="badge badge-mudah">✨ Tripel Pythagoras (${res.a}, ${res.b}, ${res.c})</span>` : ""}
              </div>
              <label class="abb-slider-row">
                <span>Alas (a): <strong>${res.a}</strong></span>
                <input type="range" min="3" max="15" step="1" value="${res.a}" oninput="window.ABB_SMPSMA_LABS.updateParam('pythagoras','a',this.value)" />
              </label>
              <label class="abb-slider-row">
                <span>Tinggi (b): <strong>${res.b}</strong></span>
                <input type="range" min="3" max="15" step="1" value="${res.b}" oninput="window.ABB_SMPSMA_LABS.updateParam('pythagoras','b',this.value)" />
              </label>
              <div class="abb-lab-formula">${escHtml(res.formulaText)}</div>
              <div class="abb-lab-metrics">
                <div><span>Sisi Miring (c)</span><strong>${res.c}</strong></div>
                <div><span>Luas (½ab)</span><strong>${res.area}</strong></div>
                <div><span>sin θ / cos θ</span><strong>${res.sinT} / ${res.cosT}</strong></div>
                <div><span>tan θ (b/a)</span><strong>${res.tanT}</strong></div>
              </div>
            </div>
          </div>`;
        return;
      }

      if (lab === "wave") {
        const p = this.params.wave;
        const res = computeWaveLab(p.amp, p.freq, p.lambda);
        host.innerHTML = `
          <div class="abb-lab-grid">
            <div class="abb-lab-visual">${res.svg}</div>
            <div class="abb-lab-controls">
              <div class="abb-lab-badge-row">
                <span class="badge badge-pk">IPA &amp; Fisika Gelombang</span>
              </div>
              <label class="abb-slider-row">
                <span>Amplitudo (A): <strong>${res.amp} cm</strong></span>
                <input type="range" min="1" max="5" step="1" value="${res.amp}" oninput="window.ABB_SMPSMA_LABS.updateParam('wave','amp',this.value)" />
              </label>
              <label class="abb-slider-row">
                <span>Frekuensi (f): <strong>${res.freq} Hz</strong></span>
                <input type="range" min="1" max="6" step="1" value="${res.freq}" oninput="window.ABB_SMPSMA_LABS.updateParam('wave','freq',this.value)" />
              </label>
              <label class="abb-slider-row">
                <span>Panjang Gelombang (λ): <strong>${res.lambda} m</strong></span>
                <input type="range" min="2" max="10" step="1" value="${res.lambda}" oninput="window.ABB_SMPSMA_LABS.updateParam('wave','lambda',this.value)" />
              </label>
              <div class="abb-lab-formula">v = λ × f = ${res.lambda} × ${res.freq} = ${res.speed} m/s</div>
              <div class="abb-lab-metrics">
                <div><span>Cepat Rambat (v)</span><strong>${res.speed} m/s</strong></div>
                <div><span>Periode (T = 1/f)</span><strong>${res.period} s</strong></div>
              </div>
            </div>
          </div>`;
        return;
      }

      if (lab === "ohm") {
        const p = this.params.ohm;
        const res = computeOhmLab(p.v, p.r1, p.r2, p.mode);
        host.innerHTML = `
          <div class="abb-lab-grid">
            <div class="abb-lab-visual">${res.svg}</div>
            <div class="abb-lab-controls">
              <div class="abb-lab-badge-row">
                <span class="badge badge-twk">IPA &amp; Fisika Listrik Dinamis</span>
                <div style="display:flex;gap:4px;">
                  <button type="button" class="btn btn-sm ${res.mode === "seri" ? "btn-primary" : ""}" onclick="window.ABB_SMPSMA_LABS.updateParam('ohm','mode','seri')">Seri</button>
                  <button type="button" class="btn btn-sm ${res.mode === "paralel" ? "btn-primary" : ""}" onclick="window.ABB_SMPSMA_LABS.updateParam('ohm','mode','paralel')">Paralel</button>
                </div>
              </div>
              <label class="abb-slider-row">
                <span>Tegangan (V): <strong>${res.v} Volt</strong></span>
                <input type="range" min="3" max="24" step="3" value="${res.v}" oninput="window.ABB_SMPSMA_LABS.updateParam('ohm','v',this.value)" />
              </label>
              <label class="abb-slider-row">
                <span>Hambatan R₁: <strong>${res.r1} Ω</strong></span>
                <input type="range" min="2" max="20" step="1" value="${res.r1}" oninput="window.ABB_SMPSMA_LABS.updateParam('ohm','r1',this.value)" />
              </label>
              <label class="abb-slider-row">
                <span>Hambatan R₂: <strong>${res.r2} Ω</strong></span>
                <input type="range" min="2" max="20" step="1" value="${res.r2}" oninput="window.ABB_SMPSMA_LABS.updateParam('ohm','r2',this.value)" />
              </label>
              <div class="abb-lab-formula">I = V / R_total = ${res.v} / ${res.rTotal} = ${res.current} A</div>
              <div class="abb-lab-metrics">
                <div><span>R_total (${res.mode})</span><strong>${res.rTotal} Ω</strong></div>
                <div><span>Arus Listrik (I)</span><strong>${res.current} A</strong></div>
                <div><span>Daya Listrik (P)</span><strong>${res.power} W</strong></div>
              </div>
            </div>
          </div>`;
        return;
      }

      // Equilibrium Economics Lab
      const p = this.params.equilibrium;
      const res = computeEquilibriumLab(p.dShift, p.sShift);
      host.innerHTML = `
        <div class="abb-lab-grid">
          <div class="abb-lab-visual">${res.svg}</div>
          <div class="abb-lab-controls">
            <div class="abb-lab-badge-row">
              <span class="badge badge-tkp">IPS &amp; Ekonomi Mikro</span>
            </div>
            <label class="abb-slider-row">
              <span>Pergeseran Permintaan (ΔD): <strong>${res.dShift > 0 ? "+" + res.dShift : res.dShift}</strong></span>
              <input type="range" min="-3" max="3" step="1" value="${res.dShift}" oninput="window.ABB_SMPSMA_LABS.updateParam('equilibrium','dShift',this.value)" />
            </label>
            <label class="abb-slider-row">
              <span>Pergeseran Penawaran (ΔS): <strong>${res.sShift > 0 ? "+" + res.sShift : res.sShift}</strong></span>
              <input type="range" min="-3" max="3" step="1" value="${res.sShift}" oninput="window.ABB_SMPSMA_LABS.updateParam('equilibrium','sShift',this.value)" />
            </label>
            <div class="abb-lab-formula">${escHtml(res.insight)}</div>
            <div class="abb-lab-metrics">
              <div><span>Harga Keseimbangan (P*)</span><strong>Rp ${res.pStar} rb</strong></div>
              <div><span>Kuantitas (Q*)</span><strong>${res.qStar} unit</strong></div>
            </div>
          </div>
        </div>`;
    },

    checkGradeLks(grade) {
      const sheet = LKS_BY_GRADE[grade] || LKS_BY_GRADE[8];
      const answers = {};
      sheet.items.forEach((item) => {
        const el = document.getElementById("abbLksInput_" + item.id);
        if (el) answers[item.id] = el.value;
      });
      const graded = gradeLksSubmission(grade, answers);
      this.lksChecked[grade] = { answers, graded };

      graded.details.forEach((d) => {
        const fb = document.getElementById("abbLksFb_" + d.id);
        if (!fb) return;
        fb.style.display = "block";
        fb.className = "abb-lks-fb " + (d.ok ? "ok" : "bad");
        fb.innerHTML = d.ok
          ? `✅ <strong>Benar!</strong> ${escHtml(d.explain)}`
          : `❌ <strong>Belum tepat.</strong> Kunci: <strong>${escHtml(d.expected)}</strong> — ${escHtml(d.explain)}`;
      });

      const resEl = document.getElementById("abbLksScoreBanner");
      if (resEl) {
        resEl.style.display = "flex";
        resEl.innerHTML = `
          <strong>📊 Skor LKS Kelas ${grade}: ${graded.correct} / ${graded.total} (${graded.scorePct}%)</strong>
          <span>${graded.scorePct >= 75 ? "🎉 Keren! Penguasaan konsep sangat baik." : "💡 Pelajari pembahasan merah di atas lalu coba lagi."}</span>`;
      }
      if (typeof app !== "undefined" && typeof app.showToast === "function") {
        app.showToast(`📝 LKS Kelas ${grade} dinilai: ${graded.correct}/${graded.total} (${graded.scorePct}%)`);
      }
    },

    resetGradeLks(grade) {
      delete this.lksChecked[grade];
      if (typeof app !== "undefined" && typeof app.renderSmpSmaStageOnly === "function") {
        app.renderSmpSmaStageOnly();
      }
    },

    renderMateriSuite(stage, grade, meta, studyModules) {
      const sheet = LKS_BY_GRADE[grade] || LKS_BY_GRADE[8];
      const panel = this.activePanel;
      const savedLks = this.lksChecked[grade];

      const switcherHtml = `
        <div class="abb-materi-suite-head">
          <div>
            <h3 style="margin:0 0 3px;">📚 Perpustakaan Interaktif — ${meta.jenjang} Kelas ${grade} (Fase ${meta.fase})</h3>
            <small style="color:var(--text-muted);">Eksplorasi Lab Rumus Live, kerjakan LKS Interaktif otomatis, dan pelajari Ringkasan + Galeri SVG offline.</small>
          </div>
          <div class="abb-materi-pills" role="tablist">
            <button type="button" class="abb-mpill ${panel === "labs" ? "active" : ""}" onclick="window.ABB_SMPSMA_LABS.setMateriPanel('labs')">🧪 Lab Rumus Live</button>
            <button type="button" class="abb-mpill ${panel === "lks" ? "active" : ""}" onclick="window.ABB_SMPSMA_LABS.setMateriPanel('lks')">📝 LKS Kelas ${grade}</button>
            <button type="button" class="abb-mpill ${panel === "ringkasan" ? "active" : ""}" onclick="window.ABB_SMPSMA_LABS.setMateriPanel('ringkasan')">📖 Ringkasan &amp; SVG (${studyModules.length})</button>
          </div>
        </div>`;

      if (panel === "labs") {
        const tabs = [
          { id: "pythagoras", label: "📐 Pythagoras & Trig" },
          { id: "wave", label: "🌊 Gelombang (v=λf)" },
          { id: "ohm", label: "⚡ Hukum Ohm & Sirkuit" },
          { id: "equilibrium", label: "📈 Kurva Ekonomi (D/S)" }
        ];
        stage.innerHTML = `
          ${switcherHtml}
          <div class="abb-lab-card">
            <div class="abb-lab-tabs">
              ${tabs.map((t) => `<button type="button" class="abb-lab-tab ${this.activeLab === t.id ? "active" : ""}" onclick="window.ABB_SMPSMA_LABS.focusLab('${t.id}')">${t.label}</button>`).join("")}
            </div>
            <div id="abbActiveLabBody"></div>
          </div>`;
        this.renderActiveLabBody();
        return;
      }

      if (panel === "lks") {
        stage.innerHTML = `
          ${switcherHtml}
          <div class="abb-lks-card">
            <div class="abb-lks-header">
              <div>
                <strong>${escHtml(sheet.title)}</strong>
                <div style="font-size:0.82rem;color:var(--text-muted);">Isi jawaban angka atau pilih konsep yang tepat, lalu klik <em>Cek Jawaban LKS</em>.</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" onclick="window.ABB_SMPSMA_LABS.checkGradeLks(${grade})">✅ Cek Jawaban LKS</button>
                <button type="button" class="btn btn-sm" onclick="window.ABB_SMPSMA_LABS.resetGradeLks(${grade})">🔄 Reset</button>
              </div>
            </div>
            <div id="abbLksScoreBanner" class="abb-lks-score" style="display:${savedLks ? "flex" : "none"};">
              ${savedLks ? `<strong>📊 Skor LKS Kelas ${grade}: ${savedLks.graded.correct} / ${savedLks.graded.total} (${savedLks.graded.scorePct}%)</strong>` : ""}
            </div>
            <div class="abb-lks-items">
              ${sheet.items.map((item, idx) => {
                const prevVal = savedLks && savedLks.answers ? (savedLks.answers[item.id] ?? "") : "";
                const inputHtml = item.type === "select"
                  ? `<select id="abbLksInput_${item.id}" class="abb-lks-input">
                      <option value="">-- Pilih Jawaban --</option>
                      ${item.options.map((opt) => `<option value="${escHtml(opt)}" ${prevVal === opt ? "selected" : ""}>${escHtml(opt)}</option>`).join("")}
                     </select>`
                  : `<input type="number" step="any" id="abbLksInput_${item.id}" class="abb-lks-input" placeholder="Ketik angka..." value="${escHtml(prevVal)}" />`;
                return `
                  <div class="abb-lks-row">
                    <div class="abb-lks-q">
                      <span class="badge" style="background:${meta.color};color:#fff;">${idx + 1}. ${escHtml(item.mapel)}</span>
                      <span>${escHtml(item.prompt)}</span>
                    </div>
                    <div class="abb-lks-ctrl">${inputHtml}</div>
                    <div id="abbLksFb_${item.id}" class="abb-lks-fb" style="display:none;"></div>
                  </div>`;
              }).join("")}
            </div>
          </div>`;
        return;
      }

      // Ringkasan & Galeri SVG (original accordion modules)
      stage.innerHTML = `
        ${switcherHtml}
        ${studyModules.map((mod, idx) => `
          <details class="materi-acc" ${idx === 0 ? "open" : ""}>
            <summary>${mod.title}<span>▼</span></summary>
            <div class="materi-body">${mod.body}</div>
          </details>`).join("")}
      `;
    }
  };

  global.ABB_SMPSMA_LABS = LabsController;
  global.ABB_SMPSMA_LKS = { LKS_BY_GRADE, gradeLksSubmission };

  // Hook into app.renderSmpSmaStageOnly cleanly
  if (typeof app !== "undefined" && typeof app.renderSmpSmaStageOnly === "function") {
    const _prevRenderStage = app.renderSmpSmaStageOnly.bind(app);
    app.renderSmpSmaStageOnly = function () {
      if (this.smpsmaSubtab === "materi" && global.ABB_SMPSMA_DATA) {
        const stage = document.getElementById("smpsmaStageContainer");
        const k = this.smpsmaActiveGrade;
        const m = global.ABB_SMPSMA_DATA.GRADE_META[k];
        if (stage && m) {
          const mods = (global.ABB_SMPSMA_DATA.STUDY_MODULES && global.ABB_SMPSMA_DATA.STUDY_MODULES[m.jenjang]) || [];
          LabsController.renderMateriSuite(stage, k, m, mods);
          return;
        }
      }
      return _prevRenderStage();
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
