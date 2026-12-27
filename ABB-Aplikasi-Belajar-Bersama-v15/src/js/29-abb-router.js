/* ABB — Aplikasi Belajar Bersama v18.0 (Modular + PWA) | by Reynaldi Julian | src/js/29-abb-router.js */
/* ============================================================================
   CLEAN URL ROUTER (HISTORY API + HASH FALLBACK) & METADATA SEO DINAMIS
   - Mendukung URL bersih seperti /cpns/soal-skd-cpns, /cpns/materi-twk-skd,
     /cpns/skb, /pkn-stan/tryout-skd, /sekolah/sd/kelas-1, /utbk-snbt, /pppk
   - Otomatis fallback ke #/... saat dibuka langsung via protokol file://
   - Memperbarui document.title & <meta name="description"> / og:title sehingga
     saat tautan disalin langsung menghasilkan format judul + URL yang rapi!
   ============================================================================ */
(function initAbbRouter(global) {
  "use strict";

  const ROUTE_TABLE = [
    { path: "/", title: "ABB — Aplikasi Belajar Bersama | 100% Gratis & Offline", desc: "Platform belajar mandiri 100% gratis & offline untuk Jalur Sekolah (SD, SMP, SMA, UTBK-SNBT), SSCASN (CPNS & PPPK), dan Kedinasan (SPMB PKN STAN).", action: { type: "home" } },
    /* Jalur Sekolah */
    { path: "/sekolah", title: "Jalur Sekolah — Kurikulum Merdeka (SD, SMP, SMA & UTBK-SNBT) | ABB", desc: "Pilih jenjang SD (Kelas 1–6), SMP (Kelas 7–9), SMA (Kelas 10–12 + UTBK-SNBT), TKA Pusmendik, atau Mode Guru.", action: { type: "category", cat: "sekolah" } },
    { path: "/sekolah/sd", title: "Mode SD — Kurikulum Merdeka Kelas 1–6 | ABB", desc: "Materi, soal visual SVG, audio TTS, LKS mini, dan buku resmi SIBI SD Kelas 1–6.", action: { type: "sd" } },
    { path: "/sekolah/smp", title: "Mode SMP — Kurikulum Merdeka Kelas 7–9 | ABB", desc: "6 mapel lengkap Kurikulum Merdeka SMP Kelas 7–9 dengan Coretan Digital dan Try-Out.", action: { type: "smp" } },
    { path: "/sekolah/sma", title: "Mode SMA — Kurikulum Merdeka Kelas 10–12 & UTBK-SNBT | ABB", desc: "11 mapel SMA IPA/IPS/Bahasa serta jalur UTBK-SNBT resmi SNPMB.", action: { type: "sma" } },
    { path: "/sekolah/tka", title: "Latihan Tes Kemampuan Akademik (TKA) SD, SMP & SMA | ABB", desc: "Simulasi TKA format Pusmendik: PG Tunggal, PG Kompleks MCMA, dan Tabel Kategori Benar/Salah.", action: { type: "expansion", panel: "tka" } },
    { path: "/utbk-snbt", title: "UTBK-SNBT — 7 Subtes Resmi SNPMB & IRT | ABB", desc: "TPS (PU, PPU, PBM, PK) dan Tes Literasi (LBI, LBE, PM) dengan Try-Out Section-Timer.", action: { type: "mode", mode: "SNBT", tab: "belajar" } },
    { path: "/utbk-snbt/tryout", title: "Try-Out UTBK-SNBT Section-Timer Resmi SNPMB | ABB", desc: "Simulasi Try-Out 7 subtes berurutan dengan timer terkunci dan estimasi skor IRT.", action: { type: "mode", mode: "SNBT", tab: "tryout" } },
    { path: "/guru", title: "Mode Guru & Cetak LKS / Paket Kelas Offline | ABB", desc: "Bangkitkan lembar kerja cetak + kunci jawaban terpisah dan rekap nilai CSV offline.", action: { type: "expansion", panel: "guru" } },
    { path: "/studio", title: "ABB Authoring Studio — Editor Bank Soal & Paket .abbpack.json | ABB", desc: "Editor visual pembuatan soal dengan Quality Gate SE Kepala BKN 08/2023 dan ekspor .abbpack.json.", action: { type: "expansion", panel: "studio" } },

    /* Jalur SSCASN — CPNS & PPPK (Terpisah dari PKN STAN) */
    { path: "/cpns", title: "SSCASN CPNS 2026 — Dashboard, Materi, Bank Soal & Try-Out CAT | ABB", desc: "Workspace khusus SSCASN CPNS 2026 (KepmenPAN-RB 674/2026: TWK≥65, TIU≥80, TKP≥166) terpisah dari PKN STAN.", action: { type: "workspace", track: "CPNS", section: "dashboard" } },
    { path: "/sscasn", redirect: "/cpns" },
    { path: "/cpns/kisi-kisi-2026", title: "Kisi-Kisi SKD CPNS 2026 Terbaru & Perbandingan vs 2024 | ABB", desc: "Pemetaan lengkap kisi-kisi SKD CPNS 2026 termasuk 4 fokus BARU 2026.", action: { type: "workspace", track: "CPNS", section: "kisi-kisi-2026" } },
    { path: "/cpns/materi-umum", title: "Rangkuman Materi Umum SKD CPNS 2026 | ABB", desc: "Panduan strategi belajar, bobot nilai, dan dasar hukum SKD CPNS 2026.", action: { type: "workspace", track: "CPNS", section: "materi-twk-skd" } },
    { path: "/cpns/materi-twk-skd", title: "Rangkuman Materi TWK SKD CPNS Tahun 2026 Terbaru dan Terlengkap | ABB", desc: "5 aspek resmi TWK SKD CPNS 2026 dengan 40+ topik terindeks regulasi resmi & EYD V.", action: { type: "workspace", track: "CPNS", section: "materi-twk-skd" } },
    { path: "/cpns/materi-tiu-skd", title: "Rangkuman Materi TIU SKD CPNS 2026 (Induktif, 3 Data & Matriks 3×3) | ABB", desc: "3 klaster TIU CPNS 2026 lengkap dengan contoh SVG Matriks 3×3 dan perbandingan 3 data.", action: { type: "workspace", track: "CPNS", section: "materi-tiu-skd" } },
    { path: "/cpns/materi-tkp-skd", title: "Rangkuman Materi TKP SKD CPNS 2026 & ASN BerAKHLAK | ABB", desc: "6 aspek TKP termasuk Adaptasi TIK (UU PDP/SPBE) dan matriks pembeda skor 5 vs 4.", action: { type: "workspace", track: "CPNS", section: "materi-tkp-skd" } },
    { path: "/cpns/indeks-dokumen", title: "Indeks Dokumen Hukum, Ebook & Knowledge Graph SSCASN CPNS | ABB", desc: "Pencarian BM25 offline lintas pasal regulasi resmi dan peta konsep SVG.", action: { type: "workspace", track: "CPNS", section: "indeks-dokumen" } },
    { path: "/cpns/soal-skd-cpns", title: "Bank Soal & Pembahasan 5 Lapis SKD CPNS 2026 | ABB", desc: "Latihan soal HOTS TWK, TIU, TKP CPNS 2026 dengan pembahasan 5 lapis tahan-acak & sitasi IEEE.", action: { type: "mode", mode: "CPNS", tab: "belajar" } },
    { path: "/cpns/pretest", title: "Pre-Test Diagnostik 15 Menit & Rencana Belajar Adaptif CPNS | ABB", desc: "Uji diagnostik singkat untuk memetakan sub-aspek terlemah dan membuat target harian.", action: { type: "workspace", track: "CPNS", section: "pretest" } },
    { path: "/cpns/tryout-skd", title: "Try-Out CAT SKD CPNS 2026 (Ambang Batas KepmenPAN-RB 674/2026) | ABB", desc: "Simulasi CAT BKN CPNS 110 soal 100 menit, mode Disabilitas Netra 130 menit, dan jalur Cumlaude/Papua.", action: { type: "mode", mode: "CPNS", tab: "tryout" } },
    { path: "/cpns/skb", title: "Materi dan Soal SKB CPNS 2026 Semua Formasi dan Instansi | ABB", desc: "Direktori resmi formasi SKB BKN A–Z dengan generator prompt belajar AI dan impor deck pribadi.", action: { type: "workspace", track: "CPNS", section: "skb" } },
    { path: "/cpns/kalkulator-passing-grade", title: "Kalkulator Passing Grade SKD & Integrasi 40:60 SKD–SKB CPNS | ABB", desc: "Hitung kelulusan ambang batas 674/2026 dan simulasi nilai akhir integrasi 40% SKD + 60% SKB.", action: { type: "workspace", track: "CPNS", section: "kalkulator" } },
    { path: "/cpns/kuis-harian", title: "Kuis Harian 10 Soal SKD CPNS 2026 | ABB", desc: "Latihan harian cepat 10 soal terkurasi untuk menjaga ritme dan streak belajar.", action: { type: "workspace", track: "CPNS", section: "kuis-harian" } },
    { path: "/cpns/psikotes", title: "Suite Psikotes Offline: Kraepelin/Pauli, Clerical & Wawancara STAR | ABB", desc: "Latihan psikotes 100% offline dengan grafik SVG kecepatan, akurasi, dan ketahanan.", action: { type: "expansion", panel: "psikotes" } },

    /* Mode PPPK (terpisah di bawah SSCASN) */
    { path: "/pppk", title: "Mode SSCASN PPPK 2026 — Manajerial, Soskul, Wawancara & Teknis | ABB", desc: "Latihan soal kompetensi Manajerial, Sosial Kultural, dan Wawancara PPPK skor 4–1.", action: { type: "expansion", panel: "pppk" } },

    /* Jalur Kedinasan — SPMB PKN STAN & 8 Sekolah Kedinasan */
    { path: "/pkn-stan", title: "SPMB PKN STAN 2026 — SKD (406/2026), TPA & TBI | ABB", desc: "Workspace khusus SPMB PKN STAN (TWK≥65, TIU≥80, TKP≥156) lengkap dengan TPA, TBI, dan pustaka fiskal/SAP.", action: { type: "workspace", track: "STAN", section: "dashboard" } },
    { path: "/pkn-stan/soal-skd", title: "Bank Soal SKD, TPA & TBI SPMB PKN STAN 2026 | ABB", desc: "Latihan soal SKD PKN STAN serta TPA & TBI Seleksi Lanjutan I.", action: { type: "mode", mode: "STAN", tab: "belajar" } },
    { path: "/pkn-stan/materi-fiskal", title: "Perpustakaan Fiskal, APBN, SAP PMK 100/2025 & SPIP — PKN STAN | ABB", desc: "Rangkuman khusus keuangan negara, Standar Akuntansi Pemerintahan, dan SPIP untuk PKN STAN.", action: { type: "workspace", track: "STAN", section: "materi-fiskal" } },
    { path: "/pkn-stan/tryout-skd", title: "Try-Out CAT SKD PKN STAN (KepmenPAN-RB 406/2026) | ABB", desc: "Simulasi jalur Reguler (TKP≥156), Pembibitan (TKP≥156), dan Afirmasi (281/TIU≥55).", action: { type: "mode", mode: "STAN", tab: "tryout" } },
    { path: "/pkn-stan/pretest", title: "Pre-Test Diagnostik SPMB PKN STAN | ABB", desc: "Pemetaan awal kekuatan & kelemahan SKD, TPA, dan TBI PKN STAN.", action: { type: "workspace", track: "STAN", section: "pretest" } },
    { path: "/pkn-stan/lanjutan", title: "Simulasi Psikotes, Wawancara & Kesamaptaan PKN STAN / Kedinasan | ABB", desc: "Latihan Kraepelin/Pauli, Ishihara edukatif SVG, Wawancara STAR, dan kalkulator kesamaptaan.", action: { type: "expansion", panel: "psikotes" } },
    { path: "/kedinasan", title: "Direktori 8 Sekolah Kedinasan Indonesia (STIS, STMKG, IPDN, SSN, STIN) | ABB", desc: "Panduan formasi, tahapan seleksi, dan latihan terarah untuk 8 Sekolah Kedinasan.", action: { type: "expansion", panel: "kedinasan" } },

    /* Utilitas Global */
    { path: "/flashcard", title: "Flashcard Kilat Active Recall (UUD 1945, BerAKHLAK, EYD V, SMP–SMA & SAP) | ABB", desc: "Mode kartu bolak-balik cepat 3–5 menit untuk menghafal konsep kunci.", action: { type: "booster", panel: "flashcard" } },
    { path: "/cheatsheet", title: "Cheat Sheet 1 Halaman A4 (H-1) — Khusus SSCASN & 8 Sekolah Kedinasan | ABB", desc: "10 lembar ringkasan padat A4 siap cetak PDF khusus SSCASN (CPNS, PPPK) & 8 Sekolah Kedinasan.", action: { type: "booster", panel: "cheatsheet" } },
    { path: "/referensi", title: "Daftar Pustaka Terverifikasi Standar IEEE ([1]–[596]) | ABB", desc: "Katalog 596 referensi resmi: regulasi hukum JDIH BPK, buku SIBI SD/SMP/SMA, 8 Sekolah Kedinasan (WMO/NIST/ICAO/IMO/UNODC/IOM), dan OpenStax OER.", action: { type: "globalTab", tab: "referensi" } },
    { path: "/pengaturan", title: "Pengaturan, Profil Pembuat & Manajemen Progres | ABB", desc: "Kelola progres terpisah CPNS, PPPK, 8 Sekolah Kedinasan, SNBT, SD/SMP/SMA, backup, dan aksesibilitas.", action: { type: "globalTab", tab: "pengaturan" } }
  ];

  function normalizePath(raw) {
    let p = String(raw || "/").split("?")[0].split("#")[0].trim();
    if (!p.startsWith("/")) p = "/" + p;
    if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
    return p.toLowerCase();
  }

  function isFileProtocol() {
    try { return global.location && global.location.protocol === "file:"; }
    catch (_) { return false; }
  }

  function matchRoute(rawPath) {
    const clean = normalizePath(rawPath);
    // Dynamic grade route: /sekolah/sd/kelas-1..6, /sekolah/smp/kelas-7..9, /sekolah/sma/kelas-10..12
    const gradeMatch = clean.match(/^\/sekolah\/(sd|smp|sma)\/kelas-(\d{1,2})$/);
    if (gradeMatch) {
      const level = gradeMatch[1].toUpperCase();
      const grade = Number(gradeMatch[2]);
      return {
        path: clean,
        title: `Mode ${level} Kelas ${grade} — Kurikulum Merdeka | ABB`,
        desc: `Materi, latihan soal, dan Try-Out ${level} Kelas ${grade} Kurikulum Merdeka (100% gratis & offline).`,
        action: { type: "grade", level, grade }
      };
    }
    // Dynamic 8 Sekolah Kedinasan routes: /kedinasan/<slug> and /kedinasan/<slug>/(dashboard|pretest|materi|buku|soal|tryout|berkas)
    const kedMatch = clean.match(/^\/kedinasan\/(pkn-stan|ipdn|stis|stmkg|ssn|stin|kemenhub|poltekpin)(?:\/(dashboard|pretest|materi|buku|soal|tryout|berkas))?$/);
    if (kedMatch) {
      const slug = kedMatch[1];
      const section = kedMatch[2] || "dashboard";
      const school = (global.getKedinasanSchoolBySlug ? global.getKedinasanSchoolBySlug(slug) : null);
      const label = school ? school.modeTitle : slug.toUpperCase();
      return {
        path: clean,
        title: `${label} — ${section === "dashboard" ? "Dashboard, Materi & Perpustakaan" : section.toUpperCase()} | ABB`,
        desc: school ? `${school.fullName} (${school.instansi}): ${school.fokus}.` : `Workspace khusus ${slug.toUpperCase()}.`,
        action: { type: "kedinasanWorkspace", slug, section }
      };
    }
    // Dynamic 10 SSCASN & Kedinasan Cheat Sheet routes: /cheatsheet/<slug>
    const csMatch = clean.match(/^\/cheatsheet\/(cpns|pppk|pkn-stan|ipdn|stis|stmkg|ssn|stin|kemenhub|poltekpin)$/);
    if (csMatch) {
      const slug = csMatch[1];
      const pack = (global.AbbBoosters && global.AbbBoosters.CHEATSHEET_PACKS)
        ? global.AbbBoosters.CHEATSHEET_PACKS[slug]
        : null;
      const label = pack ? pack.title : slug.toUpperCase();
      return {
        path: clean,
        title: `${label} — Cheat Sheet A4 (H-1) | ABB`,
        desc: `Ringkasan padat 1 halaman A4 siap cetak PDF khusus ${label}.`,
        action: { type: "cheatsheet", slug }
      };
    }
    const found = ROUTE_TABLE.find(r => r.path === clean);
    if (found && found.redirect) {
      return ROUTE_TABLE.find(r => r.path === found.redirect) || ROUTE_TABLE[0];
    }
    return found || ROUTE_TABLE[0];
  }

  function updateDocumentMeta(route) {
    if (typeof document === "undefined" || !route) return;
    const baseTitle = route.title || "ABB — Aplikasi Belajar Bersama";
    const fullTitle = baseTitle.includes("Reynaldi Julian") ? baseTitle : `${baseTitle} — by Reynaldi Julian`;
    document.title = fullTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && route.desc) descEl.setAttribute("content", route.desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && route.title) ogTitle.setAttribute("content", fullTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && route.desc) ogDesc.setAttribute("content", route.desc);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && global.location && !isFileProtocol()) {
      ogUrl.setAttribute("content", global.location.origin + route.path);
    }
  }

  function getCurrentPath() {
    if (typeof global.location === "undefined") return "/";
    if (isFileProtocol()) {
      const h = (global.location.hash || "").replace(/^#/, "");
      return normalizePath(h || "/");
    }
    const h = global.location.hash || "";
    if (h.startsWith("#/")) return normalizePath(h.slice(1));
    return normalizePath(global.location.pathname || "/");
  }

  function getShareableUrl(pathOverride) {
    const route = matchRoute(pathOverride || getCurrentPath());
    if (typeof global.location === "undefined") return route.path;
    if (isFileProtocol()) return `${global.location.href.split("#")[0]}#${route.path}`;
    return `${global.location.origin}${route.path}`;
  }

  function copyCurrentLink(pathOverride) {
    const route = matchRoute(pathOverride || getCurrentPath());
    const url = getShareableUrl(route.path);
    const markdown = `[${route.title}](${url})`;
    const textToCopy = `${route.title}\n${url}`;
    const showMsg = (msg) => {
      if (typeof app !== "undefined" && app && typeof app.showToast === "function") app.showToast(msg);
      else alert(msg);
    };
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        showMsg(`🔗 Tautan disalin: ${route.path}`);
      }).catch(() => {
        if (typeof app !== "undefined" && app && app.copyRawText) app.copyRawText(url);
      });
    } else if (typeof app !== "undefined" && app && app.copyRawText) {
      app.copyRawText(url);
    }
    return { url, title: route.title, markdown, text: textToCopy };
  }

  function executeAction(route) {
    if (typeof app === "undefined" || !app || !route || !route.action) return;
    const act = route.action;
    try {
      if (act.type === "home") {
        if (typeof app.closeWorkspaceOverlay === "function") app.closeWorkspaceOverlay();
        if (typeof app.goHome === "function") app.goHome(true);
      } else if (act.type === "category") {
        if (typeof app.openCategoryPage === "function") app.openCategoryPage(act.cat, true);
      } else if (act.type === "sd") {
        if (typeof app.openSdMode === "function") app.openSdMode();
      } else if (act.type === "smp") {
        if (typeof app.openSmpMode === "function") app.openSmpMode();
      } else if (act.type === "sma") {
        if (typeof app.openSmaMode === "function") app.openSmaMode();
      } else if (act.type === "grade") {
        if (act.level === "SD" && typeof app.openSdClass === "function") app.openSdClass(act.grade);
        else if (typeof app.openSmpSmaGrade === "function") app.openSmpSmaGrade(act.grade, "belajar");
      } else if (act.type === "mode") {
        if (typeof app.closeWorkspaceOverlay === "function") app.closeWorkspaceOverlay();
        if (typeof app.selectMode === "function") app.selectMode(act.mode, act.tab || "belajar");
      } else if (act.type === "workspace") {
        if (typeof app.openTrackWorkspace === "function") app.openTrackWorkspace(act.track, act.section, true);
        else if (typeof app.selectMode === "function") app.selectMode(act.track, "materi");
      } else if (act.type === "kedinasanWorkspace") {
        if (global.AbbKedinasanUI && typeof global.AbbKedinasanUI.open === "function") {
          global.AbbKedinasanUI.open(act.slug, act.section || "dashboard", true);
        } else if (act.slug === "pkn-stan" && typeof app.openTrackWorkspace === "function") {
          app.openTrackWorkspace("STAN", "dashboard", true);
        }
      } else if (act.type === "expansion") {
        if (typeof app.openExpansionPanel === "function") app.openExpansionPanel(act.panel, true);
      } else if (act.type === "booster") {
        if (typeof app.openBoosterPanel === "function") app.openBoosterPanel(act.panel, true);
      } else if (act.type === "cheatsheet") {
        if (typeof app.openCheatSheet === "function") app.openCheatSheet(act.slug, true);
        else if (typeof app.openBoosterPanel === "function") app.openBoosterPanel("cheatsheet", true);
      } else if (act.type === "globalTab") {
        if (typeof app.closeWorkspaceOverlay === "function") app.closeWorkspaceOverlay();
        if (typeof app.openGlobalTab === "function") app.openGlobalTab(act.tab);
      }
    } catch (err) {
      console.warn("[AbbRouter] action warning:", err);
    }
  }

  let _initialized = false;
  function navigate(rawPath, opts) {
    const options = opts || {};
    const route = matchRoute(rawPath);
    if (!options.silentUrl) {
      try {
        if (isFileProtocol()) {
          if (global.location.hash !== "#" + route.path) global.location.hash = "#" + route.path;
        } else if (global.history && global.history.pushState) {
          const fn = options.replace ? "replaceState" : "pushState";
          if (normalizePath(global.location.pathname) !== route.path) {
            global.history[fn]({ path: route.path }, route.title, route.path);
          }
        }
      } catch (_) {}
    }
    updateDocumentMeta(route);
    if (!options.skipAction) executeAction(route);
    return route;
  }

  function init() {
    if (_initialized) return;
    _initialized = true;
    if (typeof global.addEventListener === "function") {
      global.addEventListener("popstate", function () {
        const route = matchRoute(getCurrentPath());
        updateDocumentMeta(route);
        executeAction(route);
      });
      global.addEventListener("hashchange", function () {
        const route = matchRoute(getCurrentPath());
        updateDocumentMeta(route);
        executeAction(route);
      });
    }
    // Sync initial URL route after app.init()
    const initialPath = getCurrentPath();
    if (initialPath && initialPath !== "/") {
      navigate(initialPath, { silentUrl: true, replace: true });
    } else {
      updateDocumentMeta(ROUTE_TABLE[0]);
    }
  }

  global.AbbRouter = {
    ROUTE_TABLE,
    normalizePath,
    matchRoute,
    getCurrentPath,
    getShareableUrl,
    copyCurrentLink,
    updateDocumentMeta,
    navigate,
    init
  };
})(typeof window !== "undefined" ? window : globalThis);
