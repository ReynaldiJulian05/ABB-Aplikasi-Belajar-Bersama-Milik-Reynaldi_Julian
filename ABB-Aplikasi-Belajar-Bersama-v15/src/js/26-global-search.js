/* ============================================================================
   26-global-search.js — ABB Global Search Command Modal (SD -> PKN STAN)
   100% offline fuzzy/token search across all questions, formulas/summaries,
   and 196 verified IEEE references with direct 1-click navigation.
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

  function stripHtml(html) {
    return String(html || "")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalizeText(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildSearchIndex(sources) {
    const src = sources || global;
    const items = [];

    // 1. PKN STAN Questions
    const stanQs = src.STATIC_QUESTIONS || (typeof STATIC_QUESTIONS !== "undefined" ? STATIC_QUESTIONS : []);
    if (Array.isArray(stanQs)) {
      stanQs.forEach((q) => {
        if (!q || !q.id) return;
        items.push({
          id: "q-stan-" + q.id,
          rawId: q.id,
          category: "soal",
          track: "STAN",
          trackLabel: "PKN STAN",
          badge: q.subtes || "SKD",
          title: q.topik || (q.soal || "").slice(0, 80),
          snippet: (q.soal || "").slice(0, 150),
          searchText: normalizeText(`${q.id} ${q.subtes || ""} ${q.topik || ""} ${q.soal || ""} ${q.pembahasan || ""} ${q.tips || ""} PKN STAN SKD`)
        });
      });
    }

    // 2. UTBK-SNBT Questions
    const snbtQs = src.SNBT_QUESTIONS || (typeof SNBT_QUESTIONS !== "undefined" ? SNBT_QUESTIONS : []);
    if (Array.isArray(snbtQs)) {
      snbtQs.forEach((q) => {
        if (!q || !q.id) return;
        items.push({
          id: "q-snbt-" + q.id,
          rawId: q.id,
          category: "soal",
          track: "SNBT",
          trackLabel: "UTBK-SNBT",
          badge: q.subtes || "SNBT",
          title: q.topik || (q.soal || "").slice(0, 80),
          snippet: (q.soal || "").slice(0, 150),
          searchText: normalizeText(`${q.id} ${q.subtes || ""} ${q.topik || ""} ${q.soal || ""} ${q.pembahasan || ""} ${q.tips || ""} UTBK SNBT`)
        });
      });
    }

    // 3. SD Kelas 1-6 Questions
    const sdData = src.SD_DATA || (typeof SD_DATA !== "undefined" ? SD_DATA : null);
    if (sdData && typeof sdData === "object") {
      for (let k = 1; k <= 6; k++) {
        const arr = sdData["kelas" + k];
        if (!Array.isArray(arr)) continue;
        arr.forEach((q) => {
          if (!q || !q.id) return;
          items.push({
            id: "q-sd-" + q.id,
            rawId: q.id,
            grade: k,
            category: "soal",
            track: "SD",
            trackLabel: `SD Kelas ${k}`,
            badge: q.mapel || "SD",
            title: q.topik || (q.soal || "").slice(0, 80),
            snippet: (q.soal || "").slice(0, 150),
            searchText: normalizeText(`${q.id} kelas ${k} SD ${q.mapel || ""} ${q.topik || ""} ${q.soal || ""} ${q.pembahasan || ""}`)
          });
        });
      }
    }

    // 4. SMP & SMA Questions (Kelas 7-12)
    const smpsma = src.ABB_SMPSMA_DATA || (typeof ABB_SMPSMA_DATA !== "undefined" ? ABB_SMPSMA_DATA : null);
    if (smpsma) {
      for (let k = 7; k <= 12; k++) {
        const arr = typeof smpsma.getCuratedByGrade === "function"
          ? smpsma.getCuratedByGrade(k)
          : (smpsma.BANKS && smpsma.BANKS["kelas" + k]) || [];
        if (!Array.isArray(arr)) continue;
        const track = k <= 9 ? "SMP" : "SMA";
        arr.forEach((q) => {
          if (!q || !q.id) return;
          items.push({
            id: `q-${track.toLowerCase()}-${q.id}`,
            rawId: q.id,
            grade: k,
            mapel: q.mapel || "",
            category: "soal",
            track,
            trackLabel: `${track} Kelas ${k}`,
            badge: q.mapel || track,
            title: q.topik || (q.soal || "").slice(0, 80),
            snippet: (q.soal || "").slice(0, 150),
            searchText: normalizeText(`${q.id} kelas ${k} ${track} ${q.mapel || ""} ${q.topik || ""} ${q.soal || ""} ${q.konsepInti || ""} ${q.pembahasan || ""} ${q.aturanEmas || ""}`)
          });
        });
      }
    }

    // 5. Formulas & Study Modules (STAN, SNBT, SMP, SMA)
    const conceptLib = src.CONCEPT_LIBRARY || (typeof CONCEPT_LIBRARY !== "undefined" ? CONCEPT_LIBRARY : null);
    if (conceptLib && typeof conceptLib === "object") {
      Object.keys(conceptLib).forEach((key) => {
        const c = conceptLib[key];
        if (!c) return;
        items.push({
          id: "mat-stan-concept-" + key,
          category: "materi",
          track: "STAN",
          trackLabel: "PKN STAN • Rumus",
          badge: "Konsep SKD",
          title: c.judul || key,
          snippet: (c.dasar || c.catatan || "").slice(0, 150),
          searchText: normalizeText(`${key} ${c.judul || ""} ${c.dasar || ""} ${c.catatan || ""} rumus konsep STAN SKD`)
        });
      });
    }

    const pasalData = src.BEDAH_PASAL_DATA || (typeof BEDAH_PASAL_DATA !== "undefined" ? BEDAH_PASAL_DATA : []);
    if (Array.isArray(pasalData)) {
      pasalData.forEach((p, idx) => {
        if (!p) return;
        items.push({
          id: "mat-stan-pasal-" + idx,
          category: "materi",
          track: "STAN",
          trackLabel: "PKN STAN • UUD 1945",
          badge: p.pasal || "UUD 1945",
          title: `${p.pasal || "Pasal"} — ${p.topik || p.judul || ""}`,
          snippet: (p.isi || p.ringkasan || p.makna || "").slice(0, 150),
          searchText: normalizeText(`${p.pasal || ""} ${p.topik || ""} ${p.judul || ""} ${p.isi || ""} ${p.ringkasan || ""} ${p.makna || ""} UUD 1945 TWK`)
        });
      });
    }

    const snbtCards = src.SNBT_CONCEPT_CARDS || (typeof SNBT_CONCEPT_CARDS !== "undefined" ? SNBT_CONCEPT_CARDS : []);
    if (Array.isArray(snbtCards)) {
      snbtCards.forEach((c, idx) => {
        if (!c) return;
        const bodyText = stripHtml(c.isi || c.desc || c.ringkasan || "");
        items.push({
          id: "mat-snbt-card-" + idx,
          category: "materi",
          track: "SNBT",
          trackLabel: "UTBK-SNBT • Materi",
          badge: c.subtes || c.tag || "SNBT",
          title: c.judul || c.title || "Konsep SNBT",
          snippet: bodyText.slice(0, 150),
          searchText: normalizeText(`${c.judul || ""} ${c.title || ""} ${c.subtes || ""} ${bodyText} rumus SNBT UTBK`)
        });
      });
    }

    if (smpsma && smpsma.STUDY_MODULES) {
      ["SMP", "SMA"].forEach((jenjang) => {
        const mods = smpsma.STUDY_MODULES[jenjang] || [];
        mods.forEach((mod, idx) => {
          const plain = stripHtml(mod.body);
          items.push({
            id: `mat-${jenjang.toLowerCase()}-mod-${idx}`,
            grade: jenjang === "SMP" ? 8 : 11,
            modIdx: idx,
            category: "materi",
            track: jenjang,
            trackLabel: `${jenjang} • Ringkasan & Rumus`,
            badge: jenjang,
            title: mod.title || `Materi ${jenjang}`,
            snippet: plain.slice(0, 150),
            searchText: normalizeText(`${jenjang} ${mod.title || ""} ${plain} rumus ringkasan`)
          });
        });
      });
    }

    // 6. Interactive Formula Labs (searchable!)
    const labDescriptors = [
      { id: "lab-pythagoras", labId: "pythagoras", track: "SMP", grade: 8, title: "Lab Interaktif: Teorema Pythagoras & Trigonometri", snippet: "Eksplorasi slider alas a, tinggi b, sisi miring c = √(a² + b²), sin, cos, tan.", keywords: "pythagoras segitiga siku trigonometri sin cos tan rumus lab interaktif" },
      { id: "lab-wave", labId: "wave", track: "SMP", grade: 8, title: "Lab Interaktif: Gelombang Transversal (v = λ·f)", snippet: "Ubah amplitudo A, frekuensi f, dan panjang gelombang λ secara langsung pada grafik SVG.", keywords: "gelombang transversal frekuensi amplitudo panjang gelombang lambda cepat rambat fisika ipa lab" },
      { id: "lab-ohm", labId: "ohm", track: "SMA", grade: 12, title: "Lab Interaktif: Rangkaian Listrik & Hukum Ohm (V = I·R)", snippet: "Bandingkan rangkaian seri dan paralel dengan slider tegangan V, R1, R2, arus I, dan daya P.", keywords: "listrik hukum ohm resistor seri paralel arus tegangan daya fisika lab" },
      { id: "lab-equilibrium", labId: "equilibrium", track: "SMA", grade: 10, title: "Lab Interaktif: Kurva Permintaan & Penawaran (Equilibrium)", snippet: "Geser kurva Demand (D) dan Supply (S) untuk melihat perubahan harga keseimbangan P* dan Q*.", keywords: "ekonomi kurva permintaan penawaran demand supply equilibrium keseimbangan pasar lab" }
    ];
    labDescriptors.forEach((lab) => {
      items.push({
        id: lab.id,
        labId: lab.labId,
        grade: lab.grade,
        category: "materi",
        track: lab.track,
        trackLabel: `${lab.track} • Lab Rumus Live`,
        badge: "🧪 Lab Interaktif",
        title: lab.title,
        snippet: lab.snippet,
        searchText: normalizeText(`${lab.title} ${lab.snippet} ${lab.keywords}`)
      });
    });

    // 7. 360 Verified IEEE References (incl. SMP/SMA SIBI [303]-[360])
    const refs = src.IEEE_REFERENCES_V12 || src.VERIFIED_REFERENCES || (typeof IEEE_REFERENCES_V12 !== "undefined" ? IEEE_REFERENCES_V12 : []);
    if (Array.isArray(refs)) {
      refs.forEach((r) => {
        if (!r) return;
        const cite = stripHtml(r.shortTitle || r.citation || r.ieee || r.judul || r.title || r.text || "");
        const fullTxt = stripHtml(r.text || cite);
        items.push({
          id: "ref-ieee-" + r.no,
          refNo: r.no,
          category: "referensi",
          track: r.mode || "UMUM",
          trackLabel: `IEEE [${r.no}]`,
          badge: r.kat || r.mode || "IEEE",
          title: `[${r.no}] ${cite.slice(0, 105)}`,
          snippet: fullTxt.slice(0, 160),
          searchText: normalizeText(`[${r.no}] ${r.no} ${r.mode || ""} ${r.kat || ""} ${r.isbn || ""} ${r.mapel || ""} ${cite} ${fullTxt} ieee referensi pustaka sibi`)
        });
      });
    }

    // 8. v18/v19 Modules: SKB, Doc Index, Flashcard, Cheat Sheet, Mode Guru, Psikotes/STAR, PPPK, TKA
    const quickModules = [
      { id: "mod-cpns", route: "/cpns", track: "CPNS", title: "Dashboard SSCASN CPNS 2026 (674/2026)", snippet: "Kisi-kisi 2026, Materi TWK/TIU/TKP, SKB BKN, Kalkulator 40:60, Pre-Test & CAT Try-Out.", kw: "sscasn cpns dashboard skd 674 tkp 166" },
      { id: "mod-stan", route: "/pkn-stan", track: "STAN", title: "Dashboard SPMB PKN STAN 2026 (406/2026)", snippet: "SKD + TPA & TBI Seleksi Lanjutan, Pustaka Fiskal/SAP PMK 100/2025.", kw: "pkn stan spmb dashboard 406 fiskal sap tpa tbi" },
      { id: "mod-pppk", route: "/pppk", track: "PPPK", title: "Mode SSCASN PPPK 2026 (24 Soal Skor 4–1)", snippet: "8 kompetensi Manajerial PermenPAN-RB 38/2017, Soskul, dan Wawancara.", kw: "pppk manajerial soskul wawancara perekat bangsa" },
      { id: "mod-tka", route: "/sekolah/tka", track: "SEKOLAH", title: "Mode TKA Pusmendik (SD, SMP, SMA)", snippet: "PG Tunggal, PG Kompleks MCMA, dan Tabel Kategori Benar/Salah.", kw: "tka pusmendik mcma kategori sd smp sma" },
      { id: "mod-guru", route: "/guru", track: "GURU", title: "Mode Guru — Cetak LKS & Kunci Jawaban Multi-Jenjang", snippet: "Pilih SD/SMP/SMA/SNBT/CPNS/STAN + jumlah soal kustom 1–50 & kop A4.", kw: "guru lks cetak pdf soal kustom sd smp sma" },
      { id: "mod-psikotes", route: "/cpns/psikotes", track: "PSIKOTES", title: "Suite Psikotes, Kesamaptaan & Panduan Wawancara STAR", snippet: "Mini Kraepelin/Pauli, kalkulator kesamaptaan, 12+ contoh wawancara STAR & timer 2 menit.", kw: "psikotes wawancara star kraepelin pauli kesamaptaan" },
      { id: "mod-kedinasan", route: "/kedinasan", track: "KEDINASAN", title: "Direktori 8 Sekolah Kedinasan Indonesia", snippet: "PKN STAN, STIS, STMKG, IPDN, SSN, STIN, Kemenhub, Poltekpin.", kw: "kedinasan stis stmkg ipdn ssn stin kemenhub poltekpin" },
      { id: "mod-flashcard", route: "/flashcard", track: "UMUM", title: "Flashcard Kilat (Active Recall Balik Kartu)", snippet: "UUD 1945, BerAKHLAK, EYD V, Rumus SMP–SMA, SAP PKN STAN.", kw: "flashcard kartu hafalan active recall berakhlak uud eyd" },
      { id: "mod-cheatsheet", route: "/cheatsheet", track: "UMUM", title: "Cheat Sheet 1 Halaman A4 (Ringkasan H-1 Ujian)", snippet: "Rumus cepat TIU, Pasal kunci UUD 1945, EYD V, SMP–SMA, dan SAP STAN.", kw: "cheat sheet ringkasan h-1 cetak pdf rumus" }
    ];
    quickModules.forEach((m) => {
      items.push({
        id: m.id,
        route: m.route,
        category: "materi",
        track: m.track,
        trackLabel: "Fitur Cepat",
        badge: "🚀 Modul",
        title: m.title,
        snippet: m.snippet,
        searchText: normalizeText(`${m.title} ${m.snippet} ${m.kw}`)
      });
    });

    const skbList = (src.ABB_SKB_CATALOG && src.ABB_SKB_CATALOG.formations) || [];
    skbList.forEach((f) => {
      items.push({
        id: "skb-" + f.id,
        route: "/cpns/skb",
        category: "materi",
        track: "CPNS",
        trackLabel: "SKB BKN",
        badge: f.klaster || "SKB",
        title: `SKB: ${f.nama}`,
        snippet: (f.kisi || []).join(" • ").slice(0, 150),
        searchText: normalizeText(`skb cpns ${f.nama} ${f.rumpun || ""} ${(f.kisi || []).join(" ")}`)
      });
    });

    const docList = (src.ABB_DOC_INDEX && src.ABB_DOC_INDEX.documents) || [];
    docList.forEach((d) => {
      items.push({
        id: "doc-" + d.id,
        route: "/cpns/indeks-dokumen",
        category: "materi",
        track: d.track || "CPNS",
        trackLabel: "Dokumen Resmi",
        badge: d.ieeeRefNo ? `[${d.ieeeRefNo}]` : "Regulasi",
        title: d.title,
        snippet: (d.excerpt || "").slice(0, 150),
        searchText: normalizeText(`regulasi dokumen ${d.title} ${d.excerpt || ""} ${d.track || ""}`)
      });
    });

    return items;
  }

  function scoreItem(item, tokens, fullQuery) {
    if (!tokens.length) return 1;
    const text = item.searchText;
    const titleNorm = normalizeText(item.title);
    let score = 0;

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (!text.includes(tok)) return 0; // Require all tokens (AND matching)
      score += 10;
      if (titleNorm.includes(tok)) score += 15;
    }
    if (fullQuery && titleNorm.includes(fullQuery)) score += 25;
    if (item.labId) score += 8; // Boost interactive formula labs slightly
    if (item.category === "materi") score += 4;
    return score;
  }

  function searchCatalog(index, query, opts) {
    const options = opts || {};
    const category = options.category || "ALL";
    const track = options.track || "ALL";
    const limit = typeof options.limit === "number" ? options.limit : 30;

    const normQ = normalizeText(query || "");
    const tokens = normQ ? normQ.split(" ").filter(Boolean) : [];

    const scored = [];
    for (let i = 0; i < index.length; i++) {
      const item = index[i];
      if (category !== "ALL" && item.category !== category) continue;
      if (track !== "ALL" && item.track !== track) continue;
      const sc = scoreItem(item, tokens, normQ);
      if (sc > 0) scored.push({ item, score: sc });
    }

    scored.sort((a, b) => b.score - a.score);
    return {
      totalMatched: scored.length,
      results: scored.slice(0, limit).map((x) => x.item)
    };
  }

  // Runtime Browser Controller
  const SearchUI = {
    _index: null,
    isOpen: false,
    query: "",
    category: "ALL",
    track: "ALL",
    activeCursor: 0,
    lastResults: [],

    getIndex(forceRebuild) {
      if (!this._index || forceRebuild) {
        this._index = buildSearchIndex(global);
      }
      return this._index;
    },

    buildSearchIndex,
    searchCatalog,

    ensureModal() {
      if (typeof document === "undefined") return null;
      let modal = document.getElementById("abbGlobalSearchModal");
      if (modal) return modal;

      modal = document.createElement("div");
      modal.id = "abbGlobalSearchModal";
      modal.className = "abb-gsearch-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Pencarian Global ABB");
      modal.style.display = "none";
      modal.innerHTML = `
        <div class="abb-gsearch-dialog">
          <div class="abb-gsearch-top">
            <span class="abb-gsearch-icon" aria-hidden="true">🔍</span>
            <input type="search" id="abbGlobalSearchInput" placeholder="Cari soal, rumus, bab, pasal UUD, atau referensi IEEE (mis. Pythagoras, Hukum Ohm, Pasal 33, TKP)..." autocomplete="off" />
            <kbd class="abb-gsearch-kbd">ESC</kbd>
            <button type="button" class="btn btn-sm" id="abbGlobalSearchClose" aria-label="Tutup pencarian">✕</button>
          </div>
          <div class="abb-gsearch-filters">
            <div class="abb-gsearch-cats" role="tablist" aria-label="Filter kategori pencarian">
              <button type="button" class="abb-gs-pill active" data-cat="ALL">Semua</button>
              <button type="button" class="abb-gs-pill" data-cat="soal">📝 Soal</button>
              <button type="button" class="abb-gs-pill" data-cat="materi">📐 Materi &amp; Rumus</button>
              <button type="button" class="abb-gs-pill" data-cat="referensi">📖 Referensi IEEE</button>
            </div>
            <select id="abbGlobalSearchTrack" aria-label="Filter jalur belajar">
              <option value="ALL">Semua Jalur (SD–STAN)</option>
              <option value="SD">SD (Kelas 1–6)</option>
              <option value="SMP">SMP (Kelas 7–9)</option>
              <option value="SMA">SMA (Kelas 10–12)</option>
              <option value="SNBT">UTBK-SNBT</option>
              <option value="STAN">PKN STAN (SKD)</option>
            </select>
          </div>
          <div class="abb-gsearch-meta" id="abbGlobalSearchMeta"></div>
          <div class="abb-gsearch-list" id="abbGlobalSearchList" role="listbox"></div>
          <div class="abb-gsearch-footer">
            <span>↑↓ Pilih • Enter Buka • Esc Tutup</span>
            <span>100% Pencarian Offline Lokal</span>
          </div>
        </div>
      `;

      modal.addEventListener("click", (e) => {
        if (e.target === modal) this.close();
      });
      document.body.appendChild(modal);

      const input = document.getElementById("abbGlobalSearchInput");
      const closeBtn = document.getElementById("abbGlobalSearchClose");
      const trackSel = document.getElementById("abbGlobalSearchTrack");

      input.addEventListener("input", () => {
        this.query = input.value;
        this.activeCursor = 0;
        this.renderResults();
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (this.lastResults.length) {
            this.activeCursor = (this.activeCursor + 1) % this.lastResults.length;
            this.highlightCursor();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (this.lastResults.length) {
            this.activeCursor = (this.activeCursor - 1 + this.lastResults.length) % this.lastResults.length;
            this.highlightCursor();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (this.lastResults[this.activeCursor]) {
            this.jumpToResult(this.activeCursor);
          }
        }
      });

      closeBtn.addEventListener("click", () => this.close());
      trackSel.addEventListener("change", () => {
        this.track = trackSel.value;
        this.activeCursor = 0;
        this.renderResults();
      });

      modal.querySelectorAll(".abb-gs-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.category = btn.getAttribute("data-cat") || "ALL";
          modal.querySelectorAll(".abb-gs-pill").forEach((b) => b.classList.toggle("active", b === btn));
          this.activeCursor = 0;
          this.renderResults();
        });
      });

      return modal;
    },

    open(prefillQuery) {
      const modal = this.ensureModal();
      if (!modal) return;
      this.getIndex(false);
      modal.style.display = "flex";
      this.isOpen = true;
      const input = document.getElementById("abbGlobalSearchInput");
      if (typeof prefillQuery === "string") {
        this.query = prefillQuery;
        input.value = prefillQuery;
      }
      this.activeCursor = 0;
      this.renderResults();
      setTimeout(() => {
        input.focus();
        input.select();
      }, 30);
    },

    close() {
      const modal = document.getElementById("abbGlobalSearchModal");
      if (modal) modal.style.display = "none";
      this.isOpen = false;
    },

    highlightCursor() {
      const rows = document.querySelectorAll("#abbGlobalSearchList .abb-gs-row");
      rows.forEach((row, idx) => {
        row.classList.toggle("active", idx === this.activeCursor);
        if (idx === this.activeCursor) {
          row.scrollIntoView({ block: "nearest" });
        }
      });
    },

    renderResults() {
      const listEl = document.getElementById("abbGlobalSearchList");
      const metaEl = document.getElementById("abbGlobalSearchMeta");
      if (!listEl || !metaEl) return;

      const idx = this.getIndex(false);
      const { totalMatched, results } = searchCatalog(idx, this.query, {
        category: this.category,
        track: this.track,
        limit: 25
      });

      this.lastResults = results;
      metaEl.textContent = this.query.trim()
        ? `Ditemukan ${totalMatched} hasil (menampilkan ${results.length}) dari ${idx.length} item terindeks`
        : `Total ${idx.length} item siap dicari (Soal SD–PKN STAN, Materi & Lab Rumus, 196 Referensi IEEE)`;

      if (!results.length) {
        listEl.innerHTML = `
          <div class="abb-gs-empty">
            Tidak ada hasil yang cocok untuk "<strong>${escHtml(this.query)}</strong>". Coba kata kunci lebih umum (mis. <em>Pythagoras</em>, <em>Hukum Ohm</em>, <em>Pasal 23</em>, <em>Integral</em>, <em>TKP</em>).
          </div>`;
        return;
      }

      listEl.innerHTML = results.map((item, i) => `
        <button type="button" class="abb-gs-row ${i === this.activeCursor ? "active" : ""}" role="option" onclick="window.ABB_GLOBAL_SEARCH.jumpToResult(${i})">
          <div class="abb-gs-row-head">
            <span class="abb-gs-track track-${(item.track || "umum").toLowerCase()}">${escHtml(item.trackLabel)}</span>
            <span class="abb-gs-badge">${escHtml(item.badge)}</span>
            <strong class="abb-gs-title">${escHtml(item.title)}</strong>
          </div>
          <div class="abb-gs-snippet">${escHtml(item.snippet)}</div>
        </button>
      `).join("");
    },

    jumpToResult(idx) {
      const item = this.lastResults[idx];
      if (!item || typeof app === "undefined") return;
      this.close();

      // 1. IEEE Reference
      if (item.category === "referensi") {
        if (!app.activeMode || app.activeMode === "HOME" || app.activeMode === "SMP" || app.activeMode === "SMA") {
          app.selectMode("STAN", "referensi");
        } else {
          app.switchTab("referensi");
        }
        setTimeout(() => {
          const refInput = document.getElementById("refSearchInput") || document.getElementById("refSearch");
          if (refInput) {
            refInput.value = String(item.refNo || "");
            refInput.dispatchEvent(new Event("input"));
          }
          if (typeof app.showToast === "function") app.showToast(`📖 Membuka Referensi IEEE [${item.refNo}]`);
        }, 80);
        return;
      }

      // 1b. Direct Clean URL Route jump (SKB, Doc Index, Flashcard, Cheat Sheet, Guru, Psikotes, PPPK, TKA)
      if (item.route) {
        if (typeof app.navigateRoute === "function") app.navigateRoute(item.route);
        else if (window.AbbRouter) window.AbbRouter.navigate(item.route);
        if (typeof app.showToast === "function") app.showToast(`🚀 Membuka ${item.title}`);
        return;
      }

      // 2. Interactive Formula Lab
      if (item.labId) {
        app.openSmpSmaGrade(item.grade || 8, "materi");
        setTimeout(() => {
          if (window.ABB_SMPSMA_LABS && typeof window.ABB_SMPSMA_LABS.focusLab === "function") {
            window.ABB_SMPSMA_LABS.focusLab(item.labId);
          }
          if (typeof app.showToast === "function") app.showToast(`🧪 Membuka ${item.title}`);
        }, 80);
        return;
      }

      // 3. Materi / Formulas
      if (item.category === "materi") {
        if (item.track === "SMP" || item.track === "SMA") {
          app.openSmpSmaGrade(item.grade || (item.track === "SMP" ? 8 : 11), "materi");
          setTimeout(() => {
            if (window.ABB_SMPSMA_LABS && typeof window.ABB_SMPSMA_LABS.setMateriPanel === "function") {
              window.ABB_SMPSMA_LABS.setMateriPanel("ringkasan");
            }
            const accs = document.querySelectorAll("#smpsmaStageContainer details.materi-acc");
            if (typeof item.modIdx === "number" && accs[item.modIdx]) {
              accs[item.modIdx].open = true;
              accs[item.modIdx].scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 90);
        } else {
          app.selectMode(item.track === "SNBT" ? "SNBT" : "STAN", "materi");
          if (typeof app.showToast === "function") app.showToast(`📐 Membuka Materi: ${item.title}`);
        }
        return;
      }

      // 4. Question Navigation across all 5 tracks
      if (item.track === "SMP" || item.track === "SMA") {
        app.smpsmaMapelFilter = "ALL";
        app.smpsmaDiffFilter = "ALL";
        app.smpsmaSearch = "";
        app.openSmpSmaGrade(item.grade, "belajar");
        setTimeout(() => {
          const list = typeof app.smpsmaGetFiltered === "function" ? app.smpsmaGetFiltered() : [];
          const foundIdx = list.findIndex((q) => q && q.id === item.rawId);
          if (foundIdx >= 0) {
            const key = "abb_smpsma_k" + item.grade + "_v16";
            try {
              const saved = JSON.parse(localStorage.getItem(key) || "{}");
              saved.index = foundIdx;
              localStorage.setItem(key, JSON.stringify(saved));
            } catch (_) {}
            app.renderSmpSmaStageOnly();
          }
          if (typeof app.showToast === "function") app.showToast(`📝 Melompat ke ${item.trackLabel}: ${item.title}`);
        }, 80);
        return;
      }

      if (item.track === "SD") {
        if (typeof app.openSdClass === "function") {
          app.openSdClass(item.grade || 1);
          setTimeout(() => {
            if (typeof app.showToast === "function") app.showToast(`🎒 Membuka SD Kelas ${item.grade}: ${item.title}`);
          }, 80);
        } else {
          app.selectMode("SD", "belajar");
        }
        return;
      }

      // STAN or SNBT question
      app.selectMode(item.track === "SNBT" ? "SNBT" : "STAN", "belajar");
      setTimeout(() => {
        const subSel = document.getElementById("studySubtes");
        const difSel = document.getElementById("studyDiff");
        const srch = document.getElementById("studySearch");
        if (subSel) subSel.value = "ALL";
        if (difSel) difSel.value = "ALL";
        if (srch) srch.value = "";
        if (typeof app.applyStudyFilters === "function") app.applyStudyFilters();

        const foundIdx = (app.studyFiltered || []).findIndex((q) => q && q.id === item.rawId);
        if (foundIdx >= 0 && typeof app.getCurrentProgress === "function") {
          app.getCurrentProgress().index = foundIdx;
          if (typeof app.renderStudyQuestion === "function") app.renderStudyQuestion();
        }
        if (typeof app.showToast === "function") app.showToast(`📝 Melompat ke soal ${item.trackLabel}: ${item.title}`);
      }, 90);
    },

    injectHeaderTrigger() {
      if (typeof document === "undefined") return;
      if (document.getElementById("abbGlobalSearchBtn")) return;
      const themeBtn = document.getElementById("themeBtn");
      const controls = themeBtn ? themeBtn.parentElement : document.querySelector(".header-controls, header .controls");
      if (!controls) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "abbGlobalSearchBtn";
      btn.className = "btn btn-sm abb-gsearch-trigger";
      btn.title = "Cari soal, rumus, dan referensi IEEE di semua jalur (Ctrl+K)";
      btn.innerHTML = `🔍 Cari <span class="abb-gsearch-shortcut">Ctrl+K</span>`;
      btn.addEventListener("click", () => this.open());

      const firstBtn = controls.querySelector("button");
      if (firstBtn && firstBtn.id === "backHomeBtn") {
        firstBtn.insertAdjacentElement("afterend", btn);
      } else {
        controls.insertBefore(btn, controls.firstChild);
      }
    },

    bindHotkeys() {
      if (typeof document === "undefined" || this._hotkeysBound) return;
      this._hotkeysBound = true;
      document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          if (this.isOpen) this.close();
          else this.open();
        } else if (e.key === "Escape" && this.isOpen) {
          e.preventDefault();
          this.close();
        }
      });
    }
  };

  global.ABB_GLOBAL_SEARCH = SearchUI;

  if (typeof document !== "undefined") {
    const boot = () => {
      SearchUI.injectHeaderTrigger();
      SearchUI.bindHotkeys();
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
