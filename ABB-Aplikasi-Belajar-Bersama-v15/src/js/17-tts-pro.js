/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/17-tts-pro.js */
/* ============================================================================
   v14.1 TTS PRO PATCH (NON-DESTRUCTIVE):
   - Smart Voice Selection (prioritas Neural / Natural / Google / Damayanti / Aria)
   - Normalisasi Teks & Kamus Pelafalan ID & EN (simbol matematika, logika,
     pecahan, pangkat, satuan, Rupiah, pukul/WIB, angka Romawi kontekstual,
     blank/isian soal, emoji, dan 70+ singkatan pendidikan/hukum/keuangan RI)
   - Sentence & Clause Chunking dengan jeda napas nyata (mengatasi bug potong
     ~15 detik Chromium & intonasi monoton)
   - Variasi prosodi/intonasi halus (?, !, label pembuka) + Pause/Resume
   - Deteksi bahasa otomatis lintas mode (STAN, SNBT v13, SD Bahasa Inggris,
     Try-Out SD) + Panel Pengaturan Suara persisten (localStorage: abb_tts_prefs)
   ============================================================================ */
(function applyV14TtsProPatch() {
  "use strict";

  const PREFS_KEY = "abb_tts_prefs";
  const DEFAULT_PREFS = {
    rate: 0.95,
    pitch: 1.0,
    pauseScale: 1.0,
    voiceId: "AUTO",
    voiceEn: "AUTO",
    intonation: true,
    autoReadOptions: false
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return Object.assign({}, DEFAULT_PREFS);
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_PREFS, {
        rate: clampNum(parsed.rate, 0.70, 1.40, DEFAULT_PREFS.rate),
        pitch: clampNum(parsed.pitch, 0.80, 1.25, DEFAULT_PREFS.pitch),
        pauseScale: clampNum(parsed.pauseScale, 0.5, 1.8, DEFAULT_PREFS.pauseScale),
        voiceId: typeof parsed.voiceId === "string" ? parsed.voiceId : "AUTO",
        voiceEn: typeof parsed.voiceEn === "string" ? parsed.voiceEn : "AUTO",
        intonation: parsed.intonation !== false,
        autoReadOptions: parsed.autoReadOptions === true
      });
    } catch (_) {
      return Object.assign({}, DEFAULT_PREFS);
    }
  }

  function savePrefs(p) {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch (_) {}
  }

  function clampNum(v, min, max, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n * 100) / 100));
  }

  const HTML_ENTITIES = {
    "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'",
    "&nbsp;": " ", "&ndash;": " sampai ", "&mdash;": ", ", "&times;": " × ",
    "&divide;": " ÷ ", "&minus;": " − ", "&le;": " ≤ ", "&ge;": " ≥ ", "&ne;": " ≠ ",
    "&plusmn;": " ± ", "&ldquo;": '"', "&rdquo;": '"', "&lsquo;": "'", "&rsquo;": "'",
    "&hellip;": "...", "&rArr;": " ⇒ ", "&rarr;": " → ", "&equiv;": " ≡ ",
    "&there4;": " ∴ ", "&deg;": "°", "&sup2;": "²", "&sup3;": "³",
    "&frac12;": "½", "&frac14;": "¼", "&frac34;": "¾", "&bull;": ", ",
    "&middot;": " × ", "&cap;": " ∩ ", "&cup;": " ∪ ", "&and;": " ∧ ", "&or;": " ∨ ",
    "&pi;": " pi "
  };

  function decodeHtml(str) {
    let s = String(str || "");
    s = s.replace(/<br\s*\/?>/gi, ".\n");
    s = s.replace(/<\/(p|div|li|tr|h[1-6])>/gi, ".\n");
    s = s.replace(/<[^>]+>/g, " ");
    s = s.replace(/&[a-zA-Z0-9#]+;/g, m => HTML_ENTITIES[m] !== undefined ? HTML_ENTITIES[m] : " ");
    return s;
  }

  function stripEmoji(str) {
    try {
      return str.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, " ");
    } catch (_) {
      return str.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, " ");
    }
  }

  const ROMAN_MAP_ID = {
    "I": "satu", "II": "dua", "III": "tiga", "IV": "empat", "V": "lima",
    "VI": "enam", "VII": "tujuh", "VIII": "delapan", "IX": "sembilan", "X": "sepuluh",
    "XI": "sebelas", "XII": "dua belas", "XIII": "tiga belas", "XIV": "empat belas",
    "XV": "lima belas", "XVI": "enam belas"
  };

  const SILA_ORD_ID = { "1": "kesatu", "2": "kedua", "3": "ketiga", "4": "keempat", "5": "kelima" };

  // Kamus pelafalan singkatan resmi Indonesia (terkurasi agar dibaca natural)
  const ID_ABBREVS = [
    [/\bUUD\s+NRI\s+Tahun\s+1945\b/g, "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945"],
    [/\bUUD\s+NRI\b/g, "Undang-Undang Dasar Negara Republik Indonesia"],
    [/\bUUD\s+1945\b/g, "Undang-Undang Dasar 1945"],
    [/\bUUDS\b/g, "U U D S"],
    [/\bUUD\b/g, "Undang-Undang Dasar"],
    [/\bPermenPAN-?RB\b/gi, "Permenpan R B"],
    [/\bKepmenPAN-?RB\b/gi, "Kepmenpan R B"],
    [/\bKemenPAN-?RB\b/gi, "Kemenpan R B"],
    [/\bPerppu\b/gi, "Perpu"],
    [/\bPKN\s+STAN\b/g, "P K N Stan"],
    [/\bUTBK-?SNBT\b/g, "U T B K, S N B T"],
    [/\bSPMB-?PM\b/g, "S P M B P M"],
    [/\bSPMB\b/g, "S P M B"],
    [/\bSNPMB\b/g, "S N P M B"],
    [/\bSD\/MI\b/g, "S D atau M I"],
    [/\bSMP\/MTs\b/g, "S M P atau M T S"],
    [/\bSMA\/MA\b/g, "S M A atau M A"],
    [/\bSMK\/MAK\b/g, "S M K atau M A K"],
    [/\bEYD\s+(?:Edisi\s+)?V\b/g, "E Y D edisi lima"],
    [/\bEYD\b/g, "E Y D"],
    [/\bKBBI\s+(?:Edisi\s+)?VI\b/g, "K B B I edisi enam"],
    [/\bKBBI\b/g, "K B B I"],
    [/\bRAPBN\b/g, "R A P B N"],
    [/\bAPBN\b/g, "A P B N"],
    [/\bAPBD\b/g, "A P B D"],
    [/\bLKPP\b/g, "L K P P"],
    [/\bDIPA\b/g, "Dipa"],
    [/\bBPK\b/g, "B P K"],
    [/\bBPKP\b/g, "B P K P"],
    [/\bDPRD\b/g, "D P R D"],
    [/\bDPR\b/g, "D P R"],
    [/\bDPD\b/g, "D P D"],
    [/\bMPR\b/g, "M P R"],
    [/\bMK\b/g, "M K"],
    [/\bMA\b/g, "M A"],
    [/\bKY\b/g, "K Y"],
    [/\bKPK\b/g, "K P K"],
    [/\bASN\b/g, "A S N"],
    [/\bCPNS\b/g, "C P N S"],
    [/\bPNS\b/g, "P N S"],
    [/\bBKN\b/g, "B K N"],
    [/\bCAT\b/g, "C A T"],
    [/\bSKD\b/g, "S K D"],
    [/\bTWK\b/g, "T W K"],
    [/\bTIU\b/g, "T I U"],
    [/\bTKP\b/g, "T K P"],
    [/\bTPA\b/g, "T P A"],
    [/\bTBI\b/g, "T B I"],
    [/\bTPS\b/g, "T P S"],
    [/\bPPU\b/g, "P P U"],
    [/\bPBM\b/g, "P B M"],
    [/\bLBI\b/g, "L B I"],
    [/\bLBE\b/g, "L B E"],
    [/\bPU\b/g, "P U"],
    [/\bPK\b/g, "P K"],
    [/\bPM\b/g, "P M"],
    [/\bIPAS\b/g, "Ipas"],
    [/\bPJOK\b/g, "P J O K"],
    [/\bPABP\b/g, "P A B P"],
    [/\bPPKn\b/gi, "P P K N"],
    [/\bPKn\b/g, "P K N"],
    [/\bTKA\b/g, "T K A"],
    [/\bAKM\b/g, "A K M"],
    [/\bSIBI\b/g, "Sibi"],
    [/\bBSKAP\b/g, "B S K A P"],
    [/\bSOP\b/g, "S O P"],
    [/\bTIK\b/g, "T I K"],
    [/\bUMKM\b/g, "U M K M"],
    [/\bBPUPKI\b/g, "B P U P K I"],
    [/\bPPKI\b/g, "P P K I"],
    [/\bNKRI\b/g, "N K R I"],
    [/\bHAM\b/g, "Ham"],
    [/\bKMB\b/g, "K M B"],
    [/\bKAA\b/g, "K A A"],
    [/\bGNB\b/g, "G N B"],
    [/\bASEAN\b/g, "Asean"],
    [/\bBMN\b/g, "B M N"],
    [/\bDJBC\b/g, "D J B C"],
    [/\bDJP\b/g, "D J P"],
    [/\bSPT\b/g, "S P T"],
    [/\bPPN\b/g, "P P N"],
    [/\bPPh\b/g, "P P H"],
    [/\bBEP\b/g, "B E P"],
    [/\bIRT\b/g, "I R T"],
    [/\bDOK\b/g, "D O K"],
    [/\bHOTS\b/g, "Hots"],
    [/\bSVG\b/g, "S V G"],
    [/\bWIB\b/g, "Waktu Indonesia Barat"],
    [/\bWITA\b/g, "Waktu Indonesia Tengah"],
    [/\bWIT\b/g, "Waktu Indonesia Timur"],
    [/\bUU\b/g, "Undang-Undang"],
    [/\bPP\b/g, "Peraturan Pemerintah"],
    [/\bNo\.\s*/g, "Nomor "],
    [/\bs\.d\.\s*/gi, "sampai dengan "],
    [/\ba\.n\.\s*/gi, "atas nama "],
    [/\bdsb\./gi, "dan sebagainya."],
    [/\bdll\./gi, "dan lain-lain."],
    [/\bmis\.\s*/gi, "misalnya "],
    [/\bhlm\.\s*/gi, "halaman "],
    [/\bdr\.\s*/g, "dokter "],
    [/\bDr\.\s*/g, "Doktor "],
    [/\bIr\.\s*/g, "Insinyur "],
    [/\bDrs\.\s*/g, "Doktorandus "]
  ];

  function normalizeForSpeech(rawText, lang) {
    const isEn = String(lang || "id-ID").toLowerCase().startsWith("en");
    let s = stripEmoji(decodeHtml(rawText));

    // Bersihkan penanda spasi
    s = s.replace(/\r\n?/g, "\n").replace(/\t/g, " ");

    // Hilangkan tanda baca markdown sederhana (*, _, `)
    s = s.replace(/[`*_~]{2,}/g, m => (/^_+$/.test(m) ? (isEn ? ", blank, " : ", titik-titik, ") : " "));

    // Blank / isian soal
    s = s.replace(/\[\s*(\?|\.{2,}|…)\s*\]/g, isEn ? ", blank, " : ", titik-titik, ");
    s = s.replace(/\(\s*\?\s*\)/g, isEn ? ", blank, " : ", tanda tanya, ");
    s = s.replace(/_{2,}/g, isEn ? ", blank, " : ", titik-titik, ");
    s = s.replace(/\.{3,}|…/g, isEn ? ", blank, " : ", titik-titik, ");

    if (isEn) {
      s = s.replace(/√\s*(\d+)/g, "square root of $1");
      s = s.replace(/(\d+)\s*²/g, "$1 squared");
      s = s.replace(/(\d+)\s*³/g, "$1 cubed");
      s = s.replace(/(\d+)\s*°/g, "$1 degrees");
      s = s.replace(/(\d+)\s*%/g, "$1 percent");
      s = s.replace(/½/g, "one half").replace(/¼/g, "one quarter").replace(/¾/g, "three quarters");
      s = s.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, "$1 over $2");
      s = s.replace(/\s*[×]\s*/g, " times ");
      s = s.replace(/\s*[÷]\s*/g, " divided by ");
      s = s.replace(/\s*≠\s*/g, " is not equal to ");
      s = s.replace(/\s*≤\s*/g, " is less than or equal to ");
      s = s.replace(/\s*≥\s*/g, " is greater than or equal to ");
      s = s.replace(/\s*=\s*/g, " equals ");
      s = s.replace(/\s*(→|⇒|->)\s*/g, ", then ");
      s = s.replace(/\s*\+\s*/g, " plus ");
      s = s.replace(/\s+[−-]\s+/g, " minus ");
      s = s.replace(/\s*&\s*/g, " and ");
    } else {
      // Mata uang Rupiah: Rp250.000,00 -> 250000 rupiah
      s = s.replace(/Rp\.?\s*([0-9]{1,3}(?:\.[0-9]{3})+)(?:,00|,-)?/gi, (_, num) => num.replace(/\./g, "") + " rupiah");
      s = s.replace(/Rp\.?\s*([0-9]+)(?:,00|,-)?/gi, "$1 rupiah");

      // Pukul / jam: Pukul 07.00 -> pukul 7 tepat; Pukul 09.30 -> pukul 9 lewat 30
      s = s.replace(/\bpukul\s+0?(\d{1,2})\.00\b/gi, "pukul $1 tepat");
      s = s.replace(/\bpukul\s+0?(\d{1,2})\.(\d{2})\b/gi, (_, h, m) => `pukul ${h} lewat ${parseInt(m, 10)}`);

      // Angka Romawi kontekstual (Kelas, Bab, Sila)
      s = s.replace(/\b(Kelas|Bab|Bagian|Tahap|Tingkat|Periode)\s+(XVI|XV|XIV|XIII|XII|XI|IX|VIII|VII|VI|IV|V|III|II|I)\b/g,
        (m, w, r) => ROMAN_MAP_ID[r] ? `${w} ${ROMAN_MAP_ID[r]}` : m);
      s = s.replace(/\bSila\s+ke-([1-5])\b/gi, (_, d) => `Sila ${SILA_ORD_ID[d] || ("ke " + d)}`);

      // Satuan umum & pangkat
      s = s.replace(/\bcm²\b/gi, " sentimeter persegi");
      s = s.replace(/\bcm³\b/gi, " sentimeter kubik");
      s = s.replace(/\bm²\b/gi, " meter persegi");
      s = s.replace(/\bm³\b/gi, " meter kubik");
      s = s.replace(/\bdm³\b/gi, " desimeter kubik");
      s = s.replace(/\bkm\/jam\b/gi, " kilometer per jam");
      s = s.replace(/\bm\/detik\b|\bm\/s\b/gi, " meter per detik");
      s = s.replace(/\bliter\/menit\b/gi, " liter per menit");
      s = s.replace(/\bcc\b/g, " sese");

      // Akar, pangkat, derajat, persen
      s = s.replace(/√\s*\(([^)]+)\)/g, "akar dari $1");
      s = s.replace(/√\s*(\d+)/g, "akar $1");
      s = s.replace(/([a-zA-Z0-9)])\s*²/g, "$1 kuadrat");
      s = s.replace(/([a-zA-Z0-9)])\s*³/g, "$1 pangkat tiga");
      s = s.replace(/([a-zA-Z0-9)])\s*⁴/g, "$1 pangkat empat");
      s = s.replace(/([a-zA-Z0-9)])\s*⁵/g, "$1 pangkat lima");
      s = s.replace(/(\d+)\s*°/g, "$1 derajat");
      s = s.replace(/(\d+)\s*%/g, "$1 persen");

      // Pecahan
      s = s.replace(/½/g, "setengah").replace(/¼/g, "seperempat").replace(/¾/g, "tiga perempat");
      s = s.replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (m, a, b) => {
        if (b.length === 4 && Number(b) >= 1945) return `${a} tahun ${b}`; // mis. UU 17/2003
        return `${a} per ${b}`;
      });

      // Operator logika & matematika
      s = s.replace(/\s*::\s*/g, ", sebanding dengan, ");
      s = s.replace(/\s*(⇔|<=>)\s*/g, " jika dan hanya jika ");
      s = s.replace(/\s*(⇒|=>)\s*/g, ", maka ");
      s = s.replace(/\s*(→|->)\s*/g, ", menuju ");
      s = s.replace(/\s*≡\s*/g, " ekuivalen dengan ");
      s = s.replace(/\s*∴\s*/g, ", jadi ");
      s = s.replace(/\s*⊢\s*/g, ", maka disimpulkan ");
      s = s.replace(/\s*∧\s*/g, " dan ");
      s = s.replace(/\s*∨\s*/g, " atau ");
      s = s.replace(/~([pqrA-Z(])/g, "tidak $1");
      s = s.replace(/\s*∈\s*/g, " elemen dari ");
      s = s.replace(/\s*∩\s*/g, " irisan ");
      s = s.replace(/\s*∪\s*/g, " gabungan ");
      s = s.replace(/\s*×\s*/g, " dikali ");
      s = s.replace(/\s*÷\s*/g, " dibagi ");
      s = s.replace(/\s*≠\s*/g, " tidak sama dengan ");
      s = s.replace(/\s*≤\s*/g, " kurang dari atau sama dengan ");
      s = s.replace(/\s*≥\s*/g, " lebih dari atau sama dengan ");
      s = s.replace(/\s*±\s*/g, " plus minus ");
      s = s.replace(/\s*=\s*/g, " sama dengan ");
      s = s.replace(/\s*\+\s*/g, " ditambah ");
      s = s.replace(/\s+[−-]\s+/g, " dikurangi ");
      s = s.replace(/([,(=\s])[−-](\d+)/g, "$1negatif $2");
      s = s.replace(/\s*&\s*/g, " dan ");

      // Analogi TIU (AUDITOR : LAPORAN)
      s = s.replace(/\s+:\s+/g, ", berbanding ");

      // Kamus singkatan resmi
      for (let i = 0; i < ID_ABBREVS.length; i++) {
        s = s.replace(ID_ABBREVS[i][0], ID_ABBREVS[i][1]);
      }

      // Nomor dalam kurung seperti (1) ... (2) ...
      s = s.replace(/\((\d{1,2})\)\s+/g, ", nomor $1, ");
    }

    // Rapikan tanda baca ganda & spasi
    s = s.replace(/[ \t]+/g, " ");
    s = s.replace(/\s*,\s*,+/g, ", ");
    s = s.replace(/\s*\.\s*\.+/g, ". ");
    s = s.replace(/\n{2,}/g, "\n");
    return s.trim();
  }

  // Pecah teks panjang menjadi segmen kalimat/klausa dengan jeda & jenis intonasi
  function splitIntoChunks(text) {
    const chunks = [];
    const lines = String(text || "").split(/\n+/).map(l => l.trim()).filter(Boolean);

    function pushSegment(seg, pauseMs, kind) {
      const clean = seg.replace(/^[,;:\s]+/, "").trim();
      if (!clean) return;
      // Pecah lagi jika terlalu panjang (>140 karakter) agar intonasi tetap alami & aman di Chrome
      if (clean.length > 140) {
        const subParts = clean.split(/(?<=,|;)\s+/);
        let buf = "";
        for (let i = 0; i < subParts.length; i++) {
          const part = subParts[i];
          if ((buf + " " + part).trim().length <= 135) {
            buf = (buf + " " + part).trim();
          } else {
            if (buf) chunks.push({ text: buf, pauseMs: 160, kind: "clause" });
            buf = part;
          }
        }
        if (buf) chunks.push({ text: buf, pauseMs, kind });
      } else {
        chunks.push({ text: clean, pauseMs, kind });
      }
    }

    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      const sentences = line.match(/[^.?!;:]+[.?!;:]*/g) || [line];
      for (let si = 0; si < sentences.length; si++) {
        const seg = sentences[si].trim();
        if (!seg) continue;
        const last = seg.slice(-1);
        let pauseMs = 260;
        let kind = "statement";
        if (last === "?") { pauseMs = 390; kind = "question"; }
        else if (last === "!") { pauseMs = 360; kind = "exclaim"; }
        else if (last === ".") { pauseMs = 320; kind = "statement"; }
        else if (last === ":" || last === ";") { pauseMs = 270; kind = "label"; }
        else if (si === sentences.length - 1) { pauseMs = 340; }
        pushSegment(seg, pauseMs, kind);
      }
      if (chunks.length && li < lines.length - 1) {
        chunks[chunks.length - 1].pauseMs = Math.max(chunks[chunks.length - 1].pauseMs, 400);
      }
    }
    return chunks;
  }

  function scoreVoice(voice, targetLang) {
    const vLang = String(voice.lang || "").toLowerCase().replace("_", "-");
    const tLang = String(targetLang || "id-ID").toLowerCase().replace("_", "-");
    const tBase = tLang.split("-")[0];
    const name = String(voice.name || "").toLowerCase();

    if (!vLang.startsWith(tBase)) return -1;
    let score = 10;
    if (vLang === tLang) score += 20;

    // Prioritas suara Neural / Natural / berkualitas tinggi
    if (name.includes("natural")) score += 60;
    if (name.includes("neural")) score += 55;
    if (name.includes("online") && name.includes("microsoft")) score += 45;
    if (name.includes("google")) score += 42;
    if (name.includes("siri") || name.includes("enhanced") || name.includes("premium")) score += 40;
    if (tBase === "id" && (name.includes("gadis") || name.includes("ardi") || name.includes("damayanti"))) score += 35;
    if (tBase === "en" && (name.includes("aria") || name.includes("jenny") || name.includes("guy") || name.includes("samantha") || name.includes("daniel"))) score += 30;
    if (name.includes("espeak") || name.includes("mbrola")) score -= 30;
    if (voice.default) score += 4;
    return score;
  }

  function getAllVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
    try { return window.speechSynthesis.getVoices() || []; } catch (_) { return []; }
  }

  function detectQuestionLang(q) {
    if (!q) return "id-ID";
    if (q.ttsLang && String(q.ttsLang).toLowerCase().startsWith("en")) return "en-US";
    const sub = String(q.subtes || q.mapel || "").toLowerCase();
    if (sub === "lbe" || sub === "tbi" || sub.includes("bahasa inggris") || sub.includes("english")) return "en-US";
    const txt = String(q.ttsText || q.soal || q.question || "");
    if (/\b(What|Which|Choose|Complete the sentence|Passage:|According to the|The author)\b/.test(txt)) return "en-US";
    return "id-ID";
  }

  function buildOptionsSpeech(q, lang) {
    const isEn = String(lang || "id-ID").toLowerCase().startsWith("en");
    const rawOpts = q.opsi || q.options || [];
    if (!Array.isArray(rawOpts) || !rawOpts.length) return "";
    const letters = ["A", "B", "C", "D", "E"];
    return rawOpts.map((o, i) => {
      const key = (o && typeof o === "object" && o.key) ? o.key : (letters[i] || String(i + 1));
      const lbl = (o && typeof o === "object") ? (o.label != null ? o.label : (o.text || "")) : String(o || "");
      return `${isEn ? "Option" : "Pilihan"} ${key}: ${lbl}.`;
    }).join("\n");
  }

  const prefs = loadPrefs();
  let _token = 0;
  let _timer = null;
  let _speaking = false;
  let _paused = false;

  function syncUiState() {
    document.querySelectorAll(".abb-tts-rate-lbl").forEach(el => {
      el.textContent = prefs.rate.toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1") + "x";
    });
    document.querySelectorAll(".v12-tts-bar").forEach(bar => {
      bar.classList.toggle("tts-speaking", _speaking && !_paused);
    });
    document.querySelectorAll(".abb-tts-pause-btn").forEach(btn => {
      if (!_speaking) {
        btn.style.display = "none";
      } else {
        btn.style.display = "inline-flex";
        btn.textContent = _paused ? "▶️ Lanjut" : "⏸️ Jeda";
      }
    });
    const rS = document.getElementById("ttsRateSlider");
    const rL = document.getElementById("ttsRateValLabel");
    if (rS) rS.value = String(prefs.rate);
    if (rL) rL.textContent = prefs.rate.toFixed(2) + "x";
    const pS = document.getElementById("ttsPitchSlider");
    const pL = document.getElementById("ttsPitchValLabel");
    if (pS) pS.value = String(prefs.pitch);
    if (pL) pL.textContent = prefs.pitch.toFixed(2);
    const jS = document.getElementById("ttsPauseSlider");
    const jL = document.getElementById("ttsPauseValLabel");
    if (jS) jS.value = String(prefs.pauseScale);
    if (jL) jL.textContent = prefs.pauseScale.toFixed(1) + "x";
    const iT = document.getElementById("ttsIntonationToggle");
    if (iT) iT.checked = !!prefs.intonation;
    const oT = document.getElementById("ttsReadOptsToggle");
    if (oT) oT.checked = !!prefs.autoReadOptions;
  }

  const ttsProApi = {
    get rate() { return prefs.rate; },
    set rate(v) { prefs.rate = clampNum(v, 0.70, 1.40, 0.95); savePrefs(prefs); syncUiState(); },

    prefs,
    normalizeForSpeech,
    detectQuestionLang,
    buildOptionsSpeech,

    pickBestVoice(lang) {
      const voices = getAllVoices();
      if (!voices.length) return null;
      const isEn = String(lang || "id-ID").toLowerCase().startsWith("en");
      const chosenName = isEn ? prefs.voiceEn : prefs.voiceId;
      if (chosenName && chosenName !== "AUTO") {
        const exact = voices.find(v => v.name === chosenName);
        if (exact) return exact;
      }
      let best = null, bestScore = -1;
      for (let i = 0; i < voices.length; i++) {
        const sc = scoreVoice(voices[i], lang || "id-ID");
        if (sc > bestScore) { bestScore = sc; best = voices[i]; }
      }
      return best;
    },

    stop() {
      _token += 1;
      if (_timer) { clearTimeout(_timer); _timer = null; }
      _speaking = false;
      _paused = false;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      syncUiState();
    },

    togglePause() {
      if (!_speaking || typeof window === "undefined" || !("speechSynthesis" in window)) return;
      try {
        if (_paused) {
          window.speechSynthesis.resume();
          _paused = false;
        } else {
          window.speechSynthesis.pause();
          _paused = true;
        }
      } catch (_) {}
      syncUiState();
    },

    speak(text, lang, customRate, opts) {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (typeof app !== "undefined" && app.showToast) app.showToast("⚠️ Browser ini belum mendukung Text-to-Speech offline.");
        return;
      }
      this.stop();
      const targetLang = lang || "id-ID";
      const normalized = normalizeForSpeech(text, targetLang);
      if (!normalized) return;

      const chunks = splitIntoChunks(normalized);
      if (!chunks.length) return;

      const myToken = _token;
      const isFaseA = opts && opts.kelas && Number(opts.kelas) <= 2;
      const baseRate = typeof customRate === "number"
        ? clampNum(customRate, 0.70, 1.40, prefs.rate)
        : (isFaseA ? Math.max(0.78, prefs.rate - 0.08) : prefs.rate);
      const basePitch = isFaseA ? Math.min(1.18, prefs.pitch + 0.04) : prefs.pitch;
      const pauseMul = prefs.pauseScale * (isFaseA ? 1.2 : 1.0);
      const voice = this.pickBestVoice(targetLang);

      _speaking = true;
      _paused = false;
      syncUiState();

      const speakNext = (idx) => {
        if (myToken !== _token) return;
        if (idx >= chunks.length) {
          _speaking = false;
          _paused = false;
          syncUiState();
          return;
        }
        const ch = chunks[idx];
        const utter = new SpeechSynthesisUtterance(ch.text);
        utter.lang = voice ? voice.lang : targetLang;
        if (voice) utter.voice = voice;

        let segRate = baseRate;
        let segPitch = basePitch;
        if (prefs.intonation) {
          if (ch.kind === "question") { segPitch = Math.min(1.3, basePitch + 0.06); segRate = Math.max(0.7, baseRate * 0.96); }
          else if (ch.kind === "exclaim") { segPitch = Math.min(1.3, basePitch + 0.07); segRate = Math.min(1.45, baseRate * 1.01); }
          else if (ch.kind === "label") { segPitch = Math.min(1.25, basePitch + 0.02); segRate = Math.max(0.72, baseRate * 0.97); }
        }
        utter.rate = segRate;
        utter.pitch = segPitch;
        utter.volume = 1.0;

        const scheduleNext = () => {
          if (myToken !== _token) return;
          const wait = Math.round(ch.pauseMs * pauseMul);
          _timer = setTimeout(() => speakNext(idx + 1), wait);
        };
        utter.onend = scheduleNext;
        utter.onerror = (ev) => {
          if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
          scheduleNext();
        };

        try {
          window.speechSynthesis.speak(utter);
        } catch (_) {
          _speaking = false;
          syncUiState();
        }
      };

      // Jeda mikro 40ms setelah cancel() mencegah glitch bisu pada Chrome/Android
      _timer = setTimeout(() => speakNext(0), 40);
    },

    cycleRate() {
      const steps = [0.80, 0.90, 0.95, 1.05, 1.15, 1.30];
      let nextIdx = steps.findIndex(s => s > prefs.rate + 0.001);
      if (nextIdx === -1) nextIdx = 0;
      this.setRate(steps[nextIdx]);
      if (typeof app !== "undefined" && app.showToast) app.showToast("🔊 Kecepatan suara: " + prefs.rate + "x");
    },

    setRate(v) { prefs.rate = clampNum(v, 0.70, 1.40, 0.95); savePrefs(prefs); syncUiState(); },
    setPitch(v) { prefs.pitch = clampNum(v, 0.80, 1.25, 1.0); savePrefs(prefs); syncUiState(); },
    setPauseScale(v) { prefs.pauseScale = clampNum(v, 0.5, 1.8, 1.0); savePrefs(prefs); syncUiState(); },
    setIntonation(b) { prefs.intonation = !!b; savePrefs(prefs); syncUiState(); },
    setAutoReadOptions(b) { prefs.autoReadOptions = !!b; savePrefs(prefs); syncUiState(); },
    setVoicePref(langBase, name) {
      if (langBase === "en") prefs.voiceEn = name || "AUTO";
      else prefs.voiceId = name || "AUTO";
      savePrefs(prefs);
      this.refreshVoicesUI(false);
    },
    resetPrefs() {
      Object.assign(prefs, DEFAULT_PREFS);
      savePrefs(prefs);
      this.refreshVoicesUI(false);
      if (typeof app !== "undefined" && app.showToast) app.showToast("↩️ Pengaturan suara dikembalikan ke default.");
    },

    refreshVoicesUI(showMsg) {
      const voices = getAllVoices();
      const idSel = document.getElementById("ttsVoiceIdSelect");
      const enSel = document.getElementById("ttsVoiceEnSelect");
      const infoEl = document.getElementById("ttsActiveVoiceInfo");

      const fillSelect = (sel, base, saved) => {
        if (!sel) return;
        const list = voices
          .filter(v => String(v.lang || "").toLowerCase().replace("_", "-").startsWith(base))
          .sort((a, b) => scoreVoice(b, base === "en" ? "en-US" : "id-ID") - scoreVoice(a, base === "en" ? "en-US" : "id-ID"));
        sel.innerHTML = `<option value="AUTO">✨ Otomatis Terbaik (${list.length} suara ditemukan)</option>` +
          list.map(v => {
            const escN = v.name.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
            const tag = /natural|neural|google/i.test(v.name) ? " ⭐" : "";
            return `<option value="${escN}" ${v.name === saved ? "selected" : ""}>${escN} (${v.lang})${tag}</option>`;
          }).join("");
      };

      fillSelect(idSel, "id", prefs.voiceId);
      fillSelect(enSel, "en", prefs.voiceEn);

      const bestId = this.pickBestVoice("id-ID");
      const bestEn = this.pickBestVoice("en-US");
      if (infoEl) {
        infoEl.innerHTML =
          `<strong>Aktif ID:</strong> ${bestId ? bestId.name + " (" + bestId.lang + ")" : "Default sistem (belum ada paket suara id-ID)"}<br/>` +
          `<strong>Aktif EN:</strong> ${bestEn ? bestEn.name + " (" + bestEn.lang + ")" : "Default sistem"}` +
          (voices.length === 0 ? `<br/><small>Tips: Di Windows/Edge pilih suara <em>Microsoft Gadis Online (Natural)</em>; di Chrome/Android gunakan <em>Google Bahasa Indonesia</em> untuk hasil paling natural.</small>` : "");
      }
      syncUiState();
      if (showMsg && typeof app !== "undefined" && app.showToast) {
        app.showToast(`🔄 ${voices.length} suara perangkat dimuat.`);
      }
    },

    testVoice(lang) {
      if (lang === "en-US") {
        this.speak("Passage: According to the chart, sales increased by 25%. Which statement is TRUE?", "en-US");
      } else {
        this.speak("Berdasarkan Pasal 23 ayat (1) UUD 1945, APBN ditetapkan setiap tahun. Jika harga buku Rp50.000,00 mendapat diskon 20%, berapakah yang harus dibayar?", "id-ID");
      }
    }
  };

  // Replace AbbTTS properties in-place (const object in script scope)
  if (typeof AbbTTS !== "undefined" && AbbTTS) {
    Object.defineProperties(AbbTTS, Object.getOwnPropertyDescriptors(ttsProApi));
  }
  window.AbbTTS = typeof AbbTTS !== "undefined" ? AbbTTS : ttsProApi;

  // Replace global speakSoalSD & ABB_V13_ENGINE.speak so ALL modes use TTS Pro
  window.speakSoalSD = function (text, lang, kelas) {
    window.AbbTTS.speak(text, lang || "id-ID", undefined, { kelas: kelas || (typeof app !== "undefined" ? app.sdActiveClass : null) });
  };
  if (window.ABB_V13_ENGINE) {
    window.ABB_V13_ENGINE.speak = function (text, kelas, lang) {
      const detLang = lang || detectQuestionLang({ ttsText: text });
      window.AbbTTS.speak(text, detLang, undefined, { kelas: kelas });
    };
  }

  // Listen for async browser voice loading
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.addEventListener("voiceschanged", () => window.AbbTTS.refreshVoicesUI(false));
    } catch (_) {
      window.speechSynthesis.onvoiceschanged = () => window.AbbTTS.refreshVoicesUI(false);
    }
  }

  // Patch app methods cleanly
  if (typeof app !== "undefined") {
    const _prevRenderStudy = app.renderStudyQuestion ? app.renderStudyQuestion.bind(app) : null;
    const _prevRenderSd = app.renderSdWorkspace ? app.renderSdWorkspace.bind(app) : null;
    const _prevInit = app.init ? app.init.bind(app) : null;

    Object.assign(app, {
      init() {
        if (_prevInit) _prevInit();
        setTimeout(() => window.AbbTTS.refreshVoicesUI(false), 250);
      },

      renderStudyQuestion() {
        if (_prevRenderStudy) _prevRenderStudy();
        const prog = this.getCurrentProgress ? this.getCurrentProgress() : null;
        const q = (this.studyFiltered && prog && this.studyFiltered[prog.index]) ? this.studyFiltered[prog.index] : null;
        const bar = document.querySelector("#studyContainer .v12-tts-bar");
        if (!q || !bar) return;
        const lang = detectQuestionLang(q);
        const isEn = lang.startsWith("en");
        const answered = prog.answers && prog.answers[q.id] !== undefined;
        bar.innerHTML =
          `<button type="button" class="btn btn-primary btn-sm" onclick="app.speakCurrentStudyQuestion('q')">🔊 Dengarkan Soal (${isEn ? "EN" : "ID"})</button>` +
          `<button type="button" class="btn btn-sm" onclick="app.speakCurrentStudyQuestion('q_opts')" title="Bacakan soal beserta pilihan jawaban">📋 + Opsi</button>` +
          (answered ? `<button type="button" class="btn btn-sm" onclick="app.speakCurrentStudyQuestion('exp')">🗣️ Pembahasan</button>` : "") +
          `<button type="button" class="btn btn-sm abb-tts-pause-btn" style="display:none;" onclick="AbbTTS.togglePause()">⏸️ Jeda</button>` +
          `<button type="button" class="btn btn-sm" onclick="AbbTTS.cycleRate()" title="Ubah kecepatan baca">⚡ <span class="abb-tts-rate-lbl">${prefs.rate}x</span></button>` +
          `<button type="button" class="btn btn-sm" onclick="AbbTTS.stop()">⏹️ Stop</button>` +
          `<button type="button" class="btn btn-sm" onclick="app.openGlobalTab('pengaturan'); setTimeout(()=>{const c=document.getElementById('ttsSettingsCard'); if(c) c.scrollIntoView({behavior:'smooth'});},120);" title="Atur suara, intonasi &amp; kecepatan TTS">⚙️</button>`;
        syncUiState();
      },

      speakCurrentStudyQuestion(part) {
        const prog = this.getCurrentProgress ? this.getCurrentProgress() : null;
        const q = (this.studyFiltered && prog && this.studyFiltered[prog.index]) ? this.studyFiltered[prog.index] : null;
        if (!q) return;
        if (part === "exp") {
          const expTxt = (q.tips ? "Tips: " + q.tips + "\n" : "") + (q.pembahasan ? "Pembahasan: " + q.pembahasan : "");
          window.AbbTTS.speak(expTxt, "id-ID");
          return;
        }
        const lang = detectQuestionLang(q);
        const qBody = q.ttsText || q.soal || q.question || "";
        const withOpts = part === "q_opts" || prefs.autoReadOptions;
        const full = withOpts ? `${qBody}\n${buildOptionsSpeech(q, lang)}` : qBody;
        window.AbbTTS.speak(full, lang);
      },

      sdSpeakCurrent(includeOpts) {
        const k = this.sdActiveClass;
        let q = null;
        if (this._v13SdSession && Array.isArray(this._v13SdSession.questions)) {
          q = this._v13SdSession.questions[this._v13SdIndex || 0] || null;
        }
        if (!q && typeof this.sdGetFilteredQuestions === "function") {
          const list = this.sdGetFilteredQuestions();
          const p = this._sdCore && this._sdCore.loadSdProgress ? this._sdCore.loadSdProgress(k) : (typeof loadSdProgress === "function" ? loadSdProgress(k) : null);
          q = (list && p) ? list[p.index] : null;
        }
        if (!q) return;
        const lang = detectQuestionLang(q);
        const body = q.ttsText || q.question || "";
        const withOpts = includeOpts === true || prefs.autoReadOptions;
        const full = withOpts ? `${body}\n${buildOptionsSpeech(q, lang)}` : body;
        window.AbbTTS.speak(full, lang, undefined, { kelas: Number(k) });
      },

      sdToSpeakCurrent() {
        if (!this.toState || !this.toState.isSd) return;
        const q = this.toState.questions[this.toState.currentIdx];
        if (!q) return;
        const lang = detectQuestionLang(q);
        const body = q.ttsText || q.question || "";
        const full = prefs.autoReadOptions ? `${body}\n${buildOptionsSpeech(q, lang)}` : body;
        window.AbbTTS.speak(full, lang, undefined, { kelas: Number(this.toState.sdKelas) });
      }
    });
  }
})();


