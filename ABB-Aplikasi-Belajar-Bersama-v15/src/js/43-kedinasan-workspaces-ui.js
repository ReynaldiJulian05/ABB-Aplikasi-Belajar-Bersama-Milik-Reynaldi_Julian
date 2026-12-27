/* ABB — Aplikasi Belajar Bersama v20.0 | by Reynaldi Julian | src/js/43-kedinasan-workspaces-ui.js */
/* ============================================================================
   WORKSPACE & DASHBOARD TERPISAH UNTUK 8 SEKOLAH KEDINASAN (v20.0)
   - Setiap sekolah punya Rute (/kedinasan/<slug>), Mode (KED_<SLUG>),
     localStorage (progress_kedinasan_<slug>), Tema Warna, 8 Modul Materi,
     Perpustakaan 42–49 Buku/Regulasi, Bank Soal Domain Khusus, & Try-Out sendiri.
   - Tidak ada lagi satu pun sekolah yang salah diarahkan ke PKN STAN!
   ============================================================================ */
(function initKedinasanWorkspacesUi(global) {
  "use strict";

  const LS_READ_PREFIX = "abb_ked_read_v20_";
  const LS_CHECK_PREFIX = "abb_ked_check_v20_";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function readJson(key, fb) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fb; }
    catch (_) { return fb; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function getSchools() {
    return Array.isArray(global.KEDINASAN_SCHOOLS) ? global.KEDINASAN_SCHOOLS : [];
  }
  function getSchool(slug) {
    if (global.getKedinasanSchoolBySlug) return global.getKedinasanSchoolBySlug(slug);
    return getSchools().find(k => k.slug === slug) || null;
  }
  function getSchoolByMode(modeKey) {
    if (global.getKedinasanSchoolByModeKey) return global.getKedinasanSchoolByModeKey(modeKey);
    return getSchools().find(k => k.modeKey === modeKey) || null;
  }

  // Dedicated isolated progress store for KED_* modes (STAN keeps progressStan / progress_pknstan)
  const kedProgress = {};
  const kedPools = {};

  function defaultProg() {
    return { answers: {}, index: 0, history: [] };
  }

  function loadSchoolProgress(school) {
    if (!school) return defaultProg();
    if (school.modeKey === "STAN" && typeof app !== "undefined" && app) {
      return app.progressStan || defaultProg();
    }
    const stored = readJson(school.storageKey, null);
    const merged = Object.assign(defaultProg(), (stored && typeof stored === "object") ? stored : {});
    kedProgress[school.modeKey] = merged;
    return merged;
  }

  function saveSchoolProgress(school) {
    if (!school) return;
    if (school.modeKey === "STAN" && typeof app !== "undefined" && app) {
      try { localStorage.setItem("progress_pknstan", JSON.stringify(app.progressStan)); } catch (_) {}
      return;
    }
    const p = kedProgress[school.modeKey] || defaultProg();
    writeJson(school.storageKey, p);
  }

  function buildSchoolPool(school) {
    if (!school) return [];
    const shuffleFn = (typeof app !== "undefined" && app && typeof app.shuffleQuestionOptions === "function")
      ? (q) => app.shuffleQuestionOptions(q)
      : (q) => JSON.parse(JSON.stringify(q));
    if (school.modeKey === "STAN" && typeof app !== "undefined" && app) {
      return app.stanPool || [];
    }
    const staticArr = (typeof STATIC_QUESTIONS !== "undefined" && Array.isArray(STATIC_QUESTIONS)) ? STATIC_QUESTIONS : [];
    const domainQs = (global.KEDINASAN_QUESTIONS_BY_SLUG && Array.isArray(global.KEDINASAN_QUESTIONS_BY_SLUG[school.slug]))
      ? global.KEDINASAN_QUESTIONS_BY_SLUG[school.slug]
      : [];
    const domainIds = new Set(domainQs.map(q => q.id));
    // Include relevant SKD 406/2026 baseline questions (shared read-only, progress isolated per school!)
    const skdQs = staticArr.filter(q =>
      !domainIds.has(q.id)
      && (q.subtes === "TWK" || q.subtes === "TIU" || q.subtes === "TKP")
      && (!Array.isArray(q.tracks) || q.tracks.includes("STAN") || q.tracks.includes("CPNS"))
    ).slice(0, 60);
    // Domain-specific HOTS questions appear FIRST so learners immediately see school-specific material!
    const combined = [...domainQs, ...skdQs].map(shuffleFn);
    kedPools[school.modeKey] = combined;
    return combined;
  }

  function getSchoolPool(school) {
    if (!school) return [];
    if (school.modeKey === "STAN" && typeof app !== "undefined" && app) return app.stanPool || [];
    if (!kedPools[school.modeKey] || !kedPools[school.modeKey].length) {
      return buildSchoolPool(school);
    }
    return kedPools[school.modeKey];
  }

  function ensureOverlay() {
    let ov = document.getElementById("abbV18OverlayView");
    if (!ov) {
      ov = document.createElement("section");
      ov.id = "abbV18OverlayView";
      ov.className = "view-panel";
      document.querySelector("main")?.appendChild(ov);
    }
    return ov;
  }

  function syncModeBadge(school) {
    if (typeof document === "undefined") return;
    const badge = document.getElementById("activeModeBadge");
    const sub = document.getElementById("activeModeSubtitle");
    if (!badge) return;
    if (!school) {
      badge.textContent = "Pilih Jalur Belajar";
      badge.style.background = "";
      badge.style.color = "";
      if (sub) sub.textContent = "Platform Belajar Mandiri 100% Gratis & Offline — SD, SMP, SMA, SNBT, SSCASN & 8 Kedinasan";
      return;
    }
    badge.textContent = `${school.icon} ${school.shortName}`;
    badge.style.background = school.accent;
    badge.style.color = "#fff";
    if (sub) sub.textContent = `${school.fullName} — ${school.instansi} (${school.modeSubtitle})`;
  }

  function copyLinkBtn(path) {
    return `<button type="button" class="btn btn-sm no-print" onclick="AbbRouter && AbbRouter.copyCurrentLink('${path}')">🔗 Salin Tautan</button>`;
  }

  // Track mini-tryout state & library filter state
  const uiState = {
    libCat: {},
    libQuery: {},
    pretest: null,
    miniTryout: null
  };

  /* === SECTION 1: DASHBOARD === */
  function renderDashboardHtml(school) {
    const pool = getSchoolPool(school);
    const prog = loadSchoolProgress(school);
    const ansCount = Object.keys(prog.answers || {}).length;
    const libCount = (global.getKedinasanLibrary ? global.getKedinasanLibrary(school.slug).length : 0);
    const domainQs = (global.KEDINASAN_QUESTIONS_BY_SLUG && global.KEDINASAN_QUESTIONS_BY_SLUG[school.slug]) || [];
    const domainCount = school.modeKey === "STAN"
      ? pool.filter(q => q.subtes === "TPA" || q.subtes === "TBI").length
      : domainQs.length;
    const skdCount = Math.max(0, pool.length - domainCount);
    const readMap = readJson(LS_READ_PREFIX + school.slug, {});
    const readCnt = Object.values(readMap).filter(Boolean).length;
    const pct = pool.length ? Math.min(100, Math.round((ansCount / pool.length) * 100)) : 0;

    return `
      <div class="ked-hero-banner" style="background:${school.gradient};">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div>
            <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;border:1px solid rgba(255,255,255,0.35);">TERISOLASI PENUH • KEPMENPAN-RB 406/2026</span>
            <h2 style="margin:8px 0 4px;color:#fff;">${school.icon} ${esc(school.modeTitle)}</h2>
            <p style="margin:0;font-size:0.88rem;opacity:0.94;"><strong>${esc(school.fullName)}</strong> — ${esc(school.instansi)}<br/>Progres tersimpan eksklusif di <code>${esc(school.storageKey)}</code> • Fokus: ${esc(school.fokus)}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <a class="btn btn-sm" style="background:#fff;color:${school.accent};border:none;text-decoration:none;font-weight:700;" href="${esc(school.portalUrl)}" target="_blank" rel="noopener noreferrer">🌐 Portal Resmi</a>
            <a class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.4);text-decoration:none;" href="${esc(school.dikdinUrl)}" target="_blank" rel="noopener noreferrer">📋 DIKDIN BKN</a>
          </div>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:14px;">
        <div class="stat-box"><div class="label">Total Bank Soal</div><div class="val">${pool.length}</div><small style="color:var(--text-muted);">${domainCount} khusus + ${skdCount} SKD</small></div>
        <div class="stat-box"><div class="label">Perpustakaan Resmi</div><div class="val" style="color:${school.accent};">${libCount}</div><small style="color:var(--text-muted);">Buku, E-Book &amp; UU</small></div>
        <div class="stat-box"><div class="label">Materi Khusus</div><div class="val">${readCnt} / ${school.modules.length}</div><small style="color:var(--text-muted);">Modul terbaca</small></div>
        <div class="stat-box"><div class="label">Progres Soal</div><div class="val">${ansCount} (${pct}%)</div><small style="color:var(--text-muted);">${(prog.history || []).length} riwayat TO</small></div>
      </div>

      <h4 style="margin:12px 0 8px;">🗺️ Peta Jalan Belajar 4 Langkah — ${esc(school.shortName)}</h4>
      <div class="roadmap-grid">
        <div class="roadmap-step" onclick="AbbKedinasanUI.open('${school.slug}','pretest')">
          <span class="step-num" style="background:${school.accent};">1</span><strong style="display:block;font-size:0.88rem;">Pre-Test Diagnostik</strong>
          <small style="color:var(--text-muted);">10 soal cepat (SKD + khusus ${esc(school.shortName)}).</small>
        </div>
        <div class="roadmap-step" onclick="AbbKedinasanUI.open('${school.slug}','materi')">
          <span class="step-num" style="background:${school.accent};">2</span><strong style="display:block;font-size:0.88rem;">${school.modules.length} Modul Materi</strong>
          <small style="color:var(--text-muted);">Ringkasan konsep, rumus &amp; pasal kunci.</small>
        </div>
        <div class="roadmap-step" onclick="AbbKedinasanUI.open('${school.slug}','buku')">
          <span class="step-num" style="background:${school.accent};">3</span><strong style="display:block;font-size:0.88rem;">Perpustakaan (${libCount} Buku)</strong>
          <small style="color:var(--text-muted);">E-Book OER, standar intl &amp; UU primer.</small>
        </div>
        <div class="roadmap-step" onclick="AbbKedinasanUI.open('${school.slug}','soal')">
          <span class="step-num" style="background:${school.accent};">4</span><strong style="display:block;font-size:0.88rem;">Latihan &amp; Try-Out CAT</strong>
          <small style="color:var(--text-muted);">Mode Belajar 5 Lapis &amp; CAT 406/2026.</small>
        </div>
      </div>

      <div class="card" style="margin-top:14px;background:var(--surface-alt);padding:14px;">
        <h4 style="margin:0 0 8px;">📌 Alur Tahapan Seleksi Resmi — ${esc(school.shortName)}</h4>
        <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.65;">
          ${school.stages.map(s => `<li>${esc(s)}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">
        <button type="button" class="btn btn-primary btn-sm" style="background:${school.accent};border-color:${school.accent};" onclick="AbbKedinasanUI.open('${school.slug}','soal')">💡 Mulai Latihan Soal ${esc(school.shortName)}</button>
        <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI.open('${school.slug}','tryout')">⏱️ Try-Out CAT 406/2026</button>
        <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI.open('${school.slug}','berkas')">📋 Checklist Berkas &amp; Samapta</button>
        <button type="button" class="btn btn-sm" onclick="app.navigateRoute('/kedinasan')">📊 Bandingkan 8 Kedinasan</button>
      </div>`;
  }

  /* === SECTION 2: PRE-TEST DIAGNOSTIK === */
  function renderPretestHtml(school) {
    const pool = getSchoolPool(school);
    const domainQs = (global.KEDINASAN_QUESTIONS_BY_SLUG && global.KEDINASAN_QUESTIONS_BY_SLUG[school.slug]) || [];
    if (!uiState.pretest || uiState.pretest.slug !== school.slug) {
      const pickDomain = domainQs.slice(0, 4);
      const pickSkd = pool.filter(q => !pickDomain.some(d => d.id === q.id)).slice(0, 6);
      uiState.pretest = { slug: school.slug, items: [...pickDomain, ...pickSkd], answers: {}, submitted: false };
    }
    const st = uiState.pretest;
    const letters = ["A", "B", "C", "D", "E"];
    let resultHtml = "";
    if (st.submitted) {
      let ok = 0;
      const weak = {};
      st.items.forEach((q, idx) => {
        const picked = st.answers[idx];
        const isOk = picked === q.kunci;
        if (isOk) ok++;
        else weak[q.subtes || "SKD"] = (weak[q.subtes || "SKD"] || 0) + 1;
      });
      const weakKeys = Object.keys(weak).sort((a, b) => weak[b] - weak[a]);
      resultHtml = `
        <div class="stat-box" style="margin-bottom:14px;border-left:4px solid ${school.accent};">
          <div style="font-size:1.05rem;font-weight:800;">Skor Pre-Test ${esc(school.shortName)}: ${ok} / ${st.items.length} (${Math.round((ok / st.items.length) * 100)}%)</div>
          <div style="font-size:0.86rem;margin-top:4px;color:var(--text-muted);">
            ${weakKeys.length ? `Topik prioritas untuk dipelajari lebih dulu: <strong>${weakKeys.join(", ")}</strong>.` : "Luar biasa! Seluruh soal diagnostik terjawab benar."}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="btn btn-primary btn-sm" style="background:${school.accent};border-color:${school.accent};" onclick="AbbKedinasanUI.open('${school.slug}','materi')">📚 Buka Materi Prioritas</button>
            <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI.resetPretest('${school.slug}')">🔄 Ulangi Pre-Test</button>
          </div>
        </div>`;
    }

    return `
      <h2 style="margin-top:0;">🩺 Pre-Test Diagnostik — ${esc(school.shortName)}</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">10 soal cepat (4 soal domain khusus ${esc(school.shortName)} + 6 soal SKD 406/2026) untuk memetakan kekuatan awal Anda.</p>
      ${resultHtml}
      ${st.items.map((q, idx) => `
        <div class="abb-exp5-layer" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
            <strong>${idx + 1}. <span class="badge" style="background:${school.badgeBg};color:${school.badgeFg};">${esc(q.subtes)}</span></strong>
            <small style="color:var(--text-muted);">${esc(q.materi || "")}</small>
          </div>
          <div style="font-size:0.9rem;margin-bottom:8px;">${esc(q.soal)}</div>
          <div style="display:grid;gap:6px;">
            ${(q.opsi || []).map((op, oi) => {
              const sel = st.answers[idx] === oi;
              let sty = "";
              if (st.submitted) {
                if (oi === q.kunci) sty = "background:#dcfce7;border-color:#16a34a;color:#14532d;font-weight:700;";
                else if (sel) sty = "background:#fee2e2;border-color:#dc2626;color:#7f1d1d;";
              } else if (sel) {
                sty = `background:${school.badgeBg};border-color:${school.accent};font-weight:700;`;
              }
              return `<button type="button" class="btn btn-sm" style="justify-content:flex-start;text-align:left;white-space:normal;${sty}" onclick="AbbKedinasanUI.pickPretest('${school.slug}',${idx},${oi})"><strong>${letters[oi]}.</strong> ${esc(op)}</button>`;
            }).join("")}
          </div>
          ${st.submitted ? `<div style="margin-top:6px;font-size:0.83rem;color:var(--text-muted);"><strong>Pembahasan:</strong> ${esc(q.bahas || q.pembahasan || "")}</div>` : ""}
        </div>`).join("")}
      ${!st.submitted ? `<button type="button" class="btn btn-primary" style="background:${school.accent};border-color:${school.accent};" onclick="AbbKedinasanUI.submitPretest('${school.slug}')">✅ Selesai &amp; Lihat Diagnosis</button>` : ""}`;
  }

  /* === SECTION 3: 8 MODUL MATERI KHUSUS === */
  function renderMateriHtml(school, keyword) {
    const readMap = readJson(LS_READ_PREFIX + school.slug, {});
    const kw = String(keyword || "").toLowerCase().trim();
    const list = school.modules.filter(m => !kw || (m.title + " " + m.summary + " " + m.points.join(" ")).toLowerCase().includes(kw));
    const readCnt = Object.values(readMap).filter(Boolean).length;

    return `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
        <div>
          <h2 style="margin:0;">📚 Materi Khusus ${esc(school.shortName)} (${school.modules.length} Modul Offline)</h2>
          <small style="color:var(--text-muted);">Terbaca: <strong>${readCnt} / ${school.modules.length}</strong> modul • Disimpan lokal di perangkat Anda.</small>
        </div>
        <input type="search" class="home-search-input" style="max-width:280px;" placeholder="🔍 Cari topik materi..." value="${esc(keyword || "")}" oninput="AbbKedinasanUI.filterMateri('${school.slug}',this.value)" />
      </div>
      <div class="ked-modules-list">
        ${list.map((m, i) => {
          const isRead = !!readMap[m.id];
          return `
            <details class="ked-module-item ${isRead ? "is-read" : ""}" ${i === 0 ? "open" : ""}>
              <summary>
                <span class="ked-mod-num" style="background:${isRead ? "#16a34a" : school.accent};">${isRead ? "✓" : i + 1}</span>
                <span style="flex:1;font-weight:700;">${esc(m.title)}</span>
                <span class="badge" style="background:var(--surface-alt);font-size:0.68rem;">${(m.refs || []).length} Ref</span>
              </summary>
              <div class="ked-module-body">
                <p style="margin:0 0 8px;font-size:0.89rem;">${esc(m.summary)}</p>
                <ul style="margin:0 0 10px;padding-left:18px;font-size:0.86rem;line-height:1.65;">
                  ${m.points.map(pt => `<li>${esc(pt)}</li>`).join("")}
                </ul>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--border);">
                  <div style="display:flex;flex-wrap:wrap;gap:4px;">
                    ${(m.refs || []).map(no => `<button type="button" class="badge" style="border:none;cursor:pointer;background:#e0e7ff;color:#1e3a8a;" onclick="app.copyIeeeRef && app.copyIeeeRef(${no})">IEEE [${no}]</button>`).join("")}
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm" style="background:${school.accent};border-color:${school.accent};" onclick="app.startSubtesDrill && app.startSubtesDrill('${school.modeKey}','${(school.domainSubtes && school.domainSubtes[i % school.domainSubtes.length]) || "ALL"}',{label:'${esc(school.shortName)} — Modul ${i + 1}'})">📝 Latih Soal Terkait</button>
                    <button type="button" class="btn btn-sm ${isRead ? "btn-success" : ""}" onclick="AbbKedinasanUI.toggleRead('${school.slug}','${m.id}')">${isRead ? "✅ Sudah Dibaca" : "☑️ Tandai Sudah Dibaca"}</button>
                  </div>
                </div>
              </div>
            </details>`;
        }).join("")}
      </div>`;
  }

  /* === SECTION 4: PERPUSTAKAAN 42–49 BUKU === */
  function renderBukuHtml(school) {
    const cf = uiState.libCat[school.slug] || "ALL";
    const kw = uiState.libQuery[school.slug] || "";
    const libHtml = global.renderKedinasanLibraryHtml
      ? global.renderKedinasanLibraryHtml(school.slug, cf, kw, school.accent)
      : `<div class="stat-box">Katalog buku sedang dimuat...</div>`;
    return `
      <h2 style="margin-top:0;">📖 Perpustakaan Resmi &amp; Mega-Katalog ${esc(school.shortName)}</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Koleksi buku teks, e-book OER legal (CC BY), modul resmi instansi, standar internasional, dan regulasi primer JDIH BPK RI berformat sitasi <strong>IEEE</strong>.</p>
      <div id="kedLibContainer_${school.slug}">${libHtml}</div>`;
  }

  /* === SECTION 6: TRY-OUT (SKD 406/2026 & MINI KHUSUS) === */
  function renderTryoutHtml(school) {
    const prog = loadSchoolProgress(school);
    const domainQs = (global.KEDINASAN_QUESTIONS_BY_SLUG && global.KEDINASAN_QUESTIONS_BY_SLUG[school.slug]) || [];
    const mini = uiState.miniTryout && uiState.miniTryout.slug === school.slug ? uiState.miniTryout : null;
    const letters = ["A", "B", "C", "D", "E"];

    let miniHtml = "";
    if (mini) {
      let scoreHtml = "";
      if (mini.submitted) {
        let ok = 0;
        mini.items.forEach((q, i) => { if (mini.answers[i] === q.kunci) ok++; });
        const pct = Math.round((ok / mini.items.length) * 100);
        scoreHtml = `<div class="stat-box" style="margin-bottom:12px;border-left:4px solid ${pct >= 70 ? "#16a34a" : "#d97706"};"><strong>Hasil Simulasi Khusus ${esc(school.shortName)}: ${ok}/${mini.items.length} (${pct}%)</strong> — Riwayat telah disimpan ke <code>${esc(school.storageKey)}</code>.</div>`;
      }
      miniHtml = `
        <div class="card" style="margin-top:14px;border:2px solid ${school.accent};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <h4 style="margin:0;">⚡ Simulasi Mini Subtes Khusus ${esc(school.shortName)} (${mini.items.length} Soal)</h4>
            <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI.closeMiniTryout('${school.slug}')">✖ Tutup</button>
          </div>
          ${scoreHtml}
          ${mini.items.map((q, idx) => `
            <div class="abb-exp5-layer" style="margin-bottom:8px;">
              <div style="font-size:0.89rem;margin-bottom:6px;"><strong>${idx + 1}.</strong> <span class="badge">${esc(q.subtes)}</span> ${esc(q.soal)}</div>
              <div style="display:grid;gap:5px;">
                ${(q.opsi || []).map((op, oi) => {
                  const sel = mini.answers[idx] === oi;
                  let sty = "";
                  if (mini.submitted) {
                    if (oi === q.kunci) sty = "background:#dcfce7;border-color:#16a34a;color:#14532d;font-weight:700;";
                    else if (sel) sty = "background:#fee2e2;border-color:#dc2626;color:#7f1d1d;";
                  } else if (sel) sty = `background:${school.badgeBg};border-color:${school.accent};font-weight:700;`;
                  return `<button type="button" class="btn btn-sm" style="justify-content:flex-start;text-align:left;white-space:normal;${sty}" onclick="AbbKedinasanUI.pickMini('${school.slug}',${idx},${oi})"><strong>${letters[oi]}.</strong> ${esc(op)}</button>`;
                }).join("")}
              </div>
              ${mini.submitted ? `<div style="margin-top:5px;font-size:0.82rem;color:var(--text-muted);"><strong>Pembahasan:</strong> ${esc(q.bahas || q.pembahasan || "")}</div>` : ""}
            </div>`).join("")}
          ${!mini.submitted ? `<button type="button" class="btn btn-primary" style="background:${school.accent};border-color:${school.accent};" onclick="AbbKedinasanUI.submitMini('${school.slug}')">✅ Kumpulkan &amp; Nilai</button>` : ""}
        </div>`;
    }

    const hist = (prog.history || []).slice().reverse().slice(0, 8);
    return `
      <h2 style="margin-top:0;">⏱️ Try-Out CAT 406/2026 &amp; Mini Akademik — ${esc(school.shortName)}</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Seluruh riwayat nilai tersimpan terpisah khusus untuk <strong>${esc(school.shortName)}</strong> (<code>${esc(school.storageKey)}</code>).</p>
      <div class="grid-2" style="margin-top:12px;">
        <div class="abb-exp5-layer">
          <h4 style="margin:0 0 6px;">🖥️ Simulasi CAT SKD BKN (KepmenPAN-RB 406/2026)</h4>
          <p style="font-size:0.85rem;color:var(--text-muted);margin:0 0 10px;">110 soal / 100 menit • Ambang Batas Reguler: <strong>TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 156</strong> • Afirmasi: Total ≥ 281 &amp; TIU ≥ 55.</p>
          <button type="button" class="btn btn-primary btn-sm" style="background:${school.accent};border-color:${school.accent};" onclick="AbbKedinasanUI.launchCat('${school.slug}')">🚀 Mulai CAT SKD ${esc(school.shortName)}</button>
        </div>
        <div class="abb-exp5-layer">
          <h4 style="margin:0 0 6px;">🎯 Simulasi Mini Subtes Khusus ${esc(school.shortName)}</h4>
          <p style="font-size:0.85rem;color:var(--text-muted);margin:0 0 10px;">${school.modeKey === "STAN" ? "Latihan terarah TPA & TBI Seleksi Lanjutan I PKN STAN." : `${domainQs.length} soal HOTS eksklusif domain ${esc(school.shortName)} lengkap pembahasan 5 lapis.`}</p>
          ${school.modeKey === "STAN"
            ? `<button type="button" class="btn btn-primary btn-sm" style="background:${school.accent};border-color:${school.accent};" onclick="app.navigateRoute('/pkn-stan/soal-skd')">🚀 Buka Soal TPA/TBI STAN</button>`
            : `<button type="button" class="btn btn-primary btn-sm" style="background:${school.accent};border-color:${school.accent};" onclick="AbbKedinasanUI.startMini('${school.slug}')">⚡ Mulai Mini Subtes (${domainQs.length} Soal)</button>`}
        </div>
      </div>
      ${miniHtml}
      <div class="card" style="margin-top:14px;background:var(--surface-alt);padding:14px;">
        <h4 style="margin:0 0 8px;">📈 Riwayat Try-Out ${esc(school.shortName)} (${hist.length})</h4>
        ${hist.length ? hist.map(h => `<div style="font-size:0.85rem;padding:6px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span><strong>${esc(h.label || h.mode || "Try-Out")}</strong> • ${esc(h.date || "")}</span><span>Skor: <strong>${h.score != null ? h.score : (h.total != null ? h.total : "-")}</strong></span></div>`).join("") : `<div style="font-size:0.84rem;color:var(--text-muted);">Belum ada riwayat Try-Out untuk ${esc(school.shortName)}.</div>`}
      </div>`;
  }

  /* === SECTION 7: CHECKLIST BERKAS & SAMAPTA === */
  function renderBerkasHtml(school) {
    const saved = readJson(LS_CHECK_PREFIX + school.slug, {});
    const doneCnt = school.checklist.filter((_, i) => !!saved[i]).length;
    return `
      <h2 style="margin-top:0;">📋 Checklist Berkas, Kesehatan &amp; Samapta — ${esc(school.shortName)}</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Tercapai: <strong>${doneCnt} / ${school.checklist.length}</strong> item • Tersimpan otomatis di browser Anda.</p>
      <div class="bar-track" style="margin-bottom:14px;"><div class="bar-fill" style="width:${Math.round((doneCnt / Math.max(1, school.checklist.length)) * 100)}%;background:${school.accent};"></div></div>
      <div style="display:grid;gap:8px;margin-bottom:16px;">
        ${school.checklist.map((item, idx) => `
          <label class="abb-exp5-layer" style="display:flex;align-items:center;gap:10px;cursor:pointer;">
            <input type="checkbox" ${saved[idx] ? "checked" : ""} onchange="AbbKedinasanUI.toggleCheck('${school.slug}',${idx},this.checked)" />
            <span style="font-size:0.9rem;${saved[idx] ? "text-decoration:line-through;opacity:0.7;" : ""}">${esc(item)}</span>
          </label>`).join("")}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn btn-primary btn-sm" style="background:${school.accent};border-color:${school.accent};" onclick="app.navigateRoute('/pkn-stan/lanjutan')">🧠 Kalkulator Samapta, Kraepelin &amp; Wawancara STAR</button>
        <a class="btn btn-sm" style="text-decoration:none;" href="${esc(school.portalUrl)}" target="_blank" rel="noopener noreferrer">🌐 Cek Syarat Resmi ${esc(school.shortName)}</a>
      </div>`;
  }

  /* === MAIN SHELL RENDERER === */
  function openWorkspace(slug, section, fromRouter) {
    const school = getSchool(slug);
    if (!school) return;
    const sec = section || "dashboard";
    if (sec === "soal") {
      if (!fromRouter && global.AbbRouter) global.AbbRouter.navigate(`${school.route}/soal`, { skipAction: true });
      app.closeWorkspaceOverlay();
      if (school.modeKey === "STAN") {
        app.selectMode("STAN", "belajar");
      } else {
        app.selectMode(school.modeKey, "belajar");
      }
      syncModeBadge(school);
      return;
    }
    const path = sec === "dashboard" ? school.route : `${school.route}/${sec}`;
    if (!fromRouter && global.AbbRouter) global.AbbRouter.navigate(path, { skipAction: true });

    let content = "";
    if (sec === "pretest") content = renderPretestHtml(school);
    else if (sec === "materi") content = renderMateriHtml(school, "");
    else if (sec === "buku") content = renderBukuHtml(school);
    else if (sec === "tryout") content = renderTryoutHtml(school);
    else if (sec === "berkas") content = renderBerkasHtml(school);
    else content = renderDashboardHtml(school);

    const navItems = [
      ["dashboard", `🏠 Dashboard ${school.shortName}`],
      ["pretest", "🩺 Pre-Test Diagnostik"],
      ["materi", `📚 Materi Khusus (${school.modules.length})`],
      ["buku", `📖 Perpustakaan Resmi (${(global.getKedinasanLibrary ? global.getKedinasanLibrary(school.slug).length : 0)})`],
      ["soal", "💡 Mode Belajar Soal"],
      ["tryout", "⏱️ Try-Out CAT & Mini"],
      ["berkas", "📋 Checklist Berkas & Samapta"]
    ];

    const html = `
      <div class="card">
        <div class="abb-ws-breadcrumb">
          <div>
            <a href="/" onclick="event.preventDefault();app.goHome()">Beranda</a> &rsaquo;
            <a href="/kedinasan" onclick="event.preventDefault();app.navigateRoute('/kedinasan')">Jalur Kedinasan</a> &rsaquo;
            <strong>${school.icon} ${esc(school.shortName)}</strong>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${copyLinkBtn(path)}
            <button type="button" class="btn btn-sm" onclick="app.goHome()">← Beranda</button>
          </div>
        </div>
        <div class="abb-ws-shell">
          <aside class="abb-ws-sidebar" style="border-top:4px solid ${school.accent};">
            <div style="font-size:0.78rem;font-weight:800;color:${school.accent};margin-bottom:6px;padding:0 6px;">${school.icon} ${esc(school.modeTitle)}</div>
            ${navItems.map(([k, lbl]) => `
              <button type="button" class="abb-ws-nav-btn ${sec === k ? "active" : ""}" style="${sec === k ? `background:${school.accent};color:#fff;border-color:${school.accent};` : ""}" onclick="AbbKedinasanUI.open('${school.slug}','${k}')">${lbl}</button>`).join("")}
            <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
            <button type="button" class="abb-ws-nav-btn" onclick="app.navigateRoute('/cheatsheet/${school.slug}')">📄 Cheat Sheet H-1</button>
            <button type="button" class="abb-ws-nav-btn" onclick="app.navigateRoute('/studio')">✍️ Tambah Soal</button>
            <button type="button" class="abb-ws-nav-btn" onclick="app.navigateRoute('/kedinasan')">📊 Bandingkan 8 Kedinasan</button>
            <button type="button" class="abb-ws-nav-btn" onclick="app.navigateRoute('/cpns')">🛡️ Pindah ke CPNS</button>
          </aside>
          <div class="abb-ws-main">${content}</div>
        </div>
      </div>`;

    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    const wsNav = document.getElementById("workspaceNav");
    if (wsNav) wsNav.style.display = "none";
    const bc = document.getElementById("globalBreadcrumb");
    if (bc) { bc.classList.remove("show"); bc.innerHTML = ""; }
    const hBtn = document.getElementById("homeSwitchBtn");
    if (hBtn) hBtn.style.display = "inline-flex";
    const ov = ensureOverlay();
    ov.innerHTML = html;
    ov.classList.add("active");
    syncModeBadge(school);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* === PUBLIC UI HELPERS === */
  global.AbbKedinasanUI = {
    open: openWorkspace,
    getSchoolProgress: loadSchoolProgress,
    getSchoolPool,
    filterLibrary(slug, cat, kw) {
      const school = getSchool(slug);
      if (!school) return;
      uiState.libCat[slug] = cat || "ALL";
      if (typeof kw === "string") uiState.libQuery[slug] = kw;
      const box = document.getElementById("kedLibContainer_" + slug);
      if (box && global.renderKedinasanLibraryHtml) {
        box.innerHTML = global.renderKedinasanLibraryHtml(slug, uiState.libCat[slug], uiState.libQuery[slug] || "", school.accent);
        const inp = document.getElementById("kedLibSearch_" + slug);
        if (inp && typeof kw === "string") {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      }
    },
    filterMateri(slug, kw) {
      const school = getSchool(slug);
      if (!school) return;
      const main = document.querySelector("#abbV18OverlayView .abb-ws-main");
      if (main) {
        main.innerHTML = renderMateriHtml(school, kw);
      }
    },
    toggleRead(slug, modId) {
      const key = LS_READ_PREFIX + slug;
      const map = readJson(key, {});
      map[modId] = !map[modId];
      writeJson(key, map);
      openWorkspace(slug, "materi", true);
    },
    toggleCheck(slug, idx, checked) {
      const key = LS_CHECK_PREFIX + slug;
      const map = readJson(key, {});
      map[idx] = !!checked;
      writeJson(key, map);
      openWorkspace(slug, "berkas", true);
    },
    pickPretest(slug, qIdx, optIdx) {
      if (!uiState.pretest || uiState.pretest.slug !== slug || uiState.pretest.submitted) return;
      uiState.pretest.answers[qIdx] = optIdx;
      openWorkspace(slug, "pretest", true);
    },
    submitPretest(slug) {
      if (!uiState.pretest || uiState.pretest.slug !== slug) return;
      uiState.pretest.submitted = true;
      openWorkspace(slug, "pretest", true);
    },
    resetPretest(slug) {
      uiState.pretest = null;
      openWorkspace(slug, "pretest", true);
    },
    launchCat(slug) {
      const school = getSchool(slug);
      if (!school) return;
      app.closeWorkspaceOverlay();
      app.selectMode(school.modeKey, "tryout");
      syncModeBadge(school);
    },
    startMini(slug) {
      const school = getSchool(slug);
      if (!school) return;
      const domainQs = ((global.KEDINASAN_QUESTIONS_BY_SLUG && global.KEDINASAN_QUESTIONS_BY_SLUG[slug]) || [])
        .map(q => (app && app.shuffleQuestionOptions) ? app.shuffleQuestionOptions(q) : q);
      uiState.miniTryout = { slug, items: domainQs, answers: {}, submitted: false };
      openWorkspace(slug, "tryout", true);
    },
    pickMini(slug, qIdx, optIdx) {
      if (!uiState.miniTryout || uiState.miniTryout.slug !== slug || uiState.miniTryout.submitted) return;
      uiState.miniTryout.answers[qIdx] = optIdx;
      openWorkspace(slug, "tryout", true);
    },
    submitMini(slug) {
      const school = getSchool(slug);
      const st = uiState.miniTryout;
      if (!school || !st || st.slug !== slug) return;
      st.submitted = true;
      let ok = 0;
      st.items.forEach((q, i) => { if (st.answers[i] === q.kunci) ok++; });
      const prog = loadSchoolProgress(school);
      prog.history = prog.history || [];
      prog.history.push({
        label: `Mini Subtes ${school.shortName}`,
        date: new Date().toLocaleString("id-ID"),
        score: `${ok}/${st.items.length} (${Math.round((ok / st.items.length) * 100)}%)`,
        total: ok
      });
      saveSchoolProgress(school);
      openWorkspace(slug, "tryout", true);
    },
    closeMiniTryout(slug) {
      uiState.miniTryout = null;
      openWorkspace(slug, "tryout", true);
    },
    renderHomeKedinasanGrid() {
      const host = document.getElementById("homeKedinasanModesGrid");
      if (!host) return;
      const schools = getSchools();
      const pinned = (() => {
        try { return JSON.parse(localStorage.getItem("abb_pinned_modes_v19") || "[]"); }
        catch (_) { return []; }
      })();
      host.innerHTML = schools.map(s => {
        const prog = loadSchoolProgress(s);
        const pool = getSchoolPool(s);
        const ans = Object.keys(prog.answers || {}).length;
        const tot = pool.length || 1;
        const pct = Math.min(100, Math.round((ans / tot) * 100));
        const libCnt = global.getKedinasanLibrary ? global.getKedinasanLibrary(s.slug).length : 40;
        const isPinned = Array.isArray(pinned) && pinned.includes(s.modeKey);
        const keywords = `${s.shortName} ${s.fullName} ${s.instansi} ${s.fokus} kedinasan ${s.slug}`.toLowerCase();
        return `
          <div class="mode-card ked-mode-card" data-mode-key="${s.modeKey}" data-subcat="kedinasan" data-keywords="${esc(keywords)}" style="border-top:4px solid ${s.accent};">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="badge" style="background:${s.badgeBg};color:${s.badgeFg};font-size:0.7rem;">${esc(s.route)}</span>
                <button type="button" class="pin-toggle-btn no-print ${isPinned ? "pinned" : ""}" data-pin-mode="${s.modeKey}" onclick="app.togglePinMode && app.togglePinMode('${s.modeKey}')">${isPinned ? "📌 Disematkan" : "📌 Sematkan"}</button>
              </div>
              <h3 style="margin:8px 0 3px;font-size:1.05rem;">${s.icon} ${esc(s.modeTitle)}</h3>
              <div style="font-size:0.76rem;font-weight:700;color:${s.accent};margin-bottom:5px;">${esc(s.instansi)} &bull; ${esc(s.modeSubtitle)}</div>
              <p style="margin:0;font-size:0.8rem;color:var(--text-muted);">${s.modules.length} Modul &bull; <strong>${libCnt} Buku/UU IEEE</strong> &bull; ${tot} Soal</p>
              <div style="margin-top:8px;background:var(--surface-alt);border:1px solid var(--border);border-radius:8px;padding:7px 10px;">
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;font-weight:600;">
                  <span>Progres ${esc(s.shortName)}</span>
                  <span id="homeKedLabel_${s.slug}">${ans} / ${tot} (${pct}%)</span>
                </div>
                <div class="bar-track"><div id="homeKedBar_${s.slug}" class="bar-fill" style="width:${pct}%;background:${s.accent};"></div></div>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              <button type="button" class="btn btn-primary btn-sm" style="flex:1;justify-content:center;background:${s.accent};border-color:${s.accent};" onclick="app.navigateRoute('${s.route}')">🚀 Dashboard</button>
              <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI.open('${s.slug}','buku')">📖 ${libCnt} Buku</button>
              <button type="button" class="btn btn-sm" onclick="AbbKedinasanUI.open('${s.slug}','soal')">💡 Soal</button>
            </div>
          </div>`;
      }).join("");
    },
    filterSscasnSubTab(sub) {
      const target = sub || "ALL";
      document.querySelectorAll(".sscasn-sub-pill").forEach(b => b.classList.toggle("active", b.dataset.sub === target));
      document.querySelectorAll("[data-sscasn-sub]").forEach(el => {
        el.style.display = (target === "ALL" || el.dataset.sscasnSub === target) ? "" : "none";
      });
    }
  };

  /* === EXTEND GLOBAL `app` OBJECT CLEANLY === */
  if (typeof app !== "undefined" && app) {
    const _origLoadStorage = app.loadStorage ? app.loadStorage.bind(app) : null;
    const _origSaveModeProgress = app.saveModeProgress ? app.saveModeProgress.bind(app) : null;
    const _origSaveCurrentProgress = app.saveCurrentProgress ? app.saveCurrentProgress.bind(app) : null;
    const _origGetCurrentProgress = app.getCurrentProgress ? app.getCurrentProgress.bind(app) : null;
    const _origGetCurrentPool = app.getCurrentPool ? app.getCurrentPool.bind(app) : null;
    const _origSelectMode = app.selectMode ? app.selectMode.bind(app) : null;
    const _origReturnToDash = app.returnToActiveDashboard ? app.returnToActiveDashboard.bind(app) : null;
    const _origUpdateHomeCards = app.updateHomeCards ? app.updateHomeCards.bind(app) : null;
    const _origResetModeStorage = app.resetModeStorage ? app.resetModeStorage.bind(app) : null;
    const _origInitPools = app.initPools ? app.initPools.bind(app) : null;

    Object.assign(app, {
      initPools() {
        if (_origInitPools) _origInitPools();
        getSchools().forEach(s => {
          if (s.modeKey !== "STAN") buildSchoolPool(s);
        });
      },
      loadStorage() {
        if (_origLoadStorage) _origLoadStorage();
        getSchools().forEach(s => {
          if (s.modeKey !== "STAN") loadSchoolProgress(s);
        });
      },
      saveModeProgress() {
        if (_origSaveModeProgress) _origSaveModeProgress();
        getSchools().forEach(s => {
          if (s.modeKey !== "STAN" && kedProgress[s.modeKey]) saveSchoolProgress(s);
        });
        if (global.AbbKedinasanUI) global.AbbKedinasanUI.renderHomeKedinasanGrid();
      },
      saveCurrentProgress(prog) {
        const s = getSchoolByMode(this.activeMode);
        if (s && s.modeKey !== "STAN") {
          if (prog) kedProgress[s.modeKey] = prog;
          saveSchoolProgress(s);
          this.updateHomeCards();
          return;
        }
        if (_origSaveCurrentProgress) _origSaveCurrentProgress(prog);
      },
      getCurrentProgress() {
        const s = getSchoolByMode(this.activeMode);
        if (s && s.modeKey !== "STAN") return loadSchoolProgress(s);
        return _origGetCurrentProgress ? _origGetCurrentProgress() : this.progressStan;
      },
      getCurrentPool() {
        const s = getSchoolByMode(this.activeMode);
        if (s && s.modeKey !== "STAN") return getSchoolPool(s);
        return _origGetCurrentPool ? _origGetCurrentPool() : this.stanPool;
      },
      selectMode(mode, initialTab) {
        const s = getSchoolByMode(mode);
        if (s && s.modeKey !== "STAN") {
          this.closeWorkspaceOverlay();
          this.activeMode = mode;
          // Ensure view-belajar or view-tryout works seamlessly using existing engine
          if (_origSelectMode) _origSelectMode(mode, initialTab);
          syncModeBadge(s);
          const backBtn = document.getElementById("wsBackToDashBtn");
          if (backBtn) {
            backBtn.style.display = "inline-flex";
            backBtn.textContent = `← Dashboard ${s.shortName}`;
          }
          return;
        }
        if (_origSelectMode) _origSelectMode(mode, initialTab);
        if (mode === "STAN") {
          const backBtn = document.getElementById("wsBackToDashBtn");
          if (backBtn) {
            backBtn.style.display = "inline-flex";
            backBtn.textContent = "← Dashboard PKN STAN";
          }
        }
      },
      returnToActiveDashboard() {
        const s = getSchoolByMode(this.activeMode);
        if (s) {
          openWorkspace(s.slug, "dashboard");
          return;
        }
        if (_origReturnToDash) _origReturnToDash();
      },
      updateHomeCards() {
        if (_origUpdateHomeCards) _origUpdateHomeCards();
        if (global.AbbKedinasanUI) global.AbbKedinasanUI.renderHomeKedinasanGrid();
      },
      resetModeStorage(mode) {
        const s = getSchoolByMode(mode);
        if (s && s.modeKey !== "STAN") {
          if (!confirm(`Yakin ingin menghapus seluruh progres & riwayat Try-Out untuk ${s.modeTitle}?`)) return;
          kedProgress[s.modeKey] = defaultProg();
          localStorage.removeItem(s.storageKey);
          this.updateHomeCards();
          if (this.showToast) this.showToast(`🗑️ Progres ${s.shortName} berhasil direset.`);
          return;
        }
        if (_origResetModeStorage) _origResetModeStorage(mode);
      },
      filterSscasnSubTab(sub) {
        global.AbbKedinasanUI.filterSscasnSubTab(sub);
      }
    });
  }

  // Render home grid immediately once DOM is ready
  if (typeof document !== "undefined") {
    const boot = () => {
      try { global.AbbKedinasanUI.renderHomeKedinasanGrid(); } catch (_) {}
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
