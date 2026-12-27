/* ABB — Aplikasi Belajar Bersama v18.0 | by Reynaldi Julian | src/js/32-skb-catalog.js */
/* ============================================================================
   DIREKTORI RESMI SKB CPNS BKN (A–Z) — MERUJUK SURAT MENPAN-RB B/5457/2024
   Lengkap dengan tombol Salin Prompt Belajar/Soal AI & Impor Deck Pribadi
   ============================================================================ */
(function initSkbCatalog(global) {
  "use strict";

  const SKB_FORMATIONS = [
    { id: "analis-kebijakan", nama: "Analis Kebijakan Ahli Pertama", klaster: "JF Keahlian", rumpun: "Kebijakan Publik", kisi: ["Siklus kebijakan publik (agenda setting, formulasi, implementasi, evaluasi)", "Analisis dampak regulasi (RIA) & stakeholder mapping", "Advokasi kebijakan & komunikasi publik", "UU Administrasi Pemerintahan 30/2014 & RPJMN 2025–2029"], ieeeRef: 201 },
    { id: "analis-hukum", nama: "Analis Hukum Ahli Pertama", klaster: "JF Keahlian", rumpun: "Hukum", kisi: ["Tata urutan perundang-undangan (UU 12/2011 jo. 13/2022)", "KUHP Baru (UU 1/2023) & KUHAP (UU 20/2025)", "Hukum Tata Negara, HAN, & Perdata dasar", "Teknik analisis & evaluasi peraturan perundang-undangan"], ieeeRef: 201 },
    { id: "analis-sdm-aparatur", nama: "Analis SDM Aparatur Ahli Pertama", klaster: "JF Keahlian", rumpun: "Manajemen ASN", kisi: ["UU ASN No. 20/2023 & Sistem Merit", "Manajemen talenta, SKP PermenPAN-RB 6/2022", "Disiplin PNS (PP 94/2021) & Manajemen PPPK", "Perencanaan kebutuhan & pengembangan kompetensi ASN"], ieeeRef: 202 },
    { id: "arsiparis", nama: "Arsiparis Ahli Pertama / Terampil", klaster: "JF Keahlian", rumpun: "Kearsipan", kisi: ["UU No. 43 Tahun 2009 tentang Kearsipan", "Pengelolaan arsip dinamis (aktif, inaktif, vital)", "Jadwal Retensi Arsip (JRA) & penyusutan arsip", "Tata Naskah Dinas (PerANRI 5/2021 & 5/2025)"], ieeeRef: 214 },
    { id: "auditor", nama: "Auditor Ahli Pertama", klaster: "JF Keahlian", rumpun: "Pengawasan", kisi: ["Standar Audit Intern Pemerintah Indonesia (SAIPI)", "PP 60/2008 & PerBPKP 3/2026 tentang SPIP", "Audit kinerja, audit keuangan, & audit investigatif", "Manajemen risiko sektor publik & kode etik auditor"], ieeeRef: 273 },
    { id: "dosen", nama: "Dosen Asisten Ahli", klaster: "JF Keahlian", rumpun: "Pendidikan Tinggi", kisi: ["Tridarma Perguruan Tinggi (pengajaran, penelitian, pengabdian)", "Metode penelitian kuantitatif & kualitatif", "Etika publikasi ilmiah & pencegahan plagiarisme", "Capaian Pembelajaran Lulusan (CPL) & Kurikulum"], ieeeRef: 201 },
    { id: "guru", nama: "Guru Ahli Pertama", klaster: "JF Keahlian", rumpun: "Pendidikan", kisi: ["Pedagogik Kurikulum Merdeka & pembelajaran berdiferensiasi", "Asesmen diagnostik, formatif, dan sumatif", "Kompetensi profesional bidang studi & psikologi perkembangan", "Kode etik guru & inklusivitas pendidikan (Permendikbudristek 48/2023)"], ieeeRef: 226 },
    { id: "hakim-jaksa", nama: "Calon Jaksa / Analis Perkara Peradilan", klaster: "JF Keahlian", rumpun: "Hukum & Peradilan", kisi: ["Hukum Pidana & KUHP Baru (UU 1/2023)", "Hukum Acara Pidana & Perdata", "Wewenang Kejaksaan, Mahkamah Agung, & asas peradilan", "Tindak pidana korupsi (UU Tipikor) & HAM"], ieeeRef: 240 },
    { id: "kesehatan-dokter", nama: "Dokter / Tenaga Kesehatan Ahli Pertama", klaster: "JF Keahlian", rumpun: "Kesehatan", kisi: ["UU Kesehatan No. 17 Tahun 2023", "Kebijakan JKN, Promkes, & layanan primer (Puskesmas)", "Epidemiologi dasar, imunisasi, & kesehatan masyarakat", "Etika profesi medis & keselamatan pasien"], ieeeRef: 217 },
    { id: "perawat-bidan", nama: "Perawat / Bidan Terampil & Ahli", klaster: "JF Keahlian", rumpun: "Kesehatan", kisi: ["Asuhan keperawatan/kebidanan sesuai standar Kemenkes", "Pencegahan dan pengendalian infeksi (PPI)", "Penanganan gawat darurat dasar & rujukan", "Komunikasi terapeutik & dokumentasi rekam medis"], ieeeRef: 217 },
    { id: "pembina-jasa-konstruksi", nama: "Pembina Jasa Konstruksi / Teknik Sipil", klaster: "JF Keahlian", rumpun: "Teknik", kisi: ["Pengadaan Barang/Jasa Pemerintah (Perpres 46/2025)", "Manajemen proyek konstruksi, K3, & RAB", "Mekanika struktur, jalan, & sumber daya air", "Pengawasan mutu bangunan gedung & infrastruktur"], ieeeRef: 216 },
    { id: "pengawas-pbjp", nama: "Pengelola Pengadaan Barang/Jasa Ahli Pertama", klaster: "JF Keahlian", rumpun: "PBJP", kisi: ["Perpres 46/2025 tentang PBJP (prinsip, etika, pelaku)", "Perencanaan pengadaan, HPS, & spesifikasi teknis", "Metode pemilihan penyedia & kontrak pemerintah", "E-Purchasing, e-Katalog, & manajemen risiko PBJP"], ieeeRef: 216 },
    { id: "perencana", nama: "Perencana Ahli Pertama", klaster: "JF Keahlian", rumpun: "Perencanaan", kisi: ["Sistem Perencanaan Pembangunan Nasional (SPPN)", "RPJMN 2025–2029 (Perpres 12/2025 — Asta Cita)", "Analisis ekonomi makro, mikro, & regional", "Monitoring, evaluasi kinerja, & penyusunan Renstra"], ieeeRef: 208 },
    { id: "pranata-humas", nama: "Pranata Hubungan Masyarakat Ahli Pertama", klaster: "JF Keahlian", rumpun: "Komunikasi", kisi: ["UU Keterbukaan Informasi Publik No. 14/2008", "Komunikasi krisis & strategi media sosial pemerintah", "Penulisan siaran pers sesuai EYD V & kode etik kehumasan", "Pengukuran sentimen & opini publik"], ieeeRef: 244 },
    { id: "pranata-komputer", nama: "Pranata Komputer Ahli Pertama / Terampil", klaster: "JF Keahlian", rumpun: "TIK & SPBE", kisi: ["Arsitektur SPBE (Perpres 95/2018 & 132/2022) & UU SDI 28/2026", "Algoritma, basis data relasional (SQL), & rekayasa perangkat lunak", "Keamanan informasi (UU PDP 27/2022, OWASP, enkripsi)", "Jaringan komputer, cloud computing, & tata kelola TI"], ieeeRef: 212 },
    { id: "sandiman", nama: "Sandiman Ahli Pertama / Terampil", klaster: "JF Keahlian", rumpun: "Keamanan Siber", kisi: ["Kriptografi dasar (simetris, asimetris, hash, tanda tangan digital)", "Manajemen keamanan informasi ISO 27001 & CSIRT", "Pengamanan jaringan, forensik digital, & deteksi intrusi", "Regulasi keamanan siber BSSN & PP PSTE 71/2019"], ieeeRef: 256 },
    { id: "statistisi", nama: "Statistisi Ahli Pertama", klaster: "JF Keahlian", rumpun: "Statistika", kisi: ["Teori peluang, distribusi statistik, & inferensi (uji hipotesis)", "Teknik sampling & desain survei pemerintah", "Regresi, analisis data multivariat, & deret waktu", "UU Satu Data Indonesia No. 28/2026 & indikator makro BPS"], ieeeRef: 284 },
    { id: "penyuluh-pajak", nama: "Pemeriksa / Penyuluh Pajak", klaster: "JF Keahlian", rumpun: "Keuangan Negara", kisi: ["UU HPP No. 7 Tahun 2021 (KUP, PPh, PPN, PPS, Pajak Karbon)", "Ketentuan Umum dan Tata Cara Perpajakan (KUP)", "Akuntansi komersial & rekonsiliasi fiskal", "Edukasi kepatuhan sukarela wajib pajak"], ieeeRef: 274 },
    { id: "penata-kelola-pemerintahan", nama: "Penata Kelola Pemerintahan / Pelaksana Umum", klaster: "Pelaksana", rumpun: "Administrasi Publik", kisi: ["Administrasi pemerintahan & pelayanan publik (UU 25/2009)", "Tata naskah dinas & kearsipan dasar", "Etika birokrasi, BerAKHLAK, & anti-korupsi", "Literasi digital perkantoran (SPBE & pengolah data)"], ieeeRef: 250 },
    { id: "polsuspas-imigrasi", nama: "Penjaga Tahanan / Pemeriksa Keimigrasian", klaster: "Pelaksana", rumpun: "Hukum & Pemasyarakatan", kisi: ["Prinsip HAM dalam pemasyarakatan & UU 39/1999", "Pengamanan, deteksi dini, & SOP pembinaan warga binaan", "Keimigrasian, dokumen perjalanan, & pengawasan orang asing", "Kesamaptaan jasmani & integritas petugas"], ieeeRef: 225 }
  ];

  function buildAiPrompt(formation) {
    if (!formation) return "";
    return `Bertindaklah sebagai tutor ahli Seleksi Kompetensi Bidang (SKB) CPNS 2026. Buatkan 5 soal latihan HOTS pilihan ganda (A–E) + kunci jawaban + pembahasan sistematis untuk formasi "${formation.nama}" (${formation.rumpun}) berdasarkan kisi-kisi resmi BKN berikut:\n` +
      formation.kisi.map((k, i) => `${i + 1}. ${k}`).join("\n") +
      `\n\nPastikan soal bebas dari rujukan huruf opsi pada pembahasan (tahan acak), mencantumkan dasar regulasi Indonesia terbaru, dan dikembalikan dalam format JSON dengan field: id, subtes, topik, soal, opsi (5), kunci (0-4), pembahasan, tips, sumberReferensi.`;
  }

  function search(query, klaster) {
    const q = String(query || "").toLowerCase().trim();
    return SKB_FORMATIONS.filter(f => {
      if (klaster && klaster !== "ALL" && f.klaster !== klaster) return false;
      if (!q) return true;
      return `${f.nama} ${f.klaster} ${f.rumpun} ${f.kisi.join(" ")}`.toLowerCase().includes(q);
    });
  }

  global.ABB_SKB_CATALOG = {
    formations: SKB_FORMATIONS,
    buildAiPrompt,
    search
  };
})(typeof window !== "undefined" ? window : globalThis);
