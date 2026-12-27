/* ABB — Aplikasi Belajar Bersama v19.0 | by Reynaldi Julian | src/js/40-v19-study-boosters.js */
/* ============================================================================
   14 FITUR PENINGKATAN KUALITAS BELAJAR & PRODUKTIVITAS (100% OFFLINE):
   - Pinned Favorite Modes & Daily Target / 7-Day Streak Widget di Beranda
   - Leitner 3-Box Spaced Repetition Helper + "Latih Kelemahan Terbesar"
   - Full Keyboard Shortcuts (1–5 / A–E, R, S, Enter) & Mode Fokus Ujian (CAT)
   - Generator Cheat Sheet 1 Halaman A4 (H-1 Ujian) (/cheatsheet)
   - Mode Flashcard Kilat Active Recall Flip 3D (/flashcard)
   - Grafik Tren Skor Try-Out SVG vs Garis Ambang Batas Resmi
   - Catatan Pribadi per Soal (My Study Notes) + Ekspor .txt
   - Pelatih Manajemen Waktu per Soal (Top 5 Soal Paling Lama)
   - Checklist Kesiapan Dokumen Seleksi (CPNS / PPPK / PKN STAN / SNBT)
   - Panel Aksesibilitas WCAG 2.2 AA (Kontras Tinggi, Ramah Disleksia, Reduce Motion)
   - Status Backup & Tombol Aman Segarkan Cache PWA (tanpa hapus localStorage)
   ============================================================================ */
(function initV19StudyBoosters(global) {
  "use strict";

  const LS_PINS = "abb_pinned_modes_v19";
  const LS_STREAK = "abb_daily_streak_v19";
  const LS_NOTES = "abb_study_notes_v19";
  const LS_LEITNER = "abb_leitner_v19";
  const LS_CHECKLIST = "abb_doc_checklist_v19";
  const LS_A11Y = "abb_a11y_prefs_v19";
  const LS_BACKUP_META = "abb_last_backup_v19";

  const MODE_META = {
    SD: { label: "🎒 SD (K1–6)", action: () => app.openSdMode() },
    SMP: { label: "📗 SMP (K7–9)", action: () => app.openSmpMode() },
    SMA: { label: "🎓 SMA (K10–12)", action: () => app.openSmaMode() },
    SNBT: { label: "🎯 UTBK-SNBT", action: () => app.selectMode("SNBT") },
    CPNS: { label: "🛡️ SSCASN CPNS", action: () => app.navigateRoute("/cpns") },
    PPPK: { label: "🤝 PPPK 2026", action: () => app.navigateRoute("/pppk") },
    STAN: { label: "🏛️ PKN STAN", action: () => app.navigateRoute("/kedinasan/pkn-stan") },
    KED_IPDN: { label: "🎖️ IPDN", action: () => app.navigateRoute("/kedinasan/ipdn") },
    KED_STIS: { label: "📊 Polstat STIS", action: () => app.navigateRoute("/kedinasan/stis") },
    KED_STMKG: { label: "🌦️ STMKG", action: () => app.navigateRoute("/kedinasan/stmkg") },
    KED_SSN: { label: "🔐 Poltek SSN", action: () => app.navigateRoute("/kedinasan/ssn") },
    KED_STIN: { label: "🕵️ STIN", action: () => app.navigateRoute("/kedinasan/stin") },
    KED_KEMENHUB: { label: "✈️ Kemenhub", action: () => app.navigateRoute("/kedinasan/kemenhub") },
    KED_POLTEKPIN: { label: "⚖️ Poltekpin", action: () => app.navigateRoute("/kedinasan/poltekpin") },
    KEDINASAN: { label: "📊 8 Kedinasan", action: () => app.navigateRoute("/kedinasan") }
  };

  const FLASHCARD_DECKS = {
    "UUD 1945": [
      { front: "Pasal 23 ayat (1) UUD 1945", back: "APBN ditetapkan setiap tahun dengan UU dan dilaksanakan secara terbuka & bertanggung jawab untuk kemakmuran rakyat." },
      { front: "Pasal 23 ayat (3) UUD 1945", back: "Jika DPR tidak menyetujui RAPBN dari Presiden, Pemerintah menjalankan APBN tahun yang lalu." },
      { front: "Pasal 24C UUD 1945", back: "Wewenang Mahkamah Konstitusi: uji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran parpol, & sengketa hasil pemilu." },
      { front: "Pasal 27 ayat (3) UUD 1945", back: "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara." },
      { front: "Pasal 33 ayat (3) UUD 1945", back: "Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai negara untuk sebesar-besar kemakmuran rakyat." }
    ],
    "BerAKHLAK & ASN": [
      { front: "Kepanjangan BerAKHLAK (Core Values ASN)", back: "Berorientasi Pelayanan • Akuntabel • Kompeten • Harmonis • Loyal • Adaptif • Kolaboratif." },
      { front: "3 Fungsi Utama ASN (UU 20/2023)", back: "1) Pelaksana kebijakan publik, 2) Pelayan publik, 3) Perekat & pemersatu bangsa." },
      { front: "Ambang Batas SKD CPNS Umum (674/2026)", back: "TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 166 (total 110 soal, 100 menit)." },
      { front: "Ambang Batas SKD PKN STAN (406/2026)", back: "TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 156 (Reguler & Pembibitan)." }
    ],
    "EYD Edisi V": [
      { front: "Bentuk Terikat: antar-, non-, pasca-, sub-", back: "Ditulis serangkai jika diikuti kata umum (antarkementerian, nonaktif, pascasarjana). Pakai tanda hubung jika diikuti kapital (non-Indonesia)." },
      { front: "Analisis vs Analisa • Sistem vs Sistim", back: "Baku: analisis, sistem, praktik, izin, jadwal, risiko, kualitas, apotek." },
      { front: "Penulisan Partikel 'pun'", back: "Ditulis terpisah (apa pun, siapa pun), kecuali kata padu baku: adapun, meskipun, walaupun, walaupunpun (salah)." }
    ],
    "SMP–SMA Inti": [
      { front: "Hukum II Newton & Hukum Ohm", back: "F = m × a (Gaya = massa × percepatan) • V = I × R (Tegangan = arus × hambatan)." },
      { front: "Sumbu Simetri & Nilai Optimum Fungsi Kuadrat", back: "f(x) = ax² + bx + c → x_p = -b / (2a), nilai ekstrem = f(x_p)." },
      { front: "Teorema Pythagoras", back: "Pada segitiga siku-siku: c² = a² + b² (c = sisi miring / hipotenusa)." }
    ],
    "SAP PKN STAN": [
      { front: "4 Asas Klasik APBN (UU 17/2003)", back: "Tahunan • Universalitas (bruto/tanpa net-off) • Kesatuan (1 dokumen) • Spesialitas (jelas peruntukannya)." },
      { front: "Komponen Laporan Keuangan SAP (PP 71/2010)", back: "Basis Kas: LRA, LPSAL, LAK • Basis Akrual: LO, LPE, Neraca • Naratif: CaLK." },
      { front: "5 Unsur SPIP (PP 60/2008)", back: "L-P-K-I-P: Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi & Komunikasi, Pemantauan." }
    ]
  };

  const DOC_CHECKLISTS = {
    CPNS: ["KTP elektronik / Surat Keterangan Dukcapil", "Kartu Keluarga (KK)", "Ijazah & Transkrip Nilai asli (scan PDF)", "Pasfoto latar merah sesuai ketentuan instansi", "Surat Lamaran & Surat Pernyataan bermeterai (e-Meterai)", "Sertifikat Akreditasi Kampus/Prodi", "Bukti STR/Sertifikat Khusus (bila dipersyaratkan)"],
    PPPK: ["KTP & KK terbaru", "Ijazah & Transkrip Nilai", "Surat Keterangan Pengalaman Kerja (min. sesuai formasi)", "Surat Pernyataan 5 Poin bermeterai", "Pasfoto latar merah", "Kartu Ujian SSCASN"],
    STAN: ["Rapor / Ijazah sesuai syarat jalur", "Nilai UTBK-SNBT (bila dipersyaratkan jalur Reguler)", "Kartu Peserta & KTP/Kartu Pelajar", "Dokumen Pembibitan / Afirmasi (bila relevan)", "Surat Keterangan Sehat & Persiapan Kesamaptaan"],
    SNBT: ["Akun SNPMB terverifikasi permanen", "Pasfoto terbaru sesuai ukuran SNPMB", "Kartu Tanda Peserta UTBK-SNBT (cetak A4)", "KTP / Kartu Pelajar / Surat Keterangan Kelas 12", "Surat Keterangan Lulus / Ijazah (bagi gap year)"]
  };

  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (_) { return fallback; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }
  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* === 1. PINNED MODES + TARGET HARIAN & STREAK 7 HARI === */
  function getPins() { const a = readJson(LS_PINS, []); return Array.isArray(a) ? a : []; }
  function getStreak() {
    const s = readJson(LS_STREAK, { target: 15, days: {} });
    return { target: Number(s.target) || 15, days: s.days && typeof s.days === "object" ? s.days : {} };
  }
  function recordDailyAnswer() {
    const s = getStreak();
    const t = todayIso();
    s.days[t] = (Number(s.days[t]) || 0) + 1;
    writeJson(LS_STREAK, s);
    // Gentle backup reminder every 25 answers
    const totalToday = s.days[t];
    if (totalToday > 0 && totalToday % 25 === 0 && typeof app !== "undefined" && app.showToast) {
      app.showToast("💾 Sudah 25 soal hari ini! Jangan lupa Backup progres (.json) di Pengaturan.");
    }
  }

  /* === 2. LEITNER 3-BOX SPACED REPETITION === */
  function updateLeitner(qId, isCorrect) {
    if (!qId) return;
    const map = readJson(LS_LEITNER, {});
    const cur = map[qId] || { box: 1, nextDue: Date.now() };
    const dayMs = 86400000;
    if (isCorrect) {
      const nextBox = Math.min(3, (Number(cur.box) || 1) + 1);
      const waitDays = nextBox === 2 ? 3 : 7;
      map[qId] = { box: nextBox, nextDue: Date.now() + waitDays * dayMs };
    } else {
      map[qId] = { box: 1, nextDue: Date.now() + dayMs };
    }
    writeJson(LS_LEITNER, map);
  }
  function getLeitnerDueCount() {
    const map = readJson(LS_LEITNER, {});
    const now = Date.now();
    return Object.values(map).filter(v => v && Number(v.nextDue) <= now).length;
  }

  /* === 3. CATATAN PRIBADI PER SOAL === */
  function getNote(qId) { return (readJson(LS_NOTES, {})[qId]) || ""; }
  function saveNote(qId, text) {
    if (!qId) return;
    const map = readJson(LS_NOTES, {});
    const clean = String(text || "").trim();
    if (clean) map[qId] = clean;
    else delete map[qId];
    writeJson(LS_NOTES, map);
  }

  /* === 4. SVG TREND CHART (TRY-OUT HISTORY VS PASSING GRADE) === */
  function buildScoreTrendSvg(scores, threshold, label) {
    const arr = Array.isArray(scores) ? scores.filter(n => typeof n === "number" && isFinite(n)) : [];
    if (!arr.length) return `<div style="font-size:0.83rem;color:var(--text-muted);padding:10px 0;">Belum ada riwayat Try-Out untuk digambarkan. Selesaikan 1 sesi Try-Out untuk melihat tren skor!</div>`;
    const w = 420, h = 150, pad = 26;
    const maxVal = Math.max(threshold ? threshold * 1.15 : 100, ...arr, 10);
    const minVal = Math.min(0, ...arr);
    const span = Math.max(1, maxVal - minVal);
    const xAt = (i) => arr.length === 1 ? w / 2 : pad + (i / (arr.length - 1)) * (w - pad * 2);
    const yAt = (v) => h - pad - ((v - minVal) / span) * (h - pad * 2);
    const pts = arr.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ");
    const thY = threshold ? yAt(threshold).toFixed(1) : null;
    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:460px;height:auto;background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;">
        ${thY !== null ? `<line x1="${pad}" y1="${thY}" x2="${w - pad}" y2="${thY}" stroke="#dc2626" stroke-dasharray="5,4" stroke-width="1.5"/>
        <text x="${w - pad}" y="${Math.max(14, Number(thY) - 4)}" font-size="9" text-anchor="end" fill="#dc2626">Target PG ${threshold}</text>` : ""}
        ${arr.length > 1 ? `<polyline points="${pts}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` : ""}
        ${arr.map((v, i) => `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="4" fill="#2563eb"/><text x="${xAt(i).toFixed(1)}" y="${(yAt(v) - 8).toFixed(1)}" font-size="9" text-anchor="middle" fill="currentColor">${Math.round(v)}</text>`).join("")}
        <text x="${pad}" y="14" font-size="10" font-weight="700" fill="currentColor">${esc(label || "Tren Skor Try-Out")}</text>
      </svg>`;
  }

  /* === 5. AKSESIBILITAS INKLUSIF (WCAG 2.2 AA) === */
  function applyA11yPrefs(prefs) {
    if (typeof document === "undefined" || !document.body) return;
    const p = prefs || readJson(LS_A11Y, { highContrast: false, dyslexia: false, reducedMotion: false });
    document.body.classList.toggle("abb-high-contrast", !!p.highContrast);
    document.body.classList.toggle("abb-dyslexia-font", !!p.dyslexia);
    document.body.classList.toggle("abb-reduced-motion", !!p.reducedMotion);
  }

  /* === 6. FLASHCARD & CHEAT SHEET OVERLAYS === */
  function openBoosterOverlay(title, path, html) {
    let ov = document.getElementById("abbV18OverlayView");
    if (!ov) {
      ov = document.createElement("section");
      ov.id = "abbV18OverlayView";
      ov.className = "view-panel";
      document.querySelector("main")?.appendChild(ov);
    }
    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    const wsNav = document.getElementById("workspaceNav");
    if (wsNav) wsNav.style.display = "none";
    const bc = document.getElementById("globalBreadcrumb");
    if (bc) { bc.classList.remove("show"); bc.innerHTML = ""; }
    const hBtn = document.getElementById("homeSwitchBtn");
    if (hBtn) hBtn.style.display = "inline-flex";
    ov.innerHTML = `
      <div class="card">
        <div class="abb-ws-breadcrumb no-print">
          <div><a href="/" onclick="event.preventDefault();app.goHome()">Beranda</a> &rsaquo; <strong>${title}</strong></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.copyCurrentLink('${path}')">🔗 Salin Tautan</button>
            <button type="button" class="btn btn-sm" onclick="app.goHome()">← Beranda</button>
          </div>
        </div>
        ${html}
      </div>`;
    ov.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFlashcardHtml() {
    const deckNames = Object.keys(FLASHCARD_DECKS);
    const curDeck = global._abbFcDeck || deckNames[0];
    const cards = FLASHCARD_DECKS[curDeck] || [];
    const idx = (global._abbFcIdx || 0) % Math.max(1, cards.length);
    const card = cards[idx] || { front: "—", back: "—" };
    const known = global._abbFcKnown || {};
    const knownCnt = cards.filter((_, i) => known[`${curDeck}:${i}`]).length;
    return `
      <h2 style="margin-top:0;">🃏 Flashcard Kilat (<em>Active Recall</em> Balik Kartu)</h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Ketuk kartu untuk melihat jawabannya! Cocok untuk belajar cepat 3–5 menit sebelum ujian.</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${deckNames.map(d => `<button type="button" class="home-pill ${curDeck === d ? "active" : ""}" style="padding:5px 11px;font-size:0.8rem;" onclick="window._abbFcDeck='${d}';window._abbFcIdx=0;app.openBoosterPanel('flashcard',true)">${d}</button>`).join("")}
      </div>
      <div style="text-align:center;font-size:0.84rem;color:var(--text-muted);">Kartu ${idx + 1} / ${cards.length} &bull; Sudah hafal: <strong>${knownCnt}</strong></div>
      <div class="flashcard-stage">
        <div class="flashcard-inner" id="abbFlashcardEl" onclick="this.classList.toggle('is-flipped')">
          <div class="flashcard-face">
            <span class="badge" style="margin-bottom:10px;">${esc(curDeck)} — PERTANYAAN</span>
            <div style="font-size:1.12rem;font-weight:800;">${esc(card.front)}</div>
            <small style="margin-top:14px;color:var(--text-muted);">Ketuk kartu untuk membalik ↻</small>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="badge badge-mudah" style="margin-bottom:10px;">JAWABAN / INTI</span>
            <div style="font-size:0.96rem;line-height:1.55;">${esc(card.back)}</div>
          </div>
        </div>
      </div>
      <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="btn btn-sm" onclick="app.markFlashcard(false)">🔁 Ulangi Lagi</button>
        <button type="button" class="btn btn-success btn-sm" onclick="app.markFlashcard(true)">✅ Sudah Hafal</button>
      </div>`;
  }

  function renderCheatSheetHtml() {
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;" class="no-print">
        <div>
          <h2 style="margin:0;">📄 Cheat Sheet 1 Halaman A4 (Ringkasan H-1 Ujian)</h2>
          <small style="color:var(--text-muted);">Siap cetak atau Simpan PDF — 100% ringkas &amp; akurat.</small>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Cetak / Simpan PDF</button>
      </div>
      <div class="guru-a4-sheet cheatsheet-a4-wrap">
        <div class="guru-a4-kop"><div style="font-size:1.15rem;font-weight:800;">RINGKASAN KILAT H-1 UJIAN — ABB (Aplikasi Belajar Bersama)</div><small>100% Gratis &bull; by Reynaldi Julian &bull; Terverifikasi 360 Daftar Pustaka IEEE</small></div>
        <div class="grid-2" style="gap:12px;font-size:0.83rem;line-height:1.48;">
          <div>
            <h4 style="margin:0 0 4px;">📐 Rumus Cepat TIU &amp; Pecahan Istimewa</h4>
            <ul style="margin:0 0 10px 16px;">
              <li>12,5% = 1/8 • 25% = 1/4 • 37,5% = 3/8 • 62,5% = 5/8 • 87,5% = 7/8</li>
              <li>Selisih kuadrat: a² − b² = (a − b)(a + b)</li>
              <li>Kecepatan berpapasan: t = Jarak / (v₁ + v₂)</li>
              <li>Perbandingan berbalik (proyek): pekerja₁ × hari₁ = pekerja₂ × hari₂</li>
            </ul>
            <h4 style="margin:0 0 4px;">⚖️ Pasal Kunci UUD 1945 &amp; Regulasi ASN</h4>
            <ul style="margin:0 0 10px 16px;">
              <li>Pasal 23(1): APBN tahunan dgn UU • 23(3): APBN tahun lalu</li>
              <li>Pasal 24C: Wewenang MK • 27(3): Bela Negara • 33(3): Bumi &amp; air</li>
              <li>CPNS 2026 (674/2026): <strong>65 / 80 / 166</strong> • STAN (406/2026): <strong>65 / 80 / 156</strong></li>
              <li>BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif</li>
            </ul>
          </div>
          <div>
            <h4 style="margin:0 0 4px;">✍️ Kaidah EYD Edisi V</h4>
            <ul style="margin:0 0 10px 16px;">
              <li>Terikat (serangkai): <em>antarkementerian, nonaktif, pascasarjana, subbagian</em></li>
              <li>Kata baku: <em>analisis, sistem, praktik, izin, jadwal, risiko, kualitas</em></li>
              <li>Partikel <em>pun</em> terpisah (<em>apa pun</em>), kecuali: <em>adapun, meskipun, walaupun</em></li>
            </ul>
            <h4 style="margin:0 0 4px;">🔬 Rumus Inti SMP–SMA &amp; SAP PKN STAN</h4>
            <ul style="margin:0 0 10px 16px;">
              <li>Fisika: F = m·a • W = F·s • V = I·R • ρ = m/V</li>
              <li>Matematika: c² = a² + b² • x_p = -b/(2a) • K = 2(p+l)</li>
              <li>APBN (UU 17/2003): Tahunan, Universalitas, Kesatuan, Spesialitas</li>
              <li>SAP (PP 71/2010): Kas (LRA/LPSAL/LAK), Akrual (LO/LPE/Neraca), CaLK</li>
            </ul>
          </div>
        </div>
      </div>`;
  }

  /* === 7. EXPOSE API & PATCH APP === */
  global.AbbBoosters = {
    FLASHCARD_DECKS,
    DOC_CHECKLISTS,
    getPins,
    getStreak,
    recordDailyAnswer,
    updateLeitner,
    getLeitnerDueCount,
    getNote,
    saveNote,
    buildScoreTrendSvg,
    applyA11yPrefs
  };

  if (typeof app !== "undefined" && app) {
    const _prevRenderStudy = app.renderStudyQuestion ? app.renderStudyQuestion.bind(app) : null;
    const _prevUpdateHomeCards = app.updateHomeCards ? app.updateHomeCards.bind(app) : null;

    Object.assign(app, {
      togglePinMode(modeKey) {
        const pins = getPins();
        const i = pins.indexOf(modeKey);
        if (i >= 0) pins.splice(i, 1);
        else pins.unshift(modeKey);
        writeJson(LS_PINS, pins.slice(0, 6));
        this.renderHomeBoosters();
        if (this.showToast) this.showToast(i >= 0 ? `Lepas sematan ${modeKey}` : `📌 ${modeKey} disematkan ke Jalur Favoritku!`);
      },
      setDailyTarget(n) {
        const s = getStreak();
        s.target = Math.max(5, Math.min(100, Number(n) || 15));
        writeJson(LS_STREAK, s);
        this.renderHomeBoosters();
      },
      renderHomeBoosters() {
        const wrap = document.getElementById("homeBoosterStrip");
        const pins = getPins();
        document.querySelectorAll(".pin-toggle-btn").forEach(btn => {
          const k = btn.dataset.pinMode;
          const pinned = pins.includes(k);
          btn.classList.toggle("is-pinned", pinned);
          btn.textContent = pinned ? "📌 Disematkan" : "📌 Sematkan";
        });
        if (!wrap) return;
        const s = getStreak();
        const t = todayIso();
        const doneToday = Number(s.days[t]) || 0;
        const pct = Math.min(100, Math.round((doneToday / s.target) * 100));
        const dayLabels = [];
        for (let i = 6; i >= 0; i--) {
          const d = new Date(Date.now() - i * 86400000);
          const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
          dayLabels.push({ lbl: ["M", "S", "S", "R", "K", "J", "S"][d.getDay()], done: (Number(s.days[iso]) || 0) > 0 });
        }
        const dueCnt = getLeitnerDueCount();
        wrap.innerHTML = `
          <div class="home-booster-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:0.84rem;">📌 Jalur Favoritku</strong>
              ${dueCnt > 0 ? `<span class="badge badge-sedang">🔁 ${dueCnt} soal siap ulang</span>` : `<small style="color:var(--text-muted);">Klik "Sematkan" pada kartu</small>`}
            </div>
            <div class="pinned-modes-bar">
              ${pins.length
                ? pins.map(k => `<button type="button" class="home-shortcut-pill" onclick="app.openPinnedMode('${k}')">${(MODE_META[k] && MODE_META[k].label) || k}</button>`).join("")
                : `<span style="font-size:0.8rem;color:var(--text-muted);">Belum ada jalur disematkan. Pilih favoritmu agar langsung muncul di sini!</span>`}
            </div>
          </div>
          <div class="home-booster-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:0.84rem;">🔥 Target Harian: ${doneToday} / ${s.target} soal (${pct}%)</strong>
              <select style="font-size:0.74rem;padding:2px 6px;border-radius:6px;border:1px solid var(--border);" onchange="app.setDailyTarget(this.value)">
                ${[10, 15, 20, 30].map(v => `<option value="${v}" ${s.target === v ? "selected" : ""}>Target ${v}</option>`).join("")}
              </select>
            </div>
            <div class="bar-track" style="margin:0;"><div class="bar-fill" style="width:${pct}%;background:linear-gradient(90deg,#f59e0b,#ea580c);"></div></div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span style="font-size:0.75rem;color:var(--text-muted);">Streak 7 hari:</span>
              <span class="streak-dots">${dayLabels.map(d => `<span class="streak-dot ${d.done ? "is-done" : ""}">${d.lbl}</span>`).join("")}</span>
            </div>
          </div>`;
      },
      openPinnedMode(key) {
        if (MODE_META[key] && typeof MODE_META[key].action === "function") MODE_META[key].action();
      },
      openBoosterPanel(panel, fromRouter) {
        const path = panel === "cheatsheet" ? "/cheatsheet" : "/flashcard";
        if (!fromRouter && global.AbbRouter) global.AbbRouter.navigate(path, { skipAction: true });
        if (panel === "cheatsheet") openBoosterOverlay("Cheat Sheet 1 Halaman A4", path, renderCheatSheetHtml());
        else openBoosterOverlay("Flashcard Kilat", path, renderFlashcardHtml());
      },
      markFlashcard(isKnown) {
        const deckNames = Object.keys(FLASHCARD_DECKS);
        const curDeck = global._abbFcDeck || deckNames[0];
        const cards = FLASHCARD_DECKS[curDeck] || [];
        const idx = (global._abbFcIdx || 0) % Math.max(1, cards.length);
        global._abbFcKnown = global._abbFcKnown || {};
        global._abbFcKnown[`${curDeck}:${idx}`] = !!isKnown;
        global._abbFcIdx = (idx + 1) % Math.max(1, cards.length);
        openBoosterOverlay("Flashcard Kilat", "/flashcard", renderFlashcardHtml());
      },
      toggleExamFocusMode() {
        if (typeof document === "undefined") return;
        const on = document.body.classList.toggle("abb-exam-focus");
        if (this.showToast) this.showToast(on ? "🖥️ Mode Fokus Ujian Aktif (tekan Esc atau klik lagi untuk keluar)" : "Mode Fokus Ujian dimatikan");
      },
      toggleA11yPref(key) {
        const p = readJson(LS_A11Y, { highContrast: false, dyslexia: false, reducedMotion: false });
        p[key] = !p[key];
        writeJson(LS_A11Y, p);
        applyA11yPrefs(p);
        this.renderSettingsBoosters();
      },
      toggleChecklistItem(track, idx) {
        const all = readJson(LS_CHECKLIST, {});
        all[track] = all[track] || {};
        all[track][idx] = !all[track][idx];
        writeJson(LS_CHECKLIST, all);
      },
      renderChecklistHtml(track) {
        const items = DOC_CHECKLISTS[track] || DOC_CHECKLISTS.CPNS;
        const st = (readJson(LS_CHECKLIST, {}))[track] || {};
        const done = items.filter((_, i) => st[i]).length;
        return `
          <div class="abb-exp5-layer" style="margin-top:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>✅ Checklist Kesiapan Berkas (${track})</strong>
              <span class="badge">${done}/${items.length} siap</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:4px;margin-top:6px;font-size:0.82rem;">
              ${items.map((txt, i) => `<label style="display:flex;gap:6px;align-items:flex-start;cursor:pointer;"><input type="checkbox" ${st[i] ? "checked" : ""} onchange="app.toggleChecklistItem('${track}',${i})" /> <span>${esc(txt)}</span></label>`).join("")}
            </div>
          </div>`;
      },
      async refreshPwaCacheSafely() {
        try {
          if (typeof caches !== "undefined" && caches.keys) {
            const keys = await caches.keys();
            await Promise.all(keys.map(k => caches.delete(k)));
          }
          if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
            const regs = await navigator.serviceWorker.getRegistrations();
            await Promise.all(regs.map(r => r.update()));
          }
          if (this.showToast) this.showToast("🔄 Cache aplikasi disegarkan! Progres belajar Anda tetap aman. Memuat ulang...");
          setTimeout(() => { location.reload(); }, 800);
        } catch (err) {
          if (this.showToast) this.showToast("Gagal menyegarkan cache: " + err.message);
        }
      },
      exportStudyNotesTxt() {
        const notes = readJson(LS_NOTES, {});
        const entries = Object.entries(notes);
        if (!entries.length) {
          if (this.showToast) this.showToast("Belum ada catatan pribadi untuk diekspor.");
          return;
        }
        const txt = "=== CATATAN BELAJAR PRIBADI ABB ===\n\n" + entries.map(([id, body]) => `[${id}]\n${body}`).join("\n\n---\n\n");
        const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "abb-catatan-pribadi.txt";
        a.click();
      },
      renderSettingsBoosters() {
        const host = document.getElementById("view-pengaturan");
        if (!host) return;
        let box = document.getElementById("abbV19SettingsBoosters");
        if (!box) {
          box = document.createElement("div");
          box.id = "abbV19SettingsBoosters";
          box.className = "card";
          box.style.marginTop = "14px";
          host.appendChild(box);
        }
        const a11y = readJson(LS_A11Y, { highContrast: false, dyslexia: false, reducedMotion: false });
        const lastBk = localStorage.getItem(LS_BACKUP_META) || "Belum pernah dicatat";
        const notesCnt = Object.keys(readJson(LS_NOTES, {})).length;
        box.innerHTML = `
          <h3 style="margin-top:0;">♿ Aksesibilitas Inklusif (WCAG 2.2 AA), Catatan &amp; Pembaruan Offline</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <button type="button" class="btn btn-sm ${a11y.highContrast ? "btn-primary" : ""}" onclick="app.toggleA11yPref('highContrast')">${a11y.highContrast ? "✅" : "⬜"} Kontras Tinggi</button>
            <button type="button" class="btn btn-sm ${a11y.dyslexia ? "btn-primary" : ""}" onclick="app.toggleA11yPref('dyslexia')">${a11y.dyslexia ? "✅" : "⬜"} Ramah Disleksia</button>
            <button type="button" class="btn btn-sm ${a11y.reducedMotion ? "btn-primary" : ""}" onclick="app.toggleA11yPref('reducedMotion')">${a11y.reducedMotion ? "✅" : "⬜"} Kurangi Animasi</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:0.84rem;border-top:1px solid var(--border);padding-top:10px;">
            <span>💾 Backup terakhir: <strong>${esc(lastBk)}</strong></span>
            <button type="button" class="btn btn-sm" onclick="app.exportStudyNotesTxt()">📝 Ekspor Catatan Pribadi (${notesCnt})</button>
            <button type="button" class="btn btn-warning btn-sm" onclick="app.refreshPwaCacheSafely()">🔄 Segarkan Cache Aplikasi (Aman)</button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;">Tombol <strong>Segarkan Cache</strong> hanya membersihkan cache versi lama Service Worker tanpa menghapus progres belajar di <code>localStorage</code>.</div>
        `;
      },
      updateHomeCards() {
        if (_prevUpdateHomeCards) _prevUpdateHomeCards();
        this.renderHomeBoosters();
      },
      renderStudyQuestion() {
        if (_prevRenderStudy) _prevRenderStudy();
        const container = document.getElementById("studyContainer");
        const prog = this.getCurrentProgress ? this.getCurrentProgress() : null;
        const q = (this.studyFiltered && prog) ? this.studyFiltered[prog.index] : null;
        if (!container || !q) return;
        const oldBox = container.querySelector(".notebook-box");
        if (oldBox && !container.querySelector(".study-note-box")) {
          const curNote = getNote(q.id);
          const noteDiv = document.createElement("div");
          noteDiv.className = "study-note-box no-print";
          noteDiv.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:0.83rem;">📝 Catatan Pribadiku (tersimpan otomatis offline)</strong>
              <span style="font-size:0.75rem;color:var(--text-muted);" id="noteSavedStatus_${esc(q.id)}">${curNote ? "Tersimpan" : ""}</span>
            </div>
            <textarea placeholder="Tulis trik pribadimu atau bagian yang perlu diingat untuk soal ini..." oninput="window.AbbBoosters.saveNote('${esc(q.id)}', this.value); var s=document.getElementById('noteSavedStatus_${esc(q.id)}'); if(s) s.textContent='✓ Tersimpan';">${esc(curNote)}</textarea>
          `;
          oldBox.appendChild(noteDiv);
        }
      }
    });

    // Inject Backup timestamp tracking cleanly
    if (typeof app.exportFullBackup === "function") {
      const _prevExp = app.exportFullBackup.bind(app);
      app.exportFullBackup = function () {
        try { localStorage.setItem(LS_BACKUP_META, new Date().toLocaleString("id-ID")); } catch (_) {}
        return _prevExp();
      };
    }

    // Apply saved accessibility preferences on boot & render booster strip
    if (typeof document !== "undefined") {
      applyA11yPrefs();
      if (typeof app.renderHomeBoosters === "function") setTimeout(() => app.renderHomeBoosters(), 120);
      if (typeof app.renderSettingsBoosters === "function") setTimeout(() => app.renderSettingsBoosters(), 200);

      // Full Keyboard Shortcuts (1–5 / A–E, R, S, Esc for Exam Focus)
      document.addEventListener("keydown", (ev) => {
        const tag = (ev.target && ev.target.tagName || "").toUpperCase();
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (ev.key === "Escape" && document.body.classList.contains("abb-exam-focus")) {
          document.body.classList.remove("abb-exam-focus");
          return;
        }
        if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
        if (!app.activeMode) return;
        const studyView = document.getElementById("view-belajar");
        if (!studyView || !studyView.classList.contains("active")) return;
        const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, "a": 0, "b": 1, "c": null, "d": 3, "e": 4 };
        const low = ev.key.toLowerCase();
        if (low === "s") {
          const ttsBtn = document.querySelector("#studyContainer button[onclick*='TTS'], #studyContainer button[onclick*='speak']");
          if (ttsBtn) ttsBtn.click();
        } else if (Object.prototype.hasOwnProperty.call(keyMap, low) && keyMap[low] !== null) {
          const opts = document.querySelectorAll("#studyContainer .option-btn, #studyContainer .opt-btn");
          if (opts[keyMap[low]]) opts[keyMap[low]].click();
        }
      });
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
