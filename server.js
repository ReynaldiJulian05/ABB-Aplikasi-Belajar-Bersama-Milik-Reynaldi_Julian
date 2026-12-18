"use strict";

const path = require("path");
const express = require("express");

const PUBLIC_DIR = path.join(__dirname, "ABB-Aplikasi-Belajar-Bersama-v15");
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

function createApp(staticDir = PUBLIC_DIR) {
  const app = express();

  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    if (req.path === "/sw.js") {
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    }
    next();
  });

  app.use(express.static(staticDir, { index: "index.html" }));

  app.get("/", (_req, res) => {
    res.sendFile(path.join(staticDir, "index.html"));
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`ABB dev server running at http://${HOST}:${PORT}`);
  });
}

module.exports = { createApp, PUBLIC_DIR };
