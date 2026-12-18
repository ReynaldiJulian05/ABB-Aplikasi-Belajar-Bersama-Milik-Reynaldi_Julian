"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { createApp } = require("./server");

test("serves index.html, manifest.json, sw.js, and modular assets", async () => {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });

  try {
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}`;

    const indexRes = await fetch(`${base}/`);
    assert.equal(indexRes.status, 200);
    const html = await indexRes.text();
    assert.match(html, /ABB — Aplikasi Belajar Bersama/);

    const manifestRes = await fetch(`${base}/manifest.json`);
    assert.equal(manifestRes.status, 200);
    const manifest = await manifestRes.json();
    assert.equal(manifest.short_name, "ABB Belajar");

    const swRes = await fetch(`${base}/sw.js`);
    assert.equal(swRes.status, 200);
    assert.match(swRes.headers.get("cache-control") || "", /no-cache/);

    const cssRes = await fetch(`${base}/src/css/01-base-layout.css`);
    assert.equal(cssRes.status, 200);

    const jsRes = await fetch(`${base}/src/js/07-app-core.js`);
    assert.equal(jsRes.status, 200);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
