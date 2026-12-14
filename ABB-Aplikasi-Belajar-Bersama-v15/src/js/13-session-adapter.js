/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/13-session-adapter.js */
/* ==================== v13 UPGRADE PATCH (ENGINE ADAPTER, SESI, ACAK SD, TKP 1-5 & EVALUASI) ==================== */
(function applyV13UpgradePatch() {
  if (typeof app === "undefined") return;

  const FORMAT_LABELS = { mixed: "Campuran", visual: "Khusus Gambar", text: "Khusus Teks" };
  const BATCH_FORMAT_LABELS = { mixed: "Soal Campuran", visual: "Soal Bergambar", text: "Soal Teks" };
  const LETTERS = ["A", "B", "C", "D", "E"];
  const MAPEL_BADGE_COLORS = {
    "Matematika": { bg: "#dbeafe", fg: "#1e40af" },
    "Bahasa Indonesia": { bg: "#fee2e2", fg: "#991b1b" },
    "Pendidikan Pancasila": { bg: "#fef3c7", fg: "#92400e" },
    "IPAS": { bg: "#dcfce7", fg: "#166534" },
    "Bahasa Inggris": { bg: "#f3e8ff", fg: "#6b21a8" },
    "PJOK": { bg: "#ffedd5", fg: "#9a3412" },
    "Seni Rupa": { bg: "#fce7f3", fg: "#9d174d" },
    "Seni Musik": { bg: "#cffafe", fg: "#155e75" },
    "Seni Tari": { bg: "#e0e7ff", fg: "#3730a3" },
    "Pendidikan Agama & Budi Pekerti": { bg: "#ecfccb", fg: "#3f6212" }
  };

  let warnedMissingEngine = false;
  function getEngine() {
    if (typeof window !== "undefined" && window.ABB_V13_ENGINE) return window.ABB_V13_ENGINE;
    if (!warnedMissingEngine) {
      warnedMissingEngine = true;
      console.warn("[ABB v13] window.ABB_V13_ENGINE belum ditempelkan. Tempelkan script engine di posisi penanda PLACE_ABB_V13_ENGINE_HERE tepat sebelum tag script utama.");
    }
    return null;
  }

  function esc(s) {
    if (app._sdCore && app._sdCore.escHtml) return app._sdCore.escHtml(s);
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function scopeKey(mode, kelas) {
    return mode === "SD" ? ("SD_K" + Number(kelas)) : String(mode || "STAN");
  }

  function engineModeKey(mode, kelas) {
    if (mode === "SD") return "sd_k" + Number(kelas);
    return String(mode || "").toUpperCase() === "SNBT" ? "snbt" : "pknstan";
  }

  function defaultCountFor(mode) {
    return mode === "SD" ? 10 : 20;
  }

  function defaultOrderFor(mode, kelas) {
    if (mode === "SD" && (Number(kelas) === 1 || Number(kelas) === 2)) return "blocked";
    return "blocked";
  }

  function mapelColors(name) {
    return MAPEL_BADGE_COLORS[name] || { bg: "#e0e7ff", fg: "#3730a3" };
  }

  function extractSessionItems(session) {
    if (!session) return [];
    if (Array.isArray(session)) return session;
    if (Array.isArray(session.items)) return session.items;
    if (Array.isArray(session.questions)) return session.questions;
    return [];
  }

  function syncSeenHashes(key, incoming) {
    if (!app.v13SeenHashes[key]) app.v13SeenHashes[key] = new Set();
    if (!incoming) return app.v13SeenHashes[key];
    if (incoming instanceof Set) {
      incoming.forEach(h => app.v13SeenHashes[key].add(h));
    } else if (Array.isArray(incoming)) {
      incoming.forEach(h => app.v13SeenHashes[key].add(h));
    }
    return app.v13SeenHashes[key];
  }

  function shuffleIds(ids) {
    const a = ids.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function normalizeOptions(rawOpts, rawSkor) {
    if (!Array.isArray(rawOpts)) return [];
    return rawOpts.map((opt, idx) => {
      if (opt && typeof opt === "object") {
        const out = {
          key: opt.key || LETTERS[idx] || String(idx + 1),
          label: opt.label != null ? String(opt.label) : String(opt.text || "")
        };
        if (typeof opt.score === "number") out.score = opt.score;
        else if (Array.isArray(rawSkor) && typeof rawSkor[idx] === "number") out.score = rawSkor[idx];
        if (opt.optionSvg) out.optionSvg = opt.optionSvg;
        return out;
      }
      const out = { key: LETTERS[idx] || String(idx + 1), label: String(opt) };
      if (Array.isArray(rawSkor) && typeof rawSkor[idx] === "number") out.score = rawSkor[idx];
      return out;
    });
  }

  function normalizeToSdQuestion(raw, kelas) {
    const k = Number(kelas);
    const meta = (typeof SD_CLASS_META !== "undefined" && SD_CLASS_META[k]) || { fase: "A" };
    const options = normalizeOptions(raw.options || raw.opsi, raw.skorOpsi);
    const hasScores = raw.scoringType === "tkp_1_5" || options.some(o => typeof o.score === "number");
    const svgClean = (typeof raw.svg === "string" && raw.svg.trim()) ? raw.svg : null;
    let answerIndex = typeof raw.answerIndex === "number"
      ? raw.answerIndex
      : (typeof raw.kunci === "number" ? raw.kunci : 0);
    if (options.length && (answerIndex < 0 || answerIndex >= options.length)) answerIndex = 0;
    const cb = raw.catatanBuku || {};
    return Object.assign({}, raw, {
      id: raw.id || ("sd" + k + "-v13-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7)),
      mode: "SD",
      kelas: raw.kelas != null ? Number(raw.kelas) : k,
      fase: raw.fase || meta.fase,
      mapel: raw.mapel || raw.subtes || "Umum",
      subtes: raw.subtes || raw.mapel || "Umum",
      tipe: raw.tipe || (svgClean ? "visual" : "text"),
      templateId: raw.templateId || null,
      topik: raw.topik || raw.mapel || "Latihan",
      question: raw.question || raw.soal || "",
      ttsText: raw.ttsText || raw.question || raw.soal || "",
      svg: svgClean,
      options: options,
      answerIndex: answerIndex,
      scoringType: hasScores ? "tkp_1_5" : (raw.scoringType || "single_choice"),
      tip: raw.tip || raw.tips || "Baca soal pelan-pelan dan perhatikan kata kuncinya ya!",
      catatanBuku: {
        konsep: cb.konsep || "",
        kenapaBenar: cb.kenapaBenar || raw.pembahasan || "Cocokkan jawaban dengan konsep utama topik ini.",
        ringkasan: cb.ringkasan || raw.tip || raw.tips || "Ingat kata kunci pada soal."
      }
    });
  }

  function normalizeToStudyQuestion(raw, mode) {
    const subtes = String(raw.subtes || raw.mapel || (mode === "SNBT" ? "PU" : "TIU"));
    const options = normalizeOptions(raw.options || raw.opsi, raw.skorOpsi);
    const isTkp = raw.scoringType === "tkp_1_5" || (subtes === "TKP" && (Array.isArray(raw.skorOpsi) || options.some(o => typeof o.score === "number")));
    const skorOpsi = isTkp ? options.map(o => (typeof o.score === "number" ? o.score : 1)) : undefined;
    const rawSvg = (typeof raw.svg === "string" && raw.svg.trim())
      ? raw.svg
      : ((typeof raw.visualSvg === "string" && raw.visualSvg.trim()) ? raw.visualSvg : null);
    let kunci = typeof raw.answerIndex === "number"
      ? raw.answerIndex
      : (typeof raw.kunci === "number" ? raw.kunci : 0);
    if (isTkp && Array.isArray(skorOpsi)) {
      const idx5 = skorOpsi.indexOf(5);
      if (idx5 >= 0) kunci = idx5;
    }
    if (options.length && (kunci < 0 || kunci >= options.length)) kunci = 0;
    const cb = raw.catatanBuku || {};
    const text = raw.soal || raw.question || "";
    const tipText = raw.tip || raw.tips || "";
    const pemb = raw.pembahasan || [cb.kenapaBenar, cb.konsep && !cb.kenapaBenar ? cb.konsep : ""].filter(Boolean).join(" ") || "";
    return Object.assign({}, raw, {
      id: raw.id || (mode.toLowerCase() + "-v13-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7)),
      mode: mode,
      kelas: null,
      fase: null,
      subtes: subtes,
      mapel: raw.mapel || subtes,
      aspek: raw.aspek || raw.topik || subtes,
      topik: raw.topik || raw.mapel || raw.aspek || subtes,
      kesulitan: raw.kesulitan || "Sedang",
      tipe: raw.tipe || (rawSvg ? "visual" : "text"),
      templateId: raw.templateId || null,
      soal: text,
      question: text,
      ttsText: raw.ttsText || text,
      svg: rawSvg,
      visualSvg: rawSvg,
      options: options,
      opsi: options.map(o => o.label),
      kunci: kunci,
      answerIndex: kunci,
      scoringType: isTkp ? "tkp_1_5" : (raw.scoringType || "single_choice"),
      skorOpsi: skorOpsi,
      tips: tipText,
      tip: tipText,
      pembahasan: pemb,
      catatanBuku: {
        konsep: cb.konsep || "",
        kenapaBenar: cb.kenapaBenar || pemb,
        ringkasan: cb.ringkasan || tipText
      },
      sumberReferensi: raw.sumberReferensi || (raw.isGenerated ? "ABB v13 Generator" : "Bank Soal ABB")
    });
  }

  function renderEvalText(val) {
    if (val == null || val === "") return "-";
    if (typeof val === "string") return esc(val);
    if (typeof val === "object") {
      return esc(val.message || val.text || val.summary || JSON.stringify(val));
    }
    return esc(String(val));
  }

  function formatStatusLine(session, index, total, fallbackFormat) {
    const roundNum = (session && Number(session.roundNumber)) || 1;
    const fmt = (session && session.format) || fallbackFormat || "mixed";
    const fmtLabel = FORMAT_LABELS[fmt] || "Campuran";
    return "Putaran #" + roundNum + " • Soal " + (total ? index + 1 : 0) + " / " + total + " • Format: " + fmtLabel;
  }

  function upsertIntoPool(pool, items) {
    const idxMap = new Map();
    pool.forEach((it, i) => idxMap.set(it.id, i));
    items.forEach(it => {
      if (idxMap.has(it.id)) pool[idxMap.get(it.id)] = it;
      else {
        idxMap.set(it.id, pool.length);
        pool.push(it);
      }
    });
  }

  const _v12Init = app.init.bind(app);
  const _v12SelectMode = app.selectMode.bind(app);
  const _v12OpenSdClass = app.openSdClass.bind(app);
  const _v12ApplyStudyFilters = app.applyStudyFilters.bind(app);
  const _v12RenderStudyQuestion = app.renderStudyQuestion.bind(app);
  const _v12AnswerStudyQuestion = app.answerStudyQuestion.bind(app);
  const _v12CheckAutoReset = app.checkAutoReset.bind(app);
  const _v12RenderSdWorkspace = app.renderSdWorkspace.bind(app);
  const _v12SdSetMapel = app.sdSetMapel.bind(app);
  const _v12SdSetActivity = app.sdSetActivity.bind(app);
  const _v12SdGetFiltered = app.sdGetFilteredQuestions.bind(app);
  const _v12SdAnswer = app.sdAnswer.bind(app);
  const _v12SdNav = app.sdNav.bind(app);
  const _v12SdResetClass = app.sdResetClass.bind(app);
  const _v12GenerateVisual = app.generateVisualQuestions.bind(app);

  Object.assign(app, {
    v13Prefs: {},
    v13Sessions: {},
    v13SeenHashes: {},
    v13RoundAnswers: {},
    v13CompletedKey: {},
    v13PendingEval: null,
    v13LocalSdOrder: {},
    sdOrderMode: "blocked",

    init() {
      _v12Init();
      getEngine();
    },

    v13LoadPrefs(mode, kelas) {
      const k = mode === "SD" ? Number(kelas) : null;
      const key = scopeKey(mode, k);
      const fallback = {
        targetCount: defaultCountFor(mode),
        format: "mixed",
        orderMode: defaultOrderFor(mode, k)
      };
      const eng = getEngine();
      let loaded = null;
      if (eng && eng.SessionBuilder && typeof eng.SessionBuilder.loadPrefs === "function") {
        try {
          loaded = eng.SessionBuilder.loadPrefs(mode, k);
        } catch (e) {
          console.warn("[ABB v13] SessionBuilder.loadPrefs error:", e);
        }
      } else {
        try {
          loaded = JSON.parse(localStorage.getItem("abb_v13_prefs_" + key) || "null");
        } catch (_) {}
      }
      const merged = Object.assign({}, fallback, loaded && typeof loaded === "object" ? loaded : {});
      merged.targetCount = this.v13SanitizeCount(mode, merged.targetCount, false).value;
      if (!["mixed", "visual", "text"].includes(merged.format)) merged.format = "mixed";
      if (!["blocked", "topic_random", "cross_random"].includes(merged.orderMode)) merged.orderMode = fallback.orderMode;
      this.v13Prefs[key] = merged;
      return merged;
    },

    v13SavePrefs(mode, kelas, partial) {
      const k = mode === "SD" ? Number(kelas) : null;
      const key = scopeKey(mode, k);
      const cur = this.v13Prefs[key] || this.v13LoadPrefs(mode, k);
      const next = Object.assign({}, cur, partial);
      this.v13Prefs[key] = next;
      const eng = getEngine();
      if (eng && eng.SessionBuilder && typeof eng.SessionBuilder.savePrefs === "function") {
        try {
          eng.SessionBuilder.savePrefs(mode, k, next);
        } catch (e) {
          console.warn("[ABB v13] SessionBuilder.savePrefs error:", e);
        }
      } else {
        try {
          localStorage.setItem("abb_v13_prefs_" + key, JSON.stringify(next));
        } catch (_) {}
      }
      return next;
    },

    v13SanitizeCount(mode, rawVal, withMessage) {
      const def = defaultCountFor(mode);
      const str = rawVal == null ? "" : String(rawVal).trim();
      if (str === "") {
        return { value: def, hint: withMessage ? ("ℹ️ Jumlah soal kosong, menggunakan default " + def + " soal.") : "" };
      }
      const num = parseInt(str, 10);
      if (isNaN(num) || num < 1) {
        return { value: def, hint: withMessage ? ("ℹ️ Minimal 1 soal per sesi. Menggunakan default " + def + " soal.") : "" };
      }
      if (num > 200) {
        return { value: 200, hint: "ℹ️ Maksimal 200 soal per sesi agar tetap nyaman dan ringan. Disesuaikan menjadi 200 soal." };
      }
      return { value: num, hint: "" };
    },

    v13SyncPanelUI(target) {
      const mode = target === "sd" ? "SD" : (this.activeMode || "STAN");
      const kelas = target === "sd" ? this.sdActiveClass : null;
      if (mode === "SD" && !kelas) return;
      const prefs = this.v13Prefs[scopeKey(mode, kelas)] || this.v13LoadPrefs(mode, kelas);
      const prefix = target === "sd" ? "sd" : "study";

      const inp = document.getElementById(prefix + "CustomCount");
      if (inp && document.activeElement !== inp) inp.value = String(prefs.targetCount);
      document.querySelectorAll("#" + prefix + "CountPresets .v13-chip").forEach(btn => {
        btn.classList.toggle("active", Number(btn.getAttribute("data-count")) === prefs.targetCount);
      });
      document.querySelectorAll("#" + prefix + "FormatPills .v13-chip").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-format") === prefs.format);
      });
      const badge = document.getElementById(prefix + "SessionPrefBadge");
      if (badge) badge.textContent = "Aktif: " + prefs.targetCount + " soal • " + (FORMAT_LABELS[prefs.format] || "Campuran");

      if (target === "sd") {
        this.sdOrderMode = prefs.orderMode || defaultOrderFor("SD", kelas);
        const crossBtn = document.getElementById("sdCrossRandomBtn");
        if (crossBtn) crossBtn.textContent = "🌈 Mode Acak Kelas " + kelas;
        document.querySelectorAll("#sdOrderModeWrap .v13-order-btn").forEach(btn => {
          btn.classList.toggle("active", btn.getAttribute("data-order") === this.sdOrderMode);
        });
      }
    },

    v13PickPreset(target, count) {
      const mode = target === "sd" ? "SD" : (this.activeMode || "STAN");
      const kelas = target === "sd" ? this.sdActiveClass : null;
      this.v13SavePrefs(mode, kelas, { targetCount: Number(count) });
      const prefix = target === "sd" ? "sd" : "study";
      const inp = document.getElementById(prefix + "CustomCount");
      if (inp) inp.value = String(count);
      const hintEl = document.getElementById(prefix + "CountHint");
      if (hintEl) hintEl.textContent = "";
      this.v13SyncPanelUI(target);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();
    },

    v13OnCustomCountInput(target, inputEl) {
      const mode = target === "sd" ? "SD" : (this.activeMode || "STAN");
      const kelas = target === "sd" ? this.sdActiveClass : null;
      const prefix = target === "sd" ? "sd" : "study";
      const res = this.v13SanitizeCount(mode, inputEl.value, true);
      if (Number(inputEl.value) > 200) inputEl.value = "200";
      const hintEl = document.getElementById(prefix + "CountHint");
      if (hintEl) hintEl.textContent = res.hint;
      this.v13SavePrefs(mode, kelas, { targetCount: res.value });
      document.querySelectorAll("#" + prefix + "CountPresets .v13-chip").forEach(btn => {
        btn.classList.toggle("active", Number(btn.getAttribute("data-count")) === res.value);
      });
      const badge = document.getElementById(prefix + "SessionPrefBadge");
      const prefs = this.v13Prefs[scopeKey(mode, kelas)];
      if (badge && prefs) badge.textContent = "Aktif: " + prefs.targetCount + " soal • " + (FORMAT_LABELS[prefs.format] || "Campuran");
    },

    v13PickFormat(target, format) {
      const mode = target === "sd" ? "SD" : (this.activeMode || "STAN");
      const kelas = target === "sd" ? this.sdActiveClass : null;
      this.v13SavePrefs(mode, kelas, { format: format });
      this.v13SyncPanelUI(target);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();
    },

    v13RefreshLocalSdOrder(kelas) {
      const k = Number(kelas);
      const core = this._sdCore;
      if (!core) return;
      const meta = SD_CLASS_META[k];
      const allowed = new Set((meta && SD_SUBJECTS_BY_FASE[meta.fase]) || []);
      const ids = core.getSdClassPool(k)
        .filter(q => (!q.kelas || Number(q.kelas) === k) && (!allowed.size || allowed.has(q.mapel)))
        .map(q => q.id);
      this.v13LocalSdOrder[scopeKey("SD", k)] = shuffleIds(ids);
    },

    v13SetSdOrderMode(orderMode) {
      const k = this.sdActiveClass;
      if (!k) return;
      const key = scopeKey("SD", k);
      this.sdOrderMode = orderMode;
      this.v13SavePrefs("SD", k, { orderMode: orderMode });
      this.v13SyncPanelUI("sd");
      if (["books", "lks", "bookmarks"].includes(this.sdActiveActivity)) {
        this.sdActiveActivity = "ALL";
      }
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();

      const eng = getEngine();
      if (eng && eng.SessionBuilder && typeof eng.SessionBuilder.buildSession === "function") {
        this.v13ApplyAndStartSession("sd");
      } else {
        delete this.v13Sessions[key];
        if (orderMode === "topic_random" || orderMode === "cross_random") {
          this.v13RefreshLocalSdOrder(k);
        } else {
          delete this.v13LocalSdOrder[key];
        }
        if (this._sdCore) {
          const p = this._sdCore.loadSdProgress(k);
          p.index = 0;
          this._sdCore.saveSdProgress(k, p);
        }
        this.renderSdWorkspace();
      }
    },

    v13BuildStaticPool(mode, kelas) {
      if (mode === "SD") {
        const k = Number(kelas);
        const meta = SD_CLASS_META[k];
        const allowed = new Set((meta && SD_SUBJECTS_BY_FASE[meta.fase]) || []);
        const raw = (SD_DATA["kelas" + k] || []).filter(q => !allowed.size || allowed.has(q.mapel));
        return raw.map(q => normalizeToSdQuestion(q, k));
      }
      const raw = (mode === "SNBT" ? this.snbtPool : this.stanPool) || [];
      return raw.filter(q => !q.isGenerated).map(q => normalizeToStudyQuestion(q, mode));
    },

    v13ApplyAndStartSession(target, customSession, isRetryWrong) {
      const mode = target === "sd" ? "SD" : (this.activeMode || "STAN");
      const kelas = target === "sd" ? Number(this.sdActiveClass) : null;
      if (mode === "SD" && !kelas) return;
      const key = scopeKey(mode, kelas);
      const prefix = target === "sd" ? "sd" : "study";

      const inp = document.getElementById(prefix + "CustomCount");
      const curPrefs = this.v13LoadPrefs(mode, kelas);
      const checked = this.v13SanitizeCount(mode, inp ? inp.value : curPrefs.targetCount, !customSession);
      if (inp) inp.value = String(checked.value);
      const hintEl = document.getElementById(prefix + "CountHint");
      if (hintEl && !customSession) hintEl.textContent = checked.hint;

      const prefs = this.v13SavePrefs(mode, kelas, { targetCount: checked.value });
      const activeSubject = mode === "SD"
        ? (this.sdActiveMapel || "ALL")
        : ((document.getElementById("studySubtes") && document.getElementById("studySubtes").value) || "ALL");
      const orderMode = mode === "SD"
        ? (prefs.orderMode || defaultOrderFor("SD", kelas))
        : (this.interleavingEnabled && activeSubject === "ALL" ? "cross_random" : "blocked");
      const subjectParam = orderMode === "cross_random" ? "ACAK" : activeSubject;
      const staticPool = this.v13BuildStaticPool(mode, kelas);
      const seenHashes = syncSeenHashes(key);

      let built = customSession || null;
      if (!built) {
        const eng = getEngine();
        if (eng && eng.SessionBuilder && typeof eng.SessionBuilder.buildSession === "function") {
          try {
            built = eng.SessionBuilder.buildSession({
              mode: mode,
              kelas: kelas,
              subject: subjectParam,
              displaySubject: activeSubject,
              format: prefs.format,
              orderMode: orderMode,
              targetCount: prefs.targetCount,
              staticPool: staticPool,
              seenHashes: seenHashes,
              roundNumber: 1
            });
          } catch (err) {
            console.warn("[ABB v13] SessionBuilder.buildSession error:", err);
            return;
          }
        } else {
          if (mode === "STAN" || mode === "SNBT") {
            const setSel = document.getElementById("studySetSize");
            if (setSel) setSel.value = "ALL";
            this.studyActivityFilter = prefs.format === "visual" ? "VISUAL" : (prefs.format === "text" ? "TEXT" : "ALL");
            this.syncStudyActivityPills();
            delete this.v13Sessions[key];
            _v12ApplyStudyFilters(false);
            this.studyFiltered = this.studyFiltered.slice(0, prefs.targetCount);
            this.updateStudyProgressUI();
            this.renderStudyQuestion();
          } else {
            this.sdActiveActivity = prefs.format === "visual" ? "visual" : (prefs.format === "text" ? "latihan" : "ALL");
            delete this.v13Sessions[key];
            if (orderMode === "topic_random" || orderMode === "cross_random") this.v13RefreshLocalSdOrder(kelas);
            if (this._sdCore) {
              const p = this._sdCore.loadSdProgress(kelas);
              p.index = 0;
              this._sdCore.saveSdProgress(kelas, p);
            }
            this.renderSdWorkspace();
          }
          if (this.showToast) {
            this.showToast("ℹ️ Menggunakan bank soal bawaan (engine v13 belum ditempelkan).");
          }
          return;
        }
      }

      if (built && built.seenHashes) syncSeenHashes(key, built.seenHashes);
      let items = extractSessionItems(built).map(q =>
        mode === "SD" ? normalizeToSdQuestion(q, kelas) : normalizeToStudyQuestion(q, mode)
      );

      // Isolasi ketat per kelas & mapel resmi Fase A/B/C di Mode SD
      if (mode === "SD") {
        const meta = SD_CLASS_META[kelas];
        const allowed = new Set((meta && SD_SUBJECTS_BY_FASE[meta.fase]) || []);
        items = items.filter(q => Number(q.kelas) === kelas && (!allowed.size || allowed.has(q.mapel)));
      }

      const sessionObj = Object.assign(
        {
          modeKey: engineModeKey(mode, kelas),
          roundNumber: 1,
          mode: mode,
          kelas: kelas,
          subject: subjectParam,
          displaySubject: activeSubject,
          format: prefs.format,
          orderMode: orderMode,
          targetCount: items.length
        },
        Array.isArray(built) ? {} : (built || {}),
        { modeKey: engineModeKey(mode, kelas), items: items, questions: items, actualCount: items.length, isRetryWrong: Boolean(isRetryWrong) }
      );
      this.v13Sessions[key] = sessionObj;
      this.v13RoundAnswers[key] = {};
      this.v13CompletedKey[key] = null;

      if (mode === "SD") {
        const core = this._sdCore;
        if (core) {
          upsertIntoPool(core.sdGeneratedPools[kelas], items);
          const p = core.loadSdProgress(kelas);
          items.forEach(it => delete p.answers[it.id]);
          p.index = 0;
          core.saveSdProgress(kelas, p);
        }
        this.sdActiveActivity = "ALL";
        this.v13SyncPanelUI("sd");
        this.renderSdWorkspace();
      } else {
        upsertIntoPool(this.getCurrentPool(), items);
        const prog = this.getCurrentProgress();
        items.forEach(it => delete prog.answers[it.id]);
        prog.index = 0;
        this.mistakeFilterOnly = false;
        this.studyFiltered = items.slice();
        this.autoResetShownForSet = false;
        this.saveModeProgress();
        this.v13SyncPanelUI("study");
        this.updateStudyProgressUI();
        this.renderStudyQuestion();
      }

      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.chime) SoundEffectEngine.chime();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (this.showToast && !customSession) {
        this.showToast("🚀 Set baru dimulai: " + items.length + " soal (" + (FORMAT_LABELS[sessionObj.format] || "Campuran") + ").");
      }
    },

    v13GenerateBatch(target, format) {
      const mode = target === "sd" ? "SD" : (this.activeMode || "STAN");
      const kelas = target === "sd" ? Number(this.sdActiveClass) : null;
      if (mode === "SD" && !kelas) return;
      const eng = getEngine();
      if (!eng || !eng.Factory || typeof eng.Factory.generateBatch !== "function") {
        if (this.showToast) this.showToast("ℹ️ Engine ABB_V13_ENGINE belum ditempelkan (cek konsol browser).");
        return;
      }

      const key = scopeKey(mode, kelas);
      const seenHashes = syncSeenHashes(key);
      const activeSubject = mode === "SD"
        ? (this.sdActiveMapel || "ALL")
        : ((document.getElementById("studySubtes") && document.getElementById("studySubtes").value) || "ALL");
      const orderMode = mode === "SD"
        ? (this.sdOrderMode || "blocked")
        : (this.interleavingEnabled && activeSubject === "ALL" ? "cross_random" : "blocked");

      let result = null;
      try {
        result = eng.Factory.generateBatch({
          mode: mode,
          kelas: kelas,
          subject: orderMode === "cross_random" ? "ACAK" : activeSubject,
          displaySubject: activeSubject,
          format: format,
          count: 3,
          seenHashes: seenHashes
        });
      } catch (err) {
        console.warn("[ABB v13] Factory.generateBatch error:", err);
        return;
      }

      if (!result || !Array.isArray(result.items)) {
        console.warn("[ABB v13] generateBatch tidak mengembalikan result.items:", result);
        return;
      }
      if (result.seenHashes) syncSeenHashes(key, result.seenHashes);

      let added = result.items.map(q =>
        mode === "SD" ? normalizeToSdQuestion(q, kelas) : normalizeToStudyQuestion(q, mode)
      );
      if (mode === "SD") {
        const meta = SD_CLASS_META[kelas];
        const allowed = new Set((meta && SD_SUBJECTS_BY_FASE[meta.fase]) || []);
        added = added.filter(q => Number(q.kelas) === kelas && (!allowed.size || allowed.has(q.mapel)));
      }
      if (!added.length) return;

      const subjLabel = orderMode === "cross_random"
        ? (mode === "SD" ? ("Acak Kelas " + kelas) : "Acak")
        : (activeSubject === "ALL" ? (mode === "SD" ? "Semua Mapel" : "Semua Subtes") : activeSubject);

      if (mode === "SD") {
        const core = this._sdCore;
        if (core) upsertIntoPool(core.sdGeneratedPools[kelas], added);
        if (this.v13Sessions[key]) {
          this.v13Sessions[key].items = this.v13Sessions[key].items.concat(added);
          this.v13Sessions[key].questions = this.v13Sessions[key].items;
          this.v13Sessions[key].actualCount = this.v13Sessions[key].items.length;
          this.v13CompletedKey[key] = null;
        }
        if (["books", "lks", "bookmarks", "mistakes"].includes(this.sdActiveActivity) ||
            (this.sdActiveActivity === "visual" && format !== "visual") ||
            (this.sdActiveActivity === "latihan" && format === "visual")) {
          this.sdActiveActivity = "ALL";
        }
        const list = this.sdGetFilteredQuestions();
        const p = core.loadSdProgress(kelas);
        const firstNewIdx = list.findIndex(item => item.id === added[0].id);
        p.index = firstNewIdx >= 0 ? firstNewIdx : Math.max(0, list.length - added.length);
        core.saveSdProgress(kelas, p);
        this.renderSdWorkspace();
      } else {
        upsertIntoPool(this.getCurrentPool(), added);
        if (this.v13Sessions[key]) {
          this.v13Sessions[key].items = this.v13Sessions[key].items.concat(added);
          this.v13Sessions[key].questions = this.v13Sessions[key].items;
          this.v13Sessions[key].actualCount = this.v13Sessions[key].items.length;
          this.studyFiltered = this.v13Sessions[key].items.slice();
          this.v13CompletedKey[key] = null;
        } else {
          this.studyFiltered = (this.studyFiltered || []).concat(added);
        }
        if ((this.studyActivityFilter === "VISUAL" && format !== "visual") ||
            (this.studyActivityFilter === "TEXT" && format === "visual")) {
          this.studyActivityFilter = "ALL";
          this.syncStudyActivityPills();
        }
        const prog = this.getCurrentProgress();
        prog.index = Math.max(0, this.studyFiltered.length - added.length);
        this.saveModeProgress();
        this.updateStudyProgressUI();
        this.renderStudyQuestion();
      }

      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.chime) SoundEffectEngine.chime();
      if (this.showToast) {
        this.showToast("+" + added.length + " " + (BATCH_FORMAT_LABELS[format] || "Soal") + " " + subjLabel + " ditambahkan!");
      }
    },

    v13TriggerCompleteRound(target, forceOpen) {
      const mode = target === "sd" ? "SD" : (this.activeMode || "STAN");
      const kelas = target === "sd" ? Number(this.sdActiveClass) : null;
      const key = scopeKey(mode, kelas);
      const eng = getEngine();
      if (!eng || !eng.SessionBuilder || typeof eng.SessionBuilder.completeRound !== "function") {
        return false;
      }

      const prefs = this.v13LoadPrefs(mode, kelas);
      const activeSession = this.v13Sessions[key];
      const items = mode === "SD"
        ? ((activeSession && activeSession.items) ? activeSession.items : this.sdGetFilteredQuestions())
        : ((activeSession && activeSession.items) ? activeSession.items : (this.studyFiltered || []));
      if (!items.length) return false;

      const progAnswers = mode === "SD"
        ? (this._sdCore ? this._sdCore.loadSdProgress(kelas).answers : {})
        : (this.getCurrentProgress().answers || {});
      const answers = Object.assign({}, progAnswers, this.v13RoundAnswers[key] || {});
      if (!items.every(q => answers[q.id] !== undefined)) return false;

      const activeSubject = mode === "SD"
        ? (this.sdActiveMapel || "ALL")
        : ((document.getElementById("studySubtes") && document.getElementById("studySubtes").value) || "ALL");
      const orderMode = mode === "SD" ? (this.sdOrderMode || "blocked") : "blocked";
      const subjectParam = orderMode === "cross_random" ? "ACAK" : activeSubject;
      const session = Object.assign(
        {
          modeKey: engineModeKey(mode, kelas),
          roundNumber: 1,
          mode: mode,
          kelas: kelas,
          subject: subjectParam,
          displaySubject: activeSubject,
          format: prefs.format,
          orderMode: orderMode,
          targetCount: prefs.targetCount
        },
        activeSession || {},
        {
          modeKey: (activeSession && activeSession.modeKey) || engineModeKey(mode, kelas),
          items: items,
          questions: items
        }
      );
      const answersArray = items.map(q => answers[q.id]);

      const rKey = key + "_r" + (session.roundNumber || 1) + "_n" + items.length;
      if (!forceOpen && this.v13CompletedKey[key] === rKey) return true;
      this.v13CompletedKey[key] = rKey;

      const staticPool = this.v13BuildStaticPool(mode, kelas);
      const seenHashes = syncSeenHashes(key);
      let result = null;
      try {
        result = eng.SessionBuilder.completeRound({
          session: session,
          answers: answersArray,
          staticPool: staticPool,
          seenHashes: seenHashes
        });
      } catch (err) {
        console.warn("[ABB v13] SessionBuilder.completeRound error:", err);
        return false;
      }
      if (!result) return false;
      if (result.seenHashes) syncSeenHashes(key, result.seenHashes);

      this.v13PendingEval = { target: target, mode: mode, kelas: kelas, result: result };
      this.v13OpenEvalModal(session, result, items, answers);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.finish) SoundEffectEngine.finish();
      return true;
    },

    v13OpenEvalModal(session, result, items, answers) {
      const summary = result.summary || {};
      const wrongList = Array.isArray(result.wrongQuestions) ? result.wrongQuestions : [];
      const weakTopics = Array.isArray(summary.weakTopics) ? summary.weakTopics : [];
      const roundNum = Number(session.roundNumber) || 1;
      const modeTitle = session.mode === "SD" ? ("Kelas " + session.kelas + " SD") : session.mode;

      let optimal = 0;
      items.forEach(q => {
        const a = answers[q.id];
        const ok = q.scoringType === "tkp_1_5" && Array.isArray(q.options) && q.options[a]
          ? q.options[a].score === 5
          : a === (typeof q.answerIndex === "number" ? q.answerIndex : q.kunci);
        if (ok) optimal++;
      });
      const pct = items.length ? Math.round((optimal / items.length) * 100) : 0;

      const titleEl = document.getElementById("v13EvalTitle");
      if (titleEl) titleEl.textContent = "🎉 Evaluasi Putaran #" + roundNum + " — " + modeTitle;

      const weakHtml = weakTopics.length
        ? ('<div class="v13-eval-section v13-eval-weak">' +
            '<strong>🎯 Topik yang Perlu Diperkuat:</strong>' +
            '<div class="v13-weak-list">' + weakTopics.map(t => {
              const lbl = typeof t === "string" ? t : (t.topic || t.topik || t.mapel || t.label || JSON.stringify(t));
              return '<span class="v13-weak-chip">' + esc(lbl) + '</span>';
            }).join("") + '</div>' +
          '</div>')
        : "";

      const bodyEl = document.getElementById("v13EvalBody");
      if (bodyEl) {
        bodyEl.innerHTML =
          '<div class="grid-2" style="margin-bottom:12px;">' +
            '<div class="stat-box"><div class="label">Jawaban Optimal</div><div class="val">' + optimal + ' / ' + items.length + '</div></div>' +
            '<div class="stat-box"><div class="label">Akurasi Putaran</div><div class="val">' + pct + '%</div></div>' +
          '</div>' +
          '<div class="v13-eval-section v13-eval-up"><strong>🎯 Tujuan Belajar (Feed Up):</strong><div style="margin-top:4px;">' + renderEvalText(summary.feedUp) + '</div></div>' +
          '<div class="v13-eval-section v13-eval-back"><strong>📊 Hasil Capaian (Feed Back):</strong><div style="margin-top:4px;">' + renderEvalText(summary.feedBack) + '</div></div>' +
          weakHtml +
          '<div class="v13-eval-section v13-eval-forward"><strong>🚀 Langkah Berikutnya (Feed Forward):</strong><div style="margin-top:4px;">' + renderEvalText(summary.feedForward) + '</div></div>';
      }

      const retryBtn = document.getElementById("v13RetryWrongBtn");
      if (retryBtn) {
        retryBtn.style.display = wrongList.length > 0 ? "inline-flex" : "none";
        retryBtn.textContent = "🔁 Ulangi Soal Salah (" + wrongList.length + ")";
      }
      const nextBtn = document.getElementById("v13NextRoundBtn");
      if (nextBtn) nextBtn.style.display = result.nextSession ? "inline-flex" : "none";

      const modal = document.getElementById("v13RoundEvalModal");
      if (modal) modal.classList.add("open");
    },

    v13CloseEvalModal() {
      const modal = document.getElementById("v13RoundEvalModal");
      if (modal) modal.classList.remove("open");
    },

    v13StartNextRound() {
      const pending = this.v13PendingEval;
      this.v13CloseEvalModal();
      if (!pending || !pending.result || !pending.result.nextSession) return;
      this.v13ApplyAndStartSession(pending.target, pending.result.nextSession, false);
    },

    v13StartWrongQuestionsRound() {
      const pending = this.v13PendingEval;
      this.v13CloseEvalModal();
      if (!pending || !pending.result || !Array.isArray(pending.result.wrongQuestions) || !pending.result.wrongQuestions.length) return;
      const curSess = this.v13Sessions[scopeKey(pending.mode, pending.kelas)];
      const prevRound = (curSess && Number(curSess.roundNumber)) || 1;
      const retrySession = {
        modeKey: engineModeKey(pending.mode, pending.kelas),
        roundNumber: prevRound,
        mode: pending.mode,
        kelas: pending.kelas,
        format: "mixed",
        orderMode: pending.mode === "SD" ? this.sdOrderMode : "blocked",
        targetCount: pending.result.wrongQuestions.length,
        items: pending.result.wrongQuestions,
        questions: pending.result.wrongQuestions
      };
      this.v13ApplyAndStartSession(pending.target, retrySession, true);
    },

    selectMode(mode, initialTab) {
      _v12SelectMode(mode, initialTab);
      if (mode === "STAN" || mode === "SNBT") {
        this.v13LoadPrefs(mode, null);
        this.v13SyncPanelUI("study");
      }
    },

    openSdClass(k) {
      const kelas = Number(k);
      const prefs = this.v13LoadPrefs("SD", kelas);
      this.sdOrderMode = prefs.orderMode || defaultOrderFor("SD", kelas);
      _v12OpenSdClass(kelas);
      this.v13SyncPanelUI("sd");
      this.renderSdWorkspace();
    },

    applyStudyFilters(keepSavedIdx) {
      const key = scopeKey(this.activeMode || "STAN", null);
      delete this.v13Sessions[key];
      _v12ApplyStudyFilters(keepSavedIdx);
    },

    generateVisualQuestions() {
      const eng = getEngine();
      if (eng && eng.Factory && typeof eng.Factory.generateBatch === "function") {
        this.v13GenerateBatch("study", "visual");
        return;
      }
      _v12GenerateVisual();
    },

    renderStudyQuestion() {
      _v12RenderStudyQuestion();
      const container = document.getElementById("studyContainer");
      const prog = this.getCurrentProgress();
      const total = (this.studyFiltered || []).length;
      const q = total ? this.studyFiltered[prog.index] : null;
      if (!container || !q) return;

      const mode = this.activeMode || "STAN";
      const key = scopeKey(mode, null);
      const prefs = this.v13Prefs[key] || this.v13LoadPrefs(mode, null);
      const session = this.v13Sessions[key];

      // 1. Header status sesi: Putaran #1 • Soal 1 / 20 • Format: Campuran
      if (!container.querySelector(".v13-session-status-bar")) {
        const bar = document.createElement("div");
        bar.className = "v13-session-status-bar";
        bar.innerHTML = "<span>" + esc(formatStatusLine(session, prog.index, total, prefs.format)) + "</span>" +
          (session && session.isRetryWrong ? '<span class="badge badge-sulit">🔁 Ulangi Soal Salah</span>' : "");
        container.insertBefore(bar, container.firstChild);
      }

      // 2. Sembunyikan wadah SVG jika null/kosong
      if (!q.svg && !q.visualSvg) {
        container.querySelectorAll(".svg-box").forEach(el => { el.style.display = "none"; });
      }

      // 3. Tampilkan badge skor TKP (5 poin s.d. 1 poin) dari option.score setelah memilih opsi
      const userChoice = prog.answers[q.id];
      const isAnswered = userChoice !== undefined;
      if (isAnswered && q.scoringType === "tkp_1_5") {
        const optBtns = container.querySelectorAll(".options-list .option-item");
        let chosenScore = null;
        let bestIdx = q.kunci;
        let bestScore = -1;
        optBtns.forEach((btn, idx) => {
          btn.querySelectorAll(".badge, .v13-tkp-badge").forEach(b => b.remove());
          const score = (Array.isArray(q.options) && q.options[idx] && typeof q.options[idx].score === "number")
            ? q.options[idx].score
            : (Array.isArray(q.skorOpsi) ? q.skorOpsi[idx] : null);
          if (score != null) {
            if (score > bestScore) { bestScore = score; bestIdx = idx; }
            if (idx === userChoice) chosenScore = score;
            btn.classList.remove("correct", "wrong", "selected");
            if (score === 5) btn.classList.add("correct");
            else if (idx === userChoice) btn.classList.add("selected");
            const b = document.createElement("span");
            b.className = "v13-tkp-badge v13-tkp-" + Math.max(1, Math.min(5, Math.round(score)));
            b.textContent = score + " poin";
            btn.appendChild(b);
          }
        });
        if (chosenScore != null && q.subtes !== "TKP") {
          const nb = container.querySelector(".notebook-box");
          if (nb && nb.children[1]) {
            nb.children[1].innerHTML = '<strong style="color:' + (chosenScore === 5 ? "var(--success)" : "var(--warning)") + ';">Skor Anda: ' + chosenScore + ' poin / 5</strong> (Opsi optimal 5 poin: <strong>' + (LETTERS[bestIdx] || "A") + '</strong>)';
          }
        }
      }

      // 4. Tampilkan catatanBuku.konsep & ringkasan dari objek ABB_V13_ENGINE jika tersedia
      if (isAnswered && q.catatanBuku && (q.catatanBuku.konsep || q.catatanBuku.ringkasan)) {
        const secs = container.querySelectorAll(".notebook-box > .notebook-section");
        if (secs[0] && q.catatanBuku.konsep) {
          const bodyDiv = secs[0].querySelector("div");
          if (bodyDiv) bodyDiv.textContent = q.catatanBuku.konsep;
        }
        if (secs[2] && q.catatanBuku.ringkasan) {
          const bodyDiv = secs[2].querySelector("div");
          if (bodyDiv) bodyDiv.textContent = "• " + q.catatanBuku.ringkasan;
        }
      }

      // 5. Buka akses ulang modal evaluasi pada tombol Berikutnya di soal terakhir saat semua sudah terjawab
      if (prog.index >= total - 1 && total > 0 && this.studyFiltered.every(it => prog.answers[it.id] !== undefined)) {
        const eng = getEngine();
        if (eng && eng.SessionBuilder && typeof eng.SessionBuilder.completeRound === "function") {
          const nextBtn = container.querySelector("button[onclick='app.navStudy(1)']");
          if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.textContent = "🎉 Evaluasi & Putaran Berikutnya";
            nextBtn.setAttribute("onclick", "app.v13TriggerCompleteRound('study', true)");
          }
        }
      }
    },

    answerStudyQuestion(qId, optIdx) {
      const mode = this.activeMode || "STAN";
      const key = scopeKey(mode, null);
      const prog = this.getCurrentProgress();
      const q = (this.studyFiltered || []).find(item => item.id === qId) || this.getCurrentPool().find(item => item.id === qId);
      const wasUnanswered = Boolean(q && prog.answers[qId] === undefined);

      if (!this.v13RoundAnswers[key]) this.v13RoundAnswers[key] = {};
      this.v13RoundAnswers[key][qId] = optIdx;

      _v12AnswerStudyQuestion(qId, optIdx);

      // Fix bug v12: perbarui bintang & streak sesi STAN/SNBT
      if (wasUnanswered && q) {
        const optScore = (Array.isArray(q.options) && q.options[optIdx] && typeof q.options[optIdx].score === "number")
          ? q.options[optIdx].score
          : (Array.isArray(q.skorOpsi) ? q.skorOpsi[optIdx] : null);
        const isOpt = (q.scoringType === "tkp_1_5" && optScore != null) ? (optScore === 5) : (optIdx === q.kunci);
        if (isOpt) {
          this.studySessionStars = (this.studySessionStars || 0) + 1;
          this.studySessionStreak = (this.studySessionStreak || 0) + 1;
          if (this.studySessionStreak >= 3 && this.studySessionStreak % 3 === 0 && this.showToast) {
            this.showToast("🔥 Mantap! Streak " + this.studySessionStreak + " jawaban tepat beruntun! ⭐");
          }
        } else {
          this.studySessionStreak = 0;
        }
        if (typeof this.updateStudyStreakBadge === "function") this.updateStudyStreakBadge();
      }
    },

    checkAutoReset() {
      const eng = getEngine();
      if (eng && eng.SessionBuilder && typeof eng.SessionBuilder.completeRound === "function") {
        const prog = this.getCurrentProgress();
        if (this.studyFiltered && this.studyFiltered.length && this.studyFiltered.every(q => prog.answers[q.id] !== undefined)) {
          setTimeout(() => this.v13TriggerCompleteRound("study", false), 350);
          return;
        }
      }
      _v12CheckAutoReset();
    },

    sdSetMapel(mapel) {
      const k = this.sdActiveClass;
      if (k) {
        const key = scopeKey("SD", k);
        delete this.v13Sessions[key];
        if (mapel !== "ALL" && this.sdOrderMode === "cross_random") {
          this.sdOrderMode = "blocked";
          this.v13SavePrefs("SD", k, { orderMode: "blocked" });
        }
        if (this.sdOrderMode === "topic_random") this.v13RefreshLocalSdOrder(k);
      }
      _v12SdSetMapel(mapel);
      this.v13SyncPanelUI("sd");
    },

    sdSetActivity(act) {
      const k = this.sdActiveClass;
      if (k && ["visual", "latihan", "mistakes"].includes(act)) {
        delete this.v13Sessions[scopeKey("SD", k)];
      }
      _v12SdSetActivity(act);
    },

    sdGetFilteredQuestions() {
      const k = Number(this.sdActiveClass);
      const key = scopeKey("SD", k);
      const meta = SD_CLASS_META[k];
      const allowed = new Set((meta && SD_SUBJECTS_BY_FASE[meta.fase]) || []);

      if (this.sdActiveActivity === "ALL" && this.v13Sessions[key] && Array.isArray(this.v13Sessions[key].items)) {
        return this.v13Sessions[key].items.filter(q => Number(q.kelas) === k && (!allowed.size || allowed.has(q.mapel)));
      }

      let list;
      if (this.sdOrderMode === "cross_random" && this.sdActiveActivity !== "mistakes" && this._sdCore) {
        const pool = this._sdCore.getSdClassPool(k);
        list = pool.filter(q => {
          if (q.kelas && Number(q.kelas) !== k) return false;
          if (allowed.size && !allowed.has(q.mapel)) return false;
          if (this.sdActiveActivity === "visual" && q.tipe !== "visual" && !q.svg) return false;
          if (this.sdActiveActivity === "latihan" && q.tipe !== "latihan" && q.svg) return false;
          return true;
        });
      } else {
        list = _v12SdGetFiltered().filter(q => (!q.kelas || Number(q.kelas) === k) && (!allowed.size || allowed.has(q.mapel)));
      }

      if ((this.sdOrderMode === "topic_random" || this.sdOrderMode === "cross_random") && Array.isArray(this.v13LocalSdOrder[key])) {
        const rank = new Map(this.v13LocalSdOrder[key].map((id, i) => [id, i]));
        list = list.slice().sort((a, b) => (rank.has(a.id) ? rank.get(a.id) : 99999) - (rank.has(b.id) ? rank.get(b.id) : 99999));
      }
      return list;
    },

    sdSpeakCurrent() {
      const k = this.sdActiveClass;
      const core = this._sdCore;
      if (!k || !core) return;
      const list = this.sdGetFilteredQuestions();
      const p = core.loadSdProgress(k);
      const q = list[p.index];
      if (!q) return;
      const text = q.ttsText || q.question || "";
      const eng = getEngine();
      if (eng && typeof eng.speak === "function") {
        eng.speak(text, Number(k));
        return;
      }
      if (typeof speakSoalSD === "function") speakSoalSD(text, q.ttsLang || "id-ID");
    },

    renderSdWorkspace() {
      _v12RenderSdWorkspace();
      const k = this.sdActiveClass;
      const core = this._sdCore;
      if (!k || !core) return;
      this.v13SyncPanelUI("sd");

      if (["books", "lks", "bookmarks"].includes(this.sdActiveActivity)) return;
      const stage = document.getElementById("sdStageContainer");
      const list = this.sdGetFilteredQuestions();
      if (!stage || !list.length) return;

      const p = core.loadSdProgress(k);
      const idx = (p.index >= 0 && p.index < list.length) ? p.index : 0;
      const q = list[idx];
      const card = stage.querySelector(".card");
      if (!card || !q) return;

      const key = scopeKey("SD", k);
      const prefs = this.v13Prefs[key] || this.v13LoadPrefs("SD", k);
      const session = this.v13Sessions[key];
      const isCross = (session ? session.orderMode : this.sdOrderMode) === "cross_random";

      // 1. Header status sesi + badge mapel berwarna di kanan atas kartu soal saat cross_random aktif
      const statusBar = document.createElement("div");
      statusBar.className = "v13-session-status-bar";
      const mc = mapelColors(q.mapel);
      statusBar.innerHTML = "<span>" + esc(formatStatusLine(session, idx, list.length, prefs.format)) + "</span>" +
        (session && session.isRetryWrong ? '<span class="badge badge-sulit">🔁 Ulangi Soal Salah</span>' : "") +
        (isCross ? ('<span class="v13-cross-mapel-badge" style="background:' + mc.bg + '; color:' + mc.fg + ';">🏷️ ' + esc(q.mapel) + '</span>') : "");
      card.insertBefore(statusBar, card.firstChild);

      // 2. Jika question.svg bernilai null/kosong, sembunyikan wadah gambar agar soal teks lega dan modern
      const hasSvg = typeof q.svg === "string" && q.svg.trim().length > 0;
      if (!hasSvg) {
        card.classList.add("sd-card-text-only");
        card.querySelectorAll(".sd-svg-stage").forEach(el => el.remove());
        card.querySelectorAll(".badge").forEach(b => {
          if (b.textContent.indexOf("Offline SVG") !== -1) b.textContent = "📝 Soal Teks";
        });
      }

      // 3. Tampilkan catatanBuku.konsep bila disediakan oleh ABB_V13_ENGINE
      const isAnswered = p.answers[q.id] !== undefined;
      if (isAnswered && q.catatanBuku && q.catatanBuku.konsep) {
        const nb = card.querySelector(".sd-notebook-kid");
        const firstSec = nb && nb.querySelector(".notebook-section");
        if (nb && firstSec) {
          const konsepDiv = document.createElement("div");
          konsepDiv.className = "notebook-section";
          konsepDiv.innerHTML = '<strong>📘 Konsep Inti:</strong><div style="margin-top:3px;">' + esc(q.catatanBuku.konsep) + '</div>';
          nb.insertBefore(konsepDiv, firstSec);
        }
      }

      // 4. Dukungan badge skor TKP 1-5 bila question.scoringType === "tkp_1_5"
      if (isAnswered && q.scoringType === "tkp_1_5") {
        card.querySelectorAll(".sd-opt-btn").forEach((btn, i) => {
          const score = (q.options && q.options[i] && typeof q.options[i].score === "number") ? q.options[i].score : null;
          if (score != null) {
            const b = document.createElement("span");
            b.className = "v13-tkp-badge v13-tkp-" + Math.max(1, Math.min(5, Math.round(score)));
            b.textContent = score + " poin";
            btn.appendChild(b);
          }
        });
      }
    },

    sdAnswer(qId, optIdx) {
      const k = this.sdActiveClass;
      const key = scopeKey("SD", k);
      if (!this.v13RoundAnswers[key]) this.v13RoundAnswers[key] = {};
      this.v13RoundAnswers[key][qId] = optIdx;

      _v12SdAnswer(qId, optIdx);

      const list = this.sdGetFilteredQuestions();
      const p = this._sdCore ? this._sdCore.loadSdProgress(k) : { answers: {} };
      if (list.length > 0 && list.every(q => p.answers[q.id] !== undefined)) {
        setTimeout(() => this.v13TriggerCompleteRound("sd", false), 420);
      }
    },

    sdNav(delta) {
      const k = this.sdActiveClass;
      const list = this.sdGetFilteredQuestions();
      const p = this._sdCore ? this._sdCore.loadSdProgress(k) : { index: 0, answers: {} };
      if (delta > 0 && p.index + delta >= list.length) {
        if (this.v13TriggerCompleteRound("sd", true)) return;
        const allDone = list.length > 0 && list.every(q => p.answers[q.id] !== undefined);
        if (!allDone) {
          if (this.showToast) this.showToast("✨ Jawab semua soal pada putaran ini untuk membuka evaluasi & putaran berikutnya!");
          return;
        }
        // Fallback rapi tanpa pesan mati jika engine belum ditempelkan
        list.forEach(q => delete p.answers[q.id]);
        p.index = 0;
        if (this._sdCore) this._sdCore.saveSdProgress(k, p);
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.finish) SoundEffectEngine.finish();
        this.renderSdWorkspace();
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (this.showToast) this.showToast("🚀 Putaran baru dimulai dari soal nomor 1!");
        return;
      }
      _v12SdNav(delta);
    },

    sdResetClass(askConfirm) {
      const k = this.sdActiveClass;
      _v12SdResetClass(askConfirm);
      if (k) {
        const key = scopeKey("SD", k);
        delete this.v13Sessions[key];
        delete this.v13RoundAnswers[key];
        delete this.v13CompletedKey[key];
        delete this.v13LocalSdOrder[key];
      }
    }
  });
})();


