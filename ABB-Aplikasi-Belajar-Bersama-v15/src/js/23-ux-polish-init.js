/* ABB — Aplikasi Belajar Bersama v15.1 (Modular + PWA) | by Reynaldi Julian | src/js/23-ux-polish-init.js */
/* ============================================================================
   UX POLISH & INTEGRATION PATCH:
   1. Single-Modal First-Run Onboarding (tidak lagi menumpuk 2 modal berturut-turut)
   2. Question-First Mode Belajar & Mode SD (drawer filter & sesi tertutup default)
   3. Integrasi tombol Digital Scratchpad (AbbScratchpad) di Mode Belajar, Try-Out CAT & SD
   4. Shortcut keyboard cepat: C = Coretan Digital
   ============================================================================ */
(function applyV16UxPolish() {
  "use strict";
  if (typeof app === "undefined") return;

  const _prevInit = app.init.bind(app);
  const _prevRenderStudy = app.renderStudyQuestion ? app.renderStudyQuestion.bind(app) : null;
  const _prevRenderCat = app.renderCatQuestion ? app.renderCatQuestion.bind(app) : null;
  const _prevApplyStudyFilters = app.applyStudyFilters ? app.applyStudyFilters.bind(app) : null;
  const _prevSelectMode = app.selectMode ? app.selectMode.bind(app) : null;
  const _prevOpenSdClass = app.openSdClass ? app.openSdClass.bind(app) : null;
  const _prevRenderSdWs = app.renderSdWorkspace ? app.renderSdWorkspace.bind(app) : null;

  function syncStudySummaryPill() {
    const pill = document.getElementById("studyCompactSummary");
    if (!pill) return;
    const subEl = document.getElementById("studySubtes");
    const diffEl = document.getElementById("studyDiff");
    const prefEl = document.getElementById("studySessionPrefBadge");
    const subTxt = subEl && subEl.value !== "ALL" ? subEl.value : "Semua Subtes";
    const diffTxt = diffEl && diffEl.value !== "ALL" ? diffEl.value : "Semua Level";
    const prefTxt = prefEl ? prefEl.textContent.replace(/^Aktif:\s*/i, "") : "";
    pill.textContent = prefTxt ? `${subTxt} • ${diffTxt} • ${prefTxt}` : `${subTxt} • ${diffTxt}`;
  }

  function injectScratchpadInStudy() {
    const container = document.getElementById("studyContainer");
    if (!container || typeof AbbScratchpad === "undefined") return;
    const prog = app.getCurrentProgress ? app.getCurrentProgress() : null;
    const q = (app.studyFiltered && prog) ? app.studyFiltered[prog.index] : null;
    if (!q) return;

    const isMath = AbbScratchpad.isMathSubject(q.subtes);
    const label = `${app.activeMode || "ABB"} ${q.subtes} #${prog.index + 1}`;
    AbbScratchpad.setQuestionContext(q.id, label);

    const topBtn = document.getElementById("studyScratchpadBtn");
    if (topBtn) {
      topBtn.classList.toggle("btn-scratchpad-highlight", isMath);
      topBtn.textContent = isMath ? "✏️ Coretan Hitung" : "✏️ Coretan";
    }

    // Also add inline trigger right beside question action buttons if not yet present
    if (!container.querySelector(".abb-inline-sp-btn")) {
      const tipBtn = container.querySelector("button[onclick*='toggleStudyTip'], button[onclick*='studyShowTip']");
      if (tipBtn && tipBtn.parentElement) {
        const spBtn = document.createElement("button");
        spBtn.type = "button";
        spBtn.className = "btn btn-sm abb-inline-sp-btn" + (isMath ? " btn-scratchpad-highlight" : "");
        spBtn.textContent = isMath ? "✏️ Coretan Hitung" : "✏️ Coretan";
        spBtn.onclick = function () { AbbScratchpad.toggle(q.id, label); };
        tipBtn.parentElement.insertBefore(spBtn, tipBtn);
      }
    }
  }

  function injectScratchpadInCat() {
    const card = document.getElementById("catQuestionCard");
    if (!card || !app.toState || typeof AbbScratchpad === "undefined") return;
    const idx = app.toState.currentIdx;
    const q = app.toState.questions && app.toState.questions[idx];
    if (!q) return;

    const isMath = AbbScratchpad.isMathSubject(q.subtes);
    const label = `Try-Out ${q.subtes} #${idx + 1}`;
    AbbScratchpad.setQuestionContext("cat-" + q.id, label);

    if (!card.querySelector(".abb-inline-sp-btn")) {
      const hdr = card.firstElementChild;
      if (hdr) {
        const spBtn = document.createElement("button");
        spBtn.type = "button";
        spBtn.className = "btn btn-sm abb-inline-sp-btn" + (isMath ? " btn-scratchpad-highlight" : "");
        spBtn.textContent = isMath ? "✏️ Coretan Hitung" : "✏️ Coretan";
        spBtn.onclick = function () { AbbScratchpad.toggle("cat-" + q.id, label); };
        hdr.appendChild(spBtn);
      }
    }
  }

  Object.assign(app, {
    init() {
      // Prevent v11 auto-chaining donationModal during init on first load
      const prevOpenDonate = this.openDonationModal;
      this.openDonationModal = function (mode) {
        if (mode === "first-open") return;
        return prevOpenDonate.call(this, mode);
      };
      _prevInit();
      this.openDonationModal = prevOpenDonate;
      if (this.updateHomeCards) this.updateHomeCards();
    },

    // Single-modal onboarding: closing welcome modal lands directly on homepage (no chained 2nd modal!)
    acknowledgeFreeApp() {
      try { localStorage.setItem("rj_free_ack_v10", "1"); } catch (_) {}
      const modal = document.getElementById("antiResaleModal");
      if (modal) modal.classList.remove("open");
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) {
        SoundEffectEngine.select();
      }
    },

    openSupportFromWelcome() {
      this.acknowledgeFreeApp();
      setTimeout(() => { this.openDonationModal("direct"); }, 80);
    },

    toggleStudyFilterDrawer(forceState) {
      const drawer = document.getElementById("studyFilterDrawer");
      const btn = document.getElementById("studyFilterToggleBtn");
      if (!drawer) return;
      const next = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
      drawer.classList.toggle("open", next);
      if (btn) {
        btn.setAttribute("aria-expanded", String(next));
        btn.textContent = next ? "✕ Tutup Filter & Sesi" : "🎛️ Filter & Sesi";
      }
    },

    toggleSdFilterDrawer(forceState) {
      const drawer = document.getElementById("sdFilterDrawer");
      const btn = document.getElementById("sdFilterToggleBtn");
      if (!drawer) return;
      const next = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
      drawer.classList.toggle("open", next);
      if (btn) {
        btn.setAttribute("aria-expanded", String(next));
        btn.textContent = next ? "✕ Tutup Filter & Sesi" : "🎛️ Filter Mapel & Sesi";
      }
    },

    selectMode(mode, initialTab) {
      _prevSelectMode(mode, initialTab);
      if (mode === "STAN" || mode === "SNBT" || mode === "CPNS" || mode === "PPPK") {
        this.toggleStudyFilterDrawer(false);
        syncStudySummaryPill();
      }
    },

    applyStudyFilters(keepSavedIdx) {
      if (_prevApplyStudyFilters) _prevApplyStudyFilters(keepSavedIdx);
      syncStudySummaryPill();
    },

    renderStudyQuestion() {
      if (_prevRenderStudy) _prevRenderStudy();
      syncStudySummaryPill();
      injectScratchpadInStudy();
    },

    renderCatQuestion() {
      if (_prevRenderCat) _prevRenderCat();
      injectScratchpadInCat();
    },

    openSdClass(k) {
      if (_prevOpenSdClass) _prevOpenSdClass(k);
      this.toggleSdFilterDrawer(false);
    },

    renderSdWorkspace() {
      if (_prevRenderSdWs) _prevRenderSdWs();
      const stage = document.getElementById("sdStageContainer");
      if (stage && typeof AbbScratchpad !== "undefined" && this.sdActiveClass) {
        AbbScratchpad.setQuestionContext("sd-k" + this.sdActiveClass, "SD Kelas " + this.sdActiveClass);
      }
    }
  });

  // Keyboard shortcut: press C (outside inputs) to toggle Digital Scratchpad
  document.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const tag = (ev.target && ev.target.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (ev.key === "c" || ev.key === "C") {
      if (typeof AbbScratchpad !== "undefined" && app.activeMode) {
        AbbScratchpad.toggle();
      }
    }
  });
})();
