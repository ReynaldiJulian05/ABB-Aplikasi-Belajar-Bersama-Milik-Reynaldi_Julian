/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/10-learning-science.js */
/* ============================================================================
   UPGRADE PATCH v9 ULTIMATE (v9 + v10 MERGED — NON-DESTRUCTIVE):
   1. Fix app.toggleStudyTip(qId) (Lihat Trik di Mode STAN & SNBT)
   2. Fix loadStorage() agar field v7/v8/v9/v10 tidak hilang saat reload
   3. Fix bindKeyboard() agar panah Kiri/Kanan aktif di Mode Belajar
   4. Fix copyRawText() dengan .catch() fallback + Toast Notification non-blokir
   5. Daftar Pustaka diperluas: 40 -> 62 sumber peer-reviewed / resmi
   6. Mode Interleaving + Kalibrasi Keyakinan (Yakin/Ragu/Tebak) + Hypercorrection Alert
   7. Newman Error Analysis 1-klik tag + grafik batang distribusi kesalahan
   8. Self-Explanation Prompt per soal + Leitner 5-Box Spaced Repetition
   9. Try-Out Telemetry (timeSpentSec, Time-Sink Alert, Rapid Guessing) + Hide Timer + Breathing Cue + Refleksi
  10. SVG Score Trend Line Chart + Daily Goal & If-Then Planner + Backup/Restore (.json)
  11. Filter Modul STAN + Latihan Worked-Example Fading interaktif
   ============================================================================ */

if (typeof VERIFIED_REFERENCES !== "undefined") {
  const existingNos = new Set(VERIFIED_REFERENCES.map(r => r.no));
  const v9Refs = [
    { no: 41, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Sweller, J. (1988). Cognitive Load During Problem Solving: Effects on Learning. Cognitive Science, 12(2), 257–285." },
    { no: 42, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Mayer, R. E. (2020). Multimedia Learning (3rd ed.). Cambridge: Cambridge University Press." },
    { no: 43, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Chi, M. T. H., De Leeuw, N., Chiu, M.-H., & LaVancher, C. (1994). Eliciting Self-Explanations Improves Understanding. Cognitive Science, 18(3), 439–477." },
    { no: 44, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Shute, V. J. (2008). Focus on Formative Feedback. Review of Educational Research, 78(1), 153–189." },
    { no: 45, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed Practice in Verbal Recall Tasks: A Review and Quantitative Synthesis. Psychological Bulletin, 132(3), 354–380." },
    { no: 46, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Bjork, E. L., & Bjork, R. A. (2011). Making Things Hard on Yourself, But in a Good Way: Creating Desirable Difficulties to Enhance Learning. In Psychology and the Real World (pp. 56–64). Worth Publishers." },
    { no: 47, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Pólya, G. (1945). How to Solve It: A New Aspect of Mathematical Method. Princeton, NJ: Princeton University Press." },
    { no: 48, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "Nielsen, J. (1994). 10 Usability Heuristics for User Interface Design. Nielsen Norman Group." },
    { no: 49, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "World Wide Web Consortium (W3C). (2023). Web Content Accessibility Guidelines (WCAG) 2.2 (w3.org/TR/WCAG22/)." },
    { no: 50, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Butterfield, B., & Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. Journal of Experimental Psychology: Learning, Memory, and Cognition, 27(6), 1491–1494." },
    { no: 51, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Dunlosky, J., & Rawson, K. A. (2012). Overconfidence produces underachievement: Inaccurate self evaluations undermine students' learning and retention. Learning and Instruction, 22(4), 271–280." },
    { no: 52, mode: "INTL", kat: "Psikometri Ujian & HOTS Internasional", text: "Newman, M. A. (1977). An analysis of sixth-grade pupils' errors on written mathematical tasks. Victorian Institute for Educational Research Bulletin, 39, 31–43." },
    { no: 53, mode: "INTL", kat: "Psikometri Ujian & HOTS Internasional", text: "Wise, S. L., & Kong, X. (2005). Response time effort: A new measure of examinee motivation in computer-based tests. Applied Measurement in Education, 18(2), 163–183." },
    { no: 54, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Zeidner, M. (1998). Test Anxiety: The State of the Art. New York, NY: Plenum Press (Springer)." },
    { no: 55, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Woźniak, P. A., & Gorzelańczyk, E. J. (1994). Optimization of repetition spacing in the practice of learning. Acta Neurobiologiae Experimentalis, 54(1), 59–62." },
    { no: 56, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. Theory Into Practice, 41(2), 64–70." },
    { no: 57, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503." },
    { no: 58, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist, 55(1), 68–78." },
    { no: 59, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Kintsch, W. (1998). Comprehension: A Paradigm for Cognition. Cambridge: Cambridge University Press." },
    { no: 60, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Paivio, A. (1986). Mental Representations: A Dual Coding Approach. New York, NY: Oxford University Press." },
    { no: 61, mode: "INTL", kat: "Sains Belajar & Kognitif", text: "Renkl, A., & Atkinson, R. K. (2003). Structuring the transition from example study to problem solving in cognitive skill acquisition: A cognitive load perspective. Educational Psychologist, 38(1), 15–22." },
    { no: 62, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "Gierl, M. J., & Haladyna, T. M. (Eds.). (2013). Automatic Item Generation: Theory and Practice. New York, NY: Routledge." }
  ];
  v9Refs.forEach(ref => { if (!existingNos.has(ref.no)) VERIFIED_REFERENCES.push(ref); });
}

(function upgradeAppToV9Ultimate() {
  const _v8Init = app.init.bind(app);
  const _v8ApplyStudyFilters = app.applyStudyFilters.bind(app);
  const _v8RenderStudyQuestion = app.renderStudyQuestion.bind(app);
  const _v8AnswerStudy = app.answerStudyQuestion.bind(app);
  const _v8RecordOutcome = app.recordOutcomeToAnalytics.bind(app);
  const _v8RenderAnalytics = app.renderAnalyticsDashboard.bind(app);
  const _v8RenderTryOutSetup = app.renderTryOutSetup.bind(app);
  const _v8StartTryOut = app.startTryOut.bind(app);
  const _v8GoToCatQuestion = app.goToCatQuestion.bind(app);
  const _v8FinishTryOut = app.finishTryOut.bind(app);
  const _v8UpdateHomeCards = app.updateHomeCards.bind(app);
  const _v8ToggleBookmark = app.toggleBookmarkQuestion.bind(app);

  const LEITNER_DAYS = [0, 0, 1, 3, 7, 14];
  const NEWMAN_TAGS = ["Salah Baca", "Salah Konsep", "Salah Rumus", "Salah Hitung", "Kurang Waktu"];

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function hydrateProgress(raw, target) {
    if (!target || typeof target !== "object") target = {};
    const src = (raw && typeof raw === "object") ? raw : {};
    target.answers = (src.answers && typeof src.answers === "object") ? src.answers : (target.answers || {});
    target.index = typeof src.index === "number" ? src.index : (target.index || 0);
    target.history = Array.isArray(src.history) ? src.history : (target.history || []);
    target.mistakes = (src.mistakes && typeof src.mistakes === "object") ? src.mistakes : (target.mistakes || {});
    target.subtesStats = (src.subtesStats && typeof src.subtesStats === "object") ? src.subtesStats : (target.subtesStats || {});
    target.bookmarks = Array.isArray(src.bookmarks) ? src.bookmarks : (target.bookmarks || []);
    target.recentTryOutIds = Array.isArray(src.recentTryOutIds) ? src.recentTryOutIds : (target.recentTryOutIds || []);
    target.errorTags = (src.errorTags && typeof src.errorTags === "object") ? src.errorTags : {};
    target.selfExplanations = (src.selfExplanations && typeof src.selfExplanations === "object") ? src.selfExplanations : {};
    target.confidenceMap = (src.confidenceMap && typeof src.confidenceMap === "object") ? src.confidenceMap : {};
    target.confidenceStats = (src.confidenceStats && typeof src.confidenceStats === "object")
      ? src.confidenceStats
      : { yakinOk: 0, yakinNo: 0, raguOk: 0, raguNo: 0, tebakOk: 0, tebakNo: 0 };
    target.dailyLog = (src.dailyLog && typeof src.dailyLog === "object") ? src.dailyLog : {};
    return target;
  }

  Object.assign(app, {
    interleavingEnabled: false,
    confidenceModeEnabled: true,
    pendingConfidence: {},
    timerHidden: false,
    _catQuestionStartMs: null,
    _toastTimer: null,
    _studyKeyBound: false,

    showToast(msg, durMs) {
      const el = document.getElementById("rjToast");
      if (!el) return;
      el.textContent = msg;
      el.classList.add("show");
      if (this._toastTimer) clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => el.classList.remove("show"), durMs || 2200);
    },

    /* FIX #1: Tombol "Lihat Trik" yang sebelumnya undefined di v7/v8 */
    toggleStudyTip(qId) {
      if (!this.studyShowTip || typeof this.studyShowTip !== "object") this.studyShowTip = {};
      this.studyShowTip[qId] = !this.studyShowTip[qId];
      if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.chime();
      this.renderStudyQuestion();
    },

    /* FIX #2: Pulihkan seluruh field localStorage tanpa tertimpa _v6LoadStorage() */
    loadStorage() {
      try {
        const rawStan = JSON.parse(localStorage.getItem("progress_pknstan") || "null");
        this.progressStan = hydrateProgress(rawStan, this.progressStan);
        const rawSnbt = JSON.parse(localStorage.getItem("progress_snbt") || "null");
        this.progressSnbt = hydrateProgress(rawSnbt, this.progressSnbt);
        if (localStorage.getItem("platform_theme") === "dark") {
          document.body.classList.add("dark");
          const tb = document.getElementById("themeBtn");
          if (tb) tb.textContent = "☀️ Terang";
        }
        const savedFont = parseInt(localStorage.getItem("platform_font") || "16", 10);
        if (!isNaN(savedFont) && savedFont >= 12 && savedFont <= 24) {
          this.fontSize = savedFont;
          document.documentElement.style.setProperty("--font-scale", savedFont + "px");
        }
      } catch (_) {
        this.progressStan = hydrateProgress(null, this.progressStan);
        this.progressSnbt = hydrateProgress(null, this.progressSnbt);
      }
    },

    /* FIX #3: Aktifkan panah Kiri/Kanan juga di Mode Belajar */
    init() {
      _v8Init();
      this.loadSrlUI();
      if (!this._studyKeyBound) {
        this._studyKeyBound = true;
        document.addEventListener("keydown", (e) => {
          const belajarEl = document.getElementById("view-belajar");
          if (!belajarEl || !belajarEl.classList.contains("active")) return;
          if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
          if (e.key === "ArrowRight") this.navStudy(1);
          else if (e.key === "ArrowLeft") this.navStudy(-1);
        });
      }
    },

    /* FIX #4: Clipboard fallback aman untuk content:// Android + Toast */
    copyRawText(text) {
      const fallbackCopy = () => {
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          this.showToast("📋 Catatan berhasil disalin!");
        } catch (_) {
          this.showToast("⚠️ Gagal menyalin otomatis. Silakan salin manual.");
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => this.showToast("📋 Catatan berhasil disalin!"))
          .catch(() => fallbackCopy());
      } else {
        fallbackCopy();
      }
    },

    toggleBookmarkQuestion(qId) {
      _v8ToggleBookmark(qId);
      this.showToast("🔖 Status bookmark diperbarui.");
    },

    /* --- SRL: DAILY GOAL & IF-THEN PLAN --- */
    loadSrlUI() {
      const goal = parseInt(localStorage.getItem("rj_daily_goal") || "15", 10) || 15;
      const plan = localStorage.getItem("rj_if_then_plan") || "";
      const gi = document.getElementById("dailyGoalInput");
      const pi = document.getElementById("ifThenInput");
      if (gi) gi.value = goal;
      if (pi) pi.value = plan;
      this.updateDailyGoalBar();
    },

    saveDailyGoal(val) {
      const n = Math.min(200, Math.max(5, parseInt(val, 10) || 15));
      localStorage.setItem("rj_daily_goal", String(n));
      this.updateDailyGoalBar();
      this.showToast("🎯 Target harian disimpan: " + n + " soal/hari");
    },

    saveIfThenPlan() {
      const pi = document.getElementById("ifThenInput");
      if (!pi) return;
      localStorage.setItem("rj_if_then_plan", pi.value.trim());
      if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.chime();
      this.showToast("💾 Kontrak belajar If-Then tersimpan!");
    },

    updateDailyGoalBar() {
      const goal = parseInt(localStorage.getItem("rj_daily_goal") || "15", 10) || 15;
      const tk = todayKey();
      const cStan = (this.progressStan && this.progressStan.dailyLog && this.progressStan.dailyLog[tk]) || 0;
      const cSnbt = (this.progressSnbt && this.progressSnbt.dailyLog && this.progressSnbt.dailyLog[tk]) || 0;
      const done = cStan + cSnbt;
      const pct = Math.min(100, Math.round((done / goal) * 100));
      const lab = document.getElementById("dailyGoalLabel");
      const bar = document.getElementById("dailyGoalBar");
      const stk = document.getElementById("dailyGoalStreak");
      if (lab) lab.textContent = "Progres Hari Ini: " + done + " / " + goal + " soal (" + pct + "%)";
      if (bar) bar.style.width = pct + "%";
      if (stk) stk.textContent = done >= goal ? "✅ Target Tercapai!" : "";
    },

    updateHomeCards() {
      _v8UpdateHomeCards();
      this.updateDailyGoalBar();
    },

    /* --- MODUL SEARCH STAN & WORKED-EXAMPLE FADING --- */
    filterStanModules(query) {
      const q = String(query || "").trim().toLowerCase();
      document.querySelectorAll("#materiList details.materi-acc").forEach(el => {
        const kw = (el.getAttribute("data-keywords") || "").toLowerCase();
        const txt = (el.textContent || "").toLowerCase();
        el.style.display = (!q || kw.includes(q) || txt.includes(q)) ? "" : "none";
      });
    },

    checkFading(inputId, expected, fbId, okMsg) {
      const inp = document.getElementById(inputId);
      const fb = document.getElementById(fbId);
      if (!inp || !fb) return;
      const val = parseFloat(inp.value);
      if (!isNaN(val) && Math.abs(val - expected) < 0.01) {
        fb.style.color = "var(--success)";
        fb.textContent = "✅ " + okMsg;
        if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.correct();
      } else {
        fb.style.color = "var(--danger)";
        fb.textContent = "❌ Belum tepat. Coba periksa kembali langkah rumusnya!";
        if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.wrong();
      }
    },

    /* --- INTERLEAVING & CONFIDENCE CALIBRATION --- */
    toggleInterleaving(isOn) {
      this.interleavingEnabled = !!isOn;
      this.applyStudyFilters();
      this.showToast(isOn ? "🔀 Mode Interleaving aktif (soal dicampur acak)" : "Urutan soal standar dipulihkan");
    },

    toggleConfidenceMode(isOn) {
      this.confidenceModeEnabled = !!isOn;
      this.renderStudyQuestion();
    },

    setConfidence(qId, level) {
      this.pendingConfidence[qId] = level;
      if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.select();
      this.renderStudyQuestion();
    },

    applyStudyFilters() {
      _v8ApplyStudyFilters();
      if (this.interleavingEnabled && Array.isArray(this.studyFiltered) && this.studyFiltered.length > 1) {
        this.studyFiltered = this.shuffleArray(this.studyFiltered);
        const prog = this.getCurrentProgress();
        if (prog.index >= this.studyFiltered.length) prog.index = 0;
        this.renderStudyQuestion();
      }
    },

    setErrorTag(qId, tag) {
      const prog = this.getCurrentProgress();
      if (!prog.errorTags) prog.errorTags = {};
      prog.errorTags[qId] = (prog.errorTags[qId] === tag) ? "" : tag;
      if (!prog.errorTags[qId]) delete prog.errorTags[qId];
      this.saveModeProgress();
      if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.select();
      this.renderStudyQuestion();
      this.showToast(prog.errorTags[qId] ? "🔬 Ditandai: " + tag : "Tag kesalahan dihapus");
    },

    saveSelfExplanation(qId) {
      const ta = document.getElementById("selfExpInput");
      if (!ta) return;
      const prog = this.getCurrentProgress();
      if (!prog.selfExplanations) prog.selfExplanations = {};
      const val = ta.value.trim();
      if (val) prog.selfExplanations[qId] = val;
      else delete prog.selfExplanations[qId];
      this.saveModeProgress();
      if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.chime();
      this.showToast("✍️ Penjelasan mandirimu tersimpan!");
    },

    renderStudyQuestion() {
      // Pastikan q.tips tidak undefined
      const prog = this.getCurrentProgress();
      const q = (this.studyFiltered && this.studyFiltered[prog.index]) ? this.studyFiltered[prog.index] : null;
      if (q && !q.tips) {
        q.tips = "Identifikasi kata kunci utama pada soal, eliminasi dua opsi yang paling tidak relevan, lalu cocokkan dengan konsep dasar topik " + (q.topik || q.subtes) + ".";
      }
      _v8RenderStudyQuestion();
      if (!q) return;

      const container = document.getElementById("studyContainer");
      if (!container) return;
      const isAnswered = prog.answers[q.id] !== undefined;

      // 1. Inject Confidence Picker sebelum menjawab
      if (!isAnswered && this.confidenceModeEnabled) {
        const cur = this.pendingConfidence[q.id] || "";
        const optList = container.querySelector(".options-list");
        if (optList) {
          const bar = document.createElement("div");
          bar.className = "conf-bar no-print";
          bar.innerHTML =
            '<span><strong>🎯 Seberapa yakin kamu?</strong> <small style="color:var(--text-muted);">(opsional)</small></span>' +
            '<button type="button" class="conf-btn ' + (cur === "yakin" ? "active-yakin" : "") + '" onclick="app.setConfidence(\'' + q.id + '\', \'yakin\')">🟢 Yakin</button>' +
            '<button type="button" class="conf-btn ' + (cur === "ragu" ? "active-ragu" : "") + '" onclick="app.setConfidence(\'' + q.id + '\', \'ragu\')">🟡 Ragu</button>' +
            '<button type="button" class="conf-btn ' + (cur === "tebak" ? "active-tebak" : "") + '" onclick="app.setConfidence(\'' + q.id + '\', \'tebak\')">🔴 Tebak</button>';
          optList.parentNode.insertBefore(bar, optList);
        }
      }

      // 2. Inject Hypercorrection Alert, Newman Error Tag & Self-Explanation Prompt setelah menjawab
      if (isAnswered) {
        const userChoice = prog.answers[q.id];
        const isOpt = (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? (q.skorOpsi[userChoice] === 5) : (userChoice === q.kunci);
        const nb = container.querySelector(".notebook-box");
        const anchor = nb || container.querySelector(".options-list");
        if (anchor) {
          const extra = document.createElement("div");
          extra.className = "no-print";
          let inner = "";

          const conf = prog.confidenceMap && prog.confidenceMap[q.id];
          if (conf === "yakin" && !isOpt) {
            inner += '<div class="hyper-alert miskonsepsi">⚠️ <strong>Miskonsepsi Kritis (Hypercorrection Effect):</strong> Kamu sangat yakin tetapi jawaban kurang tepat. Baca pembahasan dengan teliti—momen ini paling ampuh untuk memperbaiki memori jangka panjang!</div>';
          } else if (conf === "tebak" && isOpt) {
            inner += '<div class="hyper-alert lucky">🎲 <strong>Benar karena Tebak:</strong> Jangan terjebak ilusi kompetensi! Simpan soal ini atau tulis ulang alasannya agar benar-benar dikuasai saat ujian.</div>';
          }

          if (!isOpt) {
            const curTag = (prog.errorTags && prog.errorTags[q.id]) || "";
            const chips = NEWMAN_TAGS.map(t =>
              '<button type="button" class="err-chip ' + (curTag === t ? "active" : "") + '" onclick="app.setErrorTag(\'' + q.id + '\', \'' + t + '\')">' + t + '</button>'
            ).join("");
            inner += '<div class="err-tag-wrap"><strong>🔬 Mengapa salah? (Newman Error Analysis):</strong><div>' + chips + '</div></div>';
          }

          const savedExp = (prog.selfExplanations && prog.selfExplanations[q.id]) || "";
          inner += '<div class="self-exp-box"><strong>✍️ Tulis Ulang Alasannya dengan Bahasamu Sendiri (<em>Self-Explanation</em> — Chi et al., 1994):</strong>' +
            '<textarea id="selfExpInput" rows="2" placeholder="Contoh: Aku pilih opsi ini karena rumus cepatnya...">' + this.escapeHtml(savedExp) + '</textarea>' +
            '<div style="margin-top:6px;"><button type="button" class="btn btn-sm btn-primary" onclick="app.saveSelfExplanation(\'' + q.id + '\')">💾 Simpan Penjelasan</button></div></div>';

          extra.innerHTML = inner;
          if (nb) nb.appendChild(extra);
          else anchor.parentNode.insertBefore(extra, anchor.nextSibling);
        }
      }
    },

    answerStudyQuestion(qId, optIdx) {
      const prog = this.getCurrentProgress();
      const wasUnanswered = prog.answers[qId] === undefined;
      const q = this.studyFiltered.find(item => item.id === qId) || this.getCurrentPool().find(item => item.id === qId);

      if (q && wasUnanswered) {
        const tk = todayKey();
        if (!prog.dailyLog) prog.dailyLog = {};
        prog.dailyLog[tk] = (prog.dailyLog[tk] || 0) + 1;

        const conf = this.pendingConfidence[qId];
        if (conf) {
          if (!prog.confidenceMap) prog.confidenceMap = {};
          if (!prog.confidenceStats) prog.confidenceStats = { yakinOk: 0, yakinNo: 0, raguOk: 0, raguNo: 0, tebakOk: 0, tebakNo: 0 };
          prog.confidenceMap[qId] = conf;
          const isOpt = (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? (q.skorOpsi[optIdx] === 5) : (optIdx === q.kunci);
          const key = conf + (isOpt ? "Ok" : "No");
          prog.confidenceStats[key] = (prog.confidenceStats[key] || 0) + 1;
        }
      }
      _v8AnswerStudy(qId, optIdx);
      this.updateDailyGoalBar();
    },

    /* --- LEITNER 5-BOX SPACED REPETITION --- */
    recordOutcomeToAnalytics(q, isOptimal) {
      _v8RecordOutcome(q, isOptimal);
      const prog = this.getCurrentProgress();
      if (!prog.mistakes || !q || !q.id) return;
      const now = Date.now();
      const dayMs = 86400000;
      if (!isOptimal) {
        const m = prog.mistakes[q.id];
        if (m) {
          m.box = 1;
          m.nextReviewAt = now;
        }
      } else if (prog.mistakes[q.id]) {
        const m = prog.mistakes[q.id];
        const nextBox = Math.min(5, (m.box || 1) + 1);
        m.box = nextBox;
        m.nextReviewAt = now + LEITNER_DAYS[nextBox] * dayMs;
        if (nextBox >= 5) delete prog.mistakes[q.id];
      }
      this.saveModeProgress();
    },

    /* --- ANALITIK v9+v10: TREND SVG + NEWMAN + CALIBRATION + LEITNER BADGES --- */
    renderAnalyticsDashboard() {
      _v8RenderAnalytics();
      const prog = this.getCurrentProgress();

      // 1. Score Trend Line Chart SVG
      const trendEl = document.getElementById("scoreTrendSvgContainer");
      if (trendEl) {
        const hist = (prog.history || []).slice(0, 12).reverse();
        if (hist.length === 0) {
          trendEl.innerHTML = '<p style="font-size:0.88rem; color:var(--text-muted); margin:4px 0;">Belum ada riwayat Try-Out. Selesaikan minimal 1 sesi Try-Out untuk melihat grafik perkembangan skormu.</p>';
        } else {
          const isStan = this.activeMode === "STAN";
          const maxVal = isStan ? 550 : 850;
          const W = 580, H = 195, padL = 44, padR = 24, padT = 22, padB = 34;
          const plotW = W - padL - padR, plotH = H - padT - padB;
          const vals = hist.map(h => isStan ? (h.total || 0) : (h.estIrt || 300));
          const pts = vals.map((v, idx) => {
            const x = hist.length === 1 ? (padL + plotW / 2) : (padL + (idx / (hist.length - 1)) * plotW);
            const y = padT + plotH - (Math.min(maxVal, Math.max(0, v)) / maxVal) * plotH;
            return { x: x, y: y, v: v, d: (hist[idx].difficulty || "MED").slice(0, 3) };
          });
          let grid = "";
          [0, 0.25, 0.5, 0.75, 1].forEach(f => {
            const gy = (padT + plotH - f * plotH).toFixed(1);
            const gv = Math.round(f * maxVal);
            grid += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="currentColor" opacity="0.15"/>' +
                    '<text x="' + (padL - 6) + '" y="' + (Number(gy) + 4) + '" font-size="10" text-anchor="end" fill="currentColor" opacity="0.7">' + gv + '</text>';
          });
          const poly = pts.map(p => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");
          const dots = pts.map((p, idx) =>
            '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.8" fill="' + (isStan ? "#1d4ed8" : "#0891b2") + '"/>' +
            '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 9).toFixed(1) + '" font-size="10.5" font-weight="800" text-anchor="middle" fill="currentColor">' + p.v + '</text>' +
            '<text x="' + p.x.toFixed(1) + '" y="' + (H - 12) + '" font-size="9.5" text-anchor="middle" fill="currentColor" opacity="0.75">#' + (idx + 1) + ' (' + p.d + ')</text>'
          ).join("");
          trendEl.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%; max-width:660px; height:auto; display:block;" xmlns="http://www.w3.org/2000/svg">' +
            grid +
            (pts.length > 1 ? '<polyline points="' + poly + '" fill="none" stroke="' + (isStan ? "#2563eb" : "#06b6d4") + '" stroke-width="3" stroke-linejoin="round"/>' : '') +
            dots + '</svg>';
        }
      }

      // 2. Newman Error Analysis Chart
      const newmanEl = document.getElementById("newmanErrorChart");
      if (newmanEl) {
        const counts = {};
        NEWMAN_TAGS.forEach(t => counts[t] = 0);
        const tagsObj = prog.errorTags || {};
        let totalTags = 0;
        Object.values(tagsObj).forEach(t => { if (counts[t] !== undefined) { counts[t]++; totalTags++; } });
        if (totalTags === 0) {
          newmanEl.innerHTML = '<p style="font-size:0.86rem; color:var(--text-muted); margin:4px 0;">Belum ada tag kesalahan. Tandai penyebab salah (1-klik) pada soal yang keliru di Mode Belajar.</p>';
        } else {
          let topTag = NEWMAN_TAGS[0];
          NEWMAN_TAGS.forEach(t => { if (counts[t] > counts[topTag]) topTag = t; });
          const bars = NEWMAN_TAGS.map(t => {
            const pct = Math.round((counts[t] / totalTags) * 100);
            return '<div style="margin-bottom:8px;"><div style="display:flex; justify-content:space-between; font-size:0.83rem;"><strong>' + t + '</strong><span>' + counts[t] + ' (' + pct + '%)</span></div>' +
                   '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%; background:#dc2626;"></div></div></div>';
          }).join("");
          newmanEl.innerHTML = bars + '<div style="font-size:0.82rem; color:var(--text-muted); margin-top:8px;">Fokus perbaikan utama: <strong>' + topTag + '</strong>.</div>';
        }
      }

      // 3. Confidence Calibration Box
      const calEl = document.getElementById("confidenceCalibrationBox");
      if (calEl) {
        const cs = prog.confidenceStats || { yakinOk: 0, yakinNo: 0, raguOk: 0, raguNo: 0, tebakOk: 0, tebakNo: 0 };
        const tot = cs.yakinOk + cs.yakinNo + cs.raguOk + cs.raguNo + cs.tebakOk + cs.tebakNo;
        if (tot === 0) {
          calEl.innerHTML = '<p style="font-size:0.86rem; color:var(--text-muted); margin:4px 0;">Pilih tingkat keyakinan (Yakin / Ragu / Tebak) sebelum menjawab soal di Mode Belajar untuk mengukur kalibrasi metakognisimu.</p>';
        } else {
          const yakinTot = cs.yakinOk + cs.yakinNo;
          const yakinAcc = yakinTot ? Math.round((cs.yakinOk / yakinTot) * 100) : 0;
          calEl.innerHTML =
            '<div class="grid-3" style="margin-bottom:8px;">' +
            '<div class="stat-box"><div class="label">🟢 Yakin &amp; Benar</div><div class="val" style="font-size:1.15rem; color:var(--success);">' + cs.yakinOk + '</div></div>' +
            '<div class="stat-box"><div class="label">⚠️ Miskonsepsi</div><div class="val" style="font-size:1.15rem; color:var(--danger);">' + cs.yakinNo + '</div></div>' +
            '<div class="stat-box"><div class="label">🎲 Benar Tebak</div><div class="val" style="font-size:1.15rem; color:var(--warning);">' + cs.tebakOk + '</div></div>' +
            '</div>' +
            '<div style="font-size:0.83rem; color:var(--text-muted);">Akurasi saat merasa <strong>Yakin</strong>: <strong>' + yakinAcc + '%</strong> (' + cs.yakinOk + '/' + yakinTot + ').</div>';
        }
      }

      // 4. Tambah badge Leitner 5-Box pada #mistakeBankList
      const mbEl = document.getElementById("mistakeBankList");
      if (mbEl && prog.mistakes) {
        const keys = Object.keys(prog.mistakes);
        if (keys.length > 0) {
          const now = Date.now();
          const dueCount = keys.filter(k => !prog.mistakes[k].nextReviewAt || prog.mistakes[k].nextReviewAt <= now).length;
          const summary = document.createElement("div");
          summary.style.cssText = "font-size:0.82rem; margin-bottom:10px; display:flex; gap:8px; flex-wrap:wrap;";
          summary.innerHTML = '<span class="leitner-badge leitner-due">🔴 Jatuh Tempo Hari Ini: ' + dueCount + ' soal</span>' +
                              '<span class="leitner-badge">📦 Total Antrean Leitner: ' + keys.length + ' soal</span>';
          mbEl.insertBefore(summary, mbEl.firstChild);
        }
      }
    },

    /* --- TRY-OUT TELEMETRY, HIDE TIMER, BREATHING CUE & REFLEKSI --- */
    toggleTryOutTimerVis() {
      this.timerHidden = !this.timerHidden;
      const el = document.getElementById("catTimer");
      const btn = document.getElementById("toggleTimerVisBtn");
      if (el) el.style.visibility = this.timerHidden ? "hidden" : "visible";
      if (btn) btn.textContent = this.timerHidden ? "🙈" : "👁️";
    },

    runBreathCue() {
      const el = document.getElementById("breathCueText");
      if (!el) return;
      el.textContent = "🌬️ Tarik napas perlahan (4 detik)...";
      setTimeout(() => { if (el) el.textContent = "⏸️ Tahan lembut (4 detik)..."; }, 4000);
      setTimeout(() => { if (el) el.textContent = "😮‍💨 Hembuskan perlahan (4 detik)... Siap fokus!"; }, 8000);
    },

    renderTryOutSetup() {
      _v8RenderTryOutSetup();
      const setup = document.getElementById("tryoutSetup");
      if (setup) {
        const cue = document.createElement("div");
        cue.style.cssText = "margin-top:12px; padding:9px 12px; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border); font-size:0.83rem; display:flex; flex-wrap:wrap; align-items:center; gap:8px;";
        cue.innerHTML = '<button type="button" class="btn btn-sm" onclick="app.runBreathCue()">🧘 Napas Fokus 12 Detik</button>' +
                        '<span id="breathCueText" style="color:var(--text-muted);">Tips anti-cemas ujian (Zeidner, 1998): tenangkan napas sebelum menekan Mulai.</span>';
        setup.appendChild(cue);
      }
    },

    _flushCatQuestionTime() {
      if (!this.toState || this.toState.finished || !this._catQuestionStartMs) return;
      const elapsed = Math.max(0, Math.round((Date.now() - this._catQuestionStartMs) / 1000));
      if (!this.toState.timeSpent) this.toState.timeSpent = {};
      const idx = this.toState.currentIdx;
      this.toState.timeSpent[idx] = (this.toState.timeSpent[idx] || 0) + elapsed;
      this._catQuestionStartMs = Date.now();
    },

    startTryOut() {
      this.timerHidden = false;
      const el = document.getElementById("catTimer");
      if (el) el.style.visibility = "visible";
      const btn = document.getElementById("toggleTimerVisBtn");
      if (btn) btn.textContent = "👁️";
      _v8StartTryOut();
      if (this.toState) {
        this.toState.timeSpent = {};
        this._catQuestionStartMs = Date.now();
      }
    },

    goToCatQuestion(i) {
      this._flushCatQuestionTime();
      _v8GoToCatQuestion(i);
    },

    saveTryOutReflection() {
      const inp = document.getElementById("toReflectionInput");
      if (!inp) return;
      const prog = this.getCurrentProgress();
      if (prog.history && prog.history.length > 0) {
        prog.history[0].reflection = inp.value.trim();
        this.saveModeProgress();
        this.showToast("📝 Refleksi Try-Out tersimpan ke riwayat!");
      }
    },

    finishTryOut() {
      this._flushCatQuestionTime();
      const timeMap = (this.toState && this.toState.timeSpent) ? Object.assign({}, this.toState.timeSpent) : {};
      const ansMap = (this.toState && this.toState.answers) ? Object.assign({}, this.toState.answers) : {};
      const qLen = (this.toState && this.toState.questions) ? this.toState.questions.length : 0;
      const qArr = (this.toState && this.toState.questions) ? this.toState.questions : [];
      _v8FinishTryOut();

      const resDiv = document.getElementById("tryoutResult");
      if (!resDiv || qLen === 0) return;

      let totalSec = 0, rapidCount = 0;
      const arr = [];
      for (let i = 0; i < qLen; i++) {
        const s = timeMap[i] || 0;
        totalSec += s;
        if (ansMap[i] !== undefined && s > 0 && s < 10) rapidCount++;
        arr.push({ no: i + 1, sub: qArr[i].subtes, sec: s });
      }
      const avgSec = Math.round(totalSec / qLen);
      const slowest = arr.filter(x => x.sec > 0).sort((a, b) => b.sec - a.sec).slice(0, 4);
      const slowTxt = slowest.length
        ? slowest.map(x => "No. " + x.no + " [" + x.sub + "] (" + x.sec + " dtk)").join(", ")
        : "Belum ada durasi tercatat";

      const teleCard = document.createElement("div");
      teleCard.className = "card";
      teleCard.innerHTML =
        '<div class="card-header"><h3 class="card-title">⏱️ Telemetri Waktu &amp; Refleksi Diri (Wise &amp; Kong, 2005; Zimmerman, 2002)</h3></div>' +
        '<div class="grid-3" style="margin-bottom:10px;">' +
        '<div class="stat-box"><div class="label">Rata-rata / Soal</div><div class="val" style="font-size:1.18rem;">' + avgSec + ' dtk</div></div>' +
        '<div class="stat-box"><div class="label">Tebak Cepat (&lt;10 dtk)</div><div class="val" style="font-size:1.18rem; color:' + (rapidCount > 5 ? "var(--danger)" : "var(--primary)") + ';">' + rapidCount + ' soal</div></div>' +
        '<div class="stat-box"><div class="label">Total Waktu Aktif</div><div class="val" style="font-size:1.18rem;">' + this.formatTime(totalSec) + '</div></div>' +
        '</div>' +
        '<div style="font-size:0.86rem; margin-bottom:12px;"><strong>🐢 Soal Paling Lama (<em>Time-Sink Alert</em>):</strong> ' + slowTxt + '</div>' +
        '<div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">' +
        '<input type="text" id="toReflectionInput" style="flex:1; min-width:220px; font-size:0.86rem;" placeholder="Refleksi 1 kalimat: Apa 1 hal yang akan kamu perbaiki di Try-Out berikutnya?" />' +
        '<button type="button" class="btn btn-primary btn-sm" onclick="app.saveTryOutReflection()">💾 Simpan Refleksi</button></div>';

      if (resDiv.children.length >= 1) resDiv.insertBefore(teleCard, resDiv.children[1]);
      else resDiv.appendChild(teleCard);
    },

    /* --- EXPORT & RESTORE FULL BACKUP (.json) --- */
    exportFullBackup() {
      try {
        const payload = {
          app: "ABB — Aplikasi Belajar Bersama by Reynaldi Julian",
          version: "v13-shield",
          exportedAt: new Date().toISOString(),
          progress_pknstan: this.progressStan,
          progress_snbt: this.progressSnbt,
          rj_sound_config: JSON.parse(localStorage.getItem("rj_sound_config") || "null"),
          platform_theme: localStorage.getItem("platform_theme") || "light",
          platform_font: localStorage.getItem("platform_font") || "16",
          rj_daily_goal: localStorage.getItem("rj_daily_goal") || "15",
          rj_if_then_plan: localStorage.getItem("rj_if_then_plan") || ""
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "backup-belajar-reynaldi-" + todayKey() + ".json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (typeof SoundEffectEngine !== "undefined") SoundEffectEngine.chime();
        this.showToast("⬇️ Backup .json berhasil diunduh!");
      } catch (err) {
        this.showToast("⚠️ Gagal membuat backup: " + err.message);
      }
    },

    importFullBackup(evt) {
      const file = evt && evt.target && evt.target.files && evt.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || "{}"));
          if (!data.progress_pknstan && !data.progress_snbt) {
            throw new Error("Format file backup tidak dikenali.");
          }
          if (data.progress_pknstan) {
            this.progressStan = hydrateProgress(data.progress_pknstan, {});
            localStorage.setItem("progress_pknstan", JSON.stringify(this.progressStan));
          }
          if (data.progress_snbt) {
            this.progressSnbt = hydrateProgress(data.progress_snbt, {});
            localStorage.setItem("progress_snbt", JSON.stringify(this.progressSnbt));
          }
          if (data.rj_sound_config) localStorage.setItem("rj_sound_config", JSON.stringify(data.rj_sound_config));
          if (data.rj_daily_goal) localStorage.setItem("rj_daily_goal", String(data.rj_daily_goal));
          if (typeof data.rj_if_then_plan === "string") localStorage.setItem("rj_if_then_plan", data.rj_if_then_plan);
          if (typeof SoundEffectEngine !== "undefined") { SoundEffectEngine.load(); SoundEffectEngine.correct(); }
          this.syncSoundSettingsUI();
          this.loadSrlUI();
          this.updateHomeCards();
          this.showToast("✅ Backup berhasil dipulihkan!");
        } catch (err) {
          this.showToast("⚠️ Gagal restore: " + err.message);
        }
        evt.target.value = "";
      };
      reader.readAsText(file);
    }
  });
})();


