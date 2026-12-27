/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/33-lazy-loader.js */
/* ============================================================================
   PROGRESSIVE LAZY-LOADER REGISTRY
   - Pada mode modular HTTP/HTTPS, mendukung pemuatan bertahap & status cache
   - Pada dist/index.html standalone (file://), langsung mengembalikan resolved
     tanpa error jaringan
   ============================================================================ */
(function initAbbLazyLoader(global) {
  "use strict";
  const loaded = new Map();
  const PACKS = {
    "sscasn-docs": "./src/js/30-sscasn-doc-index.js",
    "sscasn-bank-2026": "./src/js/31-sscasn-bank-2026.js",
    "skb-catalog": "./src/js/32-skb-catalog.js",
    "ieee-refs-302": "./src/js/34-refs-sscasn-ieee.js",
    "bm25-search": "./src/js/35-bm25-search.js",
    "expansion-suites": "./src/js/38-expansion-suites.js"
  };

  function isLoaded(packName) {
    if (packName === "sscasn-docs" && global.ABB_DOC_INDEX) return true;
    if (packName === "sscasn-bank-2026" && global.ABB_SSCASN_BANK_2026_LOADED) return true;
    if (packName === "skb-catalog" && global.ABB_SKB_CATALOG) return true;
    if (packName === "ieee-refs-302" && global.ABB_REFS_197_302) return true;
    if (packName === "bm25-search" && global.AbbBm25Search) return true;
    if (packName === "expansion-suites" && global.AbbExpansionSuites) return true;
    return loaded.has(packName);
  }

  function ensurePack(packName) {
    if (isLoaded(packName)) return Promise.resolve(true);
    const url = PACKS[packName];
    if (!url || typeof document === "undefined") return Promise.resolve(false);
    if (loaded.has(packName)) return loaded.get(packName);
    const p = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
    loaded.set(packName, p);
    return p;
  }

  global.AbbLazyLoader = { PACKS, isLoaded, ensurePack };
})(typeof window !== "undefined" ? window : globalThis);
