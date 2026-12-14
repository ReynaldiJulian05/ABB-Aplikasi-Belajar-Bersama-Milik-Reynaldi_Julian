/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/01-engine-v13.js */
/* ============================================================================
- ABB_V13_ENGINE v13.0.1 — Universal Text & Visual Question Factory (Offline)
- Attribution: Reynaldi Julian
- Note       : 100% Gratis untuk Pendidikan
- Refs       : IEEE [30], [50]-[64]
- ============================================================================ */
(function (global) {
  "use strict";

  const SD_FASE_A = [
    "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "PJOK",
    "Seni Rupa", "Seni Musik", "Seni Tari", "Pendidikan Agama & Budi Pekerti"
  ];
  const SD_FASE_B = [
    "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPAS", "Bahasa Inggris",
    "PJOK", "Seni Rupa", "Seni Musik", "Seni Tari", "Pendidikan Agama & Budi Pekerti"
  ];
  const SD_FASE_C = [
    "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPAS", "Bahasa Inggris",
    "PJOK", "Seni Rupa", "Seni Musik", "Seni Tari", "Pendidikan Agama & Budi Pekerti"
  ];

  const SUBJECT_CATALOG = {
    pknstan: ["TWK", "TIU", "TKP"],
    snbt: [
      "Penalaran Umum",
      "Pengetahuan & Pemahaman Umum",
      "Pemahaman Bacaan & Menulis",
      "Pengetahuan Kuantitatif",
      "Literasi dalam Bahasa Indonesia",
      "Literasi dalam Bahasa Inggris",
      "Penalaran Matematika"
    ],
    sd_k1: SD_FASE_A.slice(),
    sd_k2: SD_FASE_A.slice(),
    sd_k3: SD_FASE_B.slice(),
    sd_k4: SD_FASE_B.slice(),
    sd_k5: SD_FASE_C.slice(),
    sd_k6: SD_FASE_C.slice()
  };

  const SUBJECT_ALIASES = {
    "pkn": "Pendidikan Pancasila",
    "ppkn": "Pendidikan Pancasila",
    "pendidikan kewarganegaraan": "Pendidikan Pancasila",
    "pendidikan pancasila": "Pendidikan Pancasila",
    "pendidikan pancasila (pkn)": "Pendidikan Pancasila",
    "b. indonesia": "Bahasa Indonesia",
    "bindo": "Bahasa Indonesia",
    "bahasa indonesia": "Bahasa Indonesia",
    "mtk": "Matematika",
    "mat": "Matematika",
    "matematika": "Matematika",
    "ipa": "IPAS",
    "ips": "IPAS",
    "ipas": "IPAS",
    "ilmu pengetahuan alam dan sosial": "IPAS",
    "b. inggris": "Bahasa Inggris",
    "bing": "Bahasa Inggris",
    "bahasa inggris": "Bahasa Inggris",
    "pjok": "PJOK",
    "penjaskes": "PJOK",
    "olahraga": "PJOK",
    "seni rupa": "Seni Rupa",
    "seni musik": "Seni Musik",
    "seni tari": "Seni Tari",
    "pai": "Pendidikan Agama & Budi Pekerti",
    "agama": "Pendidikan Agama & Budi Pekerti",
    "pabp": "Pendidikan Agama & Budi Pekerti",
    "pendidikan agama": "Pendidikan Agama & Budi Pekerti",
    "pendidikan agama & budi pekerti": "Pendidikan Agama & Budi Pekerti",
    "pendidikan agama dan budi pekerti": "Pendidikan Agama & Budi Pekerti",
    "twk": "TWK",
    "tiu": "TIU",
    "tkp": "TKP",
    "pu": "Penalaran Umum",
    "penalaran umum": "Penalaran Umum",
    "ppu": "Pengetahuan & Pemahaman Umum",
    "pengetahuan dan pemahaman umum": "Pengetahuan & Pemahaman Umum",
    "pengetahuan & pemahaman umum": "Pengetahuan & Pemahaman Umum",
    "pbm": "Pemahaman Bacaan & Menulis",
    "pemahaman bacaan dan menulis": "Pemahaman Bacaan & Menulis",
    "pemahaman bacaan & menulis": "Pemahaman Bacaan & Menulis",
    "pk": "Pengetahuan Kuantitatif",
    "pengetahuan kuantitatif": "Pengetahuan Kuantitatif",
    "lbi": "Literasi dalam Bahasa Indonesia",
    "literasi bahasa indonesia": "Literasi dalam Bahasa Indonesia",
    "literasi dalam bahasa indonesia": "Literasi dalam Bahasa Indonesia",
    "lbe": "Literasi dalam Bahasa Inggris",
    "literasi bahasa inggris": "Literasi dalam Bahasa Inggris",
    "literasi dalam bahasa inggris": "Literasi dalam Bahasa Inggris",
    "pm": "Penalaran Matematika",
    "penalaran matematika": "Penalaran Matematika"
  };

  const VISUAL_RATIO = {
    sd_k1: 0.70, sd_k2: 0.70,
    sd_k3: 0.55, sd_k4: 0.55,
    sd_k5: 0.45, sd_k6: 0.45,
    pknstan: 0.40, snbt: 0.40
  };

  const NAMES = [
    "Ani", "Budi", "Citra", "Dimas", "Eka", "Fajar", "Gita", "Hadi",
    "Intan", "Joko", "Kirana", "Lutfi", "Maya", "Naufal", "Putri", "Raka"
  ];
  let _uidCounter = 0;

  function uid(prefix) {
    _uidCounter += 1;
    return `${prefix}-${Date.now().toString(36)}-${_uidCounter.toString(36)}-${Math.floor(Math.random() * 9999).toString(36)}`;
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function gcd(a, b) {
    let x = Math.abs(a), y = Math.abs(b);
    while (y) { const t = y; y = x % y; x = t; }
    return x || 1;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function splitTwoLines(text, maxLen) {
    const words = String(text || "").split(/\s+/);
    let line1 = "", line2 = "";
    for (const w of words) {
      if (!line2 && (line1 + " " + w).trim().length <= maxLen) {
        line1 = (line1 + " " + w).trim();
      } else {
        line2 = (line2 + " " + w).trim();
      }
    }
    return [line1, line2];
  }

  function fmtRp(n) {
    return "Rp" + Math.round(n).toLocaleString("id-ID");
  }

  function fmtLinearEq(a, sign, b, c) {
    const tA = a === 1 ? "x" : `${a}x`;
    const tB = b === 1 ? "y" : `${b}y`;
    return `${tA} ${sign} ${tB} = ${c}`;
  }

  function getModeKey(mode, kelas) {
    const m = String(mode || "").toLowerCase();
    if (m === "sd" || m.startsWith("sd_k")) {
      const k = Math.min(6, Math.max(1, Number(kelas || m.replace("sd_k", "")) || 1));
      return `sd_k${k}`;
    }
    if (m.includes("stan") || m === "skd") return "pknstan";
    return "snbt";
  }

  function getOptionCount(modeKey) {
    if (modeKey === "sd_k1" || modeKey === "sd_k2") return 3;
    if (modeKey.startsWith("sd_")) return 4;
    return 5;
  }

  function getFase(kelas) {
    const k = Number(kelas);
    return k <= 2 ? "A" : k <= 4 ? "B" : "C";
  }

  function normalizeSubject(modeKey, raw) {
    if (!raw) return "ACAK";
    const low = String(raw).trim().toLowerCase();
    if (["all", "semua", "acak", "random", "campur"].includes(low)) return "ACAK";
    const list = SUBJECT_CATALOG[modeKey] || [];
    const exact = list.find(item => item.toLowerCase() === low);
    if (exact) return exact;
    const mapped = SUBJECT_ALIASES[low];
    return mapped && list.includes(mapped) ? mapped : null;
  }

  // Durstenfeld / Modern Fisher-Yates Shuffle [62]
  function durstenfeldShuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Anti-adjacent repeat interleaving pass [55]
  function interleaveByKey(items, keyFn) {
    const pool = durstenfeldShuffle(items);
    const result = [];
    while (pool.length) {
      const lastKey = result.length ? keyFn(result[result.length - 1]) : null;
      const idx = pool.findIndex(it => keyFn(it) !== lastKey);
      result.push(pool.splice(idx >= 0 ? idx : 0, 1)[0]);
    }
    return result;
  }

  function makeOptions(correctLabel, distractorPool, optCount) {
    const cleanCorrect = String(correctLabel).trim();
    const seen = new Set([cleanCorrect.toLowerCase()]);
    const uniqueDistractors = [];
    for (const d of durstenfeldShuffle(distractorPool)) {
      const cd = String(d).trim();
      const key = cd.toLowerCase();
      if (cd && !seen.has(key)) {
        seen.add(key);
        uniqueDistractors.push(cd);
      }
      if (uniqueDistractors.length >= optCount - 1) break;
    }
    const finalLabels = durstenfeldShuffle([cleanCorrect, ...uniqueDistractors]);
    const keys = ["A", "B", "C", "D", "E"];
    return {
      options: finalLabels.map((label, idx) => ({ key: keys[idx], label })),
      answerIndex: finalLabels.indexOf(cleanCorrect)
    };
  }

  function makeNumOptions(correct, optCount, fmt, minVal, hints) {
    const f = fmt || (v => String(v));
    const floor = typeof minVal === "number" ? minVal : -Infinity;
    const pool = new Set([correct]);
    if (Array.isArray(hints)) {
      for (const h of hints) {
        if (typeof h === "number" && Number.isFinite(h) && h >= floor) pool.add(h);
      }
    }
    let spread = Math.max(2, Math.ceil(Math.abs(correct) * 0.25));
    let guard = 0;
    while (pool.size < optCount && guard < 120) {
      guard += 1;
      const cand = correct + rand(1, spread) * (Math.random() < 0.5 ? -1 : 1);
      if (cand >= floor) pool.add(cand);
      if (guard % 20 === 0) spread += 3;
    }
    const vals = durstenfeldShuffle(Array.from(pool).slice(0, optCount));
    const keys = ["A", "B", "C", "D", "E"];
    return {
      options: vals.map((v, i) => ({ key: keys[i], label: f(v) })),
      answerIndex: vals.indexOf(correct)
    };
  }

  function makeTkpOptions(scoredPairs) {
    const shuffled = durstenfeldShuffle(scoredPairs);
    const keys = ["A", "B", "C", "D", "E"];
    const options = shuffled.map((p, i) => ({ key: keys[i], label: p.label, score: p.score }));
    return { options, answerIndex: options.findIndex(o => o.score === 5), scoringType: "tkp_1_5" };
  }

  function svgWrap(w, h, bg, body, maxW) {
    return `<svg viewBox='0 0 ${w} ${h}' xmlns='http://www.w3.org/2000/svg' role='img' style='width:100%;max-width:${maxW || 360}px;height:auto;display:block;margin:0 auto;background:${bg};border-radius:14px;border:1.5px solid #cbd5e1;'>${body}</svg>`;
  }

  function svgBadgeCard(title, mainText, subText, accent, bg) {
    return svgWrap(300, 118, bg || "#f8fafc",
      `<rect x='14' y='12' width='272' height='94' rx='12' fill='#ffffff' stroke='${accent}' stroke-width='2.5'/>` +
      `<rect x='14' y='12' width='272' height='26' rx='10' fill='${accent}'/>` +
      `<text x='150' y='29' font-size='11' font-weight='bold' text-anchor='middle' fill='#ffffff'>${esc(title)}</text>` +
      `<text x='150' y='64' font-size='13' font-weight='bold' text-anchor='middle' fill='#0f172a'>${esc(mainText)}</text>` +
      `<text x='150' y='88' font-size='11' text-anchor='middle' fill='#475569'>${esc(subText || "")}</text>`
    );
  }

  function makeItem(cfg) {
    const isSd = cfg.mode === "sd";
    const subjectLabel = cfg.displaySubject || cfg.mapel;
    return {
      id: uid(isSd ? `sd${cfg.kelas}` : cfg.mode),
      mode: cfg.mode,
      kelas: isSd ? Number(cfg.kelas) : null,
      fase: isSd ? getFase(cfg.kelas) : null,
      mapel: subjectLabel,
      subtes: subjectLabel,
      tipe: cfg.svg ? "visual" : "text",
      templateId: cfg.templateId,
      topik: cfg.topik,
      question: cfg.question,
      ttsText: cfg.ttsText || cfg.question,
      svg: cfg.svg || null,
      options: cfg.options,
      answerIndex: cfg.answerIndex,
      scoringType: cfg.scoringType || "binary",
      tip: cfg.tip,
      catatanBuku: {
        konsep: cfg.konsep || cfg.topik,
        kenapaBenar: cfg.kenapaBenar,
        ringkasan: cfg.ringkasan
      },
      isGenerated: true
    };
  }

  function questionSignature(q) {
    const norm = String(q.question || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[^a-z0-9\s+\-×÷=\/?.]/g, "")
      .trim();
    const mk = getModeKey(q.mode, q.kelas);
    const sub = normalizeSubject(mk, q.mapel || q.subtes) || String(q.mapel || q.subtes || "").toLowerCase();
    const svgTag = q.svg ? "V:" + String(q.svg).length : "T";
    return `${mk}|${sub}|${q.templateId || ""}|${svgTag}|${norm}`;
  }

  function validateGeneratedItem(item, expected) {
    if (!item || !item.question || !Array.isArray(item.options)) return false;
    const mk = getModeKey(expected.mode, expected.kelas);
    if (item.options.length !== getOptionCount(mk)) return false;
    if (expected.mode === "sd" && Number(item.kelas) !== Number(expected.kelas)) return false;
    if (expected.canonicalSubject && expected.canonicalSubject !== "ACAK") {
      if (normalizeSubject(mk, item.mapel || item.subtes) !== expected.canonicalSubject) return false;
    }
    if (expected.format === "visual" && !item.svg) return false;
    if (expected.format === "text" && item.svg) return false;
    const labels = item.options.map(o => String(o.label != null ? o.label : o).trim().toLowerCase());
    if (labels.some(l => !l) || new Set(labels).size !== labels.length) return false;
    if (typeof item.answerIndex !== "number" || item.answerIndex < 0 || item.answerIndex >= item.options.length) return false;
    if (item.scoringType === "tkp_1_5") {
      const scores = item.options.map(o => o.score).slice().sort((a, b) => b - a).join(",");
      if (scores !== "5,4,3,2,1" || item.options[item.answerIndex].score !== 5) return false;
    }
    return true;
  }

  // DATA PANCASILA (SD)
  const SILA_DATA = [
    { no: 1, nama: "Sila ke-1", bunyi: "Ketuhanan Yang Maha Esa", simbol: "Bintang Emas", warna: "#0f172a",
      contoh: { 1: "berdoa sebelum makan", 2: "rajin beribadah bersama keluarga", 3: "menghormati teman yang beribadah", 4: "menjaga kerukunan antarsesama", 5: "menghargai perbedaan waktu ibadah", 6: "menjaga harmoni dan saling menghormati di masyarakat" } },
    { no: 2, nama: "Sila ke-2", bunyi: "Kemanusiaan yang adil dan beradab", simbol: "Rantai Emas", warna: "#991b1b",
      contoh: { 1: "menolong teman yang jatuh", 2: "berbicara sopan kepada guru", 3: "menjenguk teman kelas yang sakit", 4: "bersikap adil kepada semua teman", 5: "menggalang bantuan untuk korban bencana", 6: "menjunjung tinggi sikap saling menghargai martabat sesama" } },
    { no: 3, nama: "Sila ke-3", bunyi: "Persatuan Indonesia", simbol: "Pohon Beringin", warna: "#166534",
      contoh: { 1: "bermain rukun bersama teman", 2: "mengikuti upacara bendera dengan tertib", 3: "bekerja sama membersihkan kelas", 4: "bangga memakai batik khas daerah", 5: "menjaga persatuan di tengah keragaman budaya", 6: "mengutamakan kepentingan bersama di atas kepentingan pribadi" } },
    { no: 4, nama: "Sila ke-4", bunyi: "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan", simbol: "Kepala Banteng", warna: "#7f1d1d",
      contoh: { 1: "mendengarkan saat teman berbicara", 2: "memilih permainan secara bersama", 3: "berdiskusi menentukan jadwal piket", 4: "bermusyawarah memilih ketua kelas", 5: "menerima hasil keputusan rapat dengan baik", 6: "menyelesaikan perbedaan pendapat melalui mufakat" } },
    { no: 5, nama: "Sila ke-5", bunyi: "Keadilan sosial bagi seluruh rakyat Indonesia", simbol: "Padi dan Kapas", warna: "#1e3a8a",
      contoh: { 1: "berbagi kue dengan adik secara adil", 2: "rajin menabung sebagian uang jajan", 3: "mengantre tertib di kantin sekolah", 4: "menghargai hasil karya milik teman", 5: "menjaga keseimbangan hak dan kewajiban", 6: "bergotong royong merawat fasilitas umum bersama" } }
  ];

  function drawSilaShieldSvg(no) {
    const icons = {
      1: `<polygon points='85,30 92,48 111,49 96,60 101,78 85,68 69,78 74,60 59,49 78,48' fill='#facc15'/>`,
      2: `<circle cx='68' cy='55' r='13' fill='none' stroke='#facc15' stroke-width='5'/><rect x='86' y='42' width='26' height='26' rx='3' fill='none' stroke='#facc15' stroke-width='5'/>`,
      3: `<rect x='79' y='60' width='12' height='22' fill='#78350f'/><circle cx='85' cy='46' r='19' fill='#22c55e'/><circle cx='71' cy='53' r='12' fill='#16a34a'/><circle cx='99' cy='53' r='12' fill='#16a34a'/>`,
      4: `<path d='M58 38 Q70 28 74 44 H96 Q100 28 112 38 Q106 50 100 54 L93 76 H77 L70 54 Q64 50 58 38 Z' fill='#1e293b' stroke='#f8fafc' stroke-width='2'/><circle cx='79' cy='56' r='2.5' fill='#f8fafc'/><circle cx='91' cy='56' r='2.5' fill='#f8fafc'/>`,
      5: `<path d='M72 80 Q64 56 76 34' stroke='#facc15' stroke-width='4' fill='none'/><circle cx='69' cy='46' r='4' fill='#facc15'/><circle cx='68' cy='58' r='4' fill='#facc15'/><circle cx='70' cy='70' r='4' fill='#facc15'/><path d='M98 80 Q106 56 94 34' stroke='#16a34a' stroke-width='4' fill='none'/><circle cx='101' cy='45' r='6' fill='#ffffff' stroke='#16a34a' stroke-width='1.5'/><circle cx='102' cy='60' r='6' fill='#ffffff' stroke='#16a34a' stroke-width='1.5'/>`
    };
    const bgMap = { 1: "#0f172a", 2: "#dc2626", 3: "#ffffff", 4: "#b91c1c", 5: "#f8fafc" };
    return svgWrap(170, 114, "#fef2f2",
      `<path d='M48 14 H122 V62 Q122 92 85 103 Q48 92 48 62 Z' fill='${bgMap[no]}' stroke='#dc2626' stroke-width='4'/>${icons[no]}`,
      220
    );
  }

  // HANDLER MODE SD (KELAS 1-6 TERISOLASI PER KELAS)
  const SD_HANDLERS = {
    "Pendidikan Pancasila": {
      text: [
        (k, optC, disp) => {
          const s = pick(SILA_DATA), nama = pick(NAMES), aksi = s.contoh[k];
          const askSimbol = k <= 2 && Math.random() < 0.5;
          const q = askSimbol
            ? `Simbol Pancasila untuk ${s.nama} adalah ...`
            : `${nama} selalu ${aksi}. Sikap ${nama} sesuai dengan Pancasila ...`;
          const ans = askSimbol ? s.simbol : s.nama;
          const { options, answerIndex } = makeOptions(ans, SILA_DATA.map(x => askSimbol ? x.simbol : x.nama), optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Pendidikan Pancasila", displaySubject: disp,
            templateId: askSimbol ? "sd_pkn_t_simbol" : "sd_pkn_t_sikap",
            topik: `Pengamalan Pancasila (Kelas ${k})`,
            question: q, options, answerIndex,
            tip: `Ingat bunyi ${s.nama}: "${s.bunyi}".`,
            kenapaBenar: askSimbol ? `${s.nama} dilambangkan dengan ${s.simbol}.` : `Perilaku ${aksi} mencerminkan ${s.nama}: ${s.bunyi}.`,
            ringkasan: `${s.nama} = ${s.simbol} (${s.bunyi}).`
          });
        },
        (k, optC, disp) => {
          const bank = {
            1: [
              ["Sebelum masuk rumah, kita sebaiknya ...", "mengucapkan salam", ["berteriak keras", "membanting pintu", "melempar sepatu"]],
              ["Merapikan mainan setelah bermain adalah aturan di ...", "rumah", ["jalan raya", "kolam renang", "pasar"]],
              ["Saat berkenalan dengan teman baru, kita menyebutkan ...", "nama panggilan", ["harga mainan", "warna atap rumah", "ukuran sepatu"]]
            ],
            2: [
              ["Datang ke sekolah sebelum bel berbunyi adalah aturan di ...", "sekolah", ["rumah sakit", "stasiun", "kebun binatang"]],
              ["Ketika piket kelas dilakukan bersama, pekerjaan menjadi ...", "cepat selesai", ["semakin berat", "berantakan", "tambah lama"]],
              ["Contoh sikap rukun di kelas adalah ...", "meminjamkan pensil kepada teman", ["mengejek tulisan teman", "berebut kursi", "mendorong saat antre"]]
            ],
            3: [
              ["Mendapatkan pelajaran dari guru adalah contoh ... siswa di sekolah.", "hak", ["kewajiban", "larangan", "denda", "sanksi"]],
              ["Memakai seragam rapi sesuai jadwal termasuk ... siswa.", "kewajiban", ["hak", "hadiah", "hiburan", "bonus"]],
              ["Semboyan Bhinneka Tunggal Ika artinya ...", "berbeda-beda tetapi tetap satu jua", ["sama semua tanpa perbedaan", "bekerja sendiri lebih cepat", "bersatu jika satu daerah", "kaya raya dan terkenal"]]
            ],
            4: [
              ["Menggunakan bahasa Indonesia saat berdiskusi dengan teman dari berbagai daerah memperkuat ...", "persatuan dan kesatuan", ["persaingan kelompok", "sikap acuh tak acuh", "kesalahpahaman", "jarak pertemanan"]],
              ["Manakah yang BUKAN contoh kewajiban anak di rumah?", "Menerima kasih sayang orang tua", ["Merapikan tempat tidur", "Mematuhi nasihat orang tua", "Menghemat listrik", "Menjaga kebersihan kamar"]],
              ["Mengambil keputusan bersama dengan mendengarkan semua usulan disebut ...", "musyawarah", ["pemaksaan", "perlombaan", "pengabaian", "pertengkaran"]]
            ],
            5: [
              ["Aturan yang bersumber dari hati nurani tentang baik dan buruk disebut norma ...", "kesusilaan", ["hukum", "kesopanan", "adat", "kebiasaan"]],
              ["Peraturan tertulis yang dibuat lembaga berwenang dengan sanksi tegas adalah norma ...", "hukum", ["kesopanan", "kesusilaan", "kebiasaan", "pergaulan"]],
              ["Nilai utama dalam tradisi gotong royong adalah ...", "kebersamaan dan tolong-menolong", ["bekerja sendiri", "mencari keuntungan pribadi", "menghindari tugas", "persaingan tidak sehat"]]
            ],
            6: [
              ["Menurut Pasal 1 ayat (1) UUD 1945, bentuk negara Indonesia adalah negara ...", "kesatuan berbentuk republik", ["serikat berbentuk kerajaan", "federal", "konfederasi", "monarki"]],
              ["Sikap pelajar yang tepat bila hasil musyawarah kelas berbeda dengan usulnya adalah ...", "melaksanakan keputusan bersama dengan ikhlas", ["menolak ikut kegiatan kelas", "mengabaikan kesepakatan kelas", "meninggalkan rapat tanpa izin", "menunda kegiatan kelas"]],
              ["Contoh nilai keadilan sosial di sekolah adalah ...", "membagi tugas piket secara merata", ["hanya berteman satu hobi", "mendahulukan teman dekat saat antre", "mengambil alat praktik berlebih", "mengabaikan fasilitas perpustakaan"]]
            ]
          };
          const [q, ans, dist] = pick(bank[k]);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Pendidikan Pancasila", displaySubject: disp,
            templateId: `sd_pkn_t_aturan_k${k}`,
            topik: k <= 2 ? "Aturan & Kerukunan" : k <= 4 ? "Hak, Kewajiban & Keberagaman" : "Norma & Konstitusi Dasar",
            question: q, options, answerIndex,
            tip: "Pilih jawaban yang paling tertib, adil, dan sesuai nilai Pancasila.",
            kenapaBenar: `Jawaban yang paling tepat adalah "${ans}".`,
            ringkasan: `Ingat: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const s = pick(SILA_DATA);
          const askMeaning = k >= 4 && Math.random() < 0.5;
          const q = askMeaning
            ? "Bunyi sila Pancasila yang sesuai dengan simbol perisai pada gambar adalah ..."
            : "Simbol Pancasila pada perisai ini melambangkan sila ke berapa?";
          const ans = askMeaning ? s.bunyi : `${s.nama} (${s.simbol})`;
          const { options, answerIndex } = makeOptions(ans, SILA_DATA.map(x => askMeaning ? x.bunyi : `${x.nama} (${x.simbol})`), optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Pendidikan Pancasila", displaySubject: disp,
            templateId: "sd_pkn_v_perisai", topik: "Simbol Garuda Pancasila",
            question: q, svg: drawSilaShieldSvg(s.no), options, answerIndex,
            tip: `Perhatikan simbol ${s.simbol} di tengah perisai.`,
            kenapaBenar: `${s.simbol} melambangkan ${s.nama}: "${s.bunyi}".`,
            ringkasan: `${s.simbol} = ${s.nama}.`
          });
        },
        (k, optC, disp) => {
          const s = pick(SILA_DATA), nama = pick(NAMES);
          const [l1, l2] = splitTwoLines(`${nama}: ${s.contoh[k]}`, 30);
          const svg = svgBadgeCard(`KARTU SIKAP • KELAS ${k}`, l1, l2 || "Sesuai sila yang mana?", s.warna, "#fef2f2");
          const { options, answerIndex } = makeOptions(s.nama, SILA_DATA.map(x => x.nama), optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Pendidikan Pancasila", displaySubject: disp,
            templateId: "sd_pkn_v_kartu", topik: "Kartu Sikap Pancasila",
            question: `Perhatikan kartu sikap ${nama} di atas! Perilaku tersebut mencerminkan ...`,
            ttsText: `${nama} ${s.contoh[k]}. Sikap tersebut sesuai sila ke berapa?`,
            svg, options, answerIndex,
            tip: `Hubungkan perilaku "${s.contoh[k]}" dengan 5 sila Pancasila.`,
            kenapaBenar: `Tindakan ${s.contoh[k]} mencerminkan ${s.nama} (${s.bunyi}).`,
            ringkasan: `${s.contoh[k]} → ${s.nama}.`
          });
        }
      ]
    },

    "Bahasa Indonesia": {
      text: [
        (k, optC, disp) => {
          const nama = pick(NAMES);
          if (k === 1) {
            const words = [
              { w: "BUKU", syl: "bu - ku", vokal: "U" },
              { w: "BOLA", syl: "bo - la", vokal: "O dan A" },
              { w: "MEJA", syl: "me - ja", vokal: "E dan A" },
              { w: "TOPI", syl: "to - pi", vokal: "O dan I" },
              { w: "KAKI", syl: "ka - ki", vokal: "A dan I" }
            ];
            const item = pick(words);
            const { options, answerIndex } = makeOptions(item.vokal, ["B dan K", "M dan J", "T dan P", "A dan U"], optC);
            return makeItem({
              mode: "sd", kelas: 1, mapel: "Bahasa Indonesia", displaySubject: disp,
              templateId: "sd_bin_t_vokal", topik: "Huruf Vokal (A, I, U, E, O)",
              question: `Mana huruf vokal pada kata ${item.w}?`,
              ttsText: `Mana huruf vokal pada kata ${item.w.toLowerCase()}? Ingat huruf vokal: a, i, u, e, o.`,
              options, answerIndex, tip: "Huruf vokal ada lima: A, I, U, E, O.",
              kenapaBenar: `Pada kata ${item.w}, huruf vokalnya adalah ${item.vokal}.`,
              ringkasan: `${item.w} (${item.syl}) → vokal: ${item.vokal}.`
            });
          }
          if (k === 2) {
            const sents = [
              ["Siapa yang membawa buku cerita itu ...", "Tanda tanya (?)", ["Tanda titik (.)", "Tanda koma (,)", "Tanda seru (!)"], "kalimat tanya"],
              [`${nama} pergi ke sekolah naik sepeda ...`, "Tanda titik (.)", ["Tanda tanya (?)", "Tanda seru (!)", "Tanda koma (,)"], "kalimat berita"],
              ["Tolong tutup pintu kelas itu ...", "Tanda seru (!)", ["Tanda tanya (?)", "Tanda koma (,)", "Tanda titik (.)"], "kalimat perintah"]
            ];
            const [q, ans, dist, kind] = pick(sents);
            const { options, answerIndex } = makeOptions(ans, dist, optC);
            return makeItem({
              mode: "sd", kelas: 2, mapel: "Bahasa Indonesia", displaySubject: disp,
              templateId: "sd_bin_t_tandabaca", topik: "Tanda Baca Dasar",
              question: `Tanda baca akhir yang tepat: "${q}"`,
              options, answerIndex, tip: "Berita (.), Tanya (?), Perintah (!).",
              kenapaBenar: `Kalimat tersebut adalah ${kind}, sehingga diakhiri ${ans}.`,
              ringkasan: "Berita (.), Tanya (?), Perintah (!)."
            });
          }
          if (k === 3 || k === 4) {
            const pairs = [
              { a: "rajin", sin: "giat", ant: "malas" },
              { a: "bersih", sin: "rapi", ant: "kotor" },
              { a: "pintar", sin: "cerdas", ant: "kurang paham" },
              { a: "senang", sin: "gembira", ant: "sedih" },
              { a: "hemat", sin: "irit", ant: "boros" },
              { a: "luas", sin: "lebar", ant: "sempit" }
            ];
            const p = pick(pairs), isSin = Math.random() < 0.5;
            const ans = isSin ? p.sin : p.ant;
            const pool = pairs.filter(x => x.a !== p.a).map(x => isSin ? x.sin : x.ant).concat([isSin ? p.ant : p.sin]);
            const { options, answerIndex } = makeOptions(ans, pool, optC);
            return makeItem({
              mode: "sd", kelas: k, mapel: "Bahasa Indonesia", displaySubject: disp,
              templateId: isSin ? "sd_bin_t_sinonim" : "sd_bin_t_antonim",
              topik: isSin ? "Sinonim" : "Antonim",
              question: `${nama} dikenal sebagai anak yang ${p.a}. ${isSin ? "Persamaan kata (sinonim)" : "Lawan kata (antonim)"} dari "${p.a}" adalah ...`,
              options, answerIndex, tip: isSin ? "Sinonim = arti mirip/sama." : "Antonim = arti berlawanan.",
              kenapaBenar: `${isSin ? "Sinonim" : "Antonim"} "${p.a}" adalah "${ans}".`,
              ringkasan: `${p.a} = ${p.sin} | ${p.a} × ${p.ant}.`
            });
          }
          const k56 = [
            ["Kata baku yang benar sesuai KBBI adalah ...", "apotek", ["apotik", "apoteek", "aphotek"], "EYD V & KBBI VI"],
            ["Kata baku yang benar adalah ...", "nasihat", ["nasehat", "nasiihat", "nasyihat"], "EYD V & KBBI VI"],
            ["Lengkapi dengan kata baku: 'Ia mengikuti ... IPA di laboratorium.'", "praktik", ["praktek", "prakteek", "praktiq"], "EYD V & KBBI VI"],
            ["'Angin malam berbisik lembut.' Kalimat ini memakai majas ...", "personifikasi", ["hiperbola", "metafora", "litotes"], "Majas"],
            ["Teks yang menjelaskan proses fenomena alam secara sebab-akibat disebut teks ...", "eksplanasi", ["prosedur", "reklame", "pantun"], "Jenis Teks"]
          ];
          const [q, ans, dist, topik] = pick(k56);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Bahasa Indonesia", displaySubject: disp,
            templateId: `sd_bin_t_k${k}`, topik, question: q, options, answerIndex,
            tip: "Cermati kaidah baku KBBI dan pengertian jenis teks/majas.",
            kenapaBenar: `Jawaban yang benar adalah "${ans}".`, ringkasan: `${topik}: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          if (k <= 2) {
            const cards = [
              { prefix: "ma - ta - ha -", ans: "ri", dist: ["ra", "ru", "re"], art: `<circle cx='150' cy='44' r='17' fill='#facc15' stroke='#f59e0b' stroke-width='3'/>` },
              { prefix: "bo -", ans: "la", dist: ["li", "lu", "lo"], art: `<circle cx='150' cy='44' r='19' fill='#ffffff' stroke='#0f172a' stroke-width='3'/><polygon points='150,34 159,41 156,52 144,52 141,41' fill='#0f172a'/>` },
              { prefix: "bu -", ans: "ku", dist: ["ka", "ki", "ko"], art: `<rect x='124' y='26' width='26' height='36' rx='3' fill='#60a5fa' stroke='#1d4ed8' stroke-width='2'/><rect x='150' y='26' width='26' height='36' rx='3' fill='#93c5fd' stroke='#1d4ed8' stroke-width='2'/>` },
              { prefix: "a -", ans: "pel", dist: ["pal", "pil", "pul"], art: `<circle cx='150' cy='48' r='17' fill='#ef4444'/><rect x='148' y='23' width='4' height='10' fill='#78350f'/>` }
            ];
            const c = pick(cards);
            const svg = svgWrap(300, 110, "#e0f2fe", `${c.art}<rect x='40' y='76' width='220' height='24' rx='8' fill='#ffffff' stroke='#0284c7' stroke-width='2'/><text x='150' y='93' font-size='14' font-weight='bold' text-anchor='middle' fill='#0c4a6e'>${esc(c.prefix)} [ ... ]</text>`);
            const { options, answerIndex } = makeOptions(c.ans, c.dist, optC);
            return makeItem({
              mode: "sd", kelas: k, mapel: "Bahasa Indonesia", displaySubject: disp,
              templateId: "sd_bin_v_sukukata", topik: "Suku Kata Bergambar",
              question: "Pilih suku kata yang tepat untuk melengkapi nama gambar!",
              ttsText: `Lengkapi kata sesuai gambar: ${c.prefix.replace(/-/g, "")} titik-titik.`,
              svg, options, answerIndex, tip: "Gabungkan lalu baca lengkap namanya.",
              kenapaBenar: `Kata lengkapnya adalah ${c.prefix} ${c.ans}.`, ringkasan: `${c.prefix} ${c.ans}.`
            });
          }
          const procs = [
            { title: "URUTAN MENCUCI TANGAN", s1: "1. Basahi", s2: "2. Pakai sabun", s3: "3. [ ? ]", s4: "4. Keringkan", ans: "Bilas dengan air mengalir", dist: ["Makan langsung", "Pegang tanah lagi", "Matikan lampu", "Pakai sepatu"] },
            { title: "URUTAN MENANAM BIJI", s1: "1. Siapkan pot", s2: "2. Isi tanah", s3: "3. [ ? ]", s4: "4. Siram air", ans: "Masukkan biji ke tanah", dist: ["Cabut akar", "Buang pot", "Simpan di kulkas", "Cat daun"] }
          ];
          const pr = pick(procs);
          const svg = svgWrap(310, 106, "#fdf4ff",
            `<text x='155' y='20' font-size='11' font-weight='bold' text-anchor='middle' fill='#701a75'>${esc(pr.title)}</text>` +
            `<rect x='10' y='34' width='68' height='52' rx='8' fill='#f3e8ff' stroke='#9333ea'/><text x='44' y='63' font-size='8.5' text-anchor='middle'>${esc(pr.s1)}</text>` +
            `<rect x='84' y='34' width='68' height='52' rx='8' fill='#f3e8ff' stroke='#9333ea'/><text x='118' y='63' font-size='8.5' text-anchor='middle'>${esc(pr.s2)}</text>` +
            `<rect x='158' y='34' width='68' height='52' rx='8' fill='#fef08a' stroke='#ca8a04' stroke-width='2'/><text x='192' y='63' font-size='10' font-weight='bold' text-anchor='middle'>${esc(pr.s3)}</text>` +
            `<rect x='232' y='34' width='68' height='52' rx='8' fill='#f3e8ff' stroke='#9333ea'/><text x='266' y='63' font-size='8.5' text-anchor='middle'>${esc(pr.s4)}</text>`
          );
          const { options, answerIndex } = makeOptions(pr.ans, pr.dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Bahasa Indonesia", displaySubject: disp,
            templateId: "sd_bin_v_prosedur", topik: "Bagan Teks Prosedur",
            question: "Langkah yang tepat untuk mengisi kotak [ ? ] adalah ...",
            svg, options, answerIndex, tip: "Perhatikan urutan langkah sebelum dan sesudahnya.",
            kenapaBenar: `Langkah logis antara nomor 2 dan 4 adalah "${pr.ans}".`,
            ringkasan: "Teks prosedur selalu tersusun berurutan."
          });
        }
      ]
    },

    "Matematika": {
      text: [
        (k, optC, disp) => {
          const nama = pick(NAMES);
          const benda = pick(["pensil", "apel", "kelereng", "buku tulis", "jeruk"]);
          if (k === 1) {
            const a = rand(1, 9), b = rand(1, 9), ans = a + b;
            const { options, answerIndex } = makeNumOptions(ans, optC, v => `${v} ${benda}`, 2, [ans - 1, ans + 1]);
            return makeItem({
              mode: "sd", kelas: 1, mapel: "Matematika", displaySubject: disp,
              templateId: "sd_mtk_t_add1", topik: "Penjumlahan (1-20)",
              question: `${nama} punya ${a} ${benda}. Ibu memberi lagi ${b} ${benda}. Berapa jumlah ${benda} sekarang?`,
              options, answerIndex, tip: "Diberi lagi artinya ditambah (+).",
              kenapaBenar: `${a} + ${b} = ${ans} ${benda}.`, ringkasan: `${a} + ${b} = ${ans}.`
            });
          }
          if (k === 2) {
            const g = rand(2, 6), e = rand(2, 5), ans = g * e;
            const { options, answerIndex } = makeNumOptions(ans, optC, v => `${v} ${benda}`, 2, [g + e, ans + e]);
            return makeItem({
              mode: "sd", kelas: 2, mapel: "Matematika", displaySubject: disp,
              templateId: "sd_mtk_t_mul2", topik: "Perkalian Dasar",
              question: `${nama} punya ${g} kotak. Tiap kotak berisi ${e} ${benda}. Berapa semua ${benda}?`,
              options, answerIndex, tip: "Kalikan jumlah kotak dengan isi tiap kotak.",
              kenapaBenar: `${g} × ${e} = ${ans} ${benda}.`, ringkasan: `${g} × ${e} = ${ans}.`
            });
          }
          if (k === 3 || k === 4) {
            const p = rand(4, 14), l = rand(3, 10), isLuas = k === 4;
            const ans = isLuas ? p * l : 2 * (p + l);
            const unit = isLuas ? "cm²" : "cm";
            const { options, answerIndex } = makeNumOptions(ans, optC, v => `${v} ${unit}`, 4, [p + l, isLuas ? 2 * (p + l) : p * l]);
            return makeItem({
              mode: "sd", kelas: k, mapel: "Matematika", displaySubject: disp,
              templateId: isLuas ? "sd_mtk_t_luas" : "sd_mtk_t_keliling",
              topik: isLuas ? "Luas Persegi Panjang" : "Keliling Persegi Panjang",
              question: `Meja ${nama} panjangnya ${p} cm dan lebarnya ${l} cm. Berapa ${isLuas ? "luas" : "keliling"} meja tersebut?`,
              options, answerIndex, tip: isLuas ? "L = p × l." : "K = 2 × (p + l).",
              kenapaBenar: isLuas ? `L = ${p} × ${l} = ${ans} cm².` : `K = 2 × (${p} + ${l}) = ${ans} cm.`,
              ringkasan: isLuas ? "L = p × l" : "K = 2 × (p + l)"
            });
          }
          if (k === 5) {
            const p = rand(4, 12), l = rand(3, 8), t = rand(2, 7), vol = p * l * t;
            const { options, answerIndex } = makeNumOptions(vol, optC, v => `${v} cm³`, 6, [p + l + t, p * l, vol + p * l]);
            return makeItem({
              mode: "sd", kelas: 5, mapel: "Matematika", displaySubject: disp,
              templateId: "sd_mtk_t_vol5", topik: "Volume Balok",
              question: `Sebuah kotak berukuran p = ${p} cm, l = ${l} cm, dan t = ${t} cm. Berapakah volumenya?`,
              options, answerIndex, tip: "V = p × l × t.",
              kenapaBenar: `V = ${p} × ${l} × ${t} = ${vol} cm³.`, ringkasan: "V balok = p × l × t."
            });
          }
          const base = pick([40000, 50000, 60000, 80000, 100000]);
          const pct = pick([10, 20, 25, 30]), pot = (base * pct) / 100, bayar = base - pot;
          const { options, answerIndex } = makeNumOptions(bayar, optC, fmtRp, 5000, [pot, base - pct * 100, bayar + 5000]);
          return makeItem({
            mode: "sd", kelas: 6, mapel: "Matematika", displaySubject: disp,
            templateId: "sd_mtk_t_persen6", topik: "Persen & Diskon",
            question: `Harga tas ${fmtRp(base)} dengan diskon ${pct}%. Berapa rupiah yang harus dibayar ${nama}?`,
            options, answerIndex, tip: "Harga bayar = harga awal - diskon.",
            kenapaBenar: `Diskon = ${fmtRp(pot)}. Bayar = ${fmtRp(base)} - ${fmtRp(pot)} = ${fmtRp(bayar)}.`,
            ringkasan: `Bayar = ${fmtRp(bayar)}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          if (k === 1) {
            const a = rand(1, 5), b = rand(1, 5), ans = a + b;
            let dots = "";
            for (let i = 0; i < a; i++) dots += `<circle cx='${24 + i * 22}' cy='45' r='9' fill='#ef4444'/>`;
            const px = 24 + a * 22 + 8;
            dots += `<text x='${px}' y='52' font-size='22' font-weight='bold' text-anchor='middle'>+</text>`;
            for (let j = 0; j < b; j++) dots += `<circle cx='${px + 22 + j * 22}' cy='45' r='9' fill='#3b82f6'/>`;
            const svg = svgWrap(Math.max(260, (a + b) * 22 + 72), 90, "#fefce8", dots);
            const { options, answerIndex } = makeNumOptions(ans, optC, String, 2, [ans - 1, ans + 1]);
            return makeItem({
              mode: "sd", kelas: 1, mapel: "Matematika", displaySubject: disp,
              templateId: "sd_mtk_v_add1", topik: "Penjumlahan Konkret",
              question: "Hitung semua bola merah dan biru! Ada berapa?",
              ttsText: `Ada ${a} bola merah ditambah ${b} bola biru. Berapa jumlah semuanya?`,
              svg, options, answerIndex, tip: "Hitung satu per satu dari kiri ke kanan.",
              kenapaBenar: `${a} + ${b} = ${ans} bola.`, ringkasan: `${a} + ${b} = ${ans}.`
            });
          }
          if (k === 2) {
            const h = rand(1, 12), rad = (((h % 12) * 30 - 90) * Math.PI) / 180;
            const hx = (80 + Math.cos(rad) * 32).toFixed(1), hy = (80 + Math.sin(rad) * 32).toFixed(1);
            const svg = svgWrap(160, 160, "#f8fafc",
              `<circle cx='80' cy='80' r='62' fill='#ffffff' stroke='#2563eb' stroke-width='5'/>` +
              `<text x='80' y='34' font-size='13' font-weight='bold' text-anchor='middle'>12</text>` +
              `<text x='128' y='84' font-size='13' font-weight='bold' text-anchor='middle'>3</text>` +
              `<text x='80' y='134' font-size='13' font-weight='bold' text-anchor='middle'>6</text>` +
              `<text x='32' y='84' font-size='13' font-weight='bold' text-anchor='middle'>9</text>` +
              `<line x1='80' y1='80' x2='80' y2='38' stroke='#0f172a' stroke-width='4' stroke-linecap='round'/>` +
              `<line x1='80' y1='80' x2='${hx}' y2='${hy}' stroke='#ef4444' stroke-width='6' stroke-linecap='round'/>` +
              `<circle cx='80' cy='80' r='4.5' fill='#0f172a'/>`, 190
            );
            const fmtJ = x => `Pukul ${String(x).padStart(2, "0")}.00`;
            const { options, answerIndex } = makeOptions(fmtJ(h), [fmtJ((h % 12) + 1), fmtJ(((h + 2) % 12) + 1), fmtJ(((h + 5) % 12) + 1)], optC);
            return makeItem({
              mode: "sd", kelas: 2, mapel: "Matematika", displaySubject: disp,
              templateId: "sd_mtk_v_clock2", topik: "Jam Analog",
              question: "Pukul berapa yang ditunjukkan jam dinding ini?",
              ttsText: `Jarum pendek merah di angka ${h}, jarum panjang di 12. Pukul berapa sekarang?`,
              svg, options, answerIndex, tip: "Jarum pendek merah menunjukkan jam.",
              kenapaBenar: `Jarum pendek di ${h} dan panjang di 12 = ${fmtJ(h)}.`,
              ringkasan: "Jarum panjang di 12 = tepat (.00)."
            });
          }
          if (k === 3 || k === 4) {
            const den = rand(3, 8), num = rand(1, den - 1), bw = Math.floor(240 / den);
            let rects = "";
            for (let i = 0; i < den; i++) {
              rects += `<rect x='${20 + i * bw}' y='24' width='${bw}' height='46' fill='${i < num ? "#8b5cf6" : "#ffffff"}' stroke='#5b21b6' stroke-width='2.5'/>`;
            }
            const svg = svgWrap(40 + den * bw, 94, "#f5f3ff", rects);
            const ans = `${num}/${den}`;
            const { options, answerIndex } = makeOptions(ans, [
              `${den - num}/${den}`, `${num}/${den + 1}`, `${Math.min(den, num + 1)}/${den}`,
              `${den}/${num}`, `1/${den + 2}`, `${num + 1}/${den + 2}`
            ], optC);
            return makeItem({
              mode: "sd", kelas: k, mapel: "Matematika", displaySubject: disp,
              templateId: "sd_mtk_v_frac", topik: "Pecahan Visual",
              question: "Nilai pecahan bagian yang diwarnai ungu adalah ...",
              svg, options, answerIndex, tip: "Pembilang = kotak ungu, penyebut = semua kotak.",
              kenapaBenar: `${num} dari ${den} kotak sama besar diwarnai ungu = ${ans}.`,
              ringkasan: `Pecahan = ${ans}.`
            });
          }
          if (k === 5) {
            const angles = [
              { d: 40, name: "Sudut lancip" }, { d: 60, name: "Sudut lancip" },
              { d: 90, name: "Sudut siku-siku" },
              { d: 120, name: "Sudut tumpul" }, { d: 145, name: "Sudut tumpul" },
              { d: 180, name: "Sudut lurus" }
            ];
            const ag = pick(angles), rad = (-ag.d * Math.PI) / 180;
            const x2 = (120 + Math.cos(rad) * 70).toFixed(1), y2 = (92 + Math.sin(rad) * 70).toFixed(1);
            const svg = svgWrap(240, 118, "#eff6ff",
              `<line x1='120' y1='92' x2='196' y2='92' stroke='#1d4ed8' stroke-width='4' stroke-linecap='round'/>` +
              `<line x1='120' y1='92' x2='${x2}' y2='${y2}' stroke='#dc2626' stroke-width='4' stroke-linecap='round'/>` +
              `<circle cx='120' cy='92' r='4.5' fill='#0f172a'/>` +
              `<text x='120' y='110' font-size='12' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>${ag.d}°</text>`, 270
            );
            const { options, answerIndex } = makeOptions(ag.name, ["Sudut lancip", "Sudut siku-siku", "Sudut tumpul", "Sudut lurus"], optC);
            return makeItem({
              mode: "sd", kelas: 5, mapel: "Matematika", displaySubject: disp,
              templateId: "sd_mtk_v_angle5", topik: "Jenis-Jenis Sudut",
              question: `Sudut sebesar ${ag.d}° pada gambar termasuk ...`,
              svg, options, answerIndex, tip: "Lancip < 90°, siku-siku = 90°, tumpul 90°-180°, lurus = 180°.",
              kenapaBenar: `Besar sudut ${ag.d}° termasuk ${ag.name}.`,
              ringkasan: `${ag.d}° = ${ag.name}.`
            });
          }
          const start = rand(-4, -1), end = rand(1, 4), step = end - start;
          const toX = v => 145 + v * 26;
          let ticks = "";
          for (let v = -4; v <= 4; v++) {
            ticks += `<line x1='${toX(v)}' y1='60' x2='${toX(v)}' y2='70' stroke='#0f172a' stroke-width='2'/>` +
                     `<text x='${toX(v)}' y='84' font-size='10.5' font-weight='bold' text-anchor='middle'>${v}</text>`;
          }
          const svg = svgWrap(290, 100, "#f8fafc",
            `<line x1='20' y1='65' x2='270' y2='65' stroke='#0f172a' stroke-width='2'/>${ticks}` +
            `<path d='M${toX(0)} 62 Q${(toX(0) + toX(start)) / 2} 36 ${toX(start)} 62' stroke='#ef4444' stroke-width='3' fill='none'/>` +
            `<path d='M${toX(start)} 62 Q${(toX(start) + toX(end)) / 2} 14 ${toX(end)} 62' stroke='#2563eb' stroke-width='3' fill='none'/>` +
            `<circle cx='${toX(end)}' cy='65' r='4.5' fill='#2563eb'/>`
          );
          const ans = `${start} + ${step} = ${end}`;
          const { options, answerIndex } = makeOptions(ans, [
            `${start} + ${end} = ${start + end}`,
            `${Math.abs(start)} - ${step} = ${Math.abs(start) - step}`,
            `${start} - ${step} = ${start - step}`,
            `${step} + ${end} = ${step + end}`
          ], optC);
          return makeItem({
            mode: "sd", kelas: 6, mapel: "Matematika", displaySubject: disp,
            templateId: "sd_mtk_v_numline6", topik: "Garis Bilangan Bulat",
            question: "Kalimat matematika yang sesuai dengan panah di atas adalah ...",
            svg, options, answerIndex, tip: "Merah ke kiri = negatif, biru ke kanan = positif.",
            kenapaBenar: `Dari 0 ke kiri ${Math.abs(start)} (${start}), lalu ke kanan ${step} (+${step}) berhenti di ${end}.`,
            ringkasan: ans
          });
        }
      ]
    },

    "IPAS": {
      text: [
        (k, optC, disp) => {
          const bank = {
            3: [
              ["Perubahan es batu menjadi air saat terkena panas disebut ...", "mencair", ["membeku", "menguap", "mengembun", "menyublim"]],
              ["Air yang dipanaskan hingga berubah menjadi uap disebut ...", "menguap", ["mencair", "membeku", "menyublim", "mengkristal"]],
              ["Indra manusia yang menerima rangsangan bunyi adalah ...", "telinga", ["mata", "hidung", "lidah", "kulit"]]
            ],
            4: [
              ["Bagian tumbuhan tempat utama terjadinya fotosintesis adalah ...", "daun", ["akar", "batang", "biji", "kulit kayu"]],
              ["Gaya yang menarik buah matang jatuh ke tanah adalah gaya ...", "gravitasi", ["magnet", "pegas", "listrik statis", "otot"]],
              ["Sumber energi panas dan cahaya terbesar bagi Bumi adalah ...", "Matahari", ["Bulan", "baterai", "lilin", "senter"]]
            ],
            5: [
              ["Pada rantai makanan 'padi → tikus → ular → elang', ular berperan sebagai ...", "konsumen tingkat II", ["produsen", "konsumen tingkat I", "konsumen tingkat III", "pengurai"]],
              ["Organ pernapasan tempat pertukaran oksigen dan karbon dioksida adalah ...", "paru-paru (alveolus)", ["kerongkongan", "lambung", "jantung", "ginjal"]],
              ["Pensil dalam gelas berisi air tampak bengkok karena cahaya dapat ...", "dibiaskan", ["merambat lurus", "dipantulkan", "diserap", "dihentikan"]]
            ],
            6: [
              ["Planet yang letaknya paling dekat dengan Matahari adalah ...", "Merkurius", ["Venus", "Bumi", "Mars", "Jupiter"]],
              ["Dua kutub magnet yang senama (Utara dengan Utara) jika didekatkan akan ...", "tolak-menolak", ["tarik-menarik", "menempel kuat", "hilang seketika", "meleleh"]],
              ["Ibu kota negara Thailand adalah ...", "Bangkok", ["Hanoi", "Manila", "Kuala Lumpur", "Phnom Penh"]]
            ]
          };
          const [q, ans, dist] = pick(bank[k] || bank[4]);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "IPAS", displaySubject: disp,
            templateId: `sd_ipas_t_k${k}`, topik: `Konsep IPAS Kelas ${k}`,
            question: q, options, answerIndex, tip: "Bayangkan kejadian nyatanya sehari-hari.",
            kenapaBenar: `Jawaban ilmiah yang tepat adalah "${ans}".`, ringkasan: `IPAS: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          if (k <= 4) {
            const changes = [
              { from: "Padat", to: "Cair", ans: "Mencair" },
              { from: "Cair", to: "Padat", ans: "Membeku" },
              { from: "Cair", to: "Gas", ans: "Menguap" },
              { from: "Gas", to: "Cair", ans: "Mengembun" },
              { from: "Padat", to: "Gas", ans: "Menyublim" }
            ];
            const c = pick(changes);
            const svg = svgWrap(290, 96, "#ecfeff",
              `<rect x='22' y='26' width='78' height='44' rx='10' fill='#bae6fd' stroke='#0284c7' stroke-width='2.5'/>` +
              `<text x='61' y='53' font-size='13' font-weight='bold' text-anchor='middle' fill='#0c4a6e'>${c.from}</text>` +
              `<line x1='108' y1='48' x2='176' y2='48' stroke='#f59e0b' stroke-width='4'/><polygon points='176,40 188,48 176,56' fill='#f59e0b'/>` +
              `<text x='145' y='35' font-size='12' font-weight='bold' text-anchor='middle' fill='#b45309'>?</text>` +
              `<rect x='192' y='26' width='78' height='44' rx='10' fill='#7dd3fc' stroke='#0284c7' stroke-width='2.5'/>` +
              `<text x='231' y='53' font-size='13' font-weight='bold' text-anchor='middle' fill='#0c4a6e'>${c.to}</text>`
            );
            const { options, answerIndex } = makeOptions(c.ans, changes.map(x => x.ans), optC);
            return makeItem({
              mode: "sd", kelas: k, mapel: "IPAS", displaySubject: disp,
              templateId: "sd_ipas_v_wujud", topik: "Perubahan Wujud Benda",
              question: `Perubahan wujud dari ${c.from.toLowerCase()} menjadi ${c.to.toLowerCase()} (?) disebut ...`,
              svg, options, answerIndex, tip: `Perhatikan panah dari ${c.from} ke ${c.to}.`,
              kenapaBenar: `${c.from} → ${c.to} disebut ${c.ans}.`, ringkasan: `${c.from} → ${c.to} = ${c.ans}.`
            });
          }
          if (k === 5) {
            const chains = [
              { a: "Padi", b: "?", c: "Ular", d: "Elang", ans: "Tikus", dist: ["Rumput", "Jamur", "Hiu", "Paus"] },
              { a: "Rumput", b: "Belalang", c: "?", d: "Ular", ans: "Katak", dist: ["Padi", "Lumut", "Kambing", "Kelinci"] },
              { a: "?", b: "Ulat", c: "Burung", d: "Elang", ans: "Daun/Tumbuhan", dist: ["Harimau", "Serigala", "Bakteri", "Buaya"] }
            ];
            const ch = pick(chains);
            const box = (x, t) => `<rect x='${x}' y='34' width='62' height='40' rx='8' fill='${t === "?" ? "#fef08a" : "#dcfce7"}' stroke='${t === "?" ? "#ca8a04" : "#16a34a"}' stroke-width='2'/><text x='${x + 31}' y='58' font-size='10' font-weight='bold' text-anchor='middle'>${esc(t)}</text>`;
            const svg = svgWrap(308, 102, "#f0fdf4",
              `<text x='154' y='20' font-size='11' font-weight='bold' text-anchor='middle' fill='#166534'>RANTAI MAKANAN</text>` +
              `${box(10, ch.a)}${box(85, ch.b)}${box(160, ch.c)}${box(235, ch.d)}` +
              `<text x='78' y='58' font-size='13' text-anchor='middle'>→</text><text x='153' y='58' font-size='13' text-anchor='middle'>→</text><text x='228' y='58' font-size='13' text-anchor='middle'>→</text>`
            );
            const { options, answerIndex } = makeOptions(ch.ans, ch.dist, optC);
            return makeItem({
              mode: "sd", kelas: 5, mapel: "IPAS", displaySubject: disp,
              templateId: "sd_ipas_v_rantai", topik: "Rantai Makanan",
              question: "Makhluk hidup yang tepat untuk mengisi tanda tanya (?) adalah ...",
              svg, options, answerIndex, tip: "Panah (→) berarti 'dimakan oleh'.",
              kenapaBenar: `Urutan rantai makanan yang benar dilengkapi oleh ${ch.ans}.`,
              ringkasan: "Rantai makanan diawali produsen (tumbuhan)."
            });
          }
          const isSeri = Math.random() < 0.5;
          const svg = isSeri
            ? svgWrap(260, 106, "#fefce8", `<rect x='42' y='24' width='176' height='58' fill='none' stroke='#0f172a' stroke-width='3'/><rect x='30' y='44' width='24' height='18' fill='#ef4444'/><circle cx='105' cy='24' r='11' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><text x='105' y='11' font-size='10' font-weight='bold' text-anchor='middle'>L1</text><circle cx='165' cy='24' r='11' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><text x='165' y='11' font-size='10' font-weight='bold' text-anchor='middle'>L2</text>`, 300)
            : svgWrap(260, 114, "#fefce8", `<rect x='42' y='20' width='176' height='74' fill='none' stroke='#0f172a' stroke-width='3'/><line x1='80' y1='56' x2='218' y2='56' stroke='#0f172a' stroke-width='3'/><line x1='80' y1='20' x2='80' y2='56' stroke='#0f172a' stroke-width='3'/><rect x='30' y='48' width='24' height='18' fill='#ef4444'/><circle cx='149' cy='20' r='11' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><text x='149' y='10' font-size='10' font-weight='bold' text-anchor='middle'>L1</text><circle cx='149' cy='56' r='11' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><text x='149' y='44' font-size='10' font-weight='bold' text-anchor='middle'>L2</text>`, 300);
          const ans = isSeri ? "Seri; jika L1 dilepas maka L2 ikut padam" : "Paralel; jika L1 dilepas maka L2 tetap menyala";
          const { options, answerIndex } = makeOptions(ans, [
            "Seri; jika L1 dilepas maka L2 tetap menyala",
            "Paralel; jika L1 dilepas maka L2 ikut padam",
            "Terbuka; kedua lampu tidak dapat menyala",
            "Campuran; baterai langsung habis"
          ], optC);
          return makeItem({
            mode: "sd", kelas: 6, mapel: "IPAS", displaySubject: disp,
            templateId: "sd_ipas_v_listrik", topik: "Rangkaian Listrik",
            question: "Jenis rangkaian listrik pada gambar dan akibat jika lampu L1 dilepas adalah ...",
            svg, options, answerIndex, tip: "Seri = 1 jalur kabel, paralel = bercabang.",
            kenapaBenar: `Jalur kabelnya ${isSeri ? "tunggal (seri)" : "bercabang (paralel)"}, sehingga: ${ans}.`,
            ringkasan: "Seri = 1 padam semua padam. Paralel = lainnya tetap nyala."
          });
        }
      ]
    },

    "Bahasa Inggris": {
      text: [
        (k, optC, disp) => {
          const vocab = [
            { en: "Apple", id: "Apel" }, { en: "Book", id: "Buku" },
            { en: "Cat", id: "Kucing" }, { en: "Fish", id: "Ikan" },
            { en: "Teacher", id: "Guru" }, { en: "Library", id: "Perpustakaan" },
            { en: "Morning", id: "Pagi" }, { en: "Water", id: "Air" }
          ];
          const v = pick(vocab), askEn = k >= 4;
          const q = askEn ? `What is the English word for "${v.id}"?` : `What does "${v.en}" mean in Indonesian?`;
          const ans = askEn ? v.en : v.id;
          const { options, answerIndex } = makeOptions(ans, vocab.filter(x => x.en !== v.en).map(x => askEn ? x.en : x.id), optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Bahasa Inggris", displaySubject: disp,
            templateId: "sd_bing_t_vocab", topik: "Vocabulary",
            question: q, options, answerIndex, tip: "Ingat kosakata sehari-hari di rumah dan sekolah.",
            kenapaBenar: `"${v.en}" artinya "${v.id}".`, ringkasan: `${v.en} = ${v.id}.`
          });
        },
        (k, optC, disp) => {
          const nama = pick(NAMES);
          const rows = [
            [`${nama} ___ a diligent student.`, "is", ["am", "are", "be", "were"], "He/She memakai 'is'."],
            ["I ___ happy to study today.", "am", ["is", "are", "be", "has"], "Subjek 'I' memakai 'am'."],
            ["They ___ playing in the yard.", "are", ["is", "am", "was", "has"], "Subjek jamak memakai 'are'."],
            [`${nama} brings ___ umbrella in the rain.`, "an", ["a", "are", "am", "many"], "Pakai 'an' sebelum bunyi vokal."],
            [`Yesterday, ${nama} ___ to the library.`, "went", ["go", "goes", "going", "gone"], "'Yesterday' memakai bentuk lampau (V2)."]
          ];
          const r = k <= 4 ? pick(rows.slice(0, 4)) : pick(rows);
          const { options, answerIndex } = makeOptions(r[1], r[2], optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Bahasa Inggris", displaySubject: disp,
            templateId: "sd_bing_t_grammar", topik: "Basic Grammar",
            question: `Complete the sentence: "${r[0]}"`,
            options, answerIndex, tip: r[3], kenapaBenar: `Jawaban tepat: "${r[1]}". ${r[3]}`, ringkasan: r[3]
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          if (k <= 4) {
            const colors = [
              { en: "Red", hex: "#ef4444" }, { en: "Blue", hex: "#2563eb" },
              { en: "Green", hex: "#16a34a" }, { en: "Yellow", hex: "#facc15" },
              { en: "Orange", hex: "#f97316" }, { en: "Purple", hex: "#9333ea" }
            ];
            const c = pick(colors);
            const svg = svgWrap(240, 100, "#f8fafc", `<circle cx='120' cy='50' r='32' fill='${c.hex}' stroke='#0f172a' stroke-width='2.5'/>`, 260);
            const { options, answerIndex } = makeOptions(c.en, colors.map(x => x.en), optC);
            return makeItem({
              mode: "sd", kelas: k, mapel: "Bahasa Inggris", displaySubject: disp,
              templateId: "sd_bing_v_color", topik: "Colors Flashcard",
              question: "Look at the circle! What color is it?",
              svg, options, answerIndex, tip: "Name the color in English.",
              kenapaBenar: `The color shown is ${c.en}.`, ringkasan: `Color: ${c.en}.`
            });
          }
          const signs = [
            { title: "LIBRARY SIGN", main: "KEEP QUIET", sub: "Reading area", ans: "We must not make noise", dist: ["We must run fast", "We should sing loudly", "We can play ball here"] },
            { title: "PARK SIGN", main: "DO NOT LITTER", sub: "Use the trash bin", ans: "Put rubbish in the bin", dist: ["Throw trash on the grass", "Pick all the flowers", "Climb the tall tree"] }
          ];
          const sg = pick(signs);
          const svg = svgBadgeCard(sg.title, sg.main, sg.sub, "#0284c7", "#e0f2fe");
          const { options, answerIndex } = makeOptions(sg.ans, sg.dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Bahasa Inggris", displaySubject: disp,
            templateId: "sd_bing_v_sign", topik: "Short Notice",
            question: "What does the notice above mean?",
            svg, options, answerIndex, tip: "Read the bold text carefully.",
            kenapaBenar: `"${sg.main}" means: ${sg.ans}.`, ringkasan: `${sg.main} = ${sg.ans}.`
          });
        }
      ]
    },

    "PJOK": {
      text: [
        (k, optC, disp) => {
          const items = k <= 2 ? [
            ["Menggosok gigi yang baik dilakukan minimal ... kali sehari.", "2", ["0", "1", "7"]],
            ["Sebelum makan, kita mencuci tangan memakai ...", "air bersih dan sabun", ["pasir", "cat air", "kertas"]],
            ["Gerakan berpindah tempat dengan cepat disebut ...", "berlari", ["tidur", "duduk", "diam"]]
          ] : [
            ["Gerakan berpindah tempat seperti berjalan dan berlari disebut gerak ...", "lokomotor", ["non-lokomotor", "statis", "pasif"]],
            ["Gerakan menekuk lutut atau memutar lengan di tempat disebut gerak ...", "non-lokomotor", ["lokomotor", "lari cepat", "renang"]],
            ["Tujuan utama pemanasan sebelum berolahraga adalah ...", "mengurangi risiko cedera otot", ["membuat cepat lelah", "menggantikan minum", "menambah kantuk"]],
            ["Melempar dan menangkap bola menggunakan alat disebut gerak ...", "manipulatif", ["non-lokomotor", "istirahat", "duduk"]]
          ];
          const [q, ans, dist] = pick(items);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "PJOK", displaySubject: disp,
            templateId: `sd_pjok_t_k${k}`, topik: k <= 2 ? "Kebersihan & Gerak" : "Pola Gerak & Kebugaran",
            question: q, options, answerIndex, tip: "Ingat kebiasaan sehat dan gerak olahraga.",
            kenapaBenar: `Jawaban yang tepat adalah "${ans}".`, ringkasan: `PJOK: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const svg = svgWrap(260, 114, "#ecfeff",
            `<circle cx='95' cy='57' r='42' fill='#ffffff' stroke='#0891b2' stroke-width='3'/>` +
            `<path d='M95,15 A42,42 0 0,0 53,57 L95,57 Z' fill='#fde047'/>` +
            `<path d='M95,15 A42,42 0 0,1 137,57 L95,57 Z' fill='#4ade80'/>` +
            `<path d='M53,57 A42,42 0 0,0 95,99 L95,57 Z' fill='#fb923c'/>` +
            `<path d='M137,57 A42,42 0 0,1 95,99 L95,57 Z' fill='#f87171'/>` +
            `<text x='152' y='36' font-size='9.5' font-weight='bold' fill='#854d0e'>■ Makanan Pokok</text>` +
            `<text x='152' y='52' font-size='9.5' font-weight='bold' fill='#166534'>■ Sayuran</text>` +
            `<text x='152' y='68' font-size='9.5' font-weight='bold' fill='#9a3412'>■ Buah-buahan</text>` +
            `<text x='152' y='84' font-size='9.5' font-weight='bold' fill='#991b1b'>■ Lauk-pauk</text>`, 310
          );
          const parts = [
            { q: "Pada piring gizi seimbang, nasi dan jagung termasuk ...", ans: "Makanan pokok (karbohidrat)", dist: ["Lauk-pauk", "Sayuran", "Buah-buahan"] },
            { q: "Bayam dan wortel termasuk kelompok ...", ans: "Sayuran", dist: ["Makanan pokok", "Lauk-pauk", "Pemanis"] },
            { q: "Ikan, telur, tahu, dan tempe termasuk kelompok ...", ans: "Lauk-pauk (protein)", dist: ["Sayuran", "Buah-buahan", "Makanan pokok"] }
          ];
          const p = pick(parts);
          const { options, answerIndex } = makeOptions(p.ans, p.dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "PJOK", displaySubject: disp,
            templateId: "sd_pjok_v_gizi", topik: "Piring Gizi Seimbang",
            question: p.q, svg, options, answerIndex, tip: "Cocokkan dengan 4 bagian warna piring.",
            kenapaBenar: `Kelompok yang benar adalah ${p.ans}.`,
            ringkasan: "Gizi seimbang: makanan pokok, sayur, buah, lauk-pauk."
          });
        }
      ]
    },

    "Seni Rupa": {
      text: [
        (k, optC, disp) => {
          const mixes = [
            { a: "merah", b: "kuning", res: "jingga (oranye)" },
            { a: "biru", b: "kuning", res: "hijau" },
            { a: "merah", b: "biru", res: "ungu" }
          ];
          if (k <= 3) {
            const m = pick(mixes);
            const { options, answerIndex } = makeOptions(m.res, ["jingga (oranye)", "hijau", "ungu", "hitam"], optC);
            return makeItem({
              mode: "sd", kelas: k, mapel: "Seni Rupa", displaySubject: disp,
              templateId: "sd_srp_t_warna", topik: "Campur Warna",
              question: `Campuran warna ${m.a} dan ${m.b} menjadi warna ...`,
              options, answerIndex, tip: "Warna primer: merah, kuning, biru.",
              kenapaBenar: `${m.a} + ${m.b} = ${m.res}.`, ringkasan: `${m.a} + ${m.b} = ${m.res}.`
            });
          }
          const adv = [
            ["Tiga warna pokok (primer) dalam seni rupa adalah ...", "merah, kuning, dan biru", ["hijau, ungu, dan jingga", "hitam, putih, dan abu-abu", "cokelat, merah, dan hitam"]],
            ["Sifat permukaan benda (halus, kasar, licin) disebut unsur ...", "tekstur", ["tempo", "nada", "volume"]],
            ["Pengulangan motif secara teratur pada batik disebut prinsip ...", "irama (ritme)", ["kebisingan", "kekosongan", "kegelapan"]]
          ];
          const [q, ans, dist] = pick(adv);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Seni Rupa", displaySubject: disp,
            templateId: "sd_srp_t_unsur", topik: "Unsur & Prinsip Seni Rupa",
            question: q, options, answerIndex, tip: "Ingat unsur: titik, garis, bidang, warna, tekstur.",
            kenapaBenar: `Jawaban benar: "${ans}".`, ringkasan: `Seni Rupa: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const mixes = [
            { c1: "#ef4444", c2: "#facc15", ans: "Jingga (Oranye)" },
            { c1: "#2563eb", c2: "#facc15", ans: "Hijau" },
            { c1: "#ef4444", c2: "#2563eb", ans: "Ungu" }
          ];
          const m = pick(mixes);
          const svg = svgWrap(260, 82, "#fff7ed",
            `<circle cx='48' cy='41' r='22' fill='${m.c1}'/><text x='92' y='50' font-size='26' font-weight='bold' text-anchor='middle'>+</text>` +
            `<circle cx='136' cy='41' r='22' fill='${m.c2}'/><text x='180' y='50' font-size='26' font-weight='bold' text-anchor='middle'>=</text>` +
            `<circle cx='222' cy='41' r='22' fill='#ffffff' stroke='#64748b' stroke-width='2.5' stroke-dasharray='5,4'/>` +
            `<text x='222' y='49' font-size='22' font-weight='bold' text-anchor='middle'>?</text>`, 300
          );
          const { options, answerIndex } = makeOptions(m.ans, ["Jingga (Oranye)", "Hijau", "Ungu", "Abu-abu"], optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Seni Rupa", displaySubject: disp,
            templateId: "sd_srp_v_mix", topik: "Visual Campur Warna",
            question: "Warna apa yang muncul di lingkaran tanda tanya (?)?",
            svg, options, answerIndex, tip: "Gabungkan dua warna primer di sebelah kiri.",
            kenapaBenar: `Campuran tersebut menghasilkan warna ${m.ans}.`, ringkasan: `Hasil = ${m.ans}.`
          });
        }
      ]
    },

    "Seni Musik": {
      text: [
        (k, optC, disp) => {
          const bank = k <= 4 ? [
            ["Alat musik yang TIDAK bernada untuk mengatur irama disebut ...", "ritmis", ["melodis", "harmonis", "gesek"]],
            ["Contoh alat musik ritmis adalah ...", "kendang dan drum", ["pianika dan gitar", "seruling dan biola", "piano dan angklung"]],
            ["Not angka '1' dibaca ...", "do", ["re", "mi", "sol"]],
            ["Not angka '5' dibaca ...", "sol", ["do", "re", "la"]]
          ] : [
            ["Tempo 'Allegro' berarti lagu dinyanyikan ...", "cepat dan riang", ["sangat lambat", "sedang", "sangat pelan"]],
            ["Tempo 'Andante' berarti kecepatan lagu ...", "sedang seperti berjalan", ["sangat cepat", "sangat lambat", "tergesa-gesa"]],
            ["Lagu daerah 'Bungong Jeumpa' berasal dari ...", "Aceh", ["Jawa Barat", "Papua", "Maluku"]],
            ["Lagu daerah 'Ampar-Ampar Pisang' berasal dari ...", "Kalimantan Selatan", ["Aceh", "Jawa Tengah", "Sulawesi Selatan"]]
          ];
          const [q, ans, dist] = pick(bank);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Seni Musik", displaySubject: disp,
            templateId: `sd_smk_t_k${k}`, topik: k <= 4 ? "Irama & Not Angka" : "Tempo & Lagu Daerah",
            question: q, options, answerIndex, tip: "Urutan not: 1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si.",
            kenapaBenar: `Jawaban benar: "${ans}".`, ringkasan: `Seni Musik: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const notes = [
            { num: "1", name: "do", y: 78 }, { num: "2", name: "re", y: 70 },
            { num: "3", name: "mi", y: 62 }, { num: "4", name: "fa", y: 54 },
            { num: "5", name: "sol", y: 46 }, { num: "6", name: "la", y: 38 },
            { num: "7", name: "si", y: 30 }
          ];
          const n = pick(notes);
          const lines = [30, 42, 54, 66, 78].map(y => `<line x1='30' y1='${y}' x2='250' y2='${y}' stroke='#64748b' stroke-width='1.5'/>`).join("");
          const svg = svgWrap(280, 104, "#f0f9ff",
            `${lines}<ellipse cx='140' cy='${n.y}' rx='11' ry='8' fill='#0284c7'/>` +
            `<line x1='150' y1='${n.y}' x2='150' y2='${n.y - 24}' stroke='#0284c7' stroke-width='2.5'/>` +
            `<text x='140' y='96' font-size='13' font-weight='bold' text-anchor='middle' fill='#0c4a6e'>Not angka: ${n.num}</text>`
          );
          const { options, answerIndex } = makeOptions(n.name, notes.map(x => x.name), optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Seni Musik", displaySubject: disp,
            templateId: "sd_smk_v_not", topik: "Notasi Tangga Nada",
            question: `Not angka "${n.num}" pada gambar dibaca ...`,
            svg, options, answerIndex, tip: "Hitung naik dari 1 (do), 2 (re), 3 (mi)...",
            kenapaBenar: `Not angka ${n.num} dibaca "${n.name}".`, ringkasan: `${n.num} = ${n.name}.`
          });
        }
      ]
    },

    "Seni Tari": {
      text: [
        (k, optC, disp) => {
          const bank = [
            ["Unsur utama dalam seni tari adalah ...", "gerak tubuh yang ritmis", ["warna cat minyak", "teks berita", "rumus hitung"]],
            ["Garis imajiner di lantai yang dilalui penari disebut ...", "pola lantai", ["pola warna", "garis bilangan", "tangga nada"]],
            ["Tiga elemen pendukung gerak tari adalah ruang, waktu, dan ...", "tenaga", ["kertas", "suhu", "magnet"]],
            ["Barisan penari lurus dari depan ke belakang membentuk pola lantai ...", "vertikal", ["lingkaran", "melengkung", "zig-zag"]]
          ];
          const [q, ans, dist] = pick(bank);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Seni Tari", displaySubject: disp,
            templateId: "sd_str_t_dasar", topik: "Dasar Seni Tari",
            question: q, options, answerIndex, tip: "Bayangkan penari bergerak di panggung.",
            kenapaBenar: `Jawaban benar: "${ans}".`, ringkasan: `Seni Tari: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const patterns = [
            { name: "Garis Vertikal", pts: [[120, 22], [120, 44], [120, 66], [120, 88]] },
            { name: "Garis Horizontal", pts: [[50, 55], [96, 55], [142, 55], [188, 55]] },
            { name: "Garis Diagonal", pts: [[56, 86], [98, 65], [140, 44], [182, 23]] },
            { name: "Pola Lingkaran", pts: [[120, 22], [156, 44], [142, 82], [98, 82], [84, 44]] },
            { name: "Pola Huruf V", pts: [[56, 30], [88, 56], [120, 82], [152, 56], [184, 30]] }
          ];
          const p = pick(patterns);
          const dots = p.pts.map(([x, y], i) => `<circle cx='${x}' cy='${y}' r='9' fill='#e11d48'/><text x='${x}' y='${y + 3.5}' font-size='9' font-weight='bold' text-anchor='middle' fill='#ffffff'>${i + 1}</text>`).join("");
          const svg = svgWrap(240, 108, "#fff1f2", `<rect x='14' y='10' width='212' height='88' rx='8' fill='#ffffff' stroke='#fda4af' stroke-dasharray='4,3'/>${dots}`, 270);
          const { options, answerIndex } = makeOptions(p.name, patterns.map(x => x.name), optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Seni Tari", displaySubject: disp,
            templateId: "sd_str_v_pola", topik: "Pola Lantai Tari",
            question: "Titik merah adalah posisi penari. Pola lantai pada gambar adalah ...",
            svg, options, answerIndex, tip: "Hubungkan titik 1 sampai akhir dengan garis khayal.",
            kenapaBenar: `Susunan titik penari membentuk ${p.name}.`, ringkasan: `Pola lantai: ${p.name}.`
          });
        }
      ]
    },

    "Pendidikan Agama & Budi Pekerti": {
      text: [
        (k, optC, disp) => {
          const nama = pick(NAMES);
          const cases = [
            [`${nama} menemukan uang jatuh di halaman sekolah lalu menyerahkannya kepada guru. Sikap ${nama} adalah ...`, "jujur", ["sombong", "malas", "boros"]],
            [`Saat teman sedang beribadah, sikap terpuji ${nama} adalah ...`, "tenang dan saling menghormati", ["mengganggunya", "berteriak keras", "mengejeknya"]],
            [`${nama} selalu mengucapkan terima kasih setelah dibantu. Hal itu menunjukkan sikap ...`, "santun dan bersyukur", ["angkuh", "egois", "pemarah"]],
            [`${nama} mengembalikan buku pinjaman teman tepat waktu dan rapi. ${nama} bersikap ...`, "amanah (dapat dipercaya)", ["ceroboh", "lalai", "acuh tak acuh"]]
          ];
          const [q, ans, dist] = pick(cases);
          const { options, answerIndex } = makeOptions(ans, dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Pendidikan Agama & Budi Pekerti", displaySubject: disp,
            templateId: "sd_pabp_t_karakter", topik: "Budi Pekerti Mulia",
            question: q, options, answerIndex, tip: "Pilih sikap terpuji yang sesuai cerita.",
            kenapaBenar: `Perilaku ${nama} mencerminkan sikap ${ans}.`, ringkasan: `Budi pekerti: ${ans}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const nama = pick(NAMES);
          const cards = [
            { m: `${nama} membuang sampah pada tempatnya`, s: "Merawat lingkungan sekitar", ans: "Peduli lingkungan", dist: ["Merusak alam", "Ceroboh", "Malas belajar"] },
            { m: `${nama} berbagi bekal dengan teman`, s: "Membantu sesama dengan tulus", ans: "Dermawan & peduli sesama", dist: ["Kikir (pelit)", "Iri hati", "Pamer"] },
            { m: `${nama} menyapa guru dengan ramah`, s: "Hormat kepada yang lebih tua", ans: "Sopan santun", dist: ["Kasar", "Acuh tak acuh", "Pemarah"] }
          ];
          const c = pick(cards);
          const [l1, l2] = splitTwoLines(c.m, 30);
          const svg = svgBadgeCard("KARTU BUDI PEKERTI", l1, l2 || c.s, "#059669", "#ecfdf5");
          const { options, answerIndex } = makeOptions(c.ans, c.dist, optC);
          return makeItem({
            mode: "sd", kelas: k, mapel: "Pendidikan Agama & Budi Pekerti", displaySubject: disp,
            templateId: "sd_pabp_v_kartu", topik: "Kartu Sikap Terpuji",
            question: "Nilai karakter apa yang ditunjukkan kartu di atas?",
            svg, options, answerIndex, tip: "Amati perbuatan baik pada kartu.",
            kenapaBenar: `"${c.m}" mencerminkan sikap ${c.ans}.`, ringkasan: c.ans
          });
        }
      ]
    }
  };

  // HANDLER MODE SPMB PKN STAN (TWK, TIU, TKP 1-5)
  const PASAL_UUD = [
    { p: "Pasal 1 ayat (3)", isi: "Negara Indonesia adalah negara hukum" },
    { p: "Pasal 23 ayat (1)", isi: "APBN ditetapkan setiap tahun dengan undang-undang" },
    { p: "Pasal 23D", isi: "Negara memiliki suatu bank sentral yang diatur undang-undang" },
    { p: "Pasal 23E ayat (1)", isi: "BPK memeriksa pengelolaan dan tanggung jawab keuangan negara" },
    { p: "Pasal 27 ayat (2)", isi: "Hak warga negara atas pekerjaan dan penghidupan yang layak" },
    { p: "Pasal 28D ayat (1)", isi: "Hak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil" },
    { p: "Pasal 31 ayat (4)", isi: "Prioritas anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD" },
    { p: "Pasal 33 ayat (3)", isi: "Bumi, air, dan kekayaan alam dikuasai negara untuk kemakmuran rakyat" },
    { p: "Pasal 36", isi: "Bahasa Negara ialah Bahasa Indonesia" }
  ];

  const HIERARKI_UU = [
    "UUD NRI Tahun 1945", "Ketetapan MPR", "Undang-Undang / Perppu",
    "Peraturan Pemerintah (PP)", "Peraturan Presiden (Perpres)",
    "Peraturan Daerah Provinsi", "Peraturan Daerah Kabupaten/Kota"
  ];

  const STAN_HANDLERS = {
    "TWK": {
      text: [
        (k, optC, disp) => {
          const item = pick(PASAL_UUD), askPasal = Math.random() < 0.5;
          const q = askPasal
            ? `Ketentuan "${item.isi}" dalam UUD NRI Tahun 1945 diatur pada ...`
            : `Substansi utama yang diatur dalam ${item.p} UUD NRI Tahun 1945 adalah ...`;
          const ans = askPasal ? item.p : item.isi;
          const { options, answerIndex } = makeOptions(ans, PASAL_UUD.filter(x => x.p !== item.p).map(x => askPasal ? x.p : x.isi), optC);
          return makeItem({
            mode: "pknstan", mapel: "TWK", displaySubject: disp,
            templateId: "stan_twk_t_pasal", topik: "Pasal Kunci UUD 1945",
            question: q, options, answerIndex,
            tip: "Kelompokkan Bab VIII (Keuangan/APBN/BPK), Bab XIII (Pendidikan), Bab XIV (Perekonomian).",
            kenapaBenar: `${item.p} UUD NRI Tahun 1945 mengatur: ${item.isi}.`,
            ringkasan: `${item.p} = ${item.isi}.`
          });
        },
        (k, optC, disp) => {
          const events = [
            { th: "1908", ev: "Berdirinya Budi Utomo (Kebangkitan Nasional)" },
            { th: "1928", ev: "Kongres Pemuda II dan Ikrar Sumpah Pemuda" },
            { th: "1 Juni 1945", ev: "Penyampaian gagasan dasar negara Pancasila di sidang BPUPKI" },
            { th: "17 Agustus 1945", ev: "Proklamasi Kemerdekaan Republik Indonesia" },
            { th: "18 Agustus 1945", ev: "Pengesahan UUD NRI Tahun 1945 oleh PPKI" },
            { th: "1955", ev: "Konferensi Asia-Afrika di Bandung" }
          ];
          const e = pick(events);
          const { options, answerIndex } = makeOptions(e.ev, events.filter(x => x.th !== e.th).map(x => x.ev), optC);
          return makeItem({
            mode: "pknstan", mapel: "TWK", displaySubject: disp,
            templateId: "stan_twk_t_sejarah", topik: "Sejarah Kebangsaan",
            question: `Peristiwa penting kebangsaan Indonesia pada ${e.th} adalah ...`,
            options, answerIndex, tip: "Urutkan tonggak: 1908 → 1928 → Jun 1945 → Agt 1945 → 1955.",
            kenapaBenar: `Pada ${e.th} terjadi: ${e.ev}.`, ringkasan: `${e.th}: ${e.ev}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const missIdx = rand(1, 5), ans = HIERARKI_UU[missIdx];
          const bars = [missIdx - 1, missIdx, missIdx + 1].map((idx, row) => {
            const w = 172 + row * 38, x = (300 - w) / 2, y = 26 + row * 30;
            const isMiss = idx === missIdx;
            return `<rect x='${x}' y='${y}' width='${w}' height='24' rx='6' fill='${isMiss ? "#fef08a" : "#dbeafe"}' stroke='${isMiss ? "#ca8a04" : "#1d4ed8"}' stroke-width='2'/>` +
                   `<text x='150' y='${y + 15.5}' font-size='10' font-weight='bold' text-anchor='middle'>${idx + 1}. ${esc(isMiss ? "[ ? ]" : HIERARKI_UU[idx])}</text>`;
          }).join("");
          const svg = svgWrap(300, 122, "#f8fafc", `<text x='150' y='16' font-size='10.5' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>HIERARKI PERATURAN (UU NO. 12/2011)</text>${bars}`, 340);
          const { options, answerIndex } = makeOptions(ans, HIERARKI_UU.filter(x => x !== ans), optC);
          return makeItem({
            mode: "pknstan", mapel: "TWK", displaySubject: disp,
            templateId: "stan_twk_v_hierarki", topik: "Hierarki Perundang-Undangan",
            question: "Peraturan yang tepat untuk mengisi tingkat [ ? ] adalah ...",
            svg, options, answerIndex, tip: "Urutan: UUD → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota.",
            kenapaBenar: `Urutan ke-${missIdx + 1} sesuai UU No. 12 Tahun 2011 adalah ${ans}.`,
            ringkasan: `Di bawah ${HIERARKI_UU[missIdx - 1]} adalah ${ans}.`
          });
        }
      ]
    },

    "TIU": {
      text: [
        (k, optC, disp) => {
          const s = rand(3, 18), d = rand(4, 13);
          const seq = [0, 1, 2, 3, 4].map(i => s + i * d), ans = s + 5 * d;
          const { options, answerIndex } = makeNumOptions(ans, optC, String, 1, [ans + d, ans - 2, ans + 2, ans - 1]);
          return makeItem({
            mode: "pknstan", mapel: "TIU", displaySubject: disp,
            templateId: "stan_tiu_t_deret", topik: "Deret Aritmetika",
            question: `Tentukan suku selanjutnya: ${seq.join(", ")}, ...`,
            options, answerIndex, tip: "Cari selisih tetap antar dua suku berurutan.",
            kenapaBenar: `Beda tetap +${d}, maka ${seq[4]} + ${d} = ${ans}.`,
            ringkasan: `Un = a + (n-1)b → ${ans}.`
          });
        },
        (k, optC, disp) => {
          const sets = [
            ["ASN", "menjunjung integritas", "mengutamakan pelayanan publik"],
            ["peserta lulus SKD", "memenuhi nilai ambang batas", "lanjut ke tahap berikutnya"],
            ["pegawai keuangan", "memahami aturan anggaran", "bekerja secara akuntabel"]
          ];
          const [A, B, C] = pick(sets), nama = pick(NAMES), ans = `${nama} ${C}`;
          const { options, answerIndex } = makeOptions(ans, [
            `${nama} tidak ${C}`,
            `Sebagian ${A} tidak ${C}`,
            `Semua yang ${C} pasti ${nama}`,
            `${nama} bukan ${A}`
          ], optC);
          return makeItem({
            mode: "pknstan", mapel: "TIU", displaySubject: disp,
            templateId: "stan_tiu_t_silogisme", topik: "Silogisme",
            question: `Premis 1: Semua ${A} ${B}.\nPremis 2: Semua yang ${B} ${C}.\nPremis 3: ${nama} adalah ${A}.\nKesimpulan yang sah adalah ...`,
            options, answerIndex, tip: "Silogisme berantai: P → Q, Q → R, P benar ⊢ R benar.",
            kenapaBenar: `Karena ${nama} termasuk ${A}, maka pasti ${ans}.`,
            ringkasan: "P → Q, Q → R, P ⊢ R."
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const validAngles = [0, 45, 90, 135, 180, 225, 270, 315];
          const startDeg = pick([0, 45, 90, 135, 180]), stepDeg = pick([45, 90]);
          const frames = [0, 1, 2].map(i => {
            const cx = 48 + i * 74, deg = (startDeg + i * stepDeg) % 360;
            return `<rect x='${cx - 28}' y='18' width='56' height='56' rx='8' fill='#ffffff' stroke='#334155' stroke-width='2'/>` +
                   `<g transform='rotate(${deg} ${cx} 46)'><line x1='${cx}' y1='64' x2='${cx}' y2='28' stroke='#2563eb' stroke-width='4' stroke-linecap='round'/><polygon points='${cx},22 ${cx - 7},33 ${cx + 7},33' fill='#dc2626'/></g>` +
                   `<text x='${cx}' y='88' font-size='10' text-anchor='middle'>Pola ${i + 1}</text>`;
          }).join("");
          const ansDeg = (startDeg + 3 * stepDeg) % 360;
          const fmtDeg = v => `${v}° searah jarum jam`;
          const svg = svgWrap(312, 98, "#f1f5f9",
            `${frames}<rect x='242' y='18' width='56' height='56' rx='8' fill='#fef08a' stroke='#ca8a04' stroke-width='2' stroke-dasharray='4,3'/>` +
            `<text x='270' y='54' font-size='26' font-weight='bold' text-anchor='middle' fill='#854d0e'>?</text>` +
            `<text x='270' y='88' font-size='10' text-anchor='middle'>Pola 4</text>`, 360
          );
          const { options, answerIndex } = makeOptions(fmtDeg(ansDeg), validAngles.filter(v => v !== ansDeg).map(fmtDeg), optC);
          return makeItem({
            mode: "pknstan", mapel: "TIU", displaySubject: disp,
            templateId: "stan_tiu_v_rotasi", topik: "TIU Figural — Serial Rotasi",
            question: "Amati ujung panah merah (0° = tegak ke atas). Sudut panah pada Pola 4 (?) adalah ...",
            svg, options, answerIndex, tip: "Hitung besar putaran tetap tiap langkah.",
            kenapaBenar: `Putaran tetap +${stepDeg}° searah jarum jam, sehingga Pola 4 = ${ansDeg}°.`,
            ringkasan: `Aturan rotasi: +${stepDeg}°.`
          });
        }
      ]
    },

    "TKP": {
      text: [
        (k, optC, disp) => {
          const scenarios = [
            {
              aspek: "Pelayanan Publik",
              q: "Saat loket hampir tutup, seorang warga lanjut usia datang dari luar daerah dan kurang satu lembar salinan dokumen. Sikap Anda adalah ...",
              opts: [
                { label: "Menyambut ramah, mengarahkan lokasi fotokopi terdekat, dan tetap memproses setelah lengkap sesuai SOP", score: 5 },
                { label: "Menjelaskan kekurangan berkas dengan sopan dan mempersilakan kembali besok pagi pada urutan awal", score: 4 },
                { label: "Menerima berkas sementara sambil menuliskan daftar kekurangannya", score: 3 },
                { label: "Meminta warga membaca papan persyaratan di depan ruang tunggu", score: 2 },
                { label: "Menolak langsung karena jam operasional hampir berakhir", score: 1 }
              ]
            },
            {
              aspek: "Literasi Digital & TIK",
              q: "Unit kerja Anda menerapkan aplikasi pengarsipan digital baru, namun beberapa rekan senior masih kesulitan menggunakannya. Tindakan Anda adalah ...",
              opts: [
                { label: "Membuat panduan ringkas langkah demi langkah dan menawarkan pendampingan praktik bersama", score: 5 },
                { label: "Membantu rekan yang bertanya saat mengalami kendala teknis", score: 4 },
                { label: "Mengirimkan tautan buku manual resmi aplikasi ke grup tim", score: 3 },
                { label: "Tetap fokus menyelesaikan arsip milik sendiri terlebih dahulu", score: 2 },
                { label: "Meminta kembali menggunakan cara manual sepenuhnya", score: 1 }
              ]
            },
            {
              aspek: "Sosial Budaya & Wawasan Kebangsaan",
              q: "Anda ditempatkan di daerah dengan bahasa dan adat istiadat yang berbeda dari kampung halaman. Langkah terbaik agar adaptasi berjalan baik adalah ...",
              opts: [
                { label: "Mempelajari budaya setempat, menghormati norma lokal, dan berkomunikasi sopan dengan semua warga", score: 5 },
                { label: "Menyesuaikan diri saat berinteraksi di kantor sambil bertanya kepada rekan lokal", score: 4 },
                { label: "Tetap bersikap netral dan membatasi komunikasi hanya pada urusan dinas", score: 3 },
                { label: "Hanya bergaul dengan rekan yang berasal dari daerah yang sama", score: 2 },
                { label: "Membanding-bandingkan adat setempat secara negatif dengan daerah asal", score: 1 }
              ]
            },
            {
              aspek: "Profesionalisme & Jejaring Kerja",
              q: "Rekan satu tim mendadak sakit saat tenggat laporan lintas unit tinggal 3 jam lagi. Sikap Anda adalah ...",
              opts: [
                { label: "Berkoordinasi dengan atasan dan tim untuk membagi sisa tugas agar laporan selesai tepat waktu dan akurat", score: 5 },
                { label: "Mengerjakan bagian yang dikuasai terlebih dahulu lalu meminta dukungan rekan lain", score: 4 },
                { label: "Mengajukan penyesuaian jadwal kepada pimpinan lintas unit", score: 3 },
                { label: "Menunggu kabar rekan yang sakit sebelum melanjutkan pekerjaan", score: 2 },
                { label: "Menyerahkan laporan yang belum selesai tanpa penjelasan koordinasi", score: 1 }
              ]
            }
          ];
          const sc = pick(scenarios), tkp = makeTkpOptions(sc.opts);
          return makeItem({
            mode: "pknstan", mapel: "TKP", displaySubject: disp,
            templateId: "stan_tkp_t_skenario", topik: `TKP — ${sc.aspek} (Skor 1-5)`,
            question: `[Aspek: ${sc.aspek}] ${sc.q}`,
            options: tkp.options, answerIndex: tkp.answerIndex, scoringType: tkp.scoringType,
            tip: "Prioritaskan solusi proaktif, ramah, kolaboratif, dan sesuai SOP.",
            kenapaBenar: `Opsi skor 5 adalah "${tkp.options[tkp.answerIndex].label}".`,
            ringkasan: `${sc.aspek}: Proaktif + Solutif + Patuh SOP = 5 poin.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const svg = svgWrap(308, 106, "#f0fdf4",
            `<text x='154' y='18' font-size='10.5' font-weight='bold' text-anchor='middle' fill='#14532d'>ALUR LAYANAN (TITIK ANTREAN)</text>` +
            `<rect x='10' y='34' width='68' height='46' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='44' y='60' font-size='9' text-anchor='middle'>1. Daftar</text>` +
            `<rect x='84' y='34' width='68' height='46' rx='8' fill='#fee2e2' stroke='#dc2626' stroke-width='2'/><text x='118' y='54' font-size='8.5' font-weight='bold' text-anchor='middle' fill='#991b1b'>2. Verifikasi</text><text x='118' y='68' font-size='8' text-anchor='middle'>(Antre lama)</text>` +
            `<rect x='158' y='34' width='68' height='46' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='192' y='60' font-size='9' text-anchor='middle'>3. Cetak</text>` +
            `<rect x='232' y='34' width='68' height='46' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='266' y='60' font-size='9' text-anchor='middle'>4. Selesai</text>`
          );
          const tkp = makeTkpOptions([
            { label: "Mengusulkan praverifikasi kelengkapan daring dan menambah petugas bantu pada jam sibuk", score: 5 },
            { label: "Membuka jalur khusus berkas lengkap agar antrean bergerak lebih cepat", score: 4 },
            { label: "Menampilkan papan estimasi waktu tunggu bagi pemohon", score: 3 },
            { label: "Menyarankan pemohon datang kembali pekan depan", score: 2 },
            { label: "Melewati tahap verifikasi tanpa izin agar antrean cepat selesai", score: 1 }
          ]);
          return makeItem({
            mode: "pknstan", mapel: "TKP", displaySubject: disp,
            templateId: "stan_tkp_v_sop", topik: "TKP — Flowchart SOP (Skor 1-5)",
            question: "Perhatikan titik hambatan (merah) pada bagan di atas. Usulan perbaikan terbaik adalah ...",
            svg, options: tkp.options, answerIndex: tkp.answerIndex, scoringType: tkp.scoringType,
            tip: "Atasi hambatan pada tahap 2 tanpa melanggar prosedur.",
            kenapaBenar: "Opsi skor 5 mengurai akar masalah secara sistemik dan tetap mematuhi SOP.",
            ringkasan: "Solusi layanan = efisien + akurat + patuh SOP."
          });
        }
      ]
    }
  };

  // HANDLER MODE UTBK-SNBT (7 SUBTES)
  function caesarShift(word, shift) {
    return word.toUpperCase().replace(/[A-Z]/g, ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65));
  }

  const SNBT_HANDLERS = {
    "Penalaran Umum": {
      text: [
        (k, optC, disp) => {
          const pairs = [
            ["curah hujan tinggi", "debit sungai meningkat"],
            ["siswa berlatih rutin", "akurasi pengerjaan naik"],
            ["biaya produksi turun", "laba usaha UMKM meningkat"],
            ["literasi membaca kuat", "pemahaman teks ilmiah meningkat"]
          ];
          const [P, Q] = pick(pairs);
          const eqAns = `Jika tidak benar bahwa ${Q}, maka tidak benar bahwa ${P}`;
          const { options, answerIndex } = makeOptions(eqAns, [
            `Jika ${Q}, maka ${P}`,
            `Jika tidak benar bahwa ${P}, maka ${Q}`,
            `${P} dan tidak benar bahwa ${Q}`,
            `Jika tidak benar bahwa ${P}, maka tidak benar bahwa ${Q}`
          ], optC);
          return makeItem({
            mode: "snbt", mapel: "Penalaran Umum", displaySubject: disp,
            templateId: "snbt_pu_t_kontraposisi", topik: "Kontraposisi Logika",
            question: `Pernyataan: "Jika ${P}, maka ${Q}." Pernyataan yang ekuivalen adalah ...`,
            options, answerIndex, tip: "Kontraposisi: (P → Q) ≡ (~Q → ~P).",
            kenapaBenar: "Implikasi P → Q selalu setara dengan ~Q → ~P.",
            ringkasan: "(P → Q) ≡ (~Q → ~P)."
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const both = rand(4, 12), onlyA = rand(6, 16), onlyB = rand(5, 15), out = rand(2, 9);
          const total = both + onlyA + onlyB + out;
          const svg = svgWrap(290, 122, "#f8fafc",
            `<rect x='14' y='12' width='262' height='98' rx='10' fill='#ffffff' stroke='#64748b' stroke-width='2'/>` +
            `<circle cx='116' cy='62' r='36' fill='#3b82f6' fill-opacity='0.25' stroke='#2563eb' stroke-width='2.5'/>` +
            `<circle cx='164' cy='62' r='36' fill='#22c55e' fill-opacity='0.25' stroke='#16a34a' stroke-width='2.5'/>` +
            `<text x='84' y='30' font-size='10' font-weight='bold' fill='#1d4ed8'>Basket</text>` +
            `<text x='180' y='30' font-size='10' font-weight='bold' fill='#15803d'>Musik</text>` +
            `<text x='98' y='66' font-size='14' font-weight='bold' text-anchor='middle'>${onlyA}</text>` +
            `<text x='140' y='66' font-size='14' font-weight='bold' text-anchor='middle'>${both}</text>` +
            `<text x='182' y='66' font-size='14' font-weight='bold' text-anchor='middle'>${onlyB}</text>` +
            `<text x='240' y='98' font-size='11' font-weight='bold' fill='#475569'>Luar: ${out}</text>`
          );
          const { options, answerIndex } = makeNumOptions(total, optC, v => `${v} siswa`, 5, [onlyA + onlyB + both, total + both, total - out, onlyA + onlyB]);
          return makeItem({
            mode: "snbt", mapel: "Penalaran Umum", displaySubject: disp,
            templateId: "snbt_pu_v_venn", topik: "Diagram Venn",
            question: "Berdasarkan Diagram Venn di atas, jumlah seluruh siswa yang disurvei adalah ...",
            svg, options, answerIndex, tip: "Jumlahkan setiap wilayah satu kali saja.",
            kenapaBenar: `Total = ${onlyA} + ${both} + ${onlyB} + ${out} = ${total} siswa.`,
            ringkasan: `Total = ${total}.`
          });
        }
      ]
    },

    "Pengetahuan & Pemahaman Umum": {
      text: [
        (k, optC, disp) => {
          const shift = rand(1, 5);
          const words = ["SEKOLAH", "NEGARA", "BUDAYA", "MANDIRI", "PUSTAKA", "CERDAS", "HUKUM"];
          const ex = "BELAJAR", target = pick(words);
          const exCode = caesarShift(ex, shift), ans = caesarShift(target, shift);
          const { options, answerIndex } = makeOptions(ans, [
            caesarShift(target, shift + 1),
            caesarShift(target, shift + 2),
            caesarShift(target, (shift + 25) % 26),
            caesarShift(target, shift + 3)
          ], optC);
          return makeItem({
            mode: "snbt", mapel: "Pengetahuan & Pemahaman Umum", displaySubject: disp,
            templateId: "snbt_ppu_t_panda", topik: "Bahasa Panda / Sandi",
            question: `Dalam suatu sandi, "${ex}" ditulis "${exCode}". Dengan pola sama, "${target}" ditulis ...`,
            options, answerIndex, tip: "Hitung selisih urutan huruf pada contoh.",
            kenapaBenar: `Setiap huruf digeser maju +${shift} huruf. "${target}" → "${ans}".`,
            ringkasan: `Geser +${shift} huruf.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const webs = [
            { center: "KENDARAAN", subs: ["Kereta", "Kapal", "Pesawat"] },
            { center: "ALAT TULIS", subs: ["Pensil", "Pulpen", "Spidol"] }
          ];
          const w = pick(webs);
          const svg = svgWrap(290, 108, "#fdf2f8",
            `<rect x='92' y='12' width='106' height='28' rx='8' fill='#be185d'/><text x='145' y='30' font-size='10.5' font-weight='bold' text-anchor='middle' fill='#ffffff'>${w.center}</text>` +
            w.subs.map((s, i) => `<line x1='145' y1='40' x2='${48 + i * 97}' y2='66' stroke='#db2777' stroke-width='2'/><rect x='${12 + i * 97}' y='66' width='72' height='28' rx='7' fill='#fce7f3' stroke='#db2777'/><text x='${48 + i * 97}' y='84' font-size='10' font-weight='bold' text-anchor='middle' fill='#831843'>${s}</text>`).join("")
          );
          const { options, answerIndex } = makeOptions("Hubungan hipernim-hiponim", [
            "Hubungan antonim mutlak", "Hubungan homograf", "Hubungan sebab-akibat", "Hubungan polisemi"
          ], optC);
          return makeItem({
            mode: "snbt", mapel: "Pengetahuan & Pemahaman Umum", displaySubject: disp,
            templateId: "snbt_ppu_v_web", topik: "Peta Relasi Semantik",
            question: "Relasi makna antara kata induk (atas) dan cabang (bawah) pada bagan adalah ...",
            svg, options, answerIndex, tip: "Kata umum = hipernim, kata khusus = hiponim.",
            kenapaBenar: `${w.center} adalah hipernim dari ${w.subs.join(", ")}.`,
            ringkasan: "Hipernim (umum) → Hiponim (khusus)."
          });
        }
      ]
    },

    "Pemahaman Bacaan & Menulis": {
      text: [
        (k, optC, disp) => {
          const pairs = [
            ["aktivitas", "aktifitas"], ["analisis", "analisa"], ["apotek", "apotik"],
            ["atlet", "atlit"], ["diagnosis", "diagnosa"], ["efektivitas", "efektifitas"],
            ["hierarki", "hirarki"], ["ijazah", "ijasah"], ["izin", "ijin"],
            ["karier", "karir"], ["risiko", "resiko"], ["sistem", "sistim"]
          ];
          const [baku, nonBaku] = pick(pairs);
          const dist = durstenfeldShuffle(pairs.filter(p => p[0] !== baku)).slice(0, 4).map(p => p[1]);
          const { options, answerIndex } = makeOptions(baku, dist, optC);
          return makeItem({
            mode: "snbt", mapel: "Pemahaman Bacaan & Menulis", displaySubject: disp,
            templateId: "snbt_pbm_t_baku", topik: "Kata Baku KBBI VI",
            question: "Manakah kata yang penulisannya BAKU sesuai KBBI VI?",
            options, answerIndex, tip: "Perhatikan akhiran baku -ivitas dan -isis.",
            kenapaBenar: `Bentuk baku sesuai KBBI VI adalah "${baku}", bukan "${nonBaku}".`,
            ringkasan: `Baku: ${baku}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const cases = [
            { l1: "(1) Para peneliti (2) melakukan analisa", l2: "(3) kualitas air (4) di tiga sungai.", ans: "Segmen (2) → 'analisis'", fix: "analisa → analisis" },
            { l1: "(1) Dinas terkait (2) mendata aktifitas", l2: "(3) pasar pagi (4) pada bulan Mei.", ans: "Segmen (2) → 'aktivitas'", fix: "aktifitas → aktivitas" },
            { l1: "(1) Peserta (2) membawa ijasah asli", l2: "(3) saat proses (4) verifikasi berkas.", ans: "Segmen (2) → 'ijazah'", fix: "ijasah → ijazah" }
          ];
          const c = pick(cases);
          const svg = svgBadgeCard("EDITOR SUNTING EYD V", c.l1, c.l2, "#4f46e5", "#eef2ff");
          const { options, answerIndex } = makeOptions(c.ans, [
            "Segmen (1) → hapus kata pertama",
            "Segmen (3) → ganti tanda seru",
            "Segmen (4) → hapus tanda titik",
            "Seluruh segmen sudah baku"
          ], optC);
          return makeItem({
            mode: "snbt", mapel: "Pemahaman Bacaan & Menulis", displaySubject: disp,
            templateId: "snbt_pbm_v_editor", topik: "Sunting Ejaan EYD V",
            question: "Perbaikan kata tidak baku yang tepat pada kartu di atas adalah ...",
            svg, options, answerIndex, tip: "Periksa ejaan kata serapan tiap segmen.",
            kenapaBenar: `Perbaikan baku: ${c.fix}.`, ringkasan: c.fix
          });
        }
      ]
    },

    "Pengetahuan Kuantitatif": {
      text: [
        (k, optC, disp) => {
          const x = rand(2, 11), a = rand(2, 8), b = rand(3, 19), c = a * x + b;
          const { options, answerIndex } = makeNumOptions(x, optC, String, 0, [x + 1, x - 1, x + 2, x + 3]);
          return makeItem({
            mode: "snbt", mapel: "Pengetahuan Kuantitatif", displaySubject: disp,
            templateId: "snbt_pk_t_linear", topik: "Persamaan Linear",
            question: `Jika ${a}x + ${b} = ${c}, maka nilai x adalah ...`,
            options, answerIndex, tip: "Kurangkan kedua ruas dengan b, lalu bagi a.",
            kenapaBenar: `${a}x = ${c - b} → x = ${x}.`, ringkasan: `x = ${x}.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
          const [a, b, c] = pick(triples);
          const svg = svgWrap(240, 128, "#eff6ff",
            `<polygon points='55,98 185,98 55,28' fill='#bfdbfe' stroke='#1d4ed8' stroke-width='3'/>` +
            `<rect x='55' y='84' width='14' height='14' fill='none' stroke='#1d4ed8' stroke-width='2'/>` +
            `<text x='36' y='66' font-size='13' font-weight='bold' text-anchor='middle'>${a}</text>` +
            `<text x='120' y='116' font-size='13' font-weight='bold' text-anchor='middle'>${b}</text>` +
            `<text x='132' y='56' font-size='14' font-weight='bold' fill='#dc2626'>x = ?</text>`, 270
          );
          const { options, answerIndex } = makeNumOptions(c, optC, String, 2, [a + b, Math.abs(b - a), c + 2, c - 1]);
          return makeItem({
            mode: "snbt", mapel: "Pengetahuan Kuantitatif", displaySubject: disp,
            templateId: "snbt_pk_v_pythagoras", topik: "Pythagoras",
            question: "Panjang sisi miring x pada segitiga siku-siku di atas adalah ...",
            svg, options, answerIndex, tip: "x = √(a² + b²).",
            kenapaBenar: `x = √(${a * a} + ${b * b}) = √${c * c} = ${c}.`,
            ringkasan: `Tripel: (${a}, ${b}, ${c}).`
          });
        },
        (k, optC, disp) => {
          const xi = rand(2, 6), yi = rand(2, 6), g = gcd(xi, yi);
          const ca = yi / g, cb = xi / g, cc = (xi * yi) / g;
          const ans = fmtLinearEq(ca, "+", cb, cc);
          const svg = svgWrap(220, 130, "#f8fafc",
            `<line x1='35' y1='100' x2='195' y2='100' stroke='#334155' stroke-width='2'/>` +
            `<line x1='55' y1='18' x2='55' y2='116' stroke='#334155' stroke-width='2'/>` +
            `<line x1='55' y1='38' x2='155' y2='100' stroke='#dc2626' stroke-width='3'/>` +
            `<circle cx='55' cy='38' r='4' fill='#dc2626'/><text x='34' y='42' font-size='11' font-weight='bold'>(0,${yi})</text>` +
            `<circle cx='155' cy='100' r='4' fill='#dc2626'/><text x='155' y='116' font-size='11' font-weight='bold' text-anchor='middle'>(${xi},0)</text>`, 250
          );
          const { options, answerIndex } = makeOptions(ans, [
            fmtLinearEq(ca, "-", cb, cc),
            fmtLinearEq(ca, "+", cb, cc + 1),
            fmtLinearEq(ca, "+", cb, cc + 2),
            fmtLinearEq(cb + 1, "+", ca, cc),
            fmtLinearEq(ca, "+", cb + 1, cc + 3)
          ], optC);
          return makeItem({
            mode: "snbt", mapel: "Pengetahuan Kuantitatif", displaySubject: disp,
            templateId: "snbt_pk_v_garis", topik: "Persamaan Garis Lurus",
            question: `Persamaan garis melalui (0, ${yi}) dan (${xi}, 0) adalah ...`,
            svg, options, answerIndex, tip: "Melalui (0, a) dan (b, 0) → ax + by = ab.",
            kenapaBenar: `${yi}x + ${xi}y = ${xi * yi}, disederhanakan menjadi ${ans}.`,
            ringkasan: "ax + by = ab."
          });
        }
      ]
    },

    "Literasi dalam Bahasa Indonesia": {
      text: [
        (k, optC, disp) => {
          const v1 = rand(120, 220), naik = rand(30, 80), v2 = v1 + naik;
          const kota = pick(["Bandung", "Semarang", "Yogyakarta", "Makassar", "Serang", "Malang"]);
          const ans = `Peningkatan ${naik} pelaku UMKM di ${kota} yang memakai catatan digital`;
          const { options, answerIndex } = makeOptions(ans, [
            `Penurunan jumlah UMKM di ${kota} sebesar ${naik} unit`,
            "Seluruh UMKM wajib menutup toko fisik",
            `Jumlah UMKM pada tahun kedua hanya ${v1} unit`,
            "Tidak ada perubahan jumlah UMKM"
          ], optC);
          return makeItem({
            mode: "snbt", mapel: "Literasi dalam Bahasa Indonesia", displaySubject: disp,
            templateId: "snbt_lbi_t_info", topik: "Inferensi Teks Informasi",
            question: `"Jumlah UMKM di ${kota} yang memakai pencatatan digital naik dari ${v1} unit menjadi ${v2} unit." Informasi yang sesuai adalah ...`,
            options, answerIndex, tip: "Hitung selisih angka akhir dikurangi angka awal.",
            kenapaBenar: `Selisih kenaikan = ${v2} - ${v1} = ${naik} unit.`, ringkasan: `+${naik} unit.`
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const y1 = rand(40, 70), y2 = y1 + rand(10, 20), y3 = y2 + rand(5, 25), diff = y3 - y1;
          const svg = svgWrap(270, 122, "#f0fdf4",
            `<text x='135' y='16' font-size='10.5' font-weight='bold' text-anchor='middle' fill='#14532d'>INDEKS BACA PERPUSTAKAAN</text>` +
            `<line x1='30' y1='96' x2='240' y2='96' stroke='#0f172a' stroke-width='2'/>` +
            `<rect x='50' y='${(96 - y1 * 0.65).toFixed(1)}' width='36' height='${(y1 * 0.65).toFixed(1)}' fill='#60a5fa'/><text x='68' y='${(91 - y1 * 0.65).toFixed(1)}' font-size='10' font-weight='bold' text-anchor='middle'>${y1}</text><text x='68' y='110' font-size='10' text-anchor='middle'>2024</text>` +
            `<rect x='117' y='${(96 - y2 * 0.65).toFixed(1)}' width='36' height='${(y2 * 0.65).toFixed(1)}' fill='#34d399'/><text x='135' y='${(91 - y2 * 0.65).toFixed(1)}' font-size='10' font-weight='bold' text-anchor='middle'>${y2}</text><text x='135' y='110' font-size='10' text-anchor='middle'>2025</text>` +
            `<rect x='184' y='${(96 - y3 * 0.65).toFixed(1)}' width='36' height='${(y3 * 0.65).toFixed(1)}' fill='#16a34a'/><text x='202' y='${(91 - y3 * 0.65).toFixed(1)}' font-size='10' font-weight='bold' text-anchor='middle'>${y3}</text><text x='202' y='110' font-size='10' text-anchor='middle'>2026</text>`
          );
          const { options, answerIndex } = makeNumOptions(diff, optC, v => `Naik ${v} poin`, 1, [y2 - y1, y3 - y2, y3 + y1, diff + 5]);
          return makeItem({
            mode: "snbt", mapel: "Literasi dalam Bahasa Indonesia", displaySubject: disp,
            templateId: "snbt_lbi_v_grafik", topik: "Literasi Data",
            question: "Perubahan indeks baca dari 2024 ke 2026 pada grafik di atas adalah ...",
            svg, options, answerIndex, tip: "Kurangkan nilai 2026 dengan 2024.",
            kenapaBenar: `${y3} - ${y1} = naik ${diff} poin.`, ringkasan: `+${diff} poin.`
          });
        }
      ]
    },

    "Literasi dalam Bahasa Inggris": {
      text: [
        (k, optC, disp) => {
          const mins = pick([15, 20, 25, 30]);
          const topic = pick([
            { act: "spaced retrieval practice", ben: "long-term retention" },
            { act: "daily academic reading", ben: "vocabulary growth" },
            { act: "interleaved practice", ben: "strategy selection accuracy" }
          ]);
          const ans = `Practicing ${topic.act} for ${mins} minutes daily improves ${topic.ben}`;
          const { options, answerIndex } = makeOptions(ans, [
            `Cramming once a month works better than ${topic.act}`,
            `${topic.act} removes the need for teachers`,
            "Students should study only once a year",
            `${topic.ben} cannot be trained at all`
          ], optC);
          return makeItem({
            mode: "snbt", mapel: "Literasi dalam Bahasa Inggris", displaySubject: disp,
            templateId: "snbt_lbe_t_mainidea", topik: "Main Idea",
            question: `Passage: "Studies show that dedicating ${mins} minutes daily to ${topic.act} strengthens ${topic.ben}." What is the main idea?`,
            options, answerIndex, tip: "Identify the central claim of the sentence.",
            kenapaBenar: `The passage directly states: ${ans}.`, ringkasan: ans
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const ev = pick([
            { name: "FREE CODING WORKSHOP", info: "Sat, 09:00-11:30 WIB • Public Library", ans: "The workshop is held on Saturday morning for free", dist: ["It requires a high registration fee", "It takes place at midnight", "It lasts for ten hours", "Only teachers may enter"] },
            { name: "BOOK SWAP FESTIVAL", info: "Sun, 10:00-14:00 WIB • City Park", ans: "Visitors can exchange books for four hours on Sunday", dist: ["The park is closed on Sunday", "Books are sold only by auction", "It runs on Monday morning", "It lasts thirty minutes"] }
          ]);
          const svg = svgBadgeCard("COMMUNITY NOTICE", ev.name, ev.info, "#0369a1", "#e0f2fe");
          const { options, answerIndex } = makeOptions(ev.ans, ev.dist, optC);
          return makeItem({
            mode: "snbt", mapel: "Literasi dalam Bahasa Inggris", displaySubject: disp,
            templateId: "snbt_lbe_v_notice", topik: "Notice Inference",
            question: "Which statement is TRUE based on the notice card above?",
            svg, options, answerIndex, tip: "Check day, hours, location, and key words.",
            kenapaBenar: `Based on "${ev.name} (${ev.info})": ${ev.ans}.`, ringkasan: ev.name
          });
        }
      ]
    },

    "Penalaran Matematika": {
      text: [
        (k, optC, disp) => {
          const debit = rand(3, 9), menit = pick([10, 12, 15, 20, 25, 30]), vol = debit * menit;
          const { options, answerIndex } = makeNumOptions(vol, optC, v => `${v} liter`, 5, [debit + menit, vol + debit, vol - debit, vol * 2]);
          return makeItem({
            mode: "snbt", mapel: "Penalaran Matematika", displaySubject: disp,
            templateId: "snbt_pm_t_debit", topik: "Debit & Volume",
            question: `Keran mengalirkan air dengan debit ${debit} liter/menit ke tangki kosong. Berapa liter air setelah ${menit} menit?`,
            options, answerIndex, tip: "Volume = Debit × Waktu.",
            kenapaBenar: `V = ${debit} × ${menit} = ${vol} liter.`, ringkasan: "V = D × t."
          });
        }
      ],
      visual: [
        (k, optC, disp) => {
          const scale = pick([100000, 200000, 250000, 500000]);
          const cm = pick([2, 4, 6, 8, 10]), km = (cm * scale) / 100000;
          const svg = svgWrap(290, 96, "#fefce8",
            `<text x='145' y='20' font-size='10.5' font-weight='bold' text-anchor='middle' fill='#854d0e'>SKALA 1 : ${scale.toLocaleString("id-ID")}</text>` +
            `<circle cx='46' cy='58' r='9' fill='#dc2626'/><text x='46' y='80' font-size='10' font-weight='bold' text-anchor='middle'>Kota A</text>` +
            `<line x1='55' y1='58' x2='235' y2='58' stroke='#0f172a' stroke-width='3' stroke-dasharray='6,4'/>` +
            `<text x='145' y='49' font-size='12' font-weight='bold' text-anchor='middle' fill='#1d4ed8'>${cm} cm</text>` +
            `<circle cx='244' cy='58' r='9' fill='#16a34a'/><text x='244' y='80' font-size='10' font-weight='bold' text-anchor='middle'>Kota B</text>`
          );
          const { options, answerIndex } = makeNumOptions(km, optC, v => `${v} km`, 1, [km * 10, cm * 2, km + 5, Math.max(1, km - 2)]);
          return makeItem({
            mode: "snbt", mapel: "Penalaran Matematika", displaySubject: disp,
            templateId: "snbt_pm_v_skala", topik: "Skala Peta",
            question: "Jarak sebenarnya dari Kota A ke Kota B pada denah di atas adalah ...",
            svg, options, answerIndex, tip: "JS = JP × Skala, lalu bagi 100.000 (cm → km).",
            kenapaBenar: `JS = (${cm} × ${scale.toLocaleString("id-ID")}) / 100.000 = ${km} km.`,
            ringkasan: `JS = ${km} km.`
          });
        }
      ]
    }
  };

  // UNIVERSAL FACTORY (STRICT GATE + 3-PASS ANTI-DEADLOCK)
  const Factory = {
    getSubjects(mode, kelas) {
      return (SUBJECT_CATALOG[getModeKey(mode, kelas)] || []).slice();
    },

    registerHandler(modeKey, canonicalSubject, format, fn) {
      const store = modeKey.startsWith("sd_") ? SD_HANDLERS : modeKey === "pknstan" ? STAN_HANDLERS : SNBT_HANDLERS;
      if (!store[canonicalSubject]) store[canonicalSubject] = { text: [], visual: [] };
      if (format === "text" || format === "visual") store[canonicalSubject][format].push(fn);
    },

    _bucket(modeKey, canonicalSubject) {
      if (modeKey.startsWith("sd_")) return SD_HANDLERS[canonicalSubject] || null;
      if (modeKey === "pknstan") return STAN_HANDLERS[canonicalSubject] || null;
      return SNBT_HANDLERS[canonicalSubject] || null;
    },

    generateOne({ mode, kelas, subject, displaySubject, format }) {
      const mk = getModeKey(mode, kelas);
      const allowed = SUBJECT_CATALOG[mk] || [];
      const canonical = normalizeSubject(mk, subject);
      if (!canonical || canonical === "ACAK" || !allowed.includes(canonical)) return null;
      const bucket = this._bucket(mk, canonical);
      if (!bucket) return null;
      const fmt = (format === "text" || format === "visual")
        ? format
        : (Math.random() < (VISUAL_RATIO[mk] || 0.45) ? "visual" : "text");
      const fns = bucket[fmt] || [];
      if (!fns.length) return null;
      const kNum = mk.startsWith("sd_") ? Number(mk.replace("sd_k", "")) : null;
      const item = pick(fns)(kNum, getOptionCount(mk), displaySubject || canonical);
      const ok = validateGeneratedItem(item, {
        mode: mk.startsWith("sd_") ? "sd" : mk,
        kelas: kNum,
        canonicalSubject: canonical,
        format: fmt
      });
      return ok ? item : null;
    },

    generateBatch({ mode, kelas, subject = "ACAK", displaySubject, format = "mixed", count = 3, seenHashes = new Set(), maxHistory = 240 }) {
      const mk = getModeKey(mode, kelas);
      const safeCount = Math.min(200, Math.max(1, parseInt(count, 10) || 1));
      const allowed = SUBJECT_CATALOG[mk] || [];
      const normSub = normalizeSubject(mk, subject);
      if (!normSub) return { items: [], repeatedCount: 0, error: `Mapel "${subject}" tidak ditemukan.` };

      const subjects = normSub === "ACAK" ? allowed : [normSub];
      const plan = [];
      for (let i = 0; i < safeCount; i++) {
        plan.push({
          sub: subjects[i % subjects.length],
          fmt: format === "mixed" ? ((i / safeCount) < (VISUAL_RATIO[mk] || 0.45) ? "visual" : "text") : format
        });
      }

      const items = [];
      const sessionSigs = new Set();
      let repeatedCount = 0;

      for (const slot of durstenfeldShuffle(plan)) {
        let chosen = null;
        const req = {
          mode: mk.startsWith("sd_") ? "sd" : mk,
          kelas, subject: slot.sub,
          displaySubject: normSub === "ACAK" ? slot.sub : (displaySubject || slot.sub),
          format: slot.fmt
        };
        for (let a = 0; a < 18 && !chosen; a++) {
          const c = this.generateOne(req);
          if (c && !sessionSigs.has(questionSignature(c)) && !seenHashes.has(questionSignature(c))) {
            chosen = c;
            sessionSigs.add(questionSignature(c));
            seenHashes.add(questionSignature(c));
          }
        }
        for (let a = 0; a < 14 && !chosen; a++) {
          const c = this.generateOne(req);
          if (c && !sessionSigs.has(questionSignature(c))) {
            chosen = c;
            sessionSigs.add(questionSignature(c));
          }
        }
        if (!chosen) {
          chosen = this.generateOne(req);
          if (chosen) repeatedCount += 1;
        }
        if (chosen) items.push(chosen);
      }

      if (seenHashes.size > maxHistory * Math.max(1, subjects.length)) {
        const keep = Array.from(seenHashes).slice(-maxHistory);
        seenHashes.clear();
        keep.forEach(s => seenHashes.add(s));
      }

      const ordered = normSub === "ACAK"
        ? interleaveByKey(items, q => q.mapel)
        : interleaveByKey(items, q => q.templateId || q.topik);

      return { items: ordered, repeatedCount, error: null };
    }
  };

  // SESSION BUILDER (CUSTOM SET 1-200 + AUTO-REPLENISH + 3-PART FEEDBACK)
  const SessionBuilder = {
    clampCount(raw, modeKey) {
      const n = parseInt(raw, 10);
      if (!Number.isFinite(n) || n < 1) return modeKey.startsWith("sd_") ? 10 : 20;
      return Math.min(200, n);
    },

    loadPrefs(mode, kelas) {
      const mk = getModeKey(mode, kelas);
      const def = {
        targetCount: mk.startsWith("sd_") ? 10 : 20,
        format: "mixed",
        orderMode: (mk === "sd_k1" || mk === "sd_k2") ? "blocked" : "cross_random",
        batchAddSize: 3,
        autoAdvance: false
      };
      try {
        const raw = localStorage.getItem(`prefs_${mk}`);
        return raw ? Object.assign(def, JSON.parse(raw)) : def;
      } catch (_) {
        return def;
      }
    },

    savePrefs(mode, kelas, prefs) {
      try { localStorage.setItem(`prefs_${getModeKey(mode, kelas)}`, JSON.stringify(prefs)); } catch (_) {}
    },

    buildSession({ mode, kelas, subject = "ACAK", displaySubject, format = "mixed", orderMode = "blocked", targetCount, staticPool = [], seenHashes = new Set(), roundNumber = 1 }) {
      const mk = getModeKey(mode, kelas);
      const count = this.clampCount(targetCount, mk);
      const effectiveSub = orderMode === "cross_random" ? "ACAK" : (normalizeSubject(mk, subject) || "ACAK");
      const allowed = new Set(SUBJECT_CATALOG[mk] || []);

      const eligible = (staticPool || []).filter(q => {
        if (mk.startsWith("sd_") && Number(q.kelas) !== Number(mk.replace("sd_k", ""))) return false;
        const qSub = normalizeSubject(mk, q.mapel || q.subtes);
        if (!qSub || !allowed.has(qSub)) return false;
        if (effectiveSub !== "ACAK" && qSub !== effectiveSub) return false;
        if (format === "visual" && !q.svg) return false;
        if (format === "text" && q.svg) return false;
        return !seenHashes.has(questionSignature(q));
      });

      const staticPicked = durstenfeldShuffle(eligible).slice(0, count);
      staticPicked.forEach(q => seenHashes.add(questionSignature(q)));

      const deficit = Math.max(0, count - staticPicked.length);
      const gen = deficit > 0
        ? Factory.generateBatch({ mode: mk.startsWith("sd_") ? "sd" : mk, kelas, subject: effectiveSub, displaySubject, format, count: deficit, seenHashes })
        : { items: [], repeatedCount: 0 };

      let combined = staticPicked.concat(gen.items).slice(0, count);
      if (orderMode === "cross_random") combined = interleaveByKey(combined, q => normalizeSubject(mk, q.mapel || q.subtes) || q.mapel);
      else if (orderMode === "topic_random") combined = interleaveByKey(combined, q => q.templateId || q.topik || q.id);

      return {
        modeKey: mk,
        roundNumber,
        targetCount: count,
        actualCount: combined.length,
        subject: effectiveSub,
        format,
        orderMode,
        staticUsed: staticPicked.length,
        generatedUsed: gen.items.length,
        repeatedCount: gen.repeatedCount,
        questions: combined
      };
    },

    completeRound({ session, answers, staticPool = [], seenHashes = new Set() }) {
      let correct = 0, tkpScore = 0, tkpMax = 0;
      const wrongQuestions = [];
      const stats = {};

      session.questions.forEach((q, i) => {
        const chosen = answers[i];
        const key = `${q.mapel} - ${q.topik}`;
        if (!stats[key]) stats[key] = { total: 0, wrong: 0 };
        stats[key].total += 1;

        if (q.scoringType === "tkp_1_5") {
          tkpMax += 5;
          const pts = (q.options[chosen] && q.options[chosen].score) || 0;
          tkpScore += pts;
          if (pts >= 4) correct += 1;
          else { stats[key].wrong += 1; wrongQuestions.push(q); }
        } else if (chosen === q.answerIndex) {
          correct += 1;
        } else {
          stats[key].wrong += 1;
          wrongQuestions.push(q);
        }
      });

      const total = Math.max(1, session.questions.length);
      const pct = tkpMax > 0 && tkpMax === total * 5
        ? Math.round((tkpScore / tkpMax) * 100)
        : Math.round((correct / total) * 100);
      const mastered = pct >= 70;
      const weakTopics = Object.entries(stats)
        .filter(([, s]) => s.wrong > 0)
        .sort((a, b) => (b[1].wrong / b[1].total) - (a[1].wrong / a[1].total))
        .slice(0, 2)
        .map(([name, s]) => `${name} (${s.wrong}/${s.total} perlu latihan)`);

      const nextRound = session.roundNumber + 1;
      const isSd = session.modeKey.startsWith("sd_");
      const nextSession = this.buildSession({
        mode: isSd ? "sd" : session.modeKey,
        kelas: isSd ? Number(session.modeKey.replace("sd_k", "")) : null,
        subject: session.subject,
        format: session.format,
        orderMode: session.orderMode,
        targetCount: session.targetCount,
        staticPool,
        seenHashes,
        roundNumber: nextRound
      });

      return {
        summary: {
          roundFinished: session.roundNumber,
          total, correct, wrong: wrongQuestions.length, pct, mastered, tkpScore, tkpMax,
          feedUp: `Putaran #${session.roundNumber} - ${total}/${session.targetCount} soal selesai.`,
          feedBack: mastered
            ? `Skor ${pct}% (${correct}/${total}). Status: Tuntas (>= 70%).`
            : `Skor ${pct}% (${correct}/${total}). Status: Perlu Latihan (< 70%).`,
          weakTopics,
          feedForward: `Putaran #${nextRound} (${nextSession.actualCount} soal baru) sudah otomatis siap.`
        },
        wrongQuestions,
        nextSession
      };
    }
  };

  function speak(text, kelas) {
    if (!("speechSynthesis" in global)) return;
    global.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text || ""));
    u.lang = "id-ID";
    u.rate = (kelas && Number(kelas) <= 2) ? 0.9 : 0.98;
    global.speechSynthesis.speak(u);
  }

  function runSelfTest() {
    const failures = [];
    for (const [mk, subs] of Object.entries(SUBJECT_CATALOG)) {
      const mode = mk.startsWith("sd_") ? "sd" : mk;
      const kelas = mk.startsWith("sd_") ? Number(mk.replace("sd_k", "")) : null;
      for (const sub of subs) {
        for (const fmt of ["text", "visual"]) {
          const res = Factory.generateBatch({ mode, kelas, subject: sub, format: fmt, count: 3, seenHashes: new Set() });
          if (res.items.length !== 3) failures.push(`${mk}|${sub}|${fmt}: got ${res.items.length}`);
          res.items.forEach(it => {
            if (it.mapel !== sub) failures.push(`LEAK ${mk}|${sub}|${fmt} -> ${it.mapel}`);
            if (mode === "sd" && it.kelas !== kelas) failures.push(`GRADE_LEAK ${mk} -> k${it.kelas}`);
          });
        }
      }
    }
    for (const n of [7, 20, 35]) {
      const s = SessionBuilder.buildSession({ mode: "sd", kelas: 4, subject: "ACAK", format: "mixed", orderMode: "cross_random", targetCount: n, seenHashes: new Set() });
      if (s.actualCount !== n) failures.push(`CustomSet ${n}: got ${s.actualCount}`);
      if (s.questions.some(q => q.kelas !== 4)) failures.push("CrossRandom grade leak on SD K4");
    }
    const r1 = SessionBuilder.buildSession({ mode: "sd", kelas: 1, subject: "Pendidikan Pancasila", format: "mixed", orderMode: "blocked", targetCount: 5, seenHashes: new Set(), roundNumber: 1 });
    const done = SessionBuilder.completeRound({ session: r1, answers: [0, 1, 2, 0, 1], staticPool: [], seenHashes: new Set() });
    if (done.nextSession.roundNumber !== 2 || done.nextSession.actualCount !== 5) failures.push("AutoReplenish failed");
    const report = { passed: failures.length === 0, totalFailures: failures.length, failures };
    if (global.console && global.console.log) global.console.log("[ABB v13 SelfTest]", report);
    return report;
  }

  global.ABB_V13_ENGINE = {
    version: "13.0.1",
    SUBJECT_CATALOG,
    normalizeSubject,
    durstenfeldShuffle,
    interleaveByKey,
    questionSignature,
    validateGeneratedItem,
    Factory,
    SessionBuilder,
    speak,
    runSelfTest
  };
})(window);
