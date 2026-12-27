/* ABB — Aplikasi Belajar Bersama v15.1 (Modular + PWA) | by Reynaldi Julian | src/js/22-smp-sma-controller.js */
/* ============================================================================
   KONTROLER LENGKAP MODE SMP (KELAS 7–9) & MODE SMA (KELAS 10–12)
   - Kurikulum Merdeka Lengkap (Matematika, IPA/Fisika/Kimia/Biologi,
     B. Indonesia, B. Inggris, IPS/Ekonomi/Sejarah/Geografi/Sosiologi, PPKn)
   - Isolasi localStorage ketat per kelas (progress_smp_k7..k9, progress_sma_k10..k12)
   - Tata letak Question-First + Drawer Filter & Sesi
   - Terintegrasi dengan AbbTTS, AbbScratchpad, Try-Out Ber-Timer, Backup JSON
   ============================================================================ */
(function initSmpSmaController() {
  "use strict";
  if (typeof app === "undefined" || typeof window.ABB_SMPSMA_DATA === "undefined") return;

  const DATA = window.ABB_SMPSMA_DATA;
  const LETTERS = ["A", "B", "C", "D", "E"];

  const _prevGoHome = app.goHome.bind(app);
  const _prevUpdateHomeCards = app.updateHomeCards.bind(app);
  const _prevSelectMode = app.selectMode.bind(app);
  const _prevExportBackup = app.exportFullBackup ? app.exportFullBackup.bind(app) : null;
  const _prevImportBackup = app.importFullBackup ? app.importFullBackup.bind(app) : null;

  const extraPools = { 7: [], 8: [], 9: [], 10: [], 11: [], 12: [] };

  function esc(s) {
    return app.escapeHtml ? app.escapeHtml(s) : String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function loadGradeProgress(k) {
    const meta = DATA.GRADE_META[k];
    const fallback = { answers: {}, index: 0, mistakes: [], bookmarks: [], stars: 0, history: [] };
    if (!meta) return fallback;
    try {
      const raw = JSON.parse(localStorage.getItem(meta.storageKey) || "null");
      if (raw && typeof raw === "object") {
        return {
          answers: raw.answers || {},
          index: Number(raw.index) || 0,
          mistakes: Array.isArray(raw.mistakes) ? raw.mistakes : [],
          bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks : [],
          stars: Number(raw.stars) || 0,
          history: Array.isArray(raw.history) ? raw.history : []
        };
      }
    } catch (_) {}
    return fallback;
  }

  function saveGradeProgress(k, p) {
    const meta = DATA.GRADE_META[k];
    if (!meta) return;
    try { localStorage.setItem(meta.storageKey, JSON.stringify(p)); } catch (_) {}
    app.updateSmpSmaHomeSummary();
  }

  function getGradePool(k) {
    return DATA.getCuratedByGrade(k).concat(extraPools[k] || []);
  }

  function ensureViewMount() {
    let sec = document.getElementById("view-smpsma");
    if (sec) return sec;
    const main = document.querySelector("main");
    if (!main) return null;
    sec = document.createElement("section");
    sec.id = "view-smpsma";
    sec.className = "view-panel";
    sec.innerHTML = `
      <div id="smpsmaPickerView"></div>
      <div id="smpsmaWorkspaceView" style="display:none;"></div>
    `;
    main.appendChild(sec);
    return sec;
  }

  Object.assign(app, {
    smpsmaJenjang: null,        // "SMP" | "SMA"
    smpsmaActiveGrade: null,    // 7..12
    smpsmaSubtab: "belajar",    // "belajar" | "materi" | "tryout" | "mistakes" | "bookmarks"
    smpsmaMapelFilter: "ALL",
    smpsmaDiffFilter: "ALL",
    smpsmaSearch: "",
    smpsmaDrawerOpen: false,
    smpsmaShowTip: {},
    smpsmaTryOut: null,
    smpsmaTryOutTimer: null,

    updateSmpSmaHomeSummary() {
      const calc = (grades) => {
        let ans = 0, tot = 0, stars = 0;
        grades.forEach(k => {
          const p = loadGradeProgress(k);
          ans += Object.keys(p.answers || {}).length;
          tot += getGradePool(k).length;
          stars += Number(p.stars || 0);
        });
        return { ans, tot, stars, pct: tot ? Math.min(100, Math.round((ans / tot) * 100)) : 0 };
      };
      const smp = calc([7, 8, 9]);
      const sma = calc([10, 11, 12]);

      const smpLbl = document.getElementById("homeSmpProgressLabel");
      const smpBar = document.getElementById("homeSmpProgressBar");
      if (smpLbl) smpLbl.textContent = `${smp.ans} / ${smp.tot} soal (${smp.stars} ⭐)`;
      if (smpBar) smpBar.style.width = smp.pct + "%";

      const smaLbl = document.getElementById("homeSmaProgressLabel");
      const smaBar = document.getElementById("homeSmaProgressBar");
      if (smaLbl) smaLbl.textContent = `${sma.ans} / ${sma.tot} soal (${sma.stars} ⭐)`;
      if (smaBar) smaBar.style.width = sma.pct + "%";
    },

    renderSmpSmaSettingsStorage() {
      const sdWrap = document.getElementById("setSdStatsList");
      if (!sdWrap) return;
      let extraWrap = document.getElementById("setSmpSmaStatsList");
      if (!extraWrap) {
        extraWrap = document.createElement("div");
        extraWrap.id = "setSmpSmaStatsList";
        extraWrap.style.marginBottom = "10px";
        sdWrap.parentNode.insertBefore(extraWrap, sdWrap.nextSibling);
      }
      const makeRows = (title, grades) => {
        let html = `<div style="font-size:0.82rem; font-weight:800; color:var(--text-muted); margin:10px 0 6px;">${title}</div>`;
        grades.forEach(k => {
          const m = DATA.GRADE_META[k];
          const p = loadGradeProgress(k);
          const ans = Object.keys(p.answers || {}).length;
          html += `<div class="stat-box" style="margin-bottom:8px; padding:10px 12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
              <div>
                <strong>Kelas ${k} ${m.jenjang} (Fase ${m.fase})</strong>
                <div style="font-size:0.78rem; color:var(--text-muted);">Key: <code>${m.storageKey}</code> &bull; ${ans} terjawab &bull; ${p.stars || 0} ⭐ &bull; ${(p.history || []).length}x Try-Out</div>
              </div>
              <button type="button" class="btn btn-danger btn-sm" onclick="app.resetSmpSmaGrade(${k})">Reset K${k}</button>
            </div>
          </div>`;
        });
        return html;
      };
      extraWrap.innerHTML = makeRows("📗 MODE SMP (KELAS 7–9 • FASE D)", [7, 8, 9]) + makeRows("🎓 MODE SMA (KELAS 10–12 • FASE E & F)", [10, 11, 12]);
    },

    resetSmpSmaGrade(k) {
      const m = DATA.GRADE_META[k];
      if (!m) return;
      if (!confirm(`Yakin ingin mereset seluruh progres Kelas ${k} ${m.jenjang} (${m.storageKey})? Kelas lain tidak terpengaruh.`)) return;
      localStorage.removeItem(m.storageKey);
      this.updateSmpSmaHomeSummary();
      this.renderSmpSmaSettingsStorage();
      if (this.smpsmaActiveGrade === k) this.renderSmpSmaWorkspace();
      if (this.showToast) this.showToast(`🔄 Progres Kelas ${k} ${m.jenjang} berhasil di-reset.`);
    },

    updateHomeCards() {
      _prevUpdateHomeCards();
      this.updateSmpSmaHomeSummary();
      this.renderSmpSmaSettingsStorage();
    },

    goHome() {
      if (this.smpsmaTryOut && !this.smpsmaTryOut.finished) {
        if (!confirm("Sesi Try-Out sedang berjalan. Yakin ingin kembali ke Beranda?")) return;
        clearInterval(this.smpsmaTryOutTimer);
        this.smpsmaTryOut = null;
      }
      if (typeof AbbScratchpad !== "undefined") AbbScratchpad.close();
      this.smpsmaActiveGrade = null;
      _prevGoHome();
    },

    selectMode(mode, initialTab) {
      if (mode === "SMP") { this.openSmpSmaMode("SMP"); return; }
      if (mode === "SMA") { this.openSmpSmaMode("SMA"); return; }
      _prevSelectMode(mode, initialTab);
    },

    openSmpMode() { this.openSmpSmaMode("SMP"); },
    openSmaMode() { this.openSmpSmaMode("SMA"); },

    openSmpSmaMode(jenjang) {
      if (typeof AbbTTS !== "undefined") AbbTTS.stop();
      if (this.toState && !this.toState.finished) {
        if (!confirm("Sesi Try-Out sedang berjalan. Yakin ingin pindah mode?")) return;
        clearInterval(this.toTimerId);
        this.toState = null;
      }
      if (this.smpsmaTryOut && !this.smpsmaTryOut.finished) {
        if (!confirm("Sesi Try-Out sedang berjalan. Yakin ingin keluar?")) return;
        clearInterval(this.smpsmaTryOutTimer);
        this.smpsmaTryOut = null;
      }

      ensureViewMount();
      this.activeMode = jenjang;
      this.smpsmaJenjang = jenjang;
      this.smpsmaActiveGrade = null;
      document.getElementById("workspaceNav").style.display = "none";
      document.getElementById("homeSwitchBtn").style.display = "inline-flex";
      document.getElementById("activeModeBadge").textContent = jenjang === "SMP" ? "MODE SMP (7–9)" : "MODE SMA (10–12)";
      document.getElementById("activeModeSubtitle").textContent = jenjang === "SMP"
        ? "Sekolah Menengah Pertama • Kurikulum Merdeka Fase D (6 Mapel Lengkap)"
        : "Sekolah Menengah Atas • Kurikulum Merdeka Fase E & F (11 Mapel Lengkap)";
      document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
      document.getElementById("view-smpsma").classList.add("active");
      document.getElementById("smpsmaPickerView").style.display = "block";
      document.getElementById("smpsmaWorkspaceView").style.display = "none";
      this.renderSmpSmaPicker(jenjang);
      if (this.updateBreadcrumb) {
        this.updateBreadcrumb([
          { label: "🏠 Beranda", action: "app.goHome()" },
          { label: jenjang === "SMP" ? "📗 Mode SMP (Pilih Kelas 7–9)" : "🎓 Mode SMA (Pilih Kelas 10–12)" }
        ]);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    renderSmpSmaPicker(jenjang) {
      const wrap = document.getElementById("smpsmaPickerView");
      if (!wrap) return;
      const isSmp = jenjang === "SMP";
      const grades = isSmp ? [7, 8, 9] : [10, 11, 12];
      const books = DATA.OFFICIAL_BOOKS[jenjang] || [];

      const cardsHtml = grades.map(k => {
        const m = DATA.GRADE_META[k];
        const p = loadGradeProgress(k);
        const pool = getGradePool(k);
        const ans = Object.keys(p.answers || {}).length;
        const pct = pool.length ? Math.min(100, Math.round((ans / pool.length) * 100)) : 0;
        return `
          <div class="smpsma-grade-card" style="border-left:6px solid ${m.color};" onclick="app.openSmpSmaGrade(${k}, 'belajar')">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="badge" style="background:${m.color};color:#fff;">KELAS ${k} ${m.jenjang}</span>
                <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">Fase ${m.fase} &bull; ${m.subjects.length} Mapel</span>
              </div>
              <h3 style="margin:9px 0 5px;font-size:1.22rem;">${isSmp ? "📗" : "🎓"} Kelas ${k} ${m.jenjang}</h3>
              <p style="margin:0;font-size:0.85rem;color:var(--text-muted);">${esc(m.desc)}</p>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;">
                <span>Progres: ${ans}/${pool.length} soal (${pct}%)</span>
                <span>⭐ ${p.stars || 0} &bull; 📕 ${(p.mistakes || []).length}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${m.color};"></div></div>
              <div style="display:flex;gap:8px;margin-top:10px;" onclick="event.stopPropagation()">
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;justify-content:center;background:${m.color};border-color:${m.color};" onclick="app.openSmpSmaGrade(${k}, 'belajar')">🚀 Belajar K${k}</button>
                <button type="button" class="btn btn-sm" onclick="app.openSmpSmaGrade(${k}, 'tryout')">⏱️ Try-Out</button>
              </div>
            </div>
          </div>`;
      }).join("");

      wrap.innerHTML = `
        <div class="card ${isSmp ? "smpsma-hero-smp" : "smpsma-hero-sma"}">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div style="max-width:760px;">
              <span class="badge" style="background:#f59e0b;color:#0f172a;margin-bottom:8px;">KURIKULUM MERDEKA LENGKAP &bull; 100% OFFLINE</span>
              <h2 style="margin:4px 0 8px;font-size:1.62rem;line-height:1.25;">${isSmp ? "📗 Mode SMP — Sekolah Menengah Pertama (Kelas 7–9)" : "🎓 Mode SMA — Sekolah Menengah Atas (Kelas 10–12)"}</h2>
              <p style="margin:0;color:#f1f5f9;font-size:0.95rem;">
                ${isSmp
                  ? "Mencakup <strong>6 mata pelajaran inti Fase D</strong> (Matematika, IPA, Bahasa Indonesia, Bahasa Inggris, IPS, dan Pendidikan Pancasila), generator soal offline, <strong>Coretan Digital</strong>, ringkasan materi, dan Try-Out ber-timer."
                  : "Mencakup <strong>11 mata pelajaran lengkap Fase E &amp; F</strong> (Matematika, Fisika, Kimia, Biologi, Bahasa Indonesia, Bahasa Inggris, Ekonomi, Sejarah, Geografi, Sosiologi, dan Pendidikan Pancasila), generator soal offline, <strong>Coretan Digital</strong>, dan Try-Out ber-timer."}
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" style="background:#fff;color:#0f172a;border-color:#fff;" onclick="app.goHome()">🏠 Kembali ke Beranda</button>
            </div>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:18px;">${cardsHtml}</div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📚 Buku Resmi Gratis ${jenjang} (SIBI Kemendikdasmen)</h3>
              <small style="color:var(--text-muted);">Tautan portal resmi Kemendikdasmen RI &bull; Gratis &amp; Non-Komersial.</small>
            </div>
          </div>
          <div class="grid-2">
            ${books.map(b => `
              <div class="sd-book-card">
                <div>
                  <div style="font-weight:800;font-size:0.95rem;">${esc(b.title)}</div>
                  <p style="font-size:0.84rem;color:var(--text-muted);margin:4px 0;">${esc(b.desc)}</p>
                  <span class="badge" style="background:#e0f2fe;color:#075985;">${esc(b.license)}</span>
                </div>
                <div><a class="btn btn-primary btn-sm" href="${b.url}" target="_blank" rel="noopener noreferrer">Buka Portal Resmi ↗</a></div>
              </div>`).join("")}
          </div>
        </div>
      `;
    },

    openSmpSmaGrade(kelas, initialSubtab) {
      if (typeof AbbTTS !== "undefined") AbbTTS.stop();
      const k = Number(kelas);
      const m = DATA.GRADE_META[k];
      if (!m) return;

      ensureViewMount();
      this.activeMode = m.jenjang;
      this.smpsmaJenjang = m.jenjang;
      this.smpsmaActiveGrade = k;
      this.smpsmaSubtab = initialSubtab || "belajar";
      this.smpsmaMapelFilter = "ALL";
      this.smpsmaDiffFilter = "ALL";
      this.smpsmaSearch = "";
      this.smpsmaDrawerOpen = false;
      this.smpsmaShowTip = {};

      document.getElementById("workspaceNav").style.display = "none";
      document.getElementById("homeSwitchBtn").style.display = "inline-flex";
      document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
      document.getElementById("view-smpsma").classList.add("active");
      document.getElementById("smpsmaPickerView").style.display = "none";
      document.getElementById("smpsmaWorkspaceView").style.display = "block";

      document.getElementById("activeModeBadge").textContent = `${m.jenjang} KELAS ${k}`;
      document.getElementById("activeModeSubtitle").textContent = `Fase ${m.fase} (${m.usia}) • ${m.subjects.length} Mapel • Progres Tersimpan Otomatis (Offline)`;

      if (this.updateBreadcrumb) {
        this.updateBreadcrumb([
          { label: "🏠 Beranda", action: "app.goHome()" },
          { label: m.jenjang === "SMP" ? "📗 Mode SMP" : "🎓 Mode SMA", action: `app.openSmpSmaMode('${m.jenjang}')` },
          { label: `Kelas ${k} (Fase ${m.fase})` }
        ]);
      }

      this.renderSmpSmaWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    smpsmaGetFiltered() {
      const k = this.smpsmaActiveGrade;
      const p = loadGradeProgress(k);
      const pool = getGradePool(k);
      const kw = (this.smpsmaSearch || "").toLowerCase().trim();
      return pool.filter(q => {
        if (this.smpsmaSubtab === "mistakes" && !(p.mistakes || []).includes(q.id)) return false;
        if (this.smpsmaSubtab === "bookmarks" && !(p.bookmarks || []).includes(q.id)) return false;
        if (this.smpsmaMapelFilter !== "ALL" && q.mapel !== this.smpsmaMapelFilter) return false;
        if (this.smpsmaDiffFilter !== "ALL" && q.kesulitan !== this.smpsmaDiffFilter) return false;
        if (kw) {
          const hay = `${q.mapel} ${q.topik} ${q.soal} ${q.pembahasan}`.toLowerCase();
          if (!hay.includes(kw)) return false;
        }
        return true;
      });
    },

    smpsmaSetSubtab(tab) {
      if (typeof AbbTTS !== "undefined") AbbTTS.stop();
      this.smpsmaSubtab = tab;
      const p = loadGradeProgress(this.smpsmaActiveGrade);
      p.index = 0;
      saveGradeProgress(this.smpsmaActiveGrade, p);
      this.renderSmpSmaWorkspace();
    },

    smpsmaToggleDrawer() {
      this.smpsmaDrawerOpen = !this.smpsmaDrawerOpen;
      const drawer = document.getElementById("smpsmaFilterDrawer");
      const btn = document.getElementById("smpsmaFilterToggleBtn");
      if (drawer) drawer.classList.toggle("open", this.smpsmaDrawerOpen);
      if (btn) btn.setAttribute("aria-expanded", String(this.smpsmaDrawerOpen));
    },

    smpsmaSetMapel(mapel) {
      this.smpsmaMapelFilter = mapel;
      const p = loadGradeProgress(this.smpsmaActiveGrade);
      p.index = 0;
      saveGradeProgress(this.smpsmaActiveGrade, p);
      this.renderSmpSmaWorkspace();
    },

    smpsmaSetDiff(diff) {
      this.smpsmaDiffFilter = diff;
      const p = loadGradeProgress(this.smpsmaActiveGrade);
      p.index = 0;
      saveGradeProgress(this.smpsmaActiveGrade, p);
      this.renderSmpSmaWorkspace();
    },

    smpsmaSetSearch(val) {
      this.smpsmaSearch = val;
      const p = loadGradeProgress(this.smpsmaActiveGrade);
      p.index = 0;
      saveGradeProgress(this.smpsmaActiveGrade, p);
      this.renderSmpSmaStageOnly();
    },

    smpsmaGenerateMore(count) {
      const k = this.smpsmaActiveGrade;
      const batch = DATA.Generator.generate(k, this.smpsmaMapelFilter, count || 5);
      extraPools[k] = batch.concat(extraPools[k] || []);
      const p = loadGradeProgress(k);
      p.index = 0;
      saveGradeProgress(k, p);
      this.smpsmaSubtab = "belajar";
      this.renderSmpSmaWorkspace();
      if (this.showToast) this.showToast(`⚡ +${batch.length} soal baru Kelas ${k} ditambahkan (100% offline)!`);
    },

    renderSmpSmaWorkspace() {
      const wrap = document.getElementById("smpsmaWorkspaceView");
      const k = this.smpsmaActiveGrade;
      const m = DATA.GRADE_META[k];
      if (!wrap || !m) return;

      const p = loadGradeProgress(k);
      const pool = getGradePool(k);
      const done = Object.keys(p.answers || {}).length;
      const pct = pool.length ? Math.min(100, Math.round((done / pool.length) * 100)) : 0;

      const mapelChips = [`<button type="button" class="smpsma-mapel-chip ${this.smpsmaMapelFilter === "ALL" ? "active" : ""}" onclick="app.smpsmaSetMapel('ALL')">Semua Mapel (${m.subjects.length})</button>`]
        .concat(m.subjects.map(subj => `<button type="button" class="smpsma-mapel-chip ${this.smpsmaMapelFilter === subj ? "active" : ""}" onclick="app.smpsmaSetMapel('${esc(subj)}')">${esc(subj)}</button>`))
        .join("");

      const activeFilterSummary = `${this.smpsmaMapelFilter === "ALL" ? "Semua Mapel" : this.smpsmaMapelFilter} • ${this.smpsmaDiffFilter === "ALL" ? "Semua Level" : this.smpsmaDiffFilter}`;

      wrap.innerHTML = `
        <div class="card" style="padding:14px 16px;">
          <!-- Compact 1-Row Study Header (Question-First UX) -->
          <div class="study-compact-bar no-print">
            <div class="study-compact-left">
              <span class="badge" style="background:${m.color};color:#fff;">KELAS ${k} ${m.jenjang}</span>
              <h2 class="study-compact-title">Fase ${m.fase} &bull; ⭐ ${p.stars || 0}</h2>
              <span class="study-compact-summary">${esc(activeFilterSummary)}</span>
            </div>
            <div class="study-compact-actions">
              <button type="button" id="smpsmaFilterToggleBtn" class="btn btn-sm" aria-expanded="${this.smpsmaDrawerOpen}" onclick="app.smpsmaToggleDrawer()">🎛️ Filter Mapel &amp; Sesi</button>
              <button type="button" class="btn btn-sm btn-scratchpad-highlight" onclick="AbbScratchpad.toggle('smpsma-k${k}', 'Kelas ${k} ${m.jenjang}')">✏️ Coretan</button>
              <button type="button" class="btn btn-primary btn-sm" style="background:${m.color};border-color:${m.color};" onclick="app.smpsmaGenerateMore(5)">⚡ +5 Soal</button>
              <button type="button" class="btn btn-sm" onclick="app.openSmpSmaMode('${m.jenjang}')">⬅️ Ganti Kelas</button>
            </div>
            <div class="study-slim-progress">
              <span><strong>Progres:</strong> ${done}/${pool.length} soal (${pct}%)</span>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${m.color};"></div></div>
            </div>
          </div>

          <!-- Sub-Mode Switcher -->
          <div class="smpsma-subtabs no-print">
            <button type="button" class="smpsma-subtab-btn ${this.smpsmaSubtab === "belajar" ? "active" : ""}" onclick="app.smpsmaSetSubtab('belajar')">💡 Mode Belajar</button>
            <button type="button" class="smpsma-subtab-btn ${this.smpsmaSubtab === "materi" ? "active" : ""}" onclick="app.smpsmaSetSubtab('materi')">📚 Ringkasan Materi</button>
            <button type="button" class="smpsma-subtab-btn ${this.smpsmaSubtab === "buku" ? "active" : ""}" onclick="app.smpsmaSetSubtab('buku')">📖 Buku Resmi SIBI</button>
            <button type="button" class="smpsma-subtab-btn ${this.smpsmaSubtab === "tryout" ? "active" : ""}" onclick="app.smpsmaSetSubtab('tryout')">⏱️ Try-Out Kelas ${k}</button>
            <button type="button" class="smpsma-subtab-btn ${this.smpsmaSubtab === "mistakes" ? "active" : ""}" onclick="app.smpsmaSetSubtab('mistakes')">📕 Buku Salah (${(p.mistakes || []).length})</button>
            <button type="button" class="smpsma-subtab-btn ${this.smpsmaSubtab === "bookmarks" ? "active" : ""}" onclick="app.smpsmaSetSubtab('bookmarks')">🔖 Catatan (${(p.bookmarks || []).length})</button>
          </div>

          <!-- Collapsible Filter & Subject Drawer (Collapsed by default so Question sits above fold!) -->
          <div id="smpsmaFilterDrawer" class="filter-drawer-panel no-print ${this.smpsmaDrawerOpen ? "open" : ""}">
            <div class="filter-drawer-head">
              <strong>🎛️ Filter Mata Pelajaran Kurikulum Merdeka &amp; Generator</strong>
              <button type="button" class="btn btn-sm" onclick="app.smpsmaToggleDrawer()">✕ Tutup Filter</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${mapelChips}</div>
            <div class="grid-3" style="margin-bottom:8px;">
              <div>
                <label class="field-label" for="smpsmaSearchInput">Cari Topik / Kata Kunci</label>
                <input type="text" id="smpsmaSearchInput" value="${esc(this.smpsmaSearch)}" placeholder="Cari rumus, pasal, topik..." oninput="app.smpsmaSetSearch(this.value)" />
              </div>
              <div>
                <label class="field-label" for="smpsmaDiffSelect">Tingkat Kesulitan</label>
                <select id="smpsmaDiffSelect" onchange="app.smpsmaSetDiff(this.value)">
                  <option value="ALL" ${this.smpsmaDiffFilter === "ALL" ? "selected" : ""}>Semua Level</option>
                  <option value="Mudah" ${this.smpsmaDiffFilter === "Mudah" ? "selected" : ""}>Mudah</option>
                  <option value="Sedang" ${this.smpsmaDiffFilter === "Sedang" ? "selected" : ""}>Sedang</option>
                  <option value="Sulit" ${this.smpsmaDiffFilter === "Sulit" ? "selected" : ""}>Sulit / HOTS</option>
                </select>
              </div>
              <div style="display:flex;align-items:flex-end;gap:6px;">
                <button type="button" class="btn btn-warning btn-sm" onclick="app.resetSmpSmaGrade(${k})">🔄 Reset Kelas ${k}</button>
              </div>
            </div>
          </div>

          <!-- Main Stage (Question / Materi / Try-Out) -->
          <div id="smpsmaStageContainer"></div>
        </div>
      `;

      this.renderSmpSmaStageOnly();
    },

    renderSmpSmaStageOnly() {
      const stage = document.getElementById("smpsmaStageContainer");
      const k = this.smpsmaActiveGrade;
      const m = DATA.GRADE_META[k];
      if (!stage || !m) return;

      if (this.smpsmaSubtab === "materi") {
        const mods = DATA.STUDY_MODULES[m.jenjang] || [];
        stage.innerHTML = `
          <div style="margin-bottom:10px;">
            <h3 style="margin:0 0 4px;">📚 Perpustakaan Ringkasan Materi — ${m.jenjang} Kelas ${k} (Fase ${m.fase})</h3>
            <small style="color:var(--text-muted);">Ringkasan konsep kunci semua mata pelajaran Kurikulum Merdeka (100% offline).</small>
          </div>
          ${mods.map((mod, idx) => `
            <details class="materi-acc" ${idx === 0 ? "open" : ""}>
              <summary>${mod.title}<span>▼</span></summary>
              <div class="materi-body">${mod.body}</div>
            </details>`).join("")}
        `;
        return;
      }

      if (this.smpsmaSubtab === "buku") {
        const catalogHtml = (typeof window !== "undefined" && typeof window.renderSmpSmaSibiCatalogHtml === "function")
          ? window.renderSmpSmaSibiCatalogHtml(m.jenjang, 0, this.smpsmaMapelFilter, this.smpsmaSearch)
          : `<div class="stat-box">Katalog buku resmi SIBI belum dimuat.</div>`;
        stage.innerHTML = `
          <div style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0 0 4px;">📖 Katalog Buku Teks Resmi SIBI Kemendikdasmen — ${m.jenjang} (Kelas ${m.jenjang === "SMP" ? "7–9" : "10–12"})</h3>
              <small style="color:var(--text-muted);">100% legal &amp; gratis dari Pusat Perbukuan Kemendikdasmen RI, Perpusnas &amp; Pusmendik (terhubung ke Daftar Pustaka IEEE [303]–[360]).</small>
            </div>
            <button type="button" class="btn btn-sm" onclick="app.navigateRoute ? app.navigateRoute('/referensi') : app.openGlobalTab('referensi', '${m.jenjang}')">📚 Buka Semua Pustaka IEEE</button>
          </div>
          ${catalogHtml}
        `;
        return;
      }

      if (this.smpsmaSubtab === "tryout") {
        this.renderSmpSmaTryOutStage(stage);
        return;
      }

      // Belajar / Mistakes / Bookmarks Question Card
      const list = this.smpsmaGetFiltered();
      if (!list.length) {
        stage.innerHTML = `
          <div class="stat-box" style="text-align:center;padding:24px;">
            <p style="margin:0 0 10px;">Belum ada soal yang cocok pada tampilan ini.</p>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" onclick="app.smpsmaMapelFilter='ALL';app.smpsmaDiffFilter='ALL';app.smpsmaSearch='';app.smpsmaSubtab='belajar';app.renderSmpSmaWorkspace()">🔄 Tampilkan Semua Soal</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="app.smpsmaGenerateMore(5)">⚡ Buat +5 Soal Baru</button>
            </div>
          </div>`;
        return;
      }

      const p = loadGradeProgress(k);
      if (p.index >= list.length || p.index < 0) p.index = 0;
      const q = list[p.index];
      const userChoice = p.answers[q.id];
      const isAnswered = userChoice !== undefined;
      const isBookmarked = (p.bookmarks || []).includes(q.id);
      const tipOpen = !!this.smpsmaShowTip[q.id];
      const isMath = typeof AbbScratchpad !== "undefined" && AbbScratchpad.isMathSubject(q.mapel);

      if (typeof AbbScratchpad !== "undefined") {
        AbbScratchpad.setQuestionContext(q.id, `K${k} ${q.mapel} #${p.index + 1}`);
      }

      const optionsHtml = q.opsi.map((opt, idx) => {
        let cls = "option-item";
        if (isAnswered) {
          if (idx === q.kunci) cls += " correct";
          else if (idx === userChoice) cls += " wrong";
        }
        return `<button type="button" class="${cls}" onclick="app.smpsmaAnswer('${q.id}', ${idx})"><span class="option-letter">${LETTERS[idx]}</span><span style="flex:1;">${window.AbbRichRender ? window.AbbRichRender.formatInlineMath(esc(opt)) : esc(opt)}</span></button>`;
      }).join("");

      let notebookHtml = "";
      if (isAnswered) {
        const isRight = userChoice === q.kunci;
        const notePlain = `=== CATATAN BELAJAR (${m.jenjang} KELAS ${k} — ${q.mapel}) ===\nTopik: ${q.topik}\n1. KONSEP INTI: ${q.konsepInti}\n2. PEMBAHASAN: Kunci ${LETTERS[q.kunci]} (${q.opsi[q.kunci]}). ${q.pembahasan}\n3. ATURAN EMAS: ${q.aturanEmas}\nSumber: ${q.sumberReferensi}`;
        notebookHtml = `
          <div class="notebook-box">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:1.02rem;color:var(--warning);">📖 Materi &amp; Bahan Catatan Buku</strong>
              <div style="display:flex;gap:6px;" class="no-print">
                <button type="button" class="btn btn-sm" onclick="app.copyRawText(decodeURIComponent('${encodeURIComponent(notePlain)}'))">📋 Salin Catatan</button>
                <button type="button" class="btn btn-sm" onclick="window.print()">🖨️ Cetak</button>
              </div>
            </div>
            <div style="margin-top:6px;">
              ${isRight ? `<strong style="color:var(--success);">✅ Jawaban Anda Benar! (+1 ⭐)</strong>` : `<strong style="color:var(--danger);">❌ Belum Tepat.</strong> Kunci benar: <strong>Opsi ${LETTERS[q.kunci]}</strong>.`}
            </div>
            <div class="notebook-section"><strong>1. Konsep / Rumus Inti:</strong><div style="margin-top:4px;font-size:0.93rem;">${window.AbbRichRender ? window.AbbRichRender.renderText(q.konsepInti) : esc(q.konsepInti)}</div></div>
            <div class="notebook-section"><strong>2. Langkah Pengerjaan &amp; Pembahasan:</strong><div style="margin-top:4px;font-size:0.93rem;">${window.AbbRichRender ? window.AbbRichRender.renderText(q.pembahasan) : esc(q.pembahasan)}</div></div>
            ${window.AbbRichRender ? window.AbbRichRender.renderPostVisuals(q, userChoice) : ""}
            <div class="notebook-section" style="border-left:4px solid ${m.color};"><strong>3. ✍️ Poin Ringkas Siap Catat:</strong><ul style="margin:6px 0 0 18px;font-size:0.92rem;"><li><strong>Trik Cepat:</strong> ${esc(q.tips)}</li><li><strong>Aturan Emas:</strong> ${esc(q.aturanEmas)}</li><li><strong>Sumber Resmi:</strong> ${esc(q.sumberReferensi)} ${Array.isArray(q.ieeeRefNos) ? q.ieeeRefNos.map(no => `<button type="button" class="badge" style="border:none;cursor:pointer;background:#e0e7ff;color:#1e3a8a;" onclick="app.openGlobalTab('referensi','${m.jenjang}')">[${no}]</button>`).join(" ") : ""} ${q.sumberUrl ? `<a href="${q.sumberUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:700;text-decoration:underline;margin-left:4px;">📖 SIBI</a>` : ""}</li></ul></div>
          </div>`;
      }

      const ttsLang = q.mapel === "Bahasa Inggris" ? "en-US" : "id-ID";
      const ttsPayload = encodeURIComponent(q.soal);

      stage.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;background:var(--surface-alt);padding:10px 14px;border-radius:10px;border:1px solid var(--border);">
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <strong>Soal ${p.index + 1} / ${list.length}</strong>
            <span class="badge" style="background:${m.color};color:#fff;">${esc(q.mapel)}</span>
            <span class="badge badge-${q.kesulitan.toLowerCase()}">${esc(q.kesulitan)}</span>
            ${q.isGenerated ? `<span class="badge badge-custom">⚡ Generator</span>` : ""}
            <span style="font-size:0.84rem;color:var(--text-muted);">${esc(q.topik)}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;" class="no-print">
            <button type="button" class="btn btn-sm" onclick="app.smpsmaToggleBookmark('${q.id}')">${isBookmarked ? "🔖 Tersimpan" : "🔖 Simpan"}</button>
            <button type="button" class="btn btn-sm" onclick="app.smpsmaShowTip['${q.id}']=!app.smpsmaShowTip['${q.id}'];app.renderSmpSmaStageOnly()">${tipOpen ? "🙈 Sembunyikan Trik" : "💡 Trik Cepat"}</button>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px;" class="no-print">
          <button type="button" class="btn btn-sm" onclick="AbbTTS.speak(decodeURIComponent('${ttsPayload}'), '${ttsLang}')">🔊 Dengarkan Soal (${ttsLang === "en-US" ? "EN" : "ID"})</button>
          <button type="button" class="btn btn-sm" onclick="AbbTTS.stop()">⏹️ Stop</button>
        </div>
        <div class="question-text">${window.AbbRichRender ? window.AbbRichRender.renderText(q.soal) : esc(q.soal)}</div>
        ${window.AbbRichRender ? window.AbbRichRender.renderPreVisuals(q) : ""}
        ${q.visualSvg ? `<div class="question-visual" style="margin:12px 0;text-align:center;">${q.visualSvg}</div>` : ""}
        ${tipOpen ? `<div class="tips-box"><strong>💡 Trik Cepat:</strong> ${esc(q.tips)}</div>` : ""}
        <div class="options-list">${optionsHtml}</div>
        ${notebookHtml}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:8px;" class="no-print">
          <button type="button" class="btn" ${p.index === 0 ? "disabled" : ""} onclick="app.smpsmaNav(-1)">⬅️ Sebelumnya</button>
          <button type="button" class="btn btn-sm" onclick="app.smpsmaRetryQuestion('${q.id}')">🔄 Ulangi Soal Ini</button>
          <button type="button" class="btn btn-primary" ${p.index >= list.length - 1 ? "disabled" : ""} onclick="app.smpsmaNav(1)">Selanjutnya ➡️</button>
        </div>
      `;
    },

    smpsmaAnswer(qId, optIdx) {
      const k = this.smpsmaActiveGrade;
      const p = loadGradeProgress(k);
      const list = this.smpsmaGetFiltered();
      const q = list.find(x => x.id === qId) || getGradePool(k).find(x => x.id === qId);
      if (!q) return;

      const wasAnswered = p.answers[qId] !== undefined;
      p.answers[qId] = optIdx;
      const isRight = optIdx === q.kunci;

      if (isRight) {
        if (!wasAnswered) p.stars = (p.stars || 0) + 1;
        p.mistakes = (p.mistakes || []).filter(id => id !== qId);
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.correct) SoundEffectEngine.correct();
      } else {
        if (!(p.mistakes || []).includes(qId)) p.mistakes.push(qId);
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.wrong) SoundEffectEngine.wrong();
      }

      saveGradeProgress(k, p);
      this.renderSmpSmaWorkspace();
    },

    smpsmaNav(delta) {
      const k = this.smpsmaActiveGrade;
      const p = loadGradeProgress(k);
      const list = this.smpsmaGetFiltered();
      const next = Math.max(0, Math.min(list.length - 1, p.index + delta));
      p.index = next;
      saveGradeProgress(k, p);
      this.renderSmpSmaStageOnly();
    },

    smpsmaRetryQuestion(qId) {
      const k = this.smpsmaActiveGrade;
      const p = loadGradeProgress(k);
      delete p.answers[qId];
      saveGradeProgress(k, p);
      this.renderSmpSmaWorkspace();
    },

    smpsmaToggleBookmark(qId) {
      const k = this.smpsmaActiveGrade;
      const p = loadGradeProgress(k);
      if ((p.bookmarks || []).includes(qId)) {
        p.bookmarks = p.bookmarks.filter(id => id !== qId);
      } else {
        p.bookmarks.push(qId);
      }
      saveGradeProgress(k, p);
      this.renderSmpSmaWorkspace();
    },

    /* ==================== TRY-OUT BER-TIMER SMP & SMA ==================== */
    renderSmpSmaTryOutStage(stage) {
      const k = this.smpsmaActiveGrade;
      const m = DATA.GRADE_META[k];
      const st = this.smpsmaTryOut;

      if (!st || st.kelas !== k) {
        const p = loadGradeProgress(k);
        const histHtml = (p.history || []).length
          ? `<div style="margin-top:14px;"><strong>Riwayat Try-Out Kelas ${k}:</strong><ul style="margin:6px 0 0 18px;font-size:0.86rem;">${p.history.slice(0, 6).map(h => `<li>${esc(h.date)} — <strong>Skor ${h.score}/100</strong> (${h.correct}/${h.total} benar, ${esc(h.scope)})</li>`).join("")}</ul></div>`
          : "";
        stage.innerHTML = `
          <div class="card" style="background:var(--surface-alt);margin-bottom:0;">
            <h3 style="margin-top:0;">⏱️ Simulasi Try-Out Ber-Timer — Kelas ${k} ${m.jenjang} (Fase ${m.fase})</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);margin-top:0;">Uji kesiapan ujian sekolah &amp; asesmen akhir semester dengan timer mundur, navigasi nomor CAT, dan analisis skor per mata pelajaran.</p>
            <div class="grid-3" style="margin-bottom:12px;">
              <div>
                <label class="field-label" for="smpsmaToScope">Cakupan Mata Pelajaran</label>
                <select id="smpsmaToScope">
                  <option value="ALL">Semua Mapel Kelas ${k} (${m.subjects.length} Mapel)</option>
                  ${m.subjects.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="field-label" for="smpsmaToCount">Jumlah Soal</label>
                <select id="smpsmaToCount">
                  <option value="10" selected>10 Soal (Cepat)</option>
                  <option value="15">15 Soal (Standar)</option>
                  <option value="25">25 Soal (Ujian Penuh)</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="smpsmaToDur">Durasi Timer</label>
                <select id="smpsmaToDur">
                  <option value="15" selected>15 Menit</option>
                  <option value="25">25 Menit</option>
                  <option value="45">45 Menit</option>
                </select>
              </div>
            </div>
            <button type="button" class="btn btn-primary" style="background:${m.color};border-color:${m.color};" onclick="app.startSmpSmaTryOut()">🚀 Mulai Simulasi Try-Out Kelas ${k}</button>
            ${histHtml}
          </div>`;
        return;
      }

      if (st.finished) {
        const score = st.questions.length ? Math.round((st.correctCount / st.questions.length) * 100) : 0;
        const subRows = Object.keys(st.subStats).map(sub => {
          const s = st.subStats[sub];
          const spct = s.total ? Math.round((s.right / s.total) * 100) : 0;
          return `<tr><td><strong>${esc(sub)}</strong></td><td>${s.right} / ${s.total}</td><td><strong>${spct}%</strong></td></tr>`;
        }).join("");

        const reviewHtml = st.questions.map((q, idx) => {
          const ans = st.answers[idx];
          const ok = ans === q.kunci;
          return `
            <div class="stat-box" style="margin-bottom:10px;border-left:4px solid ${ok ? "var(--success)" : "var(--danger)"};">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:0.84rem;">
                <strong>Soal #${idx + 1} • ${esc(q.mapel)}</strong>
                <span style="font-weight:700;color:${ok ? "var(--success)" : "var(--danger)"};">${ok ? "✅ Benar" : "❌ Salah"}</span>
              </div>
              <div style="margin:6px 0;font-size:0.9rem;">${esc(q.soal)}</div>
              <div style="font-size:0.84rem;color:var(--text-muted);">
                Jawaban Anda: <strong>${ans !== undefined ? LETTERS[ans] + ". " + esc(q.opsi[ans]) : "(Kosong)"}</strong> &bull;
                Kunci: <strong style="color:var(--success);">${LETTERS[q.kunci]}. ${esc(q.opsi[q.kunci])}</strong>
              </div>
              <div style="margin-top:6px;font-size:0.84rem;"><strong>Pembahasan:</strong> ${esc(q.pembahasan)}</div>
            </div>`;
        }).join("");

        stage.innerHTML = `
          <div class="anti-resale-banner">🛡️ <strong>Dokumen Hasil Try-Out Gratis</strong> &mdash; <strong>ABB — Aplikasi Belajar Bersama</strong> by <strong>Reynaldi Julian</strong>.</div>
          <div class="card" style="background:var(--surface-alt);">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
              <div>
                <h3 style="margin:0;">🏁 Hasil Try-Out Kelas ${k} ${m.jenjang} (${esc(st.scope)})</h3>
                <div style="font-size:0.9rem;color:var(--text-muted);">Benar ${st.correctCount} dari ${st.questions.length} soal</div>
              </div>
              <div style="font-size:2rem;font-weight:900;color:${score >= 75 ? "var(--success)" : "var(--warning)"};">${score}<span style="font-size:0.9rem;font-weight:600;">/100</span></div>
            </div>
            <div class="table-wrap" style="margin-top:12px;">
              <table><thead><tr><th>Mata Pelajaran</th><th>Benar</th><th>Akurasi</th></tr></thead><tbody>${subRows}</tbody></table>
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;" class="no-print">
              <button type="button" class="btn btn-primary btn-sm" onclick="app.smpsmaTryOut=null;app.renderSmpSmaStageOnly()">🔄 Try-Out Baru</button>
              <button type="button" class="btn btn-sm" onclick="window.print()">🖨️ Cetak Hasil</button>
            </div>
          </div>
          <h4>📖 Pembahasan Lengkap Setiap Soal</h4>
          ${reviewHtml}
        `;
        return;
      }

      // Active Timed CAT View
      const i = st.currentIdx;
      const q = st.questions[i];
      const sel = st.answers[i];
      if (typeof AbbScratchpad !== "undefined") {
        AbbScratchpad.setQuestionContext("to-" + q.id, `Try-Out K${k} #${i + 1}`);
      }

      const navGrid = st.questions.map((_, idx) => {
        const cls = "num-btn" + (st.doubts[idx] ? " doubt" : st.answers[idx] !== undefined ? " answered" : "") + (idx === i ? " active" : "");
        return `<button type="button" class="${cls}" onclick="app.smpsmaTryOutGo(${idx})">${idx + 1}</button>`;
      }).join("");

      stage.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;margin-bottom:12px;">
          <div><strong>⏱️ Try-Out Kelas ${k} ${m.jenjang}</strong> &bull; <span style="color:var(--text-muted);">${esc(st.scope)}</span></div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm btn-scratchpad-highlight" onclick="AbbScratchpad.toggle('to-${q.id}', 'Try-Out K${k} #${i + 1}')">✏️ Coretan</button>
            <strong id="smpsmaToClock" style="font-family:monospace;font-size:1.15rem;color:var(--primary);">${app.formatTime(st.remainingSec)}</strong>
            <button type="button" class="btn btn-danger btn-sm" onclick="app.finishSmpSmaTryOut(true)">🏁 Selesai</button>
          </div>
        </div>
        <div class="cat-layout">
          <div class="card" style="margin-bottom:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid var(--border);">
              <div><strong>Soal ${i + 1} / ${st.questions.length}</strong> <span class="badge" style="background:${m.color};color:#fff;margin-left:6px;">${esc(q.mapel)}</span></div>
              <span style="font-size:0.8rem;color:var(--text-muted);">${esc(q.topik)}</span>
            </div>
            <div class="question-text">${window.AbbRichRender ? window.AbbRichRender.renderText(q.soal) : esc(q.soal)}</div>
            ${window.AbbRichRender ? window.AbbRichRender.renderPreVisuals(q) : ""}
            ${q.visualSvg ? `<div class="question-visual" style="margin:10px 0;text-align:center;">${q.visualSvg}</div>` : ""}
            <div class="options-list">
              ${q.opsi.map((o, oi) => `<button type="button" class="option-item ${sel === oi ? "selected" : ""}" onclick="app.smpsmaTryOutPick(${oi})"><span class="option-letter">${LETTERS[oi]}</span><span style="flex:1;">${window.AbbRichRender ? window.AbbRichRender.formatInlineMath(esc(o)) : esc(o)}</span></button>`).join("")}
            </div>
            <div style="display:flex;justify-content:space-between;gap:8px;margin-top:16px;flex-wrap:wrap;">
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-sm" ${i === 0 ? "disabled" : ""} onclick="app.smpsmaTryOutGo(${i - 1})">⬅️ Sebelumnya</button>
                <button type="button" class="btn btn-warning btn-sm" onclick="app.smpsmaTryOut.doubts[${i}]=!app.smpsmaTryOut.doubts[${i}];app.renderSmpSmaStageOnly()">🟨 Ragu</button>
              </div>
              <button type="button" class="btn btn-primary btn-sm" onclick="app.smpsmaTryOutNext()">${i === st.questions.length - 1 ? "🏁 Kumpulkan" : "Simpan & Lanjut ➡️"}</button>
            </div>
          </div>
          <div class="card" style="margin-bottom:0;">
            <strong style="font-size:0.88rem;">Navigasi Soal</strong>
            <div class="num-grid" style="margin-top:8px;">${navGrid}</div>
          </div>
        </div>
      `;
    },

    startSmpSmaTryOut() {
      const k = this.smpsmaActiveGrade;
      const scope = (document.getElementById("smpsmaToScope") || {}).value || "ALL";
      const count = parseInt((document.getElementById("smpsmaToCount") || {}).value || "10", 10);
      const durMin = parseInt((document.getElementById("smpsmaToDur") || {}).value || "15", 10);

      let candidates = getGradePool(k).filter(q => scope === "ALL" || q.mapel === scope);
      if (candidates.length < count) {
        const extra = DATA.Generator.generate(k, scope, count - candidates.length + 2);
        candidates = candidates.concat(extra);
      }
      const picked = app.shuffleArray(candidates).slice(0, count);

      this.smpsmaTryOut = {
        kelas: k,
        scope: scope === "ALL" ? "Semua Mapel" : scope,
        questions: picked,
        answers: {},
        doubts: {},
        currentIdx: 0,
        remainingSec: durMin * 60,
        finished: false,
        correctCount: 0,
        subStats: {}
      };

      if (this.smpsmaTryOutTimer) clearInterval(this.smpsmaTryOutTimer);
      this.smpsmaTryOutTimer = setInterval(() => {
        const st = this.smpsmaTryOut;
        if (!st || st.finished) { clearInterval(this.smpsmaTryOutTimer); return; }
        st.remainingSec--;
        const clk = document.getElementById("smpsmaToClock");
        if (clk) clk.textContent = app.formatTime(st.remainingSec);
        if (st.remainingSec <= 0) {
          clearInterval(this.smpsmaTryOutTimer);
          this.finishSmpSmaTryOut(false);
        }
      }, 1000);

      this.renderSmpSmaStageOnly();
    },

    smpsmaTryOutPick(oi) {
      if (!this.smpsmaTryOut) return;
      this.smpsmaTryOut.answers[this.smpsmaTryOut.currentIdx] = oi;
      this.renderSmpSmaStageOnly();
    },

    smpsmaTryOutGo(idx) {
      if (!this.smpsmaTryOut) return;
      if (idx >= 0 && idx < this.smpsmaTryOut.questions.length) {
        this.smpsmaTryOut.currentIdx = idx;
        this.renderSmpSmaStageOnly();
      }
    },

    smpsmaTryOutNext() {
      const st = this.smpsmaTryOut;
      if (!st) return;
      if (st.currentIdx < st.questions.length - 1) {
        st.currentIdx++;
        this.renderSmpSmaStageOnly();
      } else {
        this.finishSmpSmaTryOut(true);
      }
    },

    finishSmpSmaTryOut(askConfirm) {
      const st = this.smpsmaTryOut;
      if (!st || st.finished) return;
      if (askConfirm && !confirm("Akhiri Try-Out sekarang dan lihat skor serta pembahasan?")) return;
      clearInterval(this.smpsmaTryOutTimer);
      st.finished = true;
      let correct = 0;
      const subStats = {};
      st.questions.forEach((q, idx) => {
        if (!subStats[q.mapel]) subStats[q.mapel] = { right: 0, total: 0 };
        subStats[q.mapel].total++;
        if (st.answers[idx] === q.kunci) {
          correct++;
          subStats[q.mapel].right++;
        }
      });
      st.correctCount = correct;
      st.subStats = subStats;
      const score = st.questions.length ? Math.round((correct / st.questions.length) * 100) : 0;
      const p = loadGradeProgress(st.kelas);
      p.history.unshift({ date: new Date().toLocaleString("id-ID"), score, correct, total: st.questions.length, scope: st.scope });
      saveGradeProgress(st.kelas, p);
      this.renderSmpSmaStageOnly();
    },

    /* ==================== BACKUP & RESTORE EXTENDED FOR SMP/SMA ==================== */
    exportFullBackup() {
      if (_prevExportBackup) {
        // Also persist an extended snapshot with SMP/SMA grades into localStorage before download?
        // Better: generate full backup directly including all existing keys + SMP/SMA keys!
        try {
          const payload = {
            version: "ABB-v15.1",
            exportedAt: new Date().toISOString(),
            progress_pknstan: this.progressStan,
            progress_snbt: this.progressSnbt,
            rj_sound_config: JSON.parse(localStorage.getItem("rj_sound_config") || "null"),
            platform_theme: localStorage.getItem("platform_theme") || "light",
            platform_font: localStorage.getItem("platform_font") || "16",
            rj_daily_goal: localStorage.getItem("rj_daily_goal") || "15",
            rj_if_then_plan: localStorage.getItem("rj_if_then_plan") || "",
            sd_grades: {},
            smpsma_grades: {}
          };
          for (let k = 1; k <= 6; k++) {
            const raw = localStorage.getItem("progress_sd_k" + k);
            if (raw) payload.sd_grades["k" + k] = JSON.parse(raw);
          }
          [7, 8, 9, 10, 11, 12].forEach(k => {
            const m = DATA.GRADE_META[k];
            const raw = localStorage.getItem(m.storageKey);
            if (raw) payload.smpsma_grades[m.storageKey] = JSON.parse(raw);
          });
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "ABB-Backup-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          if (this.showToast) this.showToast("⬇️ Backup lengkap (SD, SMP, SMA, SNBT, STAN) berhasil diunduh!");
          return;
        } catch (_) {}
        _prevExportBackup();
      }
    },

    importFullBackup(evt) {
      const file = evt && evt.target && evt.target.files && evt.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = JSON.parse(String(e.target.result || "{}"));
            if (data && data.smpsma_grades && typeof data.smpsma_grades === "object") {
              Object.keys(data.smpsma_grades).forEach(key => {
                if (/^progress_(smp|sma)_k(7|8|9|10|11|12)$/.test(key)) {
                  localStorage.setItem(key, JSON.stringify(data.smpsma_grades[key]));
                }
              });
            }
            if (data && data.sd_grades && typeof data.sd_grades === "object") {
              for (let k = 1; k <= 6; k++) {
                if (data.sd_grades["k" + k]) {
                  localStorage.setItem("progress_sd_k" + k, JSON.stringify(data.sd_grades["k" + k]));
                }
              }
            }
            this.updateHomeCards();
          } catch (_) {}
        };
        reader.readAsText(file);
      }
      if (_prevImportBackup) _prevImportBackup(evt);
    }
  });
})();
