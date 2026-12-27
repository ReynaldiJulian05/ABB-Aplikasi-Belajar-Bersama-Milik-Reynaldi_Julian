/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/07-app-core.js */
/* ============================================================================
   KONTROLER UTAMA PLATFORM MULTI-MODE (STAN & SNBT)
   ============================================================================ */
const app = {
  activeMode: null, // "STAN" | "CPNS" | "PPPK" | "SNBT"
  stanPool: [],
  cpnsPool: [],
  pppkPool: [],
  snbtPool: [],
  progressStan: { answers: {}, index: 0, history: [] },
  progressSscasn: { answers: {}, index: 0, history: [] },
  progressPppk: { answers: {}, index: 0, history: [] },
  progressSnbt: { answers: {}, index: 0, history: [] },
  studyFiltered: [],
  studyShowTip: {},
  studySeconds: 0,
  studyPaused: false,
  studyTimerId: null,
  autoResetShownForSet: false,
  fontSize: 16,
  toState: null,
  toTimerId: null,

  init() {
    this.loadStorage();
    this.initPools();
    this.updateHomeCards();
    this.renderStanLibrary();
    this.renderSnbtLibrary();
    this.renderReferences("ALL");
    this.startStudyTimer();
    this.bindKeyboard();
  },

  loadStorage() {
    try {
      const pStan = JSON.parse(localStorage.getItem("progress_pknstan") || "null");
      if (pStan && typeof pStan === "object") this.progressStan = Object.assign({ answers: {}, index: 0, history: [] }, pStan);
      const pSscasn = JSON.parse(localStorage.getItem("progress_sscasn") || "null");
      if (pSscasn && typeof pSscasn === "object") this.progressSscasn = Object.assign({ answers: {}, index: 0, history: [] }, pSscasn);
      const pPppk = JSON.parse(localStorage.getItem("progress_pppk") || "null");
      if (pPppk && typeof pPppk === "object") this.progressPppk = Object.assign({ answers: {}, index: 0, history: [] }, pPppk);
      const pSnbt = JSON.parse(localStorage.getItem("progress_snbt") || "null");
      if (pSnbt && typeof pSnbt === "object") this.progressSnbt = Object.assign({ answers: {}, index: 0, history: [] }, pSnbt);
      if (localStorage.getItem("platform_theme") === "dark") {
        document.body.classList.add("dark");
        const tb = document.getElementById("themeBtn");
        if (tb) tb.textContent = "☀️ Terang";
      }
    } catch (e) { console.warn(e); }
  },

  saveModeProgress() {
    try {
      localStorage.setItem("progress_pknstan", JSON.stringify(this.progressStan));
      localStorage.setItem("progress_sscasn", JSON.stringify(this.progressSscasn));
      localStorage.setItem("progress_pppk", JSON.stringify(this.progressPppk));
      localStorage.setItem("progress_snbt", JSON.stringify(this.progressSnbt));
    } catch (_) {}
    this.updateHomeCards();
  },

  saveCurrentProgress(prog) {
    if (prog) {
      if (this.activeMode === "CPNS") this.progressSscasn = prog;
      else if (this.activeMode === "PPPK") this.progressPppk = prog;
      else if (this.activeMode === "SNBT") this.progressSnbt = prog;
      else this.progressStan = prog;
    }
    this.saveModeProgress();
  },

  getCurrentProgress() {
    if (this.activeMode === "CPNS") return this.progressSscasn;
    if (this.activeMode === "PPPK") return this.progressPppk;
    if (this.activeMode === "SNBT") return this.progressSnbt;
    return this.progressStan;
  },

  getCurrentPool() {
    if (this.activeMode === "CPNS") return this.cpnsPool;
    if (this.activeMode === "PPPK") return this.pppkPool;
    if (this.activeMode === "SNBT") return this.snbtPool;
    return this.stanPool;
  },

  shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  shuffleQuestionOptions(q) {
    const cloned = JSON.parse(JSON.stringify(q));
    if (!Array.isArray(q.opsi) || q.opsi.length < 2) return cloned;
    const len = q.opsi.length;
    const baseIdx = Array.from({ length: len }, (_, k) => k);
    const idxArr = this.shuffleArray(baseIdx);
    cloned.opsi = idxArr.map(i => q.opsi[i]);
    if (Array.isArray(q.opsiSvg) && q.opsiSvg.length === len) {
      cloned.opsiSvg = idxArr.map(i => q.opsiSvg[i]);
    }
    if (Array.isArray(q.analisisOpsi) && q.analisisOpsi.length === len) {
      cloned.analisisOpsi = idxArr.map(i => q.analisisOpsi[i]);
    }
    if (typeof q.kunci === "number") {
      cloned.kunci = idxArr.indexOf(q.kunci);
    } else if (Array.isArray(q.kunciMulti)) {
      cloned.kunciMulti = q.kunciMulti.map(oldI => idxArr.indexOf(oldI)).sort((a, b) => a - b);
    }
    if (Array.isArray(q.skorOpsi) && q.skorOpsi.length === len) {
      cloned.skorOpsi = idxArr.map(i => q.skorOpsi[i]);
      const maxPts = Math.max(...cloned.skorOpsi);
      cloned.kunci = cloned.skorOpsi.indexOf(maxPts);
    }
    return cloned;
  },

  initPools() {
    const stanItems = STATIC_QUESTIONS.filter(q => !Array.isArray(q.tracks) || q.tracks.includes("STAN"));
    const cpnsItems = STATIC_QUESTIONS.filter(q => Array.isArray(q.tracks) && q.tracks.includes("CPNS"));
    this.stanPool = stanItems.map(q => this.shuffleQuestionOptions(q));
    this.cpnsPool = cpnsItems.map(q => this.shuffleQuestionOptions(q));
    this.snbtPool = SNBT_QUESTIONS.map(q => this.shuffleQuestionOptions(q));
  },

  updateHomeCards() {
    const stanTot = STATIC_QUESTIONS.filter(q => !Array.isArray(q.tracks) || q.tracks.includes("STAN")).length;
    const stanAns = Object.keys(this.progressStan.answers || {}).length;
    const stanPct = stanTot ? Math.min(100, Math.round((stanAns / stanTot) * 100)) : 0;
    const stanLbl = document.getElementById("homeStanProgressLabel");
    const stanBar = document.getElementById("homeStanProgressBar");
    if (stanLbl) stanLbl.textContent = `${stanAns} / ${stanTot} soal (${stanPct}%)`;
    if (stanBar) stanBar.style.width = `${stanPct}%`;

    const cpnsTot = STATIC_QUESTIONS.filter(q => Array.isArray(q.tracks) && q.tracks.includes("CPNS")).length;
    const cpnsAns = Object.keys(this.progressSscasn.answers || {}).length;
    const cpnsPct = cpnsTot ? Math.min(100, Math.round((cpnsAns / cpnsTot) * 100)) : 0;
    const cpnsLbl = document.getElementById("homeCpnsProgressLabel");
    const cpnsBar = document.getElementById("homeCpnsProgressBar");
    if (cpnsLbl) cpnsLbl.textContent = `${cpnsAns} / ${cpnsTot} soal (${cpnsPct}%)`;
    if (cpnsBar) cpnsBar.style.width = `${cpnsPct}%`;

    const snbtAns = Object.keys(this.progressSnbt.answers || {}).length;
    const snbtTot = SNBT_QUESTIONS.length;
    const snbtPct = snbtTot ? Math.min(100, Math.round((snbtAns / snbtTot) * 100)) : 0;
    const snbtLbl = document.getElementById("homeSnbtProgressLabel");
    const snbtBar = document.getElementById("homeSnbtProgressBar");
    if (snbtLbl) snbtLbl.textContent = `${snbtAns} / ${snbtTot} soal (${snbtPct}%)`;
    if (snbtBar) snbtBar.style.width = `${snbtPct}%`;

    const s1 = document.getElementById("setStanStat");
    const s2 = document.getElementById("setSnbtStat");
    const s3 = document.getElementById("setCpnsStat");
    if (s1) s1.textContent = `${stanAns} soal terjawab • ${(this.progressStan.history || []).length}x Try-Out`;
    if (s2) s2.textContent = `${snbtAns} soal terjawab • ${(this.progressSnbt.history || []).length}x Try-Out`;
    if (s3) s3.textContent = `${cpnsAns} soal terjawab • ${(this.progressSscasn.history || []).length}x Try-Out`;
  },

  goHome() {
    if (this.toState && !this.toState.finished) {
      if (!confirm("Sesi Try-Out sedang berjalan. Yakin ingin kembali ke Beranda?")) return;
      clearInterval(this.toTimerId);
      this.toState = null;
    }
    this.activeMode = null;
    document.getElementById("workspaceNav").style.display = "none";
    document.getElementById("homeSwitchBtn").style.display = "none";
    document.getElementById("activeModeBadge").textContent = "ABB";
    document.getElementById("activeModeSubtitle").textContent = "Gratis 100% • Pengganti Bimbel, Buku Teks, LKS & Simulasi Ujian";
    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    document.getElementById("view-home").classList.add("active");
    this.updateHomeCards();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  openGlobalTab(tabId) {
    if (!this.activeMode) this.activeMode = "STAN";
    document.getElementById("workspaceNav").style.display = "block";
    document.getElementById("homeSwitchBtn").style.display = "inline-flex";
    this.switchTab(tabId);
  },

  selectMode(mode, initialTab = "belajar") {
    this.activeMode = mode;
    document.getElementById("workspaceNav").style.display = "block";
    document.getElementById("homeSwitchBtn").style.display = "inline-flex";

    if (mode === "CPNS") {
      document.getElementById("activeModeBadge").textContent = "MODE SSCASN CPNS";
      document.getElementById("activeModeSubtitle").textContent = "SSCASN CPNS 2026 — SKD (TWK, TIU, TKP) & Direktori SKB Resmi BKN";
      document.getElementById("studyModeTitle").textContent = "💡 Mode Belajar — SSCASN CPNS 2026 (Pembahasan 5 Lapis & Indeks Dokumen)";
      document.getElementById("libraryModeTitle").textContent = "📚 Materi Online Terindeks, Kisi-Kisi 2026 & Direktori SKB — SSCASN CPNS";
      document.getElementById("libraryModeDesc").textContent = "Rangkuman Materi TWK/TIU/TKP Terindeks, Kisi-Kisi CPNS 2026, Indeks Regulasi Resmi, dan Direktori SKB BKN.";
      document.getElementById("libraryStanWrap").style.display = "block";
      document.getElementById("librarySnbtWrap").style.display = "none";
      document.getElementById("btnGenExtra").style.display = "inline-flex";
      document.getElementById("studySubtes").innerHTML = `
        <option value="ALL">Semua Subtes SKD CPNS (TWK, TIU, TKP)</option>
        <option value="BARU_2026">✨ Fokus BARU 2026 (Induktif, 3 Data, Matriks 3×3, Adaptasi TIK)</option>
        <option value="TWK">TWK — Tes Wawasan Kebangsaan (30 Soal • PG ≥ 65)</option>
        <option value="TIU">TIU — Tes Intelegensi Umum (35 Soal • PG ≥ 80)</option>
        <option value="TKP">TKP — Tes Karakteristik Pribadi (45 Soal • PG ≥ 166)</option>
      `;
    } else if (mode === "PPPK") {
      document.getElementById("activeModeBadge").textContent = "MODE SSCASN PPPK";
      document.getElementById("activeModeSubtitle").textContent = "SSCASN PPPK 2026 — Manajerial, Sosial Kultural, Wawancara & Teknis";
      document.getElementById("studyModeTitle").textContent = "💡 Mode Belajar — SSCASN PPPK 2026 (Skor Berbobot 4–1 & Standar Jabatan)";
      document.getElementById("libraryModeTitle").textContent = "📚 Materi Kompetensi Manajerial, Soskul & Wawancara — SSCASN PPPK";
      document.getElementById("libraryModeDesc").textContent = "8 Kompetensi Manajerial PermenPAN-RB 38/2017, Perekat Bangsa, dan Simulasi Wawancara Berbasis Komputer.";
      document.getElementById("libraryStanWrap").style.display = "block";
      document.getElementById("librarySnbtWrap").style.display = "none";
      document.getElementById("btnGenExtra").style.display = "none";
      document.getElementById("studySubtes").innerHTML = `
        <option value="ALL">Semua Kompetensi PPPK</option>
        <option value="MANAJERIAL">Kompetensi Manajerial (8 Dimensi • Skor 1–4)</option>
        <option value="SOSKUL">Kompetensi Sosial Kultural — Perekat Bangsa (Skor 1–4)</option>
        <option value="WAWANCARA">Wawancara Berbasis Komputer (Integritas &amp; Moralitas • Skor 1–4)</option>
        <option value="TEKNIS">Kompetensi Teknis Umum ASN</option>
      `;
    } else if (mode === "STAN") {
      document.getElementById("activeModeBadge").textContent = "MODE PKN STAN";
      document.getElementById("activeModeSubtitle").textContent = "SPMB PKN STAN — SKD (TWK, TIU, TKP) + TPA & TBI Seleksi Lanjutan";
      document.getElementById("studyModeTitle").textContent = "💡 Mode Belajar — SPMB PKN STAN (SKD + TPA/TBI & Pembahasan 5 Lapis)";
      document.getElementById("libraryModeTitle").textContent = "📚 Perpustakaan Materi, Fiskal/SAP, LKS & Bedah Pasal — SPMB PKN STAN";
      document.getElementById("libraryModeDesc").textContent = "Bedah Pasal UUD 1945, Fiskal/APBN/SAP PMK 100/2025, LKS Interaktif SKD, TPA & TBI.";
      document.getElementById("libraryStanWrap").style.display = "block";
      document.getElementById("librarySnbtWrap").style.display = "none";
      document.getElementById("btnGenExtra").style.display = "inline-flex";
      document.getElementById("studySubtes").innerHTML = `
        <option value="ALL">Semua Subtes PKN STAN (SKD + TPA/TBI)</option>
        <option value="SKD">SKD Resmi PKN STAN (TWK, TIU, TKP • PG 65/80/156)</option>
        <option value="TWK">TWK (Wawasan Kebangsaan)</option>
        <option value="TIU">TIU (Intelegensi Umum)</option>
        <option value="TKP">TKP (Karakteristik Pribadi)</option>
        <option value="TPA">TPA (Seleksi Lanjutan I)</option>
        <option value="TBI">TBI (Bahasa Inggris Seleksi Lanjutan I)</option>
      `;
    } else if (typeof window !== "undefined" && window.getKedinasanSchoolByModeKey && window.getKedinasanSchoolByModeKey(mode)) {
      const ks = window.getKedinasanSchoolByModeKey(mode);
      const badgeEl = document.getElementById("activeModeBadge");
      if (badgeEl) {
        badgeEl.textContent = `${ks.icon} ${ks.shortName}`;
        badgeEl.style.background = ks.accent;
        badgeEl.style.color = "#fff";
      }
      document.getElementById("activeModeSubtitle").textContent = `${ks.fullName} — ${ks.instansi} (${ks.modeSubtitle})`;
      document.getElementById("studyModeTitle").textContent = `💡 Mode Belajar — ${ks.modeTitle} (${ks.modeSubtitle})`;
      document.getElementById("libraryModeTitle").textContent = `📚 Materi Khusus (${ks.modules.length} Modul) — ${ks.shortName}`;
      document.getElementById("libraryModeDesc").textContent = ks.fokus;
      document.getElementById("libraryStanWrap").style.display = "none";
      document.getElementById("librarySnbtWrap").style.display = "none";
      const genBtn = document.getElementById("btnGenExtra");
      if (genBtn) genBtn.style.display = "inline-flex";
      const subLabelMap = {
        KPAM: "KPAM — Kepamongprajaan & Etika Pemerintahan",
        PEMDA: "PEMDA — Pemerintahan Daerah & Adminduk",
        DESA: "DESA — Tata Kelola Desa & BPD",
        MAT_STIS: "MAT_STIS — Matematika Lanjut STIS",
        STAT: "STAT — Statistika & Inferensi",
        SSN: "SSN — Sistem Statistik Nasional & BPS",
        FIS_MKG: "FIS_MKG — Fisika & Termodinamika MKG",
        MAT_MKG: "MAT_MKG — Matematika MKG",
        ENG_MKG: "ENG_MKG — Bahasa Inggris Teknis MKG",
        MKG: "MKG — Meteorologi, Klimatologi & Geofisika",
        DISK: "DISK — Matematika Diskrit & Modular",
        KRIPTO: "KRIPTO — Kriptografi & Manajemen Kunci",
        SIBER: "SIBER — Keamanan Siber & Regulasi BSSN",
        INTEL: "INTEL — Intelijen Negara & Siklus Intelijen",
        MI: "MI — Mental Ideologi & Bela Negara",
        GEO: "GEO — Geopolitik & Ketahanan Nasional",
        DARAT: "DARAT — Matra Darat & UU LLAJ",
        LAUT: "LAUT — Matra Laut, SOLAS & COLREG",
        UDARA: "UDARA — Matra Udara, CASR & ICAO",
        KA: "KA — Matra Perkeretaapian & DJKA",
        PAS: "PAS — Pemasyarakatan & Nelson Mandela Rules",
        IMIG: "IMIG — Keimigrasian & UU 63/2024",
        HKM: "HKM — Hukum Pidana, SPPA & HAM"
      };
      const domOpts = (ks.domainSubtes || []).map(c => `<option value="${c}">${subLabelMap[c] || c}</option>`).join("");
      document.getElementById("studySubtes").innerHTML = `
        <option value="ALL">Semua Subtes ${ks.shortName} (Domain Khusus + SKD 406/2026)</option>
        ${domOpts}
        <option value="SKD">SKD Resmi ${ks.shortName} (TWK, TIU, TKP • PG 65/80/156)</option>
        <option value="TWK">TWK (Wawasan Kebangsaan • PG ≥ 65)</option>
        <option value="TIU">TIU (Intelegensi Umum • PG ≥ 80)</option>
        <option value="TKP">TKP (Karakteristik Pribadi • PG ≥ 156)</option>
      `;
    } else {
      document.getElementById("activeModeBadge").textContent = "MODE UTBK-SNBT";
      document.getElementById("activeModeSubtitle").textContent = "UTBK-SNBT — 7 Subtes Resmi SNPMB (TPS & Tes Literasi)";
      document.getElementById("studyModeTitle").textContent = "💡 Mode Belajar — UTBK-SNBT 7 Subtes (Auto-Reset & Catatan Buku)";
      document.getElementById("libraryModeTitle").textContent = "📚 Perpustakaan Materi, LKS & Bedah Konsep — UTBK-SNBT";
      document.getElementById("libraryModeDesc").textContent = "LKS EYD V & Kuantitatif, Bedah 7 Subtes Resmi SNPMB, dan Video YouTube SNBT.";
      document.getElementById("libraryStanWrap").style.display = "none";
      document.getElementById("librarySnbtWrap").style.display = "block";
      document.getElementById("btnGenExtra").style.display = "inline-flex";
      document.getElementById("studySubtes").innerHTML = `
        <option value="ALL">Semua 7 Subtes Resmi UTBK-SNBT</option>
        <option value="PU">PU — Penalaran Umum</option>
        <option value="PPU">PPU — Pengetahuan &amp; Pemahaman Umum</option>
        <option value="PBM">PBM — Pemahaman Bacaan &amp; Menulis</option>
        <option value="PK">PK — Pengetahuan Kuantitatif</option>
        <option value="LBI">LBI — Literasi dalam Bahasa Indonesia</option>
        <option value="LBE">LBE — Literasi dalam Bahasa Inggris</option>
        <option value="PM">PM — Penalaran Matematika</option>
      `;
    }

    document.getElementById("studySearch").value = "";
    document.getElementById("studyDiff").value = "ALL";
    this.applyStudyFilters(true);
    this.renderTryOutSetup();
    this.switchTab(initialTab);
  },

  switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    const target = document.getElementById("view-" + tabId);
    if (target) target.classList.add("active");
    if (tabId === "pengaturan") this.updateHomeCards();
    if (tabId === "referensi") {
      const refFilter = String(this.activeMode || "").startsWith("KED_") ? "KEDINASAN" : (this.activeMode || "ALL");
      this.renderReferences(refFilter);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  toggleTheme() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("platform_theme", isDark ? "dark" : "light");
    document.getElementById("themeBtn").textContent = isDark ? "☀️ Terang" : "🌙 Gelap";
  },

  togglePrintFocus() { document.body.classList.toggle("print-focus"); },

  changeFont(delta) {
    this.fontSize = Math.min(22, Math.max(13, this.fontSize + delta));
    document.documentElement.style.setProperty("--font-scale", this.fontSize + "px");
  },

  /* ==================== MODE BELAJAR (AUTO-RESET & CATATAN) ==================== */
  startStudyTimer() {
    if (this.studyTimerId) clearInterval(this.studyTimerId);
    this.studyTimerId = setInterval(() => {
      if (!this.studyPaused && this.activeMode) {
        this.studySeconds++;
        const el = document.getElementById("studyStopwatch");
        if (el) el.textContent = this.formatTime(this.studySeconds);
      }
    }, 1000);
  },

  toggleStudyTimer() {
    this.studyPaused = !this.studyPaused;
    document.getElementById("studyPauseBtn").textContent = this.studyPaused ? "▶️ Lanjut" : "⏸️ Jeda";
  },

  generateExtraQuestions() {
    const sub = document.getElementById("studySubtes").value;
    if (this.activeMode === "CPNS") {
      const targetSub = ["TWK", "TIU", "TKP", "BARU_2026"].includes(sub) ? sub : "TIU";
      const batch = QuestionGenerator.generateBySubtes(targetSub, 5, "CPNS").map(q => this.shuffleQuestionOptions(q));
      this.cpnsPool.unshift(...batch);
      if (targetSub !== "BARU_2026") document.getElementById("studySubtes").value = targetSub;
      this.applyStudyFilters();
    } else if (this.activeMode === "PPPK") {
      if (typeof window !== "undefined" && window.KedinasanParametricGen) {
        const batch = window.KedinasanParametricGen.generateByMode("PPPK", sub, 5);
        this.pppkPool = this.pppkPool || [];
        this.pppkPool.unshift(...batch);
        this.applyStudyFilters();
      }
    } else if (this.activeMode === "STAN") {
      const targetSub = ["TWK", "TIU", "TKP", "TPA", "TBI"].includes(sub) ? sub : "TIU";
      const batch = QuestionGenerator.generateBySubtes(targetSub, 5, "STAN").map(q => this.shuffleQuestionOptions(q));
      this.stanPool.unshift(...batch);
      document.getElementById("studySubtes").value = targetSub;
      this.applyStudyFilters();
    } else if (String(this.activeMode || "").startsWith("KED_")) {
      const pool = this.getCurrentPool();
      let batch = [];
      if (["TWK", "TIU", "TKP"].includes(sub) && typeof QuestionGenerator !== "undefined") {
        batch = QuestionGenerator.generateBySubtes(sub, 5, "STAN").map(q => this.shuffleQuestionOptions(q));
      } else if (typeof window !== "undefined" && window.KedinasanParametricGen) {
        batch = window.KedinasanParametricGen.generateByMode(this.activeMode, sub, 5);
      }
      if (batch.length && Array.isArray(pool)) {
        pool.unshift(...batch);
        this.applyStudyFilters();
      }
    } else if (this.activeMode === "SNBT") {
      const targetSub = ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].includes(sub) ? sub : "ALL";
      const batch = SnbtQuestionGenerator.generateBySubtes(targetSub, 5).map(q => this.shuffleQuestionOptions(q));
      this.snbtPool.unshift(...batch);
      this.applyStudyFilters();
    }
  },

  applyStudyFilters(keepSavedIdx = false) {
    const pool = this.getCurrentPool();
    const prog = this.getCurrentProgress();
    const kw = document.getElementById("studySearch").value.toLowerCase().trim();
    const sub = document.getElementById("studySubtes").value;
    const diff = document.getElementById("studyDiff").value;
    const setSize = document.getElementById("studySetSize").value;

    let list = pool.filter(q => {
      if (sub === "SKD" && !["TWK", "TIU", "TKP"].includes(q.subtes)) return false;
      if (sub === "BARU_2026" && !q.isBaru2026) return false;
      if (sub !== "ALL" && sub !== "SKD" && sub !== "BARU_2026" && q.subtes !== sub) return false;
      if (diff !== "ALL" && q.kesulitan !== diff) return false;
      if (kw) {
        const hay = `${q.subtes} ${q.aspek} ${q.topik} ${q.soal} ${q.pembahasan}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    // Smart Non-Repeating Queue: prioritaskan soal belum dijawab -> pernah salah -> sisanya
    if (prog && prog.answers && list.length > 1) {
      const unanswered = [];
      const wrongPrev = [];
      const mastered = [];
      for (const q of list) {
        const a = prog.answers[q.id];
        if (a === undefined) unanswered.push(q);
        else {
          const isOk = (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? q.skorOpsi[a] === 5 : a === q.kunci;
          if (!isOk) wrongPrev.push(q);
          else mastered.push(q);
        }
      }
      list = [...unanswered, ...wrongPrev, ...mastered];
    }

    if (setSize !== "ALL") {
      const n = parseInt(setSize, 10);
      if (!isNaN(n) && n > 0) list = list.slice(0, n);
    }

    this.studyFiltered = list;
    this.autoResetShownForSet = false;
    if (!keepSavedIdx || prog.index >= this.studyFiltered.length) prog.index = 0;
    this.updateStudyProgressUI();
    this.renderStudyQuestion();
  },

  startSubtesDrill(mode, subtes, opts) {
    const options = opts || {};
    const targetMode = mode || this.activeMode || "CPNS";
    this.selectMode(targetMode, "belajar");
    const subEl = document.getElementById("studySubtes");
    const searchEl = document.getElementById("studySearch");
    const diffEl = document.getElementById("studyDiff");
    const setEl = document.getElementById("studySetSize");
    if (diffEl) diffEl.value = "ALL";
    if (setEl) setEl.value = "ALL";
    if (searchEl) searchEl.value = options.keyword || "";
    if (subEl) {
      const hasOpt = Array.from(subEl.options).some(o => o.value === subtes);
      subEl.value = hasOpt ? subtes : "ALL";
    }
    this.applyStudyFilters(false);
    if (options.baru2026Only && Array.isArray(this.studyFiltered)) {
      const onlyNew = this.studyFiltered.filter(q => q && q.isBaru2026);
      if (onlyNew.length) {
        this.studyFiltered = onlyNew;
        const prog = this.getCurrentProgress();
        if (prog) prog.index = 0;
        this.updateStudyProgressUI();
        this.renderStudyQuestion();
      }
    }
    if (options.label && typeof this.showToast === "function") {
      this.showToast(`🎯 Menampilkan latihan: ${options.label} (${this.studyFiltered.length} soal)`);
    }
  },

  updateStudyProgressUI() {
    const prog = this.getCurrentProgress();
    const total = this.studyFiltered.length;
    const done = this.studyFiltered.filter(q => prog.answers[q.id] !== undefined).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("studyProgressText").textContent = `${done} / ${total} soal selesai (${pct}%)`;
    document.getElementById("studyProgressBar").style.width = `${pct}%`;
  },

  getConceptForQuestion(q) {
    if (this.activeMode === "SNBT") return SNBT_CONCEPT_MAP[q.subtes] || SNBT_CONCEPT_MAP["PU"];
    if (q.subtes === "TWK") return CONCEPT_LIBRARY[q.aspek] || CONCEPT_LIBRARY["Pilar Negara"];
    if (q.subtes === "TIU") {
      if (q.aspek.includes("Figural")) return CONCEPT_LIBRARY["TIU_FIGURAL"];
      if (q.aspek.includes("Numerik")) return CONCEPT_LIBRARY["TIU_NUMERIK"];
      return CONCEPT_LIBRARY["TIU_VERBAL"];
    }
    return CONCEPT_LIBRARY[q.subtes] || CONCEPT_LIBRARY["TKP"];
  },

  renderStudyQuestion() {
    const container = document.getElementById("studyContainer");
    if (!this.studyFiltered.length) {
      container.innerHTML = `<div class="stat-box">Tidak ada soal yang cocok dengan filter saat ini.</div>`;
      return;
    }
    const prog = this.getCurrentProgress();
    const q = this.studyFiltered[prog.index];
    const userChoice = prog.answers[q.id];
    const isAnswered = userChoice !== undefined;
    const tipOpen = !!this.studyShowTip[q.id];
    const letters = ["A", "B", "C", "D", "E"];

    const optionsHtml = q.opsi.map((opt, idx) => {
      let cls = "option-item";
      let tag = "";
      if (isAnswered) {
        if (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) {
          const pts = q.skorOpsi[idx];
          if (pts === 5) cls += " correct";
          else if (idx === userChoice) cls += " selected";
          tag = `<span class="badge" style="margin-left:auto; background:#e2e8f0; color:#0f172a;">Poin: ${pts}</span>`;
        } else {
          if (idx === q.kunci) cls += " correct";
          else if (idx === userChoice) cls += " wrong";
        }
      }
      return `<button type="button" class="${cls}" onclick="app.answerStudyQuestion('${q.id}', ${idx})"><span class="option-letter">${letters[idx]}</span><span style="flex:1;">${this.escapeHtml(opt)}</span>${tag}</button>`;
    }).join("");

    let notebookHtml = "";
    if (isAnswered) {
      const concept = this.getConceptForQuestion(q);
      const isRight = q.subtes === "TKP" && Array.isArray(q.skorOpsi) ? q.skorOpsi[userChoice] === 5 : userChoice === q.kunci;
      const statusHtml = q.subtes === "TKP" && Array.isArray(q.skorOpsi)
        ? `<strong style="color:${isRight ? "var(--success)" : "var(--warning)"};">Skor Anda: +${q.skorOpsi[userChoice]}/5</strong> (Opsi optimal poin 5: <strong>${letters[q.kunci]}</strong>)`
        : (isRight
            ? `<strong style="color:var(--success);">✅ Jawaban Anda Benar!</strong>`
            : `<strong style="color:var(--danger);">❌ Belum Tepat.</strong> Kunci benar: <strong>Opsi ${letters[q.kunci]}</strong>.`);

      const notePlain = `=== CATATAN BELAJAR (${this.activeMode}) ===\nSubtes: ${q.subtes} — ${q.topik}\n1. KONSEP/RUMUS INTI: ${concept.dasar}\n2. LANGKAH & PEMBAHASAN: Opsi ${letters[q.kunci]} (${q.opsi[q.kunci]}). ${q.pembahasan}\n3. POIN RINGKAS SIAP CATAT: ${q.tips || concept.catatan} | ${concept.catatan}\nSumber: ${q.sumberReferensi || "Referensi Resmi"}`;

      notebookHtml = `
        <div class="notebook-box">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
            <strong style="font-size:1.04rem; color:var(--warning);">📖 Materi &amp; Bahan Catatan Buku</strong>
            <div style="display:flex; gap:6px;" class="no-print">
              <button class="btn btn-sm" onclick="app.copyRawText(decodeURIComponent('${encodeURIComponent(notePlain)}'))">📋 Salin Catatan</button>
              <button class="btn btn-sm" onclick="window.print()">🖨️ Cetak</button>
            </div>
          </div>
          <div style="margin-top:6px;">${statusHtml}</div>
          <div class="notebook-section"><strong>1. Konsep / Rumus Inti:</strong><div style="margin-top:4px; font-size:0.93rem;">${this.escapeHtml(concept.dasar)}</div></div>
          <div class="notebook-section"><strong>2. Langkah Pengerjaan Sistematis:</strong><div style="margin-top:4px; font-size:0.93rem;">${this.escapeHtml(q.pembahasan)}</div></div>
          <div class="notebook-section"><strong>3. Analisis Mengapa Opsi Lain Salah / Pengecoh:</strong><div style="margin-top:4px; font-size:0.92rem; color:var(--text-muted);">${q.subtes === "TKP" ? "Opsi bernilai 1–4 umumnya kurang proaktif, melempar tanggung jawab, atau melanggar SOP/etika ASN." : `Opsi selain ${letters[q.kunci]} menyimpang dari premis teks, rumus inti, atau kaidah baku yang berlaku pada soal ini.`}</div></div>
          <div class="notebook-section" style="border-left:4px solid var(--primary);"><strong>4. ✍️ Poin Ringkas Siap Catat:</strong><ul style="margin:6px 0 0 18px; font-size:0.92rem;"><li><strong>Trik Cepat:</strong> ${this.escapeHtml(q.tips || concept.catatan)}</li><li><strong>Aturan Emas:</strong> ${this.escapeHtml(concept.catatan)}</li><li><strong>Sumber:</strong> ${this.escapeHtml(q.sumberReferensi || "Referensi Resmi")}</li></ul></div>
        </div>
      `;
    }

    container.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; background:var(--surface-alt); padding:10px 14px; border-radius:10px; border:1px solid var(--border);">
        <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
          <strong>Soal ${prog.index + 1} / ${this.studyFiltered.length}</strong>
          <span class="badge badge-${q.subtes.toLowerCase()}">${q.subtes}</span>
          <span class="badge badge-${q.kesulitan.toLowerCase()}">${q.kesulitan}</span>
          ${q.isGenerated ? `<span class="badge badge-custom">⚡ Generator</span>` : ""}
          <span style="font-size:0.84rem; color:var(--text-muted);">${this.escapeHtml(q.topik)}</span>
        </div>
        <button class="btn btn-sm" onclick="app.studyShowTip['${q.id}']=!app.studyShowTip['${q.id}']; app.renderStudyQuestion()">${tipOpen ? "🙈 Sembunyikan Trik" : "💡 Trik Cepat"}</button>
      </div>
      <div class="question-text">${this.escapeHtml(q.soal)}</div>
      ${this.renderQuestionVisual(q)}
      ${tipOpen ? `<div class="tips-box"><strong>💡 Trik Cepat:</strong> ${this.escapeHtml(q.tips)}</div>` : ""}
      <div class="options-list">${optionsHtml}</div>
      ${notebookHtml}
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px; flex-wrap:wrap; gap:8px;">
        <button class="btn" ${prog.index === 0 ? "disabled" : ""} onclick="app.navStudy(-1)">⬅️ Sebelumnya</button>
        <button class="btn btn-sm" onclick="delete app.getCurrentProgress().answers['${q.id}']; app.saveModeProgress(); app.updateStudyProgressUI(); app.renderStudyQuestion()">🔄 Ulangi Soal Ini</button>
        <button class="btn btn-primary" ${prog.index >= this.studyFiltered.length - 1 ? "disabled" : ""} onclick="app.navStudy(1)">Selanjutnya ➡️</button>
      </div>
    `;
  },

  answerStudyQuestion(qId, optIdx) {
    const prog = this.getCurrentProgress();
    prog.answers[qId] = optIdx;
    this.saveModeProgress();
    this.updateStudyProgressUI();
    this.renderStudyQuestion();
    this.checkAutoReset();
  },

  checkAutoReset() {
    const prog = this.getCurrentProgress();
    if (!this.studyFiltered.length || this.autoResetShownForSet) return;
    if (!this.studyFiltered.every(q => prog.answers[q.id] !== undefined)) return;

    this.autoResetShownForSet = true;
    let optimal = 0;
    this.studyFiltered.forEach(q => {
      const a = prog.answers[q.id];
      const ok = q.subtes === "TKP" && Array.isArray(q.skorOpsi) ? q.skorOpsi[a] === 5 : a === q.kunci;
      if (ok) optimal++;
    });
    const pct = Math.round((optimal / this.studyFiltered.length) * 100);

    // Auto-reset progres set ini kembali ke 0
    this.studyFiltered.forEach(q => delete prog.answers[q.id]);
    prog.index = 0;
    this.saveModeProgress();

    document.getElementById("autoResetBody").innerHTML = `
      <div class="grid-2" style="margin-bottom:12px;">
        <div class="stat-box"><div class="label">Jawaban Optimal</div><div class="val">${optimal} / ${this.studyFiltered.length}</div></div>
        <div class="stat-box"><div class="label">Akurasi Set</div><div class="val">${pct}%</div></div>
      </div>
      <div class="explanation-box" style="margin-top:0;">
        <strong>Auto-Reset Berhasil!</strong> Progres set latihan ini otomatis dikembalikan ke <strong>0 (Soal Nomor 1)</strong> agar kamu bisa langsung mengulang sampai benar-benar paham dan hafal.
      </div>
    `;
    document.getElementById("autoResetModal").classList.add("open");
  },

  closeAutoResetModal(loadFresh) {
    document.getElementById("autoResetModal").classList.remove("open");
    if (this.activeMode === "CPNS") {
      this.cpnsPool = this.shuffleArray(this.cpnsPool).map(q => this.shuffleQuestionOptions(q));
      if (loadFresh) this.cpnsPool.unshift(...QuestionGenerator.generateBySubtes("BARU_2026", 5, "CPNS").map(q => this.shuffleQuestionOptions(q)));
    } else if (this.activeMode === "PPPK") {
      this.pppkPool = this.shuffleArray(this.pppkPool).map(q => this.shuffleQuestionOptions(q));
      if (loadFresh && typeof window !== "undefined" && window.KedinasanParametricGen) {
        this.pppkPool.unshift(...window.KedinasanParametricGen.generateByMode("PPPK", "ALL", 5));
      }
    } else if (this.activeMode === "STAN") {
      this.stanPool = this.shuffleArray(this.stanPool).map(q => this.shuffleQuestionOptions(q));
      if (loadFresh) this.stanPool.unshift(...QuestionGenerator.generateBatch(5).map(q => this.shuffleQuestionOptions(q)));
    } else if (String(this.activeMode || "").startsWith("KED_")) {
      const pool = this.getCurrentPool();
      if (Array.isArray(pool)) {
        const shuffled = this.shuffleArray(pool).map(q => this.shuffleQuestionOptions(q));
        pool.splice(0, pool.length, ...shuffled);
        if (loadFresh && typeof window !== "undefined" && window.KedinasanParametricGen) {
          pool.unshift(...window.KedinasanParametricGen.generateByMode(this.activeMode, "ALL", 5));
        }
      }
    } else {
      this.snbtPool = this.shuffleArray(this.snbtPool).map(q => this.shuffleQuestionOptions(q));
      if (loadFresh) this.snbtPool.unshift(...SnbtQuestionGenerator.generateBySubtes("ALL", 7).map(q => this.shuffleQuestionOptions(q)));
    }
    this.autoResetShownForSet = false;
    this.applyStudyFilters();
  },

  resetStudyProgress(ask = true) {
    if (ask && !confirm("Reset progres Mode Belajar untuk mode aktif kembali ke 0 (Soal Nomor 1)?")) return;
    const prog = this.getCurrentProgress();
    prog.answers = {};
    prog.index = 0;
    this.saveModeProgress();
    this.applyStudyFilters();
  },

  navStudy(step) {
    const prog = this.getCurrentProgress();
    const next = prog.index + step;
    if (next >= 0 && next < this.studyFiltered.length) {
      prog.index = next;
      this.saveModeProgress();
      this.renderStudyQuestion();
    }
  },

  /* ==================== PERPUSTAKAAN STAN & SNBT ==================== */
  jumpTo(id, btn) {
    btn.parentElement.querySelectorAll(".subnav-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  },

  renderStanLibrary() {
    const pasalChoices = ["Pasal 23A", "Pasal 23 ayat (3)", "Pasal 23E ayat (2)", "Pasal 24C ayat (1)", "Pasal 27 ayat (3)", "Pasal 36"];
    document.getElementById("lks1Container").innerHTML = LKS1_ITEMS.map((it, i) => `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; padding:8px 0; border-bottom:1px solid var(--border);">
        <div style="flex:1; min-width:220px; font-size:0.9rem;"><strong>${i+1}.</strong> ${this.escapeHtml(it.q)}</div>
        <div style="min-width:180px;"><select id="lks1_sel_${i}"><option value="">-- Pilih Pasal --</option>${pasalChoices.map(p => `<option value="${p}">${p}</option>`).join("")}</select><div id="lks1_fb_${i}" style="font-size:0.8rem;"></div></div>
      </div>`).join("");

    document.getElementById("lks2Container").innerHTML = LKS2_ITEMS.map((it, i) => `
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding:8px 0; border-bottom:1px solid var(--border);">
        <span class="badge badge-${it.level === 'HOTS' ? 'sulit' : it.level.toLowerCase()}">${it.level}</span>
        <strong style="min-width:210px; font-family:monospace;">${it.prompt}</strong>
        <input type="text" id="lks2_inp_${i}" style="width:100px;" placeholder="Isi..." />
        <div id="lks2_fb_${i}" style="flex:1; font-size:0.84rem;"></div>
      </div>`).join("");

    document.getElementById("lks3Container").innerHTML = LKS3_ITEMS.map((it, idx) => `
      <div style="padding:12px; border:1px solid var(--border); border-radius:10px; margin-bottom:10px; background:var(--surface-alt);">
        <span class="badge badge-tkp">${it.aspek}</span>
        <div style="font-weight:600; margin:6px 0 8px; font-size:0.92rem;">${this.escapeHtml(it.kasus)}</div>
        ${it.opsi.map((o, j) => `<button type="button" class="option-item" style="padding:8px 11px; font-size:0.88rem; margin-bottom:6px; width:100%;" onclick="app.revealLks3(${idx},${j})"><span class="option-letter">${["A","B","C"][j]}</span><span>${this.escapeHtml(o.text)}</span></button>`).join("")}
        <div id="lks3_fb_${idx}"></div>
      </div>`).join("");

    document.getElementById("bedahPasalContainer").innerHTML = BEDAH_PASAL_DATA.map(p => `
      <div class="pasal-card">
        <strong style="color:var(--primary);">⚖️ ${this.escapeHtml(p.pasal)}</strong>
        <div class="pasal-quote">"${this.escapeHtml(p.bunyi)}"</div>
        <ul style="margin:0 0 0 18px; font-size:0.9rem;">
          <li><strong>Arti Sehari-hari:</strong> ${this.escapeHtml(p.arti)}</li>
          <li><strong>Latar Belakang:</strong> ${this.escapeHtml(p.latar)}</li>
          <li><strong>Contoh Soal:</strong> ${this.escapeHtml(p.contoh)}</li>
        </ul>
      </div>`).join("");

    document.getElementById("videoGridStan").innerHTML = VIDEO_RESOURCES.map(v => this.buildVideoCard(v)).join("");
  },

  renderSnbtLibrary() {
    document.getElementById("snbtLks1").innerHTML = SNBT_LKS1_ITEMS.map((it, i) => `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; padding:8px 0; border-bottom:1px solid var(--border);">
        <div style="flex:1; min-width:220px; font-size:0.9rem;"><strong>${i+1}.</strong> ${this.escapeHtml(it.q)}</div>
        <div style="min-width:210px;"><select id="snbt_lks1_${i}"><option value="">-- Pilih Jawaban --</option>${it.opts.map(o => `<option value="${o}">${o}</option>`).join("")}</select><div id="snbt_lks1_fb_${i}" style="font-size:0.8rem;"></div></div>
      </div>`).join("");

    document.getElementById("snbtLks2").innerHTML = SNBT_LKS2_ITEMS.map((it, i) => `
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding:8px 0; border-bottom:1px solid var(--border);">
        <span class="badge badge-pm">${it.label}</span>
        <div style="flex:1; min-width:220px; font-size:0.9rem;">${it.prompt}</div>
        <input type="text" id="snbt_lks2_${i}" style="width:95px;" placeholder="Angka..." />
        <div id="snbt_lks2_fb_${i}" style="width:100%; font-size:0.84rem;"></div>
      </div>`).join("");

    document.getElementById("snbtKonsepGrid").innerHTML = SNBT_CONCEPT_CARDS.map(c => `
      <div class="card" style="margin-bottom:0;">
        <span class="badge ${c.badge}">${c.sub}</span>
        <h4 style="margin:8px 0 6px;">${c.title}</h4>
        <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">${c.desc}</p>
      </div>`).join("");

    document.getElementById("videoGridSnbt").innerHTML = SNBT_VIDEOS.map(v => this.buildVideoCard(v)).join("");
  },

  buildVideoCard(v) {
    return `
      <div class="video-card">
        <div class="video-frame-wrap">
          <iframe src="about:blank" srcdoc="<style>body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;font-family:sans-serif;text-align:center;padding:14px;box-sizing:border-box;} .p{background:#f59e0b;color:#0f172a;font-weight:800;padding:3px 9px;border-radius:999px;font-size:11px;margin-bottom:8px;} h4{margin:0 0 6px;font-size:13px;} small{color:#cbd5e1;font-size:11px;}</style><span class='p'>VIDEO ${v.subtes}</span><h4>${v.judul.replace(/"/g,'&quot;')}</h4><small>Channel: ${v.channel}</small>" allowfullscreen></iframe>
        </div>
        <div class="video-meta">
          <div>
            <span class="badge badge-${v.subtes.toLowerCase() === 'info' ? 'twk' : v.subtes.toLowerCase()}">${v.subtes}</span>
            <div style="font-weight:700; font-size:0.91rem; margin-top:5px;">${this.escapeHtml(v.judul)}</div>
            <div style="font-size:0.82rem; color:var(--text-muted); margin-top:4px;">
              <strong>Channel:</strong> ${this.escapeHtml(v.channel)}<br/>
              <a href="${v.channelUrl}" target="_blank" rel="noopener" style="color:var(--primary); text-decoration:underline;">${v.channelUrl}</a>
            </div>
          </div>
          <a href="${v.searchUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="justify-content:center;">▶️ Buka di YouTube</a>
        </div>
      </div>`;
  },

  checkLks1() {
    let ok = 0;
    LKS1_ITEMS.forEach((it, i) => {
      const v = document.getElementById(`lks1_sel_${i}`).value;
      const fb = document.getElementById(`lks1_fb_${i}`);
      if (v === it.ans) { ok++; fb.innerHTML = `<span style="color:var(--success);font-weight:700;">✅ Benar</span>`; }
      else fb.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ Kunci: ${it.ans}</span>`;
    });
    document.getElementById("lks1Result").textContent = `Skor: ${ok} / ${LKS1_ITEMS.length}`;
  },
  checkLks2() {
    let ok = 0;
    LKS2_ITEMS.forEach((it, i) => {
      const v = document.getElementById(`lks2_inp_${i}`).value.trim();
      const fb = document.getElementById(`lks2_fb_${i}`);
      if (v === it.ans) { ok++; fb.innerHTML = `<span style="color:var(--success);font-weight:700;">✅ Tepat!</span> ${it.explain}`; }
      else fb.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ Kunci: ${it.ans}.</span> ${it.explain}`;
    });
    document.getElementById("lks2Result").textContent = `Skor: ${ok} / ${LKS2_ITEMS.length}`;
  },
  revealLks3(ci, oi) {
    const it = LKS3_ITEMS[ci];
    const ch = it.opsi[oi];
    const best = it.opsi.find(o => o.skor === 5);
    document.getElementById(`lks3_fb_${ci}`).innerHTML = `<div class="explanation-box" style="margin-top:4px;padding:9px 12px;"><strong>Pilihanmu:</strong> ${ch.ket}${ch.skor !== 5 ? `<br/><strong>Kunci Skor 5:</strong> ${best.ket}` : ""}</div>`;
  },
  checkSnbtLks1() {
    let ok = 0;
    SNBT_LKS1_ITEMS.forEach((it, i) => {
      const v = document.getElementById(`snbt_lks1_${i}`).value;
      const fb = document.getElementById(`snbt_lks1_fb_${i}`);
      if (v === it.ans) { ok++; fb.innerHTML = `<span style="color:var(--success);font-weight:700;">✅ Baku!</span>`; }
      else fb.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ Kunci: ${it.ans}</span>`;
    });
    document.getElementById("snbtLks1Res").textContent = `Skor: ${ok} / ${SNBT_LKS1_ITEMS.length}`;
  },
  checkSnbtLks2() {
    let ok = 0;
    SNBT_LKS2_ITEMS.forEach((it, i) => {
      const v = document.getElementById(`snbt_lks2_${i}`).value.trim().replace(",", ".");
      const fb = document.getElementById(`snbt_lks2_fb_${i}`);
      if (v === it.ans) { ok++; fb.innerHTML = `<span style="color:var(--success);font-weight:700;">✅ Benar!</span> ${it.exp}`; }
      else fb.innerHTML = `<span style="color:var(--danger);font-weight:700;">❌ Kunci: ${it.ans}.</span> ${it.exp}`;
    });
    document.getElementById("snbtLks2Res").textContent = `Skor: ${ok} / ${SNBT_LKS2_ITEMS.length}`;
  },

  loadCustomYoutube(inpId, wrapId, frameId) {
    const raw = document.getElementById(inpId).value.trim();
    const m = raw.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (!m) { alert("Link YouTube tidak valid."); return; }
    document.getElementById(frameId).src = `https://www.youtube-nocookie.com/embed/${m[1]}`;
    document.getElementById(wrapId).style.display = "block";
  },

  /* ==================== MODE TRY-OUT (STAN & SNBT) ==================== */
  renderTryOutSetup() {
    document.getElementById("tryoutActive").style.display = "none";
    document.getElementById("tryoutResult").style.display = "none";
    const setup = document.getElementById("tryoutSetup");
    setup.style.display = "block";

    if (this.activeMode === "STAN") {
      setup.innerHTML = `
        <div class="card-header"><h2 class="card-title">⏱️ Simulasi Try-Out SPMB PKN STAN (110 Soal SKD CAT BKN)</h2></div>
        <p style="margin-top:0; font-size:0.93rem;">Tanpa tips dan pembahasan selama ujian. Di akhir ujian langsung tampil evaluasi Passing Grade SKD (TWK, TIU, TKP).</p>
        <div class="grid-3" style="margin-bottom:14px;">
          <div><label class="field-label">Nama Peserta</label><input type="text" id="toParticipant" value="Pejuang PKN STAN" /></div>
          <div><label class="field-label">Jalur Pendaftaran</label><select id="toTrack"><option value="REGULER">Reguler/Pembibitan (TWK≥65, TIU≥80, TKP≥156)</option><option value="AFIRMASI">Afirmasi (Total≥281 &amp; TIU≥55)</option></select></div>
          <div><label class="field-label">Durasi</label><select id="toDuration"><option value="90" selected>90 Menit (Speed Drill)</option><option value="100">100 Menit (Standar CAT BKN)</option></select></div>
        </div>
        <button class="btn btn-primary" onclick="app.startTryOut()">🚀 Mulai Try-Out SKD (110 Soal)</button>
      `;
    } else {
      setup.innerHTML = `
        <div class="card-header"><h2 class="card-title">⏱️ Simulasi Try-Out UTBK-SNBT (Paket Penuh / Per Subtes)</h2></div>
        <p style="margin-top:0; font-size:0.93rem;">Pilih simulasi Paket Penuh 7 Subtes (49 soal, 60 menit) atau fokus 1 subtes tertentu (7 soal, 12 menit) dengan laporan akurasi &amp; kelemahan per subtes.</p>
        <div class="grid-2" style="margin-bottom:14px;">
          <div><label class="field-label">Nama Peserta</label><input type="text" id="toParticipant" value="Pejuang UTBK-SNBT" /></div>
          <div><label class="field-label">Paket Simulasi SNBT</label>
            <select id="toSnbtScope">
              <option value="ALL">Paket Penuh 7 Subtes Resmi (49 Soal — 60 Menit)</option>
              <option value="PU">Subtes PU — Penalaran Umum (7 Soal — 12 Menit)</option>
              <option value="PPU">Subtes PPU — Pengetahuan &amp; Pemahaman Umum (7 Soal — 12 Menit)</option>
              <option value="PBM">Subtes PBM — Pemahaman Bacaan &amp; Menulis (7 Soal — 12 Menit)</option>
              <option value="PK">Subtes PK — Pengetahuan Kuantitatif (7 Soal — 12 Menit)</option>
              <option value="LBI">Subtes LBI — Literasi Bahasa Indonesia (7 Soal — 12 Menit)</option>
              <option value="LBE">Subtes LBE — Literasi Bahasa Inggris (7 Soal — 12 Menit)</option>
              <option value="PM">Subtes PM — Penalaran Matematika (7 Soal — 12 Menit)</option>
            </select>
          </div>
        </div>
        <button class="btn btn-primary" style="background:#0891b2; border-color:#0891b2;" onclick="app.startTryOut()">🚀 Mulai Try-Out UTBK-SNBT</button>
      `;
    }
  },

  startTryOut() {
    const participant = document.getElementById("toParticipant").value.trim() || "Peserta";
    let questions = [];
    let durationMin = 90;
    let track = "REGULER";

    if (this.activeMode === "STAN") {
      track = document.getElementById("toTrack").value;
      durationMin = parseInt(document.getElementById("toDuration").value, 10) || 90;
      // Selalu suntikkan soal baru hasil generator ke dalam pool Try-Out agar komposisi setiap Try-Out segar & berbeda
      const freshTwk = QuestionGenerator.generateBySubtes("TWK", 8);
      const freshTiu = QuestionGenerator.generateBySubtes("TIU", 15);
      const freshTkp = QuestionGenerator.generateBySubtes("TKP", 10);
      const pickN = (pool, n) => this.shuffleArray(pool).slice(0, n).map(q => this.shuffleQuestionOptions(q));
      questions = [
        ...pickN([...freshTwk, ...STATIC_QUESTIONS.filter(q => q.subtes === "TWK")], 30),
        ...pickN([...freshTiu, ...STATIC_QUESTIONS.filter(q => q.subtes === "TIU")], 35),
        ...pickN([...freshTkp, ...STATIC_QUESTIONS.filter(q => q.subtes === "TKP")], 45)
      ];
    } else {
      const scope = document.getElementById("toSnbtScope").value;
      track = scope === "ALL" ? "SNBT Paket Penuh" : "SNBT Subtes " + scope;
      durationMin = scope === "ALL" ? 60 : 12;
      const src = scope === "ALL" ? SNBT_QUESTIONS : SNBT_QUESTIONS.filter(q => q.subtes === scope);
      // Suntikkan soal baru hasil SnbtQuestionGenerator di setiap Try-Out SNBT agar soal selalu berbeda
      const freshSnbt = scope === "ALL"
        ? SnbtQuestionGenerator.generateBySubtes("ALL", 14)
        : SnbtQuestionGenerator.generateBySubtes(scope, 4);
      const combinedSnbt = this.shuffleArray([...freshSnbt, ...src]).slice(0, src.length);
      questions = combinedSnbt.map(q => this.shuffleQuestionOptions(q));
    }

    this.toState = {
      mode: this.activeMode, participant, track, durationMin,
      remainingSec: durationMin * 60, questions, answers: {}, doubts: {}, currentIdx: 0, finished: false
    };

    document.getElementById("tryoutSetup").style.display = "none";
    document.getElementById("tryoutResult").style.display = "none";
    document.getElementById("tryoutActive").style.display = "block";
    document.getElementById("catParticipantLabel").textContent = participant;
    document.getElementById("catTrackLabel").textContent = track;
    document.getElementById("catTotalCount").textContent = questions.length;

    this.renderCatNumGrid();
    this.renderCatQuestion();
    this.startTryOutTimer();
  },

  startTryOutTimer() {
    if (this.toTimerId) clearInterval(this.toTimerId);
    const tick = () => {
      const el = document.getElementById("catTimer");
      el.textContent = this.formatTime(this.toState.remainingSec);
      el.classList.remove("warn", "danger");
      if (this.toState.remainingSec <= 300) el.classList.add("danger");
      else if (this.toState.remainingSec <= 900) el.classList.add("warn");
    };
    tick();
    this.toTimerId = setInterval(() => {
      if (!this.toState || this.toState.finished) { clearInterval(this.toTimerId); return; }
      this.toState.remainingSec--;
      tick();
      if (this.toState.remainingSec <= 0) { clearInterval(this.toTimerId); alert("Waktu habis! Jawaban dikumpulkan otomatis."); this.finishTryOut(); }
    }, 1000);
  },

  renderCatNumGrid() {
    const st = this.toState;
    let ans = 0, dbt = 0;
    document.getElementById("catNumGrid").innerHTML = st.questions.map((_, i) => {
      const a = st.answers[i] !== undefined, d = !!st.doubts[i];
      if (a) ans++; if (d) dbt++;
      let c = "num-btn" + (d ? " doubt" : a ? " answered" : "") + (i === st.currentIdx ? " active" : "");
      return `<button type="button" class="${c}" onclick="app.goToCatQuestion(${i})">${i+1}</button>`;
    }).join("");
    document.getElementById("catAnsweredCount").textContent = ans;
    document.getElementById("catDoubtCount").textContent = dbt;
  },

  renderCatQuestion() {
    const st = this.toState, i = st.currentIdx, q = st.questions[i], sel = st.answers[i], letters = ["A","B","C","D","E"];
    document.getElementById("catQuestionCard").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:10px; border-bottom:1px solid var(--border);">
        <div><strong>Soal ${i+1} / ${st.questions.length}</strong> <span class="badge badge-${q.subtes.toLowerCase()}" style="margin-left:6px;">${q.subtes}</span></div>
        <span style="font-size:0.82rem; color:var(--text-muted);">Shortcut: A–E / Panah</span>
      </div>
      <div class="question-text">${this.escapeHtml(q.soal)}</div>
      ${this.renderQuestionVisual(q)}
      <div class="options-list">
        ${q.opsi.map((o, oi) => `<button type="button" class="option-item ${sel === oi ? 'selected' : ''}" onclick="app.selectCatOption(${oi})"><span class="option-letter">${letters[oi]}</span><span style="flex:1;">${this.escapeHtml(o)}</span></button>`).join("")}
      </div>
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-top:18px; padding-top:12px; border-top:1px solid var(--border);">
        <div style="display:flex; gap:6px;">
          <button class="btn" ${i===0?"disabled":""} onclick="app.goToCatQuestion(${i-1})">⬅️ Sebelumnya</button>
          <button class="btn btn-warning" onclick="app.toState.doubts[${i}]=!app.toState.doubts[${i}]; app.renderCatQuestion(); app.renderCatNumGrid()">🟨 Ragu</button>
        </div>
        <button class="btn btn-primary" onclick="app.saveAndNextCat()">Simpan &amp; Lanjut ➡️</button>
      </div>
    `;
  },

  selectCatOption(oi) { this.toState.answers[this.toState.currentIdx] = oi; this.renderCatQuestion(); this.renderCatNumGrid(); },
  goToCatQuestion(i) { if (i >= 0 && i < this.toState.questions.length) { this.toState.currentIdx = i; this.renderCatQuestion(); this.renderCatNumGrid(); } },
  saveAndNextCat() { if (this.toState.currentIdx < this.toState.questions.length - 1) this.goToCatQuestion(this.toState.currentIdx + 1); else this.confirmFinishTryOut(); },
  confirmFinishTryOut() { if (confirm("Akhiri simulasi Try-Out sekarang dan lihat hasil?")) this.finishTryOut(); },

  finishTryOut() {
    clearInterval(this.toTimerId);
    const st = this.toState;
    st.finished = true;
    document.getElementById("tryoutActive").style.display = "none";
    const resDiv = document.getElementById("tryoutResult");
    resDiv.style.display = "block";
    const letters = ["A","B","C","D","E"];

    const subStats = {};
    let totalCorrect = 0, twk = 0, tiu = 0, tkp = 0;

    st.questions.forEach((q, i) => {
      const a = st.answers[i];
      if (!subStats[q.subtes]) subStats[q.subtes] = { right: 0, total: 0, pts: 0 };
      subStats[q.subtes].total++;
      let pts = 0;
      if (a !== undefined) {
        if (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) { pts = q.skorOpsi[a] || 0; if (pts === 5) subStats[q.subtes].right++; }
        else if (a === q.kunci) { pts = 5; subStats[q.subtes].right++; totalCorrect++; }
      }
      subStats[q.subtes].pts += pts;
      if (q.subtes === "TWK") twk += pts;
      else if (q.subtes === "TIU") tiu += pts;
      else if (q.subtes === "TKP") tkp += pts;
    });

    let summaryBanner = "";
    if (st.mode === "STAN") {
      const total = twk + tiu + tkp;
      const passed = st.track === "REGULER" ? (twk >= 65 && tiu >= 80 && tkp >= 166) : (total >= 281 && tiu >= 55);
      this.progressStan.history.unshift({ date: new Date().toLocaleString("id-ID"), total, passed });
      this.saveModeProgress();
      summaryBanner = `
        <div style="padding:14px; border-radius:10px; margin-bottom:14px; background:${passed?"var(--success-soft)":"var(--danger-soft)"}; border-left:5px solid ${passed?"var(--success)":"var(--danger)"};">
          <strong style="font-size:1.1rem; color:${passed?"var(--success)":"var(--danger)"};">${passed ? "🎉 LULUS PASSING GRADE SKD!" : "⚠️ BELUM LULUS PASSING GRADE — TERUS BERLATIH!"}</strong>
        </div>
        <div class="grid-4" style="margin-bottom:16px;">
          <div class="stat-box"><div class="label">TWK (PG 65)</div><div class="val">${twk}</div></div>
          <div class="stat-box"><div class="label">TIU (PG 80)</div><div class="val">${tiu}</div></div>
          <div class="stat-box"><div class="label">TKP (PG 166)</div><div class="val">${tkp}</div></div>
          <div class="stat-box"><div class="label">Total SKD</div><div class="val">${total} / 550</div></div>
        </div>`;
    } else {
      const acc = Math.round((totalCorrect / st.questions.length) * 100);
      const estIrt = Math.round(300 + (acc / 100) * 550);
      this.progressSnbt.history.unshift({ date: new Date().toLocaleString("id-ID"), acc, estIrt });
      this.saveModeProgress();
      summaryBanner = `
        <div class="grid-3" style="margin-bottom:16px;">
          <div class="stat-box"><div class="label">Jawaban Benar</div><div class="val">${totalCorrect} / ${st.questions.length}</div></div>
          <div class="stat-box"><div class="label">Akurasi Total</div><div class="val">${acc}%</div></div>
          <div class="stat-box"><div class="label">Estimasi Skor UTBK</div><div class="val">${estIrt}</div></div>
        </div>`;
    }

    const barsHtml = Object.entries(subStats).map(([s, d]) => {
      const pct = Math.round((d.right / d.total) * 100);
      return `<div style="margin-bottom:8px;"><div style="display:flex;justify-content:space-between;font-size:0.86rem;"><strong>${s}</strong><span>${d.right}/${d.total} (${pct}%)</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div></div>`;
    }).join("");

    const reviewHtml = st.questions.map((q, i) => {
      const a = st.answers[i];
      const ok = q.subtes === "TKP" && Array.isArray(q.skorOpsi) ? q.skorOpsi[a] === 5 : a === q.kunci;
      return `
        <details class="materi-acc" ${!ok?"open":""}>
          <summary><span>No. ${i+1} [${q.subtes}] — ${this.escapeHtml(q.topik)}</span><span class="badge ${ok?'badge-mudah':'badge-sulit'}">${ok ? "Optimal" : "Perlu Review"}</span></summary>
          <div class="materi-body">
            <div>${this.escapeHtml(q.soal)}</div>
            <div style="margin-top:6px;">Jawabanmu: <strong>${a !== undefined ? letters[a] + ". " + this.escapeHtml(q.opsi[a]) : "Kosong"}</strong></div>
            <div>Kunci Optimal: <strong>${letters[q.kunci]}. ${this.escapeHtml(q.opsi[q.kunci])}</strong></div>
            <div class="explanation-box"><strong>Pembahasan:</strong> ${this.escapeHtml(q.pembahasan)}</div>
          </div>
        </details>`;
    }).join("");

    resDiv.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">📋 Laporan Hasil Try-Out (${this.escapeHtml(st.track)})</h2>
          <div class="no-print" style="display:flex; gap:8px;">
            <button class="btn btn-sm" onclick="app.switchTab('referensi')">📖 Daftar Pustaka</button>
            <button class="btn btn-sm" onclick="window.print()">🖨️ Cetak</button>
            <button class="btn btn-primary btn-sm" onclick="app.renderTryOutSetup()">🔄 Try-Out Baru</button>
          </div>
        </div>
        ${summaryBanner}
        <h4>Akurasi per Subtes</h4>
        ${barsHtml}
      </div>
      <div class="card"><h3 class="card-title" style="margin-bottom:12px;">🔍 Pembahasan Lengkap</h3>${reviewHtml}</div>
    `;
  },

  /* ==================== DAFTAR PUSTAKA (28 REFERENSI) ==================== */
  renderReferences(filterMode) {
    ["ALL", "SNBT", "STAN"].forEach(m => {
      const b = document.getElementById("refTab" + m);
      if (b) b.classList.toggle("active", m === filterMode);
    });
    const list = VERIFIED_REFERENCES.filter(r => filterMode === "ALL" || r.mode === filterMode);
    const katColor = (k) => k.includes("Jurnal") ? "background:#dbeafe;color:#1e40af;" : k.includes("Regulasi") ? "background:#dcfce7;color:#166534;" : "background:#fef3c7;color:#92400e;";
    document.getElementById("referencesContainer").innerHTML = list.map(r => `
      <div style="display:flex; gap:12px; padding:12px; border:1px solid var(--border); border-radius:10px; margin-bottom:10px; background:var(--surface-alt);">
        <div style="min-width:34px; height:34px; border-radius:8px; background:var(--primary); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.9rem; flex-shrink:0;">${r.no}</div>
        <div style="flex:1;">
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:5px;">
            <span class="badge" style="${r.mode === 'SNBT' ? 'background:#cffafe;color:#155e75;' : 'background:#e0e7ff;color:#3730a3;'}">${r.mode === 'SNBT' ? '🎓 UTBK-SNBT' : '🏛️ SPMB PKN STAN'}</span>
            <span class="badge" style="${katColor(r.kat)}">${r.kat}</span>
          </div>
          <div style="font-size:0.92rem;">${r.text}</div>
        </div>
      </div>
    `).join("");
  },

  /* ==================== PENGATURAN & UTILITAS ==================== */
  resetModeStorage(mode) {
    if (!confirm(`Yakin ingin menghapus seluruh progres & riwayat Try-Out untuk Mode ${mode}?`)) return;
    if (mode === "CPNS") {
      this.progressSscasn = { answers: {}, index: 0, history: [] };
      localStorage.removeItem("progress_sscasn");
    } else if (mode === "PPPK") {
      this.progressPppk = { answers: {}, index: 0, history: [] };
      localStorage.removeItem("progress_pppk");
    } else if (mode === "STAN") {
      this.progressStan = { answers: {}, index: 0, history: [] };
      localStorage.removeItem("progress_pknstan");
    } else {
      this.progressSnbt = { answers: {}, index: 0, history: [] };
      localStorage.removeItem("progress_snbt");
    }
    this.updateHomeCards();
    if (this.activeMode === mode) this.applyStudyFilters();
    alert(`Progres Mode ${mode} berhasil di-reset ke 0.`);
  },

  copyRawText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => alert("📋 Catatan berhasil disalin!"));
    } else {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
      alert("📋 Catatan berhasil disalin!");
    }
  },

  copyTextById(id) { const el = document.getElementById(id); if (el) this.copyRawText(el.innerText); },

  bindKeyboard() {
    document.addEventListener("keydown", (e) => {
      if (!this.toState || this.toState.finished) return;
      if (document.getElementById("tryoutActive").style.display === "none") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      const map = { A: 0, B: 1, C: 2, D: 3, E: 4 };
      const k = e.key.toUpperCase();
      if (k in map) this.selectCatOption(map[k]);
      else if (e.key === "ArrowRight") this.goToCatQuestion(this.toState.currentIdx + 1);
      else if (e.key === "ArrowLeft") this.goToCatQuestion(this.toState.currentIdx - 1);
    });
  },

  formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor((s%3600)/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  },

  escapeHtml(str) {
    return String(str ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
};


