/* ============================================================================
   ABB — Aplikasi Belajar Bersama v15.0 | Service Worker (Offline-First PWA)
   © 2026 Reynaldi Julian (reynaldijulian05@gmail.com)
   Cache Version: abb-cache-v15-20261214
   ============================================================================ */
"use strict";

const CACHE_NAME = "abb-cache-v23-0-20261227";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./src/css/01-base-layout.css",
  "./src/css/02-features.css",
  "./src/css/03-sd-mode.css",
  "./src/css/04-v13-v14-ui.css",
  "./src/css/05-print.css",
  "./src/css/06-v16-smp-sma-ux.css",
  "./src/css/07-v17-labs-search-dark.css",
  "./src/css/08-v18-sscasn-router-workspace.css",
  "./src/css/09-v19-ui-polish.css",
  "./src/css/10-v21-fluid-responsive.css",
  "./src/css/11-v22-calm-pro-shell.css",
  "./src/css/12-v23-rich-math-table.css",
  "./src/js/01-engine-v13.js",
  "./src/js/02-data-stan.js",
  "./src/js/03-gen-stan.js",
  "./src/js/04-library-stan.js",
  "./src/js/05-gen-snbt.js",
  "./src/js/06-data-snbt.js",
  "./src/js/07-app-core.js",
  "./src/js/08-visual-engine.js",
  "./src/js/09-difficulty-audio.js",
  "./src/js/10-learning-science.js",
  "./src/js/11-integrity-brand.js",
  "./src/js/12-sd-mode-ieee.js",
  "./src/js/13-session-adapter.js",
  "./src/js/14-tryout-sd.js",
  "./src/js/15-difficulty-dok.js",
  "./src/js/16-refs-catalog.js",
  "./src/js/17-tts-pro.js",
  "./src/js/18-print-controller.js",
  "./src/js/39-refs-smp-sma-ieee.js",
  "./src/js/20-smp-sma-data.js",
  "./src/js/24-smpsma-diagrams-bank.js",
  "./src/js/21-scratchpad.js",
  "./src/js/22-smp-sma-controller.js",
  "./src/js/23-ux-polish-init.js",
  "./src/js/25-tryout-official-modes.js",
  "./src/js/26-global-search.js",
  "./src/js/27-smpsma-labs-lks.js",
  "./src/js/28-tryout-pacing-remedial.js",
  "./src/js/29-abb-router.js",
  "./src/js/30-sscasn-doc-index.js",
  "./src/js/31-sscasn-bank-2026.js",
  "./src/js/32-skb-catalog.js",
  "./src/js/33-lazy-loader.js",
  "./src/js/34-refs-sscasn-ieee.js",
  "./src/js/35-bm25-search.js",
  "./src/js/36-sscasn-workspace-ui.js",
  "./src/js/37-tryout-cat-2026.js",
  "./src/js/38-expansion-suites.js",
  "./src/js/40-v19-study-boosters.js",
  "./src/js/41-kedinasan-refs-ieee.js",
  "./src/js/42-kedinasan-banks-data.js",
  "./src/js/43-kedinasan-workspaces-ui.js",
  "./src/js/44-universal-question-studio.js",
  "./src/js/45-kedinasan-parametric-gen.js",
  "./src/js/46-public-question-index.js",
  "./src/js/47-v22-app-shell.js",
  "./src/js/48-rich-math-table-visuals.js",
  "./src/js/49-rich-visual-bank-v23.js",
  "./src/js/19-pwa-runtime.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Hanya cache asset dari origin yang sama; API eksternal (Gemini/YouTube) langsung ke jaringan
  if (url.origin !== self.location.origin) return;

  // Navigasi HTML: network-first agar pembaruan segera masuk, fallback ke cache saat offline
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put("./index.html", clone));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Aset statis (CSS, JS, ikon): network-first dengan fallback cache agar HTML & JS/CSS selalu sinkron saat online
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
