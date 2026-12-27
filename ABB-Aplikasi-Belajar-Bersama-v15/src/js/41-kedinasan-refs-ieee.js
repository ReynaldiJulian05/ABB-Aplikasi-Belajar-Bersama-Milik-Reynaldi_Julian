/* ABB — Aplikasi Belajar Bersama v20.0 | by Reynaldi Julian | src/js/41-kedinasan-refs-ieee.js */
/* ============================================================================
   236 SITASI IEEE RESMI SEKOLAH KEDINASAN [361]–[596] (Total Daftar Pustaka = 596!)
   - [361] Portal Terpusat DIKDIN BKN
   - [362]–[386] PKN STAN (25 baru + 24 existing = 49 judul)
   - [387]–[412] IPDN (26 baru + 19 existing = 45 judul)
   - [413]–[441] Polstat STIS (29 baru + 15 existing = 44 judul)
   - [442]–[473] STMKG (32 baru + 14 existing = 46 judul)
   - [474]–[507] Poltek SSN (34 baru + 14 existing = 48 judul)
   - [508]–[533] STIN (26 baru + 17 existing = 43 judul)
   - [534]–[565] SIPENCATAR Kemenhub (32 baru + 12 existing = 44 judul)
   - [566]–[596] Poltekpin / Poltekip-Poltekim (31 baru + 11 existing = 42 judul)
   Seluruh URL 100% legal & terverifikasi (.go.id, .ac.id, NIST, WMO, ICAO, IMO, UNODC, IOM, OpenStax, UMN OTL).
   ============================================================================ */
(function initKedinasanRefsAndLibraries(global) {
  "use strict";

  function linkHtml(url) {
    return `<a href='${url}' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>${url}</a>`;
  }

  function makeRef(no, school, libCat, shortTitle, citeBody, url, color, extraUrl) {
    const mode = school === "pkn-stan" ? "STAN" : "KEDINASAN";
    const schoolLabel = {
      "dikdin": "DIKDIN BKN",
      "pkn-stan": "PKN STAN",
      "ipdn": "IPDN",
      "stis": "Polstat STIS",
      "stmkg": "STMKG",
      "ssn": "Poltek SSN",
      "stin": "STIN",
      "kemenhub": "SIPENCATAR Kemenhub",
      "poltekpin": "Poltekpin"
    }[school] || school.toUpperCase();
    const catLabel = {
      "ebook_oer": "Buku Teks / E-Book OER",
      "instansi": "Modul & Publikasi Instansi",
      "standar_intl": "Standar Internasional",
      "regulasi": "Regulasi Primer JDIH BPK"
    }[libCat] || "Referensi Resmi";
    const links = extraUrl
      ? `${linkHtml(url)} ; ${linkHtml(extraUrl)}`
      : linkHtml(url);
    return {
      no,
      mode,
      school,
      libCat,
      shortTitle,
      url,
      extraUrl: extraUrl || "",
      color: color || "#1e3a8a",
      kat: `${catLabel} — ${schoolLabel}`,
      text: `${citeBody} [Online]. Available: ${links}`
    };
  }

  const ABB_REFS_361_596 = [
    /* === PORTAL TERPUSAT DIKDIN BKN — [361] === */
    makeRef(361, "dikdin", "instansi", "Portal SSCASN Sekolah Kedinasan (DIKDIN BKN)",
      "Badan Kepegawaian Negara (BKN) RI, Portal Resmi Pendaftaran SSCASN Sekolah Kedinasan (DIKDIN). Jakarta, Indonesia: BKN RI, 2026.",
      "https://dikdin.bkn.go.id/", "#1e3a8a"),

    /* === A. PKN STAN (Kemenkeu) — [362]–[386] (25 Baru) === */
    makeRef(362, "pkn-stan", "ebook_oer", "OpenStax: Principles of Finance",
      "J. Dahlquist and R. Knight, Principles of Finance (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2022.",
      "https://openstax.org/details/books/principles-finance", "#1e3a8a"),
    makeRef(363, "pkn-stan", "ebook_oer", "OpenStax: Principles of Finance 2e",
      "J. Dahlquist et al., Principles of Finance 2e (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2025.",
      "https://openstax.org/details/books/principles-finance-2e", "#1e3a8a"),
    makeRef(364, "pkn-stan", "ebook_oer", "OpenStax: Managerial Accounting (Vol. 2)",
      "M. Franklin, P. Graybeal, and D. Cooper, Principles of Accounting, Volume 2: Managerial Accounting (OER, CC BY-NC-SA 4.0). Houston, TX, USA: OpenStax, Rice University, 2019.",
      "https://openstax.org/details/books/principles-managerial-accounting", "#1e3a8a"),
    makeRef(365, "pkn-stan", "ebook_oer", "OpenStax: Principles of Macroeconomics 3e",
      "D. Shapiro, D. MacDonald, and S. A. Greenlaw, Principles of Macroeconomics 3e (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2022.",
      "https://openstax.org/details/books/principles-macroeconomics-3e", "#1e3a8a"),
    makeRef(366, "pkn-stan", "ebook_oer", "OpenStax: Principles of Microeconomics 3e",
      "D. Shapiro, D. MacDonald, and S. A. Greenlaw, Principles of Microeconomics 3e (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2022.",
      "https://openstax.org/details/books/principles-microeconomics-3e", "#1e3a8a"),
    makeRef(367, "pkn-stan", "ebook_oer", "OpenStax: Business Law I Essentials 2e",
      "M. Mirabile, Business Law I Essentials 2e (OER, CC BY-NC-SA 4.0). Houston, TX, USA: OpenStax, Rice University, 2025.",
      "https://openstax.org/details/books/business-law-i-essentials-2e", "#1e3a8a"),
    makeRef(368, "pkn-stan", "instansi", "APBN 101: Mengenal APBN untuk Pemula (PKN STAN)",
      "S. Adhitama dkk., APBN 101: Mengenal APBN untuk Pemula. Tangerang Selatan, Indonesia: Penerbitan Politeknik Keuangan Negara STAN, 2023.",
      "https://penerbitan.pknstan.ac.id/books/apbn-101-mengenal-apbn-untuk-pemula/", "#1e3a8a"),
    makeRef(369, "pkn-stan", "instansi", "Portal UU APBN & Nota Keuangan TA 2026 (Kemenkeu)",
      "Kementerian Keuangan RI, Portal Informasi Publik UU APBN dan Nota Keuangan TA 2026. Jakarta, Indonesia: Kemenkeu RI, 2026.",
      "https://www.kemenkeu.go.id/informasi-publik/keuangan-negara/uu-apbn-dan-nota-keuangan", "#1e3a8a"),
    makeRef(370, "pkn-stan", "instansi", "Buku I: RUU APBN Tahun Anggaran 2026 (PDF)",
      "Kementerian Keuangan RI, Buku I: Rancangan Undang-Undang APBN Tahun Anggaran 2026. Jakarta, Indonesia: Kemenkeu RI, 2025.",
      "https://media.kemenkeu.go.id/getmedia/14c4a51a-9b43-4b5a-8028-711ffc4a784c/Buku-I-RUU-APBN-2026.pdf?ext=.pdf", "#1e3a8a"),
    makeRef(371, "pkn-stan", "instansi", "Buku II: Nota Keuangan RAPBN TA 2026 (PDF)",
      "Kementerian Keuangan RI, Buku II: Nota Keuangan Beserta RAPBN Tahun Anggaran 2026. Jakarta, Indonesia: Kemenkeu RI, 2025.",
      "https://media.kemenkeu.go.id/getmedia/0d55974c-45ad-48f4-8db3-3804b37d195e/Buku-II-Nota-Keuangan-RAPBN-TA-2026.pdf", "#1e3a8a"),
    makeRef(372, "pkn-stan", "instansi", "Buku I: UU APBN Tahun Anggaran 2025 (PDF)",
      "Kementerian Keuangan RI, Buku I: Undang-Undang APBN Tahun Anggaran 2025. Jakarta, Indonesia: Kemenkeu RI, 2024.",
      "https://media.kemenkeu.go.id/getmedia/08ce5ae6-89c5-42f8-bfeb-cd35ccb89ed9/Buku-I-UU-APBN-TA-2025.pdf?ext=.pdf", "#1e3a8a"),
    makeRef(373, "pkn-stan", "instansi", "Buku II: Nota Keuangan APBN TA 2025 (PDF)",
      "Kementerian Keuangan RI, Buku II: Nota Keuangan Beserta APBN Tahun Anggaran 2025. Jakarta, Indonesia: Kemenkeu RI, 2024.",
      "https://media.kemenkeu.go.id/getmedia/84501460-c812-45dd-9bc7-25185df35160/Buku-II-Nota-Keuangan-APBN-TA-2025.pdf?ext=.pdf", "#1e3a8a"),
    makeRef(374, "pkn-stan", "instansi", "Buku Informasi APBN 2025 & Budget in Brief (DJA)",
      "Direktorat Jenderal Anggaran (DJA) Kemenkeu RI, Buku Informasi APBN 2025 & Budget in Brief. Jakarta, Indonesia: DJA Kemenkeu RI, 2025.",
      "https://anggaran.kemenkeu.go.id/in/page/bukuinformasiapbn", "#1e3a8a"),
    makeRef(375, "pkn-stan", "instansi", "E-Book Pokok-Pokok Siklus APBN di Indonesia (DJA)",
      "Direktorat Jenderal Anggaran (DJA) Kemenkeu RI, E-Book Pokok-Pokok Siklus APBN di Indonesia & E-Magazine. Jakarta, Indonesia: DJA Kemenkeu RI, 2025.",
      "https://anggaran.kemenkeu.go.id/in/page/ebookdanemagazine", "#1e3a8a"),
    makeRef(376, "pkn-stan", "instansi", "Buku Jejak, Karya, dan Transformasi BPPK (PDF)",
      "Badan Pendidikan dan Pelatihan Keuangan (BPPK) Kemenkeu RI, Buku Jejak, Karya, dan Transformasi BPPK. Jakarta, Indonesia: BPPK Kemenkeu RI, 2024.",
      "https://bppk.kemenkeu.go.id/res/filestream/files/portal-bppk-media/content/page/document/Buku_Jejak_Karya_dan_Transformasi_BPPK.pdf", "#1e3a8a"),
    makeRef(377, "pkn-stan", "instansi", "Buku Cermat Pemotongan PPh 21/26 TER (DJP PDF)",
      "Direktorat Jenderal Pajak (DJP) Kemenkeu RI, Buku Cermat Pemotongan PPh Pasal 21/26 (Tarif Efektif Rata-Rata). Jakarta, Indonesia: DJP Kemenkeu RI, 2024.",
      "https://static.pajak.go.id/download/kalkulator/Buku_PPh2126_Release_20240108.pdf", "#1e3a8a"),
    makeRef(378, "pkn-stan", "instansi", "Buku Panduan Coretax DJP (Coretaxpedia)",
      "Direktorat Jenderal Pajak (DJP) Kemenkeu RI, Buku Panduan Coretax DJP (Coretaxpedia). Jakarta, Indonesia: DJP Kemenkeu RI, 2025.",
      "https://pajak.go.id/id/coretaxpedia/buku-panduan-coretax-djp", "#1e3a8a"),
    makeRef(379, "pkn-stan", "instansi", "Sumber Belajar Pajak & Modul PMK 136/2024 GloBE",
      "Direktorat Jenderal Pajak (DJP) Kemenkeu RI, Portal Sumber Belajar Pajak & Modul Pajak Minimum Global PMK 136/2024 (GloBE). Jakarta, Indonesia: DJP Kemenkeu RI, 2025.",
      "https://www.pajak.go.id/id/edukasi-pajak/sumber-belajar-pajak", "#1e3a8a"),
    makeRef(380, "pkn-stan", "ebook_oer", "Introduction to Financial Accounting (IFRS, OTL)",
      "D. Annand and H. Dauderis (ed. Athabasca Univ.), Introduction to Financial Accounting (IFRS) (OER). Minneapolis, MN, USA: Open Textbook Library, 2024.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-financial-accounting", "#1e3a8a"),
    makeRef(381, "pkn-stan", "ebook_oer", "Intermediate Financial Accounting Vol. 1 (IFRS)",
      "G. Arnold and S. Kyle, Intermediate Financial Accounting, Volume 1 (IFRS) (OER). Minneapolis, MN, USA: Open Textbook Library, 2021.",
      "https://open.umn.edu/opentextbooks/textbooks/intermediate-financial-accounting-volume-1", "#1e3a8a"),
    makeRef(382, "pkn-stan", "ebook_oer", "Accounting Analytics: Excel, SQL & Power BI",
      "Open Textbook Library, Accounting Analytics: An Integrated Approach (Excel, SQL, and Power BI for Financial & Audit Analytics) (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL, 2025.",
      "https://open.umn.edu/opentextbooks/textbooks/accounting-analytics-an-integrated-approach", "#1e3a8a"),
    makeRef(383, "pkn-stan", "ebook_oer", "Principles of Financial Accounting (UNG Press)",
      "C. Jonick, Principles of Financial Accounting (OER). Dahlonega, GA, USA: Univ. of North Georgia Press / Open Textbook Library, 2017.",
      "https://open.umn.edu/opentextbooks/textbooks/principles-of-financial-accounting", "#1e3a8a"),
    makeRef(384, "pkn-stan", "ebook_oer", "Managerial Accounting (OTL)",
      "K. Heisinger and J. B. Hoyle, Managerial Accounting (OER). Minneapolis, MN, USA: Open Textbook Library, 2012.",
      "https://open.umn.edu/opentextbooks/textbooks/managerial-accounting", "#1e3a8a"),
    makeRef(385, "pkn-stan", "ebook_oer", "Financial and Managerial Accounting (Costing & Audit)",
      "Open Textbook Library, Financial and Managerial Accounting (Internal Controls, Costing & Budgeting) (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL, 2023.",
      "https://open.umn.edu/opentextbooks/textbooks/financial-and-managerial-accounting", "#1e3a8a"),
    makeRef(386, "pkn-stan", "ebook_oer", "Introduction to Financial Accounting (U.S. GAAP)",
      "D. Annand, H. Dauderis, and D. Marchand, Introduction to Financial Accounting: U.S. GAAP Adaptation (OER). Minneapolis, MN, USA: Open Textbook Library, 2021.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-financial-accounting-u-s-gaap-adaptation", "#1e3a8a"),

    /* === B. IPDN (Kemendagri) — [387]–[412] (26 Baru) === */
    makeRef(387, "ipdn", "instansi", "Portal Resmi IPDN (FPP, FMP, FPM & Jarlatsuh)",
      "Institut Pemerintahan Dalam Negeri (IPDN), Portal Resmi Pendidikan Tinggi Kepamongprajaan (FPP, FMP, FPM & Jarlatsuh). Jatinangor, Indonesia: Kemendagri RI, 2026.",
      "https://ipdn.ac.id/", "#881337"),
    makeRef(388, "ipdn", "instansi", "Portal Program Profesi Kepamongprajaan (PPPKP)",
      "IPDN Kemendagri, Portal Program Profesi Kepamongprajaan (PPPKP). Jatinangor, Indonesia: IPDN, 2026.",
      "https://pppkp.ipdn.ac.id/", "#881337"),
    makeRef(389, "ipdn", "instansi", "FAQ Resmi Seleksi Penerimaan Calon Praja (SPCP)",
      "IPDN Kampus Sulawesi Selatan, FAQ Resmi Seleksi Penerimaan Calon Praja (SPCP IPDN). Gowa, Indonesia: IPDN, 2026.",
      "https://sulsel.ipdn.ac.id/faq/", "#881337"),
    makeRef(390, "ipdn", "instansi", "E-Book IPDN: Kepamongprajaan di Indonesia (PDF)",
      "Eprints IPDN, Buku Kepamongprajaan di Indonesia (E-Book PDF). Jatinangor, Indonesia: Perpustakaan Digital IPDN.",
      "https://eprints.ipdn.ac.id/13/2/ISI.pdf", "#881337"),
    makeRef(391, "ipdn", "instansi", "E-Book IPDN: Buku Organisasi Pemerintahan (PDF)",
      "Eprints IPDN, Buku Organisasi Pemerintahan (E-Book PDF). Jatinangor, Indonesia: Perpustakaan Digital IPDN.",
      "https://eprints.ipdn.ac.id/13581/1/BUKU%20ORGANISASI%20PEMERINTAHAN.pdf", "#881337"),
    makeRef(392, "ipdn", "instansi", "E-Book IPDN: Modul Etika Pemerintahan (M. Labolo)",
      "M. Labolo, Modul Etika Pemerintahan (E-Book PDF). Jatinangor, Indonesia: Eprints IPDN.",
      "https://eprints.ipdn.ac.id/23/2/ISI.pdf", "#881337"),
    makeRef(393, "ipdn", "instansi", "E-Book IPDN: SIM Pemerintahan (PDF)",
      "Eprints IPDN, Sistem Informasi Manajemen (SIM) Pemerintahan: Konsep dan Aplikasi (E-Book PDF). Jatinangor, Indonesia: IPDN.",
      "https://eprints.ipdn.ac.id/4548/1/Sistem%20Informasi%20Manajemen%20Pemerintahan.compressed.pdf", "#881337"),
    makeRef(394, "ipdn", "instansi", "E-Book IPDN: Pemerintah & Pemerintahan Indonesia",
      "Eprints IPDN, Pemerintah dan Pemerintahan Indonesia: Sebuah Bunga Rampai (E-Book PDF). Jatinangor, Indonesia: IPDN.",
      "https://eprints.ipdn.ac.id/5979/1/Buku%20Pemerintah%20dan%20Pemerintahan%20Indonesia%20sebuah%20Bunga%20Rampai.pdf", "#881337"),
    makeRef(395, "ipdn", "instansi", "E-Book IPDN: Desentralisasi Pemerintahan",
      "Eprints IPDN, Desentralisasi Pemerintahan dalam Perspektif Pembangunan Politik di Indonesia. Jatinangor, Indonesia: IPDN.",
      "https://eprints.ipdn.ac.id/5861/", "#881337"),
    makeRef(396, "ipdn", "ebook_oer", "OpenStax: Introduction to Political Science",
      "M. Rom, M. Hidaka, and R. Bzostek Walker, Introduction to Political Science (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2022.",
      "https://openstax.org/details/books/introduction-political-science", "#881337"),
    makeRef(397, "ipdn", "ebook_oer", "OpenStax: Introduction to Sociology 3e",
      "T. R. Conerly, K. Holmes, and A. L. Tamang, Introduction to Sociology 3e (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2021.",
      "https://openstax.org/details/books/introduction-sociology-3e", "#881337"),
    makeRef(398, "ipdn", "ebook_oer", "OpenStax: Introduction to Anthropology",
      "J. Hasty, D. G. Lewis, and M. M. Snipes, Introduction to Anthropology (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2022.",
      "https://openstax.org/details/books/introduction-anthropology", "#881337"),
    makeRef(399, "ipdn", "ebook_oer", "OpenStax: Organizational Behavior",
      "J. S. Black et al., Organizational Behavior (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2019.",
      "https://openstax.org/details/books/organizational-behavior", "#881337"),
    makeRef(400, "ipdn", "ebook_oer", "OpenStax: Principles of Management",
      "D. S. Bright et al., Principles of Management (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2019.",
      "https://openstax.org/details/books/principles-management", "#881337"),
    makeRef(401, "ipdn", "ebook_oer", "Public Administration: The Essentials (Renfro)",
      "J. Renfro, Public Administration: The Essentials (OER). Minneapolis, MN, USA: Open Textbook Library, 2024.",
      "https://open.umn.edu/opentextbooks/textbooks/1558", "#881337"),
    makeRef(402, "ipdn", "ebook_oer", "Public Policy: Origins, Practice, and Analysis",
      "Open Textbook Library, Public Policy: Origins, Practice, and Analysis (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL, 2023.",
      "https://open.umn.edu/opentextbooks/textbooks/public-policy-origins-practice-and-analysis", "#881337"),
    makeRef(403, "ipdn", "ebook_oer", "State and Local Government and Politics (2e)",
      "C. A. Simon, B. S. Steel, and N. P. Lovrich, State and Local Government and Politics: Prospects for Sustainability, 2nd ed. (OER). Corvallis, OR, USA: Oregon State Univ. / OTL, 2018.",
      "https://open.umn.edu/opentextbooks/textbooks/state-and-local-government-and-politics-prospects-for-sustainability-2st-edition-simon", "#881337"),
    makeRef(404, "ipdn", "ebook_oer", "The Exciting Dynamics of State and Local Government",
      "Open Textbook Library, The Exciting Dynamics of State and Local Government (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL, 2023.",
      "https://open.umn.edu/opentextbooks/textbooks/the-exciting-dynamics-of-state-and-local-government", "#881337"),
    makeRef(405, "ipdn", "ebook_oer", "Politics, Power, and Purpose",
      "Open Textbook Library, Politics, Power, and Purpose: An Orientation to Political Science (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL, 2022.",
      "https://open.umn.edu/opentextbooks/textbooks/politics-power-and-purpose-an-orientation-to-political-science", "#881337"),
    makeRef(406, "ipdn", "ebook_oer", "Quantitative Research Methods for Public Admin (3e)",
      "H. Jenkins-Smith et al., Quantitative Research Methods for Political Science, Public Policy and Public Administration (with Applications in R), 3rd ed. (OER). Norman, OK, USA: Univ. of Oklahoma / OTL, 2017.",
      "https://open.umn.edu/opentextbooks/textbooks/quantitative-research-methods-for-political-science-public-policy-and-public-administration-with-applications-in-r-3rd-edition", "#881337"),
    makeRef(407, "ipdn", "regulasi", "UU No. 6 Tahun 2014 tentang Desa",
      "Republik Indonesia, Undang-Undang Nomor 6 Tahun 2014 tentang Desa, Lembaran Negara RI Tahun 2014 Nomor 7. Jakarta, Indonesia: JDIH BPK RI, 2014.",
      "https://peraturan.bpk.go.id/Details/38582/uu-no-6-tahun-2014", "#881337"),
    makeRef(408, "ipdn", "regulasi", "UU No. 3 Tahun 2024 tentang Perubahan Kedua UU Desa",
      "Republik Indonesia, Undang-Undang Nomor 3 Tahun 2024 tentang Perubahan Kedua atas UU Nomor 6 Tahun 2014 tentang Desa. Jakarta, Indonesia: JDIH BPK RI, 2024.",
      "https://peraturan.bpk.go.id/Details/283617/uu-no-3-tahun-2024", "#881337"),
    makeRef(409, "ipdn", "regulasi", "PP No. 16 Tahun 2026 Pelaksanaan UU Desa",
      "Republik Indonesia, Peraturan Pemerintah Nomor 16 Tahun 2026 tentang Peraturan Pelaksanaan Undang-Undang Desa. Jakarta, Indonesia: JDIH BPK RI, 2026.",
      "https://peraturan.bpk.go.id/Details/349409/pp-no-16-tahun-2026", "#881337"),
    makeRef(410, "ipdn", "regulasi", "UU No. 24 Tahun 2013 Administrasi Kependudukan",
      "Republik Indonesia, Undang-Undang Nomor 24 Tahun 2013 tentang Perubahan atas UU Administrasi Kependudukan. Jakarta, Indonesia: JDIH BPK RI, 2013.",
      "https://peraturan.bpk.go.id/Details/38985/uu-no-24-tahun-2013", "#881337"),
    makeRef(411, "ipdn", "regulasi", "PP No. 12 Tahun 2019 Pengelolaan Keuangan Daerah",
      "Republik Indonesia, Peraturan Pemerintah Nomor 12 Tahun 2019 tentang Pengelolaan Keuangan Daerah. Jakarta, Indonesia: JDIH BPK RI, 2019.",
      "https://peraturan.bpk.go.id/Details/103888/pp-no-12-tahun-2019", "#881337"),
    makeRef(412, "ipdn", "regulasi", "Permendagri No. 110 Tahun 2016 tentang BPD",
      "Kementerian Dalam Negeri RI, Peraturan Menteri Dalam Negeri Nomor 110 Tahun 2016 tentang Badan Permusyawaratan Desa. Jakarta, Indonesia: JDIH BPK RI, 2016.",
      "https://peraturan.bpk.go.id/Details/352574/permendagri-no-110-tahun-2016", "#881337"),

    /* === C. POLSTAT STIS (BPS) — [413]–[441] (29 Baru) === */
    makeRef(413, "stis", "instansi", "Portal Resmi SPMB Polstat STIS",
      "Politeknik Statistika STIS, Portal Resmi SPMB Polstat STIS Ikatan Dinas. Jakarta, Indonesia: BPS RI, 2026.",
      "https://spmb.stis.ac.id/", "#0369a1"),
    makeRef(414, "stis", "instansi", "Portal Akademik Polstat STIS",
      "Politeknik Statistika STIS, Portal Akademik Statistika & Komputasi Statistik. Jakarta, Indonesia: BPS RI, 2026.",
      "https://www.stis.ac.id/", "#0369a1"),
    makeRef(415, "stis", "instansi", "Perpustakaan Digital SIMPus Polstat STIS",
      "Politeknik Statistika STIS, Sistem Informasi Perpustakaan Digital (SIMPus) Polstat STIS. Jakarta, Indonesia: STIS, 2026.",
      "https://simpus.stis.ac.id/koleksi", "#0369a1"),
    makeRef(416, "stis", "instansi", "Portal Publikasi Ilmiah PPPM Polstat STIS",
      "PPPM Polstat STIS, Portal Publikasi Ilmiah & Kajian Statistika. Jakarta, Indonesia: Polstat STIS, 2026.",
      "https://pppm.stis.ac.id/publikasi", "#0369a1"),
    makeRef(417, "stis", "instansi", "Buku PKL STIS: Sistem Pengumpulan Data (SPD)",
      "Polstat STIS, Buku Laporan PKL 61: Divisi Sistem Pengumpulan Data (SPD) (PDF). Jakarta, Indonesia: PPPM STIS, 2022.",
      "https://pppm.stis.ac.id/dataPKL/61/BukuLaporan/Buku%2010%20[Bidang%20TI-61]%20Laporan%20%20Divisi%20SPD.pdf", "#0369a1"),
    makeRef(418, "stis", "instansi", "Buku PKL STIS: Pengolahan & Visualisasi Data (PVD)",
      "Polstat STIS, Buku Laporan PKL 61: Divisi Pengolahan & Visualisasi Data (PVD) (PDF). Jakarta, Indonesia: PPPM STIS, 2022.",
      "https://pppm.stis.ac.id/dataPKL/61/BukuLaporan/Buku%2011%20[Bidang%20TI-61]%20Laporan%20Divisi%20PVD.pdf", "#0369a1"),
    makeRef(419, "stis", "regulasi", "UU No. 16 Tahun 1997 tentang Statistik",
      "Republik Indonesia, Undang-Undang Nomor 16 Tahun 1997 tentang Statistik, Lembaran Negara RI Tahun 1997 Nomor 39. Jakarta, Indonesia: JDIH BPK RI, 1997.",
      "https://peraturan.bpk.go.id/Details/45944/uu-no-16-tahun-1997", "#0369a1"),
    makeRef(420, "stis", "instansi", "BPS RI: Indikator Kesejahteraan Rakyat 2024",
      "Badan Pusat Statistik (BPS) RI, Indikator Kesejahteraan Rakyat 2024. Jakarta, Indonesia: BPS RI, 2024.",
      "https://www.bps.go.id/id/publication/2024/11/06/3ef10d3d82ed93f616ba9113/indikator-kesejahteraan-rakyat-2024.html", "#0369a1"),
    makeRef(421, "stis", "instansi", "BPS RI: Indeks Pembangunan Manusia (IPM) 2024",
      "BPS RI, Indeks Pembangunan Manusia (IPM) 2024. Jakarta, Indonesia: BPS RI, 2025.",
      "https://www.bps.go.id/id/publication/2025/05/15/dd9a3ce7dfae1c733e46338f/indeks-pembangunan-manusia-2024.html", "#0369a1"),
    makeRef(422, "stis", "instansi", "BPS RI: Keadaan Angkatan Kerja (Sakernas) Feb 2025",
      "BPS RI, Keadaan Angkatan Kerja di Indonesia (Sakernas) Februari 2025. Jakarta, Indonesia: BPS RI, 2025.",
      "https://www.bps.go.id/id/publication/2025/06/20/fec826c9a88adaa045a6ac9f/keadaan-angkatan-kerja-di-indonesia-februari-2025.html", "#0369a1"),
    makeRef(423, "stis", "instansi", "BPS RI: Pendapatan Nasional Indonesia 2020–2024",
      "BPS RI, Pendapatan Nasional Indonesia 2020–2024. Jakarta, Indonesia: BPS RI, 2025.",
      "https://www.bps.go.id/id/publication/2025/06/20/63d723755172c429560055db/pendapatan-nasional-indonesia-2020-2024.html", "#0369a1"),
    makeRef(424, "stis", "instansi", "BPS RI: Kemiskinan Makro di Indonesia 2024",
      "BPS RI, Penghitungan dan Analisis Kemiskinan Makro di Indonesia Tahun 2024. Jakarta, Indonesia: BPS RI, 2024.",
      "https://www.bps.go.id/id/publication/2024/11/29/31e54c0717742a2dc13300e4/penghitungan-dan-analisis-kemiskinan-makro-di-indonesia-tahun-2024.html", "#0369a1"),
    makeRef(425, "stis", "instansi", "BPS RI: Statistik Kriminal 2024/2025",
      "BPS RI, Statistik Kriminal 2024/2025. Jakarta, Indonesia: BPS RI, 2025.",
      "https://www.bps.go.id/id/publication/2025/12/12/2edc8ea4c35b19ba912fc7e4/statistik-kriminal-2024-2025.html", "#0369a1"),
    makeRef(426, "stis", "ebook_oer", "OpenStax: Introductory Business Statistics 2e",
      "A. Holmes, B. Illowsky, and S. Dean, Introductory Business Statistics 2e (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2023.",
      "https://openstax.org/details/books/introductory-business-statistics-2e", "#0369a1"),
    makeRef(427, "stis", "ebook_oer", "OpenStax: Principles of Data Science",
      "S. S. Sharda et al., Principles of Data Science (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2024.",
      "https://openstax.org/details/books/principles-data-science", "#0369a1"),
    makeRef(428, "stis", "ebook_oer", "OpenStax: Calculus Volume 1",
      "G. Strang and E. Herman, Calculus Volume 1 (OER, CC BY-NC-SA 4.0). Houston, TX, USA: OpenStax, Rice University, 2016.",
      "https://openstax.org/details/books/calculus-volume-1", "#0369a1"),
    makeRef(429, "stis", "ebook_oer", "OpenStax: Calculus Volume 2",
      "G. Strang and E. Herman, Calculus Volume 2 (OER, CC BY-NC-SA 4.0). Houston, TX, USA: OpenStax, Rice University, 2016.",
      "https://openstax.org/details/books/calculus-volume-2", "#0369a1"),
    makeRef(430, "stis", "ebook_oer", "OpenStax: Calculus Volume 3",
      "G. Strang and E. Herman, Calculus Volume 3 (OER, CC BY-NC-SA 4.0). Houston, TX, USA: OpenStax, Rice University, 2016.",
      "https://openstax.org/details/books/calculus-volume-3", "#0369a1"),
    makeRef(431, "stis", "ebook_oer", "OpenStax: Algebra and Trigonometry 2e",
      "J. Abramson, Algebra and Trigonometry 2e (OER, CC BY 4.0). Houston, TX, USA: OpenStax, Rice University, 2021.",
      "https://openstax.org/details/books/algebra-and-trigonometry-2e", "#0369a1"),
    makeRef(432, "stis", "ebook_oer", "Introduction to Probability (2nd ed., OTL)",
      "C. M. Grinstead and J. L. Snell, Introduction to Probability, 2nd ed. (OER). Minneapolis, MN, USA: Open Textbook Library.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-probability", "#0369a1"),
    makeRef(433, "stis", "ebook_oer", "Introduction to Modern Statistics (2nd ed.)",
      "M. Çetinkaya-Rundel and J. Hardin, Introduction to Modern Statistics, 2nd ed. (OER). OpenIntro / Open Textbook Library, 2024.",
      "https://open.umn.edu/opentextbooks/textbooks/549", "#0369a1"),
    makeRef(434, "stis", "ebook_oer", "Advanced High School Statistics (2nd ed.)",
      "D. Diez, C. Barr, and M. Çetinkaya-Rundel, Advanced High School Statistics, 2nd ed. (OER). OpenIntro / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/advanced-high-school-statistics-first-edition", "#0369a1"),
    makeRef(435, "stis", "ebook_oer", "Linear Algebra with Applications (Nicholson)",
      "W. K. Nicholson, Linear Algebra with Applications (OER). Lyryx / Open Textbook Library, 2021.",
      "https://open.umn.edu/opentextbooks/textbooks/linear-algebra-with-applications", "#0369a1"),
    makeRef(436, "stis", "ebook_oer", "A First Course in Linear Algebra (10th ed.)",
      "R. A. Beezer, A First Course in Linear Algebra, 10th ed. (OER). Univ. of Puget Sound / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/213", "#0369a1"),
    makeRef(437, "stis", "ebook_oer", "Think Stats: Probability & Statistics (2nd ed.)",
      "A. B. Downey, Think Stats: Probability and Statistics for Programmers, 2nd ed. (OER). Green Tea Press / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/think-stats-probability-and-statistics-for-programmers", "#0369a1"),
    makeRef(438, "stis", "ebook_oer", "Linear Regression Using R (Lilja)",
      "D. J. Lilja, Linear Regression Using R: An Introduction to Data Modeling (OER). Univ. of Minnesota Libraries / OTL, 2016.",
      "https://open.umn.edu/opentextbooks/textbooks/linear-regression-using-r-an-introduction-to-data-modeling", "#0369a1"),
    makeRef(439, "stis", "ebook_oer", "Intermediate Statistics with R (v3.0)",
      "M. Greenwood, Intermediate Statistics with R, v3.0 (OER). Montana State Univ. / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/intermediate-statistics-with-r", "#0369a1"),
    makeRef(440, "stis", "ebook_oer", "Introduction to Applied Statistics (OTL)",
      "Open Textbook Library, Introduction to Applied Statistics (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-applied-statistics", "#0369a1"),
    makeRef(441, "stis", "ebook_oer", "Python for Introductory Statistics (v2)",
      "Open Textbook Library, Python for Introductory Statistics, v2 (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL, 2024.",
      "https://open.umn.edu/opentextbooks/textbooks/2018", "#0369a1"),

    /* === D. STMKG (BMKG) — [442]–[473] (32 Baru) === */
    makeRef(442, "stmkg", "instansi", "Portal Resmi PTB STMKG",
      "STMKG BMKG, Portal Resmi Penerimaan Taruna Baru (PTB) STMKG. Tangerang Selatan, Indonesia: BMKG RI, 2026.",
      "https://ptb.stmkg.ac.id/", "#0f766e"),
    makeRef(443, "stmkg", "instansi", "Pengumuman PTB STMKG TA 2026/2027",
      "STMKG BMKG, Pengumuman Penerimaan Taruna Baru STMKG Tahun Akademik 2026/2027. Tangerang Selatan, Indonesia: BMKG RI, 2026.",
      "https://ptb.stmkg.ac.id/pengumuman/pengumuman-ptb-stmkg-tahun-akademik-20262027", "#0f766e"),
    makeRef(444, "stmkg", "regulasi", "UU No. 31 Tahun 2009 tentang MKG",
      "Republik Indonesia, Undang-Undang Nomor 31 Tahun 2009 tentang Meteorologi, Klimatologi, dan Geofisika. Jakarta, Indonesia: JDIH BPK RI, 2009.",
      "https://peraturan.bpk.go.id/Details/38769/uu-no-31-tahun-2009", "#0f766e"),
    makeRef(445, "stmkg", "regulasi", "UU No. 24 Tahun 2007 Penanggulangan Bencana",
      "Republik Indonesia, Undang-Undang Nomor 24 Tahun 2007 tentang Penanggulangan Bencana. Jakarta, Indonesia: JDIH BPK RI, 2007.",
      "https://peraturan.bpk.go.id/Details/39901/uu-no-24-tahun-2007", "#0f766e"),
    makeRef(446, "stmkg", "regulasi", "Peraturan BMKG No. 4/2022 Akses Data MKG (PDF)",
      "BMKG RI, Peraturan BMKG Nomor 4 Tahun 2022 tentang Kebijakan Pengaksesan Data MKG (PDF). Jakarta, Indonesia: JDIH BPK RI, 2022.",
      "https://peraturan.bpk.go.id/Download/220889/Peraturan%20BMKG_4_Tahun_2022.pdf", "#0f766e"),
    makeRef(447, "stmkg", "regulasi", "Perka BMKG No. 5/2020 OTK BMKG (PDF)",
      "BMKG RI, Perka BMKG Nomor 5 Tahun 2020 tentang Organisasi dan Tata Kerja BMKG (PDF). Jakarta, Indonesia: JDIH BPK RI, 2020.",
      "https://peraturan.bpk.go.id/Download/183276/Perka%20BMKG%20Nomor%205%20Tahun%202020.PDF", "#0f766e"),
    makeRef(448, "stmkg", "instansi", "BMKG GAIA — Portal Edukasi MKG (63+ Materi)",
      "BMKG RI, GAIA — Portal Edukasi Meteorologi, Klimatologi, dan Geofisika Terbuka (63+ Materi). Jakarta, Indonesia: BMKG RI, 2026.",
      "https://gaia.bmkg.go.id/edukasi-mkg", "#0f766e"),
    makeRef(449, "stmkg", "instansi", "Portal PPSDM MKG BMKG",
      "PPSDM MKG BMKG, Portal Pusat Pengembangan SDM Meteorologi, Klimatologi, dan Geofisika. Jakarta, Indonesia: BMKG RI, 2026.",
      "https://ppsdm.bmkg.go.id/", "#0f766e"),
    makeRef(450, "stmkg", "instansi", "BMKG: Katalog Gempa Merusak & Tsunami Indonesia",
      "BMKG RI, Katalog Gempa Bumi Merusak (1821–2025) & Katalog Tsunami Indonesia (416–2025). Jakarta, Indonesia: BMKG RI, 2026.",
      "https://www.bmkg.go.id/gempabumi/mitigasi/katalog-gempabumi-tsunami", "#0f766e"),
    makeRef(451, "stmkg", "standar_intl", "WMO-No. 8 Vol. I: Instruments & Observation",
      "World Meteorological Organization (WMO), WMO-No. 8 Vol. I: Guide to Instruments and Methods of Observation — Measurement of Meteorological Variables. Geneva: WMO, 2024.",
      "https://library.wmo.int/records/item/68695-guide-to-instruments-and-methods-of-observation", "#0f766e"),
    makeRef(452, "stmkg", "standar_intl", "WMO-No. 8 Vol. III: Observing Systems",
      "WMO, WMO-No. 8 Vol. III: Guide to Instruments and Methods of Observation — Observing Systems. Geneva: WMO, 2024.",
      "https://library.wmo.int/records/item/68661-guide-to-instruments-and-methods-of-observation", "#0f766e"),
    makeRef(453, "stmkg", "standar_intl", "WMO-No. 407: International Cloud Atlas",
      "WMO, WMO-No. 407: Manual on the Observation of Clouds and Other Meteors (International Cloud Atlas). Geneva: WMO, 2023.",
      "https://library.wmo.int/records/item/66297-manual-on-the-observation-of-clouds-and-other-meteors-international-cloud-atlas", "#0f766e"),
    makeRef(454, "stmkg", "standar_intl", "WMO-No. 100: Guide to Climatological Practices",
      "WMO, WMO-No. 100: Guide to Climatological Practices. Geneva: WMO, 2018.",
      "https://library.wmo.int/records/item/60113-guide-to-climatological-practices", "#0f766e"),
    makeRef(455, "stmkg", "standar_intl", "WMO-No. 168 Vol. I: Guide to Hydrological Practice",
      "WMO, WMO-No. 168 Vol. I: Guide to Hydrological Practice. Geneva: WMO, 2008.",
      "https://library.wmo.int/records/item/35804-guide-to-hydrological-practice", "#0f766e"),
    makeRef(456, "stmkg", "standar_intl", "WMO-No. 306 Vol. I.1: Alphanumeric Codes (SYNOP)",
      "WMO, WMO-No. 306 Vol. I.1: Manual on Codes — International Alphanumeric Codes (SYNOP/METAR). Geneva: WMO.",
      "https://library.wmo.int/records/item/35713-manual-on-codes-international-codes-volume-i-1", "#0f766e"),
    makeRef(457, "stmkg", "standar_intl", "WMO-No. 306 Vol. I.2: Binary Codes (BUFR/GRIB)",
      "WMO, WMO-No. 306 Vol. I.2: Manual on Codes — Binary Codes (BUFR/GRIB). Geneva: WMO.",
      "https://library.wmo.int/records/item/35625-manual-on-codes-international-codes-volume-i-2", "#0f766e"),
    makeRef(458, "stmkg", "standar_intl", "WMO-No. 834: Public Weather Services Practices",
      "WMO, WMO-No. 834: Guide to Public Weather Services Practices. Geneva: WMO.",
      "https://library.wmo.int/records/item/31935-guide-to-public-weather-services-practices", "#0f766e"),
    makeRef(459, "stmkg", "standar_intl", "WMO-No. 49 Vol. I: Technical Regulations",
      "WMO, WMO-No. 49 Vol. I: Technical Regulations — General Meteorological Standards and Recommended Practices. Geneva: WMO.",
      "https://library.wmo.int/viewer/35722/", "#0f766e"),
    makeRef(460, "stmkg", "ebook_oer", "OpenStax: University Physics Volume 2",
      "S. J. Ling, J. Sanny, and W. Moebs, University Physics Volume 2 (Thermodynamics, Electricity & Magnetism, CC BY 4.0). Houston, TX, USA: OpenStax, 2016.",
      "https://openstax.org/details/books/university-physics-volume-2", "#0f766e"),
    makeRef(461, "stmkg", "ebook_oer", "OpenStax: University Physics Volume 3",
      "S. J. Ling, J. Sanny, and W. Moebs, University Physics Volume 3 (Optics & Modern Physics, CC BY 4.0). Houston, TX, USA: OpenStax, 2016.",
      "https://openstax.org/details/books/university-physics-volume-3", "#0f766e"),
    makeRef(462, "stmkg", "ebook_oer", "OpenStax: Astronomy 2e",
      "A. Fraknoi, D. Morrison, and S. C. Wolff, Astronomy 2e (OER, CC BY 4.0). Houston, TX, USA: OpenStax, 2022.",
      "https://openstax.org/details/books/astronomy-2e", "#0f766e"),
    makeRef(463, "stmkg", "ebook_oer", "Exploring Weather and Climate (1e, OTL)",
      "Open Textbook Library, Exploring Weather and Climate, 1st ed. (OER). Minneapolis, MN, USA: Univ. of Minnesota OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/exploring-weather-and-climate-first-edition", "#0f766e"),
    makeRef(464, "stmkg", "ebook_oer", "Introduction to Climate Science (Schmittner)",
      "A. Schmittner, Introduction to Climate Science, 1st ed. (OER). Oregon State Univ. / OTL, 2018.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-climate-science-1st-edition-schmittner", "#0f766e"),
    makeRef(465, "stmkg", "ebook_oer", "Introduction to Earth Science (2e, Virginia Tech)",
      "L. Dastrup et al., Introduction to Earth Science, 2nd ed. (OER). Virginia Tech / OTL, 2023.",
      "https://open.umn.edu/opentextbooks/textbooks/1264", "#0f766e"),
    makeRef(466, "stmkg", "ebook_oer", "Physical Geology (Panchuk, OTL)",
      "K. Panchuk, Physical Geology, 1st Univ. of Saskatchewan ed. (OER). Univ. of Saskatchewan / OTL, 2019.",
      "https://open.umn.edu/opentextbooks/textbooks/physical-geology-first-university-of-saskatchewan-edition", "#0f766e"),
    makeRef(467, "stmkg", "ebook_oer", "Environmental Geology (Earle, BCcampus)",
      "S. Earle, Environmental Geology (OER). BCcampus / Open Textbook Library.",
      "https://open.umn.edu/opentextbooks/textbooks/environmental-geology", "#0f766e"),
    makeRef(468, "stmkg", "ebook_oer", "Introduction to Physical Oceanography (Stewart)",
      "R. H. Stewart, Introduction to Physical Oceanography (OER). Texas A&M Univ. / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/20", "#0f766e"),
    makeRef(469, "stmkg", "ebook_oer", "Introduction to Oceanography (Webb)",
      "P. Webb, Introduction to Oceanography (OER). Roger Williams Univ. / OTL, 2019.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-oceanography", "#0f766e"),
    makeRef(470, "stmkg", "ebook_oer", "Introduction to Engineering Thermodynamics",
      "C. Yan, Introduction to Engineering Thermodynamics (OER). BCcampus / OTL, 2022.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-engineering-thermodynamics", "#0f766e"),
    makeRef(471, "stmkg", "ebook_oer", "Electromagnetics Vol. 1 (Ellingson)",
      "S. W. Ellingson, Electromagnetics, Vol. 1 (OER). Virginia Tech / OTL, 2018.",
      "https://open.umn.edu/opentextbooks/textbooks/electromagnetics-vol-1", "#0f766e"),
    makeRef(472, "stmkg", "ebook_oer", "Open Signals and Systems Lab Exercises (2e)",
      "Open Textbook Library, Open Signals and Systems Laboratory Exercises, 2nd ed. (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/1055", "#0f766e"),
    makeRef(473, "stmkg", "ebook_oer", "Climate Toolkit: Science and Action (Granshaw)",
      "F. Granshaw, Climate Toolkit: A Resource Manual for Science and Action (OER). Portland State Univ. / OTL, 2020.",
      "https://open.umn.edu/opentextbooks/textbooks/874", "#0f766e"),

    /* === E. POLTEK SSN (BSSN) — [474]–[507] (34 Baru) === */
    makeRef(474, "ssn", "instansi", "Portal Resmi Poltek SSN",
      "Politeknik Siber dan Sandi Negara (Poltek SSN), Portal Resmi Perguruan Tinggi Kedinasan Keamanan Siber & Persandian. Bogor, Indonesia: BSSN RI, 2026.",
      "https://poltekssn.ac.id/", "#312e81"),
    makeRef(475, "ssn", "instansi", "Portal Resmi SPMB Poltek SSN",
      "Panitia SPMB Poltek SSN, Portal Resmi Seleksi Penerimaan Mahasiswa Baru Poltek SSN. Bogor, Indonesia: BSSN RI, 2026.",
      "https://penerimaan.poltekssn.ac.id/", "#312e81"),
    makeRef(476, "ssn", "instansi", "BSSN: Strategi Keamanan Siber Nasional (SKSN)",
      "Badan Siber dan Sandi Negara (BSSN) RI, Strategi Keamanan Siber Nasional (SKSN). Jakarta, Indonesia: BSSN RI, 2024.",
      "https://www.bssn.go.id/strategi-keamanan-siber-nasional/", "#312e81"),
    makeRef(477, "ssn", "instansi", "Buku Poltek SSN: Manajemen Kerentanan (PDF)",
      "Poltek SSN, Buku Kajian Ketahanan Keamanan Siber: Manajemen Kerentanan (PDF). Bogor, Indonesia: Poltek SSN, 2024.",
      "https://poltekssn.ac.id/wp-content/uploads/2024/12/101224_Buku_Kajian_Ketahanan_Keamanan_Siber_Manajemen_Kerentanan-1.pdf", "#312e81"),
    makeRef(478, "ssn", "instansi", "Jurnal Info Kripto: Kebijakan NIST CSF 2.0",
      "Jurnal Info Kripto Poltek SSN, Penyusunan Kebijakan Pengamanan Berbasis NIST CSF 2.0 (PDF). Bogor, Indonesia: Poltek SSN, 2024.",
      "https://infokripto.poltekssn.ac.id/index.php/infokripto/article/download/81/66", "#312e81"),
    makeRef(479, "ssn", "regulasi", "Perpres No. 28 Tahun 2021 tentang BSSN",
      "Republik Indonesia, Peraturan Presiden Nomor 28 Tahun 2021 tentang Badan Siber dan Sandi Negara. Jakarta, Indonesia: JDIH BPK RI, 2021.",
      "https://peraturan.bpk.go.id/Details/165493/perpres-no-28-tahun-2021", "#312e81"),
    makeRef(480, "ssn", "regulasi", "Perpres No. 47 Tahun 2023 tentang SKSN",
      "Republik Indonesia, Peraturan Presiden Nomor 47 Tahun 2023 tentang Strategi Keamanan Siber Nasional dan Manajemen Krisis Siber. Jakarta, Indonesia: JDIH BPK RI, 2023.",
      "https://peraturan.bpk.go.id/Details/255542/perpres-no-47-tahun-2023", "#312e81"),
    makeRef(481, "ssn", "standar_intl", "NIST CSWP 29: Cybersecurity Framework (CSF) 2.0",
      "NIST, NIST CSWP 29: The NIST Cybersecurity Framework (CSF) 2.0. Gaithersburg, MD, USA: NIST, 2024.",
      "https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final", "#312e81"),
    makeRef(482, "ssn", "standar_intl", "NIST SP 800-12 Rev. 1: Intro Info Security",
      "M. Nieles, K. Dempsey, and V. Y. Pillitteri, NIST SP 800-12 Rev. 1: An Introduction to Information Security. Gaithersburg, MD, USA: NIST, 2017.",
      "https://csrc.nist.gov/pubs/sp/800/12/r1/final", "#312e81"),
    makeRef(483, "ssn", "standar_intl", "NIST SP 800-30 Rev. 1: Risk Assessments",
      "NIST, NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments. Gaithersburg, MD, USA: NIST, 2012.",
      "https://csrc.nist.gov/pubs/sp/800/30/r1/final", "#312e81"),
    makeRef(484, "ssn", "standar_intl", "NIST SP 800-37 Rev. 2: Risk Management Framework",
      "NIST, NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations. Gaithersburg, MD, USA: NIST, 2018.",
      "https://csrc.nist.gov/pubs/sp/800/37/r2/final", "#312e81"),
    makeRef(485, "ssn", "standar_intl", "NIST SP 800-53 Rev. 5: Security & Privacy Controls",
      "NIST, NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations. Gaithersburg, MD, USA: NIST, 2020.",
      "https://csrc.nist.gov/pubs/sp/800/53/r5/final", "#312e81"),
    makeRef(486, "ssn", "standar_intl", "NIST SP 800-57 Pt. 1 Rev. 5: Key Management",
      "E. Barker, NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management — General. Gaithersburg, MD, USA: NIST, 2020.",
      "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final", "#312e81"),
    makeRef(487, "ssn", "standar_intl", "NIST SP 800-61 Rev. 3: Incident Response",
      "NIST, NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations for Cybersecurity Risk Management. Gaithersburg, MD, USA: NIST, 2025.",
      "https://csrc.nist.gov/pubs/sp/800/61/r3/final", "#312e81"),
    makeRef(488, "ssn", "standar_intl", "NIST SP 800-63-4: Digital Identity Guidelines",
      "NIST, NIST SP 800-63-4: Digital Identity Guidelines. Gaithersburg, MD, USA: NIST, 2025.",
      "https://csrc.nist.gov/pubs/sp/800/63/4/final", "#312e81"),
    makeRef(489, "ssn", "standar_intl", "NIST SP 800-82 Rev. 3: OT Security Guide",
      "NIST, NIST SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security. Gaithersburg, MD, USA: NIST, 2023.",
      "https://csrc.nist.gov/pubs/sp/800/82/r3/final", "#312e81"),
    makeRef(490, "ssn", "standar_intl", "NIST SP 800-86: Forensics in Incident Response",
      "K. Kent et al., NIST SP 800-86: Guide to Integrating Forensic Techniques into Incident Response. Gaithersburg, MD, USA: NIST, 2006.",
      "https://csrc.nist.gov/pubs/sp/800/86/final", "#312e81"),
    makeRef(491, "ssn", "standar_intl", "NIST SP 800-115: InfoSec Testing & Assessment",
      "K. Scarfone et al., NIST SP 800-115: Technical Guide to Information Security Testing and Assessment. Gaithersburg, MD, USA: NIST, 2008.",
      "https://csrc.nist.gov/pubs/sp/800/115/final", "#312e81"),
    makeRef(492, "ssn", "standar_intl", "NIST SP 800-171 Rev. 2: Protecting CUI",
      "NIST, NIST SP 800-171 Rev. 2: Protecting Controlled Unclassified Information in Nonfederal Systems. Gaithersburg, MD, USA: NIST, 2020.",
      "https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final", "#312e81"),
    makeRef(493, "ssn", "standar_intl", "NIST SP 800-207A: Zero Trust Architecture",
      "NIST, NIST SP 800-207A: A Zero Trust Architecture Model for Access Control in Cloud-Native Applications. Gaithersburg, MD, USA: NIST, 2023.",
      "https://csrc.nist.gov/pubs/sp/800/207/a/final", "#312e81"),
    makeRef(494, "ssn", "standar_intl", "NIST FIPS 197: Advanced Encryption Standard (AES)",
      "NIST, FIPS PUB 197 (upd. 2023): Advanced Encryption Standard (AES). Gaithersburg, MD, USA: NIST, 2023.",
      "https://csrc.nist.gov/pubs/fips/197/final", "#312e81"),
    makeRef(495, "ssn", "standar_intl", "NIST FIPS 202: SHA-3 Hash Standard",
      "NIST, FIPS PUB 202: SHA-3 Standard — Permutation-Based Hash and Extendable-Output Functions. Gaithersburg, MD, USA: NIST, 2015.",
      "https://csrc.nist.gov/pubs/fips/202/final", "#312e81"),
    makeRef(496, "ssn", "standar_intl", "NIST FIPS 204: ML-DSA Post-Quantum Signature",
      "NIST, FIPS PUB 204: Module-Lattice-Based Digital Signature Standard (ML-DSA / Post-Quantum Cryptography). Gaithersburg, MD, USA: NIST, 2024.",
      "https://csrc.nist.gov/pubs/fips/204/final", "#312e81"),
    makeRef(497, "ssn", "standar_intl", "NIST FIPS 205: SLH-DSA Post-Quantum Signature",
      "NIST, FIPS PUB 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA / Post-Quantum Cryptography). Gaithersburg, MD, USA: NIST, 2024.",
      "https://csrc.nist.gov/pubs/fips/205/final", "#312e81"),
    makeRef(498, "ssn", "ebook_oer", "OpenStax: Introduction to Python Programming",
      "U. N. Dey et al., Introduction to Python Programming (OER, CC BY 4.0). Houston, TX, USA: OpenStax, 2024.",
      "https://openstax.org/details/books/introduction-python-programming", "#312e81"),
    makeRef(499, "ssn", "ebook_oer", "The Joy of Cryptography (Rosulek)",
      "M. Rosulek, The Joy of Cryptography (OER). Oregon State Univ. / Open Textbook Library, 2021.",
      "https://open.umn.edu/opentextbooks/textbooks/the-joy-of-cryptography", "#312e81"),
    makeRef(500, "ssn", "ebook_oer", "Computer Systems Security: Planning for Success",
      "Open Textbook Library, Computer Systems Security: Planning for Success (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/computer-systems-security-planning-for-success", "#312e81"),
    makeRef(501, "ssn", "ebook_oer", "Computer Networks: A Systems Approach",
      "L. L. Peterson and B. S. Davie, Computer Networks: A Systems Approach (OER). Systems Approach LLC / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/771", "#312e81"),
    makeRef(502, "ssn", "ebook_oer", "An Introduction to Computer Networks (2e)",
      "P. L. Dordal, An Introduction to Computer Networks, 2nd ed. (OER). Loyola Univ. Chicago / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/an-introduction-to-computer-networks", "#312e81"),
    makeRef(503, "ssn", "ebook_oer", "Discrete Mathematics for IT (OTL)",
      "Open Textbook Library, Discrete Mathematics for Information Technology, 1st Canadian ed. (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/discrete-mathematics-for-information-technology-first-canadian-edition", "#312e81"),
    makeRef(504, "ssn", "ebook_oer", "Operating Systems and Middleware (Hailperin)",
      "M. Hailperin, Operating Systems and Middleware: Supporting Controlled Interaction (OER). Gustavus Adolphus College / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/operating-systems-and-middleware-supporting-controlled-interaction", "#312e81"),
    makeRef(505, "ssn", "ebook_oer", "An Open Guide to Data Structures & Algorithms",
      "Open Textbook Library, An Open Guide to Data Structures and Algorithms (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/an-open-guide-to-data-structures-and-algorithms", "#312e81"),
    makeRef(506, "ssn", "ebook_oer", "Open Data Structures: An Introduction (Morin)",
      "P. Morin, Open Data Structures: An Introduction (OER). Athabasca Univ. Press / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/171", "#312e81"),
    makeRef(507, "ssn", "ebook_oer", "Intro Computer Programming with Python (OTL)",
      "Open Textbook Library, Introduction to Computer Programming with Python (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-computer-programming-with-python", "#312e81"),

    /* === F. STIN (BIN) — [508]–[533] (26 Baru) === */
    makeRef(508, "stin", "instansi", "Portal Resmi PTB STIN & Akademik STIN",
      "Sekolah Tinggi Intelijen Negara (STIN), Portal Resmi Penerimaan Taruna Baru (PTB) & Akademik STIN. Sentul, Bogor, Indonesia: BIN RI, 2026.",
      "https://ptb.stin.ac.id/", "#1e293b", "https://stin.ac.id/"),
    makeRef(509, "stin", "regulasi", "UU No. 17 Tahun 2011 Intelijen Negara",
      "Republik Indonesia, Undang-Undang Nomor 17 Tahun 2011 tentang Intelijen Negara, Lembaran Negara RI Tahun 2011 Nomor 105. Jakarta, Indonesia: JDIH BPK RI, 2011.",
      "https://peraturan.bpk.go.id/Details/39236/uu-no-17-tahun-2011", "#1e293b"),
    makeRef(510, "stin", "regulasi", "Perpres No. 90 Tahun 2012 tentang BIN",
      "Republik Indonesia, Peraturan Presiden Nomor 90 Tahun 2012 tentang Badan Intelijen Negara. Jakarta, Indonesia: JDIH BPK RI, 2012.",
      "https://peraturan.bpk.go.id/Details/41335/perpres-no-90-tahun-2012", "#1e293b"),
    makeRef(511, "stin", "regulasi", "Perpres No. 79 Tahun 2020 Perubahan Organisasi BIN",
      "Republik Indonesia, Peraturan Presiden Nomor 79 Tahun 2020 tentang Perubahan Kedua atas Perpres Nomor 90 Tahun 2012 tentang BIN. Jakarta, Indonesia: JDIH BPK RI, 2020.",
      "https://peraturan.bpk.go.id/Details/142193/perpres-no-79-tahun-2020", "#1e293b"),
    makeRef(512, "stin", "regulasi", "UU No. 3 Tahun 2002 Pertahanan Negara",
      "Republik Indonesia, Undang-Undang Nomor 3 Tahun 2002 tentang Pertahanan Negara. Jakarta, Indonesia: JDIH BPK RI, 2002.",
      "https://peraturan.bpk.go.id/Details/44421/uu-no-3-tahun-2002", "#1e293b"),
    makeRef(513, "stin", "regulasi", "UU No. 34/2004 jo. UU No. 3/2025 tentang TNI",
      "Republik Indonesia, Undang-Undang Nomor 34 Tahun 2004 jo. Undang-Undang Nomor 3 Tahun 2025 tentang Tentara Nasional Indonesia. Jakarta, Indonesia: JDIH BPK RI, 2004/2025.",
      "https://peraturan.bpk.go.id/Details/40774/uu-no-34-tahun-2004", "#1e293b", "https://peraturan.bpk.go.id/Details/319166/uu-no-3-tahun-2025"),
    makeRef(514, "stin", "instansi", "Kemhan RI: Buku Putih Pertahanan Indonesia (PDF)",
      "Kementerian Pertahanan RI, Buku Putih Pertahanan Indonesia (PDF). Jakarta, Indonesia: Kemhan RI, 2022.",
      "https://www.kemhan.go.id/wp-content/uploads/2022/08/BUKU-PUTIH.pdf", "#1e293b"),
    makeRef(515, "stin", "instansi", "Kemhan RI: WIRA Edisi Khusus Ketahanan Nasional",
      "Kementerian Pertahanan RI, Majalah WIRA Edisi Khusus: Ketahanan Nasional dan Bela Negara (PDF). Jakarta, Indonesia: Kemhan RI, 2018.",
      "https://www.kemhan.go.id/wp-content/uploads/2018/11/wiraedisikhusus1.pdf", "#1e293b"),
    makeRef(516, "stin", "instansi", "Lemhannas: Swantara Edisi 57 (Juni 2026 PDF)",
      "Lembaga Ketahanan Nasional (Lemhannas) RI, Majalah Swantara Edisi 57 (Juni 2026): Wawasan Nusantara & Ketahanan Nasional (PDF). Jakarta, Indonesia: Lemhannas RI, 2026.",
      "https://lemhannas.go.id/cdn/majalahswantara/1/4/3/swantara-edisi-57-rev.pdf", "#1e293b"),
    makeRef(517, "stin", "instansi", "Lemhannas: Swantara Edisi 51 Geopolitik (PDF)",
      "Lemhannas RI, Majalah Swantara Edisi 51: Geopolitik Indonesia & Ketahanan Nasional (PDF). Jakarta, Indonesia: Lemhannas RI, 2024.",
      "https://lemhannas.go.id/cdn/majalahswantara/7/1/Swantara_Edisi_51.pdf", "#1e293b"),
    makeRef(518, "stin", "instansi", "Jurnal Kajian Lemhannas RI (Portal Jurnal)",
      "Lemhannas RI, Jurnal Kajian Lembaga Ketahanan Nasional RI (Kepemimpinan Strategis & Ketahanan Nasional). Jakarta, Indonesia: Lemhannas RI, 2026.",
      "https://jurnal.lemhannas.go.id/", "#1e293b"),
    makeRef(519, "stin", "instansi", "JKL RI: Bela Negara Era Digital (D. Hartono)",
      "D. Hartono, Fenomena Kesadaran Bela Negara di Era Digital dalam Perspektif Ketahanan Nasional, Jurnal Kajian Lemhannas RI, Vol. 8 No. 1. Jakarta, Indonesia: Lemhannas RI, 2022.",
      "https://jurnal.lemhannas.go.id/index.php/jkl/article/view/301", "#1e293b"),
    makeRef(520, "stin", "instansi", "JKL RI Vol. 10/1: Terorisme & Ketahanan Nasional",
      "Lemhannas RI, Jurnal Kajian Lemhannas Vol. 10 No. 1: Penanggulangan Terorisme dalam Perspektif Ketahanan Nasional. Jakarta, Indonesia: Lemhannas RI, 2022.",
      "https://jurnal.lemhannas.go.id/index.php/jkl/issue/view/21", "#1e293b"),
    makeRef(521, "stin", "ebook_oer", "OpenStax: World History Vol. 2 (From 1400)",
      "A. Kordas et al., World History Volume 2: From 1400 (OER, CC BY 4.0). Houston, TX, USA: OpenStax, 2022.",
      "https://openstax.org/details/books/world-history-volume-2", "#1e293b"),
    makeRef(522, "stin", "ebook_oer", "International Relations (McGlinchey, OTL)",
      "S. McGlinchey (ed.), International Relations (OER). Bristol, UK: E-International Relations / OTL, 2017.",
      "https://open.umn.edu/opentextbooks/textbooks/international-relations", "#1e293b"),
    makeRef(523, "stin", "ebook_oer", "International Relations Theory (McGlinchey)",
      "S. McGlinchey, R. Walters, and C. Scheinpflug, International Relations Theory (OER). E-International Relations / OTL, 2017.",
      "https://open.umn.edu/opentextbooks/textbooks/international-relations-theory", "#1e293b"),
    makeRef(524, "stin", "ebook_oer", "History of International Relations (Ringmar)",
      "E. Ringmar, History of International Relations: A Non-European Perspective (OER). Open Book Publishers / OTL, 2019.",
      "https://open.umn.edu/opentextbooks/textbooks/760", "#1e293b"),
    makeRef(525, "stin", "ebook_oer", "Conflict, War and Revolution (LSE Press)",
      "P. Kelly, Conflict, War and Revolution: The Problem of Politics in International Political Thought (OER). London, UK: LSE Press / OTL, 2022.",
      "https://open.umn.edu/opentextbooks/textbooks/conflict-war-and-revolution-the-problem-of-politics-in-international-political-thought", "#1e293b"),
    makeRef(526, "stin", "ebook_oer", "The Office of the Presidency & Foreign Policy",
      "Open Textbook Library, The Office of the Presidency: Powers, Foreign Policy & Responsibilities (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/the-office-of-the-presidency-powers-and-responsibilities-first-edition", "#1e293b"),
    makeRef(527, "stin", "ebook_oer", "Intro to Logic and Critical Thinking (Van Cleave)",
      "M. Van Cleave, Introduction to Logic and Critical Thinking (OER). Lansing Community College / OTL, 2016.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-logic-and-critical-thinking", "#1e293b"),
    makeRef(528, "stin", "ebook_oer", "Fundamental Methods of Logic (Knachel)",
      "M. Knachel, Fundamental Methods of Logic (OER). Univ. of Wisconsin-Milwaukee / OTL, 2017.",
      "https://open.umn.edu/opentextbooks/textbooks/fundamental-methods-of-logic", "#1e293b"),
    makeRef(529, "stin", "ebook_oer", "Critical Thinking in Academic Research (2e)",
      "Open Textbook Library, Critical Thinking in Academic Research, 2nd ed. (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/critical-thinking-in-academic-research", "#1e293b"),
    makeRef(530, "stin", "ebook_oer", "Introduction to Psychology (Univ. Saskatchewan)",
      "J. Cummings and L. Sanders, Introduction to Psychology (OER). Univ. of Saskatchewan / OTL, 2019.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-psychology-2019", "#1e293b"),
    makeRef(531, "stin", "ebook_oer", "General Psychology for Honors Students (OTL)",
      "Open Textbook Library, General Psychology for Honors Students (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/general-psychology-for-honors-students", "#1e293b"),
    makeRef(532, "stin", "ebook_oer", "Psychology: The Science of Human Potential",
      "Open Textbook Library, Psychology: The Science of Human Potential (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/psychology-the-science-of-human-potential", "#1e293b"),
    makeRef(533, "stin", "ebook_oer", "Research Methods for the Social Sciences (OTL)",
      "Open Textbook Library, Research Methods for the Social Sciences: An Introduction (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/1589", "#1e293b"),

    /* === G. SIPENCATAR KEMENHUB (22 PT BPSDMP) — [534]–[565] (32 Baru) === */
    makeRef(534, "kemenhub", "instansi", "Portal Resmi SIPENCATAR Kemenhub",
      "Kementerian Perhubungan RI, Portal Resmi Seleksi Penerimaan Calon Taruna (SIPENCATAR) Pola Pembibitan. Jakarta, Indonesia: BPSDMP Kemenhub RI, 2026.",
      "https://sipencatar.kemenhub.go.id/", "#1d4ed8"),
    makeRef(535, "kemenhub", "instansi", "Portal Panduan Pendaftaran SIPENCATAR",
      "Kementerian Perhubungan RI, Portal Panduan & Alur Pendaftaran SIPENCATAR. Jakarta, Indonesia: BPSDMP Kemenhub RI, 2026.",
      "https://sipencatar.kemenhub.go.id/panduan/", "#1d4ed8"),
    makeRef(536, "kemenhub", "instansi", "Direktori 22 PT Kedinasan BPSDMP Kemenhub",
      "BPSDMP Kemenhub RI, Direktori Resmi 22 Perguruan Tinggi Kedinasan Kementerian Perhubungan. Jakarta, Indonesia: Kemenhub RI, 2026.",
      "https://bpsdm.kemenhub.go.id/sekolah-kedinasan", "#1d4ed8"),
    makeRef(537, "kemenhub", "instansi", "Katalog Booklet Keselamatan Transportasi Kemenhub",
      "Kemenhub RI, Katalog Publikasi Booklet & Ensiklopedia Keselamatan Transportasi. Jakarta, Indonesia: Kemenhub RI, 2025.",
      "https://kemenhub.go.id/post/kategori/publikasi-booklet", "#1d4ed8"),
    makeRef(538, "kemenhub", "instansi", "Portal JDIH Kemenhub (4 Matra Transportasi)",
      "Kemenhub RI, Portal JDIH Kementerian Perhubungan (Regulasi 4 Matra Transportasi). Jakarta, Indonesia: Kemenhub RI, 2026.",
      "https://jdih.kemenhub.go.id/", "#1d4ed8"),
    makeRef(539, "kemenhub", "instansi", "Ditjen Hubud: Regulasi CASR Penerbangan",
      "Ditjen Perhubungan Udara Kemenhub, Regulasi Keselamatan Penerbangan Sipil (CASR). Jakarta, Indonesia: Ditjen Hubud, 2026.",
      "https://hubud.kemenhub.go.id/regulasi/rule/4", "#1d4ed8"),
    makeRef(540, "kemenhub", "instansi", "DJKA: Dokumen Keselamatan Perkeretaapian (PDF)",
      "Ditjen Perkeretaapian (DJKA) Kemenhub, Dokumen Keselamatan Perkeretaapian (PDF). Jakarta, Indonesia: DJKA Kemenhub, 2024.",
      "https://djka.kemenhub.go.id/uploads/202401/Dokumen%20PK%20Direktorat%20Keselamatan%20Perkeretaapian%202024.pdf", "#1d4ed8"),
    makeRef(541, "kemenhub", "regulasi", "UU No. 22 Tahun 2009 tentang LLAJ",
      "Republik Indonesia, Undang-Undang Nomor 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan. Jakarta, Indonesia: JDIH BPK RI, 2009.",
      "https://peraturan.bpk.go.id/Details/38654/uu-no-22-tahun-2009", "#1d4ed8"),
    makeRef(542, "kemenhub", "regulasi", "UU No. 17 Tahun 2008 tentang Pelayaran",
      "Republik Indonesia, Undang-Undang Nomor 17 Tahun 2008 tentang Pelayaran. Jakarta, Indonesia: JDIH BPK RI, 2008.",
      "https://peraturan.bpk.go.id/Details/39060/uu-no-17-tahun-2008", "#1d4ed8"),
    makeRef(543, "kemenhub", "regulasi", "UU No. 66 Tahun 2024 Perubahan Ketiga Pelayaran",
      "Republik Indonesia, Undang-Undang Nomor 66 Tahun 2024 tentang Perubahan Ketiga atas UU Pelayaran. Jakarta, Indonesia: JDIH BPK RI, 2024.",
      "https://peraturan.bpk.go.id/Details/306526/uu-no-66-tahun-2024", "#1d4ed8"),
    makeRef(544, "kemenhub", "regulasi", "UU No. 1 Tahun 2009 tentang Penerbangan",
      "Republik Indonesia, Undang-Undang Nomor 1 Tahun 2009 tentang Penerbangan. Jakarta, Indonesia: JDIH BPK RI, 2009.",
      "https://peraturan.bpk.go.id/Details/54656/uu-no-1-tahun-2009", "#1d4ed8"),
    makeRef(545, "kemenhub", "regulasi", "UU No. 23 Tahun 2007 tentang Perkeretaapian",
      "Republik Indonesia, Undang-Undang Nomor 23 Tahun 2007 tentang Perkeretaapian. Jakarta, Indonesia: JDIH BPK RI, 2007.",
      "https://peraturan.bpk.go.id/Details/39896/uu-no-23-tahun-2007", "#1d4ed8"),
    makeRef(546, "kemenhub", "regulasi", "PP No. 55 Tahun 2012 tentang Kendaraan",
      "Republik Indonesia, Peraturan Pemerintah Nomor 55 Tahun 2012 tentang Kendaraan. Jakarta, Indonesia: JDIH BPK RI, 2012.",
      "https://peraturan.bpk.go.id/Details/5268/pp-no-55-tahun-2012", "#1d4ed8"),
    makeRef(547, "kemenhub", "regulasi", "PP No. 32 Tahun 2011 Manajemen Rekayasa Lalin",
      "Republik Indonesia, Peraturan Pemerintah Nomor 32 Tahun 2011 tentang Manajemen dan Rekayasa, Analisis Dampak, serta Manajemen Kebutuhan Lalu Lintas. Jakarta, Indonesia: JDIH BPK RI, 2011.",
      "https://peraturan.bpk.go.id/Details/5162/pp-no-32-tahun-2011", "#1d4ed8"),
    makeRef(548, "kemenhub", "regulasi", "PP No. 30 Tahun 2021 Penyelenggaraan LLAJ",
      "Republik Indonesia, Peraturan Pemerintah Nomor 30 Tahun 2021 tentang Penyelenggaraan Bidang LLAJ. Jakarta, Indonesia: JDIH BPK RI, 2021.",
      "https://peraturan.bpk.go.id/Details/161874/pp-no-30-tahun-2021", "#1d4ed8"),
    makeRef(549, "kemenhub", "regulasi", "PP No. 5 Tahun 2010 tentang Kenavigasian",
      "Republik Indonesia, Peraturan Pemerintah Nomor 5 Tahun 2010 tentang Kenavigasian. Jakarta, Indonesia: JDIH BPK RI, 2010.",
      "https://peraturan.bpk.go.id/Details/5010/pp-no-5-tahun-2010", "#1d4ed8"),
    makeRef(550, "kemenhub", "regulasi", "PP No. 72 Tahun 2009 Angkutan Kereta Api",
      "Republik Indonesia, Peraturan Pemerintah Nomor 72 Tahun 2009 tentang Lalu Lintas dan Angkutan Kereta Api. Jakarta, Indonesia: JDIH BPK RI, 2009.",
      "https://peraturan.bpk.go.id/Details/4998/pp-no-72-tahun-2009", "#1d4ed8"),
    makeRef(551, "kemenhub", "regulasi", "PP No. 62 Tahun 2013 Investigasi KNKT (PDF)",
      "Republik Indonesia, Peraturan Pemerintah Nomor 62 Tahun 2013 tentang Investigasi Kecelakaan Transportasi (KNKT) (PDF). Jakarta, Indonesia: JDIH BPK RI, 2013.",
      "https://peraturan.bpk.go.id/Download/33648/PP%20Nomor%2062%20Tahun%202013.pdf", "#1d4ed8"),
    makeRef(552, "kemenhub", "standar_intl", "ICAO: Safety Management Manual (SMM / Doc 9859)",
      "International Civil Aviation Organization (ICAO), Safety Management Manual (SMM / Doc 9859). Montreal, Canada: ICAO, 2018.",
      "https://www.icao.int/safety-management/SMI/SMM", "#1d4ed8"),
    makeRef(553, "kemenhub", "standar_intl", "ICAO: Safety Intelligence Manual (Doc 10159)",
      "ICAO, Safety Intelligence Manual (Doc 10159) — 1st Edition eBook. Montreal, Canada: ICAO.",
      "https://www.icao.int/safety-management/SMI/SI/1st%20edition%20eBook", "#1d4ed8"),
    makeRef(554, "kemenhub", "standar_intl", "IMO: SOLAS Convention (Safety of Life at Sea)",
      "International Maritime Organization (IMO), International Convention for the Safety of Life at Sea (SOLAS). London, UK: IMO.",
      "https://www.imo.org/en/knowledgecentre/conferencesmeetings/pages/solas.aspx", "#1d4ed8"),
    makeRef(555, "kemenhub", "standar_intl", "IMO: COLREG (Preventing Collisions at Sea)",
      "IMO, Convention on the International Regulations for Preventing Collisions at Sea (COLREG). London, UK: IMO.",
      "https://www.imo.org/en/ourwork/safety/pages/preventing-collisions.aspx", "#1d4ed8"),
    makeRef(556, "kemenhub", "standar_intl", "UNESCAP: Inland Water Transport Manual",
      "UNESCAP, Manual on Modernization of Inland Water Transport for Integration within a Multimodal Transport System. Bangkok, Thailand: United Nations ESCAP.",
      "https://www.unescap.org/resources/manual-modernization-inland-water-transport-integration-within-multimodal-transport-system", "#1d4ed8"),
    makeRef(557, "kemenhub", "ebook_oer", "Math, Physics & Stats for Transportation (OTL)",
      "Open Textbook Library, Fundamentals of Math, Physics, and Statistics for Future Transportation Professionals (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/fundamentals-of-math-physics-and-statistics-for-future-transportation-professionals", "#1d4ed8"),
    makeRef(558, "kemenhub", "ebook_oer", "Engineering Statics: Open and Interactive",
      "D. Baker and W. Haynes, Engineering Statics: Open and Interactive (OER). Colorado State Univ. / OTL, 2021.",
      "https://open.umn.edu/opentextbooks/textbooks/1047", "#1d4ed8"),
    makeRef(559, "kemenhub", "ebook_oer", "Engineering Mechanics: Statics (OTL)",
      "Open Textbook Library, Engineering Mechanics: Statics (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/engineering-mechanics-statics", "#1d4ed8"),
    makeRef(560, "kemenhub", "ebook_oer", "Engineering Systems, Dynamics & Simulation",
      "Open Textbook Library, Engineering Systems, Dynamics, Modelling, Simulation, and Design (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/engineering-systems-dynamics-modelling-simulation-and-design", "#1d4ed8"),
    makeRef(561, "kemenhub", "ebook_oer", "Basics of Fluid Mechanics (Bar-Meir)",
      "G. Bar-Meir, Basics of Fluid Mechanics (OER). Potto Project / Open Textbook Library.",
      "https://open.umn.edu/opentextbooks/textbooks/basics-of-fluid-mechanics", "#1d4ed8"),
    makeRef(562, "kemenhub", "ebook_oer", "Strength of Materials (OTL)",
      "Open Textbook Library, Strength of Materials (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/1544", "#1d4ed8"),
    makeRef(563, "kemenhub", "ebook_oer", "DC Electrical Circuit Analysis (Fiore)",
      "J. M. Fiore, DC Electrical Circuit Analysis: A Practical Approach (OER). Mohawk Valley Community College / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/dc-electrical-circuit-analysis-a-practical-approach-fiore", "#1d4ed8"),
    makeRef(564, "kemenhub", "ebook_oer", "Fundamentals of Electrical Engineering I",
      "D. H. Johnson, Fundamentals of Electrical Engineering I (OER). Rice Univ. / OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/337", "#1d4ed8"),
    makeRef(565, "kemenhub", "ebook_oer", "Technical Project Management (OTL)",
      "Open Textbook Library, Technical Project Management in Living and Geometric Order (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/technical-project-management-in-living-and-geometric-order", "#1d4ed8"),

    /* === H. POLTEKPIN (Poltekip & Poltekim) — [566]–[596] (31 Baru) === */
    makeRef(566, "poltekpin", "instansi", "Portal Resmi Poltekpin (Poltekip & Poltekim)",
      "Politeknik Pengayoman Indonesia (Poltekpin), Portal Resmi Perguruan Tinggi Kedinasan Pemasyarakatan & Keimigrasian. Tangerang, Indonesia: Poltekpin, 2026.",
      "https://poltekpin.ac.id/", "#6d28d9"),
    makeRef(567, "poltekpin", "instansi", "Pengumuman SPMB Poltekpin TA 2026/2027",
      "Poltekpin, Pengumuman Penerimaan Mahasiswa Baru Poltekpin Tahun Akademik 2026/2027. Tangerang, Indonesia: Poltekpin, 2026.",
      "https://poltekpin.ac.id/berita-utama/pengumuman-penerimaan-mahasiswa-baru-t-a-2026-2027", "#6d28d9"),
    makeRef(568, "poltekpin", "instansi", "Portal Resmi Ditjen Imigrasi RI",
      "Direktorat Jenderal Imigrasi RI, Portal Resmi Keimigrasian, Paspor, Visa & Izin Tinggal. Jakarta, Indonesia: Ditjen Imigrasi, 2026.",
      "https://www.imigrasi.go.id/", "#6d28d9"),
    makeRef(569, "poltekpin", "instansi", "Portal Keputusan & Publikasi Ditjenpas RI",
      "Direktorat Jenderal Pemasyarakatan RI, Portal Keputusan & Publikasi Pemasyarakatan. Jakarta, Indonesia: Ditjenpas, 2026.",
      "https://www.ditjenpas.go.id/category/keputusan-dirjen-pemasyarakatan", "#6d28d9"),
    makeRef(570, "poltekpin", "instansi", "Panduan Modul Keamanan SDP Ditjenpas",
      "Ditjen Pemasyarakatan RI, Panduan Modul Keamanan Sistem Database Pemasyarakatan (SDP). Jakarta, Indonesia: Ditjenpas.",
      "https://sdp.ditjenpas.go.id/panduan/PanduanModulKeamanan.html", "#6d28d9"),
    makeRef(571, "poltekpin", "instansi", "BPHN: Analisis & Evaluasi Hukum Keimigrasian (PDF)",
      "Badan Pembinaan Hukum Nasional (BPHN) RI, Buku Laporan Akhir Analisis dan Evaluasi Hukum Terkait Keimigrasian (PDF). Jakarta, Indonesia: BPHN RI.",
      "https://bphn.go.id/data/documents/ae_2_buku_pokja_keimigrasian.pdf", "#6d28d9"),
    makeRef(572, "poltekpin", "regulasi", "UU No. 22 Tahun 2022 Pemasyarakatan",
      "Republik Indonesia, Undang-Undang Nomor 22 Tahun 2022 tentang Pemasyarakatan. Jakarta, Indonesia: JDIH BPK RI, 2022.",
      "https://peraturan.bpk.go.id/Details/218804/uu-no-22-tahun-2022", "#6d28d9"),
    makeRef(573, "poltekpin", "regulasi", "Permenkumham No. 8/2024 Keamanan Pemasyarakatan",
      "Kemenkumham RI, Permenkumham Nomor 8 Tahun 2024 tentang Penyelenggaraan Keamanan dan Ketertiban pada Satuan Kerja Pemasyarakatan. Jakarta, Indonesia: JDIH BPK RI, 2024.",
      "https://peraturan.bpk.go.id/Details/285153/permenkumham-no-8-tahun-2024", "#6d28d9"),
    makeRef(574, "poltekpin", "regulasi", "UU No. 6 Tahun 2011 tentang Keimigrasian",
      "Republik Indonesia, Undang-Undang Nomor 6 Tahun 2011 tentang Keimigrasian. Jakarta, Indonesia: JDIH BPK RI, 2011.",
      "https://peraturan.bpk.go.id/Details/39140/uu-no-6-tahun-2011", "#6d28d9"),
    makeRef(575, "poltekpin", "regulasi", "UU No. 63 Tahun 2024 Perubahan Ketiga Imigrasi",
      "Republik Indonesia, Undang-Undang Nomor 63 Tahun 2024 tentang Perubahan Ketiga atas UU Keimigrasian. Jakarta, Indonesia: JDIH BPK RI, 2024.",
      "https://peraturan.bpk.go.id/Details/304897/uu-no-63-tahun-2024", "#6d28d9"),
    makeRef(576, "poltekpin", "regulasi", "PP No. 31/2013 jo. PP No. 40/2023 Keimigrasian",
      "Republik Indonesia, PP Nomor 31 Tahun 2013 jo. PP Nomor 40 Tahun 2023 tentang Peraturan Pelaksanaan UU Keimigrasian. Jakarta, Indonesia: JDIH BPK RI, 2013/2023.",
      "https://peraturan.bpk.go.id/Details/5363/pp-no-31-tahun-2013", "#6d28d9", "https://peraturan.bpk.go.id/Details/257736/pp-no-40-tahun-2023"),
    makeRef(577, "poltekpin", "regulasi", "UU No. 11 Tahun 2012 tentang SPPA",
      "Republik Indonesia, Undang-Undang Nomor 11 Tahun 2012 tentang Sistem Peradilan Pidana Anak (SPPA). Jakarta, Indonesia: JDIH BPK RI, 2012.",
      "https://peraturan.bpk.go.id/Details/39061/uu-no-11-tahun-2012", "#6d28d9"),
    makeRef(578, "poltekpin", "regulasi", "UU No. 21 Tahun 2007 Pemberantasan TPPO",
      "Republik Indonesia, Undang-Undang Nomor 21 Tahun 2007 tentang Pemberantasan Tindak Pidana Perdagangan Orang (TPPO). Jakarta, Indonesia: JDIH BPK RI, 2007.",
      "https://peraturan.bpk.go.id/Details/39849/uu-no-21-tahun-2007", "#6d28d9"),
    makeRef(579, "poltekpin", "standar_intl", "UNODC: The Nelson Mandela Rules (eBook PDF)",
      "UNODC, The United Nations Standard Minimum Rules for the Treatment of Prisoners (The Nelson Mandela Rules) (eBook PDF). Vienna, Austria: UNODC, 2015.",
      "https://www.unodc.org/documents/justice-and-prison-reform/Nelson_Mandela_Rules-E-ebook.pdf", "#6d28d9"),
    makeRef(580, "poltekpin", "standar_intl", "UNODC: Handbook on Restorative Justice (2e PDF)",
      "UNODC, Handbook on Restorative Justice Programmes, 2nd ed. (PDF). Vienna, Austria: UNODC, 2020.",
      "https://www.unodc.org/documents/justice-and-prison-reform/20-01146_Handbook_on_Restorative_Justice_Programmes.pdf", "#6d28d9"),
    makeRef(581, "poltekpin", "standar_intl", "UNODC: Dynamic Security & Prison Intelligence",
      "UNODC, Handbook on Dynamic Security and Prison Intelligence (PDF). Vienna, Austria: UNODC, 2015.",
      "https://www.unodc.org/documents/justice-and-prison-reform/UNODC_Handbook_on_Dynamic_Security_and_Prison_Intelligence.pdf", "#6d28d9"),
    makeRef(582, "poltekpin", "standar_intl", "UNODC: Management of High-Risk Prisoners (PDF)",
      "UNODC, Handbook on the Management of High-Risk Prisoners (PDF). Vienna, Austria: UNODC, 2016.",
      "https://www.unodc.org/documents/justice-and-prison-reform/HB_on_High_Risk_Prisoners_Ebook_appr.pdf", "#6d28d9"),
    makeRef(583, "poltekpin", "standar_intl", "UNODC: Prisoner File Management (PDF)",
      "UNODC, Handbook on Prisoner File Management (PDF). Vienna, Austria: UNODC, 2008.",
      "https://www.unodc.org/pdf/criminal_justice/Handbook_on_Prisoner_File_Management.pdf", "#6d28d9"),
    makeRef(584, "poltekpin", "standar_intl", "UNODC: Handbook for Prison Leaders (PDF)",
      "UNODC, Handbook for Prison Leaders: A Basic Training Tool and Curriculum for Prison Managers (PDF). Vienna, Austria: UNODC, 2010.",
      "https://www.unodc.org/documents/justice-and-prison-reform/UNODC_Handbook_for_Prison_Leaders.pdf", "#6d28d9"),
    makeRef(585, "poltekpin", "standar_intl", "UNODC: Anti-Corruption Measures in Prisons (PDF)",
      "UNODC, Handbook on Anti-Corruption Measures in Prisons (PDF). Vienna, Austria: UNODC, 2017.",
      "https://www.unodc.org/documents/justice-and-prison-reform/17-06140_HB_anti-corr_prisons_eBook.pdf", "#6d28d9"),
    makeRef(586, "poltekpin", "standar_intl", "UNODC: Use of Technology in Prison Settings (2026)",
      "UNODC, Handbook on the Use of Technology in Prison Settings (PDF). Vienna, Austria: UNODC, 2026.",
      "https://www.unodc.org/documents/justice-and-prison-reform/PPR/2600927E-HB_on_the_Use_of_Technology_in_Prison_Settings-accessible.pdf", "#6d28d9"),
    makeRef(587, "poltekpin", "standar_intl", "UNODC: Women and Imprisonment (PDF)",
      "UNODC, Handbook for Prison Managers and Policymakers on Women and Imprisonment (PDF). Vienna, Austria: UNODC, 2014.",
      "https://www.unodc.org/documents/justice-and-prison-reform/women-and-imprisonment.pdf", "#6d28d9"),
    makeRef(588, "poltekpin", "standar_intl", "UNODC: Crime Prevention Guidelines (PDF)",
      "UNODC, Handbook on the Crime Prevention Guidelines: Making Them Work (PDF). Vienna, Austria: UNODC, 2010.",
      "https://www.unodc.org/pdf/criminal_justice/Handbook_on_Crime_Prevention_Guidelines_-_Making_them_work.pdf", "#6d28d9"),
    makeRef(589, "poltekpin", "standar_intl", "UNODC: Incorporating Mandela Rules in Law (PDF)",
      "UNODC, Incorporating the Nelson Mandela Rules into National Prison Legislation (PDF). Vienna, Austria: UNODC, 2022.",
      "https://www.unodc.org/documents/justice-and-prison-reform/21-08355_Incorporating_the_Nelson_Mandela_Rules_into_National_Prison_Legislation.pdf", "#6d28d9"),
    makeRef(590, "poltekpin", "standar_intl", "IOM: World Migration Report 2026",
      "International Organization for Migration (IOM), World Migration Report 2026. Geneva, Switzerland: IOM, 2026.",
      "https://publications.iom.int/books/world-migration-report-2026", "#6d28d9"),
    makeRef(591, "poltekpin", "standar_intl", "IOM: International Migration Law No. 34 Glossary",
      "IOM, International Migration Law No. 34: Glossary on Migration. Geneva, Switzerland: IOM, 2019.",
      "https://publications.iom.int/books/international-migration-law-ndeg34-glossary-migration", "#6d28d9"),
    makeRef(592, "poltekpin", "ebook_oer", "Introduction to Criminology (2nd ed., OTL)",
      "Open Textbook Library, Introduction to Criminology, 2nd ed. (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-criminology", "#6d28d9"),
    makeRef(593, "poltekpin", "ebook_oer", "Introduction to Criminal Justice (OTL)",
      "Open Textbook Library, Introduction to Criminal Justice: Operations, Obstacles, and Outcomes (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-criminal-justice-operations-obstacles-and-outcomes", "#6d28d9"),
    makeRef(594, "poltekpin", "ebook_oer", "American Criminal Justice: Equity Lens (OTL)",
      "Open Textbook Library, Introduction to the American Criminal Justice System: An Equity Lens (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/introduction-to-the-american-criminal-justice-system-an-equity-lens", "#6d28d9"),
    makeRef(595, "poltekpin", "ebook_oer", "Criminology (1st ed., OTL)",
      "Open Textbook Library, Criminology, 1st ed. (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/criminology-1st", "#6d28d9"),
    makeRef(596, "poltekpin", "ebook_oer", "Research Methods for Criminal Justice (OTL)",
      "Open Textbook Library, Research Methods for Criminal Justice Students (OER). Minneapolis, MN, USA: OTL.",
      "https://open.umn.edu/opentextbooks/textbooks/research-methods-for-criminal-justice-students", "#6d28d9")
  ];

  // Append into global IEEE arrays (idempotent)
  function appendUnique(arr) {
    if (!Array.isArray(arr)) return;
    const seen = new Set(arr.map(r => Number(r && r.no)));
    ABB_REFS_361_596.forEach(r => {
      if (!seen.has(r.no)) arr.push(r);
    });
  }
  if (typeof IEEE_REFERENCES_V12 !== "undefined") appendUnique(IEEE_REFERENCES_V12);
  if (typeof VERIFIED_REFERENCES !== "undefined") appendUnique(VERIFIED_REFERENCES);
  global.ABB_REFS_361_596 = ABB_REFS_361_596;

  // Cross-references to existing verified ABB bibliography [1]–[360] so every school hits 42–49 resources!
  const CROSS_REFS = {
    "pkn-stan": [198, 202, 216, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 282, 284, 285, 287, 291, 337, 338, 360],
    "ipdn": [198, 202, 208, 214, 219, 221, 222, 227, 228, 230, 233, 236, 237, 244, 246, 248, 249, 250, 252],
    "stis": [198, 212, 282, 283, 284, 285, 293, 294, 295, 297, 324, 325, 326, 327, 328],
    "stmkg": [198, 268, 280, 282, 283, 288, 324, 325, 327, 330, 331, 348, 349, 357],
    "ssn": [198, 210, 211, 212, 213, 242, 253, 254, 255, 256, 282, 293, 294, 295],
    "stin": [198, 219, 220, 221, 222, 231, 234, 235, 245, 248, 258, 259, 260, 261, 286, 292, 361],
    "kemenhub": [198, 202, 250, 282, 283, 288, 324, 325, 327, 330, 331, 357],
    "poltekpin": [198, 202, 224, 225, 226, 238, 240, 241, 244, 250, 252]
  };

  function inferLibCat(ref) {
    if (ref.libCat) return ref.libCat;
    const t = String((ref.kat || "") + " " + (ref.text || "")).toLowerCase();
    if (/wmo|nist|fips|icao|imo|unodc|iom|cefr|unescap|wcag/.test(t)) return "standar_intl";
    if (/uu no|undang-undang|perpres|pp no|peraturan pemerintah|permen|kepmen|perka|jdih bpk|kuhp|kuhap/.test(t)) return "regulasi";
    if (/openstax|open textbook|sibi|kemendikdasmen|discrete mathematics|book of proof|mit 6\.042/.test(t)) return "ebook_oer";
    return "instansi";
  }

  function inferShortTitle(ref) {
    if (ref.shortTitle) return ref.shortTitle;
    const plain = String(ref.text || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
    const parts = plain.split(". ");
    const candidate = (parts[0] || plain).trim();
    return candidate.length > 86 ? candidate.slice(0, 83) + "…" : candidate;
  }

  function getAllRefSource() {
    if (typeof IEEE_REFERENCES_V12 !== "undefined" && Array.isArray(IEEE_REFERENCES_V12)) return IEEE_REFERENCES_V12;
    if (typeof VERIFIED_REFERENCES !== "undefined" && Array.isArray(VERIFIED_REFERENCES)) return VERIFIED_REFERENCES;
    return ABB_REFS_361_596;
  }

  function getSchoolLibrary(slug) {
    const src = getAllRefSource();
    const byNo = new Map();
    src.forEach(r => byNo.set(Number(r.no), r));
    const added = new Set();
    const items = [];
    // New dedicated entries for this school
    ABB_REFS_361_596.forEach(r => {
      if (r.school === slug && !added.has(r.no)) {
        added.add(r.no);
        items.push({ ...r, isCrossRef: false });
      }
    });
    // Cross-mapped official references from [1]–[361]
    (CROSS_REFS[slug] || []).forEach(no => {
      if (added.has(no)) return;
      const r = byNo.get(no);
      if (r) {
        added.add(no);
        items.push({
          ...r,
          school: slug,
          libCat: inferLibCat(r),
          shortTitle: inferShortTitle(r),
          isCrossRef: true
        });
      }
    });
    return items;
  }

  const KEDINASAN_LIBRARY_MAP = {};
  Object.keys(CROSS_REFS).forEach(slug => {
    KEDINASAN_LIBRARY_MAP[slug] = getSchoolLibrary(slug);
  });

  const CAT_META = {
    ebook_oer: { label: "📘 Buku Teks & E-Book OER", bg: "#dbeafe", fg: "#1e40af" },
    instansi: { label: "🏛️ Modul & Publikasi Instansi", bg: "#e0e7ff", fg: "#3730a3" },
    standar_intl: { label: "🌐 Standar Internasional", bg: "#cffafe", fg: "#155e75" },
    regulasi: { label: "⚖️ Regulasi Primer JDIH BPK", bg: "#dcfce7", fg: "#166534" }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderKedinasanLibraryHtml(slug, catFilter, keyword, accentColor) {
    const allItems = getSchoolLibrary(slug);
    const cf = catFilter || "ALL";
    const kw = String(keyword || "").toLowerCase().trim();
    const filtered = allItems.filter(item => {
      if (cf !== "ALL" && item.libCat !== cf) return false;
      if (kw) {
        const hay = `[${item.no}] ${item.shortTitle} ${item.kat} ${item.text}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    const counts = {
      ALL: allItems.length,
      ebook_oer: allItems.filter(x => x.libCat === "ebook_oer").length,
      instansi: allItems.filter(x => x.libCat === "instansi").length,
      standar_intl: allItems.filter(x => x.libCat === "standar_intl").length,
      regulasi: allItems.filter(x => x.libCat === "regulasi").length
    };
    const accent = accentColor || "#1e3a8a";

    const chips = [
      ["ALL", `📚 Semua (${counts.ALL})`],
      ["ebook_oer", `📘 Buku/E-Book OER (${counts.ebook_oer})`],
      ["instansi", `🏛️ Modul Instansi (${counts.instansi})`],
      ["standar_intl", `🌐 Standar Intl (${counts.standar_intl})`],
      ["regulasi", `⚖️ Regulasi JDIH (${counts.regulasi})`]
    ].filter(([k]) => k === "ALL" || counts[k] > 0)
      .map(([k, lbl]) => `<button type="button" class="subnav-pill ${cf === k ? "active" : ""}" onclick="window.AbbKedinasanUI && AbbKedinasanUI.filterLibrary('${slug}','${k}')">${lbl}</button>`)
      .join("");

    const cards = filtered.length ? filtered.map(b => {
      const cm = CAT_META[b.libCat] || CAT_META.instansi;
      const openUrl = b.url || "";
      return `
        <div class="ked-book-card">
          <div class="ked-book-spine" style="background:${b.isCrossRef ? "#334155" : accent};">
            <span style="font-size:0.62rem;opacity:0.9;">IEEE</span>
            <strong style="font-size:0.86rem;">[${b.no}]</strong>
            <span style="font-size:0.58rem;opacity:0.85;">${b.isCrossRef ? "RUJUK" : "BARU"}</span>
          </div>
          <div class="ked-book-body">
            <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-bottom:4px;">
              <span class="badge" style="background:${cm.bg};color:${cm.fg};font-size:0.68rem;">${cm.label}</span>
              ${b.isCrossRef ? '<span class="badge" style="font-size:0.66rem;background:var(--surface-alt);color:var(--text-muted);">Lintas-Rujuk ABB</span>' : '<span class="badge" style="font-size:0.66rem;background:#fef3c7;color:#92400e;">Eksklusif v20</span>'}
            </div>
            <div class="ked-book-title">${esc(b.shortTitle)}</div>
            <div class="ked-book-cite">${b.text}</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
              ${openUrl ? `<a class="btn btn-primary btn-sm" style="padding:4px 9px;font-size:0.75rem;text-decoration:none;background:${accent};border-color:${accent};" href="${esc(openUrl)}" target="_blank" rel="noopener noreferrer">🔗 Buka Sumber Resmi</a>` : ""}
              <button type="button" class="btn btn-sm" style="padding:4px 9px;font-size:0.75rem;" onclick="app.copyIeeeRef && app.copyIeeeRef(${b.no})">📋 Salin IEEE [${b.no}]</button>
            </div>
          </div>
        </div>`;
    }).join("") : `<div class="stat-box" style="margin-top:10px;">Tidak ada buku/regulasi yang cocok dengan filter atau kata kunci.</div>`;

    return `
      <div class="ked-lib-toolbar no-print">
        <div class="subnav-pills" style="margin-bottom:8px;">${chips}</div>
        <input type="search" id="kedLibSearch_${slug}" class="home-search-input" style="max-width:440px;width:100%;" placeholder="🔍 Cari judul buku, penulis, UU, NIST, WMO, atau [nomor]..." value="${esc(keyword || "")}" oninput="window.AbbKedinasanUI && AbbKedinasanUI.filterLibrary('${slug}','${cf}',this.value)" />
      </div>
      <div style="font-size:0.82rem;color:var(--text-muted);margin:8px 0 10px;font-weight:600;">Menampilkan ${filtered.length} dari ${allItems.length} buku, e-book, modul, standar &amp; regulasi resmi</div>
      <div class="ked-lib-grid">${cards}</div>`;
  }

  // Upgrade global app.renderReferences to support all 596 IEEE citations (remove old 420 cap)
  if (typeof app !== "undefined" && app) {
    app.renderReferences = function (filterMode) {
      const f = filterMode || "ALL";
      this.activeRefFilter = f;
      const allFilters = ["ALL", "CPNS", "PPPK", "STAN", "KEDINASAN", "SNBT", "SD", "SMP", "SMA", "SEKOLAH", "PSY", "A11Y", "INTL"];
      allFilters.forEach(m => {
        const b = document.getElementById("refTab" + m);
        if (b) b.classList.toggle("active", m === f);
      });
      const container = document.getElementById("referencesContainer");
      if (!container) return;
      const src = getAllRefSource();
      const kw = (document.getElementById("refSearchInput")?.value || "").toLowerCase().trim();
      const filtered = src.filter(r => {
        const matchMode = f === "ALL"
          || r.mode === f
          || (f === "SEKOLAH" && (r.mode === "SD" || r.mode === "SMP" || r.mode === "SMA" || r.mode === "SEKOLAH"))
          || (f === "KEDINASAN" && (r.mode === "KEDINASAN" || (r.school && r.school !== "dikdin")));
        if (!matchMode) return false;
        if (!kw) return true;
        return (`[${r.no}] ${r.kat || ""} ${r.shortTitle || ""} ${r.text || ""}`).toLowerCase().includes(kw);
      });
      const countEl = document.getElementById("refResultCount");
      if (countEl) countEl.textContent = `Menampilkan ${filtered.length} dari ${src.length} referensi IEEE`;
      container.innerHTML = filtered.slice(0, 650).map(r => `
        <div class="ref-card-v18" style="display:flex; gap:12px; padding:12px; border:1px solid var(--border); border-radius:10px; margin-bottom:10px; background:var(--surface-alt);">
          <div style="min-width:42px; height:34px; border-radius:8px; background:${r.color || "var(--primary)"}; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.84rem; flex-shrink:0;">[${r.no}]</div>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:5px; align-items:center; justify-content:space-between;">
              <div style="display:flex; flex-wrap:wrap; gap:5px;">
                <span class="badge" style="background:#e0e7ff;color:#1e3a8a;">${this.escapeHtml ? this.escapeHtml(r.mode || "REF") : (r.mode || "REF")}</span>
                <span class="badge" style="background:#dcfce7;color:#166534;">${this.escapeHtml ? this.escapeHtml(r.kat || "") : (r.kat || "")}</span>
              </div>
              <button type="button" class="btn btn-sm no-print" style="padding:2px 8px;font-size:0.74rem;" onclick="app.copyIeeeRef(${r.no})">📋 Salin IEEE</button>
            </div>
            <div style="font-size:0.89rem; line-height:1.55; word-break:break-word;">${r.text}</div>
          </div>
        </div>`).join("");
    };
  }

  global.KEDINASAN_LIBRARY_MAP = KEDINASAN_LIBRARY_MAP;
  global.getKedinasanLibrary = getSchoolLibrary;
  global.renderKedinasanLibraryHtml = renderKedinasanLibraryHtml;
})(typeof window !== "undefined" ? window : globalThis);
