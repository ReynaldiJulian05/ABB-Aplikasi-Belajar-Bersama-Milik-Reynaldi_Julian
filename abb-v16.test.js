"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const http = require("node:http");

const { createApp } = require("./server");

const APP_ROOT = path.join(__dirname, "ABB-Aplikasi-Belajar-Bersama-v15");

function loadSmpSmaDataWithDiagrams() {
  const codeBase = fs.readFileSync(path.join(APP_ROOT, "src/js/20-smp-sma-data.js"), "utf8");
  const codeDiag = fs.readFileSync(path.join(APP_ROOT, "src/js/24-smpsma-diagrams-bank.js"), "utf8");
  const sandbox = {
    window: {},
    STATIC_QUESTIONS: [],
    SNBT_QUESTIONS: [],
    Math, Date, Number, String, Array, Object, Set, Map, JSON, console
  };
  sandbox.globalThis = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(codeBase, sandbox, { filename: "20-smp-sma-data.js" });
  vm.runInContext(codeDiag, sandbox, { filename: "24-smpsma-diagrams-bank.js" });
  return {
    data: sandbox.window.ABB_SMPSMA_DATA,
    visuals: sandbox.window.ABB_SMPSMA_VISUALS,
    extraStan: sandbox.STATIC_QUESTIONS,
    extraSnbt: sandbox.SNBT_QUESTIONS
  };
}

function loadScratchpadModule() {
  const code = fs.readFileSync(path.join(APP_ROOT, "src/js/21-scratchpad.js"), "utf8");
  const sandbox = {
    window: { innerWidth: 1440 },
    document: {
      getElementById: () => null,
      createElement: () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {} } }),
      body: { appendChild() {}, classList: { toggle() {} } },
      addEventListener() {}
    },
    console
  };
  sandbox.globalThis = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: "21-scratchpad.js" });
  return sandbox.window.AbbScratchpad;
}

function loadOfficialTryOutModule() {
  const code = fs.readFileSync(path.join(APP_ROOT, "src/js/25-tryout-official-modes.js"), "utf8");
  const sandbox = {
    window: {},
    Math, Number, String, Array, Object, console
  };
  sandbox.globalThis = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: "25-tryout-official-modes.js" });
  return sandbox.window.ABB_OFFICIAL_TRYOUT;
}

test("Expanded SMP & SMA banks expose full Kurikulum Merdeka subjects and SVG diagrams", () => {
  const { data, visuals } = loadSmpSmaDataWithDiagrams();
  assert.ok(data, "window.ABB_SMPSMA_DATA must be defined");
  assert.ok(visuals, "window.ABB_SMPSMA_VISUALS must be defined");

  assert.equal(data.SMP_SUBJECTS.length, 6, "SMP must have 6 core subjects");
  assert.equal(data.SMA_SUBJECTS.length, 11, "SMA must have 11 core + elective subjects");
  assert.ok(data.SMP_CURATED_QUESTIONS.length >= 47, `Expected >=47 curated SMP questions, got ${data.SMP_CURATED_QUESTIONS.length}`);
  assert.ok(data.SMA_CURATED_QUESTIONS.length >= 51, `Expected >=51 curated SMA questions, got ${data.SMA_CURATED_QUESTIONS.length}`);

  for (const grade of [7, 8, 9, 10, 11, 12]) {
    assert.ok(data.GRADE_META[grade], `GRADE_META missing for grade ${grade}`);
    const qs = data.getCuratedByGrade(grade);
    assert.ok(qs.length >= 13, `Grade ${grade} must have >=13 curated questions, got ${qs.length}`);
  }

  // Verify SVG diagrams attached across SMP & SMA banks
  const withSvg = [...data.SMP_CURATED_QUESTIONS, ...data.SMA_CURATED_QUESTIONS].filter(
    (q) => typeof q.visualSvg === "string" && q.visualSvg.includes("<svg") && q.visualSvg.includes("viewBox=")
  );
  assert.ok(withSvg.length >= 14, `Expected >=14 SMP/SMA questions with SVG diagrams, got ${withSvg.length}`);

  // Verify every SMP and SMA subject is represented
  const smpSet = new Set(data.SMP_CURATED_QUESTIONS.map((q) => q.mapel));
  for (const s of data.SMP_SUBJECTS) assert.ok(smpSet.has(s), `Missing SMP subject: ${s}`);
  const smaSet = new Set(data.SMA_CURATED_QUESTIONS.map((q) => q.mapel));
  for (const s of data.SMA_SUBJECTS) assert.ok(smaSet.has(s), `Missing SMA subject: ${s}`);
});

test("All curated SMP, SMA, extra STAN, and extra SNBT questions have valid structure and unique IDs", () => {
  const { data, extraStan, extraSnbt } = loadSmpSmaDataWithDiagrams();
  assert.equal(extraStan.length, 3);
  assert.equal(extraSnbt.length, 3);

  const allBanks = [
    ...data.SMP_CURATED_QUESTIONS,
    ...data.SMA_CURATED_QUESTIONS,
    ...extraStan,
    ...extraSnbt
  ];

  const seenIds = new Set();
  for (const q of allBanks) {
    assert.ok(q.id && typeof q.id === "string");
    assert.ok(!seenIds.has(q.id), `Duplicate ID: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(typeof q.soal === "string" && q.soal.trim().length > 10);
    assert.ok(Array.isArray(q.opsi) && q.opsi.length >= 4);
    assert.ok(Number.isInteger(q.kunci) && q.kunci >= 0 && q.kunci < q.opsi.length, `Invalid kunci for ${q.id}`);
    assert.ok(typeof q.pembahasan === "string" && q.pembahasan.trim().length > 10);
    for (const opt of q.opsi) {
      assert.ok(typeof opt === "string" && opt.trim().length > 0);
      assert.ok(!opt.includes("NaN") && !opt.includes("undefined"));
    }
  }

  for (const q of data.SMP_CURATED_QUESTIONS) assert.equal(q.opsi.length, 4, `SMP ${q.id} should have 4 options`);
  for (const q of data.SMA_CURATED_QUESTIONS) assert.equal(q.opsi.length, 5, `SMA ${q.id} should have 5 options`);
});

test("Offline procedural generator produces valid, non-NaN questions for grades 7-12", () => {
  const { data } = loadSmpSmaDataWithDiagrams();
  const cases = [
    [7, "Matematika"], [8, "IPA"], [9, "ALL"],
    [10, "Matematika"], [11, "Fisika"], [11, "Kimia"], [12, "Ekonomi"], [12, "ALL"]
  ];

  for (const [grade, subject] of cases) {
    const generated = data.Generator.generate(grade, subject, 5);
    assert.equal(generated.length, 5);
    const expectedOptLen = grade <= 9 ? 4 : 5;
    for (const q of generated) {
      assert.equal(q.kelas, grade);
      assert.equal(q.opsi.length, expectedOptLen);
      assert.ok(q.kunci >= 0 && q.kunci < q.opsi.length);
      assert.ok(!q.soal.includes("NaN") && !q.pembahasan.includes("NaN"));
      assert.equal(new Set(q.opsi).size, q.opsi.length);
    }
  }
});

test("Official SKD Ambang Batas evaluator scores Reguler, Pembibitan, Afirmasi, and Mini-SKD accurately", () => {
  const to = loadOfficialTryOutModule();
  assert.ok(to && typeof to.evaluateSkdResult === "function");

  // Reguler pass
  const regPass = to.evaluateSkdResult({ TWK: 75, TIU: 95, TKP: 172 }, "REGULER");
  assert.equal(regPass.passed, true);
  assert.equal(regPass.subPass.TWK, true);
  assert.equal(regPass.subPass.TIU, true);
  assert.equal(regPass.subPass.TKP, true);
  assert.equal(regPass.margins.TKP, 6);

  // Reguler fail when TKP = 160 (< 166), but Pembibitan passes (>= 156)
  const regFail = to.evaluateSkdResult({ TWK: 75, TIU: 95, TKP: 160 }, "REGULER");
  assert.equal(regFail.passed, false);
  assert.equal(regFail.subPass.TKP, false);

  const pemPass = to.evaluateSkdResult({ TWK: 75, TIU: 95, TKP: 160 }, "PEMBIBITAN");
  assert.equal(pemPass.passed, true);
  assert.equal(pemPass.subPass.TKP, true);

  // Afirmasi pass vs fail
  const afPass = to.evaluateSkdResult({ TWK: 50, TIU: 60, TKP: 180 }, "AFIRMASI");
  assert.equal(afPass.passed, true);
  const afFail = to.evaluateSkdResult({ TWK: 90, TIU: 50, TKP: 180 }, "AFIRMASI");
  assert.equal(afFail.passed, false);

  // Scaled Mini-SKD 30 questions (8 TWK, 10 TIU, 12 TKP)
  const mini = to.evaluateSkdResult({ TWK: 20, TIU: 25, TKP: 48 }, "REGULER", { TWK: 8, TIU: 10, TKP: 12 });
  assert.equal(mini.isScaled, true);
  assert.equal(mini.required.TWK, Math.round(65 * (8 / 30)));
  assert.equal(mini.passed, true);
});

test("UTBK-SNBT Section-Timer state machine locks completed subtests and advances cleanly across all 7 subtests", () => {
  const to = loadOfficialTryOutModule();
  const defs = to.SNBT_SECTION_BLUEPRINT.map((bp) => ({
    code: bp.code,
    name: bp.name,
    count: bp.sprintQ,
    minutes: bp.sprintMin
  }));

  const st = to.createSectionTimerState(defs);
  assert.equal(st.sections.length, 7);
  assert.equal(st.activeSectionIdx, 0);
  assert.equal(st.sections[0].startIdx, 0);
  assert.equal(st.sections[0].endIdx, 3);
  assert.equal(st.sections[6].endIdx, 27);
  assert.equal(st.sectionRemainingSec, 4 * 60);

  // Advance through subtests 0 -> 5
  for (let i = 0; i < 6; i++) {
    const res = to.advanceSection(st);
    assert.equal(res.finished, false);
    assert.equal(st.sections[i].locked, true);
    assert.equal(st.activeSectionIdx, i + 1);
    assert.equal(st.sectionRemainingSec, defs[i + 1].minutes * 60);
  }

  // Final advance finishes exam
  const end = to.advanceSection(st);
  assert.equal(end.finished, true);
  assert.equal(st.sections[6].locked, true);
  assert.equal(st.finished, true);
});

test("Scratchpad math-subject detector accurately highlights calculation subjects", () => {
  const pad = loadScratchpadModule();
  assert.ok(pad && typeof pad.isMathSubject === "function");
  assert.equal(pad.isMathSubject("TIU"), true);
  assert.equal(pad.isMathSubject("PK"), true);
  assert.equal(pad.isMathSubject("PM"), true);
  assert.equal(pad.isMathSubject("Matematika"), true);
  assert.equal(pad.isMathSubject("Fisika"), true);
  assert.equal(pad.isMathSubject("TWK"), false);
  assert.equal(pad.isMathSubject("Sejarah"), false);
});

test("Global Search indexes multi-track questions, formulas, interactive labs, and IEEE references accurately", () => {
  const { data } = loadSmpSmaDataWithDiagrams();
  const codeSearch = fs.readFileSync(path.join(APP_ROOT, "src/js/26-global-search.js"), "utf8");
  const sandbox = { window: {}, Math, Number, String, Array, Object, Set, JSON, console };
  sandbox.globalThis = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(codeSearch, sandbox, { filename: "26-global-search.js" });
  const GS = sandbox.window.ABB_GLOBAL_SEARCH;
  assert.ok(GS && typeof GS.buildSearchIndex === "function");

  const idx = GS.buildSearchIndex({
    STATIC_QUESTIONS: [{ id: "STAN-1", subtes: "TWK", topik: "Pasal 33 UUD 1945", soal: "Bumi dan air dikuasai negara" }],
    SNBT_QUESTIONS: [{ id: "SNBT-1", subtes: "PK", topik: "Logaritma", soal: "Nilai logaritma basis 2" }],
    SD_DATA: { kelas1: [{ id: "SD-1", mapel: "Matematika", topik: "Penjumlahan", soal: "Berapa 3 + 4?" }] },
    ABB_SMPSMA_DATA: data,
    IEEE_REFERENCES_V12: [{ no: 1, mode: "STAN", kat: "Regulasi", citation: "UUD Negara Republik Indonesia Tahun 1945." }]
  });

  assert.ok(idx.length >= 100, `Expected >=100 indexed items, got ${idx.length}`);

  const pythRes = GS.searchCatalog(idx, "pythagoras", { category: "ALL", track: "ALL" });
  assert.ok(pythRes.totalMatched >= 2, "Should find Pythagoras lab + SMP questions");
  assert.equal(pythRes.results[0].labId, "pythagoras", "Interactive Pythagoras lab should rank at top");

  const refRes = GS.searchCatalog(idx, "1945", { category: "referensi", track: "ALL" });
  assert.equal(refRes.totalMatched, 1);
  assert.equal(refRes.results[0].refNo, 1);
});

test("SMP/SMA Interactive Formula Labs & Auto-Graded LKS compute exact values and SVG markup", () => {
  const codeLabs = fs.readFileSync(path.join(APP_ROOT, "src/js/27-smpsma-labs-lks.js"), "utf8");
  const sandbox = { window: {}, Math, Number, String, Array, Object, console };
  sandbox.globalThis = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(codeLabs, sandbox, { filename: "27-smpsma-labs-lks.js" });

  const Labs = sandbox.window.ABB_SMPSMA_LABS;
  const Lks = sandbox.window.ABB_SMPSMA_LKS;

  const pyth = Labs.computePythagorasLab(6, 8);
  assert.equal(pyth.c, 10);
  assert.equal(pyth.isTriple, true);
  assert.equal(pyth.area, 24);
  assert.ok(pyth.svg.includes("<svg") && pyth.svg.includes("c = 10"));

  const wave = Labs.computeWaveLab(3, 4, 5);
  assert.equal(wave.speed, 20);
  assert.equal(wave.period, 0.25);
  assert.ok(wave.svg.includes("v = λ · f = 20 m/s"));

  const ohmPar = Labs.computeOhmLab(12, 6, 3, "paralel");
  assert.equal(ohmPar.rTotal, 2);
  assert.equal(ohmPar.current, 6);
  assert.equal(ohmPar.power, 72);

  const eq = Labs.computeEquilibriumLab(2, 0);
  assert.equal(eq.qStar, 5);
  assert.equal(eq.pStar, 7);

  // Auto-graded LKS for Grade 8 & Grade 12
  const g8 = Lks.gradeLksSubmission(8, { "l8-1": "15", "l8-2": "20", "l8-3": "120", "l8-4": "Eksplanasi" });
  assert.equal(g8.correct, 4);
  assert.equal(g8.scorePct, 100);

  const g12 = Lks.gradeLksSubmission(12, { "l12-1": "12", "l12-2": "99", "l12-3": "Overlay", "l12-4": "Anoda (-)" });
  assert.equal(g12.correct, 3);
  assert.equal(g12.scorePct, 75);
});

test("Try-Out pacing analytics and weak-subtest detector prioritize failed SKD passing grades and slowest traps", () => {
  const codeAna = fs.readFileSync(path.join(APP_ROOT, "src/js/28-tryout-pacing-remedial.js"), "utf8");
  const sandbox = { window: {}, Math, Number, String, Array, Object, Date, console };
  sandbox.globalThis = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(codeAna, sandbox, { filename: "28-tryout-pacing-remedial.js" });

  const Ana = sandbox.window.ABB_TRYOUT_ANALYTICS;
  const qs = [
    { subtes: "TWK", topik: "UUD 1945", kunci: 0 },
    { subtes: "TIU", topik: "Silogisme", kunci: 1 },
    { subtes: "TKP", topik: "Pelayanan Publik", skorOpsi: [1, 2, 3, 4, 5], kunci: 4 }
  ];
  const ans = { 0: 0, 1: 1, 2: 1 };
  const times = { 0: 35, 1: 92, 2: 45 };

  const pacing = Ana.computePacingMetrics(qs, ans, times, "STAN");
  assert.equal(pacing.totalSec, 172);
  assert.equal(pacing.avgSecPerQ, 57);
  assert.equal(pacing.slowestQuestions[0].subtes, "TIU");
  assert.equal(pacing.slowestQuestions[0].seconds, 92);

  const weakSkd = Ana.detectWeakestSubtest(qs, ans, "STAN", {
    passed: false,
    scores: { TWK: 100, TIU: 110, TKP: 130 },
    required: { TWK: 65, TIU: 80, TKP: 166 },
    subPass: { TWK: true, TIU: true, TKP: false }
  });
  assert.equal(weakSkd.targetSubtes, "TKP");
  assert.equal(weakSkd.failedPg, true);
  assert.equal(weakSkd.deficit, 36);
});

test("Express static server serves all v15.2 & v15.3 CSS and JS modules with HTTP 200", async () => {
  const expressApp = createApp();
  const server = http.createServer(expressApp);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  const assets = [
    "/src/css/06-v16-smp-sma-ux.css",
    "/src/css/07-v17-labs-search-dark.css",
    "/src/js/20-smp-sma-data.js",
    "/src/js/21-scratchpad.js",
    "/src/js/22-smp-sma-controller.js",
    "/src/js/23-ux-polish-init.js",
    "/src/js/24-smpsma-diagrams-bank.js",
    "/src/js/25-tryout-official-modes.js",
    "/src/js/26-global-search.js",
    "/src/js/27-smpsma-labs-lks.js",
    "/src/js/28-tryout-pacing-remedial.js"
  ];

  try {
    for (const assetPath of assets) {
      const res = await fetch(`http://127.0.0.1:${port}${assetPath}`);
      assert.equal(res.status, 200, `Expected 200 for ${assetPath}`);
      const text = await res.text();
      assert.ok(text.length > 100, `Expected non-empty content for ${assetPath}`);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
