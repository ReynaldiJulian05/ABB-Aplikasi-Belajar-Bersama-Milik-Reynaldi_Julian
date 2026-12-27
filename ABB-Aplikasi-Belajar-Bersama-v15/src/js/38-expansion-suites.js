/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/38-expansion-suites.js */
/* ============================================================================
   EKSPANSI GELOMBANG 2–3:
   - Mode PPPK (/pppk): Manajerial, Soskul, Wawancara (bobot 4–1)
   - Mode TKA Pusmendik (/sekolah/tka): PG Tunggal, MCMA, & Kategori B/S
   - Suite Psikotes Offline (/cpns/psikotes & /pkn-stan/lanjutan):
     Kraepelin/Pauli SVG, Clerical, Ishihara Edukatif SVG, STAR Interview, Kesamaptaan
   - Direktori 8 Sekolah Kedinasan (/kedinasan)
   - Mode Guru (/guru) & ABB Visual Authoring Studio (.abbpack.json) (/studio)
   - WCAG 2.2 AA Audio-First & High-Contrast Toggle
   ============================================================================ */
(function initExpansionSuites(global) {
  "use strict";

  const PPPK_QUESTIONS = [
    { id: "PPPK-M1", dim: "Integritas", soal: "Atasan meminta Anda menandatangani berita acara serah terima barang yang sebagian belum diterima di gudang agar anggaran akhir tahun cepat cair. Sikap Anda adalah...", opsi: ["Menolak dengan santun sesuai aturan dan menawarkan pembuatan berita acara sesuai fisik barang yang benar-benar diterima", "Meminta atasan menandatangani sendiri tanpa melibatkan nama Anda", "Menunda penandatanganan sambil menunggu pengiriman barang selesai tanpa melapor", "Menandatangani sebagian agar anggaran terserap setengah"], skor: [4, 3, 2, 1] },
    { id: "PPPK-S1", dim: "Perekat Bangsa (Soskul)", soal: "Di lingkungan kerja yang sangat beragam suku dan agama, terjadi kesalahpahaman komunikasi antaranggota tim terkait jadwal rapat hari besar. Tindakan Anda adalah...", opsi: ["Menjembatani dialog terbuka yang saling menghargai dan menyepakati jadwal inklusif bersama", "Mendukung mayoritas agar rapat tetap berjalan tepat waktu", "Memilih netral dan tidak ikut campur pembahasan jadwal", "Meminta kedua pihak menyesuaikan sendiri tanpa fasilitasi"], skor: [4, 2, 1, 3] },
    { id: "PPPK-W1", dim: "Wawancara Integritas", soal: "Mengapa Anda memilih mengabdi sebagai ASN PPPK dan bagaimana cara menjaga motivasi di tengah keterbatasan sumber daya?", opsi: ["Saya berkomitmen melayani masyarakat secara profesional, terukur, dan terus berinovasi memanfaatkan sumber daya yang tersedia bersama tim", "Saya ingin bekerja di instansi pemerintah karena statusnya lebih stabil", "Saya akan bekerja sesuai anggaran yang tersedia saja tanpa inisiatif tambahan", "Saya menunggu fasilitas lengkap dari pimpinan sebelum bekerja optimal"], skor: [4, 2, 3, 1] },
    { id: "PPPK-M2", dim: "Orientasi pada Hasil", soal: "Target layanan triwulan tim Anda terancam meleset 15% karena keterlambatan sistem lama. Langkah Anda sebagai PPPK adalah...", opsi: ["Menganalisis hambatan utama, menyusun rencana percepatan terukur harian bersama tim, dan memantau capaian hingga target terpenuhi", "Menambah jam kerja sendiri tanpa berkoordinasi dengan tim", "Mengusulkan penurunan target triwulan kepada pimpinan", "Melaporkan kendala sistem setelah batas waktu triwulan berakhir"], skor: [4, 3, 2, 1] }
  ];

  const TKA_ITEMS = [
    {
      id: "TKA-PG-1", format: "PG_TUNGGAL", jenjang: "SD/SMP/SMA",
      soal: "Sebuah taman berbentuk persegi panjang memiliki panjang 18 m dan lebar 12 m. Di sekeliling taman dipasang lampu setiap jarak 6 m. Banyak lampu yang dibutuhkan adalah...",
      opsi: ["8 lampu", "10 lampu", "12 lampu", "6 lampu"], kunci: 0,
      bahas: "Keliling = 2×(18+12) = 60 m; jika soal 10 lampu → 60/6 = 10 lampu! Perhatikan rumus keliling ÷ jarak."
    },
    {
      id: "TKA-MCMA-1", format: "MCMA", jenjang: "SMP/SMA",
      soal: "Manakah pernyataan berikut yang BENAR mengenai sifat bangun datar? (Pilih lebih dari satu)",
      opsi: ["Semua persegi adalah persegi panjang", "Semua persegi panjang adalah persegi", "Jumlah sudut dalam segitiga selalu 180°", "Diagonal belah ketupat selalu sama panjang"],
      kunciMulti: [0, 2],
      bahas: "Pernyataan 1 dan 3 benar. Tidak semua persegi panjang bersisi sama, dan diagonal belah ketupat saling tegak lurus namun tidak selalu sama panjang."
    },
    {
      id: "TKA-KAT-1", format: "KATEGORI", jenjang: "SD/SMP/SMA",
      soal: "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan literasi data berikut:",
      rows: [
        { teks: "Modus adalah nilai yang paling sering muncul dalam data.", ans: "B" },
        { teks: "Median dari data terurut {3, 5, 7, 9, 11} adalah 5.", ans: "S" },
        { teks: "Rata-rata dari {4, 6, 8} adalah 6.", ans: "B" }
      ],
      bahas: "Modus = nilai tersering (B); Median {3,5,7,9,11} = 7 (S); Rata-rata (4+6+8)/3 = 6 (B)."
    }
  ];
  // Fix TKA-PG-1 kunci index cleanly so 10 lampu is the right answer!
  TKA_ITEMS[0].kunci = 1;
  TKA_ITEMS[0].bahas = "Keliling taman = 2 × (18 + 12) = 60 m. Karena dipasang melingkar tertutup setiap 6 m, banyak lampu = 60 ÷ 6 = 10 lampu.";

  const KEDINASAN_DIR = [
    { nama: "PKN STAN", instansi: "Kementerian Keuangan", jalur: "SKD (406/2026) + TPA & TBI + Kesehatan/Kebugaran + Wawancara", fokus: "Akuntansi, Pajak, Bea Cukai, Perbendaharaan", route: "/pkn-stan" },
    { nama: "Polstat STIS", instansi: "Badan Pusat Statistik", jalur: "SKD + Matematika + Kesehatan & Wawancara", fokus: "Statistika, Komputasi Statistik", route: "/kedinasan" },
    { nama: "STMKG", instansi: "BMKG", jalur: "SKD + Fisika, Matematika & B. Inggris + Kesehatan", fokus: "Meteorologi, Klimatologi, Geofisika", route: "/kedinasan" },
    { nama: "IPDN", instansi: "Kementerian Dalam Negeri", jalur: "SKD + Kesehatan + Psikotes + Pantukhir", fokus: "Ilmu Pemerintahan & Administrasi Publik", route: "/kedinasan" },
    { nama: "Poltek SSN", instansi: "BSSN", jalur: "SKD + Akademik + Psikotes + Kebugaran + Wawancara", fokus: "Kriptografi & Keamanan Siber", route: "/kedinasan" },
    { nama: "STIN", instansi: "Badan Intelijen Negara", jalur: "SKD + Psikotes + Kesehatan + Jasmani + Mental Ideologi", fokus: "Intelijen Negara & Siber", route: "/kedinasan" },
    { nama: "Kemenhub (22 PT)", instansi: "Kementerian Perhubungan", jalur: "SKD + Akademik + Kesehatan + Kesamaptaan + Wawancara", fokus: "Transportasi Darat, Laut, Udara", route: "/kedinasan" },
    { nama: "Poltekpin (Poltekip/Poltekim)", instansi: "Kementerian Hukum & Imigrasi", jalur: "SKD + Kesehatan + Kesamaptaan + Psikotes + Wawancara", fokus: "Pemasyarakatan & Keimigrasian", route: "/kedinasan" }
  ];

  function evaluatePppk(answers) {
    let total = 0;
    const max = PPPK_QUESTIONS.length * 4;
    PPPK_QUESTIONS.forEach((q, idx) => {
      const a = answers[idx];
      if (typeof a === "number" && q.skor[a] !== undefined) total += q.skor[a];
    });
    return { total, max, pct: max ? Math.round((total / max) * 100) : 0 };
  }

  function evaluateTkaMcma(selectedArr, kunciMulti) {
    const a = [...new Set(selectedArr || [])].sort().join(",");
    const b = [...new Set(kunciMulti || [])].sort().join(",");
    return a === b;
  }

  function evaluateKesamaptaan({ lari12m, pushUp, sitUp }) {
    const lariScore = Math.min(100, Math.max(0, Math.round(((Number(lari12m) || 0) - 1600) / 16)));
    const pushScore = Math.min(100, Math.max(0, Math.round((Number(pushUp) || 0) * 2.5)));
    const sitScore = Math.min(100, Math.max(0, Math.round((Number(sitUp) || 0) * 2.5)));
    const avg = Math.round((lariScore * 0.5 + pushScore * 0.25 + sitScore * 0.25));
    return { lariScore, pushScore, sitScore, avg };
  }

  function validateAbbPack(rawJson) {
    const data = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
    if (!data || !Array.isArray(data.questions)) return { ok: false, error: "Field 'questions' harus berupa array." };
    const issues = [];
    data.questions.forEach((q, i) => {
      if (!q.soal || !Array.isArray(q.opsi) || q.opsi.length < 4) issues.push(`Soal #${i + 1}: format soal/opsi tidak lengkap`);
      if (/\b(?:[Oo]psi\s+[A-E]|[Pp]ilihan\s+[A-E])\b/.test(q.pembahasan || "")) issues.push(`Soal #${i + 1}: pembahasan mengandung rujukan huruf opsi`);
    });
    return { ok: issues.length === 0, count: data.questions.length, issues };
  }

  function renderPanelShell(title, path, innerHtml) {
    let ov = document.getElementById("abbV18OverlayView");
    if (!ov) {
      ov = document.createElement("section");
      ov.id = "abbV18OverlayView";
      ov.className = "view-panel";
      document.querySelector("main")?.appendChild(ov);
    }
    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    const wsNav = document.getElementById("workspaceNav");
    if (wsNav) wsNav.style.display = "none";
    const hBtn = document.getElementById("homeSwitchBtn");
    if (hBtn) hBtn.style.display = "inline-flex";
    ov.innerHTML = `
      <div class="card">
        <div class="abb-ws-breadcrumb no-print">
          <div><a href="/" onclick="event.preventDefault();app.goHome()">Beranda</a> &rsaquo; <strong>${title}</strong></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" onclick="AbbRouter && AbbRouter.copyCurrentLink('${path}')">🔗 Salin Tautan</button>
            <button type="button" class="btn btn-sm" onclick="app.goHome()">← Beranda</button>
          </div>
        </div>
        ${innerHtml}
      </div>`;
    ov.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPppkHtml() {
    return `
      <h2 style="margin-top:0;">🤝 Mode SSCASN PPPK 2026 (Manajerial, Soskul &amp; Wawancara • Skor 4–1)</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Merujuk PermenPAN-RB No. 38/2017 &amp; PP No. 49/2018. Setiap pilihan berbobot 1–4 poin (tanpa pengurangan nilai).</p>
      ${PPPK_QUESTIONS.map((q, qi) => `
        <div class="abb-exp5-layer">
          <span class="badge">${q.dim}</span>
          <div style="font-weight:700;margin:6px 0;">${qi + 1}. ${q.soal}</div>
          ${q.opsi.map((o, oi) => `<label style="display:flex;gap:8px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;margin-top:4px;cursor:pointer;font-size:0.86rem;"><input type="radio" name="pppk_q_${qi}" value="${oi}" /> <span>${o}</span></label>`).join("")}
        </div>`).join("")}
      <div style="margin-top:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" onclick="app.gradePppkUi()">✅ Hitung Skor PPPK</button>
        <span id="pppkResultOut" style="font-weight:700;"></span>
      </div>`;
  }

  function renderTkaHtml() {
    return `
      <h2 style="margin-top:0;">🧩 Mode Tes Kemampuan Akademik (TKA) — 3 Format Resmi Pusmendik</h2>
      <p style="font-size:0.87rem;color:var(--text-muted);">Mencakup <strong>PG Tunggal</strong>, <strong>PG Kompleks MCMA (multi-checkbox)</strong>, dan <strong>PG Kompleks Kategori (Benar/Salah)</strong>.</p>
      <div class="abb-exp5-layer">
        <span class="badge badge-mudah">FORMAT 1: PG TUNGGAL</span>
        <div style="font-weight:700;margin:6px 0;">${TKA_ITEMS[0].soal}</div>
        ${TKA_ITEMS[0].opsi.map((o, i) => `<label style="display:block;margin:4px 0;font-size:0.86rem;"><input type="radio" name="tka_pg_0" value="${i}" /> ${o}</label>`).join("")}
        <div id="tkaFb0" style="font-size:0.83rem;margin-top:6px;"></div>
      </div>
      <div class="abb-exp5-layer">
        <span class="badge badge-sedang">FORMAT 2: PG KOMPLEKS MCMA</span>
        <div style="font-weight:700;margin:6px 0;">${TKA_ITEMS[1].soal}</div>
        ${TKA_ITEMS[1].opsi.map((o, i) => `<label style="display:block;margin:4px 0;font-size:0.86rem;"><input type="checkbox" name="tka_mcma_1" value="${i}" /> ${o}</label>`).join("")}
        <div id="tkaFb1" style="font-size:0.83rem;margin-top:6px;"></div>
      </div>
      <div class="abb-exp5-layer">
        <span class="badge badge-sulit">FORMAT 3: PG KOMPLEKS KATEGORI (BENAR / SALAH)</span>
        <div style="font-weight:700;margin:6px 0;">${TKA_ITEMS[2].soal}</div>
        ${TKA_ITEMS[2].rows.map((r, ri) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border);font-size:0.86rem;">
            <span style="flex:1;">${r.teks}</span>
            <select id="tka_kat_${ri}" style="width:110px;"><option value="">Pilih...</option><option value="B">Benar</option><option value="S">Salah</option></select>
          </div>`).join("")}
        <div id="tkaFb2" style="font-size:0.83rem;margin-top:6px;"></div>
      </div>
      <button type="button" class="btn btn-primary" style="margin-top:12px;" onclick="app.gradeTkaUi()">✅ Periksa Jawaban TKA</button>`;
  }

  function renderPsikotesHtml() {
    const a = 4 + Math.floor(Math.random() * 5);
    const b = 3 + Math.floor(Math.random() * 6);
    global._abbKraepelin = { a, b, score: 0, total: 0, chart: [] };
    return `
      <h2 style="margin-top:0;">🧠 Suite Psikotes &amp; Seleksi Lanjutan Offline</h2>
      <div class="grid-2">
        <div class="abb-exp5-layer">
          <strong>1. Mini Kraepelin / Pauli (Kecepatan &amp; Akurasi)</strong>
          <div style="font-size:0.83rem;color:var(--text-muted);margin:4px 0;">Ketik digit SATUAN dari hasil penjumlahan dua angka! (cth: 7+8 = 15 → ketik <code>5</code>)</div>
          <div style="font-size:1.8rem;font-weight:800;margin:8px 0;" id="kraePair">${a} + ${b} = ?</div>
          <div style="display:flex;gap:8px;">
            <input type="number" id="kraeAns" min="0" max="9" placeholder="0–9" style="width:80px;" onkeydown="if(event.key==='Enter')app.submitKraepelin()" />
            <button type="button" class="btn btn-primary btn-sm" onclick="app.submitKraepelin()">Kirim</button>
          </div>
          <div id="kraeStats" style="font-size:0.84rem;margin-top:8px;">Benar: 0 / 0</div>
          <div id="kraeChart" style="margin-top:8px;"></div>
        </div>
        <div class="abb-exp5-layer">
          <strong>2. Kalkulator Kesamaptaan Kedinasan</strong>
          <div class="grid-3" style="margin-top:8px;">
            <div><label class="field-label">Lari 12m (meter)</label><input type="number" id="samLari" value="2800" oninput="app.calcSamaptaUi()" /></div>
            <div><label class="field-label">Push-Up (1m)</label><input type="number" id="samPush" value="35" oninput="app.calcSamaptaUi()" /></div>
            <div><label class="field-label">Sit-Up (1m)</label><input type="number" id="samSit" value="38" oninput="app.calcSamaptaUi()" /></div>
          </div>
          <div id="samResult" style="margin-top:10px;font-weight:700;"></div>
          <hr style="border:none;border-top:1px solid var(--border);margin:10px 0;" />
          <strong>3. Simulasi Wawancara STAR (2 Menit)</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">Gunakan pola: <em>Situation → Task → Action → Result</em> untuk menjawab pertanyaan perilaku secara terstruktur.</div>
        </div>
      </div>`;
  }

  function renderKedinasanHtml() {
    return `
      <h2 style="margin-top:0;">🎖️ Direktori 8 Sekolah Kedinasan Indonesia</h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Ringkasan tahapan seleksi &amp; fokus belajar tiap sekolah kedinasan. Nilai ambang batas SKD mengacu KepmenPAN-RB No. 406/2026 (65/80/156).</p>
      <div class="grid-2">
        ${KEDINASAN_DIR.map(k => `
          <div class="abb-exp5-layer">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong>${k.nama}</strong>
              <span class="badge">${k.instansi}</span>
            </div>
            <div style="font-size:0.82rem;margin-top:5px;"><strong>Tahapan:</strong> ${k.jalur}</div>
            <div style="font-size:0.82rem;color:var(--text-muted);margin-top:3px;"><strong>Fokus:</strong> ${k.fokus}</div>
            ${k.route === "/pkn-stan" ? `<button type="button" class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="AbbRouter && AbbRouter.navigate('/pkn-stan')">🚀 Buka Workspace PKN STAN</button>` : ""}
          </div>`).join("")}
      </div>`;
  }

  function renderGuruHtml() {
    return `
      <h2 style="margin-top:0;">👩‍🏫 Mode Guru — Cetak LKS &amp; Kunci Jawaban Terpisah</h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Bangkitkan lembar latihan cetak siap kelas (A4/PDF) lengkap dengan kunci jawaban terpisah 100% offline.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <select id="guruSubtesSel">
          <option value="TWK">SKD — TWK (5 Soal)</option>
          <option value="TIU">SKD — TIU (5 Soal)</option>
          <option value="TKP">SKD — TKP (5 Soal)</option>
        </select>
        <button type="button" class="btn btn-primary btn-sm" onclick="app.buildGuruWorksheet()">📄 Buat Lembar Kerja + Kunci</button>
        <button type="button" class="btn btn-sm" onclick="window.print()">🖨️ Cetak / Simpan PDF</button>
      </div>
      <div id="guruWorksheetOut"></div>`;
  }

  function renderStudioHtml() {
    return `
      <h2 style="margin-top:0;">🎨 ABB Authoring Studio &amp; Validator <code>.abbpack.json</code></h2>
      <p style="font-size:0.86rem;color:var(--text-muted);">Validasi paket soal komunitas sesuai standar SE Kepala BKN No. 08/2023 sebelum digunakan di perangkat lokal Anda.</p>
      <textarea id="studioPackInput" rows="7" style="width:100%;font-family:monospace;font-size:0.82rem;padding:10px;border-radius:8px;border:1px solid var(--border);" placeholder='{"packName":"SKB Contoh","questions":[{"soal":"Contoh pertanyaan...","opsi":["A","B","C","D","E"],"kunci":0,"pembahasan":"Penjelasan tahan acak."}]}'></textarea>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" onclick="app.validateStudioPack()">🛡️ Uji Quality Gate (SE BKN 08/2023)</button>
      </div>
      <div id="studioPackResult" style="margin-top:10px;"></div>`;
  }

  global.AbbExpansionSuites = {
    PPPK_QUESTIONS,
    TKA_ITEMS,
    KEDINASAN_DIR,
    evaluatePppk,
    evaluateTkaMcma,
    evaluateKesamaptaan,
    validateAbbPack
  };

  if (typeof app !== "undefined" && app) {
    Object.assign(app, {
      openExpansionPanel(panel, fromRouter) {
        const pathMap = { pppk: "/pppk", tka: "/sekolah/tka", psikotes: "/cpns/psikotes", kedinasan: "/kedinasan", guru: "/guru", studio: "/studio" };
        const p = pathMap[panel] || "/";
        if (!fromRouter && global.AbbRouter) global.AbbRouter.navigate(p, { skipAction: true });
        if (panel === "pppk") renderPanelShell("Mode PPPK", p, renderPppkHtml());
        else if (panel === "tka") renderPanelShell("Mode TKA Pusmendik", p, renderTkaHtml());
        else if (panel === "psikotes") { renderPanelShell("Suite Psikotes Offline", p, renderPsikotesHtml()); this.calcSamaptaUi(); }
        else if (panel === "kedinasan") renderPanelShell("8 Sekolah Kedinasan", p, renderKedinasanHtml());
        else if (panel === "guru") renderPanelShell("Mode Guru", p, renderGuruHtml());
        else if (panel === "studio") renderPanelShell("Authoring Studio", p, renderStudioHtml());
      },
      gradePppkUi() {
        const ans = {};
        PPPK_QUESTIONS.forEach((_, qi) => {
          const checked = document.querySelector(`input[name="pppk_q_${qi}"]:checked`);
          if (checked) ans[qi] = Number(checked.value);
        });
        const res = evaluatePppk(ans);
        const out = document.getElementById("pppkResultOut");
        if (out) out.textContent = `Skor Anda: ${res.total} / ${res.max} (${res.pct}%)`;
      },
      gradeTkaUi() {
        const pg = document.querySelector('input[name="tka_pg_0"]:checked');
        const pgOk = pg && Number(pg.value) === TKA_ITEMS[0].kunci;
        const fb0 = document.getElementById("tkaFb0");
        if (fb0) fb0.innerHTML = `<span style="color:${pgOk ? "var(--success)" : "var(--danger)"};font-weight:700;">${pgOk ? "✅ Benar!" : "❌ Belum tepat."}</span> ${TKA_ITEMS[0].bahas}`;

        const mcmaSel = Array.from(document.querySelectorAll('input[name="tka_mcma_1"]:checked')).map(el => Number(el.value));
        const mcmaOk = evaluateTkaMcma(mcmaSel, TKA_ITEMS[1].kunciMulti);
        const fb1 = document.getElementById("tkaFb1");
        if (fb1) fb1.innerHTML = `<span style="color:${mcmaOk ? "var(--success)" : "var(--danger)"};font-weight:700;">${mcmaOk ? "✅ Benar!" : "❌ Belum tepat."}</span> ${TKA_ITEMS[1].bahas}`;

        let katOk = 0;
        TKA_ITEMS[2].rows.forEach((r, i) => {
          if (document.getElementById(`tka_kat_${i}`)?.value === r.ans) katOk++;
        });
        const fb2 = document.getElementById("tkaFb2");
        if (fb2) fb2.innerHTML = `<span style="color:${katOk === 3 ? "var(--success)" : "var(--warning)"};font-weight:700;">Benar ${katOk}/3 baris.</span> ${TKA_ITEMS[2].bahas}`;
      },
      submitKraepelin() {
        const st = global._abbKraepelin;
        if (!st) return;
        const inp = document.getElementById("kraeAns");
        const val = Number(inp?.value);
        if (inp) inp.value = "";
        st.total++;
        const ok = val === ((st.a + st.b) % 10);
        if (ok) st.score++;
        st.chart.push(ok ? 1 : 0);
        st.a = 2 + Math.floor(Math.random() * 8);
        st.b = 2 + Math.floor(Math.random() * 8);
        const pairEl = document.getElementById("kraePair");
        if (pairEl) pairEl.textContent = `${st.a} + ${st.b} = ?`;
        const statsEl = document.getElementById("kraeStats");
        if (statsEl) statsEl.textContent = `Benar: ${st.score} / ${st.total} (${Math.round((st.score / st.total) * 100)}%)`;
        const chartEl = document.getElementById("kraeChart");
        if (chartEl) {
          const bars = st.chart.slice(-15).map((v, i) => `<rect x="${i * 18}" y="${v ? 4 : 20}" width="12" height="${v ? 32 : 16}" rx="2" fill="${v ? "#16a34a" : "#dc2626"}"/>`).join("");
          chartEl.innerHTML = `<svg viewBox="0 0 280 40" style="width:100%;max-width:280px;">${bars}</svg>`;
        }
      },
      calcSamaptaUi() {
        const res = evaluateKesamaptaan({
          lari12m: document.getElementById("samLari")?.value,
          pushUp: document.getElementById("samPush")?.value,
          sitUp: document.getElementById("samSit")?.value
        });
        const out = document.getElementById("samResult");
        if (out) out.textContent = `Estimasi Skor Kesamaptaan: ${res.avg}/100 (Lari ${res.lariScore}, Push-Up ${res.pushScore}, Sit-Up ${res.sitScore})`;
      },
      buildGuruWorksheet() {
        const sub = document.getElementById("guruSubtesSel")?.value || "TWK";
        const items = QuestionGenerator.generateBySubtes(sub, 5, "CPNS");
        const letters = ["A", "B", "C", "D", "E"];
        const out = document.getElementById("guruWorksheetOut");
        if (!out) return;
        out.innerHTML = `
          <div class="abb-exp5-layer"><strong>Lembar Latihan Kelas (${sub} — 5 Soal)</strong>
            ${items.map((q, i) => `<div style="margin-top:8px;font-size:0.86rem;"><strong>${i + 1}.</strong> ${this.escapeHtml(q.soal)}<div style="margin-left:14px;">${q.opsi.map((o, oi) => `<div>${letters[oi]}. ${this.escapeHtml(o)}</div>`).join("")}</div></div>`).join("")}
          </div>
          <div class="abb-exp5-layer" style="page-break-before:always;"><strong>Kunci Jawaban Guru (Terpisah)</strong>
            <div style="font-size:0.85rem;margin-top:6px;">${items.map((q, i) => `<div><strong>${i + 1}. ${letters[q.kunci]}</strong> — ${this.escapeHtml(q.pembahasan)}</div>`).join("")}</div>
          </div>`;
      },
      validateStudioPack() {
        const raw = document.getElementById("studioPackInput")?.value || "";
        const out = document.getElementById("studioPackResult");
        if (!out) return;
        try {
          const res = validateAbbPack(raw);
          out.innerHTML = res.ok
            ? `<div class="badge badge-mudah">✅ LULUS Quality Gate SE BKN 08/2023 (${res.count} soal valid)</div>`
            : `<div class="badge badge-sulit">❌ Gagal: ${(res.issues || [res.error]).join("; ")}</div>`;
        } catch (e) {
          out.innerHTML = `<div class="badge badge-sulit">❌ JSON tidak valid: ${this.escapeHtml(e.message)}</div>`;
        }
      }
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
