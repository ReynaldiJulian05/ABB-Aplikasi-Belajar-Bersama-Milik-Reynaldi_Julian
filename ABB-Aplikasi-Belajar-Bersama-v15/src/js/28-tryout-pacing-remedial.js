/* ============================================================================
   28-tryout-pacing-remedial.js — Try-Out Time-Per-Question Pacing Analytics
   & 1-Click Weak-Subtest Remedial Drill (PKN STAN, UTBK-SNBT, SMP & SMA).
   Pure unit-testable analytics engine + seamless non-intrusive DOM hooks.
   ============================================================================ */
(function (global) {
  "use strict";

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    if (s < 60) return `${s} dtk`;
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}m ${r}d`;
  }

  function isQuestionCorrect(q, userChoice) {
    if (!q || userChoice === undefined || userChoice === null) return false;
    if (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) {
      return (q.skorOpsi[userChoice] || 0) >= 4;
    }
    return userChoice === q.kunci;
  }

  function computePacingMetrics(questions, answers, questionTimes, mode) {
    const qs = Array.isArray(questions) ? questions : [];
    const ans = answers || {};
    const times = questionTimes || {};
    const idealSecPerQ = mode === "STAN" ? 54 : mode === "SNBT" ? 65 : 60;

    const subMap = {};
    const perQuestion = [];
    let totalSec = 0;
    let visitedCount = 0;

    qs.forEach((q, idx) => {
      if (!q) return;
      const sub = q.subtes || q.mapel || "Umum";
      const sec = Math.max(0, Number(times[idx]) || 0);
      const answered = ans[idx] !== undefined && ans[idx] !== null;
      const correct = isQuestionCorrect(q, ans[idx]);

      if (sec > 0 || answered) visitedCount++;
      totalSec += sec;

      if (!subMap[sub]) {
        subMap[sub] = { subtes: sub, count: 0, visited: 0, correct: 0, totalSec: 0 };
      }
      subMap[sub].count++;
      if (sec > 0 || answered) subMap[sub].visited++;
      if (correct) subMap[sub].correct++;
      subMap[sub].totalSec += sec;

      perQuestion.push({
        index: idx,
        number: idx + 1,
        subtes: sub,
        topik: q.topik || sub,
        seconds: Math.round(sec),
        answered,
        isCorrect: correct
      });
    });

    const divisor = Math.max(1, visitedCount || qs.length || 1);
    const avgSecPerQ = Math.round(totalSec / divisor);

    let pacingStatus = "optimal";
    let pacingVerdict = `Kecepatan sangat ideal (${avgSecPerQ} dtk/soal vs target ≤ ${idealSecPerQ} dtk/soal).`;
    if (totalSec === 0) {
      pacingStatus = "fast";
      pacingVerdict = "Sesi diselesaikan sangat cepat — pastikan setiap soal dibaca teliti sebelum dikunci.";
    } else if (avgSecPerQ > idealSecPerQ * 1.25) {
      pacingStatus = "slow";
      pacingVerdict = `Rata-rata ${avgSecPerQ} dtk/soal melampaui target ideal (${idealSecPerQ} dtk/soal). Latih trik cepat & skip soal buntu lebih awal.`;
    } else if (avgSecPerQ > idealSecPerQ) {
      pacingStatus = "caution";
      pacingVerdict = `Sedikit di atas target (${avgSecPerQ} dtk vs ideal ${idealSecPerQ} dtk/soal). Percepat soal mudah untuk menyisakan cadangan waktu.`;
    }

    const subtestPacing = Object.values(subMap).map((s) => ({
      subtes: s.subtes,
      count: s.count,
      correct: s.correct,
      accuracyPct: s.count ? Math.round((s.correct / s.count) * 100) : 0,
      totalSec: Math.round(s.totalSec),
      avgSec: Math.round(s.totalSec / Math.max(1, s.visited || s.count))
    }));

    const slowestQuestions = perQuestion
      .filter((x) => x.seconds > 0)
      .sort((a, b) => b.seconds - a.seconds)
      .slice(0, 3);

    return {
      totalSec: Math.round(totalSec),
      visitedCount,
      avgSecPerQ,
      idealSecPerQ,
      pacingStatus,
      pacingVerdict,
      subtestPacing,
      slowestQuestions
    };
  }

  function detectWeakestSubtest(questions, answers, mode, skdEval) {
    const metrics = computePacingMetrics(questions, answers, {}, mode);
    const subs = metrics.subtestPacing;
    if (!subs.length) return null;

    // 1. PKN STAN SKD priority: failed official Ambang Batas subtest with largest relative deficit
    if (mode === "STAN" && skdEval && skdEval.subPass && skdEval.required && skdEval.scores) {
      const failed = [];
      ["TWK", "TIU", "TKP"].forEach((code) => {
        if (skdEval.required[code] > 0 && !skdEval.subPass[code]) {
          const deficit = skdEval.required[code] - (skdEval.scores[code] || 0);
          const relDeficit = deficit / Math.max(1, skdEval.required[code]);
          const foundSub = subs.find((s) => s.subtes === code);
          failed.push({
            targetSubtes: code,
            failedPg: true,
            deficit,
            relDeficit,
            accuracyPct: foundSub ? foundSub.accuracyPct : 0,
            reason: `Subtes ${code} masih kurang ${deficit} poin dari Ambang Batas resmi (≥ ${skdEval.required[code]}).`
          });
        }
      });
      if (failed.length) {
        failed.sort((a, b) => b.relDeficit - a.relDeficit);
        return failed[0];
      }
    }

    // 2. Otherwise pick lowest accuracy subtest/mapel
    const sorted = [...subs].sort((a, b) => {
      if (a.accuracyPct !== b.accuracyPct) return a.accuracyPct - b.accuracyPct;
      return b.count - a.count;
    });
    const weakest = sorted[0];
    return {
      targetSubtes: weakest.subtes,
      failedPg: false,
      deficit: 0,
      accuracyPct: weakest.accuracyPct,
      reason: `Akurasi ${weakest.subtes} terendah (${weakest.correct}/${weakest.count} • ${weakest.accuracyPct}%) — prioritas utama untuk remedial.`
    };
  }

  const AnalyticsAPI = {
    computePacingMetrics,
    detectWeakestSubtest,
    formatSec,

    launchRemedial(mode, targetSubtes, grade) {
      if (typeof app === "undefined") return;
      if ((mode === "SMP" || mode === "SMA") && grade) {
        app.smpsmaMapelFilter = targetSubtes || "ALL";
        app.smpsmaDiffFilter = "ALL";
        app.smpsmaSearch = "";
        if (typeof app.openSmpSmaGrade === "function") {
          app.openSmpSmaGrade(Number(grade), "belajar");
        }
        if (typeof app.showToast === "function") {
          app.showToast(`🎯 Drill Remedial ${mode} Kelas ${grade}: Mapel ${targetSubtes} siap dikerjakan!`);
        }
        return;
      }

      app.selectMode(mode === "SNBT" ? "SNBT" : "STAN", "belajar");
      setTimeout(() => {
        const subSel = document.getElementById("studySubtes");
        const difSel = document.getElementById("studyDiff");
        const srch = document.getElementById("studySearch");
        if (subSel && targetSubtes) {
          const exists = Array.from(subSel.options).some((o) => o.value === targetSubtes);
          if (exists) subSel.value = targetSubtes;
        }
        if (difSel) difSel.value = "ALL";
        if (srch) srch.value = "";
        if (typeof app.applyStudyFilters === "function") app.applyStudyFilters();
        if (typeof app.showToast === "function") {
          app.showToast(`🎯 Drill Remedial ${targetSubtes} aktif! Fokus tingkatkan akurasi & kecepatanmu.`);
        }
      }, 80);
    },

    buildAnalyticsHtml(mode, pacing, weak, grade) {
      const remedialHtml = weak
        ? `
          <div class="abb-remedial-cta ${weak.failedPg ? "urgent" : ""}">
            <div class="abb-remedial-text">
              <div class="abb-remedial-kicker">${weak.failedPg ? "🚨 PRIORITAS AMBANG BATAS" : "🎯 REKOMENDASI REMEDIAL OTOMATIS"}</div>
              <strong>Fokus Latih Subtes Terlemah: ${escHtml(weak.targetSubtes)}</strong>
              <p>${escHtml(weak.reason)}</p>
            </div>
            <button type="button" class="btn btn-primary abb-remedial-btn" onclick="window.ABB_TRYOUT_ANALYTICS.launchRemedial('${escHtml(mode)}', '${escHtml(weak.targetSubtes)}', ${grade ? Number(grade) : "null"})">
              🚀 Latih ${escHtml(weak.targetSubtes)} Sekarang
            </button>
          </div>`
        : "";

      const subBarsHtml = pacing.subtestPacing.map((s) => {
        const ratio = Math.min(100, Math.round((s.avgSec / Math.max(1, pacing.idealSecPerQ * 1.5)) * 100));
        const barColor = s.avgSec <= pacing.idealSecPerQ ? "var(--success)" : s.avgSec <= pacing.idealSecPerQ * 1.25 ? "var(--warning)" : "var(--danger)";
        return `
          <div class="abb-pacing-row">
            <div class="abb-pacing-row-top">
              <strong>${escHtml(s.subtes)}</strong>
              <span>${formatSec(s.avgSec)} / soal • Akurasi ${s.accuracyPct}%</span>
            </div>
            <div class="bar-track" style="height:7px;margin:4px 0 0;">
              <div class="bar-fill" style="width:${Math.max(6, ratio)}%;background:${barColor};"></div>
            </div>
          </div>`;
      }).join("");

      const slowestHtml = pacing.slowestQuestions.length
        ? `
          <div class="abb-slowest-wrap">
            <div style="font-size:0.84rem;font-weight:700;margin-bottom:6px;">🐢 Soal Paling Menyita Waktu</div>
            <div class="abb-slowest-list">
              ${pacing.slowestQuestions.map((q) => `
                <div class="abb-slowest-item">
                  <span class="badge badge-${q.isCorrect ? "mudah" : "sulit"}">#${q.number} ${escHtml(q.subtes)}</span>
                  <span class="abb-slowest-topic">${escHtml(q.topik)}</span>
                  <strong>${formatSec(q.seconds)} ${q.isCorrect ? "✅" : "❌"}</strong>
                </div>`).join("")}
            </div>
          </div>`
        : "";

      return `
        <div class="abb-tryout-insights">
          ${remedialHtml}
          <div class="abb-pacing-card">
            <div class="abb-pacing-head">
              <div>
                <strong>⏱️ Analisis Kecepatan &amp; Pacing Waktu</strong>
                <div style="font-size:0.83rem;color:var(--text-muted);margin-top:2px;">${escHtml(pacing.pacingVerdict)}</div>
              </div>
              <div class="abb-pacing-kpis">
                <div class="abb-kpi-chip"><span>Rata-rata</span><strong>${formatSec(pacing.avgSecPerQ)}/soal</strong></div>
                <div class="abb-kpi-chip"><span>Target Ideal</span><strong>≤ ${pacing.idealSecPerQ} dtk</strong></div>
                <div class="abb-kpi-chip"><span>Total Waktu</span><strong>${formatSec(pacing.totalSec)}</strong></div>
              </div>
            </div>
            <div class="abb-pacing-grid">${subBarsHtml}</div>
            ${slowestHtml}
          </div>
        </div>`;
    }
  };

  global.ABB_TRYOUT_ANALYTICS = AnalyticsAPI;

  /* ------------------------------------------------------------------------
     RUNTIME TRACKING HOOKS (STAN, SNBT, SMP & SMA)
     ------------------------------------------------------------------------ */
  function flushQuestionTimer(st) {
    if (!st || !st._qTimes) return;
    const now = Date.now();
    if (st._qEnteredAt && typeof st._activeQIdx === "number") {
      const deltaSec = Math.max(0, (now - st._qEnteredAt) / 1000);
      st._qTimes[st._activeQIdx] = (st._qTimes[st._activeQIdx] || 0) + Math.min(deltaSec, 600);
    }
    st._qEnteredAt = now;
    st._activeQIdx = typeof st.currentIdx === "number" ? st.currentIdx : 0;
  }

  if (typeof app !== "undefined" && typeof app.startTryOut === "function") {
    const _prevStart = app.startTryOut.bind(app);
    const _prevGoTo = app.goToCatQuestion.bind(app);
    const _prevFinish = app.finishTryOut.bind(app);

    app.startTryOut = function () {
      const res = _prevStart();
      if (this.toState && !this.toState.isSd) {
        this.toState._qTimes = {};
        this.toState._activeQIdx = this.toState.currentIdx || 0;
        this.toState._qEnteredAt = Date.now();
      }
      return res;
    };

    app.goToCatQuestion = function (i) {
      if (this.toState && !this.toState.isSd) {
        flushQuestionTimer(this.toState);
      }
      const res = _prevGoTo(i);
      if (this.toState && !this.toState.isSd) {
        this.toState._activeQIdx = this.toState.currentIdx;
        this.toState._qEnteredAt = Date.now();
      }
      return res;
    };

    app.finishTryOut = function () {
      const st = this.toState;
      if (st && !st.isSd) {
        flushQuestionTimer(st);
      }
      const res = _prevFinish();
      if (!st || st.isSd) return res;

      let skdEval = null;
      if (st.mode === "STAN" && global.ABB_OFFICIAL_TRYOUT && typeof global.ABB_OFFICIAL_TRYOUT.evaluateSkdResult === "function") {
        let twk = 0, tiu = 0, tkp = 0;
        st.questions.forEach((q, idx) => {
          const a = st.answers[idx];
          if (a === undefined) return;
          if (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) tkp += q.skorOpsi[a] || 0;
          else if (a === q.kunci) {
            if (q.subtes === "TWK") twk += 5;
            else if (q.subtes === "TIU") tiu += 5;
          }
        });
        skdEval = global.ABB_OFFICIAL_TRYOUT.evaluateSkdResult({ TWK: twk, TIU: tiu, TKP: tkp }, st.track, st.skdCounts);
      }

      const pacing = computePacingMetrics(st.questions, st.answers, st._qTimes || {}, st.mode);
      const weak = detectWeakestSubtest(st.questions, st.answers, st.mode, skdEval);

      const resCard = document.querySelector("#tryoutResult .card");
      if (resCard) {
        const old = resCard.querySelector(".abb-tryout-insights");
        if (old) old.remove();
        const wrap = document.createElement("div");
        wrap.innerHTML = AnalyticsAPI.buildAnalyticsHtml(st.mode, pacing, weak, null);
        const anchor = resCard.querySelector(".skd-official-summary") || resCard.querySelector(".grid-4") || resCard.querySelector(".card-header");
        if (anchor && anchor.nextSibling) {
          resCard.insertBefore(wrap.firstElementChild, anchor.nextSibling);
        } else {
          resCard.appendChild(wrap.firstElementChild);
        }
      }
      return res;
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
