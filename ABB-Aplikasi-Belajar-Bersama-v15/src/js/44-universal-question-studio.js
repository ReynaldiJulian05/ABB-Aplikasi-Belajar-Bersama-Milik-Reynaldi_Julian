/* ABB — Aplikasi Belajar Bersama v21.0 | by Reynaldi Julian | src/js/44-universal-question-studio.js */
/* ============================================================================
   UNIVERSAL QUESTION STUDIO (INPUT SATUAN + IMPOR MASSAL + KELOLA & EKSPOR)
   - Mendukung SEMUA 14 Target Mode:
     SD (K1–6), SMP (K7–9), SMA (K10–12), SNBT, CPNS, PPPK, STAN,
     IPDN, Polstat STIS, STMKG, Poltek SSN, STIN, SIPENCATAR Kemenhub, Poltekpin
   - Parser teks OCR 4 Opsi (A–D) & 5 Opsi (A–E), JSON Array, & .abbpack.json
   - Quality Gate SE Kepala BKN No. 08/2023 (anti-rujukan huruf opsi A–E)
   - Penyimpanan terpusat localStorage: abb_custom_questions_v21 (+ migrasi v15)
   ============================================================================ */
(function initUniversalQuestionStudio(global) {
  "use strict";

  const LS_KEY = "abb_custom_questions_v21";
  const LEGACY_KEYS = { STAN: "custom_questions_stan", SNBT: "custom_questions_snbt" };
  const BAD_LETTER_RX = /\b(?:[Oo]psi\s+[A-E]|[Pp]ilihan\s+[A-E]|[Jj]awaban\s+[A-E])\b/;

  const TARGET_MODES = [
    { key: "SD", group: "Sekolah", label: "🎒 SD (Kelas 1–6)", grades: [1, 2, 3, 4, 5, 6], optCount: 4, subjects: ["Matematika", "Bahasa Indonesia", "IPAS", "Pendidikan Pancasila", "Bahasa Inggris", "PJOK", "Seni Budaya"] },
    { key: "SMP", group: "Sekolah", label: "📗 SMP (Kelas 7–9)", grades: [7, 8, 9], optCount: 4, subjects: ["Matematika", "IPA", "Bahasa Indonesia", "Bahasa Inggris", "IPS", "Pendidikan Pancasila", "Informatika"] },
    { key: "SMA", group: "Sekolah", label: "🎓 SMA (Kelas 10–12)", grades: [10, 11, 12], optCount: 5, subjects: ["Matematika", "Fisika", "Kimia", "Biologi", "Ekonomi", "Sejarah", "Geografi", "Sosiologi", "Bahasa Indonesia", "Bahasa Inggris", "Pendidikan Pancasila", "Informatika"] },
    { key: "SNBT", group: "PTN", label: "🎯 UTBK-SNBT (7 Subtes)", grades: [], optCount: 5, subjects: ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"] },
    { key: "CPNS", group: "SSCASN", label: "🛡️ SSCASN CPNS 2026", grades: [], optCount: 5, subjects: ["TWK", "TIU", "TKP", "BARU_2026"] },
    { key: "PPPK", group: "SSCASN", label: "🤝 SSCASN PPPK 2026", grades: [], optCount: 4, subjects: ["Integritas", "Kerja Sama", "Komunikasi", "Orientasi pada Hasil", "Pelayanan Publik", "Pengembangan Diri", "Mengelola Perubahan", "Pengambilan Keputusan", "Perekat Bangsa (Soskul)", "Wawancara"] },
    { key: "STAN", group: "Kedinasan", label: "🏛️ SPMB PKN STAN", grades: [], optCount: 5, subjects: ["TWK", "TIU", "TKP", "TPA", "TBI"] },
    { key: "KED_IPDN", group: "Kedinasan", label: "🎖️ SPCP IPDN", slug: "ipdn", grades: [], optCount: 4, subjects: ["KPAM", "PEMDA", "DESA", "TWK", "TIU", "TKP"] },
    { key: "KED_STIS", group: "Kedinasan", label: "📊 SPMB Polstat STIS", slug: "stis", grades: [], optCount: 4, subjects: ["MAT_STIS", "STAT", "SSN", "TWK", "TIU", "TKP"] },
    { key: "KED_STMKG", group: "Kedinasan", label: "🌦️ PTB STMKG", slug: "stmkg", grades: [], optCount: 4, subjects: ["FIS_MKG", "MAT_MKG", "ENG_MKG", "MKG", "TWK", "TIU", "TKP"] },
    { key: "KED_SSN", group: "Kedinasan", label: "🔐 SPMB Poltek SSN", slug: "ssn", grades: [], optCount: 4, subjects: ["DISK", "KRIPTO", "SIBER", "TWK", "TIU", "TKP"] },
    { key: "KED_STIN", group: "Kedinasan", label: "🕵️ PTB STIN", slug: "stin", grades: [], optCount: 4, subjects: ["INTEL", "MI", "GEO", "TWK", "TIU", "TKP"] },
    { key: "KED_KEMENHUB", group: "Kedinasan", label: "✈️ SIPENCATAR Kemenhub", slug: "kemenhub", grades: [], optCount: 4, subjects: ["DARAT", "LAUT", "UDARA", "KA", "TWK", "TIU", "TKP"] },
    { key: "KED_POLTEKPIN", group: "Kedinasan", label: "⚖️ SPMB Poltekpin", slug: "poltekpin", grades: [], optCount: 4, subjects: ["PAS", "IMIG", "HKM", "TWK", "TIU", "TKP"] }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getMeta(modeKey) {
    return TARGET_MODES.find(m => m.key === modeKey) || TARGET_MODES[4];
  }

  function loadStore() {
    let data = {};
    try { data = JSON.parse(localStorage.getItem(LS_KEY) || "{}") || {}; } catch (_) { data = {}; }
    if (typeof data !== "object" || Array.isArray(data)) data = {};
    // Merge with IndexedDB in-memory cache if hydrated
    if (_idbCache && typeof _idbCache === "object") {
      Object.keys(_idbCache).forEach(mk => {
        if (Array.isArray(_idbCache[mk]) && _idbCache[mk].length >= (data[mk]?.length || 0)) {
          data[mk] = _idbCache[mk];
        }
      });
    }
    // One-time migration from legacy custom_questions_stan / custom_questions_snbt
    let migrated = false;
    Object.keys(LEGACY_KEYS).forEach(mKey => {
      try {
        const raw = localStorage.getItem(LEGACY_KEYS[mKey]);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length) {
            data[mKey] = Array.isArray(data[mKey]) ? data[mKey] : [];
            const seen = new Set(data[mKey].map(q => q.id));
            arr.forEach(q => {
              if (q && q.id && !seen.has(q.id)) {
                data[mKey].push(q);
                seen.add(q.id);
              }
            });
            migrated = true;
          }
          localStorage.removeItem(LEGACY_KEYS[mKey]);
        }
      } catch (_) {}
    });
    if (migrated) saveStore(data);
    return data;
  }

  // IndexedDB non-blocking storage for large personal question indexes (10.000+ Qs)
  const IDB_NAME = "abb_question_index_db";
  const IDB_STORE = "custom_banks";
  let _idbCache = null;

  function openIdb() {
    return new Promise((resolve) => {
      try {
        if (typeof indexedDB === "undefined") return resolve(null);
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
  }

  function persistToIdb(data) {
    _idbCache = data;
    openIdb().then(db => {
      if (!db) return;
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(data, "store_v22");
      } catch (_) {}
    });
  }

  function hydrateFromIdb() {
    return openIdb().then(db => new Promise((resolve) => {
      if (!db) return resolve(null);
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get("store_v22");
        req.onsuccess = () => {
          if (req.result && typeof req.result === "object") {
            _idbCache = req.result;
            resolve(req.result);
          } else resolve(null);
        };
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    }));
  }

  function saveStore(data) {
    persistToIdb(data);
    try {
      const json = JSON.stringify(data);
      // Mirror to localStorage only when safely below typical 5 MB quota
      if (json.length < 2800000) localStorage.setItem(LS_KEY, json);
    } catch (_) {}
  }

  function normalizeQuestion(raw, modeKey, defGrade, defSubtes) {
    const meta = getMeta(modeKey);
    const opsi = (Array.isArray(raw.opsi) ? raw.opsi : []).map(o => String(o || "").trim()).filter(Boolean);
    if (!raw.soal || opsi.length < 4) return null;
    const subtes = String(raw.subtes || raw.mapel || defSubtes || meta.subjects[0] || "UMUM").trim();
    const isScored = (modeKey === "PPPK") || (subtes.toUpperCase() === "TKP");
    const kunciNum = Number.isInteger(raw.kunci) ? Math.min(opsi.length - 1, Math.max(0, raw.kunci)) : 0;
    let skorOpsi = null;
    if (Array.isArray(raw.skorOpsi) && raw.skorOpsi.length === opsi.length) {
      skorOpsi = raw.skorOpsi.map(n => Number(n) || 1);
    } else if (Array.isArray(raw.skor) && raw.skor.length === opsi.length) {
      skorOpsi = raw.skor.map(n => Number(n) || 1);
    } else if (isScored) {
      const top = modeKey === "PPPK" ? 4 : 5;
      skorOpsi = opsi.map((_, i) => i === kunciNum ? top : Math.max(1, top - 1 - (i % Math.max(1, top - 1))));
    }
    const id = raw.id || `USR-${modeKey}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const kelas = meta.grades.length ? (Number(raw.kelas) || Number(defGrade) || meta.grades[0]) : 0;
    const bahas = String(raw.pembahasan || raw.bahas || "Pembahasan berdasarkan catatan pribadi pengguna.").trim();
    const out = {
      id,
      userCustom: true,
      targetMode: modeKey,
      kelas: kelas || undefined,
      subtes,
      mapel: subtes,
      dim: modeKey === "PPPK" ? subtes : undefined,
      topik: String(raw.topik || raw.materi || "Soal Buatan Pengguna").trim(),
      materi: String(raw.materi || raw.topik || "Soal Buatan Pengguna").trim(),
      kesulitan: String(raw.kesulitan || raw.difficulty || "Sedang"),
      difficulty: String(raw.difficulty || raw.kesulitan || "sedang").toLowerCase(),
      soal: String(raw.soal).trim(),
      opsi: opsi.slice(0, 5),
      kunci: kunciNum,
      tips: String(raw.tips || "Cermati kalimat inti soal dan eliminasi pengecoh paling tidak relevan.").trim(),
      pembahasan: bahas,
      bahas,
      sumberReferensi: String(raw.sumberReferensi || raw.sumber || "Bank Soal Pribadi Pengguna (ABB Studio)").trim(),
      sumber: String(raw.sumber || raw.sumberReferensi || "Bank Soal Pribadi Pengguna (ABB Studio)").trim(),
      tracks: [modeKey]
    };
    if (typeof raw.imageDataUrl === "string" && /^data:image\/(?:png|jpeg|jpg|webp|svg\+xml);base64,/i.test(raw.imageDataUrl.trim())) {
      out.imageDataUrl = raw.imageDataUrl.trim();
    }
    if (skorOpsi) {
      out.skorOpsi = skorOpsi;
      if (modeKey === "PPPK") out.skor = skorOpsi;
      const maxPts = Math.max(...skorOpsi);
      out.kunci = skorOpsi.indexOf(maxPts);
    }
    return out;
  }

  function validateQualityGate(q) {
    const warnings = [];
    if (!q || !q.soal) return ["Narasi soal kosong"];
    if (!Array.isArray(q.opsi) || q.opsi.length < 4) warnings.push("Opsi minimal 4 pilihan (A–D)");
    if (BAD_LETTER_RX.test(q.pembahasan || "")) warnings.push("Pembahasan menyebut huruf opsi (Opsi/Pilihan/Jawaban A–E) — kurang tahan acak (SE BKN 08/2023)");
    if (String(q.pembahasan || "").length < 15) warnings.push("Pembahasan terlalu singkat (< 15 karakter)");
    return warnings;
  }

  function parseBulkText(rawText, modeKey, defGrade, defSubtes) {
    const trimmed = String(rawText || "").trim();
    if (!trimmed) return { items: [], warnings: [], error: "Teks/file masih kosong." };
    const items = [];
    const warnings = [];

    // 1. JSON Array, single-mode .abbpack.json, or ALL_MODES_MERGED.abbpack.json (multi-mode)
    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try {
        const parsed = JSON.parse(trimmed);
        // Support multi-mode { modes: { CPNS: [...], STAN: [...] } }
        if (!Array.isArray(parsed) && parsed.modes && typeof parsed.modes === "object") {
          const byMode = {};
          Object.keys(parsed.modes).forEach(mk => {
            if (!TARGET_MODES.some(m => m.key === mk)) return;
            const list = Array.isArray(parsed.modes[mk]) ? parsed.modes[mk] : [];
            byMode[mk] = [];
            list.forEach((r, idx) => {
              const nq = normalizeQuestion(r, mk, defGrade, defSubtes);
              if (nq) {
                items.push(nq);
                byMode[mk].push(nq);
                validateQualityGate(nq).forEach(w => warnings.push(`[${mk}] Soal #${idx + 1}: ${w}`));
              }
            });
          });
          return { items, byMode, warnings, modeUsed: "MULTI" };
        }
        const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.questions) ? parsed.questions : []);
        const effMode = (!Array.isArray(parsed) && parsed.targetMode && TARGET_MODES.some(m => m.key === parsed.targetMode)) ? parsed.targetMode : modeKey;
        arr.forEach((r, idx) => {
          const qMode = (r && r.targetMode && TARGET_MODES.some(m => m.key === r.targetMode)) ? r.targetMode : effMode;
          const nq = normalizeQuestion(r, qMode, defGrade, defSubtes);
          if (nq) {
            items.push(nq);
            validateQualityGate(nq).forEach(w => warnings.push(`Soal #${idx + 1}: ${w}`));
          } else {
            warnings.push(`Soal #${idx + 1}: gagal diparsing (minimal butuh 'soal' & 4 'opsi').`);
          }
        });
        return { items, warnings, modeUsed: effMode };
      } catch (e) {
        return { items: [], warnings: [], error: "Format JSON tidak valid: " + e.message };
      }
    }

    // 2. ABB-INDEX v1/v2 structured .txt blocks separated by ---
    const isAbbIndexTxt = /(?:^|\n)\s*===\s*ABB-INDEX|\[ID:\s*[^\]]+\]|(?:^|\n)\s*SOAL\s*:/i.test(trimmed);
    const letterMap = { A: 0, B: 1, C: 2, D: 3, E: 4 };
    if (isAbbIndexTxt) {
      const hdrM = trimmed.match(/===\s*ABB-INDEX[^|\n]*\|\s*MODE:\s*([A-Z0-9_]+)/i);
      const effMode = (hdrM && TARGET_MODES.some(m => m.key === hdrM[1].toUpperCase())) ? hdrM[1].toUpperCase() : modeKey;
      const chunks = trimmed.split(/\n\s*---+\s*(?:\n|$)/).map(c => c.trim()).filter(Boolean);
      chunks.forEach((blk, idx) => {
        const cleanBlk = blk.replace(/^===.*===\s*/gm, "").trim();
        if (!cleanBlk) return;
        const m5 = cleanBlk.match(/(?:^|\n)\s*A[\.\)]\s+([\s\S]*?)(?:\n\s*B[\.\)]\s+)([\s\S]*?)(?:\n\s*C[\.\)]\s+)([\s\S]*?)(?:\n\s*D[\.\)]\s+)([\s\S]*?)(?:\n\s*E[\.\)]\s+)([\s\S]*?)(?=\n\s*(?:KUNCI|JAWABAN|SKOR|BOBOT|TIPS|PEMBAHASAN|\[[A-Z_]+:)\s*|$)/i);
        const m4 = !m5 ? cleanBlk.match(/(?:^|\n)\s*A[\.\)]\s+([\s\S]*?)(?:\n\s*B[\.\)]\s+)([\s\S]*?)(?:\n\s*C[\.\)]\s+)([\s\S]*?)(?:\n\s*D[\.\)]\s+)([\s\S]*?)(?=\n\s*(?:KUNCI|JAWABAN|SKOR|BOBOT|TIPS|PEMBAHASAN|\[[A-Z_]+:)\s*|$)/i) : null;
        const optMatch = m5 || m4;
        if (!optMatch) return;
        const soalM = cleanBlk.match(/(?:^|\n)\s*SOAL\s*:\s*([\s\S]*?)(?=\n\s*A[\.\)]\s+)/i);
        const soalPart = (soalM ? soalM[1] : cleanBlk.slice(0, optMatch.index)).trim();
        const opsi = m5
          ? [optMatch[1], optMatch[2], optMatch[3], optMatch[4], optMatch[5]].map(s => s.trim())
          : [optMatch[1], optMatch[2], optMatch[3], optMatch[4]].map(s => s.trim());
        const idM = cleanBlk.match(/\[ID:\s*([^\]]+)\]/i);
        const subM = cleanBlk.match(/\[SUBTES:\s*([^\]]+)\]/i);
        const topM = cleanBlk.match(/\[TOPIK:\s*([^\]]+)\]/i);
        const lvlM = cleanBlk.match(/\[LEVEL:\s*([^\]]+)\]/i);
        const srcM = cleanBlk.match(/\[SUMBER:\s*([^\]]+)\]/i);
        const bobotM = cleanBlk.match(/\[(?:BOBOT|SKOR):\s*([1-5](?:\s*,\s*[1-5]){3,4})\]/i);
        const kunciM = cleanBlk.match(/(?:KUNCI|JAWABAN)\s*:\s*([A-E])/i);
        const pembM = cleanBlk.match(/PEMBAHASAN\s*:\s*([\s\S]*?)(?=\n\s*(?:\[[A-Z_]+:|---+)|$)/i);
        const kunci = kunciM ? (letterMap[kunciM[1].toUpperCase()] ?? 0) : 0;
        const skorOpsi = bobotM ? bobotM[1].split(",").map(x => Number(x.trim())) : null;
        const nq = normalizeQuestion({
          id: idM ? idM[1].trim() : undefined,
          soal: soalPart,
          opsi,
          kunci,
          skorOpsi,
          subtes: subM ? subM[1].trim() : defSubtes,
          topik: topM ? topM[1].trim() : "Indeks ABB",
          kesulitan: lvlM ? lvlM[1].trim() : "Sedang",
          sumberReferensi: srcM ? srcM[1].trim() : "Indeks ABB Drive",
          pembahasan: pembM ? pembM[1].trim() : "Sesuai kunci jawaban hasil impor."
        }, effMode, defGrade, defSubtes);
        if (nq) {
          items.push(nq);
          validateQualityGate(nq).forEach(w => warnings.push(`Soal #${idx + 1}: ${w}`));
        }
      });
      return { items, warnings, modeUsed: effMode };
    }

    // 3. Numbered text blocks (supports BOTH 4 options A–D AND 5 options A–E!)
    const blocks = trimmed.split(/(?:^|\n)\s*\d+[\.\)]\s+/).map(b => b.trim()).filter(Boolean);
    blocks.forEach((blk, idx) => {
      const m5 = blk.match(/(?:^|\n)\s*A[\.\)]\s+([\s\S]*?)(?:\n\s*B[\.\)]\s+)([\s\S]*?)(?:\n\s*C[\.\)]\s+)([\s\S]*?)(?:\n\s*D[\.\)]\s+)([\s\S]*?)(?:\n\s*E[\.\)]\s+)([\s\S]*?)(?=\n\s*(?:Kunci|Jawaban|Skor|\[BOBOT|Tips|Pembahasan|Subtes|Topik)\s*:?|$)/i);
      const m4 = !m5 ? blk.match(/(?:^|\n)\s*A[\.\)]\s+([\s\S]*?)(?:\n\s*B[\.\)]\s+)([\s\S]*?)(?:\n\s*C[\.\)]\s+)([\s\S]*?)(?:\n\s*D[\.\)]\s+)([\s\S]*?)(?=\n\s*(?:Kunci|Jawaban|Skor|\[BOBOT|Tips|Pembahasan|Subtes|Topik)\s*:?|$)/i) : null;
      const optMatch = m5 || m4;
      if (!optMatch) {
        if (blk.length > 10) warnings.push(`Blok #${idx + 1}: tidak ditemukan pola opsi A–D / A–E.`);
        return;
      }
      const soalPart = blk.slice(0, optMatch.index).trim();
      const opsi = m5
        ? [optMatch[1], optMatch[2], optMatch[3], optMatch[4], optMatch[5]].map(s => s.trim())
        : [optMatch[1], optMatch[2], optMatch[3], optMatch[4]].map(s => s.trim());
      const kunciM = blk.match(/(?:Kunci|Jawaban)\s*:\s*([A-E])/i);
      const skorM = blk.match(/(?:Skor\s*:|\[BOBOT\s*:)\s*([1-5](?:\s*,\s*[1-5]){3,4})/i);
      const subM = blk.match(/Subtes\s*:\s*([^\n]+)/i);
      const topM = blk.match(/Topik\s*:\s*([^\n]+)/i);
      const tipM = blk.match(/Tips\s*:\s*([^\n]+)/i);
      const pembM = blk.match(/Pembahasan\s*:\s*([\s\S]*?)(?=\n\s*(?:Subtes|Topik|Tips|Skor)\s*:|$)/i);
      const kunci = kunciM ? (letterMap[kunciM[1].toUpperCase()] ?? 0) : 0;
      const skorOpsi = skorM ? skorM[1].split(",").map(x => Number(x.trim())) : null;
      const nq = normalizeQuestion({
        soal: soalPart,
        opsi,
        kunci,
        skorOpsi,
        subtes: subM ? subM[1].trim() : defSubtes,
        topik: topM ? topM[1].trim() : "Impor Massal Pengguna",
        tips: tipM ? tipM[1].trim() : "",
        pembahasan: pembM ? pembM[1].trim() : "Sesuai kunci jawaban hasil impor."
      }, modeKey, defGrade, defSubtes);
      if (nq) {
        items.push(nq);
        validateQualityGate(nq).forEach(w => warnings.push(`Soal #${items.length}: ${w}`));
      }
    });
    return { items, warnings, modeUsed: modeKey };
  }

  // Inject stored user questions into all live global datasets & pools
  function injectAllCustomQuestions() {
    const store = loadStore();
    const removeUser = (arr) => {
      if (!Array.isArray(arr)) return;
      for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i] && arr[i].userCustom) arr.splice(i, 1);
      }
    };

    // Clean previously injected userCustom items cleanly before re-injecting
    if (typeof STATIC_QUESTIONS !== "undefined") removeUser(STATIC_QUESTIONS);
    if (typeof SNBT_QUESTIONS !== "undefined") removeUser(SNBT_QUESTIONS);
    if (typeof SD_DATA !== "undefined" && SD_DATA) {
      for (let k = 1; k <= 6; k++) removeUser(SD_DATA["kelas" + k]);
    }
    if (global.ABB_SMPSMA_DATA) {
      removeUser(global.ABB_SMPSMA_DATA.SMP_CURATED_QUESTIONS);
      removeUser(global.ABB_SMPSMA_DATA.SMA_CURATED_QUESTIONS);
    }
    if (global.AbbExpansionSuites) removeUser(global.AbbExpansionSuites.PPPK_QUESTIONS);
    if (global.KEDINASAN_QUESTIONS_BY_SLUG) {
      Object.keys(global.KEDINASAN_QUESTIONS_BY_SLUG).forEach(sl => removeUser(global.KEDINASAN_QUESTIONS_BY_SLUG[sl]));
    }

    // Re-inject per target mode
    Object.keys(store).forEach(modeKey => {
      const list = Array.isArray(store[modeKey]) ? store[modeKey] : [];
      const meta = getMeta(modeKey);
      list.forEach(q => {
        if (!q || !q.soal) return;
        const item = Object.assign({}, q, { userCustom: true, targetMode: modeKey });
        if (modeKey === "SD" && typeof SD_DATA !== "undefined") {
          const k = Number(item.kelas) || 1;
          SD_DATA["kelas" + k] = SD_DATA["kelas" + k] || [];
          SD_DATA["kelas" + k].unshift(item);
        } else if (modeKey === "SMP" && global.ABB_SMPSMA_DATA && Array.isArray(global.ABB_SMPSMA_DATA.SMP_CURATED_QUESTIONS)) {
          global.ABB_SMPSMA_DATA.SMP_CURATED_QUESTIONS.unshift(item);
        } else if (modeKey === "SMA" && global.ABB_SMPSMA_DATA && Array.isArray(global.ABB_SMPSMA_DATA.SMA_CURATED_QUESTIONS)) {
          global.ABB_SMPSMA_DATA.SMA_CURATED_QUESTIONS.unshift(item);
        } else if (modeKey === "SNBT" && typeof SNBT_QUESTIONS !== "undefined") {
          SNBT_QUESTIONS.unshift(item);
        } else if (modeKey === "PPPK" && global.AbbExpansionSuites && Array.isArray(global.AbbExpansionSuites.PPPK_QUESTIONS)) {
          global.AbbExpansionSuites.PPPK_QUESTIONS.unshift(item);
        } else if (modeKey === "CPNS" || modeKey === "STAN") {
          if (typeof STATIC_QUESTIONS !== "undefined") STATIC_QUESTIONS.unshift(Object.assign({}, item, { tracks: [modeKey] }));
        } else if (meta.slug && global.KEDINASAN_QUESTIONS_BY_SLUG && Array.isArray(global.KEDINASAN_QUESTIONS_BY_SLUG[meta.slug])) {
          global.KEDINASAN_QUESTIONS_BY_SLUG[meta.slug].unshift(item);
          if (typeof STATIC_QUESTIONS !== "undefined") STATIC_QUESTIONS.unshift(Object.assign({}, item, { tracks: [modeKey] }));
        }
      });
    });

    if (typeof app !== "undefined" && app && typeof app.initPools === "function") {
      try { app.initPools(); } catch (_) {}
      try { app.updateHomeCards(); } catch (_) {}
    }
  }

  // UI State
  const ui = {
    tab: "single",
    mode: "CPNS",
    grade: 1,
    subtes: "TWK",
    optCount: 5,
    manageFilter: "ALL",
    manageQuery: ""
  };

  function getTotalCustomCount(store) {
    const d = store || loadStore();
    return Object.values(d).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
  }

  function renderModeOptions(selectedKey) {
    const groups = ["SSCASN", "Kedinasan", "PTN", "Sekolah"];
    return groups.map(g => {
      const items = TARGET_MODES.filter(m => m.group === g);
      return `<optgroup label="${g}">${items.map(m => `<option value="${m.key}" ${m.key === selectedKey ? "selected" : ""}>${esc(m.label)}</option>`).join("")}</optgroup>`;
    }).join("");
  }

  function renderStudioWidget(hostId) {
    const meta = getMeta(ui.mode);
    const isScored = ui.mode === "PPPK" || ui.subtes === "TKP";
    const store = loadStore();
    const totCustom = getTotalCustomCount(store);
    const effOptCount = ui.mode === "PPPK" ? 4 : (ui.optCount === 4 ? 4 : 5);
    const letters = ["A", "B", "C", "D", "E"];
    const pfx = hostId || "uqsMain";

    let bodyHtml = "";
    if (ui.tab === "single") {
      bodyHtml = `
        <div class="grid-4" style="margin-bottom:10px;">
          <div>
            <label class="field-label">1. Target Mode (14 Jalur)</label>
            <select id="${pfx}_mode" onchange="AbbQuestionStudio.setMode(this.value,'${pfx}')">${renderModeOptions(ui.mode)}</select>
          </div>
          <div style="${meta.grades.length ? "" : "opacity:0.45;"}">
            <label class="field-label">2. Kelas ${meta.grades.length ? "" : "(Otomatis)"}</label>
            <select id="${pfx}_grade" ${meta.grades.length ? "" : "disabled"} onchange="AbbQuestionStudio.setGrade(this.value)">
              ${meta.grades.length ? meta.grades.map(k => `<option value="${k}" ${Number(ui.grade) === k ? "selected" : ""}>Kelas ${k}</option>`).join("") : `<option value="0">— Umum / Semua —</option>`}
            </select>
          </div>
          <div>
            <label class="field-label">3. Subtes / Mapel</label>
            <select id="${pfx}_subtes" onchange="AbbQuestionStudio.setSubtes(this.value,'${pfx}')">
              ${meta.subjects.map(s => `<option value="${esc(s)}" ${ui.subtes === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label">4. Kesulitan &amp; Opsi</label>
            <div style="display:flex;gap:6px;">
              <select id="${pfx}_diff" style="flex:1;"><option value="Mudah">Mudah</option><option value="Sedang" selected>Sedang</option><option value="Sulit">Sulit</option></select>
              <select id="${pfx}_optCnt" style="width:92px;" onchange="AbbQuestionStudio.setOptCount(this.value,'${pfx}')">
                <option value="4" ${effOptCount === 4 ? "selected" : ""}>4 Opsi</option>
                <option value="5" ${effOptCount === 5 ? "selected" : ""}>5 Opsi</option>
              </select>
            </div>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:10px;">
          <div><label class="field-label">Topik / Materi (opsional)</label><input type="text" id="${pfx}_topik" placeholder="Mis. UU 23/2014, Trigonometri, Matriks 3×3..." /></div>
          <div><label class="field-label">Sumber / Referensi (opsional)</label><input type="text" id="${pfx}_sumber" placeholder="Mis. Catatan Mandiri / Buku Resmi / UU..." /></div>
        </div>
        <div style="margin-bottom:10px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
            <label class="field-label" style="margin:0;">Narasi Pertanyaan <span style="color:var(--danger);">*</span></label>
            <div class="uqs-rich-toolbar">
              <button type="button" class="btn btn-sm" onclick="AbbQuestionStudio.insertSnippet('${pfx}','table')" title="Sisipkan tabel Markdown 3×3">📊 Tabel 3×3</button>
              <button type="button" class="btn btn-sm" onclick="AbbQuestionStudio.insertSnippet('${pfx}','frac')" title="Sisipkan pecahan bertingkat">½ Pecahan</button>
              <button type="button" class="btn btn-sm" onclick="AbbQuestionStudio.insertSnippet('${pfx}','sqrt')" title="Sisipkan akar kuadrat">√ Akar</button>
              <button type="button" class="btn btn-sm" onclick="AbbQuestionStudio.insertSnippet('${pfx}','pow')" title="Sisipkan pangkat">xⁿ Pangkat</button>
              <label class="btn btn-sm" style="margin:0;cursor:pointer;" title="Unggah gambar lokal (PNG/JPG/WebP/SVG, maks 450 KB)">
                🖼️ Gambar Lokal
                <input type="file" id="${pfx}_imgFile" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="display:none;" onchange="AbbQuestionStudio.handleImageUpload(event,'${pfx}')" />
              </label>
            </div>
          </div>
          <textarea id="${pfx}_soal" rows="4" placeholder="Tulis pertanyaan lengkap di sini... (Dukung tabel Markdown | A | B |, \\frac{a}{b}, \\sqrt{x}, x^{2})" oninput="AbbQuestionStudio.previewSingle('${pfx}',true)"></textarea>
          <input type="hidden" id="${pfx}_imgData" value="" />
          <div id="${pfx}_imgInfo" style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;"></div>
        </div>
        <div class="uqs-options-grid">
          ${Array.from({ length: effOptCount }, (_, i) => `
            <div class="uqs-opt-row">
              <span class="uqs-opt-badge">${letters[i]}</span>
              <input type="text" id="${pfx}_opt_${i}" placeholder="Isi pilihan jawaban ${letters[i]}..." style="flex:1;" />
              ${isScored
                ? `<select id="${pfx}_skor_${i}" style="width:74px;" title="Bobot skor opsi ${letters[i]}">${(ui.mode === "PPPK" ? [4, 3, 2, 1] : [5, 4, 3, 2, 1]).map((sc, si) => `<option value="${sc}" ${si === i ? "selected" : ""}>${sc} pt</option>`).join("")}</select>`
                : `<label style="display:inline-flex;align-items:center;gap:4px;font-size:0.8rem;font-weight:700;white-space:nowrap;cursor:pointer;"><input type="radio" name="${pfx}_kunci" value="${i}" ${i === 0 ? "checked" : ""} /> Kunci</label>`}
            </div>`).join("")}
        </div>
        <div class="grid-2" style="margin:10px 0;">
          <div>
            <label class="field-label">Tips Cepat (opsional)</label>
            <input type="text" id="${pfx}_tips" placeholder="Mis. Eliminasi opsi ekstrem terlebih dahulu..." />
          </div>
          <div>
            <label class="field-label">Pembahasan (Tahan Acak A–E) <span style="color:var(--danger);">*</span></label>
            <textarea id="${pfx}_bahas" rows="2" placeholder="Jelaskan alasan jawaban benar tanpa menulis 'Opsi A/B/C/D/E'..." oninput="AbbQuestionStudio.checkLiveWarning('${pfx}')"></textarea>
            <div id="${pfx}_liveWarn" style="font-size:0.78rem;margin-top:3px;"></div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-success" onclick="AbbQuestionStudio.saveSingle('${pfx}')">➕ Simpan ke Bank Soal ${esc(meta.label.replace(/^[^\s]+\s/, ""))}</button>
          <button type="button" class="btn btn-sm" onclick="AbbQuestionStudio.previewSingle('${pfx}')">👁️ Pratinjau Kartu</button>
          <span id="${pfx}_status" style="font-size:0.85rem;font-weight:700;"></span>
        </div>
        <div id="${pfx}_preview" style="margin-top:10px;"></div>`;
    } else if (ui.tab === "bulk") {
      bodyHtml = `
        <div class="grid-3" style="margin-bottom:10px;">
          <div>
            <label class="field-label">1. Target Mode (14 Jalur)</label>
            <select id="${pfx}_bmode" onchange="AbbQuestionStudio.setMode(this.value,'${pfx}')">${renderModeOptions(ui.mode)}</select>
          </div>
          <div style="${meta.grades.length ? "" : "opacity:0.45;"}">
            <label class="field-label">2. Kelas Default</label>
            <select id="${pfx}_bgrade" ${meta.grades.length ? "" : "disabled"} onchange="AbbQuestionStudio.setGrade(this.value)">
              ${meta.grades.length ? meta.grades.map(k => `<option value="${k}" ${Number(ui.grade) === k ? "selected" : ""}>Kelas ${k}</option>`).join("") : `<option value="0">— Umum —</option>`}
            </select>
          </div>
          <div>
            <label class="field-label">3. Subtes / Mapel Default</label>
            <select id="${pfx}_bsubtes" onchange="AbbQuestionStudio.setSubtes(this.value,'${pfx}')">
              ${meta.subjects.map(s => `<option value="${esc(s)}" ${ui.subtes === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
          <input type="file" id="${pfx}_file" accept=".txt,.json" onchange="AbbQuestionStudio.handleFile(event,'${pfx}')" style="font-size:0.84rem;" />
          <button type="button" class="btn btn-sm" onclick="AbbQuestionStudio.fillSample('${pfx}','txt')">📋 Contoh Teks (4/5 Opsi)</button>
          <button type="button" class="btn btn-sm" onclick="AbbQuestionStudio.fillSample('${pfx}','json')">📋 Contoh .abbpack.json</button>
        </div>
        <textarea id="${pfx}_bulkText" rows="8" style="font-family:monospace;font-size:0.82rem;" placeholder="Tempel soal bernomor (4 opsi A–D atau 5 opsi A–E) atau JSON Array / .abbpack.json di sini..."></textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;">
          <button type="button" class="btn btn-primary btn-sm" onclick="AbbQuestionStudio.validateBulk('${pfx}')">🛡️ Uji Quality Gate (SE BKN 08/2023)</button>
          <button type="button" class="btn btn-success btn-sm" onclick="AbbQuestionStudio.importBulk('${pfx}')">📥 Impor Massal ke Bank Soal</button>
          <span id="${pfx}_bstatus" style="font-size:0.84rem;font-weight:700;"></span>
        </div>
        <div id="${pfx}_bresult" style="margin-top:10px;"></div>`;
    } else {
      const counts = TARGET_MODES.map(m => ({ ...m, cnt: (store[m.key] || []).length })).filter(x => x.cnt > 0);
      const rows = [];
      Object.keys(store).forEach(mk => {
        if (ui.manageFilter !== "ALL" && mk !== ui.manageFilter) return;
        (store[mk] || []).forEach((q, idx) => {
          if (ui.manageQuery && !(q.soal + " " + q.subtes + " " + (q.topik || "")).toLowerCase().includes(ui.manageQuery.toLowerCase())) return;
          rows.push({ modeKey: mk, idx, q });
        });
      });
      bodyHtml = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <select style="width:auto;" onchange="AbbQuestionStudio.setManageFilter(this.value,'${pfx}')">
              <option value="ALL">Semua Jalur (${totCustom})</option>
              ${TARGET_MODES.map(m => `<option value="${m.key}" ${ui.manageFilter === m.key ? "selected" : ""}>${esc(m.label)} (${(store[m.key] || []).length})</option>`).join("")}
            </select>
            <input type="search" style="width:220px;" placeholder="🔍 Cari soal kustom..." value="${esc(ui.manageQuery)}" oninput="AbbQuestionStudio.setManageQuery(this.value,'${pfx}')" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" onclick="AbbQuestionStudio.exportPack('${ui.manageFilter}')">📤 Ekspor .abbpack.json</button>
            ${ui.manageFilter !== "ALL" ? `<button type="button" class="btn btn-danger btn-sm" onclick="AbbQuestionStudio.clearMode('${ui.manageFilter}','${pfx}')">🗑️ Hapus Jalur Ini</button>` : ""}
          </div>
        </div>
        ${counts.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">${counts.map(c => `<span class="badge" style="background:var(--surface-alt);border:1px solid var(--border);">${esc(c.label)}: <strong>${c.cnt}</strong></span>`).join("")}</div>` : ""}
        <div style="display:grid;gap:8px;">
          ${rows.length ? rows.map(({ modeKey, q }) => `
            <div class="abb-exp5-layer" style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap;">
              <div style="flex:1;min-width:220px;">
                <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:4px;">
                  <span class="badge" style="background:#dbeafe;color:#1e3a8a;">${esc(modeKey)}</span>
                  <span class="badge">${esc(q.subtes || "")}${q.kelas ? " • K" + q.kelas : ""}</span>
                </div>
                <div style="font-size:0.88rem;font-weight:700;">${esc(q.soal)}</div>
                <div style="font-size:0.79rem;color:var(--text-muted);margin-top:3px;">${(q.opsi || []).length} opsi • Kunci: ${letters[q.kunci] || "A"} • ${esc(String(q.pembahasan || "").slice(0, 90))}</div>
              </div>
              <button type="button" class="btn btn-danger btn-sm" onclick="AbbQuestionStudio.deleteOne('${modeKey}','${esc(q.id)}','${pfx}')">🗑️</button>
            </div>`).join("") : `<div class="stat-box">Belum ada soal buatan sendiri di filter ini. Tambahkan lewat tab <strong>✍️ Input Soal Satuan</strong> atau <strong>📥 Impor Massal</strong>!</div>`}
        </div>`;
    }

    return `
      <div class="uqs-shell" data-uqs-host="${pfx}">
        <div class="subnav-pills" style="margin-bottom:12px;">
          <button type="button" class="subnav-pill ${ui.tab === "single" ? "active" : ""}" onclick="AbbQuestionStudio.setTab('single','${pfx}')">✍️ Input Soal Satuan</button>
          <button type="button" class="subnav-pill ${ui.tab === "bulk" ? "active" : ""}" onclick="AbbQuestionStudio.setTab('bulk','${pfx}')">📥 Impor Massal (.txt / .json)</button>
          <button type="button" class="subnav-pill ${ui.tab === "manage" ? "active" : ""}" onclick="AbbQuestionStudio.setTab('manage','${pfx}')">📂 Kelola &amp; Ekspor (${totCustom})</button>
        </div>
        ${bodyHtml}
      </div>`;
  }

  function rerenderHost(pfx) {
    const el = document.querySelector(`[data-uqs-host="${pfx}"]`);
    if (el && el.parentElement) {
      el.parentElement.innerHTML = renderStudioWidget(pfx);
    }
    const settingsHost = document.getElementById("settingsUqsMount");
    if (settingsHost && pfx !== "settingsUqs") {
      settingsHost.innerHTML = renderStudioWidget("settingsUqs");
    }
  }

  function collectSingle(pfx) {
    const meta = getMeta(ui.mode);
    const effOptCount = ui.mode === "PPPK" ? 4 : (ui.optCount === 4 ? 4 : 5);
    const soal = document.getElementById(`${pfx}_soal`)?.value || "";
    const opsi = Array.from({ length: effOptCount }, (_, i) => (document.getElementById(`${pfx}_opt_${i}`)?.value || "").trim());
    const isScored = ui.mode === "PPPK" || ui.subtes === "TKP";
    let kunci = 0;
    let skorOpsi = null;
    if (isScored) {
      skorOpsi = Array.from({ length: effOptCount }, (_, i) => Number(document.getElementById(`${pfx}_skor_${i}`)?.value) || 1);
      kunci = skorOpsi.indexOf(Math.max(...skorOpsi));
    } else {
      const checked = document.querySelector(`input[name="${pfx}_kunci"]:checked`);
      kunci = checked ? Number(checked.value) : 0;
    }
    return {
      soal,
      opsi,
      kunci,
      skorOpsi,
      subtes: ui.subtes || meta.subjects[0],
      kelas: meta.grades.length ? (Number(document.getElementById(`${pfx}_grade`)?.value) || meta.grades[0]) : 0,
      topik: document.getElementById(`${pfx}_topik`)?.value || "",
      kesulitan: document.getElementById(`${pfx}_diff`)?.value || "Sedang",
      tips: document.getElementById(`${pfx}_tips`)?.value || "",
      pembahasan: document.getElementById(`${pfx}_bahas`)?.value || "",
      sumberReferensi: document.getElementById(`${pfx}_sumber`)?.value || "",
      imageDataUrl: document.getElementById(`${pfx}_imgData`)?.value || ""
    };
  }

  global.AbbQuestionStudio = {
    LS_KEY,
    TARGET_MODES,
    loadStore,
    saveStore,
    parseBulkText,
    validateQualityGate,
    injectAllCustomQuestions,
    renderStudioHtml() {
      return `
        <h2 style="margin-top:0;">🎨 ABB Universal Question Studio — Tambah &amp; Impor Soal (14 Jalur)</h2>
        <p style="font-size:0.87rem;color:var(--text-muted);margin-top:0;">Tambahkan soal <strong>satuan</strong> maupun <strong>massal</strong> (<code>.txt</code> 4/5 opsi, <code>.json</code>, <code>.abbpack.json</code>) ke <strong>SD, SMP, SMA, SNBT, CPNS, PPPK, dan seluruh 8 Sekolah Kedinasan</strong>. Tersimpan permanen di browser &amp; ikut Backup/Restore.</p>
        <div id="studioUqsMount">${renderStudioWidget("studioUqs")}</div>`;
    },
    mountSettingsWidget() {
      const host = document.getElementById("settingsUqsMount");
      if (host) host.innerHTML = renderStudioWidget("settingsUqs");
    },
    setTab(t, pfx) { ui.tab = t; rerenderHost(pfx); },
    setMode(m, pfx) {
      ui.mode = m;
      const meta = getMeta(m);
      ui.grade = meta.grades.length ? meta.grades[0] : 0;
      ui.subtes = meta.subjects[0] || "UMUM";
      ui.optCount = meta.optCount || 5;
      rerenderHost(pfx);
    },
    setGrade(g) { ui.grade = Number(g) || 0; },
    setSubtes(s, pfx) { ui.subtes = s; rerenderHost(pfx); },
    setOptCount(c, pfx) { ui.optCount = Number(c) || 5; rerenderHost(pfx); },
    setManageFilter(f, pfx) { ui.manageFilter = f; rerenderHost(pfx); },
    setManageQuery(q, pfx) { ui.manageQuery = q; rerenderHost(pfx); },
    checkLiveWarning(pfx) {
      const val = document.getElementById(`${pfx}_bahas`)?.value || "";
      const el = document.getElementById(`${pfx}_liveWarn`);
      if (!el) return;
      if (BAD_LETTER_RX.test(val)) {
        el.innerHTML = `<span style="color:var(--warning);font-weight:700;">⚠️ Quality Gate: hindari menyebut huruf opsi (A–E) agar pembahasan tetap akurat saat opsi diacak.</span>`;
      } else {
        el.innerHTML = val.length >= 15 ? `<span style="color:var(--success);font-weight:600;">✅ Aman diacak (SE BKN 08/2023).</span>` : "";
      }
    },
    insertSnippet(pfx, kind) {
      const ta = document.getElementById(`${pfx}_soal`);
      if (!ta) return;
      const snippets = {
        table: `\n| Kolom 1 | Kolom 2 | Kolom 3 |\n| --- | --- | --- |\n| Data A | 10 | 20 |\n| Data B | 15 | 25 |\n| Data C | 30 | 40 |\n`,
        frac: `\\frac{a}{b}`,
        sqrt: `\\sqrt{x}`,
        pow: `x^{2}`
      };
      const snip = snippets[kind] || "";
      const start = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
      const end = ta.selectionEnd != null ? ta.selectionEnd : ta.value.length;
      ta.value = ta.value.slice(0, start) + snip + ta.value.slice(end);
      ta.focus();
      try { ta.setSelectionRange(start + snip.length, start + snip.length); } catch (_) {}
      this.previewSingle(pfx, true);
    },
    handleImageUpload(event, pfx) {
      const file = event.target.files && event.target.files[0];
      const info = document.getElementById(`${pfx}_imgInfo`);
      const hidden = document.getElementById(`${pfx}_imgData`);
      if (!file) return;
      if (file.size > 460 * 1024) {
        if (info) info.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ Ukuran gambar melebihi 450 KB. Kompres terlebih dahulu agar penyimpanan browser tetap ringan.</span>`;
        event.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = String(e.target?.result || "");
        if (!/^data:image\/(?:png|jpeg|jpg|webp|svg\+xml);base64,/i.test(dataUrl)) {
          if (info) info.innerHTML = `<span style="color:var(--danger);">❌ Format gambar tidak didukung (gunakan PNG/JPG/WebP/SVG).</span>`;
          return;
        }
        if (hidden) hidden.value = dataUrl;
        if (info) {
          info.innerHTML = `<span style="color:var(--success);font-weight:600;">✅ Gambar lokal siap dilampirkan (${Math.round(file.size / 1024)} KB)</span> <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:0.75rem;margin-left:6px;" onclick="AbbQuestionStudio.clearUploadedImage('${pfx}')">✖️ Hapus</button>`;
        }
        this.previewSingle(pfx, true);
      };
      reader.readAsDataURL(file);
    },
    clearUploadedImage(pfx) {
      const hidden = document.getElementById(`${pfx}_imgData`);
      const fileEl = document.getElementById(`${pfx}_imgFile`);
      const info = document.getElementById(`${pfx}_imgInfo`);
      if (hidden) hidden.value = "";
      if (fileEl) fileEl.value = "";
      if (info) info.innerHTML = "";
      this.previewSingle(pfx, true);
    },
    previewSingle(pfx, isLive) {
      const raw = collectSingle(pfx);
      const out = document.getElementById(`${pfx}_preview`);
      if (!out) return;
      if (isLive && !raw.soal.trim() && !raw.imageDataUrl) {
        out.innerHTML = "";
        return;
      }
      const letters = ["A", "B", "C", "D", "E"];
      const R = global.AbbRichRender;
      const stemHtml = R ? R.renderText(raw.soal || "(Belum ada narasi soal)") : esc(raw.soal || "(Belum ada narasi soal)");
      const imgHtml = (R && raw.imageDataUrl) ? R.renderImageHtml(raw.imageDataUrl, raw.topik || "Gambar soal") : "";
      const expHtml = R ? R.renderText(raw.pembahasan || "—") : esc(raw.pembahasan || "—");
      out.innerHTML = `
        <div class="uqs-live-preview">
          <div style="font-size:0.76rem;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:.03em;margin-bottom:6px;">${isLive ? "⚡ Live Preview" : "👁️ Pratinjau"} • ${esc(ui.mode)} • ${esc(raw.subtes)}${raw.kelas ? " • K" + raw.kelas : ""}</div>
          <div style="font-weight:600;margin-bottom:6px;">${stemHtml}</div>
          ${imgHtml}
          ${raw.opsi.map((o, i) => `<div style="font-size:0.84rem;padding:3px 0;${i === raw.kunci ? "color:var(--success);font-weight:700;" : ""}">${letters[i]}. ${R ? R.formatInlineMath(esc(o || "—")) : esc(o || "—")} ${raw.skorOpsi ? `(${raw.skorOpsi[i]} pt)` : (i === raw.kunci ? "✅" : "")}</div>`).join("")}
          <div style="font-size:0.82rem;margin-top:6px;color:var(--text-muted);"><strong>Pembahasan:</strong> ${expHtml}</div>
        </div>`;
    },
    saveSingle(pfx) {
      const st = document.getElementById(`${pfx}_status`);
      const raw = collectSingle(pfx);
      const nq = normalizeQuestion(raw, ui.mode, ui.grade, ui.subtes);
      if (!nq || raw.opsi.some(o => !o)) {
        if (st) { st.style.color = "var(--danger)"; st.textContent = "❌ Lengkapi narasi soal & seluruh pilihan jawaban."; }
        return;
      }
      const store = loadStore();
      store[ui.mode] = Array.isArray(store[ui.mode]) ? store[ui.mode] : [];
      store[ui.mode].unshift(nq);
      saveStore(store);
      injectAllCustomQuestions();
      const warns = validateQualityGate(nq);
      if (st) {
        st.style.color = warns.length ? "var(--warning)" : "var(--success)";
        st.textContent = warns.length
          ? `✅ Tersimpan ke ${ui.mode}! (Catatan: ${warns[0]})`
          : `✅ Soal berhasil ditambahkan ke ${ui.mode} (${nq.subtes}) & langsung aktif!`;
      }
      if (typeof app !== "undefined" && app.showToast) app.showToast(`➕ Soal baru masuk ke ${ui.mode}!`);
      ["soal", "topik", "tips", "bahas", "sumber", "imgData"].forEach(id => { const el = document.getElementById(`${pfx}_${id}`); if (el) el.value = ""; });
      const info = document.getElementById(`${pfx}_imgInfo`); if (info) info.innerHTML = "";
      const fileEl = document.getElementById(`${pfx}_imgFile`); if (fileEl) fileEl.value = "";
      const prev = document.getElementById(`${pfx}_preview`); if (prev) prev.innerHTML = "";
      for (let i = 0; i < 5; i++) { const el = document.getElementById(`${pfx}_opt_${i}`); if (el) el.value = ""; }
    },
    handleFile(event, pfx) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const ta = document.getElementById(`${pfx}_bulkText`);
        if (ta) ta.value = e.target.result || "";
      };
      reader.readAsText(file, "utf-8");
    },
    fillSample(pfx, kind) {
      const ta = document.getElementById(`${pfx}_bulkText`);
      if (!ta) return;
      if (kind === "json") {
        ta.value = JSON.stringify({
          packName: `Paket Latihan ${ui.mode}`,
          targetMode: ui.mode,
          questions: [{
            subtes: ui.subtes,
            kelas: ui.grade || undefined,
            topik: "Contoh Paket ABB",
            soal: "Ibu kota Provinsi Jawa Barat tempat kampus utama IPDN berada adalah...",
            opsi: ["Bandung / Sumedang (Jatinangor)", "Semarang", "Surabaya", "Medan"],
            kunci: 0,
            pembahasan: "Kampus pusat IPDN berlokasi di Jatinangor, Kabupaten Sumedang, Jawa Barat."
          }]
        }, null, 2);
      } else {
        ta.value = `1. Jika 2x + 3 = 11, maka nilai x adalah...\nA. 2\nB. 3\nC. 4\nD. 5\nKunci: C\nPembahasan: Kurangkan 3 lalu bagi 2 sehingga x = 4.\n\n2. Asas APBN yang mewajibkan anggaran disajikan secara bruto tanpa pengurangan langsung adalah...\nA. Tahunan\nB. Universalitas\nC. Kesatuan\nD. Spesialitas\nE. Desentralisasi\nKunci: B\nPembahasan: Asas universalitas mewajibkan penerimaan dan pengeluaran disajikan secara utuh (bruto).`;
      }
    },
    validateBulk(pfx) {
      const raw = document.getElementById(`${pfx}_bulkText`)?.value || "";
      const out = document.getElementById(`${pfx}_bresult`);
      const res = parseBulkText(raw, ui.mode, ui.grade, ui.subtes);
      if (res.error) {
        if (out) out.innerHTML = `<div class="stat-box" style="border-left:4px solid var(--danger);">❌ ${esc(res.error)}</div>`;
        return;
      }
      if (out) {
        out.innerHTML = `<div class="stat-box" style="border-left:4px solid ${res.warnings.length ? "#d97706" : "#16a34a"};">
          <strong>${res.items.length} soal valid terdeteksi</strong> (target: <code>${esc(res.modeUsed)}</code>).
          ${res.warnings.length ? `<ul style="margin:6px 0 0 18px;font-size:0.82rem;color:var(--warning);">${res.warnings.map(w => `<li>${esc(w)}</li>`).join("")}</ul>` : `<div style="font-size:0.83rem;color:var(--success);margin-top:4px;">✅ Seluruh soal lolos Quality Gate SE Kepala BKN 08/2023!</div>`}
        </div>`;
      }
    },
    importBulk(pfx) {
      const raw = document.getElementById(`${pfx}_bulkText`)?.value || "";
      const st = document.getElementById(`${pfx}_bstatus`);
      const res = parseBulkText(raw, ui.mode, ui.grade, ui.subtes);
      if (res.error || !res.items.length) {
        if (st) { st.style.color = "var(--danger)"; st.textContent = `❌ ${res.error || "Tidak ada soal valid terdeteksi."}`; }
        return;
      }
      const tokenize = (t) => new Set(String(t || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 2));
      const jaccard = (a, b) => {
        if (!a.size || !b.size) return 0;
        let inter = 0;
        for (const w of a) if (b.has(w)) inter++;
        return inter / (a.size + b.size - inter);
      };
      const mergeIntoMode = (store, modeKey, incoming) => {
        store[modeKey] = Array.isArray(store[modeKey]) ? store[modeKey] : [];
        let added = 0, merged = 0, conflicts = 0;
        for (const q of incoming) {
          const qt = tokenize(q.soal);
          let dupIdx = -1;
          for (let i = 0; i < store[modeKey].length; i++) {
            const ex = store[modeKey][i];
            if (ex && (ex.id === q.id || jaccard(qt, tokenize(ex.soal)) >= 0.88)) { dupIdx = i; break; }
          }
          if (dupIdx === -1) {
            store[modeKey].unshift(q);
            added++;
          } else {
            const ex = store[modeKey][dupIdx];
            const exKey = (ex.opsi && ex.opsi[ex.kunci]) || "";
            const inKey = (q.opsi && q.opsi[q.kunci]) || "";
            if (String(exKey).trim().toLowerCase() === String(inKey).trim().toLowerCase()) {
              // Merge: keep richer explanation & combine sources
              const bestExp = (q.pembahasan || "").length > (ex.pembahasan || "").length ? q.pembahasan : ex.pembahasan;
              const srcSet = new Set([ex.sumberReferensi, q.sumberReferensi].filter(Boolean));
              store[modeKey][dupIdx] = Object.assign({}, ex, { pembahasan: bestExp, bahas: bestExp, sumberReferensi: Array.from(srcSet).join("; ") });
              merged++;
            } else {
              // Keep newer richer entry if current explanation is placeholder
              if ((q.pembahasan || "").length > (ex.pembahasan || "").length + 20) {
                store[modeKey][dupIdx] = q;
              }
              conflicts++;
            }
          }
        }
        return { added, merged, conflicts };
      };

      const store = loadStore();
      let tAdded = 0, tMerged = 0, tConf = 0;
      if (res.modeUsed === "MULTI" && res.byMode) {
        Object.keys(res.byMode).forEach(mk => {
          const r = mergeIntoMode(store, mk, res.byMode[mk]);
          tAdded += r.added; tMerged += r.merged; tConf += r.conflicts;
        });
      } else {
        const r = mergeIntoMode(store, res.modeUsed || ui.mode, res.items);
        tAdded += r.added; tMerged += r.merged; tConf += r.conflicts;
      }
      saveStore(store);
      injectAllCustomQuestions();
      const label = res.modeUsed === "MULTI" ? "semua mode" : (res.modeUsed || ui.mode);
      const summary = `✅ ${tAdded} baru, ${tMerged} di-merge${tConf ? `, ${tConf} konflik ditinjau` : ""} → ${label} (IndexedDB).`;
      if (st) { st.style.color = "var(--success)"; st.textContent = summary; }
      if (typeof app !== "undefined" && app.showToast) app.showToast(`📥 ${summary}`);
    },
    deleteOne(modeKey, id, pfx) {
      const store = loadStore();
      if (!Array.isArray(store[modeKey])) return;
      store[modeKey] = store[modeKey].filter(q => q.id !== id);
      if (!store[modeKey].length) delete store[modeKey];
      saveStore(store);
      injectAllCustomQuestions();
      rerenderHost(pfx);
    },
    clearMode(modeKey, pfx) {
      if (!confirm(`Hapus seluruh soal buatan sendiri pada jalur ${modeKey}?`)) return;
      const store = loadStore();
      delete store[modeKey];
      saveStore(store);
      injectAllCustomQuestions();
      rerenderHost(pfx);
    },
    exportPack(filterMode) {
      const store = loadStore();
      const questions = [];
      Object.keys(store).forEach(mk => {
        if (filterMode && filterMode !== "ALL" && mk !== filterMode) return;
        (store[mk] || []).forEach(q => questions.push(q));
      });
      if (!questions.length) {
        if (typeof app !== "undefined" && app.showToast) app.showToast("⚠️ Belum ada soal kustom untuk diekspor.");
        return;
      }
      const payload = {
        app: "ABB — Aplikasi Belajar Bersama",
        packName: filterMode && filterMode !== "ALL" ? `ABB Pack ${filterMode}` : "ABB Full Custom Pack",
        targetMode: filterMode && filterMode !== "ALL" ? filterMode : undefined,
        exportedAt: new Date().toISOString(),
        questions
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `abb-custom-${(filterMode || "all").toLowerCase()}.abbpack.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    hydrateFromIdb,
    exportStoreSnapshot() { return loadStore(); }
  };

  // Boot: inject existing custom questions, hydrate IndexedDB async, & mount inside Pengaturan
  if (typeof document !== "undefined") {
    const boot = () => {
      try { injectAllCustomQuestions(); } catch (_) {}
      try { global.AbbQuestionStudio.mountSettingsWidget(); } catch (_) {}
      hydrateFromIdb().then(data => {
        if (data) {
          try { injectAllCustomQuestions(); } catch (_) {}
          try { global.AbbQuestionStudio.mountSettingsWidget(); } catch (_) {}
        }
      });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
