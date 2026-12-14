/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/18-print-controller.js */
/* ============================================================================
   v14.3 PRINT V2 CONTROLLER (AbbPrint — ZERO BLANK PAGE + ADJUSTABLE A4/CUSTOM):
   - Menghapus DOM re-parenting beforeprint yang sebelumnya memicu ulang
     animasi fadeIn (opacity: 0) sehingga Ctrl+P tercetak kosong di Edge/Chrome.
   - Menggunakan wrapper statis CSS display:table + table-footer-group untuk
     mencegah footer watermark menimpa konten di setiap halaman.
   - Menyediakan kontrol ukuran kertas (A4, F4, Letter, Legal, Custom mm),
     orientasi (Portrait, Landscape, Auto), margin (mm), skala zoom (40–130%),
     preset otomatis "Fit 1 Halaman", dan toggle bersihkan tombol/filter.
   ============================================================================ */
(function initAbbPrintController() {
  "use strict";

  const KEY = "abb_print_prefs";
  const PAPERS = {
    A4: { w: 210, h: 297 },
    F4: { w: 215, h: 330 },
    LETTER: { w: 216, h: 279 },
    LEGAL: { w: 216, h: 356 }
  };
  const DEFAULTS = {
    paper: "A4",
    customW: 210,
    customH: 297,
    orient: "portrait",
    marginMm: 10,
    scale: 100,
    cleanUi: true,
    previewOnScreen: false
  };

  function clamp(v, min, max, fb) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fb;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return Object.assign({}, DEFAULTS);
      const p = JSON.parse(raw);
      return {
        paper: (p.paper === "CUSTOM" || PAPERS[p.paper]) ? p.paper : "A4",
        customW: clamp(p.customW, 80, 600, 210),
        customH: clamp(p.customH, 80, 900, 297),
        orient: ["portrait", "landscape", "auto"].includes(p.orient) ? p.orient : "portrait",
        marginMm: clamp(p.marginMm, 0, 35, 10),
        scale: clamp(p.scale, 40, 130, 100),
        cleanUi: p.cleanUi !== false,
        previewOnScreen: p.previewOnScreen === true
      };
    } catch (_) {
      return Object.assign({}, DEFAULTS);
    }
  }

  function save(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (_) {}
  }

  const prefs = load();

  function getPaperDimsMm() {
    const base = prefs.paper === "CUSTOM"
      ? { w: prefs.customW, h: prefs.customH }
      : (PAPERS[prefs.paper] || PAPERS.A4);
    if (prefs.orient === "landscape") return { w: Math.max(base.w, base.h), h: Math.min(base.w, base.h) };
    if (prefs.orient === "portrait") return { w: Math.min(base.w, base.h), h: Math.max(base.w, base.h) };
    return base;
  }

  function applyDynamicStyle() {
    let st = document.getElementById("abbDynamicPrintStyle");
    if (!st) {
      st = document.createElement("style");
      st.id = "abbDynamicPrintStyle";
      document.head.appendChild(st);
    }
    const m = prefs.marginMm;
    const zoomVal = (prefs.scale / 100).toFixed(2);
    let sizeRule = "size: auto;";
    if (prefs.paper === "CUSTOM") {
      const d = getPaperDimsMm();
      sizeRule = `size: ${d.w}mm ${d.h}mm;`;
    } else if (prefs.paper === "F4") {
      const d = getPaperDimsMm();
      sizeRule = `size: ${d.w}mm ${d.h}mm;`;
    } else {
      const pName = prefs.paper === "LETTER" ? "letter" : (prefs.paper === "LEGAL" ? "legal" : "A4");
      sizeRule = prefs.orient === "auto" ? `size: ${pName};` : `size: ${pName} ${prefs.orient};`;
    }
    st.textContent =
      `:root { --abb-print-zoom: ${zoomVal}; }\n` +
      `@media print { @page { ${sizeRule} margin: ${m}mm; } }\n`;

    document.body.classList.toggle("abb-print-clean", !!prefs.cleanUi);
    const mainEl = document.querySelector("main");
    if (mainEl) {
      if (document.body.classList.contains("print-focus") && prefs.previewOnScreen) {
        const d = getPaperDimsMm();
        mainEl.style.maxWidth = d.w + "mm";
        mainEl.style.zoom = zoomVal;
      } else {
        mainEl.style.maxWidth = "";
        mainEl.style.zoom = "";
      }
    }
  }

  function syncControls() {
    const elPaper = document.getElementById("abbPrintPaper");
    const elCustWrap = document.getElementById("abbPrintCustomWrap");
    const elCustW = document.getElementById("abbPrintCustomW");
    const elCustH = document.getElementById("abbPrintCustomH");
    const elOrient = document.getElementById("abbPrintOrient");
    const elMargin = document.getElementById("abbPrintMargin");
    const elScale = document.getElementById("abbPrintScale");
    const elScaleLbl = document.getElementById("abbPrintScaleLbl");
    const elClean = document.getElementById("abbPrintCleanToggle");
    const elPrev = document.getElementById("abbPrintPreviewToggle");

    if (elPaper) elPaper.value = prefs.paper;
    if (elCustWrap) elCustWrap.style.display = prefs.paper === "CUSTOM" ? "inline-flex" : "none";
    if (elCustW) elCustW.value = String(prefs.customW);
    if (elCustH) elCustH.value = String(prefs.customH);
    if (elOrient) elOrient.value = prefs.orient;
    if (elMargin) elMargin.value = String(prefs.marginMm);
    if (elScale) elScale.value = String(prefs.scale);
    if (elScaleLbl) elScaleLbl.textContent = prefs.scale + "%";
    if (elClean) elClean.checked = !!prefs.cleanUi;
    if (elPrev) elPrev.checked = !!prefs.previewOnScreen;
    applyDynamicStyle();
  }

  window.AbbPrint = {
    prefs,
    sync: syncControls,
    setPaper(v) {
      prefs.paper = (v === "CUSTOM" || PAPERS[v]) ? v : "A4";
      save(prefs);
      syncControls();
    },
    setCustomSize() {
      const wEl = document.getElementById("abbPrintCustomW");
      const hEl = document.getElementById("abbPrintCustomH");
      prefs.customW = clamp(wEl ? wEl.value : 210, 80, 600, 210);
      prefs.customH = clamp(hEl ? hEl.value : 297, 80, 900, 297);
      save(prefs);
      applyDynamicStyle();
    },
    setOrient(v) {
      prefs.orient = ["portrait", "landscape", "auto"].includes(v) ? v : "portrait";
      save(prefs);
      applyDynamicStyle();
    },
    setMargin(mm) {
      prefs.marginMm = clamp(mm, 0, 35, 10);
      save(prefs);
      applyDynamicStyle();
    },
    setScale(pct) {
      prefs.scale = clamp(pct, 40, 130, 100);
      document.body.classList.remove("abb-print-fit1");
      save(prefs);
      syncControls();
    },
    setCleanUi(b) {
      prefs.cleanUi = !!b;
      save(prefs);
      applyDynamicStyle();
    },
    setPreviewOnScreen(b) {
      prefs.previewOnScreen = !!b;
      save(prefs);
      applyDynamicStyle();
    },
    fitOnePage() {
      const panel = document.querySelector(".view-panel.active");
      const mainEl = document.querySelector("main");
      if (!panel || !mainEl) return;
      // Ukur tinggi alami konten pada skala 100%
      const prevZoom = mainEl.style.zoom;
      const prevMaxW = mainEl.style.maxWidth;
      const d = getPaperDimsMm();
      const pxPerMm = 96 / 25.4; // ~3.7795 px/mm (standar CSS)
      const availW = (d.w - prefs.marginMm * 2) * pxPerMm;
      const availH = (d.h - prefs.marginMm * 2 - 14) * pxPerMm; // sisakan 14mm untuk footer & toleransi browser

      mainEl.style.zoom = "1";
      mainEl.style.maxWidth = Math.round(availW) + "px";
      const contentH = panel.scrollHeight || mainEl.scrollHeight || availH;
      mainEl.style.zoom = prevZoom;
      mainEl.style.maxWidth = prevMaxW;

      const ratio = Math.floor((availH / Math.max(1, contentH)) * 100);
      prefs.scale = clamp(ratio, 40, 100, 80);
      document.body.classList.add("abb-print-fit1");
      save(prefs);
      syncControls();
      if (typeof app !== "undefined" && app.showToast) {
        app.showToast(`📄 Skala otomatis diatur ke ${prefs.scale}% agar muat 1 halaman ${prefs.paper}.`);
      }
    },
    printNow() {
      applyDynamicStyle();
      window.print();
    }
  };

  if (typeof app !== "undefined") {
    const _prevToggle = app.togglePrintFocus ? app.togglePrintFocus.bind(app) : null;
    app.togglePrintFocus = function () {
      if (_prevToggle) _prevToggle();
      else document.body.classList.toggle("print-focus");
      syncControls();
    };
  }

  window.addEventListener("beforeprint", applyDynamicStyle);
  window.addEventListener("afterprint", applyDynamicStyle);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncControls);
  } else {
    syncControls();
  }
})();


