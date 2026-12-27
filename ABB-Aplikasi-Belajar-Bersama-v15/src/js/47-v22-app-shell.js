/* ABB — Aplikasi Belajar Bersama v22.0 | by Reynaldi Julian | src/js/47-v22-app-shell.js */
/* ============================================================================
   "ABB CALM PRO" UNIFIED APP SHELL CONTROLLER (100% OFFLINE)
   - Injects 1 persistent global sidebar (outside .abb-print-sheet -> print-safe)
   - Slim topbar toggle ([) + Utilitas popover (Font Scale, Print, Donasi, PWA)
   - Mobile/iPad slide-over drawer + 4-tab bottom navigation bar
   - Desktop keyboard shortcuts: [ (toggle sidebar), A-E / 1-5, ArrowLeft/Right
   ============================================================================ */
(function initAbbV22Shell(global) {
  "use strict";

  const ICONS = {
    menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    home: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`,
    book: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    building: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><path d="M9 22v-4h6v4"/></svg>`,
    target: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
    edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
    doc: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    cards: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 9h6M7 13h4"/><path d="M17 7h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2"/></svg>`,
    settings: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    more: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`,
    clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`
  };

  function runNav(fn) {
    closeDrawer();
    try { fn(); } catch (_) {}
  }

  function closeDrawer() {
    if (typeof document !== "undefined") document.body.classList.remove("abb-drawer-open");
  }

  function toggleSidebar() {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (window.innerWidth < 1024) {
      document.body.classList.toggle("abb-drawer-open");
    } else {
      const collapsed = document.body.classList.toggle("abb-sb-collapsed");
      try { localStorage.setItem("abb_sb_collapsed", collapsed ? "1" : "0"); } catch (_) {}
    }
  }

  function buildSidebarHtml() {
    const item = (key, icon, label, onclick) =>
      `<button type="button" class="abb-sb-item" data-sb-key="${key}" title="${label}" onclick="${onclick}"><span class="abb-sb-ico">${icon}</span><span class="abb-sb-label">${label}</span></button>`;

    return `
      ${item("home", ICONS.home, "Beranda", "AbbV22Shell.go('home')")}

      <div class="abb-sb-group-title">Jalur Sekolah</div>
      ${item("sd", ICONS.book, "SD (Kelas 1–6)", "AbbV22Shell.go('sd')")}
      ${item("smp", ICONS.book, "SMP (Kelas 7–9)", "AbbV22Shell.go('smp')")}
      ${item("sma", ICONS.book, "SMA (Kelas 10–12)", "AbbV22Shell.go('sma')")}
      ${item("snbt", ICONS.target, "UTBK-SNBT (7 Subtes)", "AbbV22Shell.go('snbt')")}
      ${item("tka", ICONS.doc, "Mode TKA", "AbbV22Shell.go('route','/sekolah/tka')")}
      ${item("guru", ICONS.doc, "Mode Guru & LKS", "AbbV22Shell.go('route','/guru')")}

      <div class="abb-sb-group-title">SSCASN &amp; Kedinasan</div>
      ${item("cpns", ICONS.shield, "CPNS 2026 (SKD/SKB)", "AbbV22Shell.go('route','/cpns')")}
      ${item("pppk", ICONS.shield, "PPPK 2026", "AbbV22Shell.go('route','/pppk')")}
      ${item("stan", ICONS.building, "PKN STAN", "AbbV22Shell.go('route','/kedinasan/pkn-stan')")}
      ${item("ipdn", ICONS.building, "IPDN", "AbbV22Shell.go('route','/kedinasan/ipdn')")}
      ${item("stis", ICONS.building, "Polstat STIS", "AbbV22Shell.go('route','/kedinasan/stis')")}
      ${item("stmkg", ICONS.building, "STMKG", "AbbV22Shell.go('route','/kedinasan/stmkg')")}
      ${item("ssn", ICONS.building, "Poltek SSN", "AbbV22Shell.go('route','/kedinasan/ssn')")}
      ${item("stin", ICONS.building, "STIN", "AbbV22Shell.go('route','/kedinasan/stin')")}
      ${item("kemenhub", ICONS.building, "SIPENCATAR Kemenhub", "AbbV22Shell.go('route','/kedinasan/kemenhub')")}
      ${item("poltekpin", ICONS.building, "Poltekpin", "AbbV22Shell.go('route','/kedinasan/poltekpin')")}

      <div class="abb-sb-group-title">Alat Belajar</div>
      ${item("flashcard", ICONS.cards, "Flashcard Kilat", "AbbV22Shell.go('route','/flashcard')")}
      ${item("cheatsheet", ICONS.doc, "Cheat Sheet H-1 (10 Mode)", "AbbV22Shell.go('route','/cheatsheet')")}
      ${item("studio", ICONS.edit, "Studio Soal (14 Mode)", "AbbV22Shell.go('route','/studio')")}
      ${item("referensi", ICONS.book, "Pustaka IEEE (596)", "AbbV22Shell.go('tab','referensi')")}
      ${item("pengaturan", ICONS.settings, "Pengaturan & Backup", "AbbV22Shell.go('tab','pengaturan')")}
    `;
  }

  function injectShell() {
    if (typeof document === "undefined") return;
    if (document.getElementById("abbGlobalSidebar")) return;

    // 1. Add sidebar toggle button at start of .header-inner
    const hi = document.querySelector("header.no-print .header-inner");
    if (hi && !document.getElementById("abbSidebarToggleBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "abbSidebarToggleBtn";
      btn.className = "abb-v22-menu-btn no-print";
      btn.title = "Buka/tutup sidebar ([)";
      btn.setAttribute("aria-label", "Buka atau tutup menu navigasi");
      btn.innerHTML = ICONS.menu;
      btn.onclick = toggleSidebar;
      hi.insertBefore(btn, hi.firstChild);
    }

    // 2. Slim down topbar secondary controls into a tidy Utilitas popover
    const tb = document.querySelector("header.no-print .toolbar");
    if (tb && !document.getElementById("abbUtilWrap")) {
      tb.querySelectorAll(".font-ctrl-group, button[onclick*='togglePrintFocus'], button[onclick*='openDonationModal']").forEach(el => {
        el.classList.add("abb-hide-mobile");
      });
      const wrap = document.createElement("div");
      wrap.id = "abbUtilWrap";
      wrap.className = "abb-v22-util-wrap";
      wrap.innerHTML = `
        <button type="button" class="btn btn-ghost btn-sm" id="abbUtilBtn" title="Utilitas lainnya" aria-expanded="false">${ICONS.more}</button>
        <div class="abb-v22-util-menu" id="abbUtilMenu" role="menu">
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('print')">🖨️ Mode Catatan / Cetak A4</button>
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('studio')">✍️ Studio Soal (14 Mode)</button>
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('cheatsheet')">📄 Cheat Sheet H-1</button>
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('font-down')">A- Perkecil Teks</button>
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('font-reset')">100% Reset Ukuran Teks</button>
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('font-up')">A+ Perbesar Teks</button>
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('donate')">💛 Dukung / Donasi Sukarela</button>
          <button type="button" class="abb-v22-util-item" onclick="AbbV22Shell.util('settings')">⚙️ Pengaturan &amp; Backup</button>
        </div>
      `;
      tb.appendChild(wrap);
      const uBtn = wrap.querySelector("#abbUtilBtn");
      const uMenu = wrap.querySelector("#abbUtilMenu");
      uBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = uMenu.classList.toggle("open");
        uBtn.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("click", () => {
        uMenu.classList.remove("open");
        uBtn.setAttribute("aria-expanded", "false");
      });
    }

    // 3. Inject backdrop + global sidebar OUTSIDE .abb-print-sheet (print-safe!)
    const backdrop = document.createElement("div");
    backdrop.id = "abbGlobalSidebarBackdrop";
    backdrop.className = "no-print";
    backdrop.onclick = closeDrawer;
    document.body.appendChild(backdrop);

    const aside = document.createElement("aside");
    aside.id = "abbGlobalSidebar";
    aside.className = "no-print";
    aside.setAttribute("aria-label", "Navigasi Utama ABB");
    aside.innerHTML = buildSidebarHtml();
    document.body.appendChild(aside);

    // 4. Inject mobile 4-tab bottom navigation bar
    const bnav = document.createElement("nav");
    bnav.id = "abbMobileBottomNav";
    bnav.className = "no-print";
    bnav.setAttribute("aria-label", "Navigasi Bawah Mobile");
    bnav.innerHTML = `
      <button type="button" class="abb-bnav-btn is-active" onclick="AbbV22Shell.go('home')">${ICONS.home}<span>Beranda</span></button>
      <button type="button" class="abb-bnav-btn" onclick="AbbV22Shell.go('study')">${ICONS.book}<span>Belajar</span></button>
      <button type="button" class="abb-bnav-btn" onclick="AbbV22Shell.go('tryout')">${ICONS.clock}<span>Try-Out</span></button>
      <button type="button" class="abb-bnav-btn" onclick="AbbV22Shell.go('route','/studio')">${ICONS.edit}<span>Studio</span></button>
    `;
    document.body.appendChild(bnav);

    document.body.classList.add("abb-sb-ready");
    try {
      if (localStorage.getItem("abb_sb_collapsed") === "1" && window.innerWidth >= 1024) {
        document.body.classList.add("abb-sb-collapsed");
      }
    } catch (_) {}

    // 5. Desktop keyboard shortcuts (only when not focused in input/textarea/select)
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "[") {
        toggleSidebar();
      } else if (e.key === "ArrowRight") {
        const studyView = document.getElementById("view-belajar");
        if (studyView && studyView.classList.contains("active") && typeof app !== "undefined" && app.navStudy) {
          app.navStudy(1);
        }
      } else if (e.key === "ArrowLeft") {
        const studyView = document.getElementById("view-belajar");
        if (studyView && studyView.classList.contains("active") && typeof app !== "undefined" && app.navStudy) {
          app.navStudy(-1);
        }
      } else if (/^[1-5a-eA-E]$/.test(e.key)) {
        const studyView = document.getElementById("view-belajar");
        if (!studyView || !studyView.classList.contains("active")) return;
        const map = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
        const idx = map[e.key.toLowerCase()];
        const optBtns = studyView.querySelectorAll(".opt-btn");
        if (optBtns && optBtns[idx] && !optBtns[idx].disabled) optBtns[idx].click();
      }
    });
  }

  function highlight(key) {
    document.querySelectorAll("#abbGlobalSidebar .abb-sb-item").forEach(el => {
      el.classList.toggle("is-active", el.dataset.sbKey === key);
    });
  }

  global.AbbV22Shell = {
    toggleSidebar,
    closeDrawer,
    highlight,
    go(kind, arg) {
      runNav(() => {
        if (typeof app === "undefined" || !app) return;
        if (kind === "home") { app.closeWorkspaceOverlay?.(); app.goHome?.(); highlight("home"); }
        else if (kind === "sd") { app.closeWorkspaceOverlay?.(); app.openSdMode?.(); highlight("sd"); }
        else if (kind === "smp") { app.closeWorkspaceOverlay?.(); app.openSmpMode?.(); highlight("smp"); }
        else if (kind === "sma") { app.closeWorkspaceOverlay?.(); app.openSmaMode?.(); highlight("sma"); }
        else if (kind === "snbt") { app.closeWorkspaceOverlay?.(); app.selectMode?.("SNBT", "belajar"); highlight("snbt"); }
        else if (kind === "study") { app.closeWorkspaceOverlay?.(); if (app.activeMode) app.switchTab?.("belajar"); else app.navigateRoute?.("/cpns/soal-skd-cpns"); }
        else if (kind === "tryout") { app.closeWorkspaceOverlay?.(); if (app.activeMode) app.switchTab?.("tryout"); else app.navigateRoute?.("/cpns/tryout-skd"); }
        else if (kind === "tab") { app.closeWorkspaceOverlay?.(); app.openGlobalTab?.(arg); highlight(arg); }
        else if (kind === "route") { app.navigateRoute?.(arg); }
      });
    },
    util(action) {
      const m = document.getElementById("abbUtilMenu");
      if (m) m.classList.remove("open");
      if (typeof app === "undefined" || !app) return;
      if (action === "print") app.togglePrintFocus?.();
      else if (action === "studio") app.navigateRoute?.("/studio");
      else if (action === "cheatsheet") app.navigateRoute?.("/cheatsheet");
      else if (action === "font-down") app.changeFont?.(-1);
      else if (action === "font-up") app.changeFont?.(1);
      else if (action === "font-reset") app.setFontSize?.(16, false);
      else if (action === "donate") app.openDonationModal?.("direct");
      else if (action === "settings") app.openGlobalTab?.("pengaturan");
    }
  };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectShell);
    else injectShell();
  }
})(typeof window !== "undefined" ? window : globalThis);
