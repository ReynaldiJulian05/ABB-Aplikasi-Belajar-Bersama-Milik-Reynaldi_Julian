"use strict";

const fs = require("fs");
const path = require("path");
const express = require("express");

const PUBLIC_DIR = path.join(__dirname, "ABB-Aplikasi-Belajar-Bersama-v15");
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const ROUTE_META = {
  "/cpns": ["SSCASN CPNS 2026 — Dashboard, Materi, Bank Soal & Try-Out CAT | ABB", "Workspace khusus SSCASN CPNS 2026 (KepmenPAN-RB 674/2026: TWK≥65, TIU≥80, TKP≥166) terpisah dari PKN STAN."],
  "/cpns/kisi-kisi-2026": ["Kisi-Kisi SKD CPNS 2026 Terbaru & Perbandingan vs 2024 | ABB", "Pemetaan lengkap kisi-kisi SKD CPNS 2026 termasuk 4 fokus BARU 2026."],
  "/cpns/materi-twk-skd": ["Rangkuman Materi TWK SKD CPNS Tahun 2026 Terbaru dan Terlengkap | ABB", "5 aspek resmi TWK SKD CPNS 2026 dengan 40+ topik terindeks regulasi resmi & EYD V."],
  "/cpns/materi-tiu-skd": ["Rangkuman Materi TIU SKD CPNS 2026 (Induktif, 3 Data & Matriks 3×3) | ABB", "3 klaster TIU CPNS 2026 lengkap dengan contoh SVG Matriks 3×3 dan perbandingan 3 data."],
  "/cpns/materi-tkp-skd": ["Rangkuman Materi TKP SKD CPNS 2026 & ASN BerAKHLAK | ABB", "6 aspek TKP termasuk Adaptasi TIK (UU PDP/SPBE) dan matriks pembeda skor 5 vs 4."],
  "/cpns/soal-skd-cpns": ["Bank Soal & Pembahasan 5 Lapis SKD CPNS 2026 | ABB", "Latihan soal HOTS TWK, TIU, TKP CPNS 2026 dengan pembahasan 5 lapis tahan-acak & sitasi IEEE."],
  "/cpns/tryout-skd": ["Try-Out CAT SKD CPNS 2026 (Ambang Batas KepmenPAN-RB 674/2026) | ABB", "Simulasi CAT BKN CPNS 110 soal 100 menit, mode Disabilitas Netra 130 menit, dan jalur Cumlaude/Papua."],
  "/cpns/skb": ["Materi dan Soal SKB CPNS 2026 Semua Formasi dan Instansi | ABB", "Direktori resmi formasi SKB BKN A–Z dengan generator prompt belajar AI dan impor deck pribadi."],
  "/cpns/indeks-dokumen": ["Indeks Dokumen Hukum, Ebook & Knowledge Graph SSCASN CPNS | ABB", "Pencarian BM25 offline lintas pasal regulasi resmi dan peta konsep SVG."],
  "/cpns/kalkulator-passing-grade": ["Kalkulator Passing Grade SKD & Integrasi 40:60 SKD–SKB CPNS | ABB", "Hitung kelulusan ambang batas 674/2026 dan simulasi nilai akhir integrasi 40% SKD + 60% SKB."],
  "/pkn-stan": ["SPMB PKN STAN 2026 — SKD (406/2026), TPA & TBI | ABB", "Workspace khusus SPMB PKN STAN (TWK≥65, TIU≥80, TKP≥156) lengkap dengan TPA, TBI, dan pustaka fiskal/SAP."],
  "/pkn-stan/tryout-skd": ["Try-Out CAT SKD PKN STAN (KepmenPAN-RB 406/2026) | ABB", "Simulasi jalur Reguler (TKP≥156), Pembibitan (TKP≥156), dan Afirmasi (281/TIU≥55)."],
  "/pppk": ["Mode SSCASN PPPK 2026 — Manajerial, Soskul, Wawancara & Teknis | ABB", "Latihan soal kompetensi Manajerial, Sosial Kultural, dan Wawancara PPPK skor 4–1."],
  "/sekolah": ["Jalur Sekolah — Kurikulum Merdeka (SD, SMP, SMA & UTBK-SNBT) | ABB", "Pilih jenjang SD (Kelas 1–6), SMP (Kelas 7–9), SMA (Kelas 10–12 + UTBK-SNBT), TKA Pusmendik, atau Mode Guru."],
  "/sekolah/tka": ["Latihan Tes Kemampuan Akademik (TKA) SD, SMP & SMA | ABB", "Simulasi TKA format Pusmendik: PG Tunggal, PG Kompleks MCMA, dan Tabel Kategori Benar/Salah."],
  "/utbk-snbt": ["UTBK-SNBT — 7 Subtes Resmi SNPMB & IRT | ABB", "TPS (PU, PPU, PBM, PK) dan Tes Literasi (LBI, LBE, PM) dengan Try-Out Section-Timer."],
  "/kedinasan": ["Direktori 8 Sekolah Kedinasan Indonesia (STIS, STMKG, IPDN, SSN, STIN) | ABB", "Panduan formasi, tahapan seleksi, dan latihan terarah untuk 8 Sekolah Kedinasan."],
  "/guru": ["Mode Guru & Cetak LKS / Paket Kelas Offline | ABB", "Bangkitkan lembar kerja cetak + kunci jawaban terpisah dan rekap nilai CSV offline."],
  "/studio": ["ABB Authoring Studio — Editor Bank Soal & Paket .abbpack.json | ABB", "Editor visual pembuatan soal dengan Quality Gate SE Kepala BKN 08/2023 dan ekspor .abbpack.json."],
  "/referensi": ["Daftar Pustaka Terverifikasi Standar IEEE ([1]–[302]) | ABB", "Katalog 302 referensi resmi, regulasi hukum, buku SIBI, jurnal, dan standar internasional."]
};

function escAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function createApp(staticDir = PUBLIC_DIR) {
  const app = express();
  const indexPath = path.join(staticDir, "index.html");

  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    if (req.path === "/sw.js") {
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    }
    next();
  });

  app.use(express.static(staticDir, { index: "index.html" }));

  // Express 5-compatible SPA fallback with dynamic route <title> & OG meta injection
  app.use((req, res, next) => {
    if (req.method !== "GET") return next();
    const ext = path.extname(req.path);
    if (ext && ext !== ".html") return res.status(404).send("Not found");
    const cleanPath = req.path.length > 1 && req.path.endsWith("/") ? req.path.slice(0, -1).toLowerCase() : req.path.toLowerCase();
    const meta = ROUTE_META[cleanPath];
    if (!meta) {
      return res.sendFile(indexPath);
    }
    fs.readFile(indexPath, "utf8", (err, html) => {
      if (err) return next(err);
      const [rawTitle, desc] = meta;
      const title = rawTitle.includes("Reynaldi Julian") ? rawTitle : `${rawTitle} — by Reynaldi Julian`;
      const injected = html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(title)}</title>`)
        .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escAttr(desc)}" />`)
        .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escAttr(title)}" />`)
        .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escAttr(desc)}" />`);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.send(injected);
    });
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`ABB dev server running at http://${HOST}:${PORT}`);
  });
}

module.exports = { createApp, PUBLIC_DIR, ROUTE_META };
