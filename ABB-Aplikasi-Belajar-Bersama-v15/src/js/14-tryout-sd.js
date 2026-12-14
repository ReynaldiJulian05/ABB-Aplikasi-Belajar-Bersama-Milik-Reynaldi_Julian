/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/14-tryout-sd.js */
/* ============================================================================
   v14 TAHAP 1 UPGRADE PATCH (NON-DESTRUCTIVE):
   MODE TRY-OUT KHUSUS ANAK SD (KELAS 1–6)
   - Isolasi ketat per kelas: progress_sd_k1 s.d. progress_sd_k6
     (tryOutHistory, recentTryOutIds, mistakes, mistakeCache)
   - 3 Jenis Paket:
     A. Try-Out Per Mapel (Fase A: 8, Fase B: 10, Fase C: 9 mapel resmi)
     B. Try-Out Ulangan Gabungan (PAS/PAT Kelas X) + interleaveByKey
     C. Simulasi AKM / TKA SD (Khusus Kelas 4–6, Perkaban BSKAP No. 47/2025)
   - Adaptif per Fase: Fase A (10/25m, 15/35m, 3 opsi A–C, font >=18px, TTS),
     Fase B (15/35m, 20/45m, 4 opsi A–D), Fase C (20/45m, 30/75m, 4 opsi A–D)
   - Kustom jumlah soal (5–60), format (mixed/visual/text), sembunyikan timer
   - Anti-habis via SD_DATA['kelas' + k] + ABB_V13_ENGINE.Factory.generateBatch
     tanpa bocor antar kelas & tanpa fallback ke Matematika
   - Halaman hasil 0–100, status Tuntas (>=70%) + lencana SVG, rincian mapel/topik,
     simpan semua soal salah ke Buku Salah, dan pembahasan ramah cetak
   ============================================================================ */
(function applyV14Stage1SdTryOutPatch() {
  if (typeof app === "undefined") return;

  const SD_TO_SUBJECTS = {
    A: [
      "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "PJOK",
      "Seni Rupa", "Seni Musik", "Seni Tari", "Pendidikan Agama & Budi Pekerti"
    ],
    B: [
      "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPAS", "Bahasa Inggris",
      "PJOK", "Seni Rupa", "Seni Musik", "Seni Tari", "Pendidikan Agama & Budi Pekerti"
    ],
    C: [
      "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPAS", "Bahasa Inggris",
      "PJOK", "Seni Rupa", "Seni Musik", "Pendidikan Agama & Budi Pekerti"
    ]
  };

  const SD_FASE_DEFAULTS = {
    A: {
      optCount: 3,
      presets: [
        { count: 10, minutes: 25, label: "Standar Fase A (10 soal • 25 menit)" },
        { count: 15, minutes: 35, label: "Latihan Ekstra (15 soal • 35 menit)" }
      ],
      defaultCount: 10,
      defaultMinutes: 25,
      minPerQ: 2.5
    },
    B: {
      optCount: 4,
      presets: [
        { count: 15, minutes: 35, label: "Standar Fase B (15 soal • 35 menit)" },
        { count: 20, minutes: 45, label: "Latihan Ekstra (20 soal • 45 menit)" }
      ],
      defaultCount: 15,
      defaultMinutes: 35,
      minPerQ: 2.25
    },
    C: {
      optCount: 4,
      presets: [
        { count: 20, minutes: 45, label: "Standar Fase C (20 soal • 45 menit)" },
        { count: 30, minutes: 75, label: "Paket Penuh (30 soal • 75 menit)" }
      ],
      defaultCount: 20,
      defaultMinutes: 45,
      minPerQ: 2.5
    }
  };

  const _prevSwitchTab = app.switchTab.bind(app);
  const _prevOpenSdClass = app.openSdClass.bind(app);
  const _prevSelectMode = app.selectMode.bind(app);
  const _prevRenderTryOutSetup = app.renderTryOutSetup.bind(app);
  const _prevStartTryOut = app.startTryOut.bind(app);
  const _prevRenderCatQuestion = app.renderCatQuestion.bind(app);
  const _prevFinishTryOut = app.finishTryOut.bind(app);
  const _prevToggleTimerVis = app.toggleTryOutTimerVis.bind(app);

  function getSdKey(k) {
    return "progress_sd_k" + Number(k);
  }

  function readSdStore(k) {
    const base = {
      answers: {}, correctMap: {}, stars: 0, streak: 0,
      bookmarks: [], mistakes: [], mistakeCache: {},
      index: 0, lksDone: {}, tryOutHistory: [], recentTryOutIds: []
    };
    try {
      const raw = JSON.parse(localStorage.getItem(getSdKey(k)) || "null");
      if (raw && typeof raw === "object") {
        const merged = Object.assign(base, raw);
        if (!Array.isArray(merged.tryOutHistory)) merged.tryOutHistory = [];
        if (!Array.isArray(merged.recentTryOutIds)) merged.recentTryOutIds = [];
        if (!Array.isArray(merged.mistakes)) merged.mistakes = [];
        if (!merged.mistakeCache || typeof merged.mistakeCache !== "object") merged.mistakeCache = {};
        return merged;
      }
    } catch (_) {}
    return base;
  }

  function writeSdStore(k, data) {
    try { localStorage.setItem(getSdKey(k), JSON.stringify(data)); } catch (_) {}
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffleArr(arr) {
    if (window.ABB_V13_ENGINE && typeof window.ABB_V13_ENGINE.durstenfeldShuffle === "function") {
      return window.ABB_V13_ENGINE.durstenfeldShuffle(arr);
    }
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function interleaveArr(arr, keyFn) {
    if (window.ABB_V13_ENGINE && typeof window.ABB_V13_ENGINE.interleaveByKey === "function") {
      return window.ABB_V13_ENGINE.interleaveByKey(arr, keyFn);
    }
    return shuffleArr(arr);
  }

  function normalizeSdToQuestion(raw, kelas, optCount) {
    const rawOpts = Array.isArray(raw.options) ? raw.options : (Array.isArray(raw.opsi) ? raw.opsi : []);
    const mappedOpts = rawOpts.map(o => {
      if (o && typeof o === "object") {
        return { label: String(o.label != null ? o.label : ""), optionSvg: o.optionSvg || null };
      }
      return { label: String(o == null ? "" : o), optionSvg: null };
    });
    let ansIdx = typeof raw.answerIndex === "number" ? raw.answerIndex : (typeof raw.kunci === "number" ? raw.kunci : 0);
    let finalOpts = mappedOpts.slice(0, optCount);
    if (ansIdx >= optCount && mappedOpts[ansIdx]) {
      finalOpts[optCount - 1] = mappedOpts[ansIdx];
      ansIdx = optCount - 1;
    }
    if (ansIdx < 0 || ansIdx >= finalOpts.length) ansIdx = 0;

    const svgStr = (typeof raw.svg === "string" && raw.svg.trim().length > 0) ? raw.svg.trim() : null;
    const cat = raw.catatanBuku || {};
    return {
      id: raw.id || ("sdto-" + kelas + "-" + Math.random().toString(36).slice(2, 8)),
      mode: "sd",
      kelas: Number(kelas),
      mapel: raw.mapel || raw.subtes || "Umum",
      subtes: raw.mapel || raw.subtes || "Umum",
      topik: raw.topik || raw.mapel || "Latihan SD",
      kesulitan: raw.kesulitan || "Sesuai Fase",
      question: raw.question || raw.soal || "",
      soal: raw.question || raw.soal || "",
      ttsText: raw.ttsText || raw.question || raw.soal || "",
      svg: svgStr,
      options: finalOpts,
      opsi: finalOpts.map(o => o.label),
      opsiSvg: finalOpts.some(o => o.optionSvg) ? finalOpts.map(o => o.optionSvg || "") : null,
      answerIndex: ansIdx,
      kunci: ansIdx,
      tip: raw.tip || raw.tips || "",
      catatanBuku: {
        konsep: cat.konsep || raw.topik || raw.mapel || "",
        kenapaBenar: cat.kenapaBenar || raw.pembahasan || "",
        ringkasan: cat.ringkasan || ""
      },
      isGenerated: Boolean(raw.isGenerated)
    };
  }

  function matchFormat(q, fmt) {
    const hasSvg = Boolean(q.svg && String(q.svg).trim().length > 0);
    if (fmt === "visual") return hasSvg;
    if (fmt === "text") return !hasSvg;
    return true;
  }

  function canonSdSub(k, name) {
    if (window.ABB_V13_ENGINE && typeof window.ABB_V13_ENGINE.normalizeSubject === "function") {
      return window.ABB_V13_ENGINE.normalizeSubject("sd_k" + k, name) || name;
    }
    return name;
  }

  function pullForSubject(k, subjectName, needed, fmt, recentSet, usedSigs, optCount) {
    if (needed <= 0) return [];
    const targetCanon = canonSdSub(k, subjectName);
    const staticRaw = (typeof SD_DATA !== "undefined" && Array.isArray(SD_DATA["kelas" + k])) ? SD_DATA["kelas" + k] : [];
    const matchingStatic = staticRaw.filter(q => canonSdSub(k, q.mapel || q.subtes) === targetCanon && matchFormat(q, fmt));

    const freshStatic = shuffleArr(matchingStatic.filter(q => !recentSet.has(q.id)));
    const picked = [];
    const eng = window.ABB_V13_ENGINE;
    const sigOf = q => (eng && typeof eng.questionSignature === "function")
      ? eng.questionSignature(Object.assign({ mode: "sd", kelas: k }, q))
      : `${k}|${targetCanon}|${(q.question || "").toLowerCase().trim()}`;

    for (const q of freshStatic) {
      if (picked.length >= needed) break;
      const sg = sigOf(q);
      if (usedSigs.has(sg)) continue;
      usedSigs.add(sg);
      picked.push(normalizeSdToQuestion(q, k, optCount));
    }

    const deficit = needed - picked.length;
    if (deficit > 0 && eng && eng.Factory && typeof eng.Factory.generateBatch === "function") {
      const seenHashes = new Set(usedSigs);
      const res = eng.Factory.generateBatch({
        mode: "sd",
        kelas: Number(k),
        subject: targetCanon,
        displaySubject: subjectName,
        format: fmt,
        count: deficit,
        seenHashes: seenHashes
      });
      if (res && Array.isArray(res.items)) {
        for (const it of res.items) {
          if (picked.length >= needed) break;
          if (Number(it.kelas) !== Number(k)) continue;
          if (canonSdSub(k, it.mapel || it.subtes) !== targetCanon) continue;
          const sg = sigOf(it);
          usedSigs.add(sg);
          picked.push(normalizeSdToQuestion(it, k, optCount));
        }
      }
    }

    // Only reuse older static items of the EXACT same class & subject if engine is missing
    if (picked.length < needed) {
      const olderStatic = shuffleArr(matchingStatic.filter(q => recentSet.has(q.id)));
      for (const q of olderStatic) {
        if (picked.length >= needed) break;
        const sg = sigOf(q);
        if (usedSigs.has(sg)) continue;
        usedSigs.add(sg);
        picked.push(normalizeSdToQuestion(q, k, optCount));
      }
    }
    return picked;
  }

  function updateNavLabelsForMode(mode, kelas) {
    const toBtn = document.querySelector('#workspaceNav .tab-btn[data-tab="tryout"]');
    if (!toBtn) return;
    if (mode === "SD" && kelas) {
      toBtn.textContent = `⏱️ 3. Mode Try-Out (SD K${kelas})`;
    } else {
      toBtn.textContent = "⏱️ 3. Mode Try-Out";
    }
  }

  function ensureSdWorkspaceHeaderTryOutBtn(kelas) {
    const btn = document.getElementById("sdOpenTryOutHeaderBtn");
    if (btn) {
      btn.textContent = `⏱️ Try-Out Kelas ${kelas}`;
    }
  }

  function buildResultBadgeSvg(passed) {
    if (passed) {
      return `<svg viewBox="0 0 96 96" width="84" height="84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Piala Tuntas" style="flex-shrink:0;">
        <circle cx="48" cy="48" r="44" fill="#fef08a" stroke="#eab308" stroke-width="4"/>
        <path d="M30 26 H66 V44 C66 56 58 63 48 63 C38 63 30 56 30 44 Z" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
        <path d="M30 32 H20 C20 44 25 50 31 50" fill="none" stroke="#b45309" stroke-width="3"/>
        <path d="M66 32 H76 C76 44 71 50 65 50" fill="none" stroke="#b45309" stroke-width="3"/>
        <rect x="43" y="62" width="10" height="11" fill="#b45309"/>
        <rect x="33" y="72" width="30" height="7" rx="3" fill="#92400e"/>
        <polygon points="48,33 51,41 60,41 53,46 55,54 48,49 41,54 43,46 36,41 45,41" fill="#fffbeb"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 96 96" width="84" height="84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semangat Latihan" style="flex-shrink:0;">
      <circle cx="48" cy="48" r="44" fill="#fed7aa" stroke="#ea580c" stroke-width="4"/>
      <polygon points="48,20 56,38 76,40 61,53 65,72 48,62 31,72 35,53 20,40 40,38" fill="#f59e0b" stroke="#c2410c" stroke-width="3"/>
      <circle cx="41" cy="46" r="3" fill="#7c2d12"/>
      <circle cx="55" cy="46" r="3" fill="#7c2d12"/>
      <path d="M41 55 Q48 61 55 55" fill="none" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  Object.assign(app, {
    sdToConfig: {
      pkgType: "GABUNGAN",
      mapel: "Matematika",
      akmSubject: "GABUNGAN",
      akmPreset: "mini",
      count: 10,
      minutes: 25,
      format: "mixed"
    },

    selectMode(mode, initialTab) {
      updateNavLabelsForMode(mode, null);
      return _prevSelectMode(mode, initialTab);
    },

    openSdClass(k) {
      const res = _prevOpenSdClass(k);
      const kelas = Number(k);
      if (SD_CLASS_META && SD_CLASS_META[kelas]) {
        const nav = document.getElementById("workspaceNav");
        if (nav) nav.style.display = "block";
        document.querySelectorAll("#workspaceNav .tab-btn").forEach(b => {
          b.classList.toggle("active", b.getAttribute("data-tab") === "belajar");
        });
        updateNavLabelsForMode("SD", kelas);
        ensureSdWorkspaceHeaderTryOutBtn(kelas);
      }
      return res;
    },

    openSdTryOut(k) {
      if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (_) {} }
      const kelas = Number(k || this.sdActiveClass || 1);
      if (!SD_CLASS_META || !SD_CLASS_META[kelas]) return;
      this.activeMode = "SD";
      this.sdActiveClass = kelas;
      const meta = SD_CLASS_META[kelas];
      const fDef = SD_FASE_DEFAULTS[meta.fase] || SD_FASE_DEFAULTS.A;
      const subs = SD_TO_SUBJECTS[meta.fase] || SD_TO_SUBJECTS.A;

      this.sdToConfig.count = fDef.defaultCount;
      this.sdToConfig.minutes = fDef.defaultMinutes;
      if (!subs.includes(this.sdToConfig.mapel)) this.sdToConfig.mapel = subs[0];
      if (kelas < 4 && this.sdToConfig.pkgType === "AKM_TKA") this.sdToConfig.pkgType = "GABUNGAN";

      const nav = document.getElementById("workspaceNav");
      if (nav) nav.style.display = "block";
      document.getElementById("homeSwitchBtn").style.display = "inline-flex";
      document.getElementById("activeModeBadge").textContent = `SD KELAS ${kelas}`;
      document.getElementById("activeModeSubtitle").textContent = `Simulasi Try-Out SD Kelas ${kelas} (Fase ${meta.fase}) • ${meta.storageKey}`;
      updateNavLabelsForMode("SD", kelas);

      document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
      document.getElementById("view-tryout").classList.add("active");
      document.querySelectorAll("#workspaceNav .tab-btn").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-tab") === "tryout");
      });

      this.renderTryOutSetup();
      this.updateBreadcrumb([
        { label: "🏠 Beranda", action: "app.goHome()" },
        { label: "🎒 Mode SD", action: "app.openSdMode()" },
        { label: `Kelas ${kelas} (Fase ${meta.fase})`, action: `app.openSdClass(${kelas})` },
        { label: `⏱️ Simulasi Try-Out SD Kelas ${kelas} (Fase ${meta.fase})` }
      ]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    switchTab(tabId) {
      if (this.activeMode === "SD") {
        const kelas = Number(this.sdActiveClass || 1);
        if (this.toState && !this.toState.finished && tabId !== "tryout") {
          if (!confirm("Sesi Try-Out SD sedang berjalan. Yakin ingin pindah tab?")) return;
          clearInterval(this.toTimerId);
          this.toState = null;
        }
        if (tabId === "tryout") {
          this.openSdTryOut(kelas);
          return;
        }
        if (tabId === "belajar") {
          this.openSdClass(kelas);
          return;
        }
        if (tabId === "materi") {
          this.openSdClass(kelas);
          if (typeof this.sdSetActivity === "function") this.sdSetActivity("lks");
          document.querySelectorAll("#workspaceNav .tab-btn").forEach(b => {
            b.classList.toggle("active", b.getAttribute("data-tab") === "materi");
          });
          return;
        }
        if (tabId === "analitik") {
          this.openSdClass(kelas);
          if (typeof this.sdSetActivity === "function") this.sdSetActivity("mistakes");
          document.querySelectorAll("#workspaceNav .tab-btn").forEach(b => {
            b.classList.toggle("active", b.getAttribute("data-tab") === "analitik");
          });
          return;
        }
        // referensi / pengaturan tetap memakai alur global tanpa kehilangan activeMode SD
        if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (_) {} }
        document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
        const target = document.getElementById("view-" + tabId);
        if (target) target.classList.add("active");
        document.querySelectorAll("#workspaceNav .tab-btn").forEach(b => {
          b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
        });
        if (tabId === "referensi") this.renderReferences(this.activeRefFilter || "SD");
        if (tabId === "pengaturan" && typeof this.renderSdSettingsStorage === "function") this.renderSdSettingsStorage();
        return;
      }
      return _prevSwitchTab(tabId);
    },

    sdToSelectPkg(pkgType) {
      const k = Number(this.sdActiveClass || 1);
      if (pkgType === "AKM_TKA" && k < 4) return;
      this.sdToConfig.pkgType = pkgType;
      const meta = SD_CLASS_META[k];
      const fDef = SD_FASE_DEFAULTS[meta.fase];
      if (pkgType === "AKM_TKA") {
        if (this.sdToConfig.akmPreset === "standard") {
          this.sdToConfig.count = 30;
          this.sdToConfig.minutes = 75;
        } else {
          this.sdToConfig.count = 15;
          this.sdToConfig.minutes = 35;
        }
      } else {
        this.sdToConfig.count = fDef.defaultCount;
        this.sdToConfig.minutes = fDef.defaultMinutes;
      }
      this.renderTryOutSetup();
    },

    sdToSelectPreset(count, minutes, akmKey) {
      this.sdToConfig.count = Number(count);
      this.sdToConfig.minutes = Number(minutes);
      if (akmKey) this.sdToConfig.akmPreset = akmKey;
      this.renderTryOutSetup();
    },

    sdToOnCustomCount(val) {
      const k = Number(this.sdActiveClass || 1);
      const fDef = SD_FASE_DEFAULTS[SD_CLASS_META[k].fase];
      const n = Math.min(60, Math.max(5, parseInt(val, 10) || fDef.defaultCount));
      this.sdToConfig.count = n;
      this.sdToConfig.minutes = Math.max(10, Math.round(n * fDef.minPerQ));
      const hint = document.getElementById("sdToCustomHint");
      if (hint) {
        hint.textContent = (parseInt(val, 10) > 60)
          ? `Maksimal 60 soal per Try-Out SD (disesuaikan ke 60 soal • ${this.sdToConfig.minutes} menit).`
          : `Durasi otomatis disarankan: ${this.sdToConfig.minutes} menit.`;
      }
      const durEl = document.getElementById("sdToDurationInput");
      if (durEl) durEl.value = this.sdToConfig.minutes;
    },

    sdToSelectFormat(fmt) {
      this.sdToConfig.format = fmt;
      this.renderTryOutSetup();
    },

    renderTryOutSetup() {
      if (this.activeMode === "SD") {
        const k = Number(this.sdActiveClass || 1);
        const meta = SD_CLASS_META[k] || SD_CLASS_META[1];
        const fDef = SD_FASE_DEFAULTS[meta.fase];
        const subs = SD_TO_SUBJECTS[meta.fase];
        const cfg = this.sdToConfig;
        const store = readSdStore(k);
        const staticCount = (typeof SD_DATA !== "undefined" && Array.isArray(SD_DATA["kelas" + k])) ? SD_DATA["kelas" + k].length : 0;

        document.getElementById("tryoutActive").style.display = "none";
        document.getElementById("tryoutResult").style.display = "none";
        const setup = document.getElementById("tryoutSetup");
        setup.style.display = "block";
        updateNavLabelsForMode("SD", k);

        const canAkm = k >= 4;
        const pkgDetailHtml = cfg.pkgType === "MAPEL"
          ? `<div>
              <label class="field-label" for="sdToMapelSelect">Pilih 1 Mata Pelajaran Resmi (Kelas ${k} • ${subs.length} Mapel)</label>
              <select id="sdToMapelSelect" onchange="app.sdToConfig.mapel = this.value">
                ${subs.map(s => `<option value="${escHtml(s)}" ${cfg.mapel === s ? "selected" : ""}>${escHtml(s)}</option>`).join("")}
              </select>
            </div>`
          : cfg.pkgType === "AKM_TKA"
            ? `<div class="grid-2">
                <div>
                  <label class="field-label" for="sdToAkmSubSelect">Bidang Uji AKM / TKA SD</label>
                  <select id="sdToAkmSubSelect" onchange="app.sdToConfig.akmSubject = this.value">
                    <option value="GABUNGAN" ${cfg.akmSubject === "GABUNGAN" ? "selected" : ""}>Gabungan Literasi &amp; Numerasi (50% : 50%)</option>
                    <option value="Matematika" ${cfg.akmSubject === "Matematika" ? "selected" : ""}>Matematika SD (Numerasi)</option>
                    <option value="Bahasa Indonesia" ${cfg.akmSubject === "Bahasa Indonesia" ? "selected" : ""}>Bahasa Indonesia SD (Literasi)</option>
                  </select>
                </div>
                <div>
                  <label class="field-label">Paket Resmi AKM / TKA SD</label>
                  <div class="v13-chip-row">
                    <button type="button" class="v13-chip ${cfg.count === 15 && cfg.minutes === 35 ? "active" : ""}" onclick="app.sdToSelectPreset(15, 35, 'mini')">Paket Mini (15 soal • 35 mnt)</button>
                    <button type="button" class="v13-chip ${cfg.count === 30 && cfg.minutes === 75 ? "active" : ""}" onclick="app.sdToSelectPreset(30, 75, 'standard')">Paket Standar (30 soal • 75 mnt)</button>
                  </div>
                </div>
              </div>`
            : `<div style="padding:10px 12px; border-radius:10px; background:var(--surface-alt); border:1px dashed var(--border); font-size:0.86rem;">
                🌈 <strong>Ulangan Gabungan (PAS/PAT Kelas ${k}):</strong> Mengambil soal secara proporsional dari seluruh <strong>${subs.length} mata pelajaran resmi</strong> Kelas ${k} saja, lalu diacak berjarak dengan <code>interleaveByKey</code>.
              </div>`;

        const presetRowHtml = cfg.pkgType === "AKM_TKA" ? "" : `
          <div>
            <label class="field-label">Preset Jumlah Soal &amp; Durasi (Fase ${meta.fase})</label>
            <div class="v13-chip-row">
              ${fDef.presets.map(p => `<button type="button" class="v13-chip ${cfg.count === p.count && cfg.minutes === p.minutes ? "active" : ""}" onclick="app.sdToSelectPreset(${p.count}, ${p.minutes})">${p.label}</button>`).join("")}
            </div>
          </div>`;

        const historyRows = store.tryOutHistory.slice(0, 6).map((h, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${escHtml(h.date || "-")}</td>
            <td>${escHtml(h.pkgLabel || "-")}</td>
            <td><strong>${h.score}</strong> / 100</td>
            <td>${h.correct}B / ${h.wrong}S / ${h.blank}K</td>
            <td><span class="badge ${h.score >= 70 ? "badge-mudah" : "badge-sedang"}">${h.score >= 70 ? "⭐ Tuntas" : "💪 Perlu Latihan"}</span></td>
          </tr>`).join("");

        setup.innerHTML = `
          <div class="card-header">
            <div>
              <span class="badge" style="background:${meta.color}; color:#fff; margin-bottom:4px;">FASE ${meta.fase} &bull; ${meta.usia} &bull; ${fDef.optCount} OPSI (A–${fDef.optCount === 3 ? "C" : "D"})</span>
              <h2 class="card-title" style="font-size:1.28rem;">⏱️ Simulasi Try-Out SD Kelas ${k} (Fase ${meta.fase})</h2>
              <small style="color:var(--text-muted);">Penyimpanan terisolasi: <code>${meta.storageKey}</code> &bull; ${staticCount} soal statis + generator offline anti-habis <code>ABB_V13_ENGINE</code>.</small>
            </div>
            <button type="button" class="btn btn-sm" onclick="app.openSdClass(${k})">⬅️ Kembali ke Belajar Kelas ${k}</button>
          </div>

          <div class="grid-2" style="margin-bottom:10px;">
            <div>
              <label class="field-label" for="toParticipant">Nama Siswa</label>
              <input type="text" id="toParticipant" value="Siswa Hebat Kelas ${k}" />
            </div>
            <div>
              <label class="field-label" for="sdToClassQuickSwitch">Pindah Kelas SD</label>
              <select id="sdToClassQuickSwitch" onchange="app.openSdTryOut(Number(this.value))">
                ${[1,2,3,4,5,6].map(num => `<option value="${num}" ${num === k ? "selected" : ""}>Kelas ${num} SD — Fase ${SD_CLASS_META[num].fase}</option>`).join("")}
              </select>
            </div>
          </div>

          <label class="field-label">Pilih Jenis Paket Try-Out SD:</label>
          <div class="sd-to-pkg-grid">
            <button type="button" class="sd-to-pkg-card ${cfg.pkgType === "MAPEL" ? "active" : ""}" onclick="app.sdToSelectPkg('MAPEL')">
              <strong>A. Try-Out Per Mapel</strong>
              <small style="color:var(--text-muted);">Fokus 1 mata pelajaran resmi Kelas ${k} (${subs.length} mapel).</small>
            </button>
            <button type="button" class="sd-to-pkg-card ${cfg.pkgType === "GABUNGAN" ? "active" : ""}" onclick="app.sdToSelectPkg('GABUNGAN')">
              <strong>B. Ulangan Gabungan (PAS/PAT)</strong>
              <small style="color:var(--text-muted);">Campuran proporsional semua ${subs.length} mapel Kelas ${k}.</small>
            </button>
            <button type="button" class="sd-to-pkg-card ${cfg.pkgType === "AKM_TKA" ? "active" : ""}" ${canAkm ? "" : "disabled"} onclick="app.sdToSelectPkg('AKM_TKA')">
              <strong>C. Simulasi AKM / TKA SD</strong>
              <small style="color:var(--text-muted);">${canAkm ? "Acuan Perkaban BSKAP No. 47/2025 (Literasi & Numerasi)." : "🔒 Khusus Kelas 4–6 SD."}</small>
            </button>
          </div>

          <div style="margin-bottom:14px;">${pkgDetailHtml}</div>

          <div class="grid-3" style="margin-bottom:14px; align-items:start;">
            ${presetRowHtml}
            <div>
              <label class="field-label" for="sdToCustomCountInput">Jumlah Soal Kustom (5–60)</label>
              <div style="display:flex; gap:8px; align-items:center;">
                <input type="number" id="sdToCustomCountInput" min="5" max="60" value="${cfg.count}" oninput="app.sdToOnCustomCount(this.value)" style="width:92px; font-weight:700;" />
                <label style="font-size:0.82rem; color:var(--text-muted);">Durasi (mnt):</label>
                <input type="number" id="sdToDurationInput" min="5" max="150" value="${cfg.minutes}" onchange="app.sdToConfig.minutes = Math.min(150, Math.max(5, parseInt(this.value,10) || ${cfg.minutes}))" style="width:78px; font-weight:700;" />
              </div>
              <small id="sdToCustomHint" style="color:var(--warning); display:block; margin-top:4px;"></small>
            </div>
            <div>
              <label class="field-label">Format Soal</label>
              <div class="v13-chip-row">
                <button type="button" class="v13-chip ${cfg.format === "mixed" ? "active" : ""}" onclick="app.sdToSelectFormat('mixed')">🎲 Campuran</button>
                <button type="button" class="v13-chip ${cfg.format === "visual" ? "active" : ""}" onclick="app.sdToSelectFormat('visual')">🖼️ Gambar</button>
                <button type="button" class="v13-chip ${cfg.format === "text" ? "active" : ""}" onclick="app.sdToSelectFormat('text')">📝 Teks</button>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
            <button type="button" class="btn btn-primary" style="background:#d97706; border-color:#b45309; font-size:0.98rem; padding:10px 18px;" onclick="app.startTryOut()">🚀 Mulai Try-Out SD Kelas ${k} (${cfg.count} Soal • ${cfg.minutes} Menit)</button>
            <button type="button" class="btn btn-sm" onclick="app.runBreathCue()">🧘 Napas Fokus 12 Detik</button>
            <span id="breathCueText" style="font-size:0.82rem; color:var(--text-muted);">Selama ujian, tips &amp; catatan disembunyikan. Timer bisa disembunyikan agar tenang.</span>
          </div>

          <div style="margin-top:18px; padding-top:14px; border-top:1px solid var(--border);">
            <strong style="font-size:0.92rem;">📜 Riwayat Try-Out Kelas ${k} (${store.tryOutHistory.length} sesi tersimpan di <code>${meta.storageKey}</code>)</strong>
            ${store.tryOutHistory.length ? `
              <div class="table-wrap" style="margin-top:8px;">
                <table>
                  <thead><tr><th>#</th><th>Tanggal</th><th>Paket</th><th>Skor</th><th>Rincian</th><th>Status</th></tr></thead>
                  <tbody>${historyRows}</tbody>
                </table>
              </div>` : `<p style="font-size:0.85rem; color:var(--text-muted); margin:6px 0 0;">Belum ada riwayat Try-Out untuk Kelas ${k}. Yuk coba paket pertamamu!</p>`}
          </div>
        `;
        return;
      }
      return _prevRenderTryOutSetup();
    },

    startTryOut() {
      if (this.activeMode === "SD") {
        if (typeof IntegrityGuard !== "undefined" && IntegrityGuard.verify && !IntegrityGuard.verify()) return;
        const k = Number(this.sdActiveClass || 1);
        const meta = SD_CLASS_META[k] || SD_CLASS_META[1];
        const fDef = SD_FASE_DEFAULTS[meta.fase];
        const subs = SD_TO_SUBJECTS[meta.fase];
        const cfg = this.sdToConfig;

        const participantEl = document.getElementById("toParticipant");
        const participant = (participantEl && participantEl.value.trim()) || `Siswa Kelas ${k}`;
        const countEl = document.getElementById("sdToCustomCountInput");
        const durEl = document.getElementById("sdToDurationInput");
        const count = Math.min(60, Math.max(5, parseInt(countEl ? countEl.value : cfg.count, 10) || fDef.defaultCount));
        const minutes = Math.min(150, Math.max(5, parseInt(durEl ? durEl.value : cfg.minutes, 10) || fDef.defaultMinutes));
        const fmt = cfg.format || "mixed";

        const store = readSdStore(k);
        const recentSet = new Set(store.recentTryOutIds || []);
        const usedSigs = new Set();
        let questions = [];
        let pkgLabel = "";

        if (cfg.pkgType === "MAPEL") {
          const selEl = document.getElementById("sdToMapelSelect");
          const chosenMapel = (selEl && selEl.value) || cfg.mapel || subs[0];
          cfg.mapel = chosenMapel;
          pkgLabel = `Per Mapel: ${chosenMapel}`;
          questions = pullForSubject(k, chosenMapel, count, fmt, recentSet, usedSigs, fDef.optCount);
        } else if (cfg.pkgType === "AKM_TKA" && k >= 4) {
          const akmEl = document.getElementById("sdToAkmSubSelect");
          const akmSub = (akmEl && akmEl.value) || cfg.akmSubject || "GABUNGAN";
          cfg.akmSubject = akmSub;
          if (akmSub === "GABUNGAN") {
            pkgLabel = `Simulasi AKM/TKA SD (Literasi & Numerasi)`;
            const nBin = Math.ceil(count / 2);
            const nMtk = count - nBin;
            const pBin = pullForSubject(k, "Bahasa Indonesia", nBin, fmt, recentSet, usedSigs, fDef.optCount);
            const pMtk = pullForSubject(k, "Matematika", nMtk, fmt, recentSet, usedSigs, fDef.optCount);
            questions = interleaveArr(pBin.concat(pMtk), q => q.mapel);
          } else {
            pkgLabel = `Simulasi AKM/TKA SD (${akmSub})`;
            questions = pullForSubject(k, akmSub, count, fmt, recentSet, usedSigs, fDef.optCount);
          }
        } else {
          pkgLabel = `Ulangan Gabungan (PAS/PAT Kelas ${k})`;
          const shuffledSubs = shuffleArr(subs);
          const quotaMap = {};
          shuffledSubs.forEach(s => { quotaMap[s] = 0; });
          for (let i = 0; i < count; i++) {
            const s = shuffledSubs[i % shuffledSubs.length];
            quotaMap[s] += 1;
          }
          for (const s of shuffledSubs) {
            if (quotaMap[s] > 0) {
              questions = questions.concat(pullForSubject(k, s, quotaMap[s], fmt, recentSet, usedSigs, fDef.optCount));
            }
          }
          questions = interleaveArr(questions, q => q.mapel);
        }

        if (!questions.length) {
          alert("Maaf, soal Try-Out tidak dapat disusun. Pastikan format soal sesuai atau muat ulang halaman.");
          return;
        }

        // Strict class isolation assertion
        questions = questions.filter(q => Number(q.kelas) === k).slice(0, count);

        // Save recent IDs per class (max 120)
        const updatedRecent = questions.map(q => q.id).concat(store.recentTryOutIds || []);
        store.recentTryOutIds = Array.from(new Set(updatedRecent)).slice(0, 120);
        writeSdStore(k, store);

        this.timerHidden = false;
        this._fiveMinWarned = false;
        this.toState = {
          isSd: true,
          sdKelas: k,
          sdFase: meta.fase,
          optCount: fDef.optCount,
          pkgType: cfg.pkgType,
          pkgLabel: pkgLabel,
          format: fmt,
          participant: participant,
          questions: questions,
          answers: {},
          doubts: {},
          currentIdx: 0,
          remainingSec: minutes * 60,
          totalSec: minutes * 60,
          finished: false,
          savedMistakes: false,
          timeSpent: {}
        };
        this._catQuestionStartMs = Date.now();

        document.getElementById("tryoutSetup").style.display = "none";
        document.getElementById("tryoutResult").style.display = "none";
        const activeDiv = document.getElementById("tryoutActive");
        activeDiv.style.display = "block";
        activeDiv.className = "sd-to-stage-fase-" + meta.fase.toLowerCase();

        document.getElementById("catParticipantLabel").textContent = participant;
        const trackEl = document.getElementById("catTrackLabel");
        trackEl.textContent = `SD Kelas ${k} (Fase ${meta.fase}) • ${pkgLabel}`;
        trackEl.className = "badge";
        trackEl.style.cssText = `background:${meta.color}; color:#fff;`;
        document.getElementById("catTotalCount").textContent = questions.length;
        const timerEl = document.getElementById("catTimer");
        if (timerEl) timerEl.style.visibility = "visible";
        const tBtn = document.getElementById("toggleTimerVisBtn");
        if (tBtn) tBtn.textContent = "🙈 Sembunyikan Timer";

        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.chime) SoundEffectEngine.chime();
        this.renderCatQuestion();
        this.renderCatNumGrid();
        this.startTryOutTimer();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const activeDiv = document.getElementById("tryoutActive");
      if (activeDiv) activeDiv.className = "";
      const tBtn = document.getElementById("toggleTimerVisBtn");
      if (tBtn) tBtn.textContent = "👁️";
      return _prevStartTryOut();
    },

    toggleTryOutTimerVis() {
      _prevToggleTimerVis();
      if (this.toState && this.toState.isSd) {
        const btn = document.getElementById("toggleTimerVisBtn");
        if (btn) btn.textContent = this.timerHidden ? "👁️ Tampilkan Timer" : "🙈 Sembunyikan Timer";
      }
    },

    sdToSpeakCurrent() {
      if (!this.toState || !this.toState.isSd) return;
      const q = this.toState.questions[this.toState.currentIdx];
      if (!q) return;
      if (window.ABB_V13_ENGINE && typeof window.ABB_V13_ENGINE.speak === "function") {
        window.ABB_V13_ENGINE.speak(q.ttsText || q.question, this.toState.sdKelas);
      }
    },

    renderCatQuestion() {
      if (this.toState && this.toState.isSd) {
        if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (_) {} }
        const st = this.toState;
        const i = st.currentIdx;
        const q = st.questions[i];
        const sel = st.answers[i];
        const letters = ["A", "B", "C", "D"];
        const card = document.getElementById("catQuestionCard");
        if (!card || !q) return;

        const answeredCount = Object.keys(st.answers).length;
        const doubtCount = Object.values(st.doubts).filter(Boolean).length;
        const aEl = document.getElementById("catAnsweredCount");
        const dEl = document.getElementById("catDoubtCount");
        if (aEl) aEl.textContent = answeredCount;
        if (dEl) dEl.textContent = doubtCount;

        const svgHtml = q.svg ? `<div class="sd-svg-stage">${q.svg}</div>` : "";
        const ttsBtnHtml = `<button type="button" class="btn btn-sm" style="background:var(--primary-soft); color:var(--primary); border-color:var(--primary);" onclick="app.sdToSpeakCurrent()">🔊 Dengarkan Soal</button>`;

        // Note: tips & catatanBuku are intentionally HIDDEN during active Try-Out
        card.innerHTML = `
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="badge" style="background:#d97706; color:#fff;">Soal ${i + 1} / ${st.questions.length}</span>
              <span class="badge badge-twk">${escHtml(q.mapel)}</span>
              <span class="badge" style="background:var(--surface-alt); color:var(--text-muted); border:1px solid var(--border);">${escHtml(q.topik)}</span>
            </div>
            ${ttsBtnHtml}
          </div>
          ${svgHtml}
          <div class="question-text">${escHtml(q.question)}</div>
          <div class="options-list">
            ${q.options.slice(0, st.optCount).map((opt, oi) => `
              <button type="button" class="option-item ${sel === oi ? "selected" : ""}" onclick="app.selectCatOption(${oi})">
                <span class="option-letter">${letters[oi]}</span>
                <span class="opt-svg-wrap">
                  ${opt.optionSvg ? `<span class="opt-svg-thumb">${opt.optionSvg}</span>` : ""}
                  <span>${escHtml(opt.label)}</span>
                </span>
              </button>`).join("")}
          </div>
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-top:18px; padding-top:12px; border-top:1px solid var(--border);">
            <button type="button" class="btn btn-sm" ${i === 0 ? "disabled" : ""} onclick="app.goToCatQuestion(${i - 1})">⬅️ Sebelumnya</button>
            <button type="button" class="btn btn-warning btn-sm" onclick="app.toggleCatDoubt(${i})">${st.doubts[i] ? "🟨 Hapus Ragu" : "🟨 Tandai Ragu"}</button>
            ${i < st.questions.length - 1
              ? `<button type="button" class="btn btn-primary btn-sm" onclick="app.goToCatQuestion(${i + 1})">Selanjutnya ➡️</button>`
              : `<button type="button" class="btn btn-success btn-sm" onclick="app.confirmFinishTryOut()">🏁 Kumpulkan Jawaban</button>`}
          </div>
        `;
        return;
      }
      return _prevRenderCatQuestion();
    },

    sdToSaveAllMistakes() {
      const st = this.toState;
      if (!st || !st.isSd) return;
      const k = st.sdKelas;
      const store = readSdStore(k);
      let added = 0;
      st.questions.forEach((q, i) => {
        if (st.answers[i] !== q.answerIndex) {
          if (!store.mistakes.includes(q.id)) {
            store.mistakes.push(q.id);
            added += 1;
          }
          store.mistakeCache[q.id] = q;
        }
      });
      writeSdStore(k, store);
      st.savedMistakes = true;
      const btn = document.getElementById("sdToSaveMistakesBtn");
      if (btn) {
        btn.disabled = true;
        btn.textContent = `✅ Tersimpan ke Buku Salah Kelas ${k} (+${added} baru)`;
      }
      if (typeof this.showToast === "function") {
        this.showToast(`📕 ${added} soal salah ditambahkan ke Buku Salah Kelas ${k} (${getSdKey(k)})!`);
      }
    },

    finishTryOut() {
      if (this.toState && this.toState.isSd) {
        if (this.toTimerId) clearInterval(this.toTimerId);
        if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (_) {} }
        const st = this.toState;
        st.finished = true;
        const k = st.sdKelas;
        const meta = SD_CLASS_META[k] || SD_CLASS_META[1];
        const letters = ["A", "B", "C", "D"];

        let correct = 0, wrong = 0, blank = 0;
        const byMapel = {};
        const byTopik = {};
        st.questions.forEach((q, i) => {
          const ans = st.answers[i];
          const isBlank = typeof ans !== "number";
          const isOk = !isBlank && ans === q.answerIndex;
          if (isBlank) blank += 1;
          else if (isOk) correct += 1;
          else wrong += 1;

          if (!byMapel[q.mapel]) byMapel[q.mapel] = { total: 0, correct: 0 };
          byMapel[q.mapel].total += 1;
          if (isOk) byMapel[q.mapel].correct += 1;

          const tKey = `${q.mapel} — ${q.topik}`;
          if (!byTopik[tKey]) byTopik[tKey] = { total: 0, correct: 0 };
          byTopik[tKey].total += 1;
          if (isOk) byTopik[tKey].correct += 1;
        });

        const total = Math.max(1, st.questions.length);
        const score = Math.round((correct / total) * 100);
        const passed = score >= 70;
        const usedSec = Math.max(0, st.totalSec - st.remainingSec);
        const usedMin = Math.floor(usedSec / 60);
        const usedRem = usedSec % 60;

        // Persist isolated Try-Out history inside progress_sd_k{k}
        const store = readSdStore(k);
        const nowStr = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
        store.tryOutHistory.unshift({
          date: nowStr,
          participant: st.participant,
          pkgType: st.pkgType,
          pkgLabel: st.pkgLabel,
          format: st.format,
          total: total,
          correct: correct,
          wrong: wrong,
          blank: blank,
          score: score,
          passed: passed,
          durationSec: usedSec
        });
        store.tryOutHistory = store.tryOutHistory.slice(0, 30);
        if (passed) store.stars = (store.stars || 0) + Math.max(1, Math.round(correct / 2));
        writeSdStore(k, store);

        if (typeof SoundEffectEngine !== "undefined") {
          if (passed && SoundEffectEngine.chime) SoundEffectEngine.chime();
        }

        const mapelRows = Object.entries(byMapel).map(([m, s]) => {
          const pct = Math.round((s.correct / s.total) * 100);
          return `<tr>
            <td><strong>${escHtml(m)}</strong></td>
            <td>${s.correct} / ${s.total}</td>
            <td><strong>${pct}%</strong><div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${pct >= 70 ? "#16a34a" : "#d97706"};"></div></div></td>
          </tr>`;
        }).join("");

        const topikRows = Object.entries(byTopik).map(([t, s]) => {
          const pct = Math.round((s.correct / s.total) * 100);
          return `<tr>
            <td>${escHtml(t)}</td>
            <td>${s.correct} / ${s.total}</td>
            <td><span class="badge ${pct >= 70 ? "badge-mudah" : "badge-sulit"}">${pct}%</span></td>
          </tr>`;
        }).join("");

        const reviewHtml = st.questions.map((q, i) => {
          const ans = st.answers[i];
          const isBlank = typeof ans !== "number";
          const isOk = !isBlank && ans === q.answerIndex;
          const cls = isBlank ? "empty" : (isOk ? "ok" : "bad");
          const statusLbl = isBlank ? "⬜ Kosong" : (isOk ? "✅ Benar" : "❌ Salah");
          const userAnsText = isBlank ? "Tidak dijawab" : `${letters[ans]}. ${q.options[ans] ? q.options[ans].label : ""}`;
          const rightAnsText = `${letters[q.answerIndex]}. ${q.options[q.answerIndex] ? q.options[q.answerIndex].label : ""}`;
          return `<div class="sd-to-review-item ${cls}">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; margin-bottom:6px;">
              <div><strong>No. ${i + 1}</strong> &bull; <span class="badge badge-twk">${escHtml(q.mapel)}</span> <small style="color:var(--text-muted);">${escHtml(q.topik)}</small></div>
              <strong>${statusLbl}</strong>
            </div>
            ${q.svg ? `<div class="sd-svg-stage" style="max-width:340px;">${q.svg}</div>` : ""}
            <div style="font-weight:600; margin-bottom:6px;">${escHtml(q.question)}</div>
            <div style="font-size:0.88rem; margin-bottom:6px;">
              <div>Jawaban Kamu: <strong>${escHtml(userAnsText)}</strong></div>
              <div>Kunci Jawaban: <strong style="color:var(--success);">${escHtml(rightAnsText)}</strong></div>
            </div>
            <div class="notebook-box" style="margin-top:8px; padding:10px 12px; font-size:0.86rem;">
              <strong>📖 Pembahasan &amp; Catatan Buku:</strong><br/>
              ${escHtml(q.catatanBuku.kenapaBenar || "Pelajari kembali konsep utama topik ini.")}
              ${q.catatanBuku.ringkasan ? `<div style="margin-top:4px;"><em>Ringkasan: ${escHtml(q.catatanBuku.ringkasan)}</em></div>` : ""}
            </div>
          </div>`;
        }).join("");

        const needSaveCount = wrong + blank;
        document.getElementById("tryoutActive").style.display = "none";
        const resDiv = document.getElementById("tryoutResult");
        resDiv.style.display = "block";
        resDiv.innerHTML = `
          <div class="anti-resale-banner">
            🛡️ <strong>Dokumen Hasil Try-Out SD Gratis</strong> &mdash; <strong>ABB — Aplikasi Belajar Bersama</strong> by <strong>Reynaldi Julian</strong> (<code>reynaldijulian05@gmail.com</code>). Dilarang diperjualbelikan.
          </div>
          <div class="card">
            <div class="sd-to-hero-result ${passed ? "sd-to-hero-pass" : "sd-to-hero-retry"}">
              ${buildResultBadgeSvg(passed)}
              <div style="flex:1; min-width:220px;">
                <span class="badge" style="background:${passed ? "#16a34a" : "#d97706"}; color:#fff; font-size:0.82rem;">
                  ${passed ? "🏆 STATUS: TUNTAS (≥ 70%)" : "💪 STATUS: PERLU LATIHAN (< 70%)"}
                </span>
                <h2 style="margin:6px 0 4px; font-size:1.45rem;">Skor ${escHtml(st.participant)}: ${score} / 100</h2>
                <div style="font-size:0.9rem;">
                  <strong>SD Kelas ${k} (Fase ${meta.fase})</strong> &bull; ${escHtml(st.pkgLabel)} &bull; Waktu: ${usedMin} mnt ${usedRem} dtk
                </div>
                <div style="font-size:0.84rem; margin-top:4px; opacity:0.9;">
                  ${passed ? "Hebat sekali! Pertahankan semangat belajarmu dan catat poin penting di bawah." : "Tidak apa-apa, setiap kesalahan adalah langkah belajar. Yuk ulangi soal yang belum tepat!"}
                </div>
              </div>
            </div>

            <div class="grid-4" style="margin-bottom:16px;">
              <div class="stat-box"><div class="label">Skor Akhir</div><div class="val">${score}</div></div>
              <div class="stat-box"><div class="label">✅ Benar</div><div class="val" style="color:var(--success);">${correct}</div></div>
              <div class="stat-box"><div class="label">❌ Salah</div><div class="val" style="color:var(--danger);">${wrong}</div></div>
              <div class="stat-box"><div class="label">⬜ Kosong</div><div class="val" style="color:var(--text-muted);">${blank}</div></div>
            </div>

            <div class="no-print" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px;">
              ${needSaveCount > 0 ? `<button type="button" id="sdToSaveMistakesBtn" class="btn btn-danger btn-sm" onclick="app.sdToSaveAllMistakes()">📕 Masukkan Semua Soal Salah ke Buku Salah (${needSaveCount})</button>` : ""}
              <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Cetak / Simpan PDF (Siap Catat)</button>
              <button type="button" class="btn btn-warning btn-sm" onclick="app.renderTryOutSetup()">🔄 Try-Out Baru (Kelas ${k})</button>
              <button type="button" class="btn btn-sm" onclick="app.openSdClass(${k})">⬅️ Kembali ke Belajar Kelas ${k}</button>
            </div>

            <div class="grid-2" style="margin-bottom:18px;">
              <div>
                <h3 style="margin:0 0 8px; font-size:1.02rem;">📊 Rincian Akurasi per Mata Pelajaran</h3>
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>Mata Pelajaran</th><th>Benar</th><th>Akurasi</th></tr></thead>
                    <tbody>${mapelRows}</tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3 style="margin:0 0 8px; font-size:1.02rem;">🎯 Rincian Akurasi per Topik</h3>
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>Topik</th><th>Benar</th><th>Akurasi</th></tr></thead>
                    <tbody>${topikRows}</tbody>
                  </table>
                </div>
              </div>
            </div>

            <h3 style="margin:0 0 10px; font-size:1.08rem;">📖 Pembahasan Lengkap Siap Catat (${st.questions.length} Soal)</h3>
            ${reviewHtml}
          </div>
        `;
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      return _prevFinishTryOut();
    }
  });
})();


