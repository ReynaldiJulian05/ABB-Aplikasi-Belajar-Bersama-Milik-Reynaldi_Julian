/* ABB — Aplikasi Belajar Bersama v15.2 (Modular + PWA) | by Reynaldi Julian | src/js/25-tryout-official-modes.js */
/* ============================================================================
   MODE TRY-OUT RESMI:
   1. SPMB PKN STAN — Ambang Batas Resmi SKD (Reguler, Pembibitan, Afirmasi)
      mendukung Full SKD 110 Soal & Mini-SKD 30 Soal ber-Ambang Batas proporsional
   2. UTBK-SNBT — Mode Section-Timer Resmi SNPMB (7 Subtes Berurutan & Terkunci:
      PU -> PPU -> PBM -> PK -> LBI -> LBE -> PM dengan timer per subtes)
   ============================================================================ */
(function initOfficialTryOutModes(global) {
  "use strict";

  const SKD_THRESHOLDS = {
    /* Backward-compatible key (tested by abb-v16.test.js) */
    REGULER: {
      label: "CPNS Umum / Reguler (KepmenPAN-RB 674/2026)",
      twk: 65, tiu: 80, tkp: 166,
      minTotal: 0,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    },
    /* SSCASN CPNS — KepmenPAN-RB No. 674 Tahun 2026 */
    CPNS_UMUM: {
      label: "CPNS Umum (KepmenPAN-RB 674/2026)",
      twk: 65, tiu: 80, tkp: 166,
      minTotal: 0,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    },
    CPNS_CUMLAUDE: {
      label: "CPNS Cumlaude / Diaspora (KepmenPAN-RB 674/2026)",
      twk: 0, tiu: 85, tkp: 0,
      minTotal: 311,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    },
    CPNS_DISABILITAS: {
      label: "CPNS Disabilitas (KepmenPAN-RB 674/2026)",
      twk: 0, tiu: 60, tkp: 0,
      minTotal: 286,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    },
    CPNS_PAPUA: {
      label: "CPNS Putra/Putri Papua (KepmenPAN-RB 674/2026)",
      twk: 0, tiu: 60, tkp: 0,
      minTotal: 286,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    },
    /* SPMB PKN STAN — KepmenPAN-RB No. 406 Tahun 2026 */
    STAN_REGULER: {
      label: "PKN STAN Reguler (KepmenPAN-RB 406/2026)",
      twk: 65, tiu: 80, tkp: 156,
      minTotal: 0,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    },
    PEMBIBITAN: {
      label: "PKN STAN Pembibitan (KepmenPAN-RB 406/2026)",
      twk: 65, tiu: 80, tkp: 156,
      minTotal: 0,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    },
    AFIRMASI: {
      label: "PKN STAN Afirmasi (KepmenPAN-RB 406/2026)",
      twk: 0, tiu: 55, tkp: 0,
      minTotal: 281,
      officialCounts: { TWK: 30, TIU: 35, TKP: 45 }
    }
  };

  const SNBT_SECTION_BLUEPRINT = [
    { code: "PU",  name: "Penalaran Umum",                 fastMin: 10, sprintMin: 4, fastQ: 7, sprintQ: 4 },
    { code: "PPU", name: "Pengetahuan & Pemahaman Umum",   fastMin: 6,  sprintMin: 3, fastQ: 7, sprintQ: 4 },
    { code: "PBM", name: "Pemahaman Bacaan & Menulis",     fastMin: 8,  sprintMin: 3, fastQ: 7, sprintQ: 4 },
    { code: "PK",  name: "Pengetahuan Kuantitatif",        fastMin: 8,  sprintMin: 4, fastQ: 7, sprintQ: 4 },
    { code: "LBI", name: "Literasi Bahasa Indonesia",      fastMin: 12, sprintMin: 5, fastQ: 7, sprintQ: 4 },
    { code: "LBE", name: "Literasi Bahasa Inggris",        fastMin: 9,  sprintMin: 4, fastQ: 7, sprintQ: 4 },
    { code: "PM",  name: "Penalaran Matematika",           fastMin: 10, sprintMin: 4, fastQ: 7, sprintQ: 4 }
  ];

  /**
   * Pure evaluator for SKD passing grades (full 110 questions or scaled mini-SKD).
   */
  function evaluateSkdResult(scores, trackKey, counts) {
    const cfg = SKD_THRESHOLDS[trackKey] || SKD_THRESHOLDS.REGULER;
    const c = counts || cfg.officialCounts;
    const twkRatio = (c.TWK || 30) / 30;
    const tiuRatio = (c.TIU || 35) / 35;
    const tkpRatio = (c.TKP || 45) / 45;
    const totalCount = (c.TWK || 30) + (c.TIU || 35) + (c.TKP || 45);
    const totalRatio = totalCount / 110;

    const reqTwk = Math.round(cfg.twk * twkRatio);
    const reqTiu = Math.round(cfg.tiu * tiuRatio);
    const reqTkp = Math.round(cfg.tkp * tkpRatio);
    const reqTotal = Math.round(cfg.minTotal * totalRatio);

    const maxTwk = (c.TWK || 30) * 5;
    const maxTiu = (c.TIU || 35) * 5;
    const maxTkp = (c.TKP || 45) * 5;
    const maxTotal = maxTwk + maxTiu + maxTkp;

    const twk = Number(scores.TWK) || 0;
    const tiu = Number(scores.TIU) || 0;
    const tkp = Number(scores.TKP) || 0;
    const total = twk + tiu + tkp;

    const twkPass = reqTwk === 0 ? true : twk >= reqTwk;
    const tiuPass = reqTiu === 0 ? true : tiu >= reqTiu;
    const tkpPass = reqTkp === 0 ? true : tkp >= reqTkp;
    const totalPass = reqTotal === 0 ? true : total >= reqTotal;

    const isTotalPlusTiu = reqTotal > 0;
    const passed = isTotalPlusTiu
      ? (totalPass && tiuPass)
      : (twkPass && tiuPass && tkpPass);

    return {
      track: trackKey,
      trackLabel: cfg.label,
      isScaled: totalCount !== 110,
      scores: { TWK: twk, TIU: tiu, TKP: tkp, total },
      required: { TWK: reqTwk, TIU: reqTiu, TKP: reqTkp, total: reqTotal },
      max: { TWK: maxTwk, TIU: maxTiu, TKP: maxTkp, total: maxTotal },
      subPass: { TWK: twkPass, TIU: tiuPass, TKP: tkpPass, total: totalPass },
      margins: {
        TWK: twk - reqTwk,
        TIU: tiu - reqTiu,
        TKP: tkp - reqTkp,
        total: reqTotal ? total - reqTotal : total - (reqTwk + reqTiu + reqTkp)
      },
      passed
    };
  }

  /**
   * Pure state builder for SNBT Official Section-Timer CAT.
   */
  function createSectionTimerState(sections) {
    let cursor = 0;
    const built = sections.map((sec, idx) => {
      const startIdx = cursor;
      const endIdx = cursor + sec.count - 1;
      cursor += sec.count;
      return {
        index: idx,
        code: sec.code,
        name: sec.name,
        count: sec.count,
        durationSec: sec.minutes * 60,
        startIdx,
        endIdx,
        locked: false,
        completed: false
      };
    });
    return {
      sections: built,
      activeSectionIdx: 0,
      sectionRemainingSec: built.length ? built[0].durationSec : 0,
      finished: false
    };
  }

  function advanceSection(secState) {
    if (!secState || secState.finished) return { finished: true, nextSection: null };
    const cur = secState.sections[secState.activeSectionIdx];
    if (cur) {
      cur.locked = true;
      cur.completed = true;
    }
    if (secState.activeSectionIdx + 1 >= secState.sections.length) {
      secState.finished = true;
      secState.sectionRemainingSec = 0;
      return { finished: true, nextSection: null };
    }
    secState.activeSectionIdx += 1;
    const next = secState.sections[secState.activeSectionIdx];
    secState.sectionRemainingSec = next.durationSec;
    return { finished: false, nextSection: next };
  }

  global.ABB_OFFICIAL_TRYOUT = {
    SKD_THRESHOLDS,
    SNBT_SECTION_BLUEPRINT,
    evaluateSkdResult,
    createSectionTimerState,
    advanceSection
  };

  /* ==================== RUNTIME INTEGRATION WITH APP ==================== */
  if (typeof app === "undefined") return;

  const _prevRenderSetup = app.renderTryOutSetup.bind(app);
  const _prevStartTryOut = app.startTryOut.bind(app);
  const _prevStartTimer = app.startTryOutTimer.bind(app);
  const _prevRenderGrid = app.renderCatNumGrid.bind(app);
  const _prevRenderCat = app.renderCatQuestion.bind(app);
  const _prevGoToCat = app.goToCatQuestion.bind(app);
  const _prevSaveNext = app.saveAndNextCat.bind(app);
  const _prevFinish = app.finishTryOut.bind(app);

  function ensureSectionStepperEl() {
    const active = document.getElementById("tryoutActive");
    if (!active) return null;
    let el = document.getElementById("catSectionStepper");
    if (!el) {
      el = document.createElement("div");
      el.id = "catSectionStepper";
      el.className = "cat-section-stepper no-print";
      const layout = active.querySelector(".cat-layout");
      if (layout) active.insertBefore(el, layout);
      else active.appendChild(el);
    }
    return el;
  }

  function renderSectionStepper() {
    const el = ensureSectionStepperEl();
    if (!el) return;
    const st = app.toState;
    if (!st || !st.sectionTimer || st.isSd) {
      el.style.display = "none";
      el.innerHTML = "";
      return;
    }
    const secSt = st.sectionTimer;
    const curSec = secSt.sections[secSt.activeSectionIdx];
    const isLastSec = secSt.activeSectionIdx >= secSt.sections.length - 1;

    const pillsHtml = secSt.sections.map((s, idx) => {
      let cls = "cat-sec-pill";
      let icon = "⏳";
      if (s.locked) { cls += " locked"; icon = "🔒"; }
      else if (idx === secSt.activeSectionIdx) { cls += " active"; icon = "▶️"; }
      return `<div class="${cls}" title="${s.name} (${s.count} soal • ${Math.round(s.durationSec / 60)} menit)">${icon} <strong>${s.code}</strong> <span>(${s.count})</span></div>`;
    }).join("");

    el.style.display = "flex";
    el.innerHTML = `
      <div class="cat-sec-meta" style="width:100%;">
        <span class="badge badge-${curSec.code.toLowerCase()}">SUBTES AKTIF ${secSt.activeSectionIdx + 1}/${secSt.sections.length}</span>
        <strong>${curSec.code} — ${curSec.name}</strong>
        <span style="font-size:0.8rem;color:var(--text-muted);">Subtes sebelumnya terkunci (standar SNPMB)</span>
        <button type="button" class="btn btn-warning btn-sm" style="margin-left:auto;" onclick="app.confirmAdvanceSnbtSection()">
          ${isLastSec ? "🏁 Selesaikan Subtes Terakhir" : `🔒 Lanjut ke ${secSt.sections[secSt.activeSectionIdx + 1].code} ➡️`}
        </button>
      </div>
      <div class="cat-sec-pills">${pillsHtml}</div>
    `;
  }

  Object.assign(app, {
    renderTryOutSetup() {
      if (this.activeMode === "SD") {
        return _prevRenderSetup();
      }
      const stepper = document.getElementById("catSectionStepper");
      if (stepper) stepper.style.display = "none";

      document.getElementById("tryoutActive").style.display = "none";
      document.getElementById("tryoutResult").style.display = "none";
      const setup = document.getElementById("tryoutSetup");
      setup.style.display = "block";

      if (this.activeMode === "STAN") {
        setup.innerHTML = `
          <div class="card-header">
            <div>
              <h2 class="card-title">⏱️ Simulasi Try-Out SPMB PKN STAN (Ambang Batas Resmi SKD CAT BKN)</h2>
              <small style="color:var(--text-muted);">Evaluasi kelulusan resmi per subtes (TWK, TIU, TKP) lengkap dengan status Ambang Batas &amp; Coretan Digital.</small>
            </div>
          </div>
          <div class="skd-pg-info-strip">
            <span>🏛️ <strong>Reguler:</strong> TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 166</span>
            <span>🎓 <strong>Pembibitan:</strong> TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 156</span>
            <span>🌱 <strong>Afirmasi:</strong> Total ≥ 281 &amp; TIU ≥ 55</span>
          </div>
          <div class="grid-3" style="margin-bottom:14px;">
            <div>
              <label class="field-label" for="toParticipant">Nama Peserta</label>
              <input type="text" id="toParticipant" value="Pejuang PKN STAN" />
            </div>
            <div>
              <label class="field-label" for="toTrack">Jalur &amp; Ambang Batas Resmi</label>
              <select id="toTrack">
                <option value="REGULER">Reguler / Umum (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166)</option>
                <option value="PEMBIBITAN">Pembibitan (TWK ≥ 65, TIU ≥ 80, TKP ≥ 156)</option>
                <option value="AFIRMASI">Afirmasi (Total ≥ 281 &amp; TIU ≥ 55)</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="toStanPack">Paket Simulasi &amp; Durasi</label>
              <select id="toStanPack">
                <option value="FULL_100" selected>Full SKD Resmi — 110 Soal • 100 Menit (Standar BKN)</option>
                <option value="FULL_90">Full SKD Speed Drill — 110 Soal • 90 Menit</option>
                <option value="MINI_30">Mini-SKD Ambang Batas — 30 Soal • 30 Menit (Skala Proporsional)</option>
              </select>
            </div>
          </div>
          <button type="button" class="btn btn-primary" onclick="app.startTryOut()">🚀 Mulai Try-Out SKD Resmi</button>
        `;
      } else {
        setup.innerHTML = `
          <div class="card-header">
            <div>
              <h2 class="card-title">⏱️ Simulasi Try-Out UTBK-SNBT (Mode Section-Timer Resmi SNPMB)</h2>
              <small style="color:var(--text-muted);">Latih manajemen waktu nyata per subtes (subtes terkunci otomatis saat waktu habis atau berpindah subtes).</small>
            </div>
          </div>
          <div class="skd-pg-info-strip" style="background:rgba(8,145,178,0.08);border-color:rgba(8,145,178,0.28);">
            <span>⏱️ <strong>Mode Section-Timer SNPMB:</strong> 7 Subtes berurutan (PU → PPU → PBM → PK → LBI → LBE → PM), masing-masing bertimer &amp; terkunci saat selesai!</span>
          </div>
          <div class="grid-2" style="margin-bottom:14px;">
            <div>
              <label class="field-label" for="toParticipant">Nama Peserta</label>
              <input type="text" id="toParticipant" value="Pejuang UTBK-SNBT" />
            </div>
            <div>
              <label class="field-label" for="toSnbtScope">Mode &amp; Paket Simulasi SNBT</label>
              <select id="toSnbtScope">
                <option value="SECTION_FAST" selected>⏱️ Mode Section-Timer Resmi SNPMB (7 Subtes Berurutan • 49 Soal • Timer/Subtes)</option>
                <option value="SECTION_SPRINT">⚡ Mode Section-Timer Sprint (7 Subtes Berurutan • 28 Soal • 3–5 mnt/Subtes)</option>
                <option value="ALL">🔓 Mode Bebas 7 Subtes (49 Soal • 1 Timer Gabungan 60 Menit)</option>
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
          <button type="button" class="btn btn-primary" style="background:#0891b2; border-color:#0891b2;" onclick="app.startTryOut()">🚀 Mulai Try-Out UTBK-SNBT</button>
        `;
      }
    },

    startTryOut() {
      if (this.activeMode === "SD") {
        return _prevStartTryOut();
      }
      const participant = (document.getElementById("toParticipant")?.value || "").trim() || "Peserta";
      let questions = [];
      let durationMin = 100;
      let track = "REGULER";
      let skdCounts = null;
      let sectionTimer = null;

      if (this.activeMode === "STAN") {
        track = document.getElementById("toTrack")?.value || "REGULER";
        const pack = document.getElementById("toStanPack")?.value || "FULL_100";
        const isMini = pack === "MINI_30";
        durationMin = isMini ? 30 : (pack === "FULL_90" ? 90 : 100);
        skdCounts = isMini ? { TWK: 8, TIU: 10, TKP: 12 } : { TWK: 30, TIU: 35, TKP: 45 };

        const freshTwk = QuestionGenerator.generateBySubtes("TWK", isMini ? 4 : 8);
        const freshTiu = QuestionGenerator.generateBySubtes("TIU", isMini ? 6 : 15);
        const freshTkp = QuestionGenerator.generateBySubtes("TKP", isMini ? 5 : 10);
        const pickN = (pool, n) => this.shuffleArray(pool).slice(0, n).map(q => this.shuffleQuestionOptions(q));
        questions = [
          ...pickN([...freshTwk, ...STATIC_QUESTIONS.filter(q => q.subtes === "TWK")], skdCounts.TWK),
          ...pickN([...freshTiu, ...STATIC_QUESTIONS.filter(q => q.subtes === "TIU")], skdCounts.TIU),
          ...pickN([...freshTkp, ...STATIC_QUESTIONS.filter(q => q.subtes === "TKP")], skdCounts.TKP)
        ];
      } else {
        const scope = document.getElementById("toSnbtScope")?.value || "SECTION_FAST";
        if (scope === "SECTION_FAST" || scope === "SECTION_SPRINT") {
          const isSprint = scope === "SECTION_SPRINT";
          track = isSprint ? "SNBT Section-Timer Sprint (7 Subtes)" : "SNBT Section-Timer Resmi SNPMB (7 Subtes)";
          const secDefs = [];
          SNBT_SECTION_BLUEPRINT.forEach(bp => {
            const need = isSprint ? bp.sprintQ : bp.fastQ;
            const mins = isSprint ? bp.sprintMin : bp.fastMin;
            const src = SNBT_QUESTIONS.filter(q => q.subtes === bp.code);
            const fresh = SnbtQuestionGenerator.generateBySubtes(bp.code, Math.max(3, Math.ceil(need / 2)));
            const picked = this.shuffleArray([...fresh, ...src]).slice(0, need).map(q => this.shuffleQuestionOptions(q));
            questions.push(...picked);
            secDefs.push({ code: bp.code, name: bp.name, count: picked.length, minutes: mins });
          });
          sectionTimer = createSectionTimerState(secDefs);
          durationMin = Math.round(sectionTimer.sectionRemainingSec / 60);
        } else {
          track = scope === "ALL" ? "SNBT Paket Penuh (Bebas)" : "SNBT Subtes " + scope;
          durationMin = scope === "ALL" ? 60 : 12;
          const src = scope === "ALL" ? SNBT_QUESTIONS : SNBT_QUESTIONS.filter(q => q.subtes === scope);
          const freshSnbt = scope === "ALL"
            ? SnbtQuestionGenerator.generateBySubtes("ALL", 14)
            : SnbtQuestionGenerator.generateBySubtes(scope, 4);
          const targetLen = scope === "ALL" ? Math.min(49, src.length) : Math.min(7, src.length);
          const combinedSnbt = this.shuffleArray([...freshSnbt, ...src]).slice(0, targetLen);
          questions = combinedSnbt.map(q => this.shuffleQuestionOptions(q));
        }
      }

      this.toState = {
        mode: this.activeMode,
        participant,
        track,
        durationMin,
        skdCounts,
        sectionTimer,
        remainingSec: sectionTimer ? sectionTimer.sectionRemainingSec : durationMin * 60,
        questions,
        answers: {},
        doubts: {},
        currentIdx: 0,
        finished: false
      };

      document.getElementById("tryoutSetup").style.display = "none";
      document.getElementById("tryoutResult").style.display = "none";
      document.getElementById("tryoutActive").style.display = "block";
      document.getElementById("catParticipantLabel").textContent = participant;
      document.getElementById("catTrackLabel").textContent = track;
      document.getElementById("catTotalCount").textContent = questions.length;

      renderSectionStepper();
      this.renderCatNumGrid();
      this.renderCatQuestion();
      this.startTryOutTimer();
    },

    startTryOutTimer() {
      if (!this.toState || this.toState.isSd || !this.toState.sectionTimer) {
        return _prevStartTimer();
      }
      if (this.toTimerId) clearInterval(this.toTimerId);
      const tick = () => {
        const el = document.getElementById("catTimer");
        if (!el || !this.toState || !this.toState.sectionTimer) return;
        const secRem = this.toState.sectionTimer.sectionRemainingSec;
        const curSec = this.toState.sectionTimer.sections[this.toState.sectionTimer.activeSectionIdx];
        el.textContent = `${curSec ? curSec.code + " " : ""}${this.formatTime(secRem)}`;
        el.classList.remove("warn", "danger");
        if (secRem <= 60) el.classList.add("danger");
        else if (secRem <= 180) el.classList.add("warn");
      };
      tick();
      this.toTimerId = setInterval(() => {
        if (!this.toState || this.toState.finished || !this.toState.sectionTimer) {
          clearInterval(this.toTimerId);
          return;
        }
        this.toState.sectionTimer.sectionRemainingSec--;
        this.toState.remainingSec = this.toState.sectionTimer.sectionRemainingSec;
        tick();
        if (this.toState.sectionTimer.sectionRemainingSec <= 0) {
          this.advanceSnbtSectionNow(true);
        }
      }, 1000);
    },

    confirmAdvanceSnbtSection() {
      const st = this.toState;
      if (!st || !st.sectionTimer) return;
      const cur = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx];
      const next = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx + 1];
      const msg = next
        ? `Kunci subtes ${cur.code} (${cur.name}) dan lanjut ke subtes ${next.code} (${next.name})? Anda tidak dapat kembali ke ${cur.code}.`
        : `Selesaikan subtes terakhir ${cur.code} dan lihat hasil Try-Out SNBT?`;
      if (confirm(msg)) this.advanceSnbtSectionNow(false);
    },

    advanceSnbtSectionNow(autoTriggered) {
      const st = this.toState;
      if (!st || !st.sectionTimer) return;
      const prevCode = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx]?.code || "";
      const res = advanceSection(st.sectionTimer);
      if (res.finished) {
        if (this.showToast) this.showToast("🏁 Seluruh 7 subtes SNBT selesai! Menghitung hasil...");
        this.finishTryOut();
        return;
      }
      st.currentIdx = res.nextSection.startIdx;
      st.remainingSec = st.sectionTimer.sectionRemainingSec;
      renderSectionStepper();
      this.renderCatNumGrid();
      this.renderCatQuestion();
      this.startTryOutTimer();
      if (this.showToast) {
        this.showToast(
          autoTriggered
            ? `⏰ Waktu ${prevCode} habis! Otomatis lanjut ke ${res.nextSection.code} (${res.nextSection.name}).`
            : `🔒 Subtes ${prevCode} dikunci. Sekarang mengerjakan ${res.nextSection.code} (${res.nextSection.name}).`
        );
      }
    },

    renderCatNumGrid() {
      const st = this.toState;
      if (!st || st.isSd || !st.sectionTimer) {
        return _prevRenderGrid();
      }
      const curSec = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx];
      let ans = 0, dbt = 0;
      document.getElementById("catNumGrid").innerHTML = st.questions.map((_, i) => {
        const a = st.answers[i] !== undefined, d = !!st.doubts[i];
        if (a) ans++; if (d) dbt++;
        const inActiveSection = curSec && i >= curSec.startIdx && i <= curSec.endIdx;
        const lockedClass = inActiveSection ? "" : " num-locked";
        const c = "num-btn" + (d ? " doubt" : a ? " answered" : "") + (i === st.currentIdx ? " active" : "") + lockedClass;
        return `<button type="button" class="${c}" ${inActiveSection ? "" : "disabled"} title="${inActiveSection ? "Soal " + (i + 1) : "Subtes terkunci (Mode Section-Timer)"}" onclick="app.goToCatQuestion(${i})">${i + 1}</button>`;
      }).join("");
      document.getElementById("catAnsweredCount").textContent = ans;
      document.getElementById("catDoubtCount").textContent = dbt;
    },

    goToCatQuestion(i) {
      const st = this.toState;
      if (st && !st.isSd && st.sectionTimer) {
        const curSec = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx];
        if (!curSec || i < curSec.startIdx || i > curSec.endIdx) return;
      }
      return _prevGoToCat(i);
    },

    saveAndNextCat() {
      const st = this.toState;
      if (st && !st.isSd && st.sectionTimer) {
        const curSec = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx];
        if (curSec && st.currentIdx < curSec.endIdx) {
          this.goToCatQuestion(st.currentIdx + 1);
        } else {
          this.confirmAdvanceSnbtSection();
        }
        return;
      }
      return _prevSaveNext();
    },

    renderCatQuestion() {
      _prevRenderCat();
      const st = this.toState;
      if (!st || st.isSd || !st.sectionTimer) return;
      const curSec = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx];
      const nextSec = st.sectionTimer.sections[st.sectionTimer.activeSectionIdx + 1];
      const card = document.getElementById("catQuestionCard");
      if (!card || !curSec) return;
      const prevBtn = card.querySelector("button[onclick*='goToCatQuestion']");
      if (prevBtn && st.currentIdx <= curSec.startIdx) prevBtn.disabled = true;
      const nextBtn = card.querySelector("button[onclick*='saveAndNextCat']");
      if (nextBtn && st.currentIdx === curSec.endIdx) {
        nextBtn.textContent = nextSec ? `🔒 Lanjut Subtes ${nextSec.code} ➡️` : "🏁 Selesaikan Subtes Terakhir";
      }
    },

    finishTryOut() {
      if (this.toState && this.toState.isSd) {
        return _prevFinish();
      }
      const stepper = document.getElementById("catSectionStepper");
      if (stepper) stepper.style.display = "none";

      // Let core finish compute review & history, then upgrade STAN summary banner with official Ambang Batas breakdown!
      const st = this.toState;
      _prevFinish();

      if (st && st.mode === "STAN") {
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

        const ev = evaluateSkdResult({ TWK: twk, TIU: tiu, TKP: tkp }, st.track, st.skdCounts);
        const resCard = document.querySelector("#tryoutResult .card");
        if (resCard) {
          const makeBox = (name, val, req, max, ok) => {
            const pct = max ? Math.min(100, Math.round((val / max) * 100)) : 0;
            const diff = val - req;
            const statusHtml = req === 0
              ? (ok
                  ? `<span class="badge badge-mudah">✅ LULUS SKD</span>`
                  : `<span class="badge badge-sulit">⚠️ BELUM LULUS</span>`)
              : ok
                ? `<span class="badge badge-mudah">✅ LULUS (+${diff})</span>`
                : `<span class="badge badge-sulit">❌ KURANG ${Math.abs(diff)}</span>`;
            return `
              <div class="stat-box skd-pg-box ${ok ? "pg-pass" : "pg-fail"}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="label">${name}</span>
                  ${statusHtml}
                </div>
                <div class="val">${val} <small style="font-size:0.78rem;font-weight:600;color:var(--text-muted);">/ ${max}</small></div>
                <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:4px;">Ambang Batas: <strong>${req > 0 ? "≥ " + req : "—"}</strong></div>
                <div class="bar-track" style="height:6px;margin:0;"><div class="bar-fill" style="width:${pct}%;background:${ok ? "var(--success)" : "var(--danger)"};"></div></div>
              </div>`;
          };

          const officialBlock = document.createElement("div");
          officialBlock.className = "skd-official-summary";
          officialBlock.innerHTML = `
            <div style="padding:14px 16px;border-radius:12px;margin-bottom:14px;background:${ev.passed ? "var(--success-soft)" : "var(--danger-soft)"};border-left:5px solid ${ev.passed ? "var(--success)" : "var(--danger)"};">
              <strong style="font-size:1.08rem;color:${ev.passed ? "var(--success)" : "var(--danger)"};">
                ${ev.passed ? "🎉 LULUS AMBANG BATAS RESMI SKD!" : "⚠️ BELUM MEMENUHI AMBANG BATAS SKD — CEK SUBTES MERAH DI BAWAH"}
              </strong>
              <div style="font-size:0.84rem;color:var(--text-muted);margin-top:3px;">
                Jalur: <strong>${ev.trackLabel}</strong> ${ev.isScaled ? "• Mode Mini-SKD 30 Soal (Ambang Batas Diskalakan Proporsional)" : "• Standar Resmi 110 Soal CAT BKN"}
              </div>
            </div>
            <div class="grid-4 skd-pg-grid" style="margin-bottom:16px;">
              ${makeBox("TWK", ev.scores.TWK, ev.required.TWK, ev.max.TWK, ev.subPass.TWK)}
              ${makeBox("TIU", ev.scores.TIU, ev.required.TIU, ev.max.TIU, ev.subPass.TIU)}
              ${makeBox("TKP", ev.scores.TKP, ev.required.TKP, ev.max.TKP, ev.subPass.TKP)}
              ${makeBox("TOTAL SKD", ev.scores.total, ev.required.total, ev.max.total, ev.passed)}
            </div>
          `;

          // Replace the old basic banner + grid-4 inside resCard cleanly
          const oldGrid = resCard.querySelector(".grid-4");
          const oldBanner = oldGrid ? oldGrid.previousElementSibling : null;
          if (oldGrid) {
            resCard.insertBefore(officialBlock, oldBanner || oldGrid);
            if (oldBanner && !oldBanner.classList.contains("card-header")) oldBanner.remove();
            oldGrid.remove();
          }
        }
      }
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
