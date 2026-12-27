/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/37-tryout-cat-2026.js */
/* ============================================================================
   TRY-OUT CAT BKN 2026 TERPISAH:
   - SSCASN CPNS (KepmenPAN-RB 674/2026): Umum 65/80/166, Cumlaude 311/85,
     Disabilitas 286/60 (+ opsi 130 mnt netra), Papua 286/60
   - SPMB PKN STAN (KepmenPAN-RB 406/2026): Reguler & Pembibitan 65/80/156,
     Afirmasi 281/55 + TPA & TBI Drills
   - Stratified Blueprint Sampling (0 duplikat), Tab Lompat TWK|TIU|TKP,
     Auto-Save/Resume, Filter Review, & 1-Klik Remedial Sub-Aspek Lemah
   ============================================================================ */
(function initTryoutCat2026(global) {
  "use strict";

  function stratifiedSampleNoDup(sourcePool, count, subtes, trackContext) {
    const usedIds = new Set();
    const out = [];
    const base = app.shuffleArray(sourcePool.filter(q => q.subtes === subtes));
    for (const q of base) {
      if (out.length >= count) break;
      if (!usedIds.has(q.id)) {
        usedIds.add(q.id);
        out.push(app.shuffleQuestionOptions(q));
      }
    }
    let guard = 0;
    while (out.length < count && guard < 120) {
      guard++;
      const genList = QuestionGenerator.generateBySubtes(subtes, 1, trackContext);
      const g = genList[0];
      if (g && !usedIds.has(g.id)) {
        usedIds.add(g.id);
        out.push(app.shuffleQuestionOptions(g));
      }
    }
    return out;
  }

  function isSkdCatMode(mode) {
    return mode === "CPNS" || mode === "STAN" || String(mode || "").startsWith("KED_");
  }

  function getResumeKey(mode) {
    return `abb_cat_resume_${String(mode || "stan").toLowerCase()}`;
  }

  function getSchoolMeta(mode) {
    if (global.getKedinasanSchoolByModeKey) {
      const s = global.getKedinasanSchoolByModeKey(mode);
      if (s) return s;
    }
    return {
      slug: "pkn-stan",
      modeKey: "STAN",
      shortName: "PKN STAN",
      modeTitle: "Mode SPMB PKN STAN",
      icon: "🏛️",
      accent: "#1e3a8a"
    };
  }

  function saveCatResume(state) {
    if (!state || state.finished || state.isSd) return;
    try {
      localStorage.setItem(getResumeKey(state.mode), JSON.stringify({
        savedAt: Date.now(),
        mode: state.mode,
        track: state.track,
        participant: state.participant,
        remainingSec: state.remainingSec,
        currentIdx: state.currentIdx,
        answers: state.answers,
        doubts: state.doubts,
        skdCounts: state.skdCounts,
        questions: state.questions
      }));
    } catch (_) {}
  }

  function clearCatResume(mode) {
    try { localStorage.removeItem(getResumeKey(mode)); } catch (_) {}
  }

  global.ABB_TRYOUT_CAT_2026 = { stratifiedSampleNoDup, saveCatResume, clearCatResume, isSkdCatMode, getResumeKey };

  if (typeof app === "undefined" || !app) return;
  const _prevSetup = app.renderTryOutSetup ? app.renderTryOutSetup.bind(app) : null;
  const _prevStart = app.startTryOut ? app.startTryOut.bind(app) : null;
  const _prevRenderCat = app.renderCatQuestion ? app.renderCatQuestion.bind(app) : null;
  const _prevFinish = app.finishTryOut ? app.finishTryOut.bind(app) : null;

  Object.assign(app, {
    renderTryOutSetup() {
      if (this.activeMode === "SD" || this.activeMode === "SNBT") {
        return _prevSetup ? _prevSetup() : undefined;
      }
      const isCpns = this.activeMode === "CPNS";
      const school = isCpns ? null : getSchoolMeta(this.activeMode);
      const shortName = isCpns ? "CPNS" : school.shortName;
      const modeHeading = isCpns
        ? "SSCASN CPNS (KepmenPAN-RB 674/2026)"
        : `${school.modeTitle} (KepmenPAN-RB 406/2026)`;

      document.getElementById("tryoutActive").style.display = "none";
      document.getElementById("tryoutResult").style.display = "none";
      const setup = document.getElementById("tryoutSetup");
      setup.style.display = "block";
      const resumeKey = getResumeKey(this.activeMode);
      let hasResume = false;
      try { hasResume = !!localStorage.getItem(resumeKey); } catch (_) {}

      const trackOpts = isCpns
        ? `<option value="CPNS_UMUM">Umum — TWK ≥ 65, TIU ≥ 80, TKP ≥ 166 (674/2026)</option>
           <option value="CPNS_CUMLAUDE">Cumlaude / Diaspora — Total ≥ 311 &amp; TIU ≥ 85</option>
           <option value="CPNS_DISABILITAS">Disabilitas — Total ≥ 286 &amp; TIU ≥ 60</option>
           <option value="CPNS_PAPUA">Putra/Putri Papua — Total ≥ 286 &amp; TIU ≥ 60</option>`
        : `<option value="STAN_REGULER">${shortName} Reguler — TWK ≥ 65, TIU ≥ 80, TKP ≥ 156 (406/2026)</option>
           <option value="PEMBIBITAN">${shortName} Pembibitan — TWK ≥ 65, TIU ≥ 80, TKP ≥ 156</option>
           <option value="AFIRMASI">${shortName} Afirmasi — Total ≥ 281 &amp; TIU ≥ 55</option>`;

      setup.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">⏱️ Try-Out CAT BKN 2026 — ${modeHeading}</h2>
            <small style="color:var(--text-muted);">Sampling berstrata 0 duplikat • Tab lompat TWK | TIU | TKP • Auto-Save &amp; Resume • Pembahasan 5 Lapis.</small>
          </div>
          ${hasResume ? `<button type="button" class="btn btn-warning btn-sm" onclick="app.resumeSavedCat('${this.activeMode}')">⏯️ Lanjutkan Sesi Tersimpan</button>` : ""}
        </div>
        <div class="skd-pg-info-strip">
          ${isCpns
            ? `<span>🛡️ <strong>Umum:</strong> 65/80/<strong>166</strong></span><span>🎓 <strong>Cumlaude:</strong> Total ≥ 311 &amp; TIU ≥ 85</span><span>♿ <strong>Disabilitas/Papua:</strong> Total ≥ 286 &amp; TIU ≥ 60</span>`
            : `<span>${school.icon} <strong>Reguler:</strong> 65/80/<strong>156</strong></span><span>🤝 <strong>Pembibitan:</strong> 65/80/<strong>156</strong></span><span>🌱 <strong>Afirmasi:</strong> Total ≥ 281 &amp; TIU ≥ 55</span>`}
        </div>
        <div class="grid-3" style="margin-bottom:14px;">
          <div><label class="field-label" for="toParticipant">Nama Peserta</label><input type="text" id="toParticipant" value="Pejuang ${shortName} 2026" /></div>
          <div><label class="field-label" for="toTrack">Jalur &amp; Ambang Batas Resmi</label><select id="toTrack">${trackOpts}</select></div>
          <div><label class="field-label" for="toStanPack">Paket Simulasi</label>
            <select id="toStanPack">
              <option value="FULL_100" selected>Full SKD Resmi — 110 Soal • 100 Menit</option>
              <option value="FULL_90">Full SKD Speed Drill — 110 Soal • 90 Menit</option>
              ${isCpns ? `<option value="NETRA_130">Disabilitas Sensorik Netra — 110 Soal • 130 Menit</option>` : ""}
              <option value="MINI_30">Mini-SKD Proporsional — 30 Soal • 30 Menit</option>
              <option value="DRILL_TWK">Drill Subtes TWK — 30 Soal • 25 Menit</option>
              <option value="DRILL_TIU">Drill Subtes TIU — 35 Soal • 40 Menit</option>
              <option value="DRILL_TKP">Drill Subtes TKP — 45 Soal • 35 Menit</option>
            </select>
          </div>
        </div>
        <button type="button" class="btn btn-primary" style="${school ? `background:${school.accent};border-color:${school.accent};` : ""}" onclick="app.startTryOut()">🚀 Mulai Simulasi CAT ${shortName} 2026</button>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:0.82rem;color:var(--text-muted);">
          <button type="button" class="btn btn-sm" onclick="app.runBreathCue && app.runBreathCue()">🧘 Napas Fokus 12 Detik</button>
          <span id="breathCueText">Tips anti-cemas: tarik napas tenang sebelum menekan Mulai.</span>
        </div>
      `;
    },

    resumeSavedCat(mode) {
      try {
        const raw = localStorage.getItem(getResumeKey(mode));
        if (!raw) return;
        const saved = JSON.parse(raw);
        this.toState = Object.assign({ finished: false, timeSpent: {} }, saved);
        document.getElementById("tryoutSetup").style.display = "none";
        document.getElementById("tryoutResult").style.display = "none";
        document.getElementById("tryoutActive").style.display = "block";
        document.getElementById("catParticipantLabel").textContent = saved.participant;
        const school = mode === "CPNS" ? null : getSchoolMeta(mode);
        const rawLbl = global.ABB_OFFICIAL_TRYOUT?.SKD_THRESHOLDS[saved.track]?.label || saved.track;
        document.getElementById("catTrackLabel").textContent = school ? rawLbl.replace(/PKN STAN/g, school.shortName) : rawLbl;
        document.getElementById("catTotalCount").textContent = saved.questions.length;
        this.renderCatNumGrid();
        this.renderCatQuestion();
        this.startTryOutTimer();
      } catch (_) {}
    },

    startTryOut() {
      if (this.activeMode === "SD" || this.activeMode === "SNBT") {
        return _prevStart ? _prevStart() : undefined;
      }
      const isCpns = this.activeMode === "CPNS";
      const school = isCpns ? null : getSchoolMeta(this.activeMode);
      const trackCtx = isCpns ? "CPNS" : "STAN";
      const srcPool = isCpns ? this.cpnsPool : (this.getCurrentPool ? this.getCurrentPool() : this.stanPool);
      const participant = (document.getElementById("toParticipant")?.value || "").trim() || "Peserta";
      const track = document.getElementById("toTrack")?.value || (isCpns ? "CPNS_UMUM" : "STAN_REGULER");
      const pack = document.getElementById("toStanPack")?.value || "FULL_100";

      let durationMin = 100;
      let skdCounts = { TWK: 30, TIU: 35, TKP: 45 };
      let questions = [];
      if (pack === "FULL_90") durationMin = 90;
      else if (pack === "NETRA_130") durationMin = 130;
      else if (pack === "MINI_30") { durationMin = 30; skdCounts = { TWK: 8, TIU: 10, TKP: 12 }; }
      else if (pack === "DRILL_TWK") { durationMin = 25; skdCounts = { TWK: 30, TIU: 0, TKP: 0 }; }
      else if (pack === "DRILL_TIU") { durationMin = 40; skdCounts = { TWK: 0, TIU: 35, TKP: 0 }; }
      else if (pack === "DRILL_TKP") { durationMin = 35; skdCounts = { TWK: 0, TIU: 0, TKP: 45 }; }

      if (skdCounts.TWK) questions.push(...stratifiedSampleNoDup(srcPool, skdCounts.TWK, "TWK", trackCtx));
      if (skdCounts.TIU) questions.push(...stratifiedSampleNoDup(srcPool, skdCounts.TIU, "TIU", trackCtx));
      if (skdCounts.TKP) questions.push(...stratifiedSampleNoDup(srcPool, skdCounts.TKP, "TKP", trackCtx));

      this.toState = {
        mode: this.activeMode,
        participant,
        track,
        durationMin,
        skdCounts,
        remainingSec: durationMin * 60,
        questions,
        answers: {},
        doubts: {},
        currentIdx: 0,
        finished: false,
        timeSpent: {}
      };
      clearCatResume(this.activeMode);
      document.getElementById("tryoutSetup").style.display = "none";
      document.getElementById("tryoutResult").style.display = "none";
      document.getElementById("tryoutActive").style.display = "block";
      document.getElementById("catParticipantLabel").textContent = participant;
      const rawLbl = global.ABB_OFFICIAL_TRYOUT?.SKD_THRESHOLDS[track]?.label || track;
      document.getElementById("catTrackLabel").textContent = school ? rawLbl.replace(/PKN STAN/g, school.shortName) : rawLbl;
      document.getElementById("catTotalCount").textContent = questions.length;
      this.renderCatNumGrid();
      this.renderCatQuestion();
      this.startTryOutTimer();
    },

    renderCatQuestion() {
      if (_prevRenderCat) _prevRenderCat();
      const st = this.toState;
      if (!st || st.isSd) return;
      if (isSkdCatMode(st.mode)) saveCatResume(st);
      const card = document.getElementById("catQuestionCard");
      if (!card) return;

      // Apply v23 Rich Renderer (fractions, tables, local images, SVG diagrams) for ALL CAT modes
      const q = st.questions && st.questions[st.currentIdx];
      if (q && global.AbbRichRender) {
        const qEl = card.querySelector(".question-text");
        if (qEl && q.soal && /\\frac|\\sqrt|\^\{|_\{|\\times|\\div|\|.*\|/.test(q.soal)) {
          qEl.innerHTML = global.AbbRichRender.renderText(q.soal);
        }
        const oldVis = card.querySelector(".abb-v23-pre-vis");
        if (oldVis) oldVis.remove();
        const preHtml = global.AbbRichRender.renderPreVisuals(q);
        if (preHtml && qEl) {
          const wrap = document.createElement("div");
          wrap.className = "abb-v23-pre-vis";
          wrap.innerHTML = preHtml;
          qEl.insertAdjacentElement("afterend", wrap);
        }
        card.querySelectorAll(".options-list .option-item").forEach((btn, idx) => {
          const rawOpt = q.opsi && q.opsi[idx];
          if (!rawOpt || !/\\frac|\\sqrt|\^\{|_\{|\\times|\\div|\\pm|\\le|\\ge|\\neq|\\pi/.test(rawOpt)) return;
          const spans = btn.querySelectorAll("span");
          if (spans[1]) spans[1].innerHTML = global.AbbRichRender.formatInlineMath(global.AbbRichRender.esc(rawOpt));
        });
      }

      if (!isSkdCatMode(st.mode) || card.querySelector(".cat-jump-tabs")) return;
      const firstTwk = st.questions.findIndex(q => q.subtes === "TWK");
      const firstTiu = st.questions.findIndex(q => q.subtes === "TIU");
      const firstTkp = st.questions.findIndex(q => q.subtes === "TKP");
      const bar = document.createElement("div");
      bar.className = "cat-jump-tabs no-print";
      bar.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;";
      if (firstTwk >= 0) bar.innerHTML += `<button type="button" class="btn btn-sm" onclick="app.goToCatQuestion(${firstTwk})">TWK (${firstTwk + 1})</button>`;
      if (firstTiu >= 0) bar.innerHTML += `<button type="button" class="btn btn-sm" onclick="app.goToCatQuestion(${firstTiu})">TIU (${firstTiu + 1})</button>`;
      if (firstTkp >= 0) bar.innerHTML += `<button type="button" class="btn btn-sm" onclick="app.goToCatQuestion(${firstTkp})">TKP (${firstTkp + 1})</button>`;
      card.insertBefore(bar, card.firstChild);
    },

    finishTryOut() {
      const st = this.toState;
      if (st && isSkdCatMode(st.mode)) {
        clearCatResume(st.mode);
      }
      if (_prevFinish) _prevFinish();
      if (!st || !isSkdCatMode(st.mode)) return;
      const resDiv = document.getElementById("tryoutResult");
      if (!resDiv || resDiv.querySelector(".cat-review-filters")) return;

      // Hitung skor resmi sesuai KepmenPAN-RB 674/2026 atau 406/2026 & tampilkan tombol filter + remedial
      let twk = 0, tiu = 0, tkp = 0;
      st.questions.forEach((q, i) => {
        const a = st.answers[i];
        let pts = 0;
        if (a !== undefined) {
          if (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) pts = q.skorOpsi[a] || 0;
          else if (a === q.kunci) pts = 5;
        }
        if (q.subtes === "TWK") twk += pts;
        else if (q.subtes === "TIU") tiu += pts;
        else if (q.subtes === "TKP") tkp += pts;
      });
      const ev = global.ABB_OFFICIAL_TRYOUT
        ? global.ABB_OFFICIAL_TRYOUT.evaluateSkdResult({ TWK: twk, TIU: tiu, TKP: tkp }, st.track, st.skdCounts)
        : null;
      if (ev) {
        const school = st.mode === "CPNS" ? null : getSchoolMeta(st.mode);
        const label = school ? String(ev.trackLabel || "").replace(/PKN STAN/g, school.shortName) : ev.trackLabel;
        const prog = this.getCurrentProgress();
        if (prog && Array.isArray(prog.history) && prog.history.length) {
          prog.history[0].passed = ev.passed;
          prog.history[0].total = ev.scores.total;
          prog.history[0].track = st.track;
          prog.history[0].label = `CAT SKD ${school ? school.shortName : "CPNS"}`;
          this.saveModeProgress();
        }
        const badgeStrip = document.createElement("div");
        badgeStrip.className = "cat-review-filters card";
        badgeStrip.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong style="color:${ev.passed ? "var(--success)" : "var(--danger)"};">
              ${ev.passed ? "🎉 LULUS AMBANG BATAS" : "⚠️ BELUM LULUS"} — ${label} (TWK ${ev.scores.TWK}/${ev.required.TWK} • TIU ${ev.scores.TIU}/${ev.required.TIU} • TKP ${ev.scores.TKP}/${ev.required.TKP})
            </strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" onclick="app.filterTryOutReview('ALL')">Semua</button>
              <button type="button" class="btn btn-sm" onclick="app.filterTryOutReview('WRONG')">Hanya Perlu Review</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="app.startRemedialWeakest('${st.mode}','${!ev.subPass.TIU ? "TIU" : (!ev.subPass.TKP ? "TKP" : "TWK")}')">🎯 1-Klik Remedial</button>
            </div>
          </div>`;
        resDiv.insertBefore(badgeStrip, resDiv.firstChild);
      }
    },

    filterTryOutReview(kind) {
      document.querySelectorAll("#tryoutResult details.materi-acc").forEach(d => {
        const isWrong = d.textContent.includes("Perlu Review");
        d.style.display = (kind === "ALL" || isWrong) ? "" : "none";
      });
    },

    startRemedialWeakest(mode, subtes) {
      this.selectMode(mode, "belajar");
      const sel = document.getElementById("studySubtes");
      if (sel) sel.value = subtes;
      this.applyStudyFilters();
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
