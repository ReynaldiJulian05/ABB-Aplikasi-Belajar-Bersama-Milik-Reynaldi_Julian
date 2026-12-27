#!/usr/bin/env node
/**
 * ABB v15.0 Build Script (Node.js, Zero-Dependency)
 * Menggabungkan index.html + src/css/*.css + src/js/*.js -> dist/index.html
 */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");
fs.mkdirSync(DIST, { recursive: true });

let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
html = html.replace(/[ \t]*<base\s+href="\/"\s*\/?>\r?\n?/i, "");
const cssBlocks = [];
html = html.replace(/[ \t]*<link\s+rel="stylesheet"\s+href="(\.\/src\/css\/[^"]+)"\s*\/>\r?\n?/g, (_, rel) => {
  cssBlocks.push(fs.readFileSync(path.join(ROOT, rel), "utf8").trimEnd());
  return cssBlocks.length === 1 ? "__ABB_CSS_SLOT__" : "";
});
html = html.replace("__ABB_CSS_SLOT__", () => "  <style>\n" + cssBlocks.join("\n\n") + "\n  </style>\n");

const jsEngine = [];
const jsMain = [];
html = html.replace(/<script\s+src="(\.\/src\/js\/[^"]+)"><\/script>\r?\n?/g, (_, rel) => {
  const code = fs.readFileSync(path.join(ROOT, rel), "utf8").trimEnd();
  if (rel.includes("01-engine-v13.js")) {
    jsEngine.push(code);
    return "__ABB_ENGINE_SLOT__";
  }
  jsMain.push(code);
  return jsMain.length === 1 ? "__ABB_MAIN_JS_SLOT__" : "";
});
html = html.replace("__ABB_ENGINE_SLOT__", () => '<script id="abbV13Engine">\n' + jsEngine.join("\n") + "\n</script>\n");
html = html.replace("__ABB_MAIN_JS_SLOT__", () => "<script>\n" + jsMain.join("\n\n") + "\n</script>\n");

const outFile = path.join(DIST, "index.html");
fs.writeFileSync(outFile, html, "utf8");
const buf = fs.readFileSync(outFile);
const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
console.log(`[build.js] Built dist/index.html (${buf.length.toLocaleString()} bytes)`);
console.log(`[build.js] SHA-256: ${sha256}`);
