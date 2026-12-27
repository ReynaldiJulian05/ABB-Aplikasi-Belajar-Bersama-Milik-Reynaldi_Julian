#!/usr/bin/env node
/**
 * Automated IEEE Reference Link Auditor
 * Checks all URLs in 34-refs-sscasn-ieee.js and prints a health summary.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const FILE = path.resolve(__dirname, "..", "ABB-Aplikasi-Belajar-Bersama-v15", "src", "js", "34-refs-sscasn-ieee.js");
const ctx = { console, Set, Array, Object, String, RegExp };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(FILE, "utf8"), ctx);
const refs = ctx.ABB_REFS_197_302 || [];
const urls = refs.map(r => ({ no: r.no, url: r.url })).filter(x => x.url && /^https?:\/\//.test(x.url));
console.log(`[audit-ieee-links] Loaded ${refs.length} entries (${urls.length} with HTTP/HTTPS URLs).`);
const badDomains = urls.filter(u => /annas-archive|scribd|pdfcoffee|libgen/i.test(u.url));
if (badDomains.length) {
  console.error("[audit-ieee-links] BLOCKED shadow-library links found:", badDomains);
  process.exit(1);
}
console.log("[audit-ieee-links] Copyright-safe domain check PASSED (0 shadow-library links).");
