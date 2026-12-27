"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const http = require("node:http");
const { createApp } = require("./server");

const JS_DIR = path.join(__dirname, "ABB-Aplikasi-Belajar-Bersama-v15", "src", "js");

function loadScript(ctx, filename) {
  const code = fs.readFileSync(path.join(JS_DIR, filename), "utf8");
  vm.runInContext(code, ctx, { filename });
}

test("AbbRouter matches clean URLs, redirects /sscasn, and parses dynamic grade routes", () => {
  const ctx = { console, RegExp, String, Number, Array, Object };
  vm.createContext(ctx);
  loadScript(ctx, "29-abb-router.js");
  const R = ctx.AbbRouter;
  assert.ok(R);
  assert.equal(R.matchRoute("/sscasn").path, "/cpns");
  assert.match(R.matchRoute("/cpns/materi-twk-skd").title, /TWK SKD CPNS Tahun 2026/i);
  assert.match(R.matchRoute("/cpns/skb").title, /SKB CPNS 2026/i);
  assert.match(R.matchRoute("/cpns/soal-skd-cpns").title, /SKD CPNS 2026/i);
  const g3 = R.matchRoute("/sekolah/sd/kelas-3");
  assert.equal(g3.action.type, "grade");
  assert.equal(g3.action.level, "SD");
  assert.equal(g3.action.grade, 3);
});

test("Separate SKD passing grade pathways (CPNS 674/2026 vs PKN STAN 406/2026)", () => {
  const ctx = { console, Math, Number, Array, Object };
  vm.createContext(ctx);
  loadScript(ctx, "25-tryout-official-modes.js");
  const { evaluateSkdResult } = ctx.ABB_OFFICIAL_TRYOUT;

  // Score with TKP=160 fails CPNS_UMUM (requires 166) but PASSES STAN_REGULER (requires 156)!
  const cpnsRes = evaluateSkdResult({ TWK: 80, TIU: 95, TKP: 160 }, "CPNS_UMUM");
  const stanRes = evaluateSkdResult({ TWK: 80, TIU: 95, TKP: 160 }, "STAN_REGULER");
  assert.equal(cpnsRes.passed, false);
  assert.equal(stanRes.passed, true);

  // Cumlaude requires Total >= 311 and TIU >= 85
  assert.equal(evaluateSkdResult({ TWK: 110, TIU: 90, TKP: 120 }, "CPNS_CUMLAUDE").passed, true);
  assert.equal(evaluateSkdResult({ TWK: 130, TIU: 80, TKP: 130 }, "CPNS_CUMLAUDE").passed, false);

  // Disabilitas & Papua require Total >= 286 and TIU >= 60
  assert.equal(evaluateSkdResult({ TWK: 100, TIU: 65, TKP: 130 }, "CPNS_DISABILITAS").passed, true);
  assert.equal(evaluateSkdResult({ TWK: 120, TIU: 55, TKP: 150 }, "CPNS_PAPUA").passed, false);
});

test("Document index stays < 200 KB, IEEE refs add exact 106 entries [197]-[302], SKB catalog builds prompts", () => {
  const idxPath = path.join(JS_DIR, "30-sscasn-doc-index.js");
  assert.ok(fs.statSync(idxPath).size < 200 * 1024);

  const ctx = { console, Set, Array, Object, String, RegExp, Math };
  vm.createContext(ctx);
  loadScript(ctx, "30-sscasn-doc-index.js");
  loadScript(ctx, "32-skb-catalog.js");
  loadScript(ctx, "34-refs-sscasn-ieee.js");
  loadScript(ctx, "35-bm25-search.js");

  assert.ok(ctx.ABB_DOC_INDEX.documents.length >= 15);
  assert.equal(ctx.ABB_REFS_197_302.length, 106);
  assert.equal(ctx.ABB_REFS_197_302[0].no, 197);
  assert.equal(ctx.ABB_REFS_197_302[105].no, 302);

  const skb = ctx.ABB_SKB_CATALOG.search("Pranata Komputer", "JF Keahlian");
  assert.equal(skb.length, 1);
  assert.match(ctx.ABB_SKB_CATALOG.buildAiPrompt(skb[0]), /Pranata Komputer/);

  // BM25 synonym expansion finds UU PDP when searching "data"
  const hits = ctx.AbbBm25Search.rank(ctx.ABB_DOC_INDEX.documents, "data pribadi", d => `${d.title} ${d.excerpt} ${d.keywords.join(" ")}`);
  assert.ok(hits.length > 0);
  assert.equal(hits[0].doc.id, "DOC-UU-PDP-2022");
});

test("Expansion suites evaluate PPPK, TKA MCMA, Kesamaptaan, and .abbpack.json Quality Gate", () => {
  const ctx = { console, Math, Set, Array, Object, Number, String, JSON, RegExp };
  vm.createContext(ctx);
  loadScript(ctx, "38-expansion-suites.js");
  const E = ctx.AbbExpansionSuites;

  assert.ok(E.PPPK_QUESTIONS.length >= 24);
  const allBest = {};
  E.PPPK_QUESTIONS.forEach((_, idx) => { allBest[idx] = 0; });
  assert.equal(E.evaluatePppk(allBest).pct, 100);
  assert.equal(E.evaluateTkaMcma([2, 0], [0, 2]), true);
  assert.equal(E.evaluateTkaMcma([0, 1], [0, 2]), false);
  assert.ok(E.evaluateKesamaptaan({ lari12m: 2800, pushUp: 40, sitUp: 40 }).avg >= 80);
  assert.ok(E.INTERVIEW_BANK.length >= 12);
  assert.equal(E.evaluateStarSelfCheck([true, true, true, true, true]).score, 100);
  assert.ok(E.TKA_PACKS.SD && E.TKA_PACKS.SMP && E.TKA_PACKS.SMA);

  const badPack = E.validateAbbPack({ questions: [{ soal: "Tes", opsi: ["a", "b", "c", "d"], pembahasan: "Opsi A benar." }] });
  assert.equal(badPack.ok, false);
  const goodPack = E.validateAbbPack({ questions: [{ soal: "Tes", opsi: ["a", "b", "c", "d"], pembahasan: "Pilihan tersebut tepat sesuai kaidah." }] });
  assert.equal(goodPack.ok, true);
});

test("v19 SMP/SMA IEEE bibliography [303]-[360], unified homepage, and study boosters", () => {
  const ctx = { console, Math, Date, Set, Map, Array, Object, Number, String, JSON, RegExp, isNaN, parseInt, parseFloat };
  ctx.window = ctx;
  ctx.IEEE_REFERENCES_V12 = [];
  ctx.VERIFIED_REFERENCES = [];
  vm.createContext(ctx);
  loadScript(ctx, "39-refs-smp-sma-ieee.js");
  loadScript(ctx, "40-v19-study-boosters.js");

  assert.equal(ctx.ABB_REFS_303_360.length, 58);
  const nos = new Set(ctx.ABB_REFS_303_360.map(r => r.no));
  assert.equal(nos.size, 58);
  assert.equal(Math.min(...nos), 303);
  assert.equal(Math.max(...nos), 360);
  [7, 8, 9, 10, 11, 12].forEach(k => {
    assert.ok(ctx.getSmpSmaRef(k, "Matematika").ieeeRefNos.length >= 1);
  });
  assert.ok(ctx.getSmpSmaRef(11, "Fisika").ieeeRefNos.includes(357)); // OpenStax Physics

  // Unified homepage check (v20+): no duplicate .home-cat-grid, 2 unified .home-section-block (sekolah + sscasn_kedinasan)
  const html = fs.readFileSync(path.join(__dirname, "ABB-Aplikasi-Belajar-Bersama-v15", "index.html"), "utf8");
  assert.equal(html.includes('class="home-cat-grid"'), false);
  const blocks = html.match(/class="home-section-block"\s+data-home-cat="(sekolah|sscasn_kedinasan[^"]*)"/g) || [];
  assert.equal(blocks.length, 2);
  assert.ok(html.includes('id="refTabSMP"') && html.includes('id="refTabSMA"'));

  // Study boosters check
  assert.ok(Object.keys(ctx.AbbBoosters.FLASHCARD_DECKS).length >= 5);
  assert.ok(ctx.AbbBoosters.DOC_CHECKLISTS.CPNS.length >= 5);
  const svg = ctx.AbbBoosters.buildScoreTrendSvg([320, 360, 410], 311, "CPNS");
  assert.ok(svg.includes("<svg") && svg.includes("polyline"));
});

test("2026 bank expansion adds BARU 2026 SVG Matriks 3x3 items with 5 opsiSvg thumbnails", () => {
  const ctx = { console, Math, Date, Set, Map, Array, Object, Number, String, JSON, RegExp, isNaN, parseInt, parseFloat };
  vm.createContext(ctx);
  loadScript(ctx, "02-data-stan.js");
  loadScript(ctx, "03-gen-stan.js");
  loadScript(ctx, "31-sscasn-bank-2026.js");

  const sq = vm.runInContext("STATIC_QUESTIONS", ctx);
  const matriks = sq.filter(q => q.aspek && q.aspek.includes("Matriks 3×3"));
  assert.ok(matriks.length >= 2);
  matriks.forEach(m => {
    assert.ok(m.svg && m.svg.includes("<svg"));
    assert.equal(m.opsiSvg.length, 5);
  });

  // Procedural generator BARU 2026 check
  const gen = vm.runInContext("QuestionGenerator.generateTiuMatriks3x3Svg()", ctx);
  assert.equal(gen.opsiSvg.length, 5);
  assert.equal(gen.isBaru2026, true);
});

test("Express 5 server serves clean URL deep links with HTTP 200 and dynamic title, and 404 for missing JS", async () => {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;

  const get = (p) => new Promise((resolve, reject) => {
    http.get({ hostname: "127.0.0.1", port, path: p }, (res) => {
      let body = "";
      res.on("data", c => { body += c; });
      res.on("end", () => resolve({ status: res.statusCode, body }));
    }).on("error", reject);
  });

  try {
    const twk = await get("/cpns/materi-twk-skd");
    assert.equal(twk.status, 200);
    assert.match(twk.body, /<title>Rangkuman Materi TWK SKD CPNS Tahun 2026/);

    const skb = await get("/cpns/skb");
    assert.equal(skb.status, 200);
    assert.match(skb.body, /<title>Materi dan Soal SKB CPNS 2026/);

    const missing = await get("/src/js/does-not-exist.js");
    assert.equal(missing.status, 404);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
