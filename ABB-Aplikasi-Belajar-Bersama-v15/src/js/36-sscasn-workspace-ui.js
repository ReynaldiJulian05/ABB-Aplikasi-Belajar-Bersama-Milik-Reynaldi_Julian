/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/36-sscasn-workspace-ui.js */
/* ============================================================================
   UI WORKSPACE TERPISAH (SSCASN CPNS vs SPMB PKN STAN), SUB-HALAMAN KATEGORI,
   PEMBAHASAN 5 LAPIS TAHAN-ACAK, PRE-TEST 15 MENIT, DIREKTORI SKB & KALKULATOR
   ============================================================================ */
(function initSscasnWorkspaceUi(global) {
  "use strict";

  function ensureOverlayContainer() {
    let el = document.getElementById("abbV18OverlayView");
    if (!el) {
      el = document.createElement("section");
      el.id = "abbV18OverlayView";
      el.className = "view-panel";
      const main = document.querySelector("main");
      if (main) main.appendChild(el);
    }
    return el;
  }

  function showOnlyOverlay(html) {
    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    const wsNav = document.getElementById("workspaceNav");
    if (wsNav) wsNav.style.display = "none";
    const bc = document.getElementById("globalBreadcrumb");
    if (bc) { bc.classList.remove("show"); bc.innerHTML = ""; }
    const hBtn = document.getElementById("homeSwitchBtn");
    if (hBtn) hBtn.style.display = "inline-flex";
    const el = ensureOverlayContainer();
    el.innerHTML = html;
    el.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function copyLinkBtn(path) {
    return `<button type="button" class="btn btn-sm no-print" onclick="AbbRouter && AbbRouter.copyCurrentLink('${path}')">🔗 Salin Tautan</button>`;
  }

  function renderCategorySekolah() {
    showOnlyOverlay(`
      <div class="card">
        <div class="abb-ws-breadcrumb">
          <div><a href="/" onclick="event.preventDefault();app.goHome()">Beranda</a> &rsaquo; <strong>Jalur Sekolah — Kurikulum Merdeka</strong></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${copyLinkBtn("/sekolah")}
            <button type="button" class="btn btn-sm" onclick="app.goHome()">← Beranda</button>
          </div>
        </div>
        <h2 style="margin:0 0 6px;">📚 Jalur Sekolah — Kurikulum Merdeka (SD, SMP, SMA &amp; UTBK-SNBT)</h2>
        <p style="margin:0 0 14px;color:var(--text-muted);font-size:0.9rem;">Pilih jenjang dan kelas belajarmu di bawah ini. Seluruh materi, LKS interaktif, Try-Out, dan 360 referensi resmi IEEE 100% gratis &amp; offline.</p>
        <div class="sekolah-3col">
          <div class="sekolah-col-card">
            <span class="badge" style="background:#fef3c7;color:#92400e;">FASE A, B &amp; C</span>
            <h3 style="margin:8px 0 4px;">🎒 SD (Kelas 1–6)</h3>
            <p style="font-size:0.83rem;color:var(--text-muted);margin:0;">Visual SVG, Audio TTS, LKS mini &amp; buku SIBI.</p>
            <div class="sekolah-grade-list">
              ${[1, 2, 3, 4, 5, 6].map(k => `<button type="button" class="btn btn-sm" onclick="app.navigateRoute('/sekolah/sd/kelas-${k}')">Kelas ${k}</button>`).join("")}
            </div>
          </div>
          <div class="sekolah-col-card">
            <span class="badge" style="background:#d1fae5;color:#065f46;">FASE D</span>
            <h3 style="margin:8px 0 4px;">📗 SMP (Kelas 7–9)</h3>
            <p style="font-size:0.83rem;color:var(--text-muted);margin:0;">6 mapel Kurikulum Merdeka + Buku Resmi SIBI.</p>
            <div class="sekolah-grade-list">
              ${[7, 8, 9].map(k => `<button type="button" class="btn btn-sm" onclick="app.navigateRoute('/sekolah/smp/kelas-${k}')">Kelas ${k}</button>`).join("")}
              <button type="button" class="btn btn-sm" style="background:#059669;color:#fff;border-color:#059669;" onclick="app.openSmpMode()">Semua SMP</button>
            </div>
          </div>
          <div class="sekolah-col-card">
            <span class="badge" style="background:#ede9fe;color:#5b21b6;">FASE E, F &amp; PTN</span>
            <h3 style="margin:8px 0 4px;">🎓 SMA (Kelas 10–12 + SNBT)</h3>
            <p style="font-size:0.83rem;color:var(--text-muted);margin:0;">11 mapel IPA/IPS/Bahasa + Buku SIBI &amp; UTBK-SNBT.</p>
            <div class="sekolah-grade-list">
              ${[10, 11, 12].map(k => `<button type="button" class="btn btn-sm" onclick="app.navigateRoute('/sekolah/sma/kelas-${k}')">Kelas ${k}</button>`).join("")}
              <button type="button" class="btn btn-primary btn-sm" style="background:#0891b2;border-color:#0891b2;" onclick="app.navigateRoute('/utbk-snbt')">UTBK-SNBT</button>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;">
          <button type="button" class="btn btn-warning btn-sm" onclick="app.navigateRoute('/sekolah/tka')">🧩 Mode TKA Pusmendik (SD/SMP/SMA)</button>
          <button type="button" class="btn btn-sm" onclick="app.openGuruFromContext ? app.openGuruFromContext('SD') : app.navigateRoute('/guru')">👩‍🏫 Mode Guru &amp; Cetak LKS</button>
          <button type="button" class="btn btn-sm" onclick="app.navigateRoute('/studio')">🎨 Authoring Studio</button>
        </div>
      </div>
    `);
  }

  function renderWorkspaceDashboard(track) {
    const isCpns = track === "CPNS";
    if (typeof app !== "undefined" && app && ((!app.cpnsPool || !app.cpnsPool.length) && typeof app.initPools === "function")) {
      try { app.initPools(); } catch (_) {}
    }
    const pool = (isCpns ? app.cpnsPool : app.stanPool) || [];
    const prog = (isCpns ? app.progressSscasn : app.progressStan) || { answers: {}, history: [] };
    const answered = Object.keys(prog.answers || {}).length;
    const twkCnt = pool.filter(q => q.subtes === "TWK").length;
    const tiuCnt = pool.filter(q => q.subtes === "TIU").length;
    const tkpCnt = pool.filter(q => q.subtes === "TKP").length;
    const baruCnt = pool.filter(q => q.isBaru2026).length;
    const tpaCnt = pool.filter(q => q.subtes === "TPA").length;
    const tbiCnt = pool.filter(q => q.subtes === "TBI").length;

    return `
      <div style="padding:14px 16px;border-radius:12px;background:${isCpns ? "linear-gradient(135deg,#991b1b,#dc2626)" : "linear-gradient(135deg,#0f172a,#1e3a8a)"};color:#fff;margin-bottom:14px;">
        <span class="badge" style="background:#f59e0b;color:#0f172a;">${isCpns ? "TERPISAH DARI PKN STAN • KEPMENPAN-RB 674/2026" : "TERPISAH DARI CPNS • KEPMENPAN-RB 406/2026"}</span>
        <h2 style="margin:8px 0 4px;">${isCpns ? "🛡️ Workspace SSCASN CPNS 2026" : "🏛️ Workspace SPMB PKN STAN 2026"}</h2>
        <p style="margin:0;font-size:0.87rem;opacity:0.95;">${isCpns
          ? "Ambang Batas Umum: <strong>TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 166</strong> • Progres tersimpan terpisah (<code>progress_sscasn</code>)."
          : "Ambang Batas Reguler &amp; Pembibitan: <strong>TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 156</strong> + Seleksi Lanjutan I (TPA &amp; TBI) (<code>progress_pknstan</code>)."}</p>
      </div>
      <div class="grid-4" style="margin-bottom:14px;">
        <div class="stat-box"><div class="label">Total Bank Soal</div><div class="val">${pool.length}</div></div>
        <div class="stat-box"><div class="label">TWK / TIU / TKP</div><div class="val" style="font-size:1.1rem;">${twkCnt} / ${tiuCnt} / ${tkpCnt}</div></div>
        <div class="stat-box"><div class="label">${isCpns ? "Soal BARU 2026" : "TPA / TBI STAN"}</div><div class="val" style="font-size:1.1rem;">${isCpns ? baruCnt : `${tpaCnt} / ${tbiCnt}`}</div></div>
        <div class="stat-box"><div class="label">Progres Terjawab</div><div class="val">${answered}</div></div>
      </div>
      <h4 style="margin:10px 0 6px;">🗺️ Peta Jalan Belajar 4 Langkah</h4>
      <div class="roadmap-grid">
        <div class="roadmap-step" onclick="AbbRouter && AbbRouter.navigate('${isCpns ? "/cpns/pretest" : "/pkn-stan/pretest"}')">
          <span class="step-num">1</span><strong style="display:block;font-size:0.88rem;">Pre-Test 15 Menit</strong>
          <small style="color:var(--text-muted);">Deteksi sub-aspek lemah &amp; buat rencana adaptif.</small>
        </div>
        <div class="roadmap-step" onclick="AbbRouter && AbbRouter.navigate('${isCpns ? "/cpns/materi-twk-skd" : "/pkn-stan/materi-fiskal"}')">
          <span class="step-num">2</span><strong style="display:block;font-size:0.88rem;">${isCpns ? "Materi Online Terindeks" : "Pustaka Fiskal & SAP"}</strong>
          <small style="color:var(--text-muted);">Ringkasan pasal resmi, EYD V &amp; visual SVG.</small>
        </div>
        <div class="roadmap-step" onclick="AbbRouter && AbbRouter.navigate('${isCpns ? "/cpns/soal-skd-cpns" : "/pkn-stan/soal-skd"}')">
          <span class="step-num">3</span><strong style="display:block;font-size:0.88rem;">Latihan 5 Lapis</strong>
          <small style="color:var(--text-muted);">Analisis pengecoh A–E &amp; rubrik TKP 5→1.</small>
        </div>
        <div class="roadmap-step" onclick="AbbRouter && AbbRouter.navigate('${isCpns ? "/cpns/tryout-skd" : "/pkn-stan/tryout-skd"}')">
          <span class="step-num">4</span><strong style="display:block;font-size:0.88rem;">Try-Out CAT BKN</strong>
          <small style="color:var(--text-muted);">110 soal 100 menit + analitik remedial.</small>
        </div>
      </div>
      ${isCpns ? `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <button type="button" class="btn btn-primary btn-sm" onclick="AbbRouter && AbbRouter.navigate('/cpns/kuis-harian')">⚡ Kuis Harian 10 Soal</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/cpns/skb')">📋 Direktori SKB Resmi BKN</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/cpns/kalkulator-passing-grade')">🧮 Kalkulator Passing Grade &amp; 40:60</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/cheatsheet/cpns')">📄 Cheat Sheet CPNS</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/studio')">✍️ Tambah Soal</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/pppk')">🤝 Buka Mode PPPK</button>
        </div>` : `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <button type="button" class="btn btn-primary btn-sm" onclick="AbbRouter && AbbRouter.navigate('/pkn-stan/soal-skd')">🚀 Latihan SKD + TPA/TBI</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/kedinasan/pkn-stan/buku')">📖 Perpustakaan (49 Buku/UU)</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/kedinasan/pkn-stan/materi')">📚 8 Modul Materi STAN</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/cheatsheet/pkn-stan')">📄 Cheat Sheet STAN</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/studio')">✍️ Tambah Soal</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/pkn-stan/lanjutan')">🧠 Suite Psikotes &amp; Wawancara</button>
          <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.navigate('/kedinasan')">📊 Bandingkan 8 Kedinasan</button>
        </div>`}
    `;
  }

  function renderKisiKisi2026() {
    return `
      <h2 style="margin-top:0;">📊 Kisi-Kisi SKD CPNS 2026 vs 2024 (KepmenPAN-RB 674/2026)</h2>
      <p style="font-size:0.88rem;color:var(--text-muted);">Perbandingan resmi jumlah soal, nilai ambang batas, serta 4 penekanan materi <span class="badge-baru-2026">BARU 2026</span>.</p>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:0.86rem;">
          <thead>
            <tr style="background:var(--surface-alt);text-align:left;">
              <th style="padding:8px;border:1px solid var(--border);">Subtes</th>
              <th style="padding:8px;border:1px solid var(--border);">Jumlah / Skor Maks</th>
              <th style="padding:8px;border:1px solid var(--border);">PG CPNS Umum (674/2026)</th>
              <th style="padding:8px;border:1px solid var(--border);">PG PKN STAN (406/2026)</th>
              <th style="padding:8px;border:1px solid var(--border);">Fokus Pembaruan 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="padding:8px;border:1px solid var(--border);"><strong>TWK</strong></td><td style="padding:8px;border:1px solid var(--border);">30 soal / 150</td><td style="padding:8px;border:1px solid var(--border);">≥ 65</td><td style="padding:8px;border:1px solid var(--border);">≥ 65</td><td style="padding:8px;border:1px solid var(--border);">Asta Cita RPJMN 2025–2029, UU 61/2024, KUHP/KUHAP, UU PDP, EYD V</td></tr>
            <tr><td style="padding:8px;border:1px solid var(--border);"><strong>TIU</strong></td><td style="padding:8px;border:1px solid var(--border);">35 soal / 175</td><td style="padding:8px;border:1px solid var(--border);">≥ 80</td><td style="padding:8px;border:1px solid var(--border);">≥ 80</td><td style="padding:8px;border:1px solid var(--border);"><span class="badge-baru-2026">BARU 2026</span> Penalaran Induktif, Perbandingan 3 Data (X/Y/Z), Matriks 3×3 SVG</td></tr>
            <tr><td style="padding:8px;border:1px solid var(--border);"><strong>TKP</strong></td><td style="padding:8px;border:1px solid var(--border);">45 soal / 225</td><td style="padding:8px;border:1px solid var(--border);"><strong>≥ 166</strong></td><td style="padding:8px;border:1px solid var(--border);"><strong>≥ 156</strong></td><td style="padding:8px;border:1px solid var(--border);"><span class="badge-baru-2026">BARU 2026</span> Adaptasi TIK (UU PDP, UU ITE, UU 28/2026 SDI, AI, CSIRT)</td></tr>
          </tbody>
        </table>
      </div>
      <div style="margin-top:14px;">
        <button type="button" class="btn btn-primary btn-sm" onclick="app.startBaru2026Drill('CPNS')">🚀 Latih Soal Fokus BARU 2026 Sekarang</button>
      </div>
    `;
  }

  function renderMateriTwk() {
    const topics = [
      { aspek: "Nasionalisme", items: ["Sumpah Pemuda 1928 & Pergerakan Nasional", "RPJMN 2025–2029 / 8 Misi Asta Cita (Perpres 12/2025)", "Bhinneka Tunggal Ika & Pemajuan Kebudayaan (UU 5/2017)"] },
      { aspek: "Integritas", items: ["Nilai Dasar ASN BerAKHLAK (UU 20/2023)", "Netralitas ASN & Larangan Politik Praktis (Pasal 24 UU ASN)", "Gratifikasi, Pemerasan & Benturan Kepentingan (UU Tipikor)"] },
      { aspek: "Bela Negara", items: ["4 Jalur Bela Negara (UU 23/2019 Pasal 6)", "Ketahanan Informasi Digital & Melawan Hoaks (UU ITE 1/2024)", "Kewaspadaan Dini & Moderasi Beragama"] },
      { aspek: "Pilar Negara", items: ["UUD NRI 1945 (Pasal 1, 22, 23–23E, 24C, 27–34)", "UU 61/2024 Kementerian Negara & UU 30/2014 AUPB", "KUHP Baru (UU 1/2023) & UU PDP (27/2022)"] },
      { aspek: "Bahasa Negara", items: ["EYD Edisi V: Bentuk Terikat (antar-, non-, pasca-, sub-)", "Partikel 'pun', Kapital Jabatan & Tanda Baca", "Kalimat Efektif, Kehematan Kata & Ide Pokok Paragraf"] }
    ];
    return `
      <h2 style="margin-top:0;">📖 Rangkuman Materi TWK SKD CPNS 2026 (Terindeks Regulasi)</h2>
      ${topics.map(t => `
        <div class="abb-exp5-layer">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${t.aspek}</strong>
            <button type="button" class="btn btn-sm" onclick="app.selectMode('CPNS','belajar');const s=document.getElementById('studySubtes');if(s){s.value='TWK';app.applyStudyFilters();}">📝 Latih Soal TWK</button>
          </div>
          <ul style="margin:6px 0 0 18px;font-size:0.87rem;">${t.items.map(i => `<li>${i}</li>`).join("")}</ul>
        </div>`).join("")}
    `;
  }

  function renderMateriTiu() {
    return `
      <h2 style="margin-top:0;">🧠 Rangkuman Materi TIU SKD CPNS 2026 <span class="badge-baru-2026">BARU 2026</span></h2>
      <div class="abb-exp5-layer">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>1. Kemampuan Verbal</strong>
          <button type="button" class="btn btn-sm" onclick="app.startSubtesDrill('CPNS','TIU',{label:'TIU Verbal'})">📝 Latih TIU Verbal</button>
        </div>
        <ul style="margin:6px 0 0 18px;font-size:0.87rem;"><li>Analogi Kata (cek jenis &amp; arah hubungan kiri → kanan).</li><li>Silogisme Deduktif (Modus Tollens, kuantor sebagian, ekuivalensi).</li><li><span class="badge-baru-2026">BARU 2026</span> <strong>Penalaran Induktif:</strong> hindari klaim absolut, cari variabel perancu (confounding), bedakan korelasi vs kausalitas.</li><li>Analitis Pemeringkatan &amp; Penjadwalan Multi-Syarat (lengkap diagram meja SVG).</li></ul>
      </div>
      <div class="abb-exp5-layer">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>2. Kemampuan Numerik</strong>
          <button type="button" class="btn btn-sm" onclick="app.startSubtesDrill('CPNS','TIU',{label:'TIU Numerik & Pecahan'})">📝 Latih TIU Numerik</button>
        </div>
        <ul style="margin:6px 0 0 18px;font-size:0.87rem;"><li>Deret Bertingkat, 2 Larik Campuran, &amp; Fibonacci Modifikasi (lengkap busur loncatan SVG).</li><li>Berhitung Cepat, Pecahan Bertingkat, Identitas Selisih Kuadrat, &amp; Pecahan Istimewa (12,5% = 1/8, 37,5% = 3/8).</li><li><span class="badge-baru-2026">BARU 2026</span> <strong>Perbandingan 3 Data (X, Y, Z) &amp; Soal Tabel Data.</strong></li><li>Soal Cerita: Proyek Terhenti, Diskon Ganda + PPN, Kecepatan Berpapasan, &amp; Peluang.</li></ul>
      </div>
      <div class="abb-exp5-layer">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>3. Kemampuan Figural</strong>
          <button type="button" class="btn btn-sm" onclick="app.startSubtesDrill('CPNS','TIU',{keyword:'Figural',label:'TIU Figural & Matriks 3×3'})">📝 Latih TIU Figural</button>
        </div>
        <ul style="margin:6px 0 0 18px;font-size:0.87rem;"><li>Analogi, Ketidaksamaan, &amp; Serial Rotasi (45°/90°/180°).</li><li><span class="badge-baru-2026">BARU 2026</span> <strong>Matriks Figural 3×3 SVG:</strong> uraikan 3 aturan terpisah (rotasi baris, rotasi kolom, jumlah titik/warna).</li></ul>
      </div>
      <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn btn-primary btn-sm" onclick="app.startSubtesDrill('CPNS','TIU',{label:'Semua Soal TIU CPNS'})">🧠 Latih Semua Soal TIU CPNS</button>
        <button type="button" class="btn btn-sm" onclick="app.startSubtesDrill('CPNS','TIU',{baru2026Only:true,label:'TIU BARU 2026'})">✨ Latih Khusus TIU BARU 2026</button>
      </div>
    `;
  }

  function renderMateriTkp() {
    const aspects = [
      ["Pelayanan Publik", "Service continuity, aksesibilitas disabilitas (PermenPAN-RB 11/2024), tolak gratifikasi santun.", "Pelayanan"],
      ["Jejaring Kerja", "Solusi jangka pendek + pencegahan sistemik lintas unit (WoG).", "Jejaring"],
      ["Sosial Budaya", "Adaptif budaya lokal, toleransi ibadah, merangkul keberagaman tanpa mengorbankan aturan.", "Sosial"],
      ["Adaptasi TIK (BARU 2026)", "Zero password sharing, MFA, UU PDP 27/2022, deteksi phishing/CSIRT, verifikasi output AI.", "TIK"],
      ["Profesionalisme", "Prioritas tenggat terukur + komunikasi proaktif + netralitas ASN UU 20/2023.", "Profesional"],
      ["Anti Radikalisme", "Klarifikasi sejuk berbasis sumber resmi + lapor berjenjang sesuai Perpres 7/2021.", "Radikal"]
    ];
    return `
      <h2 style="margin-top:0;">🤝 Rangkuman Materi TKP SKD CPNS 2026 &amp; Matriks Skor 5 vs 4</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Kunci skor <strong>5 poin</strong> dibandingkan 4 poin: <em>Proaktif + Berdampak Sistemik/Kolektif + Sesuai Regulasi/SOP + Komunikasi Santun</em>. Setiap soal TKP otomatis menampilkan <strong>Tabel Poin Nilai (1–5)</strong> setelah dijawab.</p>
      ${aspects.map(([name, desc, kw]) => `
        <div class="abb-exp5-layer">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${name}</strong>
            <button type="button" class="btn btn-sm" onclick="app.startSubtesDrill('CPNS','TKP',{keyword:'${kw}',label:'TKP ${name.replace(/'/g, "")}'})">📝 Latih Soal</button>
          </div>
          <div style="font-size:0.86rem;color:var(--text-muted);margin-top:4px;">${desc}</div>
        </div>`).join("")}
      <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn btn-primary btn-sm" onclick="app.startSubtesDrill('CPNS','TKP',{label:'Semua Soal TKP CPNS (Skor 5–1)'})">🤝 Latih Semua Soal TKP CPNS (Skor 5–1)</button>
        <button type="button" class="btn btn-sm" onclick="app.startSubtesDrill('CPNS','TKP',{baru2026Only:true,label:'TKP Adaptasi TIK 2026'})">✨ Latih Khusus TKP Adaptasi TIK 2026</button>
      </div>
    `;
  }

  function renderMateriFiskalStan() {
    return `
      <h2 style="margin-top:0;">🏛️ Perpustakaan Fiskal, APBN, SAP PMK 100/2025 &amp; SPIP — SPMB PKN STAN</h2>
      <div class="abb-exp5-layer"><strong>1. Empat Asas Klasik APBN (UU No. 17/2003)</strong><div style="font-size:0.86rem;margin-top:4px;">Tahunan • Universalitas (bruto/tanpa net-off) • Kesatuan (1 dokumen APBN) • Spesialitas (jelas peruntukannya).</div></div>
      <div class="abb-exp5-layer"><strong>2. Standar Akuntansi Pemerintahan (PP 71/2010 &amp; PMK 100/2025)</strong><div style="font-size:0.86rem;margin-top:4px;"><strong>Basis Kas:</strong> LRA, LPSAL, LAK. <strong>Basis Akrual:</strong> LO, LPE, Neraca. <strong>Naratif:</strong> CaLK.</div></div>
      <div class="abb-exp5-layer"><strong>3. SPIP Terintegrasi (PP 60/2008 &amp; PerBPKP 3/2026)</strong><div style="font-size:0.86rem;margin-top:4px;">5 Unsur (L-P-K-I-P): Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi &amp; Komunikasi, Pemantauan.</div></div>
      <div class="abb-exp5-layer"><strong>4. UU HPP (7/2021) &amp; UU HKPD (1/2022)</strong><div style="font-size:0.86rem;margin-top:4px;">Harmonisasi KUP/PPh/PPN/Pajak Karbon serta Transfer ke Daerah (DBH, DAU berbasis celah fiskal, DAK).</div></div>
      <div style="margin-top:12px;"><button type="button" class="btn btn-primary btn-sm" onclick="app.selectMode('STAN','belajar')">🚀 Latih Soal Khusus PKN STAN</button></div>
    `;
  }

  function renderIndeksDokumen() {
    const docs = (global.ABB_DOC_INDEX && global.ABB_DOC_INDEX.documents) || [];
    return `
      <h2 style="margin-top:0;">📑 Indeks Dokumen Resmi &amp; Pencarian BM25 Offline (${docs.length} Sumber)</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <input type="text" id="docIdxSearch" placeholder="Cari regulasi / pasal (cth: PDP, 674, SAP, EYD, BerAKHLAK)..." style="flex:1;min-width:220px;" oninput="app.filterDocIndexUi()" />
      </div>
      <div id="docIdxResults">${renderDocIndexCards(docs)}</div>
    `;
  }

  function renderDocIndexCards(docs) {
    if (!docs.length) return `<div class="stat-box">Tidak ada dokumen cocok.</div>`;
    return docs.map(d => `
      <div class="abb-exp5-layer">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>${app.escapeHtml(d.title)}</strong>
          <span class="badge" style="background:#e0e7ff;color:#1e3a8a;">${d.track}${d.ieeeRefNo ? ` • [${d.ieeeRefNo}]` : ""}</span>
        </div>
        <div style="font-size:0.85rem;margin-top:4px;">${app.escapeHtml(d.excerpt)}</div>
        ${d.url ? `<div style="margin-top:4px;font-size:0.78rem;"><a href="${d.url}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;">🔗 Sumber Resmi</a></div>` : ""}
      </div>`).join("");
  }

  function renderSkbDirectory() {
    const list = (global.ABB_SKB_CATALOG && global.ABB_SKB_CATALOG.formations) || [];
    return `
      <h2 style="margin-top:0;">📋 Direktori Resmi Materi &amp; Soal SKB CPNS 2026 (${list.length} Formasi Populer)</h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Merujuk Surat Menteri PANRB No. B/5457/2024. Klik <strong>Salin Prompt AI</strong> untuk membuat paket soal SKB spesifik formasi Anda, lalu impor lewat tab Pengaturan.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <input type="text" id="skbSearchInput" placeholder="Cari formasi (cth: Pranata Komputer, Auditor, Guru, Dokter)..." style="flex:1;min-width:220px;" oninput="app.filterSkbUi()" />
        <select id="skbKlasterSel" onchange="app.filterSkbUi()">
          <option value="ALL">Semua Klaster</option>
          <option value="JF Keahlian">JF Keahlian</option>
          <option value="Pelaksana">Pelaksana</option>
        </select>
      </div>
      <div id="skbListWrap">${renderSkbCards(list)}</div>
    `;
  }

  function renderSkbCards(list) {
    if (!list.length) return `<div class="stat-box">Tidak ada formasi SKB cocok.</div>`;
    return list.map(f => `
      <div class="abb-exp5-layer">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div><strong>${app.escapeHtml(f.nama)}</strong> <span class="badge" style="background:#dcfce7;color:#166534;">${f.klaster}</span> <span class="badge">${f.rumpun}</span></div>
          <button type="button" class="btn btn-primary btn-sm" onclick="app.copySkbPrompt('${f.id}')">📋 Salin Prompt AI</button>
        </div>
        <ul style="margin:6px 0 0 18px;font-size:0.83rem;color:var(--text-muted);">${f.kisi.map(k => `<li>${app.escapeHtml(k)}</li>`).join("")}</ul>
      </div>`).join("");
  }

  function renderKalkulator() {
    return `
      <h2 style="margin-top:0;">🧮 Kalkulator Passing Grade SKD &amp; Integrasi 40:60 (SKD–SKB)</h2>
      <div class="grid-3" style="margin-bottom:10px;">
        <div><label class="field-label">Jalur Evaluasi</label>
          <select id="calcTrackSel" onchange="app.computePgCalc()">
            <option value="CPNS_UMUM">CPNS Umum (65 / 80 / 166)</option>
            <option value="CPNS_CUMLAUDE">CPNS Cumlaude (Total≥311 &amp; TIU≥85)</option>
            <option value="CPNS_DISABILITAS">CPNS Disabilitas (Total≥286 &amp; TIU≥60)</option>
            <option value="CPNS_PAPUA">CPNS Papua (Total≥286 &amp; TIU≥60)</option>
            <option value="STAN_REGULER">PKN STAN Reguler (65 / 80 / 156)</option>
            <option value="PEMBIBITAN">PKN STAN Pembibitan (65 / 80 / 156)</option>
            <option value="AFIRMASI">PKN STAN Afirmasi (Total≥281 &amp; TIU≥55)</option>
          </select>
        </div>
        <div><label class="field-label">Skor TWK (0–150)</label><input type="number" id="calcTwk" value="100" min="0" max="150" oninput="app.computePgCalc()" /></div>
        <div><label class="field-label">Skor TIU (0–175)</label><input type="number" id="calcTiu" value="120" min="0" max="175" oninput="app.computePgCalc()" /></div>
      </div>
      <div class="grid-2" style="margin-bottom:12px;">
        <div><label class="field-label">Skor TKP (0–225)</label><input type="number" id="calcTkp" value="180" min="0" max="225" oninput="app.computePgCalc()" /></div>
        <div><label class="field-label">Estimasi Skor SKB (0–100, untuk bobot 60%)</label><input type="number" id="calcSkb" value="80" min="0" max="100" oninput="app.computePgCalc()" /></div>
      </div>
      <div id="calcOutput" class="abb-exp5-layer"></div>
    `;
  }

  function renderPretestOrDaily(track, kind) {
    const isDaily = kind === "kuis-harian";
    const pool = track === "CPNS" ? app.cpnsPool : app.stanPool;
    const count = isDaily ? 10 : 12;
    const title = isDaily ? `⚡ Kuis Harian 10 Soal — ${track}` : `🩺 Pre-Test Diagnostik 15 Menit — ${track}`;
    const desc = isDaily
      ? "Latihan cepat 10 soal acak untuk menjaga konsistensi belajar harian Anda."
      : "Uji singkat untuk memetakan subtes yang paling perlu ditingkatkan, lalu otomatis membuat sesi belajar terarah.";
    const picked = app.shuffleArray(pool).slice(0, count);
    global._abbQuickQuiz = { track, kind, questions: picked };
    return `
      <h2 style="margin-top:0;">${title}</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">${desc}</p>
      <div id="quickQuizBody">
        <button type="button" class="btn btn-primary" onclick="app.launchQuickQuizIntoStudy('${track}', ${count})">🚀 Mulai ${isDaily ? "Kuis Harian" : "Pre-Test Diagnostik"} (${count} Soal)</button>
      </div>
    `;
  }

  function openTrackWorkspace(track, section = "dashboard", fromRouter = false) {
    const isCpns = track === "CPNS";
    const basePath = isCpns ? "/cpns" : "/pkn-stan";
    const navItems = isCpns
      ? [
          ["dashboard", "🏠 Dashboard CPNS", "/cpns"],
          ["kisi-kisi-2026", "📊 Kisi-Kisi 2026", "/cpns/kisi-kisi-2026"],
          ["materi-twk-skd", "📖 Materi TWK", "/cpns/materi-twk-skd"],
          ["materi-tiu-skd", "🧠 Materi TIU (BARU)", "/cpns/materi-tiu-skd"],
          ["materi-tkp-skd", "🤝 Materi TKP (TIK)", "/cpns/materi-tkp-skd"],
          ["indeks-dokumen", "📑 Indeks Dokumen", "/cpns/indeks-dokumen"],
          ["skb", "📋 Direktori SKB BKN", "/cpns/skb"],
          ["kalkulator", "🧮 Kalkulator PG & 40:60", "/cpns/kalkulator-passing-grade"],
          ["pretest", "🩺 Pre-Test 15 Menit", "/cpns/pretest"],
          ["kuis-harian", "⚡ Kuis Harian", "/cpns/kuis-harian"]
        ]
      : [
          ["dashboard", "🏠 Dashboard PKN STAN", "/pkn-stan"],
          ["materi-fiskal", "🏛️ Fiskal, SAP & SPIP", "/pkn-stan/materi-fiskal"],
          ["indeks-dokumen", "📑 Indeks Regulasi", "/cpns/indeks-dokumen"],
          ["kalkulator", "🧮 Kalkulator PG 406/2026", "/cpns/kalkulator-passing-grade"],
          ["pretest", "🩺 Pre-Test STAN", "/pkn-stan/pretest"]
        ];

    const curPath = (navItems.find(n => n[0] === section) || navItems[0])[2];
    if (!fromRouter && global.AbbRouter) global.AbbRouter.navigate(curPath, { skipAction: true });

    let bodyHtml = "";
    if (section === "dashboard") bodyHtml = renderWorkspaceDashboard(track);
    else if (section === "kisi-kisi-2026") bodyHtml = renderKisiKisi2026();
    else if (section === "materi-twk-skd") bodyHtml = renderMateriTwk();
    else if (section === "materi-tiu-skd") bodyHtml = renderMateriTiu();
    else if (section === "materi-tkp-skd") bodyHtml = renderMateriTkp();
    else if (section === "materi-fiskal") bodyHtml = renderMateriFiskalStan();
    else if (section === "indeks-dokumen") bodyHtml = renderIndeksDokumen();
    else if (section === "skb") bodyHtml = renderSkbDirectory();
    else if (section === "kalkulator") bodyHtml = renderKalkulator();
    else if (section === "pretest" || section === "kuis-harian") bodyHtml = renderPretestOrDaily(track, section);
    else bodyHtml = renderWorkspaceDashboard(track);

    showOnlyOverlay(`
      <div class="abb-ws-shell">
        <aside class="abb-ws-sidebar no-print">
          <div class="abb-ws-side-title">${isCpns ? "🛡️ SSCASN CPNS 2026" : "🏛️ SPMB PKN STAN"}</div>
          ${navItems.map(([id, label]) => `
            <button type="button" class="abb-ws-nav-btn ${id === section ? "active" : ""}" onclick="app.openTrackWorkspace('${track}', '${id}')">${label}</button>`).join("")}
          <hr style="border:none;border-top:1px solid var(--border);margin:10px 0;" />
          <button type="button" class="abb-ws-nav-btn" onclick="AbbRouter && AbbRouter.navigate('${basePath === "/cpns" ? "/cpns/soal-skd-cpns" : "/pkn-stan/soal-skd"}')">🚀 Mode Belajar Soal</button>
          <button type="button" class="abb-ws-nav-btn" onclick="AbbRouter && AbbRouter.navigate('${basePath}/tryout-skd')">⏱️ Try-Out CAT BKN</button>
          <button type="button" class="abb-ws-nav-btn" onclick="app.goHome()">← Kembali ke Beranda</button>
        </aside>
        <div class="abb-ws-content">
          <div class="abb-ws-breadcrumb no-print">
            <div><a href="/" onclick="event.preventDefault();app.goHome()">Beranda</a> &rsaquo; <a href="${basePath}" onclick="event.preventDefault();app.openTrackWorkspace('${track}','dashboard')">${isCpns ? "SSCASN CPNS" : "SPMB PKN STAN"}</a> &rsaquo; <strong>${section}</strong></div>
            <div style="display:flex;gap:6px;">${copyLinkBtn(curPath)}</div>
          </div>
          ${bodyHtml}
        </div>
      </div>
    `);
    if (section === "kalkulator") app.computePgCalc();
  }

  /* ==================== PEMBAHASAN 5 LAPIS TAHAN-ACAK ==================== */
  if (typeof app !== "undefined" && app) {
    const _prevRenderStudy = app.renderStudyQuestion ? app.renderStudyQuestion.bind(app) : null;
    const _prevGoHome = app.goHome ? app.goHome.bind(app) : null;
    const _prevSelectMode = app.selectMode ? app.selectMode.bind(app) : null;

    function syncBadgeTheme(mode) {
      const badge = document.getElementById("activeModeBadge");
      if (badge) badge.setAttribute("data-mode-theme", mode || "ABB");
    }

    Object.assign(app, {
      navigateRoute(path, fallbackFn) {
        try {
          if (global.AbbRouter && typeof global.AbbRouter.navigate === "function") {
            global.AbbRouter.navigate(path);
            return;
          }
        } catch (err) {
          console.warn("[ABB] navigateRoute fallback:", err);
        }
        if (typeof fallbackFn === "function") fallbackFn();
        else if (path === "/cpns") this.openTrackWorkspace("CPNS", "dashboard");
        else if (path === "/pkn-stan") this.openTrackWorkspace("STAN", "dashboard");
        else if (path === "/sekolah") this.openCategoryPage("sekolah");
        else if (path === "/") this.goHome();
      },
      returnToActiveDashboard() {
        const m = this.activeMode;
        if (m === "CPNS") this.navigateRoute("/cpns", () => this.openTrackWorkspace("CPNS", "dashboard"));
        else if (m === "STAN") this.navigateRoute("/pkn-stan", () => this.openTrackWorkspace("STAN", "dashboard"));
        else if (m === "PPPK") this.navigateRoute("/pppk");
        else if (m === "SNBT") this.navigateRoute("/sekolah");
        else this.goHome();
      },
      goHome(fromRouter) {
        this.closeWorkspaceOverlay();
        if (_prevGoHome) _prevGoHome();
        syncBadgeTheme("ABB");
        const backBtn = document.getElementById("wsBackToDashBtn");
        if (backBtn) backBtn.style.display = "none";
        if (!fromRouter && global.AbbRouter && typeof global.AbbRouter.navigate === "function") {
          global.AbbRouter.navigate("/", { skipAction: true, replace: true });
        }
        if (typeof this.renderHomeBoosters === "function") this.renderHomeBoosters();
      },
      selectMode(mode, initialTab) {
        this.closeWorkspaceOverlay();
        if (_prevSelectMode) _prevSelectMode(mode, initialTab);
        syncBadgeTheme(mode);
      },
      openCategoryPage(cat, fromRouter) {
        if (!fromRouter && global.AbbRouter) global.AbbRouter.navigate("/" + cat, { skipAction: true });
        if (cat === "sekolah") renderCategorySekolah();
      },
      openTrackWorkspace(track, section, fromRouter) {
        syncBadgeTheme(track);
        return openTrackWorkspace(track, section, fromRouter);
      },
      closeWorkspaceOverlay() {
        const ov = document.getElementById("abbV18OverlayView");
        if (ov) ov.classList.remove("active");
      },
      filterHomeCategories(cat) {
        const target = cat || "ALL";
        const searchEl = document.getElementById("homeSearchInput");
        if (searchEl) searchEl.value = "";
        document.querySelectorAll(".home-pill").forEach(p => p.classList.toggle("active", p.dataset.cat === target));
        document.querySelectorAll(".home-section-block").forEach(sec => {
          const tags = (sec.dataset.homeCat || "").split(" ");
          const show = (target === "ALL" || tags.includes(target));
          sec.style.display = show ? "" : "none";
          sec.querySelectorAll(".mode-card").forEach(c => { c.style.display = ""; });
        });
        const emptyEl = document.getElementById("homeEmptySearch");
        if (emptyEl) emptyEl.style.display = "none";
      },
      searchHomeCards(query) {
        const kw = String(query || "").toLowerCase().trim();
        let totalVisible = 0;
        document.querySelectorAll(".home-section-block").forEach(sec => {
          let secMatches = 0;
          sec.querySelectorAll(".mode-card").forEach(card => {
            const hay = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
            const ok = (!kw || hay.includes(kw));
            card.style.display = ok ? "" : "none";
            if (ok) { secMatches++; totalVisible++; }
          });
          sec.style.display = secMatches > 0 ? "" : "none";
        });
        const emptyEl = document.getElementById("homeEmptySearch");
        if (emptyEl) emptyEl.style.display = (kw && totalVisible === 0) ? "block" : "none";
      },
      startBaru2026Drill(track) {
        this.closeWorkspaceOverlay();
        this.selectMode(track || "CPNS", "belajar");
        const sel = document.getElementById("studySubtes");
        if (sel) sel.value = "BARU_2026";
        this.applyStudyFilters();
      },
      launchQuickQuizIntoStudy(track, count) {
        this.closeWorkspaceOverlay();
        this.selectMode(track, "belajar");
        const setEl = document.getElementById("studySetSize");
        if (setEl) setEl.value = String(count);
        this.applyStudyFilters();
      },
      filterDocIndexUi() {
        const kw = document.getElementById("docIdxSearch")?.value || "";
        const docs = (global.ABB_DOC_INDEX && global.ABB_DOC_INDEX.documents) || [];
        const matched = global.AbbBm25Search
          ? global.AbbBm25Search.rank(docs, kw, d => `${d.title} ${d.aspek} ${d.excerpt} ${(d.keywords || []).join(" ")}`, 30).map(r => r.doc)
          : (global.ABB_DOC_INDEX ? global.ABB_DOC_INDEX.search(kw, "ALL") : docs);
        const box = document.getElementById("docIdxResults");
        if (box) box.innerHTML = renderDocIndexCards(matched);
      },
      filterSkbUi() {
        const kw = document.getElementById("skbSearchInput")?.value || "";
        const kl = document.getElementById("skbKlasterSel")?.value || "ALL";
        const list = global.ABB_SKB_CATALOG ? global.ABB_SKB_CATALOG.search(kw, kl) : [];
        const box = document.getElementById("skbListWrap");
        if (box) box.innerHTML = renderSkbCards(list);
      },
      copySkbPrompt(id) {
        const f = global.ABB_SKB_CATALOG && global.ABB_SKB_CATALOG.formations.find(x => x.id === id);
        if (!f) return;
        this.copyRawText(global.ABB_SKB_CATALOG.buildAiPrompt(f));
      },
      computePgCalc() {
        const out = document.getElementById("calcOutput");
        if (!out || !global.ABB_OFFICIAL_TRYOUT) return;
        const track = document.getElementById("calcTrackSel")?.value || "CPNS_UMUM";
        const twk = Number(document.getElementById("calcTwk")?.value) || 0;
        const tiu = Number(document.getElementById("calcTiu")?.value) || 0;
        const tkp = Number(document.getElementById("calcTkp")?.value) || 0;
        const skb = Number(document.getElementById("calcSkb")?.value) || 0;
        const ev = global.ABB_OFFICIAL_TRYOUT.evaluateSkdResult({ TWK: twk, TIU: tiu, TKP: tkp }, track);
        const skdNorm = (ev.scores.total / 550) * 100;
        const finalScore = skdNorm * 0.4 + Math.min(100, Math.max(0, skb)) * 0.6;
        out.innerHTML = `
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;">
            <strong style="font-size:1.02rem;color:${ev.passed ? "var(--success)" : "var(--danger)"};">${ev.passed ? "✅ LULUS AMBANG BATAS SKD" : "❌ BELUM LULUS AMBANG BATAS SKD"}</strong>
            <span class="badge">${ev.trackLabel}</span>
          </div>
          <div style="font-size:0.86rem;margin-top:6px;">
            TWK: <strong>${twk}</strong> (min ${ev.required.TWK}) • TIU: <strong>${tiu}</strong> (min ${ev.required.TIU}) • TKP: <strong>${tkp}</strong> (min ${ev.required.TKP}) • Total: <strong>${ev.scores.total}/550</strong>
          </div>
          <div style="font-size:0.9rem;margin-top:8px;padding-top:8px;border-top:1px solid var(--border);">
            Simulasi Nilai Akhir Integrasi (40% SKD + 60% SKB): <strong>${finalScore.toFixed(2)}</strong>
            <small style="color:var(--text-muted);">(${(skdNorm * 0.4).toFixed(2)} + ${(skb * 0.6).toFixed(2)})</small>
          </div>
        `;
      },

      /* Upgrade Pembahasan Mode Belajar -> 5 Lapis Tahan-Acak */
      renderStudyQuestion() {
        if (_prevRenderStudy) _prevRenderStudy();
        const container = document.getElementById("studyContainer");
        const prog = this.getCurrentProgress ? this.getCurrentProgress() : null;
        const q = (this.studyFiltered && prog) ? this.studyFiltered[prog.index] : null;
        if (!container || !q) return;

        // Add BARU 2026 badge in header if applicable
        if (q.isBaru2026 && !container.querySelector(".badge-baru-2026")) {
          const badgeHost = container.querySelector(".badge");
          if (badgeHost && badgeHost.parentElement) {
            const b = document.createElement("span");
            b.className = "badge-baru-2026";
            b.textContent = "✨ BARU 2026";
            badgeHost.parentElement.appendChild(b);
          }
        }

        const userChoice = prog.answers[q.id];
        if (userChoice === undefined) return;
        const oldBox = container.querySelector(".notebook-box");
        if (!oldBox || container.querySelector(".abb-exp5-wrap")) return;

        const letters = ["A", "B", "C", "D", "E"];
        const isTkp = q.subtes === "TKP" && Array.isArray(q.skorOpsi);
        const docs = global.ABB_DOC_INDEX && q.docRefIds ? global.ABB_DOC_INDEX.getByIds(q.docRefIds) : [];
        const ieeeNos = Array.isArray(q.ieeeRefNos) ? q.ieeeRefNos : [];

        let layer4Html = "";
        if (isTkp) {
          const ranked = q.opsi.map((txt, idx) => ({ idx, letter: letters[idx], txt, pts: q.skorOpsi[idx] || 0 }))
            .sort((a, b) => b.pts - a.pts);
          layer4Html = ranked.map(item => `
            <div class="abb-exp5-opt-row ${item.pts === 5 ? "is-best" : (item.pts === 4 ? "is-four" : "")}">
              <strong>${item.pts} Poin (${item.letter})</strong>
              <span style="flex:1;">${this.escapeHtml(item.txt)}</span>
              ${item.pts === 5 ? '<span class="badge badge-mudah">OPT</span>' : (item.pts === 4 ? '<span class="badge badge-sedang">Dekat</span>' : "")}
            </div>`).join("");
        } else if (Array.isArray(q.analisisOpsi) && q.analisisOpsi.length === q.opsi.length) {
          layer4Html = q.opsi.map((txt, idx) => `
            <div class="abb-exp5-opt-row ${idx === q.kunci ? "is-best" : ""}">
              <strong>${letters[idx]}.</strong>
              <span style="flex:1;">${this.escapeHtml(q.analisisOpsi[idx])}</span>
            </div>`).join("");
        } else {
          layer4Html = `<div style="font-size:0.86rem;color:var(--text-muted);">Kunci tepat: <strong>${letters[q.kunci]}</strong>. Pilihan lain menyimpang dari kaidah, premis, atau perhitungan inti soal ini.</div>`;
        }

        const docDrawerHtml = docs.length ? `
          <details class="abb-doc-drawer">
            <summary style="cursor:pointer;font-weight:700;">📑 Lihat Kutipan Pasal / Dokumen Resmi (${docs.length})</summary>
            ${docs.map(d => `<div style="margin-top:6px;"><strong>${this.escapeHtml(d.title)}:</strong> ${this.escapeHtml(d.excerpt)}</div>`).join("")}
          </details>` : "";

        const ieeeBadges = ieeeNos.map(no => `<button type="button" class="badge" style="border:none;cursor:pointer;background:#e0e7ff;color:#1e3a8a;" onclick="AbbRouter ? AbbRouter.navigate('/referensi') : app.openGlobalTab('referensi')">[${no}]</button>`).join(" ");

        const extra = document.createElement("div");
        extra.className = "abb-exp5-wrap";
        extra.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>🧠 Pembahasan 5 Lapis (Tahan Acak A–E)</strong>
            <div>${ieeeBadges}</div>
          </div>
          ${docDrawerHtml}
          <div class="abb-exp5-layer">
            <strong>4️⃣ ${isTkp ? "Rubrik Gradasi Skor TKP (5 → 4 → 3 → 2 → 1)" : "Analisis Dinamis per Opsi (Tersinkronisasi Acak)"}</strong>
            ${layer4Html}
          </div>
        `;
        oldBox.appendChild(extra);
      }
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
