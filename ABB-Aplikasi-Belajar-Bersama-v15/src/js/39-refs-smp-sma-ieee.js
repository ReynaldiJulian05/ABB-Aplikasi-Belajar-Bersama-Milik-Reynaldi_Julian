/* ABB — Aplikasi Belajar Bersama v19.0 | by Reynaldi Julian | src/js/39-refs-smp-sma-ieee.js */
/* ============================================================================
   58 SITASI IEEE RESMI SMP & SMA [303]–[360] (Total Daftar Pustaka = 360!)
   - SMP/MTs (Fase D, K7–9, 6 mapel + Informatika + TKA SMP): [303]–[323]
   - SMA/MA/SMK (Fase E & F, K10–12, 11 mapel + Informatika + TKA SMA): [324]–[356]
   - OpenStax OER (CC BY 4.0) Pengayaan Sains & Ekonomi: [357]–[360]
   ============================================================================ */
(function initSmpSmaRefsAndCatalog(global) {
  "use strict";

  function linkHtml(url) {
    return `<a href='${url}' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>${url}</a>`;
  }

  function makeRef(no, mode, jenjang, kelas, mapel, isbn, shortTitle, citeBody, url, color) {
    return {
      no,
      mode,
      jenjang,
      kelas,
      mapel,
      isbn,
      shortTitle,
      url,
      color: color || "#1e3a8a",
      kat: `Buku Resmi Kemendikdasmen — ${mapel} ${jenjang}${kelas ? " Kelas " + kelas : ""}`,
      text: `${citeBody} [Online]. Available: ${linkHtml(url)}`
    };
  }

  const ABB_REFS_303_360 = [
    /* === SMP/MTs (Fase D) — [303]–[323] === */
    makeRef(303, "SMP", "SMP", 7, "Matematika", "978-602-244-515-9", "Matematika untuk SMP Kelas VII",
      "Tim Gakko Tosho (adapt. Pusat Kurikulum dan Perbukuan), Matematika untuk Sekolah Menengah Pertama Kelas VII, Cet. 2. Jakarta, Indonesia: Pusat Kurikulum dan Perbukuan, Balitbang, Kemendikbudristek, 2021, ISBN 978-602-244-515-9 (Panduan Guru: ISBN 978-602-244-517-3).",
      "https://buku.kemendikdasmen.go.id/hasil-penilaian/06a4f6aa-e60a-48fc-b8ca-0d9523f2470a?type=btpcatalogue", "#059669"),
    makeRef(304, "SMP", "SMP", 8, "Matematika", "978-602-427-919-6", "Matematika untuk SMP/MTs Kelas VIII",
      "M. Tohir, A. R. As'ari, A. C. Anam, and I. Taufiq, Matematika untuk SMP/MTs Kelas VIII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, BSKAP, Kemendikbudristek, 2022, ISBN 978-602-427-919-6.",
      "https://buku.kemendikdasmen.go.id/katalog/matematika-untuk-sdmi-kelas-viii", "#059669"),
    makeRef(305, "SMP", "SMP", 9, "Matematika", "978-602-427-918-9", "Matematika untuk SMP/MTs Kelas IX",
      "Y. D. Kristanto, M. Taqiyuddin, E. Yulfiana, and I. Rukmana, Matematika untuk SMP/MTs Kelas IX, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, BSKAP, Kemendikbudristek, 2022, ISBN 978-602-427-918-9.",
      "https://buku.kemendikdasmen.go.id/katalog/matematika-untuk-smpmts-kelas-ix", "#059669"),
    makeRef(306, "SMP", "SMP", 7, "IPA", "978-623-118-457-3", "Ilmu Pengetahuan Alam SMP/MTs Kelas VII (Revisi)",
      "V. Inabuy, C. Sutia, O. F. T. Maryana, B. D. Hardanie, and S. H. Lestari, Ilmu Pengetahuan Alam untuk SMP/MTs Kelas VII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, BSKAP, Kemendikbudristek, 2023, ISBN 978-623-118-457-3.",
      "https://buku.kemendikdasmen.go.id/katalog/ilmu-pengetahuan-alam-untuk-smp-mts-kelas-vii-edisi-revisi", "#0284c7"),
    makeRef(307, "SMP", "SMP", 8, "IPA", "978-602-244-794-8", "Ilmu Pengetahuan Alam SMP Kelas VIII",
      "O. F. T. Maryana, V. Inabuy, C. Sutia, B. D. Hardanie, and S. H. Lestari, Ilmu Pengetahuan Alam untuk SMP Kelas VIII, 1st ed. Jakarta, Indonesia: Pusat Kurikulum dan Perbukuan, Kemendikbudristek, 2021, ISBN 978-602-244-794-8.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-audio-ilmu-pengetahuan-alam-smp-kelas-8", "#0284c7"),
    makeRef(308, "SMP", "SMP", 8, "IPA", "978-623-388-140-1", "Panduan Guru IPA SMP/MTs Kelas VIII (Revisi)",
      "S. H. Lestari, B. D. Hardanie, V. Inabuy, C. Sutia, and O. F. T. Maryana, Panduan Guru Ilmu Pengetahuan Alam untuk SMP/MTs Kelas VIII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-623-388-140-1.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-ilmu-pengetahuan-alam-untuk-smp-mts-kelas-viii-edisi-revisi", "#0284c7"),
    makeRef(309, "SMP", "SMP", 9, "IPA", "978-634-00-2430-2", "Ilmu Pengetahuan Alam SMP/MTs Kelas IX (Revisi)",
      "C. Sutia, V. Inabuy, O. F. T. Maryana, B. D. Hardanie, and S. H. Lestari, Ilmu Pengetahuan Alam untuk SMP/MTs Kelas IX (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-634-00-2430-2.",
      "https://buku.kemendikdasmen.go.id/katalog/ilmu-pengetahuan-alam-untuk-smpmts-kelas-ix-edisi-revisi", "#0284c7"),
    makeRef(310, "SMP", "SMP", 7, "Bahasa Indonesia", "978-623-118-368-2", "Bahasa Indonesia SMP/MTs Kelas VII (Revisi)",
      "E. R. Subarna, S. Dewayani, and C. E. Setyowati, Bahasa Indonesia untuk SMP/MTs Kelas VII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, ISBN 978-623-118-368-2.",
      "https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smp-mts-kelas-vii-edisi-revisi", "#d97706"),
    makeRef(311, "SMP", "SMP", 8, "Bahasa Indonesia", "978-602-244-622-4", "Bahasa Indonesia SMP Kelas VIII",
      "M. L. Gusfitri and E. Delfia, Bahasa Indonesia untuk SMP Kelas VIII (ISBN 978-602-244-622-4) &amp; Panduan Guru Edisi Revisi (ISBN 978-623-388-144-9). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen / BintangPusnas Perpusnas RI.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-bahasa-indonesia-untuk-smpmts-kelas-viii-edisi-revisi", "#d97706"),
    makeRef(312, "SMP", "SMP", 9, "Bahasa Indonesia", "978-634-00-3189-8", "Bahasa Indonesia SMP/MTs Kelas IX (Revisi)",
      "Y. Islamawati and Maman, Bahasa Indonesia untuk SMP/MTs Kelas IX (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-634-00-3189-8.",
      "https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smpmts-kelas-ix-edisi-revisi", "#d97706"),
    makeRef(313, "SMP", "SMP", 7, "Bahasa Inggris", "978-602-244-885-3", "English for Nusantara SMP/MTs Kelas VII",
      "I. L. Damayanti et al., English for Nusantara untuk SMP/MTs Kelas VII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-244-885-3.",
      "https://buku.kemendikdasmen.go.id/katalog/English-for-Nusantara-untuk-SMPMTs-Kelas-VII", "#7c3aed"),
    makeRef(314, "SMP", "SMP", 8, "Bahasa Inggris", "978-602-427-941-7", "English for Nusantara SMP/MTs Kelas VIII",
      "I. L. Damayanti et al., English for Nusantara untuk SMP/MTs Kelas VIII (ISBN 978-602-427-941-7) &amp; Buku Panduan Guru (ISBN 978-602-427-920-2). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-english-for-nusantara-untuk-smpmts-kelas-viii", "#7c3aed"),
    makeRef(315, "SMP", "SMP", 9, "Bahasa Inggris", "978-602-427-942-4", "English for Nusantara SMP/MTs Kelas IX",
      "I. L. Damayanti et al., English for Nusantara untuk SMP/MTs Kelas IX, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-427-942-4.",
      "https://buku.kemendikdasmen.go.id/katalog/english-for-nusantara-untuk-smpmts-kelas-ix", "#7c3aed"),
    makeRef(316, "SMP", "SMP", 7, "IPS", "978-623-118-437-5", "Ilmu Pengetahuan Sosial SMP/MTs Kelas VII (Revisi)",
      "M. Nursa'ban and Supardi, Ilmu Pengetahuan Sosial untuk SMP/MTs Kelas VII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, ISBN 978-623-118-437-5.",
      "https://buku.kemendikdasmen.go.id/katalog/ilmu-pengetahuan-sosial-untuk-smp-mts-kelas-vii-edisi-revisi", "#0f766e"),
    makeRef(317, "SMP", "SMP", 8, "IPS", "978-634-00-0087-0", "Panduan Guru IPS SMP/MTs Kelas VIII (Revisi)",
      "Supardi, M. Nursa'ban, D. R. Hapsari, S. Oktafiana, N. Hidayati, and E. F. Jaya, Panduan Guru Ilmu Pengetahuan Sosial untuk SMP/MTs Kelas VIII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-634-00-0087-0.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-ilmu-pengetahuan-sosial-untuk-smpmts-kelas-viii-edisi-revisi", "#0f766e"),
    makeRef(318, "SMP", "SMP", 9, "IPS", "978-634-00-3138-6", "Panduan Guru IPS SMP/MTs Kelas IX (Revisi)",
      "A. Purnomo, Y. Fitriani, B. Kurniawan, and N. Ratnawati, Panduan Guru Ilmu Pengetahuan Sosial untuk SMP/MTs Kelas IX (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-634-00-3138-6.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-ilmu-pengetahuan-sosial-untuk-smpmts-kelas-ix-edisi-revisi", "#0f766e"),
    makeRef(319, "SMP", "SMP", 7, "Pendidikan Pancasila", "978-623-194-633-1", "Pendidikan Pancasila SMP/MTs Kelas VII",
      "Y. Suryatna, A. T. Sumartini, and D. Puspa, Pendidikan Pancasila untuk SMP/MTs Kelas VII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2023, ISBN 978-623-194-633-1.",
      "https://buku.kemendikdasmen.go.id/katalog/pendidikan-pancasila-untuk-smpmts-kelas-vii", "#dc2626"),
    makeRef(320, "SMP", "SMP", 8, "Pendidikan Pancasila", "978-623-194-648-5", "Panduan Guru Pendidikan Pancasila SMP/MTs VIII",
      "T. Setiawati, T. Setiawan, Prayogo, and M. Sapei, Panduan Guru Pendidikan Pancasila untuk SMP/MTs Kelas VIII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2023, ISBN 978-623-194-648-5.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-pendidikan-pancasila-untuk-smpmts-kelas-viii", "#dc2626"),
    makeRef(321, "SMP", "SMP", 9, "Pendidikan Pancasila", "978-623-194-635-5", "Pendidikan Pancasila SMP/MTs Kelas IX",
      "Khoiriyaningsih, Y. D. Prahara, and A. Afriansyah, Pendidikan Pancasila untuk SMP/MTs Kelas IX, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2023, ISBN 978-623-194-635-5.",
      "https://buku.kemendikdasmen.go.id/katalog/pendidikan-pancasila-untuk-smpmts-kelas-ix", "#dc2626"),
    makeRef(322, "SMP", "SMP", 7, "Informatika", "978-623-118-483-2", "Informatika SMP/MTs Kelas VII (Revisi)",
      "M. Caroline and I. Wisnubhadra, Informatika untuk SMP/MTs Kelas VII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, ISBN 978-623-118-483-2.",
      "https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-vii-edisi-revisi", "#334155"),
    makeRef(323, "SMP", "SMP", 0, "Asesmen TKA", "Pusmendik 2025", "Kerangka Asesmen TKA SMP/MTs",
      "Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen RI, Kerangka Asesmen Tes Kemampuan Akademik (TKA) Jenjang SMP/MTs/Sederajat. Jakarta, Indonesia: Kemendikdasmen RI, 2025.",
      "https://pusmendik.kemendikdasmen.go.id/tka/kerangka/smp/", "#1e3a8a"),

    /* === SMA/MA/SMK (Fase E & F) — [324]–[356] === */
    makeRef(324, "SMA", "SMA", 10, "Matematika", "978-623-118-558-7", "Matematika SMA/SMK Kelas X (Revisi)",
      "D. Susanto, T. Kurniawan, S. K. Sihombing, E. Salim, M. M. Radjawane, U. Salmah, and A. K. Wardani, Matematika untuk SMA/MA/SMK/MAK Kelas X (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, ISBN 978-623-118-558-7.",
      "https://buku.kemendikdasmen.go.id/katalog/matematika-untuk-smamasmkmak-kelas-x-edisi-revisi", "#4f46e5"),
    makeRef(325, "SMA", "SMA", 11, "Matematika", "978-602-244-789-5", "Matematika SMA/SMK Kelas XI",
      "D. Susanto, S. K. Sihombing, M. M. Radjawane, Y. Candra, and D. Sinambela, Matematika untuk SMA/SMK Kelas XI, 1st ed. Jakarta, Indonesia: Pusat Kurikulum dan Perbukuan, Kemendikbudristek, 2021, ISBN 978-602-244-789-5.",
      "https://bintangpusnas.perpusnas.go.id/konten/BK41865/matematika-untuk-sma-smk-kelas-xi", "#4f46e5"),
    makeRef(326, "SMA", "SMA", 11, "Matematika", "978-623-388-335-1", "Matematika Tingkat Lanjut SMA Kelas XI (Revisi)",
      "Y. D. Kristanto et al., Matematika Tingkat Lanjut untuk SMA/MA Kelas XI (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-623-388-335-1.",
      "https://buku.kemendikdasmen.go.id/katalog/matematika-tingkat-lanjut-untuk-sma-ma-kelas-xi-edisi-revisi", "#4f46e5"),
    makeRef(327, "SMA", "SMA", 12, "Matematika", "978-634-00-3118-8", "Matematika SMA/SMK Kelas XII (Revisi)",
      "M. Tohir, A. C. Anam, I. Taufiq, and T. I. Riyadi, Matematika untuk SMA/MA/SMK/MAK Kelas XII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-634-00-3118-8.",
      "https://buku.kemendikdasmen.go.id/katalog/matematika-untuk-smamasmkmak-kelas-xii-edisi-revisi", "#4f46e5"),
    makeRef(328, "SMA", "SMA", 12, "Matematika", "978-634-00-3303-8", "Panduan Guru Matematika Lanjut SMA XII (Revisi)",
      "S. A. Widodo, W. B. Utami, F. Sulistyowati, and A. Sandrawati, Panduan Guru Matematika Tingkat Lanjut untuk SMA/MA Kelas XII (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-634-00-3303-8.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-matematika-tingkat-lanjut-untuk-smama-kelas-xii-edisi-revisi", "#4f46e5"),
    makeRef(329, "SMA", "SMA", 10, "IPA Terpadu", "978-623-118-461-0", "IPA Terpadu SMA/MA Kelas X (Revisi)",
      "N. R. Krisdianti, E. Tjahjadarmawan, and A. R. Puspaningsih, Ilmu Pengetahuan Alam untuk SMA/MA Kelas X (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, ISBN 978-623-118-461-0.",
      "https://buku.kemendikdasmen.go.id/katalog/ilmu-pengetahuan-alam-untuk-sma-ma-kelas-x-edisi-revisi", "#0284c7"),
    makeRef(330, "SMA", "SMA", 11, "Fisika", "978-623-472-721-0", "Fisika SMA/MA Kelas XI",
      "M. M. Radjawane, A. Tinambunan, and S. Jono, Fisika untuk SMA/MA Kelas XI, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-623-472-721-0.",
      "https://buku.kemendikdasmen.go.id/katalog/fisika-untuk-smama-kelas-xi", "#0369a1"),
    makeRef(331, "SMA", "SMA", 12, "Fisika", "978-623-472-722-7", "Fisika SMA/MA Kelas XII",
      "L. L. Sarah and I. R. Suwarma, Fisika untuk SMA/MA Kelas XII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-623-472-722-7.",
      "https://buku.kemendikdasmen.go.id/katalog/fisika-untuk-smama-kelas-xii", "#0369a1"),
    makeRef(332, "SMA", "SMA", 11, "Kimia", "978-602-427-923-3", "Kimia SMA/MA Kelas XI",
      "M. Ramli, N. Saridewi, T. M. Budhi, and A. Suhendar, Kimia untuk SMA/MA Kelas XI, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-427-923-3.",
      "https://buku.kemendikdasmen.go.id/katalog/kimia-untuk-smama-kelas-xi", "#0891b2"),
    makeRef(333, "SMA", "SMA", 12, "Kimia", "978-602-427-968-4", "Kimia SMA/MA Kelas XII",
      "G. Yuliani, H. Dianhar, and A. Suhendar, Kimia untuk SMA/MA Kelas XII (ISBN 978-602-427-968-4) &amp; Panduan Guru (ISBN 978-602-427-969-1). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-kimia-untuk-smama-kelas-xii", "#0891b2"),
    makeRef(334, "SMA", "SMA", 11, "Biologi", "978-602-427-893-9", "Biologi SMA/MA Kelas XI",
      "R. Solihat, E. Rustandi, W. Herpiandi, and Z. Nursani, Biologi untuk SMA/MA Kelas XI, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-427-893-9.",
      "https://buku.kemendikdasmen.go.id/katalog/biologi-untuk-smama-kelas-xi", "#16a34a"),
    makeRef(335, "SMA", "SMA", 12, "Biologi", "978-602-427-958-5", "Biologi SMA/MA Kelas XII",
      "S. Dewi, A. Shari, R. E. Purba, and R. G. Susilowarno, Biologi untuk SMA/MA Kelas XII (ISBN 978-602-427-958-5) &amp; Panduan Guru (ISBN 978-602-427-959-2). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-biologi-untuk-sma-kelas-xii", "#16a34a"),
    makeRef(336, "SMA", "SMA", 10, "IPS Terpadu", "978-623-118-469-6", "IPS Terpadu SMA/MA Kelas X (Revisi)",
      "S. Oktafiana, E. F. Jaya, and M. R. Satria, Ilmu Pengetahuan Sosial untuk SMA/MA Kelas X (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, ISBN 978-623-118-469-6.",
      "https://buku.kemendikdasmen.go.id/katalog/ilmu-pengetahuan-sosial-untuk-sma-ma-kelas-x-edisi-revisi", "#0f766e"),
    makeRef(337, "SMA", "SMA", 11, "Ekonomi", "978-602-244-851-8", "Ekonomi SMA Kelas XI",
      "Y. Fitriani and A. Nurjanah, Ekonomi untuk SMA Kelas XI, 1st ed. Jakarta, Indonesia: Pusat Kurikulum dan Perbukuan, Kemendikbudristek, 2021, ISBN 978-602-244-851-8.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-audio-ekonomi-sma-kelas-11", "#b45309"),
    makeRef(338, "SMA", "SMA", 12, "Ekonomi", "978-602-427-972-1", "Ekonomi SMA/MA Kelas XII",
      "A. Nurjanah and Y. Fitriani, Ekonomi untuk SMA/MA Kelas XII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-427-972-1.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-audio-ekonomi-untuk-sma-ma-kelas-xii-", "#b45309"),
    makeRef(339, "SMA", "SMA", 11, "Sejarah", "978-602-244-859-4", "Sejarah SMA/SMK Kelas XI",
      "M. Safitry, I. W. P. Utami, and Z. Ilyas, Sejarah untuk SMA/SMK Kelas XI, 1st ed. Jakarta, Indonesia: Pusat Kurikulum dan Perbukuan, Kemendikbudristek, 2021, ISBN 978-602-244-859-4.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-audio-sejarah-sma-kelas-11", "#9a3412"),
    makeRef(340, "SMA", "SMA", 12, "Sejarah", "978-602-427-965-3", "Sejarah SMA/MA Kelas XII",
      "M. Safitry, I. W. P. Utami, and A. Ratmanto, Sejarah untuk SMA/MA Kelas XII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-427-965-3.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-audio-sejarah-untuk-sma-ma-kelas-xii", "#9a3412"),
    makeRef(341, "SMA", "SMA", 11, "Geografi", "978-623-388-192-0", "Geografi SMA/MA Kelas XI (Revisi)",
      "B. Handoyo and N. Maulia, Geografi untuk SMA/MA Kelas XI (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen, ISBN 978-623-388-192-0.",
      "https://buku.kemendikdasmen.go.id/katalog/geografi-untuk-sma-ma-kelas-xi-edisi-revisi", "#0d9488"),
    makeRef(342, "SMA", "SMA", 12, "Geografi", "978-602-427-913-4", "Panduan Guru Geografi SMA/MA Kelas XII",
      "N. Maulia, Buku Panduan Guru Geografi untuk SMA/MA Kelas XII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-427-913-4.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-geografi-untuk-smama-kelas-xii", "#0d9488"),
    makeRef(343, "SMA", "SMA", 11, "Sosiologi", "978-602-244-847-1", "Sosiologi SMA Kelas XI",
      "J. H. G. Purwasih and S. S. Pratiwi, Sosiologi untuk SMA Kelas XI (ISBN 978-602-244-847-1) &amp; Panduan Guru Edisi Revisi (ISBN 978-602-358-924-1). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-sosiologi-untuk-sma-ma-kelas-xi-edisi-revisi", "#9333ea"),
    makeRef(344, "SMA", "SMA", 12, "Sosiologi", "978-602-427-974-5", "Panduan Guru Sosiologi SMA/MA Kelas XII",
      "S. S. Pratiwi and J. H. G. Purwasih, Buku Panduan Guru Sosiologi untuk SMA/MA Kelas XII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-427-974-5.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-sosiologi-untuk-smama-kelas-xii", "#9333ea"),
    makeRef(345, "SMA", "SMA", 10, "Bahasa Indonesia", "978-623-118-376-7", "Bahasa Indonesia SMA/SMK Kelas X (Revisi)",
      "F. T. Aulia, S. I. Gumilar, and A. Kurniawan, Bahasa Indonesia untuk SMA/SMK/MA/MAK Kelas X (Edisi Revisi). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, ISBN 978-623-118-376-7.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-audio-bahasa-indonesia-untuk-sma-smk-ma-mak-kelas-x-edisi-revisi", "#d97706"),
    makeRef(346, "SMA", "SMA", 11, "Bahasa Indonesia", "978-623-388-327-6", "Bahasa Indonesia SMA Kelas XI (Lanjut & Wajib)",
      "Maman and R. Purwahida, Bahasa Indonesia Tingkat Lanjut Kelas XI (Edisi Revisi) (ISBN 978-623-388-327-6) &amp; H. Marwati and K. Waskitaningtyas, Cerdas Cergas Berbahasa dan Bersastra Indonesia Kelas XI (ISBN 978-602-244-669-9). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen.",
      "https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-tingkat-lanjut-cakap-berbahasa-dan-bersastra-indonesia-untuk-smama-kelas-xi-edisi-revisi-", "#d97706"),
    makeRef(347, "SMA", "SMA", 12, "Bahasa Indonesia", "978-634-00-2429-6", "Bahasa Indonesia SMA Kelas XII (Lanjut & Wajib)",
      "Sa'bani, R. Sinaga, and N. L. Rochmah, Bahasa Indonesia Tingkat Lanjut untuk SMA/MA Kelas XII (Edisi Revisi) (ISBN 978-634-00-2429-6). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen.",
      "https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-tingkat-lanjut-untuk-smama-kelas-xii-edisi-revisi", "#d97706"),
    makeRef(348, "SMA", "SMA", 10, "Bahasa Inggris", "978-602-244-897-6", "Bahasa Inggris: Work in Progress Kelas X",
      "B. Hermawan, D. Haryanti, and N. Suryaningsih, Bahasa Inggris: Work in Progress untuk SMA/SMK/MA Kelas X, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022, ISBN 978-602-244-897-6.",
      "https://buku.kemendikdasmen.go.id/katalog/Bahasa-Inggris-Work-in-Progress-untuk-SMASMKMA-Kelas-X", "#7c3aed"),
    makeRef(349, "SMA", "SMA", 11, "Bahasa Inggris", "978-623-388-208-8", "English for Change & Elevate SMA Kelas XI",
      "R. Afrilyasanti and A. M. Indriastuti, Bahasa Inggris Tingkat Lanjut: Let's Elevate Our English Kelas XI (Edisi Revisi) (ISBN 978-623-388-208-8) &amp; P. Astuti et al., English for Change Kelas XI (ISBN 978-602-427-944-8). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen.",
      "https://buku.kemendikdasmen.go.id/katalog/bahasa-inggris-tingkat-lanjut-lets-elevate-our-english-untuk-sma-ma-kelas-xi-edisi-revisi", "#7c3aed"),
    makeRef(350, "SMA", "SMA", 12, "Bahasa Inggris", "978-602-427-947-9", "Life Today & Train of Thoughts SMA Kelas XII",
      "S. R. Hardini et al., Buku Panduan Guru Bahasa Inggris: Life Today Kelas XII (ISBN 978-602-427-947-9) &amp; Sunengsih et al., Train of Thoughts Kelas XII (ISBN 978-602-427-961-5). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2022.",
      "https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-bahasa-inggris-life-today-untuk-smama-kelas-xii", "#7c3aed"),
    makeRef(351, "SMA", "SMA", 10, "Pendidikan Pancasila", "978-623-194-603-4", "Pendidikan Pancasila SMA/SMK Kelas X",
      "M. H. P. Hadi, Rochimudin, and A. Asroni, Pendidikan Pancasila untuk SMA/MA/SMK/MAK Kelas X (ISBN 978-623-194-603-4; Panduan Guru 978-623-194-607-2). Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2023.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-pendidikan-pancasila-untuk-smamasmkmak-kelas-x", "#dc2626"),
    makeRef(352, "SMA", "SMA", 11, "Pendidikan Pancasila", "978-623-194-623-2", "Pendidikan Pancasila SMA/SMK Kelas XI",
      "S. Cahyati, S. Nurjanah, and A. Usman, Pendidikan Pancasila untuk SMA/MA/SMK/MAK Kelas XI, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2023, ISBN 978-623-194-623-2.",
      "https://buku.kemendikdasmen.go.id/katalog/pendidikan-pancasila-untuk-smamasmkmak-kelas-xi", "#dc2626"),
    makeRef(353, "SMA", "SMA", 12, "Pendidikan Pancasila", "978-623-194-639-3", "Panduan Guru Pendidikan Pancasila SMA XII",
      "D. A. Setiawan, H. Gazali, and I. Rohayani, Panduan Guru Pendidikan Pancasila untuk SMA/MA/SMK/MAK Kelas XII, 1st ed. Jakarta, Indonesia: Pusat Perbukuan, Kemendikbudristek, 2023, ISBN 978-623-194-639-3.",
      "https://buku.kemendikdasmen.go.id/katalog/panduan-guru-pendidikan-pancasila-untuk-smamasmkmak-kelas-xii", "#dc2626"),
    makeRef(354, "SMA", "SMA", 11, "Informatika", "978-623-388-204-0", "Informatika & Koding-KA SMA Kelas XI",
      "D. Chaerani et al., Informatika untuk SMA/MA Kelas XI (Edisi Revisi) (ISBN 978-623-388-204-0) &amp; I. Indarwati et al., Koding dan Kecerdasan Artifisial Kelas XI (ISBN 978-634-00-2052-6). Jakarta, Indonesia: Pusat Perbukuan, Kemendikdasmen.",
      "https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smama-kelas-xi-edisi-revisi", "#334155"),
    makeRef(355, "SMA", "SMA", 0, "Asesmen TKA", "Pusmendik 2025", "Kerangka Asesmen TKA SMA/MA/SMK",
      "Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen RI, Kerangka Asesmen Tes Kemampuan Akademik (TKA) Jenjang SMA/MA/SMK/MAK. Jakarta, Indonesia: Kemendikdasmen RI, 2025.",
      "https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sma/", "#1e3a8a"),
    makeRef(356, "SMA", "SMA", 0, "Asesmen TKA", "Perkaban BSKAP 45/2025", "Perkaban BSKAP No. 45/2025 (TKA SMA)",
      "Badan Standar, Kurikulum, dan Asesmen Pendidikan (BSKAP) Kemendikdasmen RI, Peraturan Kepala BSKAP Nomor 45 Tahun 2025 tentang Kerangka Asesmen TKA Jenjang SMA/MA dan SMK/MAK. Jakarta, Indonesia: Kemendikdasmen RI, 2025.",
      "https://pusmendik.kemendikdasmen.go.id/tka/unduhan/", "#1e3a8a"),

    /* === OPENSTAX OER (CC BY 4.0) — [357]–[360] === */
    makeRef(357, "SMA", "SMA", 0, "Fisika (OER)", "OpenStax CC BY 4.0", "OpenStax: College Physics 2e",
      "P. P. Urone and R. Hinrichs, College Physics 2e (Open Educational Resource, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2022.",
      "https://openstax.org/details/books/college-physics-2e", "#0f172a"),
    makeRef(358, "SMA", "SMA", 0, "Kimia (OER)", "OpenStax CC BY 4.0", "OpenStax: Chemistry 2e",
      "P. Flowers, K. Theopold, R. Langley, and W. R. Robinson, Chemistry 2e (Open Educational Resource, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2019.",
      "https://openstax.org/details/books/chemistry-2e", "#0f172a"),
    makeRef(359, "SMA", "SMA", 0, "Biologi (OER)", "OpenStax CC BY 4.0", "OpenStax: Biology 2e",
      "M. A. Clark, M. Douglas, and J. Choi, Biology 2e (Open Educational Resource, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2018.",
      "https://openstax.org/details/books/biology-2e", "#0f172a"),
    makeRef(360, "SMA", "SMA", 0, "Ekonomi (OER)", "OpenStax CC BY 4.0", "OpenStax: Principles of Economics 3e",
      "D. Shapiro, D. MacDonald, and S. A. Greenlaw, Principles of Economics 3e (Open Educational Resource, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2022.",
      "https://openstax.org/details/books/principles-economics-3e", "#0f172a")
  ];

  // Append into global IEEE arrays (idempotent)
  function appendUnique(arr) {
    if (!Array.isArray(arr)) return;
    const seen = new Set(arr.map(r => Number(r && r.no)));
    ABB_REFS_303_360.forEach(r => {
      if (!seen.has(r.no)) arr.push(r);
    });
  }
  if (typeof IEEE_REFERENCES_V12 !== "undefined") appendUnique(IEEE_REFERENCES_V12);
  if (typeof VERIFIED_REFERENCES !== "undefined") appendUnique(VERIFIED_REFERENCES);
  global.ABB_REFS_303_360 = ABB_REFS_303_360;

  // Lookup map by grade & subject for grounding every SMP/SMA question
  const REF_BY_NO = {};
  ABB_REFS_303_360.forEach(r => { REF_BY_NO[r.no] = r; });

  const REF_NO_MAP = {
    7: { "Matematika": [303], "IPA": [306], "Bahasa Indonesia": [310], "Bahasa Inggris": [313], "IPS": [316], "Pendidikan Pancasila": [319], "Informatika": [322] },
    8: { "Matematika": [304], "IPA": [307, 308], "Bahasa Indonesia": [311], "Bahasa Inggris": [314], "IPS": [317], "Pendidikan Pancasila": [320] },
    9: { "Matematika": [305], "IPA": [309], "Bahasa Indonesia": [312], "Bahasa Inggris": [315], "IPS": [318], "Pendidikan Pancasila": [321] },
    10: { "Matematika": [324], "Fisika": [329, 357], "Kimia": [329, 358], "Biologi": [329, 359], "Bahasa Indonesia": [345], "Bahasa Inggris": [348], "Ekonomi": [336, 360], "Sejarah": [336], "Geografi": [336], "Sosiologi": [336], "Pendidikan Pancasila": [351] },
    11: { "Matematika": [325, 326], "Fisika": [330, 357], "Kimia": [332, 358], "Biologi": [334, 359], "Bahasa Indonesia": [346], "Bahasa Inggris": [349], "Ekonomi": [337, 360], "Sejarah": [339], "Geografi": [341], "Sosiologi": [343], "Pendidikan Pancasila": [352], "Informatika": [354] },
    12: { "Matematika": [327, 328], "Fisika": [331, 357], "Kimia": [333, 358], "Biologi": [335, 359], "Bahasa Indonesia": [347], "Bahasa Inggris": [350], "Ekonomi": [338, 360], "Sejarah": [340], "Geografi": [342], "Sosiologi": [344], "Pendidikan Pancasila": [353] }
  };

  function getRefFor(kelas, mapel) {
    const kMap = REF_NO_MAP[Number(kelas)] || {};
    const nos = kMap[mapel] || (Number(kelas) <= 9 ? [323] : [355]);
    const primary = REF_BY_NO[nos[0]];
    if (!primary) return null;
    return {
      sumber: `${primary.shortTitle} (ISBN ${primary.isbn}) [${nos.map(n => n).join(", ")}]`,
      ieeeRefNos: nos.slice(),
      url: primary.url,
      isbn: primary.isbn
    };
  }

  global.ABB_SMPSMA_REF_MAP = REF_NO_MAP;
  global.SMPSMA_OFFICIAL_BOOKS = ABB_REFS_303_360;
  global.getSmpSmaRef = getRefFor;

  // Render helper for the interactive SIBI Catalog inside Mode SMP/SMA
  global.renderSmpSmaSibiCatalogHtml = function (jenjang, selectedKelas, selectedMapel, keyword) {
    const j = String(jenjang || "ALL").toUpperCase();
    const kNum = Number(selectedKelas) || 0;
    const mStr = String(selectedMapel || "ALL");
    const kw = String(keyword || "").toLowerCase().trim();
    const filtered = ABB_REFS_303_360.filter(b => {
      if (j !== "ALL" && b.jenjang !== j) return false;
      if (kNum && b.kelas !== kNum && b.kelas !== 0) return false;
      if (mStr !== "ALL" && !b.mapel.toLowerCase().includes(mStr.toLowerCase())) return false;
      if (kw && !(b.shortTitle + " " + b.mapel + " " + b.isbn + " " + b.text).toLowerCase().includes(kw)) return false;
      return true;
    });
    if (!filtered.length) return `<div class="stat-box" style="margin-top:10px;">Tidak ada buku cocok dengan filter saat ini.</div>`;
    return `<div class="sibi-catalog-grid">${filtered.map(b => `
      <div class="sibi-book-card">
        <div class="sibi-book-cover" style="background:${b.color};">
          <div style="font-size:0.65rem;opacity:0.9;">${b.jenjang}</div>
          <div style="font-size:0.95rem;margin:2px 0;">${b.kelas ? "K" + b.kelas : "REF"}</div>
          <div style="font-size:0.62rem;opacity:0.9;">[${b.no}]</div>
        </div>
        <div class="sibi-book-body">
          <div class="sibi-book-title">${b.shortTitle}</div>
          <div class="sibi-book-meta">${b.mapel} &bull; ${b.isbn}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
            <a class="btn btn-primary btn-sm" style="padding:4px 8px;font-size:0.74rem;text-decoration:none;" href="${b.url}" target="_blank" rel="noopener noreferrer">📖 Buka SIBI</a>
            <button type="button" class="btn btn-sm" style="padding:4px 8px;font-size:0.74rem;" onclick="navigator.clipboard && navigator.clipboard.writeText('[${b.no}] ' + (window.ABB_REFS_303_360.find(x=>x.no===${b.no})?.shortTitle||'') + ' — ${b.url}'); if(app&&app.showToast)app.showToast('📋 Sitasi [${b.no}] disalin!');">📋 IEEE [${b.no}]</button>
          </div>
        </div>
      </div>`).join("")}</div>`;
  };
})(typeof window !== "undefined" ? window : globalThis);
