#!/usr/bin/env node
/**
 * ABB Automated Bank Quality Gate (SE Kepala BKN No. 08/SE/2023)
 * Validates static banks and runs 100x fuzz test on QuestionGenerator.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const JS_DIR = path.join(ROOT, "ABB-Aplikasi-Belajar-Bersama-v15", "src", "js");

function loadSandbox() {
  const ctx = { console, Math, Date, Set, Map, Array, Object, Number, String, JSON, RegExp, isNaN, parseInt, parseFloat };
  vm.createContext(ctx);
  const files = ["02-data-stan.js", "03-gen-stan.js", "06-data-snbt.js"];
  if (fs.existsSync(path.join(JS_DIR, "31-sscasn-bank-2026.js"))) {
    files.push("31-sscasn-bank-2026.js");
  }
  for (const fn of files) {
    vm.runInContext(fs.readFileSync(path.join(JS_DIR, fn), "utf8"), ctx, { filename: fn });
  }
  return ctx;
}

const ctx = loadSandbox();
const stanQuestions = vm.runInContext("STATIC_QUESTIONS", ctx);
const snbtQuestions = vm.runInContext("SNBT_QUESTIONS", ctx);
const all = [...stanQuestions, ...snbtQuestions];

const errors = [];
const ids = new Set();
const optLetterRe = /\b(?:[Oo]psi\s+[A-E](?!\s*[–-]\s*[C-E])|[Pp]ilihan\s+[A-E]|[Pp]ada\s+[A-E]|[Jj]awaban\s+[A-E])\b/;

for (const q of all) {
  if (!q.id) { errors.push("Question missing id"); continue; }
  if (ids.has(q.id)) errors.push(`Duplicate ID: ${q.id}`);
  ids.add(q.id);

  if (!q.soal || String(q.soal).trim().length < 5) errors.push(`${q.id}: soal too short`);
  if (!Array.isArray(q.opsi) || q.opsi.length < 4) errors.push(`${q.id}: opsi length < 4`);
  if (typeof q.kunci !== "number" || q.kunci < 0 || q.kunci >= q.opsi.length) {
    errors.push(`${q.id}: invalid kunci ${q.kunci}`);
  }
  if (optLetterRe.test(q.pembahasan || "")) {
    errors.push(`${q.id}: hardcoded option letter in pembahasan`);
  }
  if (q.subtes === "TKP") {
    if (!Array.isArray(q.skorOpsi) || q.skorOpsi.length !== 5) {
      errors.push(`${q.id}: TKP missing 5-item skorOpsi`);
    } else {
      const sorted = [...q.skorOpsi].sort((a, b) => a - b).join(",");
      if (sorted !== "1,2,3,4,5") errors.push(`${q.id}: TKP skorOpsi not permutation of 1..5 (${q.skorOpsi})`);
      if (q.skorOpsi[q.kunci] !== 5) errors.push(`${q.id}: TKP kunci does not point to score 5`);
    }
  }
  if (Array.isArray(q.analisisOpsi) && q.analisisOpsi.length !== q.opsi.length) {
    errors.push(`${q.id}: analisisOpsi length mismatch`);
  }
}

// 100x Fuzz Test on QuestionGenerator
const subtests = ["TWK", "TIU", "TKP", "TPA", "TBI", "BARU_2026"];
for (const sub of subtests) {
  const generated = vm.runInContext(`QuestionGenerator.generateBySubtes("${sub}", 20, "CPNS")`, ctx);
  for (const g of generated) {
    const joined = `${g.soal} ${g.opsi.join(" ")} ${g.pembahasan}`;
    if (/\bNaN\b|\bundefined\b/.test(joined)) errors.push(`Generator ${sub}/${g.topik}: contains NaN/undefined`);
    const uniq = new Set(g.opsi);
    if (uniq.size !== g.opsi.length) errors.push(`Generator ${sub}/${g.topik}: duplicate options`);
    if (g.subtes === "TKP") {
      const sorted = [...g.skorOpsi].sort((a, b) => a - b).join(",");
      if (sorted !== "1,2,3,4,5" || g.skorOpsi[g.kunci] !== 5) {
        errors.push(`Generator TKP/${g.topik}: invalid skorOpsi`);
      }
    }
  }
}

const skdCounts = { TWK: 0, TIU: 0, TKP: 0, TPA: 0, TBI: 0 };
stanQuestions.forEach(q => { if (skdCounts[q.subtes] !== undefined) skdCounts[q.subtes]++; });

if (errors.length) {
  console.error("[validate-bank] FAILED with", errors.length, "issue(s):");
  errors.slice(0, 20).forEach(e => console.error("  -", e));
  process.exit(1);
}
console.log(`[validate-bank] PASSED! Static=${all.length} (STAN/CPNS=${stanQuestions.length}, SNBT=${snbtQuestions.length}), Breakdown=${JSON.stringify(skdCounts)}, Fuzz=120 generated items OK.`);
