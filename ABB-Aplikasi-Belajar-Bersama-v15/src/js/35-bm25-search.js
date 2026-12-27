/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/35-bm25-search.js */
/* ============================================================================
   OFFLINE HYBRID BM25 + INDONESIAN STEMMER & LEGAL/ASN SYNONYM SEARCH (< 5 KB)
   Digunakan oleh Indeks Dokumen, Global Search, dan Daftar Pustaka IEEE (302)
   ============================================================================ */
(function initAbbBm25(global) {
  "use strict";

  const SYNONYMS = {
    pg: ["ambang", "batas", "passing", "grade", "minimal"],
    "passing": ["ambang", "batas", "pg"],
    pajak: ["perpajakan", "hpp", "djp", "pph", "ppn"],
    data: ["pdp", "sdi", "privasi", "metadata"],
    digital: ["tik", "spbe", "siber", "elektronik", "daring"],
    anti: ["radikalisme", "intoleransi", "ekstremisme"],
    korupsi: ["tipikor", "gratifikasi", "integritas"],
    asn: ["pns", "cpns", "pppk", "berakhlak"],
    eyd: ["ejaan", "kbbi", "baku", "kalimat"],
    tka: ["asesmen", "pusmendik", "mcma"],
    stan: ["kedinasan", "pkn", "kemenkeu", "sap"]
  };

  function stemId(w) {
    let s = w.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (s.length <= 4) return s;
    s = s.replace(/(kannya|annya|kan|an|nya|i)$/, "");
    if (s.length > 5) s = s.replace(/^(meng|meny|men|mem|me|peng|peny|pen|pem|ber|ter|per|di|ke|se)/, "");
    return s;
  }

  function tokenize(text) {
    const raw = String(text || "").toLowerCase().match(/[a-z0-9]+/g) || [];
    const out = [];
    for (const w of raw) {
      if (w.length < 2) continue;
      out.push(w);
      const st = stemId(w);
      if (st && st !== w && st.length >= 2) out.push(st);
    }
    return out;
  }

  function expandQuery(query) {
    const base = tokenize(query);
    const expanded = new Set(base);
    for (const t of base) {
      if (SYNONYMS[t]) SYNONYMS[t].forEach(s => expanded.add(s));
    }
    return Array.from(expanded);
  }

  function rank(docs, query, textGetter, limit = 30) {
    const qTokens = expandQuery(query);
    if (!qTokens.length) return docs.slice(0, limit).map(d => ({ doc: d, score: 1 }));
    const N = docs.length || 1;
    const docTokens = docs.map(d => tokenize(textGetter(d)));
    const avgDl = docTokens.reduce((a, b) => a + b.length, 0) / N || 1;
    const df = {};
    docTokens.forEach(toks => {
      new Set(toks).forEach(t => { df[t] = (df[t] || 0) + 1; });
    });
    const k1 = 1.2;
    const b = 0.75;
    const results = [];
    for (let i = 0; i < N; i++) {
      const toks = docTokens[i];
      if (!toks.length) continue;
      const tf = {};
      toks.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
      let score = 0;
      for (const qt of qTokens) {
        const f = tf[qt] || 0;
        if (!f) continue;
        const idf = Math.log(1 + (N - (df[qt] || 0) + 0.5) / ((df[qt] || 0) + 0.5));
        score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + b * (toks.length / avgDl))));
      }
      if (score > 0) results.push({ doc: docs[i], score });
    }
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit);
  }

  global.AbbBm25Search = { stemId, tokenize, expandQuery, rank };
})(typeof window !== "undefined" ? window : globalThis);
