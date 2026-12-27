/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/12-sd-mode-ieee.js */
/* ============================================================================
   UPGRADE PATCH v12 SHIELD — ABB APLIKASI BELAJAR BERSAMA by Reynaldi Julian
   - Link Resmi Sementara: https://abb-aplikasi-belajar-bersama-milik-reynaldi-julian.reynaldijulian05.workers.dev/
   - Mode SD (Kelas 1–6) Interaktif/Visual + Isolasi Data (SD_DATA.kelas1–6)
   - Isolasi localStorage ketat: progress_sd_k1 .. progress_sd_k6
   - KidsVisualEngine Offline (SVG prosedural Fase A, B, C) + KidsVisualEngineK1
   - Text-to-Speech Offline (Web Speech API) untuk Mode SD, PKN STAN & UTBK-SNBT
   - Filter Pill Interaktif, Tipe Aktivitas & Streak Motivasi di STAN & SNBT
   - Standardisasi Daftar Pustaka 100% IEEE ([1]–[78], bebas duplikat)
   ============================================================================ */

const ABB_OFFICIAL_TEMP_URL = "https://abb-aplikasi-belajar-bersama-milik-reynaldi-julian.reynaldijulian05.workers.dev/";
const ABB_OFFICIAL_GITHUB_URL = "https://github.com/ReynaldiJulian05/ABB-Aplikasi-Belajar-Bersama-Milik-Reynaldi_Julian";

const SD_DATA = {"kelas1": [{"id": "sd1-mtk-01", "mapel": "Matematika", "tipe": "visual", "topik": "Bilangan Cacah 1-10", "question": "Ada berapa apel merah pada gambar?", "ttsText": "Ada berapa apel merah pada gambar? Yuk kita hitung pelan-pelan dari kiri ke kanan.", "svg": "<svg viewBox='0 0 280 90' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:340px;height:auto;background:#f0fdf4;border-radius:16px;'><g transform='translate(40,52)'><circle r='18' fill='#ef4444'/><path d='M0-18 Q4-28 10-26' stroke='#16a34a' stroke-width='4' fill='none'/><rect x='-2' y='-26' width='4' height='10' rx='2' fill='#78350f'/></g><g transform='translate(90,52)'><circle r='18' fill='#ef4444'/><path d='M0-18 Q4-28 10-26' stroke='#16a34a' stroke-width='4' fill='none'/><rect x='-2' y='-26' width='4' height='10' rx='2' fill='#78350f'/></g><g transform='translate(140,52)'><circle r='18' fill='#ef4444'/><path d='M0-18 Q4-28 10-26' stroke='#16a34a' stroke-width='4' fill='none'/><rect x='-2' y='-26' width='4' height='10' rx='2' fill='#78350f'/></g><g transform='translate(190,52)'><circle r='18' fill='#ef4444'/><path d='M0-18 Q4-28 10-26' stroke='#16a34a' stroke-width='4' fill='none'/><rect x='-2' y='-26' width='4' height='10' rx='2' fill='#78350f'/></g><g transform='translate(240,52)'><circle r='18' fill='#ef4444'/><path d='M0-18 Q4-28 10-26' stroke='#16a34a' stroke-width='4' fill='none'/><rect x='-2' y='-26' width='4' height='10' rx='2' fill='#78350f'/></g></svg>", "options": [{"key": "A", "label": "4"}, {"key": "B", "label": "5"}, {"key": "C", "label": "6"}], "answerIndex": 1, "tip": "Tunjuk setiap apel satu per satu pakai jarimu sambil berhitung: satu, dua, tiga, ...", "catatanBuku": {"kenapaBenar": "Jika dihitung dari kiri ke kanan: 1, 2, 3, 4, 5. Semuanya ada 5 apel merah.", "ringkasan": "Angka 5 dibaca 'lima'."}}, {"id": "sd1-mtk-02", "mapel": "Matematika", "tipe": "visual", "topik": "Penjumlahan Konkret", "question": "Berapa jumlah semua bintang kuning?", "ttsText": "Dua bintang kuning ditambah tiga bintang kuning. Berapa jumlah semua bintang kuning?", "svg": "<svg viewBox='0 0 280 90' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:340px;height:auto;background:#fefce8;border-radius:16px;'><polygon points='35,24 41,38 56,39 44,49 48,64 35,55 22,64 26,49 14,39 29,38' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><polygon points='78,24 84,38 99,39 87,49 91,64 78,55 65,64 69,49 57,39 72,38' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><text x='120' y='56' font-size='34' font-weight='bold' text-anchor='middle' fill='#0f172a'>+</text><polygon points='162,24 168,38 183,39 171,49 175,64 162,55 149,64 153,49 141,39 156,38' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><polygon points='205,24 211,38 226,39 214,49 218,64 205,55 192,64 196,49 184,39 199,38' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><polygon points='248,24 254,38 269,39 257,49 261,64 248,55 235,64 239,49 227,39 242,38' fill='#facc15' stroke='#ca8a04' stroke-width='2'/></svg>", "options": [{"key": "A", "label": "4"}, {"key": "B", "label": "5"}, {"key": "C", "label": "6"}], "answerIndex": 1, "tip": "Tanda tambah (+) artinya digabung. Hitung semua bintang di sebelah kiri dan kanan!", "catatanBuku": {"kenapaBenar": "Di kiri ada 2 bintang, di kanan ada 3 bintang. Jika digabung menjadi 5 bintang.", "ringkasan": "2 + 3 = 5"}}, {"id": "sd1-mtk-03", "mapel": "Matematika", "tipe": "visual", "topik": "Pengurangan Konkret", "question": "Ada 4 balon biru. 1 balon meletus. Berapa sisanya?", "ttsText": "Ada empat balon biru. Satu balon meletus yang diberi tanda silang. Berapa sisa balon yang masih utuh?", "svg": "<svg viewBox='0 0 280 100' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:340px;height:auto;background:#eff6ff;border-radius:16px;'><g transform='translate(50,40)'><ellipse rx='18' ry='23' fill='#3b82f6'/><line x1='0' y1='23' x2='0' y2='48' stroke='#64748b' stroke-width='2'/></g><g transform='translate(110,40)'><ellipse rx='18' ry='23' fill='#3b82f6'/><line x1='0' y1='23' x2='0' y2='48' stroke='#64748b' stroke-width='2'/></g><g transform='translate(170,40)'><ellipse rx='18' ry='23' fill='#3b82f6'/><line x1='0' y1='23' x2='0' y2='48' stroke='#64748b' stroke-width='2'/></g><g transform='translate(230,40)' opacity='0.5'><ellipse rx='18' ry='23' fill='#93c5fd'/><line x1='0' y1='23' x2='0' y2='48' stroke='#64748b' stroke-width='2'/><line x1='-20' y1='-22' x2='20' y2='22' stroke='#dc2626' stroke-width='5' stroke-linecap='round'/><line x1='20' y1='-22' x2='-20' y2='22' stroke='#dc2626' stroke-width='5' stroke-linecap='round'/></g></svg>", "options": [{"key": "A", "label": "2"}, {"key": "B", "label": "3"}, {"key": "C", "label": "4"}], "answerIndex": 1, "tip": "Hitung balon yang TIDAK diberi tanda silang merah.", "catatanBuku": {"kenapaBenar": "Awalnya ada 4 balon, lalu 1 disilang (meletus). Balon yang tersisa ada 3.", "ringkasan": "4 - 1 = 3"}}, {"id": "sd1-mtk-04", "mapel": "Matematika", "tipe": "visual", "topik": "Pola Bentuk & Warna", "question": "Bentuk apa yang tepat untuk mengisi tanda tanya (?)", "ttsText": "Lihat urutannya: lingkaran merah, kotak biru, lingkaran merah, kotak biru. Selanjutnya bentuk apa?", "svg": "<svg viewBox='0 0 280 80' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:340px;height:auto;background:#f8fafc;border-radius:16px;border:2px dashed #cbd5e1;'><circle cx='35' cy='40' r='18' fill='#ef4444'/><rect x='70' y='22' width='36' height='36' rx='6' fill='#2563eb'/><circle cx='140' cy='40' r='18' fill='#ef4444'/><rect x='175' y='22' width='36' height='36' rx='6' fill='#2563eb'/><text x='246' y='52' font-size='36' font-weight='bold' text-anchor='middle' fill='#475569'>?</text></svg>", "options": [{"key": "A", "label": "Lingkaran Merah", "optionSvg": "<svg viewBox='0 0 40 40' width='36' height='36' xmlns='http://www.w3.org/2000/svg'><circle cx='20' cy='20' r='16' fill='#ef4444'/></svg>"}, {"key": "B", "label": "Segitiga Hijau", "optionSvg": "<svg viewBox='0 0 40 40' width='36' height='36' xmlns='http://www.w3.org/2000/svg'><polygon points='20,4 36,35 4,35' fill='#16a34a'/></svg>"}, {"key": "C", "label": "Kotak Biru", "optionSvg": "<svg viewBox='0 0 40 40' width='36' height='36' xmlns='http://www.w3.org/2000/svg'><rect x='4' y='4' width='32' height='32' rx='5' fill='#2563eb'/></svg>"}], "answerIndex": 0, "tip": "Ucapkan polanya dengan suara keras: merah, biru, merah, biru, ...", "catatanBuku": {"kenapaBenar": "Polanya bergantian (A-B-A-B). Setelah kotak biru, giliran lingkaran merah.", "ringkasan": "Pola berulang: Lingkaran → Kotak → Lingkaran."}}, {"id": "sd1-bin-01", "mapel": "Bahasa Indonesia", "tipe": "visual", "topik": "Suku Kata & Membaca Gambar", "question": "Lengkapi nama benda ini: ma - ta - ha - ...", "ttsText": "Lihat gambar benda yang bersinar di siang hari. Lengkapi namanya: ma, ta, ha, titik-titik.", "svg": "<svg viewBox='0 0 200 100' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:240px;height:auto;background:#e0f2fe;border-radius:16px;'><circle cx='100' cy='50' r='24' fill='#facc15' stroke='#f59e0b' stroke-width='3'/><g stroke='#f59e0b' stroke-width='4' stroke-linecap='round'><line x1='100' y1='10' x2='100' y2='20'/><line x1='100' y1='80' x2='100' y2='90'/><line x1='60' y1='50' x2='70' y2='50'/><line x1='130' y1='50' x2='140' y2='50'/><line x1='72' y1='22' x2='79' y2='29'/><line x1='121' y1='71' x2='128' y2='78'/><line x1='128' y1='22' x2='121' y2='29'/><line x1='79' y1='71' x2='72' y2='78'/></g></svg>", "options": [{"key": "A", "label": "ri"}, {"key": "B", "label": "ra"}, {"key": "C", "label": "ru"}], "answerIndex": 0, "tip": "Coba baca lengkap: matahari, matahara, atau mataharu?", "catatanBuku": {"kenapaBenar": "Gambar tersebut adalah matahari. Jika dipenggal menjadi: ma - ta - ha - ri.", "ringkasan": "ma - ta - ha - ri (4 suku kata)."}}, {"id": "sd1-bin-02", "mapel": "Bahasa Indonesia", "tipe": "visual", "topik": "Huruf Vokal", "question": "Mana huruf vokal pada kata B O L A?", "ttsText": "Mana yang termasuk huruf vokal pada kata bola? Ingat huruf vokal adalah a, i, u, e, o.", "svg": "<svg viewBox='0 0 240 80' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:290px;height:auto;background:#fdf4ff;border-radius:16px;'><circle cx='45' cy='40' r='24' fill='#ffffff' stroke='#0f172a' stroke-width='3'/><polygon points='45,26 55,34 51,46 39,46 35,34' fill='#0f172a'/><text x='155' y='52' font-size='34' font-weight='bold' letter-spacing='8' text-anchor='middle' fill='#7e22ce'>BOLA</text></svg>", "options": [{"key": "A", "label": "O dan A"}, {"key": "B", "label": "B dan L"}, {"key": "C", "label": "B dan A"}], "answerIndex": 0, "tip": "Huruf vokal (huruf hidup) cuma ada 5: A, I, U, E, O.", "catatanBuku": {"kenapaBenar": "Pada kata B-O-L-A, huruf yang termasuk A, I, U, E, O adalah O dan A.", "ringkasan": "Huruf vokal = A, I, U, E, O."}}, {"id": "sd1-pkn-01", "mapel": "Pendidikan Pancasila", "tipe": "visual", "topik": "Simbol Pancasila", "question": "Bintang emas ini adalah simbol Pancasila sila ke berapa?", "ttsText": "Bintang emas pada perisai hitam ini adalah simbol Pancasila sila ke berapa?", "svg": "<svg viewBox='0 0 160 110' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:200px;height:auto;background:#fef2f2;border-radius:16px;'><path d='M50 18 H110 V62 Q110 88 80 98 Q50 88 50 62 Z' fill='#0f172a' stroke='#dc2626' stroke-width='4'/><polygon points='80,28 86,44 103,45 90,55 94,71 80,62 66,71 70,55 57,45 74,44' fill='#facc15'/></svg>", "options": [{"key": "A", "label": "Sila ke-1"}, {"key": "B", "label": "Sila ke-2"}, {"key": "C", "label": "Sila ke-3"}], "answerIndex": 0, "tip": "Bunyi silanya adalah: Ketuhanan Yang Maha Esa.", "catatanBuku": {"kenapaBenar": "Bintang emas melambangkan sila ke-1 Pancasila: Ketuhanan Yang Maha Esa.", "ringkasan": "Sila 1 = Bintang (Ketuhanan Yang Maha Esa)."}}, {"id": "sd1-pjok-01", "mapel": "PJOK", "tipe": "visual", "topik": "Kebersihan Diri", "question": "Kapan waktu yang baik untuk menggosok gigi?", "ttsText": "Kapan waktu yang baik untuk menggosok gigi agar tetap bersih dan sehat?", "svg": "<svg viewBox='0 0 240 80' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:280px;height:auto;background:#ecfeff;border-radius:16px;'><rect x='40' y='42' width='160' height='14' rx='7' fill='#06b6d4'/><rect x='150' y='24' width='44' height='18' rx='4' fill='#ffffff' stroke='#94a3b8' stroke-width='2'/><path d='M154 24 Q165 10 178 18 Q186 12 192 24 Z' fill='#38bdf8'/></svg>", "options": [{"key": "A", "label": "Pagi setelah makan & malam sebelum tidur"}, {"key": "B", "label": "Hanya saat sakit gigi"}, {"key": "C", "label": "Seminggu sekali saja"}], "answerIndex": 0, "tip": "Kita gosok gigi minimal 2 kali setiap hari!", "catatanBuku": {"kenapaBenar": "Menggosok gigi pagi setelah makan dan malam sebelum tidur mencegah gigi berlubang.", "ringkasan": "Gosok gigi 2 kali sehari: pagi & malam."}}, {"id": "sd1-srp-01", "mapel": "Seni Rupa", "tipe": "visual", "topik": "Mengenal Warna", "question": "Merah dicampur kuning menjadi warna apa?", "ttsText": "Jika cat warna merah dicampur dengan cat warna kuning, akan menjadi warna apa?", "svg": "<svg viewBox='0 0 260 80' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:300px;height:auto;background:#fff7ed;border-radius:16px;'><circle cx='48' cy='40' r='22' fill='#ef4444'/><text x='92' y='50' font-size='28' font-weight='bold' text-anchor='middle' fill='#0f172a'>+</text><circle cx='136' cy='40' r='22' fill='#facc15'/><text x='180' y='50' font-size='28' font-weight='bold' text-anchor='middle' fill='#0f172a'>=</text><circle cx='222' cy='40' r='22' fill='#ffffff' stroke='#94a3b8' stroke-width='3' stroke-dasharray='5,4'/><text x='222' y='49' font-size='24' font-weight='bold' text-anchor='middle' fill='#64748b'>?</text></svg>", "options": [{"key": "A", "label": "Jingga (Oranye)", "optionSvg": "<svg viewBox='0 0 32 32' width='28' height='28' xmlns='http://www.w3.org/2000/svg'><circle cx='16' cy='16' r='14' fill='#f97316'/></svg>"}, {"key": "B", "label": "Hijau", "optionSvg": "<svg viewBox='0 0 32 32' width='28' height='28' xmlns='http://www.w3.org/2000/svg'><circle cx='16' cy='16' r='14' fill='#22c55e'/></svg>"}, {"key": "C", "label": "Ungu", "optionSvg": "<svg viewBox='0 0 32 32' width='28' height='28' xmlns='http://www.w3.org/2000/svg'><circle cx='16' cy='16' r='14' fill='#a855f7'/></svg>"}], "answerIndex": 0, "tip": "Warnanya seperti buah jeruk atau wortel!", "catatanBuku": {"kenapaBenar": "Campuran warna merah dan kuning menghasilkan warna jingga (oranye).", "ringkasan": "Merah + Kuning = Jingga (Oranye)."}}, {"id": "sd1-smk-01", "mapel": "Seni Musik", "tipe": "visual", "topik": "Bunyi Alam & Buatan", "question": "Bunyi lonceng sekolah 'tring-tring' termasuk bunyi apa?", "ttsText": "Bunyi lonceng sekolah 'tring-tring' termasuk bunyi apa?", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 220 90' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:260px;height:auto;background:#fef9c3;border-radius:16px;'><path d='M110 18 C88 18 78 36 78 58 L68 68 H152 L142 58 C142 36 132 18 110 18 Z' fill='#f59e0b' stroke='#b45309' stroke-width='3'/><circle cx='110' cy='72' r='7' fill='#92400e'/><path d='M55 34 Q46 46 55 58' stroke='#d97706' stroke-width='3' fill='none'/><path d='M165 34 Q174 46 165 58' stroke='#d97706' stroke-width='3' fill='none'/></svg>", "options": [{"key": "A", "label": "Bunyi buatan manusia"}, {"key": "B", "label": "Bunyi hewan"}, {"key": "C", "label": "Bunyi angin"}], "answerIndex": 0, "tip": "Lonceng dibuat dan dibunyikan oleh manusia.", "catatanBuku": {"kenapaBenar": "Lonceng adalah benda buatan manusia sehingga suaranya disebut bunyi buatan.", "ringkasan": "Bunyi alam: hujan, angin. Bunyi buatan: lonceng, gitar."}}, {"id": "sd1-str-01", "mapel": "Seni Tari", "tipe": "latihan", "topik": "Gerak Anggota Tubuh", "question": "Saat menirukan burung terbang, bagian tubuh yang diayunkan adalah...", "ttsText": "Saat menirukan burung terbang, bagian tubuh yang diayunkan adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Kedua tangan"}, {"key": "B", "label": "Kedua telinga"}, {"key": "C", "label": "Dahi"}], "answerIndex": 0, "tip": "Bayangkan sayap burung mengepak ke atas dan ke bawah!", "catatanBuku": {"kenapaBenar": "Kedua tangan direntangkan dan diayunkan naik-turun untuk menirukan sayap burung.", "ringkasan": "Sayap burung ditirukan dengan mengayunkan kedua tangan."}}, {"id": "sd1-agm-01", "mapel": "Pendidikan Agama & Budi Pekerti", "tipe": "latihan", "topik": "Kebiasaan Baik & Syukur", "question": "Sebelum dan sesudah makan, sebaiknya kita...", "ttsText": "Sebelum dan sesudah makan, sebaiknya kita...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Berdoa dulu"}, {"key": "B", "label": "Berteriak keras"}, {"key": "C", "label": "Berlari-lari"}], "answerIndex": 0, "tip": "Berdoa adalah cara kita bersyukur kepada Tuhan.", "catatanBuku": {"kenapaBenar": "Berdoa sebelum dan sesudah makan menunjukkan rasa syukur atas rezeki makanan.", "ringkasan": "Selalu berdoa sebelum & sesudah makan."}}, {"id": "sd1-pkn-02", "mapel": "Pendidikan Pancasila", "tipe": "latihan", "topik": "Aturan di Rumah", "question": "Setelah selesai bermain, mainan sebaiknya...", "ttsText": "Setelah selesai bermain, mainan sebaiknya...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Dirapikan kembali"}, {"key": "B", "label": "Dibiarkan berserakan"}, {"key": "C", "label": "Disembunyikan di kolong"}], "answerIndex": 0, "tip": "Rumah rapi bikin nyaman dan tidak membuat orang terpeleset.", "catatanBuku": {"kenapaBenar": "Merapikan mainan adalah aturan baik di rumah dan melatih tanggung jawab sejak kecil.", "ringkasan": "Selesai bermain → rapikan mainan!"}}], "kelas2": [{"id": "sd2-mtk-01", "mapel": "Matematika", "tipe": "visual", "topik": "Perkalian sebagai Penjumlahan Berulang", "question": "Ada 3 kotak, tiap kotak berisi 2 permen. Bentuk perkaliannya adalah...", "ttsText": "Ada 3 kotak, tiap kotak berisi 2 permen. Bentuk perkaliannya adalah...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 280 90' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:340px;height:auto;background:#fdf2f8;border-radius:16px;'><rect x='16' y='20' width='70' height='50' rx='10' fill='#fff' stroke='#ec4899' stroke-width='3'/><circle cx='38' cy='45' r='10' fill='#f43f5e'/><circle cx='64' cy='45' r='10' fill='#f43f5e'/><rect x='105' y='20' width='70' height='50' rx='10' fill='#fff' stroke='#ec4899' stroke-width='3'/><circle cx='127' cy='45' r='10' fill='#f43f5e'/><circle cx='153' cy='45' r='10' fill='#f43f5e'/><rect x='194' y='20' width='70' height='50' rx='10' fill='#fff' stroke='#ec4899' stroke-width='3'/><circle cx='216' cy='45' r='10' fill='#f43f5e'/><circle cx='242' cy='45' r='10' fill='#f43f5e'/></svg>", "options": [{"key": "A", "label": "3 × 2 = 6"}, {"key": "B", "label": "2 + 3 = 5"}, {"key": "C", "label": "3 + 3 + 3 = 9"}], "answerIndex": 0, "tip": "Hitung ada berapa kotak (3), lalu isi tiap kotak (2): 2 + 2 + 2.", "catatanBuku": {"kenapaBenar": "3 kotak berisi masing-masing 2 permen berarti 2 + 2 + 2 = 3 × 2 = 6 permen.", "ringkasan": "3 × 2 = 2 + 2 + 2 = 6."}}, {"id": "sd2-mtk-02", "mapel": "Matematika", "tipe": "visual", "topik": "Bilangan Cacah s.d. 100", "question": "Berapa nilai tempat angka 4 pada bilangan 47?", "ttsText": "Berapa nilai tempat angka 4 pada bilangan 47?", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 240 84' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:290px;height:auto;background:#eff6ff;border-radius:16px;'><rect x='50' y='14' width='62' height='56' rx='10' fill='#2563eb'/><text x='81' y='53' font-size='36' font-weight='bold' text-anchor='middle' fill='#fff'>4</text><rect x='128' y='14' width='62' height='56' rx='10' fill='#94a3b8'/><text x='159' y='53' font-size='36' font-weight='bold' text-anchor='middle' fill='#fff'>7</text></svg>", "options": [{"key": "A", "label": "Puluhan (40)"}, {"key": "B", "label": "Satuan (4)"}, {"key": "C", "label": "Ratusan (400)"}], "answerIndex": 0, "tip": "47 dibaca 'empat puluh tujuh'.", "catatanBuku": {"kenapaBenar": "Pada bilangan 47, angka 4 di depan menempati puluhan (40) dan angka 7 di belakang menempati satuan (7).", "ringkasan": "47 = 4 puluhan (40) + 7 satuan (7)."}}, {"id": "sd2-mtk-03", "mapel": "Matematika", "tipe": "visual", "topik": "Membaca Jam Analog", "question": "Jarum pendek di angka 3, jarum panjang di angka 12. Pukul berapa?", "ttsText": "Jarum pendek di angka 3, jarum panjang di angka 12. Pukul berapa?", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg' style='width:130px;height:130px;background:#fefce8;border-radius:16px;'><circle cx='60' cy='60' r='46' fill='#fff' stroke='#0f172a' stroke-width='4'/><text x='60' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#0f172a'>12</text><text x='94' y='64' font-size='12' font-weight='bold' text-anchor='middle' fill='#0f172a'>3</text><text x='60' y='100' font-size='12' font-weight='bold' text-anchor='middle' fill='#0f172a'>6</text><text x='26' y='64' font-size='12' font-weight='bold' text-anchor='middle' fill='#0f172a'>9</text><line x1='60' y1='60' x2='60' y2='28' stroke='#2563eb' stroke-width='3.5' stroke-linecap='round'/><line x1='60' y1='60' x2='84' y2='60' stroke='#dc2626' stroke-width='5' stroke-linecap='round'/><circle cx='60' cy='60' r='4' fill='#0f172a'/></svg>", "options": [{"key": "A", "label": "Pukul 03.00"}, {"key": "B", "label": "Pukul 12.03"}, {"key": "C", "label": "Pukul 06.00"}], "answerIndex": 0, "tip": "Jika jarum panjang tepat di 12, berarti jam tepat (menit .00).", "catatanBuku": {"kenapaBenar": "Jarum pendek menunjukkan jam 3 dan jarum panjang di 12 menunjukkan tepat 00 menit → 03.00.", "ringkasan": "Jarum pendek = jam, jarum panjang = menit."}}, {"id": "sd2-bin-01", "mapel": "Bahasa Indonesia", "tipe": "latihan", "topik": "Huruf Kapital & Tanda Baca", "question": "Penulisan kalimat yang benar adalah...", "ttsText": "Penulisan kalimat yang benar adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Rani pergi ke pasar."}, {"key": "B", "label": "rani pergi ke pasar"}, {"key": "C", "label": "Rani pergi ke Pasar?"}], "answerIndex": 0, "tip": "Awal kalimat dan nama orang pakai huruf kapital, diakhiri titik (.).", "catatanBuku": {"kenapaBenar": "Kalimat berita diawali huruf kapital ('Rani') dan diakhiri tanda titik (.).", "ringkasan": "Awal kalimat & nama orang → huruf kapital."}}, {"id": "sd2-bin-02", "mapel": "Bahasa Indonesia", "tipe": "latihan", "topik": "Kalimat Tanya", "question": "Di mana kamu tinggal___ Tanda baca yang tepat adalah...", "ttsText": "Di mana kamu tinggal___ Tanda baca yang tepat adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Tanda tanya (?)"}, {"key": "B", "label": "Tanda titik (.)"}, {"key": "C", "label": "Tanda koma (,)"}], "answerIndex": 0, "tip": "Kata 'di mana' dipakai untuk bertanya.", "catatanBuku": {"kenapaBenar": "Kalimat yang menanyakan sesuatu harus diakhiri tanda tanya (?).", "ringkasan": "Kata tanya (apa, siapa, di mana, kapan) diakhiri '?'."}}, {"id": "sd2-pkn-01", "mapel": "Pendidikan Pancasila", "tipe": "latihan", "topik": "Aturan di Sekolah", "question": "Saat guru sedang menjelaskan pelajaran di kelas, sikap kita adalah...", "ttsText": "Saat guru sedang menjelaskan pelajaran di kelas, sikap kita adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Mendengarkan dengan tertib"}, {"key": "B", "label": "Berlari keliling kelas"}, {"key": "C", "label": "Berbicara keras"}], "answerIndex": 0, "tip": "Hormat kepada guru membuat semua teman bisa belajar dengan tenang.", "catatanBuku": {"kenapaBenar": "Mendengarkan guru dengan tenang adalah aturan tertib di kelas.", "ringkasan": "Tertib saat belajar menghargai guru dan teman."}}, {"id": "sd2-pkn-02", "mapel": "Pendidikan Pancasila", "tipe": "latihan", "topik": "Keragaman Teman", "question": "Teman barumu berbeda suku dan logat bicara. Sikapmu adalah...", "ttsText": "Teman barumu berbeda suku dan logat bicara. Sikapmu adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Tetap ramah dan berteman"}, {"key": "B", "label": "Mengejek logatnya"}, {"key": "C", "label": "Tidak mau menyapa"}], "answerIndex": 0, "tip": "Ingat semboyan kita: Bhinneka Tunggal Ika!", "catatanBuku": {"kenapaBenar": "Berbeda suku dan bahasa tetap satu; kita harus saling menghormati dan berteman dengan siapa saja.", "ringkasan": "Keragaman teman harus disikapi dengan ramah & rukun."}}, {"id": "sd2-pjok-01", "mapel": "PJOK", "tipe": "latihan", "topik": "Pemanasan Sebelum Olahraga", "question": "Sebelum berlari atau berolahraga, kita sebaiknya melakukan...", "ttsText": "Sebelum berlari atau berolahraga, kita sebaiknya melakukan...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Pemanasan"}, {"key": "B", "label": "Tidur siang"}, {"key": "C", "label": "Makan sangat banyak"}], "answerIndex": 0, "tip": "Pemanasan melemaskan otot agar tidak mudah kram atau cedera.", "catatanBuku": {"kenapaBenar": "Pemanasan menyiapkan otot dan sendi tubuh sebelum bergerak aktif.", "ringkasan": "Urutan aman: Pemanasan → Olahraga → Pendinginan."}}, {"id": "sd2-srp-01", "mapel": "Seni Rupa", "tipe": "visual", "topik": "Garis Lurus & Lengkung", "question": "Bentuk ombak laut paling cocok digambar dengan garis...", "ttsText": "Bentuk ombak laut paling cocok digambar dengan garis...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 260 72' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:300px;height:auto;background:#e0f2fe;border-radius:14px;'><path d='M16 42 Q40 16 64 42 T112 42 T160 42 T208 42 T246 42' stroke='#0284c7' stroke-width='6' fill='none' stroke-linecap='round'/></svg>", "options": [{"key": "A", "label": "Garis lengkung / bergelombang"}, {"key": "B", "label": "Garis patah tajam"}, {"key": "C", "label": "Titik tunggal"}], "answerIndex": 0, "tip": "Ombak bergerak naik-turun dengan lembut.", "catatanBuku": {"kenapaBenar": "Garis bergelombang/lengkung memberi kesan lembut seperti ombak air laut.", "ringkasan": "Garis lengkung cocok untuk awan, ombak, dan bukit."}}, {"id": "sd2-smk-01", "mapel": "Seni Musik", "tipe": "latihan", "topik": "Pola Irama Pendek & Panjang", "question": "Tepuk tangan teratur mengikuti hitungan 1 - 2 - 3 - 4 melatih...", "ttsText": "Tepuk tangan teratur mengikuti hitungan 1 - 2 - 3 - 4 melatih...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Irama / ketukan"}, {"key": "B", "label": "Warna cat"}, {"key": "C", "label": "Kecepatan lari"}], "answerIndex": 0, "tip": "Dalam musik, hitungan tetap disebut ketukan atau birama.", "catatanBuku": {"kenapaBenar": "Bertepuk tangan teratur membantu kita menjaga tempo dan pola irama lagu.", "ringkasan": "Birama 4/4 berarti 4 ketukan teratur tiap ruas."}}, {"id": "sd2-str-01", "mapel": "Seni Tari", "tipe": "latihan", "topik": "Gerak Level Tinggi & Rendah", "question": "Menari dengan posisi berjongkok termasuk gerak level...", "ttsText": "Menari dengan posisi berjongkok termasuk gerak level...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Rendah"}, {"key": "B", "label": "Tinggi"}, {"key": "C", "label": "Terbang"}], "answerIndex": 0, "tip": "Jongkok atau duduk dekat dengan lantai.", "catatanBuku": {"kenapaBenar": "Dalam seni tari, posisi duduk/jongkok dekat lantai disebut level rendah; berdiri sedang; melompat tinggi.", "ringkasan": "Level tari: Rendah (jongkok), Sedang (berdiri), Tinggi (jinjit/lompat)."}}, {"id": "sd2-agm-01", "mapel": "Pendidikan Agama & Budi Pekerti", "tipe": "latihan", "topik": "Sikap Jujur", "question": "Kamu menemukan pensil teman yang jatuh di kelas. Yang harus dilakukan adalah...", "ttsText": "Kamu menemukan pensil teman yang jatuh di kelas. Yang harus dilakukan adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Mengembalikannya ke teman"}, {"key": "B", "label": "Membawanya pulang diam-diam"}, {"key": "C", "label": "Mematahkannya"}], "answerIndex": 0, "tip": "Anak jujur selalu disayang teman, guru, dan orang tua.", "catatanBuku": {"kenapaBenar": "Mengembalikan barang yang bukan milik kita adalah contoh nyata sikap jujur.", "ringkasan": "Jujur = berkata dan berbuat sesuai kebenaran."}}], "kelas3": [{"id": "sd3-mtk-01", "mapel": "Matematika", "tipe": "visual", "topik": "Pecahan Sederhana", "question": "Satu pizza dipotong 4 bagian sama besar. 1 bagian berwarna oranye. Nilai pecahannya adalah...", "ttsText": "Satu pizza dipotong 4 bagian sama besar. 1 bagian berwarna oranye. Nilai pecahannya adalah...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 130 130' xmlns='http://www.w3.org/2000/svg' style='width:140px;height:140px;background:#fff7ed;border-radius:16px;'><circle cx='65' cy='65' r='48' fill='#fef3c7' stroke='#92400e' stroke-width='3'/><path d='M65,65 L65,17 A48,48 0 0,1 113,65 Z' fill='#f97316' stroke='#92400e' stroke-width='2'/><line x1='65' y1='17' x2='65' y2='113' stroke='#92400e' stroke-width='2.5'/><line x1='17' y1='65' x2='113' y2='65' stroke='#92400e' stroke-width='2.5'/></svg>", "options": [{"key": "A", "label": "1/4"}, {"key": "B", "label": "1/2"}, {"key": "C", "label": "3/4"}, {"key": "D", "label": "4/1"}], "answerIndex": 0, "tip": "Pembilang = bagian yang dipilih (1). Penyebut = seluruh potongan sama besar (4).", "catatanBuku": {"kenapaBenar": "Dari 4 potongan sama besar, 1 bagian terarsir bernilai 1/4 (seperempat).", "ringkasan": "Pecahan = Bagian terarsir / Total potongan sama besar."}}, {"id": "sd3-mtk-02", "mapel": "Matematika", "tipe": "visual", "topik": "Keliling Bangun Datar", "question": "Sebuah persegi panjang memiliki panjang 6 cm dan lebar 4 cm. Berapa kelilingnya?", "ttsText": "Sebuah persegi panjang memiliki panjang 6 cm dan lebar 4 cm. Berapa kelilingnya?", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 220 110' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:260px;height:auto;background:#eff6ff;border-radius:14px;'><rect x='45' y='25' width='120' height='60' fill='#bfdbfe' stroke='#1d4ed8' stroke-width='3'/><text x='105' y='19' font-size='14' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>6 cm</text><text x='188' y='59' font-size='14' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>4 cm</text></svg>", "options": [{"key": "A", "label": "20 cm"}, {"key": "B", "label": "24 cm"}, {"key": "C", "label": "10 cm"}, {"key": "D", "label": "16 cm"}], "answerIndex": 0, "tip": "Keliling = jumlahkan keempat sisinya: 6 + 4 + 6 + 4.", "catatanBuku": {"kenapaBenar": "Keliling persegi panjang = 2 × (p + l) = 2 × (6 + 4) = 2 × 10 = 20 cm.", "ringkasan": "Keliling = 2 × (panjang + lebar)."}}, {"id": "sd3-ipas-01", "mapel": "IPAS", "tipe": "visual", "topik": "Perubahan Wujud Benda", "question": "Es batu yang dibiarkan di luar kulkas lama-lama berubah menjadi air. Peristiwa ini disebut...", "ttsText": "Es batu yang dibiarkan di luar kulkas lama-lama berubah menjadi air. Peristiwa ini disebut...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 260 86' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:300px;height:auto;background:#ecfeff;border-radius:14px;'><rect x='34' y='20' width='48' height='46' rx='6' fill='#bae6fd' stroke='#0284c7' stroke-width='3'/><text x='58' y='48' font-size='13' font-weight='bold' text-anchor='middle' fill='#0369a1'>ES</text><text x='130' y='50' font-size='22' font-weight='bold' text-anchor='middle' fill='#0f172a'>→ panas</text><path d='M206 20 C206 20 184 46 184 57 A22 22 0 0 0 228 57 C228 46 206 20 206 20 Z' fill='#38bdf8' stroke='#0284c7' stroke-width='2.5'/></svg>", "options": [{"key": "A", "label": "Mencair"}, {"key": "B", "label": "Membeku"}, {"key": "C", "label": "Mengembun"}, {"key": "D", "label": "Menyublim"}], "answerIndex": 0, "tip": "Padat (es) → Cair (air) karena menerima panas.", "catatanBuku": {"kenapaBenar": "Perubahan wujud benda padat menjadi cair akibat pemanasan disebut mencair (meleleh).", "ringkasan": "Padat → Cair = Mencair | Cair → Padat = Membeku."}}, {"id": "sd3-ipas-02", "mapel": "IPAS", "tipe": "latihan", "topik": "Panca Indra", "question": "Indra manusia yang berfungsi untuk mendengar bunyi dan musik adalah...", "ttsText": "Indra manusia yang berfungsi untuk mendengar bunyi dan musik adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Telinga"}, {"key": "B", "label": "Hidung"}, {"key": "C", "label": "Kulit"}, {"key": "D", "label": "Lidah"}], "answerIndex": 0, "tip": "Lima indra: mata (lihat), telinga (dengar), hidung (cium), lidah (kecap), kulit (raba).", "catatanBuku": {"kenapaBenar": "Telinga menangkap getaran bunyi di udara sehingga kita dapat mendengar suara.", "ringkasan": "Telinga = indra pendengaran."}}, {"id": "sd3-bin-01", "mapel": "Bahasa Indonesia", "tipe": "latihan", "topik": "Gagasan Pokok Paragraf Pendek", "question": "Bacalah: 'Pohon sangat bermanfaat bagi manusia. Pohon menghasilkan oksigen untuk bernapas. Daunnya juga membuat udara terasa sejuk.' Gagasan pokok paragraf itu adalah...", "ttsText": "Bacalah: 'Pohon sangat bermanfaat bagi manusia. Pohon menghasilkan oksigen untuk bernapas. Daunnya juga membuat udara terasa sejuk.' Gagasan pokok paragraf itu adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Manfaat pohon bagi manusia"}, {"key": "B", "label": "Cara menebang pohon"}, {"key": "C", "label": "Jenis warna daun"}, {"key": "D", "label": "Harga bibit pohon"}], "answerIndex": 0, "tip": "Baca kalimat pertama yang merangkum seluruh isi paragraf.", "catatanBuku": {"kenapaBenar": "Kalimat utama ada di awal paragraf: 'Pohon sangat bermanfaat bagi manusia.'", "ringkasan": "Gagasan pokok = ide utama yang dibahas seluruh paragraf."}}, {"id": "sd3-ing-01", "mapel": "Bahasa Inggris", "tipe": "visual", "topik": "Vocabulary: Fruits & Colors", "question": "Look at the picture. What fruit is yellow and sweet?", "ttsText": "Look at the picture. What fruit is yellow and sweet?", "ttsLang": "en-US", "svg": "<svg viewBox='0 0 200 90' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:230px;height:auto;background:#fefce8;border-radius:14px;'><path d='M48 62 Q100 84 152 34 Q142 22 132 30 Q98 62 54 50 Z' fill='#facc15' stroke='#ca8a04' stroke-width='3'/></svg>", "options": [{"key": "A", "label": "Banana"}, {"key": "B", "label": "Apple"}, {"key": "C", "label": "Grape"}, {"key": "D", "label": "Watermelon"}], "answerIndex": 0, "tip": "Dalam bahasa Indonesia buah ini adalah pisang.", "catatanBuku": {"kenapaBenar": "Banana means pisang, which has a yellow peel when ripe.", "ringkasan": "Banana = pisang | Yellow = kuning."}}, {"id": "sd3-pkn-01", "mapel": "Pendidikan Pancasila", "tipe": "latihan", "topik": "Hak & Kewajiban di Sekolah", "question": "Mendapat pelajaran dari guru adalah hak siswa. Kewajiban siswa di sekolah adalah...", "ttsText": "Mendapat pelajaran dari guru adalah hak siswa. Kewajiban siswa di sekolah adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Menaati tata tertib & belajar sungguh-sungguh"}, {"key": "B", "label": "Pulang sebelum bel berbunyi"}, {"key": "C", "label": "Mencoret meja kelas"}, {"key": "D", "label": "Tidak mengerjakan piket"}], "answerIndex": 0, "tip": "Hak = yang kita terima. Kewajiban = yang harus kita lakukan.", "catatanBuku": {"kenapaBenar": "Hak dan kewajiban harus seimbang: setelah belajar dan menaati aturan (kewajiban), kita menikmati hak belajar dengan nyaman.", "ringkasan": "Kewajiban diutamakan agar hak terpenuhi seimbang."}}, {"id": "sd3-pjok-01", "mapel": "PJOK", "tipe": "latihan", "topik": "Gerak Lokomotor", "question": "Manakah yang termasuk gerak lokomotor (berpindah tempat)?", "ttsText": "Manakah yang termasuk gerak lokomotor (berpindah tempat)?", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Berlari dan melompat"}, {"key": "B", "label": "Membungkuk di tempat"}, {"key": "C", "label": "Menggelengkan kepala"}, {"key": "D", "label": "Memutar bahu"}], "answerIndex": 0, "tip": "Lokomotor = tubuh berpindah dari satu titik ke titik lain.", "catatanBuku": {"kenapaBenar": "Berlari dan melompat memindahkan seluruh tubuh ke posisi baru (gerak lokomotor).", "ringkasan": "Lokomotor = berpindah | Non-lokomotor = di tempat."}}, {"id": "sd3-srp-01", "mapel": "Seni Rupa", "tipe": "latihan", "topik": "Warna Primer & Sekunder", "question": "Tiga warna primer (warna dasar) dalam seni rupa adalah...", "ttsText": "Tiga warna primer (warna dasar) dalam seni rupa adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Merah, kuning, dan biru"}, {"key": "B", "label": "Hijau, ungu, dan oranye"}, {"key": "C", "label": "Hitam, putih, dan abu-abu"}, {"key": "D", "label": "Cokelat, merah muda, dan emas"}], "answerIndex": 0, "tip": "Warna primer tidak bisa dibuat dari campuran warna lain.", "catatanBuku": {"kenapaBenar": "Merah, kuning, dan biru adalah warna dasar (primer) yang bila dicampur menghasilkan warna sekunder.", "ringkasan": "Primer = Merah, Kuning, Biru."}}, {"id": "sd3-smk-01", "mapel": "Seni Musik", "tipe": "latihan", "topik": "Alat Musik Ritmis", "question": "Alat musik yang TIDAK bernada dan berfungsi mengatur irama adalah...", "ttsText": "Alat musik yang TIDAK bernada dan berfungsi mengatur irama adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Kendang dan tamborin"}, {"key": "B", "label": "Piano dan biola"}, {"key": "C", "label": "Angklung dan seruling"}, {"key": "D", "label": "Gitar dan pianika"}], "answerIndex": 0, "tip": "Alat musik ritmis biasanya dipukul atau digoyang tanpa tangga nada do-re-mi.", "catatanBuku": {"kenapaBenar": "Kendang, rebana, marakas, dan tamborin adalah contoh alat musik ritmis.", "ringkasan": "Ritmis = pengatur irama | Melodis = memiliki nada."}}, {"id": "sd3-str-01", "mapel": "Seni Tari", "tipe": "latihan", "topik": "Dinamika Gerak Tari", "question": "Gerak menirukan daun tertiup angin sepoi-sepoi dilakukan dengan tenaga...", "ttsText": "Gerak menirukan daun tertiup angin sepoi-sepoi dilakukan dengan tenaga...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Lemah / lembut"}, {"key": "B", "label": "Sangat kuat"}, {"key": "C", "label": "Menghentak keras"}, {"key": "D", "label": "Melompat tinggi"}], "answerIndex": 0, "tip": "Angin sepoi-sepoi bertiup pelan dan tenang.", "catatanBuku": {"kenapaBenar": "Gerakan lemah lembut mencerminkan angin sepoi-sepoi, berbeda dengan badai yang memerlukan tenaga kuat.", "ringkasan": "Dinamika gerak: kuat (tegas) dan lemah (lembut)."}}, {"id": "sd3-agm-01", "mapel": "Pendidikan Agama & Budi Pekerti", "tipe": "latihan", "topik": "Toleransi & Tolong-Menolong", "question": "Jika melihat teman terjatuh saat bermain di halaman sekolah, sikap terpuji adalah...", "ttsText": "Jika melihat teman terjatuh saat bermain di halaman sekolah, sikap terpuji adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Segera menolong & membawanya ke UKS"}, {"key": "B", "label": "Menertawakannya"}, {"key": "C", "label": "Membiarkannya saja"}, {"key": "D", "label": "Merekam tanpa membantu"}], "answerIndex": 0, "tip": "Tolong-menolong dalam kebaikan adalah nilai mulia semua agama.", "catatanBuku": {"kenapaBenar": "Membantu teman yang terluka menunjukkan empati, kasih sayang, dan budi pekerti luhur.", "ringkasan": "Selalu tolong sesama yang kesulitan."}}], "kelas4": [{"id": "sd4-mtk-01", "mapel": "Matematika", "tipe": "visual", "topik": "Pecahan Senilai", "question": "Pecahan yang senilai dengan 1/2 (setengah) adalah...", "ttsText": "Pecahan yang senilai dengan 1/2 (setengah) adalah...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 260 76' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:310px;height:auto;background:#f0fdf4;border-radius:14px;'><rect x='16' y='20' width='96' height='36' fill='#dcfce7' stroke='#15803d' stroke-width='2.5'/><rect x='16' y='20' width='48' height='36' fill='#22c55e'/><line x1='64' y1='20' x2='64' y2='56' stroke='#15803d' stroke-width='2'/><text x='130' y='45' font-size='22' font-weight='bold' text-anchor='middle' fill='#0f172a'>=</text><rect x='148' y='20' width='96' height='36' fill='#dcfce7' stroke='#15803d' stroke-width='2.5'/><rect x='148' y='20' width='48' height='36' fill='#22c55e'/><line x1='172' y1='20' x2='172' y2='56' stroke='#15803d' stroke-width='2'/><line x1='196' y1='20' x2='196' y2='56' stroke='#15803d' stroke-width='2'/><line x1='220' y1='20' x2='220' y2='56' stroke='#15803d' stroke-width='2'/></svg>", "options": [{"key": "A", "label": "2/4"}, {"key": "B", "label": "1/3"}, {"key": "C", "label": "2/3"}, {"key": "D", "label": "3/4"}], "answerIndex": 0, "tip": "Kalikan pembilang dan penyebut dengan angka sama: (1×2) / (2×2).", "catatanBuku": {"kenapaBenar": "1/2 = 2/4 = 3/6 = 4/8 karena mewakili bagian utuh yang sama besar (setengah).", "ringkasan": "Pecahan senilai: kali/bagi atas & bawah dengan bilangan sama."}}, {"id": "sd4-mtk-02", "mapel": "Matematika", "tipe": "visual", "topik": "Luas Bangun Datar", "question": "Sebuah persegi memiliki panjang sisi 7 cm. Berapa luasnya?", "ttsText": "Sebuah persegi memiliki panjang sisi 7 cm. Berapa luasnya?", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 160 120' xmlns='http://www.w3.org/2000/svg' style='width:180px;height:auto;background:#eff6ff;border-radius:14px;'><rect x='42' y='22' width='72' height='72' fill='#93c5fd' stroke='#1d4ed8' stroke-width='3'/><text x='78' y='16' font-size='13' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>7 cm</text><text x='134' y='62' font-size='13' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>7 cm</text></svg>", "options": [{"key": "A", "label": "49 cm²"}, {"key": "B", "label": "28 cm²"}, {"key": "C", "label": "14 cm²"}, {"key": "D", "label": "21 cm²"}], "answerIndex": 0, "tip": "Luas persegi = sisi × sisi (bukan 4 × sisi, itu keliling!).", "catatanBuku": {"kenapaBenar": "L = s × s = 7 cm × 7 cm = 49 cm².", "ringkasan": "Luas persegi = s × s | Keliling persegi = 4 × s."}}, {"id": "sd4-ipas-01", "mapel": "IPAS", "tipe": "visual", "topik": "Bagian Tumbuhan & Fotosintesis", "question": "Bagian tumbuhan yang menjadi tempat utama terjadinya fotosintesis adalah...", "ttsText": "Bagian tumbuhan yang menjadi tempat utama terjadinya fotosintesis adalah...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 220 96' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:260px;height:auto;background:#f0fdf4;border-radius:14px;'><circle cx='38' cy='28' r='16' fill='#facc15'/><line x1='58' y1='34' x2='86' y2='44' stroke='#f59e0b' stroke-width='3' stroke-dasharray='4,3'/><path d='M92 66 Q116 14 176 34 Q152 84 92 66 Z' fill='#22c55e' stroke='#15803d' stroke-width='3'/><path d='M92 66 Q132 48 170 36' stroke='#dcfce7' stroke-width='2.5' fill='none'/></svg>", "options": [{"key": "A", "label": "Daun (mengandung klorofil)"}, {"key": "B", "label": "Akar"}, {"key": "C", "label": "Biji"}, {"key": "D", "label": "Kulit batang"}], "answerIndex": 0, "tip": "Daun berwarna hijau karena memiliki zat hijau daun (klorofil) penangkap cahaya matahari.", "catatanBuku": {"kenapaBenar": "Fotosintesis terjadi terutama di daun dengan bantuan cahaya matahari, air, karbon dioksida, dan klorofil.", "ringkasan": "Daun + cahaya + air + CO₂ → makanan + oksigen (O₂)."}}, {"id": "sd4-ipas-02", "mapel": "IPAS", "tipe": "latihan", "topik": "Gaya & Energi", "question": "Saat kamu menarik rem sepeda sehingga sepeda berhenti, gaya yang bekerja adalah...", "ttsText": "Saat kamu menarik rem sepeda sehingga sepeda berhenti, gaya yang bekerja adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Gaya gesek"}, {"key": "B", "label": "Gaya magnet"}, {"key": "C", "label": "Gaya pegas"}, {"key": "D", "label": "Gaya listrik statis"}], "answerIndex": 0, "tip": "Kampas rem bergesekan dengan pelek/cakram roda.", "catatanBuku": {"kenapaBenar": "Gaya gesek menghambat gerak benda sehingga laju sepeda melambat lalu berhenti.", "ringkasan": "Gaya gesek berlawanan arah dengan gerak benda."}}, {"id": "sd4-bin-01", "mapel": "Bahasa Indonesia", "tipe": "latihan", "topik": "Teks Prosedur Sederhana", "question": "Kalimat yang biasa digunakan dalam teks prosedur (langkah membuat sesuatu) adalah...", "ttsText": "Kalimat yang biasa digunakan dalam teks prosedur (langkah membuat sesuatu) adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Kalimat perintah (Contoh: 'Aduk adonan hingga rata.')"}, {"key": "B", "label": "Kalimat berita sedih"}, {"key": "C", "label": "Pantun jenaka"}, {"key": "D", "label": "Puisi bebas"}], "answerIndex": 0, "tip": "Teks prosedur memandu pembaca melakukan langkah demi langkah.", "catatanBuku": {"kenapaBenar": "Ciri teks prosedur adalah menggunakan kata kerja imperatif (perintah) seperti potong, tuang, aduk, dan sajikan.", "ringkasan": "Teks prosedur = tujuan + alat/bahan + langkah perintah."}}, {"id": "sd4-ing-01", "mapel": "Bahasa Inggris", "tipe": "latihan", "topik": "Simple Present: Daily Activity", "question": "Siti ______ her teeth every morning.", "ttsText": "Siti blank her teeth every morning.", "ttsLang": "en-US", "svg": "", "options": [{"key": "A", "label": "brushes"}, {"key": "B", "label": "brush"}, {"key": "C", "label": "brushing"}, {"key": "D", "label": "brushed"}], "answerIndex": 0, "tip": "Subjek 'Siti' adalah orang ketiga tunggal (she) → tambahkan -s/-es.", "catatanBuku": {"kenapaBenar": "Dalam Simple Present Tense untuk kebiasaan ('every morning'), subjek she/he/it memakai verb + s/es → 'brushes'.", "ringkasan": "He/She/It + Verb-s/es (daily routine)."}}, {"id": "sd4-pkn-01", "mapel": "Pendidikan Pancasila", "tipe": "latihan", "topik": "Makna Sila ke-4 Pancasila", "question": "Memilih ketua kelas melalui musyawarah untuk mufakat mengamalkan Pancasila sila...", "ttsText": "Memilih ketua kelas melalui musyawarah untuk mufakat mengamalkan Pancasila sila...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan...)"}, {"key": "B", "label": "Ke-1"}, {"key": "C", "label": "Ke-2"}, {"key": "D", "label": "Ke-5"}], "answerIndex": 0, "tip": "Simbolnya adalah Kepala Banteng (hewan sosial yang suka berkumpul).", "catatanBuku": {"kenapaBenar": "Sila ke-4 mengajarkan pengambilan keputusan bersama melalui musyawarah mufakat.", "ringkasan": "Sila 4 = Kepala Banteng = Musyawarah & Demokrasi."}}, {"id": "sd4-pjok-01", "mapel": "PJOK", "tipe": "latihan", "topik": "Kebugaran & Gizi Seimbang", "question": "Zat gizi yang menjadi sumber tenaga utama bagi tubuh saat belajar dan berolahraga adalah...", "ttsText": "Zat gizi yang menjadi sumber tenaga utama bagi tubuh saat belajar dan berolahraga adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Karbohidrat"}, {"key": "B", "label": "Air garam"}, {"key": "C", "label": "Pewarna makanan"}, {"key": "D", "label": "Kafein"}], "answerIndex": 0, "tip": "Contohnya nasi, jagung, kentang, roti, dan singkong.", "catatanBuku": {"kenapaBenar": "Karbohidrat diolah tubuh menjadi energi utama untuk aktivitas fisik dan konsentrasi belajar.", "ringkasan": "Karbohidrat = energi | Protein = pembangun | Vitamin = pelindung."}}, {"id": "sd4-srp-01", "mapel": "Seni Rupa", "tipe": "latihan", "topik": "Karya Montase & Kolase", "question": "Karya seni rupa yang dibuat dengan menempelkan biji-bijian, daun kering, atau potongan kertas pada pola gambar disebut...", "ttsText": "Karya seni rupa yang dibuat dengan menempelkan biji-bijian, daun kering, atau potongan kertas pada pola gambar disebut...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Kolase"}, {"key": "B", "label": "Patung"}, {"key": "C", "label": "Anyaman"}, {"key": "D", "label": "Relief batu"}], "answerIndex": 0, "tip": "Biasanya memakai lem dan berbagai bahan bertekstur berbeda.", "catatanBuku": {"kenapaBenar": "Kolase adalah teknik menempelkan beragam material (daun, biji, kain, kertas) pada permukaan gambar.", "ringkasan": "Kolase = tempel beragam bahan pada satu bidang."}}, {"id": "sd4-smk-01", "mapel": "Seni Musik", "tipe": "latihan", "topik": "Tangga Nada & Not Angka", "question": "Pada notasi angka, nada 'do - re - mi - fa - sol' ditulis sebagai...", "ttsText": "Pada notasi angka, nada 'do - re - mi - fa - sol' ditulis sebagai...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "1 - 2 - 3 - 4 - 5"}, {"key": "B", "label": "5 - 4 - 3 - 2 - 1"}, {"key": "C", "label": "1 - 3 - 5 - 7 - 2"}, {"key": "D", "label": "2 - 4 - 6 - 1 - 3"}], "answerIndex": 0, "tip": "Urutan angka naik dari 1 sampai 7 (do sampai si).", "catatanBuku": {"kenapaBenar": "Not angka standar: 1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si.", "ringkasan": "1(do) 2(re) 3(mi) 4(fa) 5(sol) 6(la) 7(si)."}}, {"id": "sd4-str-01", "mapel": "Seni Tari", "tipe": "latihan", "topik": "Tari Tradisional Nusantara", "question": "Tari Saman yang terkenal dengan gerak tepuk tangan kompak berasal dari provinsi...", "ttsText": "Tari Saman yang terkenal dengan gerak tepuk tangan kompak berasal dari provinsi...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Aceh"}, {"key": "B", "label": "Bali"}, {"key": "C", "label": "Papua"}, {"key": "D", "label": "Kalimantan Selatan"}], "answerIndex": 0, "tip": "Tarian ini berasal dari suku Gayo di ujung barat Sumatra.", "catatanBuku": {"kenapaBenar": "Tari Saman berasal dari dataran tinggi Gayo, Provinsi Aceh, dan diakui UNESCO sebagai warisan budaya takbenda.", "ringkasan": "Tari Saman → Aceh | Tari Kecak/Pendet → Bali."}}, {"id": "sd4-agm-01", "mapel": "Pendidikan Agama & Budi Pekerti", "tipe": "latihan", "topik": "Menghormati Orang Tua & Guru", "question": "Salah satu contoh sikap menghormati perbedaan keyakinan di masyarakat adalah...", "ttsText": "Salah satu contoh sikap menghormati perbedaan keyakinan di masyarakat adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Memberi kesempatan tetangga beribadah dengan tenang"}, {"key": "B", "label": "Memaksa teman mengikuti ibadah kita"}, {"key": "C", "label": "Mengganggu suara saat ibadah"}, {"key": "D", "label": "Mencela hari besar agama lain"}], "answerIndex": 0, "tip": "Toleransi menjaga persatuan dan kedamaian lingkungan.", "catatanBuku": {"kenapaBenar": "Menjaga ketenangan saat pemeluk agama lain beribadah merupakan praktik nyata toleransi.", "ringkasan": "Toleransi = saling menghargai kebebasan beribadah."}}], "kelas5": [{"id": "sd5-mtk-01", "mapel": "Matematika", "tipe": "visual", "topik": "Volume Balok", "question": "Sebuah akuarium berbentuk balok berukuran panjang 10 cm, lebar 4 cm, dan tinggi 5 cm. Berapa volumenya?", "ttsText": "Sebuah akuarium berbentuk balok berukuran panjang 10 cm, lebar 4 cm, dan tinggi 5 cm. Berapa volumenya?", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 220 120' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:260px;height:auto;background:#eff6ff;border-radius:14px;'><polygon points='40,42 130,42 162,22 72,22' fill='#93c5fd' stroke='#1d4ed8' stroke-width='2.2'/><rect x='40' y='42' width='90' height='50' fill='#bfdbfe' stroke='#1d4ed8' stroke-width='2.2'/><polygon points='130,42 162,22 162,72 130,92' fill='#60a5fa' stroke='#1d4ed8' stroke-width='2.2'/><text x='85' y='108' font-size='12' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>p = 10 cm</text><text x='184' y='52' font-size='12' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>t = 5</text><text x='158' y='92' font-size='11' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>l = 4</text></svg>", "options": [{"key": "A", "label": "200 cm³"}, {"key": "B", "label": "19 cm³"}, {"key": "C", "label": "90 cm³"}, {"key": "D", "label": "180 cm³"}], "answerIndex": 0, "tip": "Rumus volume balok = panjang × lebar × tinggi.", "catatanBuku": {"kenapaBenar": "V = p × l × t = 10 × 4 × 5 = 200 cm³.", "ringkasan": "Volume balok = p × l × t | Volume kubus = s × s × s."}}, {"id": "sd5-mtk-02", "mapel": "Matematika", "tipe": "latihan", "topik": "Skala Peta", "question": "Skala peta 1 : 200.000. Jika jarak dua kota pada peta 3 cm, berapa jarak sebenarnya?", "ttsText": "Skala peta 1 : 200.000. Jika jarak dua kota pada peta 3 cm, berapa jarak sebenarnya?", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "6 km"}, {"key": "B", "label": "60 km"}, {"key": "C", "label": "600 m"}, {"key": "D", "label": "2 km"}], "answerIndex": 0, "tip": "Kalikan 3 × 200.000 cm = 600.000 cm, lalu bagi 100.000 untuk ubah ke km.", "catatanBuku": {"kenapaBenar": "Jarak sebenarnya = 3 × 200.000 = 600.000 cm = 6 km (karena 1 km = 100.000 cm).", "ringkasan": "1 km = 100.000 cm. Coret 5 angka nol!"}}, {"id": "sd5-ipas-01", "mapel": "IPAS", "tipe": "visual", "topik": "Rantai Makanan (Ekosistem)", "question": "Pada rantai makanan: Padi → Tikus → Ular → Elang. Yang berperan sebagai konsumen tingkat II adalah...", "ttsText": "Pada rantai makanan: Padi → Tikus → Ular → Elang. Yang berperan sebagai konsumen tingkat II adalah...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 340 70' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:400px;height:auto;background:#f0fdf4;border-radius:14px;'><rect x='8' y='17' width='62' height='36' rx='8' fill='#bbf7d0' stroke='#16a34a' stroke-width='2'/><text x='39' y='40' font-size='12' font-weight='bold' text-anchor='middle' fill='#14532d'>Padi</text><text x='81' y='40' font-size='15' font-weight='bold' text-anchor='middle' fill='#0f172a'>→</text><rect x='92' y='17' width='66' height='36' rx='8' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='125' y='40' font-size='12' font-weight='bold' text-anchor='middle' fill='#78350f'>Tikus</text><text x='169' y='40' font-size='15' font-weight='bold' text-anchor='middle' fill='#0f172a'>→</text><rect x='180' y='17' width='64' height='36' rx='8' fill='#fecaca' stroke='#dc2626' stroke-width='2'/><text x='212' y='40' font-size='12' font-weight='bold' text-anchor='middle' fill='#7f1d1d'>Ular</text><text x='255' y='40' font-size='15' font-weight='bold' text-anchor='middle' fill='#0f172a'>→</text><rect x='266' y='17' width='66' height='36' rx='8' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='299' y='40' font-size='12' font-weight='bold' text-anchor='middle' fill='#1e3a8a'>Elang</text></svg>", "options": [{"key": "A", "label": "Ular"}, {"key": "B", "label": "Padi"}, {"key": "C", "label": "Tikus"}, {"key": "D", "label": "Elang"}], "answerIndex": 0, "tip": "Padi = produsen; Tikus = konsumen I; Ular = konsumen II.", "catatanBuku": {"kenapaBenar": "Ular memakan tikus (konsumen I), sehingga ular berperan sebagai konsumen tingkat II (karnivora).", "ringkasan": "Produsen → Konsumen I → Konsumen II → Konsumen III → Pengurai."}}, {"id": "sd5-ipas-02", "mapel": "IPAS", "tipe": "latihan", "topik": "Sifat Cahaya", "question": "Pensil yang dimasukkan ke gelas bening berisi air tampak seperti patah. Ini membuktikan cahaya dapat...", "ttsText": "Pensil yang dimasukkan ke gelas bening berisi air tampak seperti patah. Ini membuktikan cahaya dapat...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Dibiaskan (dibelokkan)"}, {"key": "B", "label": "Dipantulkan sempurna"}, {"key": "C", "label": "Menembus tembok beton"}, {"key": "D", "label": "Menghasilkan bunyi"}], "answerIndex": 0, "tip": "Cahaya melewati dua medium berbeda kerapatan: udara dan air.", "catatanBuku": {"kenapaBenar": "Perubahan kecepatan cahaya saat berpindah dari udara ke air menyebabkan pembiasan sehingga pensil tampak bengkok.", "ringkasan": "Sifat cahaya: merambat lurus, dipantulkan, dibiaskan, diuraikan."}}, {"id": "sd5-bin-01", "mapel": "Bahasa Indonesia", "tipe": "latihan", "topik": "Kesimpulan Teks Informasi", "question": "Bacalah: 'Sampah plastik sulit terurai di tanah hingga ratusan tahun. Akibatnya, tanah tercemar dan saluran air tersumbat. Membawa tas kain sendiri dapat mengurangi limbah plastik.' Simpulan yang tepat adalah...", "ttsText": "Bacalah: 'Sampah plastik sulit terurai di tanah hingga ratusan tahun. Akibatnya, tanah tercemar dan saluran air tersumbat. Membawa tas kain sendiri dapat mengurangi limbah plastik.' Simpulan yang tepat adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Kita perlu mengurangi penggunaan plastik agar lingkungan tidak tercemar"}, {"key": "B", "label": "Plastik sangat mudah hancur dalam sehari"}, {"key": "C", "label": "Tas kain menyebabkan banjir di kota"}, {"key": "D", "label": "Semua sampah harus dibuang ke sungai"}], "answerIndex": 0, "tip": "Simpulan merangkum sebab-akibat dan ajakan utama dalam paragraf.", "catatanBuku": {"kenapaBenar": "Karena plastik sulit terurai dan mencemari lingkungan, solusi yang tepat adalah mengurangi pemakaiannya.", "ringkasan": "Simpulan = ringkasan logis seluruh informasi paragraf."}}, {"id": "sd5-ing-01", "mapel": "Bahasa Inggris", "tipe": "latihan", "topik": "Short Reading Comprehension", "question": "Read: 'Budi goes to the library every Wednesday. He likes reading science books about planets.' When does Budi go to the library?", "ttsText": "Budi goes to the library every Wednesday. He likes reading science books about planets. When does Budi go to the library?", "ttsLang": "en-US", "svg": "", "options": [{"key": "A", "label": "Every Wednesday"}, {"key": "B", "label": "Every Monday"}, {"key": "C", "label": "Every Sunday"}, {"key": "D", "label": "Every Friday"}], "answerIndex": 0, "tip": "Cari kata hari (day) pada kalimat pertama.", "catatanBuku": {"kenapaBenar": "Teks menyebutkan dengan jelas: 'Budi goes to the library every Wednesday.'", "ringkasan": "When = menanyakan waktu (Wednesday = Rabu)."}}, {"id": "sd5-pkn-01", "mapel": "Pendidikan Pancasila", "tipe": "latihan", "topik": "Sejarah Perumusan Pancasila", "question": "Hari Lahir Pancasila diperingati bangsa Indonesia setiap tanggal...", "ttsText": "Hari Lahir Pancasila diperingati bangsa Indonesia setiap tanggal...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "1 Juni"}, {"key": "B", "label": "17 Agustus"}, {"key": "C", "label": "28 Oktober"}, {"key": "D", "label": "10 November"}], "answerIndex": 0, "tip": "Pada tanggal tersebut tahun 1945, Ir. Soekarno menyampaikan pidato Pancasila di sidang BPUPKI.", "catatanBuku": {"kenapaBenar": "1 Juni 1945 ditetapkan sebagai Hari Lahir Pancasila melalui Keppres No. 24 Tahun 2016.", "ringkasan": "1 Juni = Lahir Pancasila | 28 Okt = Sumpah Pemuda."}}, {"id": "sd5-pjok-01", "mapel": "PJOK", "tipe": "latihan", "topik": "Permainan Bola Besar", "question": "Induk organisasi sepak bola resmi di Indonesia adalah...", "ttsText": "Induk organisasi sepak bola resmi di Indonesia adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "PSSI"}, {"key": "B", "label": "PBSI"}, {"key": "C", "label": "PBVSI"}, {"key": "D", "label": "PERBASI"}], "answerIndex": 0, "tip": "Persatuan Sepakbola Seluruh Indonesia.", "catatanBuku": {"kenapaBenar": "PSSI adalah sepak bola; PBSI bulu tangkis; PBVSI bola voli; PERBASI bola basket.", "ringkasan": "PSSI = sepak bola | PBSI = bulu tangkis."}}, {"id": "sd5-srp-01", "mapel": "Seni Rupa", "tipe": "latihan", "topik": "Prinsip Ritme & Motif Batik", "question": "Pengulangan bentuk, garis, atau warna secara teratur pada motif kain batik disebut prinsip...", "ttsText": "Pengulangan bentuk, garis, atau warna secara teratur pada motif kain batik disebut prinsip...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Irama (ritme)"}, {"key": "B", "label": "Gravitasi"}, {"key": "C", "label": "Perspektif suhu"}, {"key": "D", "label": "Volume suara"}], "answerIndex": 0, "tip": "Seperti musik, motif visual yang berulang indah juga punya irama.", "catatanBuku": {"kenapaBenar": "Ritme (irama) visual tercipta dari pengulangan unsur rupa secara teratur atau selang-seling.", "ringkasan": "Ritme rupa = pengulangan unsur visual yang harmonis."}}, {"id": "sd5-smk-01", "mapel": "Seni Musik", "tipe": "latihan", "topik": "Tangga Nada Mayor & Minor", "question": "Lagu bertangga nada diatonis mayor umumnya memiliki sifat...", "ttsText": "Lagu bertangga nada diatonis mayor umumnya memiliki sifat...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Riang gembira dan bersemangat"}, {"key": "B", "label": "Sedih dan mendayu-dayu"}, {"key": "C", "label": "Sangat pelan tanpa ketukan"}, {"key": "D", "label": "Tidak memiliki nada do"}], "answerIndex": 0, "tip": "Contohnya: Hari Merdeka, Maju Tak Gentar, dan Garuda Pancasila.", "catatanBuku": {"kenapaBenar": "Tangga nada mayor berjarak 1-1-1/2-1-1-1-1/2 dan berkesan ceria/semangat, sedangkan minor cenderung sendu.", "ringkasan": "Mayor = ceria/semangat | Minor = sedih/khidmat."}}, {"id": "sd5-agm-01", "mapel": "Pendidikan Agama & Budi Pekerti", "tipe": "latihan", "topik": "Tanggung Jawab & Amanah", "question": "Dina dipercaya teman-teman menjadi bendahara kelas. Sikap amanah yang wajib ditunjukkan Dina adalah...", "ttsText": "Dina dipercaya teman-teman menjadi bendahara kelas. Sikap amanah yang wajib ditunjukkan Dina adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Mencatat pemasukan & pengeluaran kas secara jujur dan terbuka"}, {"key": "B", "label": "Menggunakan uang kas untuk jajan pribadi"}, {"key": "C", "label": "Menghilangkan buku catatan kas"}, {"key": "D", "label": "Menolak melaporkan saldo ke wali kelas"}], "answerIndex": 0, "tip": "Amanah berarti dapat dipercaya menjaga titipan.", "catatanBuku": {"kenapaBenar": "Pencatatan kas yang jujur dan transparan adalah bentuk tanggung jawab atas kepercayaan orang lain.", "ringkasan": "Amanah = menjaga kepercayaan dengan jujur."}}], "kelas6": [{"id": "sd6-mtk-01", "mapel": "Matematika", "tipe": "visual", "topik": "Bilangan Bulat & Garis Bilangan", "question": "Suhu di dalam freezer mula-mula -4°C. Setelah listrik padam, suhunya naik 7°C. Berapa suhu freezer sekarang?", "ttsText": "Suhu di dalam freezer mula-mula -4°C. Setelah listrik padam, suhunya naik 7°C. Berapa suhu freezer sekarang?", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 300 76' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:360px;height:auto;background:#eff6ff;border-radius:14px;'><line x1='18' y1='48' x2='282' y2='48' stroke='#0f172a' stroke-width='2.5'/><g font-size='10' font-weight='bold' text-anchor='middle' fill='#334155'><text x='30' y='64'>-5</text><text x='56' y='64'>-4</text><text x='82' y='64'>-3</text><text x='108' y='64'>-2</text><text x='134' y='64'>-1</text><text x='160' y='64'>0</text><text x='186' y='64'>1</text><text x='212' y='64'>2</text><text x='238' y='64'>3</text><text x='264' y='64'>4</text></g><circle cx='56' cy='48' r='5' fill='#dc2626'/><path d='M56 42 Q147 4 238 42' stroke='#16a34a' stroke-width='3' fill='none'/><text x='147' y='19' font-size='12' font-weight='bold' text-anchor='middle' fill='#15803d'>+7 langkah</text><circle cx='238' cy='48' r='5' fill='#16a34a'/></svg>", "options": [{"key": "A", "label": "3°C"}, {"key": "B", "label": "-11°C"}, {"key": "C", "label": "11°C"}, {"key": "D", "label": "-3°C"}], "answerIndex": 0, "tip": "Naik berarti melompat ke KANAN pada garis bilangan: -4 + 7.", "catatanBuku": {"kenapaBenar": "Dari -4 melompat 4 langkah ke kanan sampai 0, lalu 3 langkah lagi ke kanan sampai +3°C.", "ringkasan": "-4 + 7 = 3 (naik = tambah / ke kanan)."}}, {"id": "sd6-mtk-02", "mapel": "Matematika", "tipe": "latihan", "topik": "Pengolahan Data (Mean/Rata-rata)", "question": "Nilai ulangan Matematika Rani adalah 7, 8, 9, 8, dan 8. Berapa rata-rata (mean) nilai Rani?", "ttsText": "Nilai ulangan Matematika Rani adalah 7, 8, 9, 8, dan 8. Berapa rata-rata (mean) nilai Rani?", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "8"}, {"key": "B", "label": "7,5"}, {"key": "C", "label": "8,5"}, {"key": "D", "label": "9"}], "answerIndex": 0, "tip": "Mean = (jumlah semua nilai) ÷ (banyak data).", "catatanBuku": {"kenapaBenar": "Jumlah = 7 + 8 + 9 + 8 + 8 = 40. Banyak data = 5. Mean = 40 ÷ 5 = 8.", "ringkasan": "Mean = Jumlah data / Banyak data."}}, {"id": "sd6-ipas-01", "mapel": "IPAS", "tipe": "visual", "topik": "Sistem Tata Surya", "question": "Planet terbesar dalam sistem tata surya kita yang terletak pada urutan ke-5 dari Matahari adalah...", "ttsText": "Planet terbesar dalam sistem tata surya kita yang terletak pada urutan ke-5 dari Matahari adalah...", "ttsLang": "id-ID", "svg": "<svg viewBox='0 0 320 82' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:380px;height:auto;background:#0f172a;border-radius:14px;'><circle cx='22' cy='41' r='20' fill='#facc15'/><circle cx='58' cy='41' r='4' fill='#94a3b8'/><circle cx='78' cy='41' r='6' fill='#fbbf24'/><circle cx='102' cy='41' r='6.5' fill='#38bdf8'/><circle cx='126' cy='41' r='5' fill='#ef4444'/><circle cx='164' cy='41' r='16' fill='#fb923c' stroke='#fde68a' stroke-width='2'/><text x='164' y='73' font-size='10' font-weight='bold' text-anchor='middle' fill='#fde68a'>?</text><ellipse cx='216' cy='41' rx='22' ry='6' fill='none' stroke='#fcd34d' stroke-width='2'/><circle cx='216' cy='41' r='11' fill='#eab308'/><circle cx='258' cy='41' r='8' fill='#67e8f9'/><circle cx='290' cy='41' r='8' fill='#3b82f6'/></svg>", "options": [{"key": "A", "label": "Jupiter"}, {"key": "B", "label": "Mars"}, {"key": "C", "label": "Saturnus"}, {"key": "D", "label": "Bumi"}], "answerIndex": 0, "tip": "Urutan: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.", "catatanBuku": {"kenapaBenar": "Jupiter adalah planet raksasa gas terbesar di tata surya (urutan ke-5 dari Matahari).", "ringkasan": "Urutan planet: Me-Ve-Bu-Ma-Ju-Sa-U-Ne."}}, {"id": "sd6-ipas-02", "mapel": "IPAS", "tipe": "latihan", "topik": "Listrik Seri & Paralel", "question": "Keunggulan rangkaian listrik paralel yang dipasang di rumah-rumah adalah...", "ttsText": "Keunggulan rangkaian listrik paralel yang dipasang di rumah-rumah adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Jika satu lampu padam, lampu lain tetap menyala"}, {"key": "B", "label": "Semua lampu ikut padam jika satu sakelar dimatikan"}, {"key": "C", "label": "Nyala lampu semakin redup bila ditambah cabang"}, {"key": "D", "label": "Tidak memerlukan kabel sama sekali"}], "answerIndex": 0, "tip": "Di rumahmu, saat lampu kamar dimatikan, lampu ruang tamu tetap menyala!", "catatanBuku": {"kenapaBenar": "Pada rangkaian paralel, setiap lampu memiliki cabang arus sendiri sehingga tidak saling memengaruhi saat satu padam.", "ringkasan": "Rumah pakai rangkaian PARALEL (nyala terang & mandiri)."}}, {"id": "sd6-bin-01", "mapel": "Bahasa Indonesia", "tipe": "latihan", "topik": "Teks Eksplanasi vs Persuasif", "question": "Teks yang bertujuan menjelaskan proses terjadinya fenomena alam atau sosial (seperti terjadinya hujan atau gerhana) disebut teks...", "ttsText": "Teks yang bertujuan menjelaskan proses terjadinya fenomena alam atau sosial (seperti terjadinya hujan atau gerhana) disebut teks...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Eksplanasi"}, {"key": "B", "label": "Persuasif"}, {"key": "C", "label": "Iklan niaga"}, {"key": "D", "label": "Fabel"}], "answerIndex": 0, "tip": "Kata kuncinya 'explain' = menjelaskan sebab-akibat suatu proses.", "catatanBuku": {"kenapaBenar": "Teks eksplanasi menjelaskan pertanyaan 'mengapa' dan 'bagaimana' suatu peristiwa alam/sosial terjadi secara ilmiah.", "ringkasan": "Eksplanasi = proses sebab-akibat | Persuasif = mengajak."}}, {"id": "sd6-ing-01", "mapel": "Bahasa Inggris", "tipe": "latihan", "topik": "Short Reading & Future Tense", "question": "Read: 'Tomorrow, our class will plant twenty trees around the school yard to make it greener.' Why will the students plant trees?", "ttsText": "Tomorrow, our class will plant twenty trees around the school yard to make it greener. Why will the students plant trees?", "ttsLang": "en-US", "svg": "", "options": [{"key": "A", "label": "To make the school yard greener"}, {"key": "B", "label": "To cut down old wood"}, {"key": "C", "label": "To play football faster"}, {"key": "D", "label": "To paint the classroom"}], "answerIndex": 0, "tip": "Cari kata 'to ...' (untuk apa) pada bagian akhir kalimat.", "catatanBuku": {"kenapaBenar": "The passage states they will plant trees 'to make it greener.'", "ringkasan": "Why = menanyakan alasan | will + V1 = rencana masa depan."}}, {"id": "sd6-pkn-01", "mapel": "Pendidikan Pancasila", "tipe": "latihan", "topik": "Pengamalan UUD 1945 & Hak Pendidikan", "question": "Pasal 31 ayat (1) UUD NRI Tahun 1945 menjamin hak setiap warga negara Indonesia untuk...", "ttsText": "Pasal 31 ayat (1) UUD NRI Tahun 1945 menjamin hak setiap warga negara Indonesia untuk...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Mendapat pendidikan"}, {"key": "B", "label": "Memiliki kendaraan mewah"}, {"key": "C", "label": "Bepergian ke luar angkasa"}, {"key": "D", "label": "Tidak membayar pajak"}], "answerIndex": 0, "tip": "Salah satu tujuan negara adalah mencerdaskan kehidupan bangsa.", "catatanBuku": {"kenapaBenar": "Pasal 31 ayat (1) UUD NRI Tahun 1945 berbunyi: 'Setiap warga negara berhak mendapat pendidikan.'", "ringkasan": "Pasal 31 UUD 1945 = Hak & kewajiban pendidikan."}}, {"id": "sd6-pjok-01", "mapel": "PJOK", "tipe": "latihan", "topik": "Daya Tahan Jantung & Paru", "question": "Aktivitas jasmani yang paling baik untuk melatih daya tahan jantung dan paru-paru (kardio) adalah...", "ttsText": "Aktivitas jasmani yang paling baik untuk melatih daya tahan jantung dan paru-paru (kardio) adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Jogging, bersepeda, atau berenang teratur"}, {"key": "B", "label": "Duduk bermain gim 5 jam"}, {"key": "C", "label": "Menahan napas terlalu lama"}, {"key": "D", "label": "Begadang tiap malam"}], "answerIndex": 0, "tip": "Latihan aerobik ritmis melatih kerja jantung tetap bugar.", "catatanBuku": {"kenapaBenar": "Olahraga aerobik seperti jogging, renang, dan bersepeda secara rutin meningkatkan kebugaran jantung-paru.", "ringkasan": "Latihan kardio: jogging, berenang, bersepeda."}}, {"id": "sd6-srp-01", "mapel": "Seni Rupa", "tipe": "latihan", "topik": "Poster Layanan Masyarakat", "question": "Syarat utama poster edukasi yang baik adalah...", "ttsText": "Syarat utama poster edukasi yang baik adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Kalimat singkat-jelas, huruf terbaca, dan gambar menarik"}, {"key": "B", "label": "Berisi karangan panjang 10 paragraf"}, {"key": "C", "label": "Warna huruf sama persis dengan latar belakang"}, {"key": "D", "label": "Tidak memiliki pesan apa pun"}], "answerIndex": 0, "tip": "Poster dibaca orang sambil lalu dalam beberapa detik.", "catatanBuku": {"kenapaBenar": "Poster yang efektif memadukan tipografi kontras, ilustrasi relevan, dan pesan singkat persuasif.", "ringkasan": "Poster = singkat, jelas, kontras, menarik."}}, {"id": "sd6-smk-01", "mapel": "Seni Musik", "tipe": "latihan", "topik": "Interval Nada", "question": "Jarak antara satu nada dengan nada lainnya dalam sebuah tangga nada disebut...", "ttsText": "Jarak antara satu nada dengan nada lainnya dalam sebuah tangga nada disebut...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Interval nada"}, {"key": "B", "label": "Kostum panggung"}, {"key": "C", "label": "Pola lantai"}, {"key": "D", "label": "Warna primer"}], "answerIndex": 0, "tip": "Contohnya jarak nada do ke re adalah 1 laras; mi ke fa adalah 1/2 laras.", "catatanBuku": {"kenapaBenar": "Interval nada adalah jarak tinggi-rendah antara dua nada, baik dimainkan berurutan maupun bersamaan.", "ringkasan": "Interval = jarak antarnada (mi-fa & si-do = 1/2)."}}, {"id": "sd6-agm-01", "mapel": "Pendidikan Agama & Budi Pekerti", "tipe": "latihan", "topik": "Bijak di Era Digital", "question": "Saat menerima pesan berita yang belum jelas kebenarannya di grup belajar, sikap berakhlak mulia adalah...", "ttsText": "Saat menerima pesan berita yang belum jelas kebenarannya di grup belajar, sikap berakhlak mulia adalah...", "ttsLang": "id-ID", "svg": "", "options": [{"key": "A", "label": "Memeriksa kebenarannya dulu sebelum membagikan"}, {"key": "B", "label": "Langsung meneruskan ke semua kontak"}, {"key": "C", "label": "Menambahkan komentar mengejek"}, {"key": "D", "label": "Membuat judul lebih menakutkan"}], "answerIndex": 0, "tip": "Tabayyun / cek fakta mencegah fitnah dan hoaks.", "catatanBuku": {"kenapaBenar": "Menyaring informasi sebelum menyebarkan (saring sebelum sharing) mencegah kerugian dan perpecahan.", "ringkasan": "Saring sebelum sharing = wujud akhlak mulia digital."}}]};
const SD_LKS = {"kelas1": [{"id": "lks-sd1-1", "mapel": "Matematika", "title": "LKS Mini 1: Berhitung Benda Sehari-hari", "desc": "Isi angka yang tepat di kotak kosong ya!", "items": [{"prompt": "Dua apel + satu apel = ... apel", "answer": "3", "hint": "2 + 1"}, {"prompt": "Lima jari - dua jari = ... jari", "answer": "3", "hint": "5 - 2"}, {"prompt": "Setelah angka 7 adalah angka ...", "answer": "8", "hint": "6, 7, ..."}]}, {"id": "lks-sd1-2", "mapel": "Bahasa Indonesia", "title": "LKS Mini 2: Lengkapi Suku Kata", "desc": "Ketik suku kata yang hilang dengan huruf kecil.", "items": [{"prompt": "bu - ... (benda untuk membaca)", "answer": "ku", "hint": "bu-ku"}, {"prompt": "ba - ... (pakaian yang dipakai)", "answer": "ju", "hint": "ba-ju"}, {"prompt": "ro - ... (makanan dari tepung)", "answer": "ti", "hint": "ro-ti"}]}], "kelas2": [{"id": "lks-sd2-1", "mapel": "Matematika", "title": "LKS Mini 1: Penjumlahan & Perkalian Awal", "desc": "Ubah penjumlahan berulang menjadi hasil perkalian!", "items": [{"prompt": "2 + 2 + 2 + 2 = 4 × 2 = ...", "answer": "8", "hint": "Hitung loncat 2 empat kali"}, {"prompt": "5 + 5 + 5 = 3 × 5 = ...", "answer": "15", "hint": "5, 10, ..."}, {"prompt": "34 + 12 = ...", "answer": "46", "hint": "Puluhan 3+1, satuan 4+2"}]}], "kelas3": [{"id": "lks-sd3-1", "mapel": "Matematika", "title": "LKS Mini 1: Perkalian, Pembagian & Keliling", "desc": "Kerjakan latihan singkat berikut lalu klik Cek Jawaban.", "items": [{"prompt": "6 × 7 = ...", "answer": "42", "hint": "6×6=36, tambah 6"}, {"prompt": "36 ÷ 4 = ...", "answer": "9", "hint": "4 × berapa = 36?"}, {"prompt": "Keliling persegi bersisi 5 cm = ... cm", "answer": "20", "hint": "4 × 5"}]}], "kelas4": [{"id": "lks-sd4-1", "mapel": "Matematika", "title": "LKS Mini 1: Luas Bangun Datar & Pecahan Senilai", "desc": "Hitung dengan teliti!", "items": [{"prompt": "Luas persegi panjang 8 cm × 5 cm = ... cm²", "answer": "40", "hint": "p × l"}, {"prompt": "2/5 senilai dengan .../10 (isi pembilang)", "answer": "4", "hint": "Kali 2 atas & bawah"}, {"prompt": "Luas segitiga alas 6 cm, tinggi 4 cm = ... cm²", "answer": "12", "hint": "1/2 × 6 × 4"}]}], "kelas5": [{"id": "lks-sd5-1", "mapel": "Matematika", "title": "LKS Mini 1: Volume Kubus, Balok & Skala", "desc": "Latihan penalaran bertahap Fase C (Kelas 5).", "items": [{"prompt": "Volume kubus bersisi 4 cm = ... cm³", "answer": "64", "hint": "4 × 4 × 4"}, {"prompt": "Volume balok 6 × 3 × 2 cm = ... cm³", "answer": "36", "hint": "p × l × t"}, {"prompt": "Skala 1:100.000, jarak peta 5 cm = ... km", "answer": "5", "hint": "500.000 cm ÷ 100.000"}]}], "kelas6": [{"id": "lks-sd6-1", "mapel": "Matematika", "title": "LKS Mini 1: Bilangan Bulat, Persen & Mean", "desc": "Siap masuk SMP! Kerjakan dan catat rumusnya di buku.", "items": [{"prompt": "-6 + 10 = ...", "answer": "4", "hint": "Mulai dari -6, geser 10 ke kanan"}, {"prompt": "25% dari 80 = ...", "answer": "20", "hint": "1/4 × 80"}, {"prompt": "Rata-rata dari 6, 8, dan 10 = ...", "answer": "8", "hint": "(6+8+10) ÷ 3"}]}]};
const IEEE_REFERENCES_V12 = [{"no": 1, "mode": "SNBT", "kat": "Jurnal Ilmiah / Google Scholar", "text": "S. Sahrul, L. P. J. Muharni, V. Z. Asria, R. H. Ali, and N. Sari, &ldquo;Kupas tuntas materi UTBK-SNBT subtest penalaran matematika di SMA PGRI Pekanbaru,&rdquo; <em>Jurnal Abdimas Bina Bangsa</em>, vol. 6, no. 1, pp. 867&ndash;873, 2025."}, {"no": 2, "mode": "SNBT", "kat": "Jurnal Ilmiah / Google Scholar", "text": "H. Disnawati, Y. N. Deda, F. O. Haning, and M. Pallo, &ldquo;PKM bimbingan menyelesaikan soal Tes Potensi Skolastik (TPS) dalam mempersiapkan siswa mengikuti UTBK-SBMPTN,&rdquo; <em>Jurnal Masyarakat Mengabdi Nusantara</em>, vol. 1, no. 3, pp. 15&ndash;24, 2022."}, {"no": 3, "mode": "SNBT", "kat": "Jurnal Ilmiah / Google Scholar", "text": "S. Hadi, &ldquo;Profil kemampuan penalaran matematika dan potensi kognitif siswa MA dalam menyelesaikan soal Tes Potensi Skolastik,&rdquo; <em>Jurnal Penelitian dan Ilmu Pendidikan (NUSRA)</em>, 2022."}, {"no": 4, "mode": "SNBT", "kat": "Jurnal Ilmiah / Google Scholar", "text": "M. S. Hidayatullah, J. Sulianto, and M. Azizah, &ldquo;Analisis kemampuan penalaran ditinjau dari kemampuan pemecahan masalah matematis,&rdquo; <em>International Journal of Elementary Education</em>, vol. 2, no. 2, pp. 93&ndash;102, 2019."}, {"no": 5, "mode": "SNBT", "kat": "Skripsi / Repositori Resmi", "text": "A. N. Munizah, &ldquo;Analisis kesesuaian pembelajaran matematika sekolah dengan soal penalaran matematika pada UTBK-SNBT,&rdquo; Undergraduate thesis, Repositori Ilmiah IAIN Parepare, Parepare, Indonesia, 2024."}, {"no": 6, "mode": "SNBT", "kat": "Regulasi & Portal Resmi", "text": "BPPP Kemendikbudristek, <em>Portal Resmi Seleksi Nasional Penerimaan Mahasiswa Baru (SNPMB) &amp; Kerangka Asesmen UTBK-SNBT</em>. [Online]. Available: <a href='https://snpmb.bppp.kemdikbud.go.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://snpmb.bppp.kemdikbud.go.id</a>"}, {"no": 7, "mode": "SNBT", "kat": "Regulasi & Portal Resmi", "text": "Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen, <em>Kerangka Asesmen Tes Kemampuan Akademik (TKA) Jenjang SMA/MA/Sederajat (Permendikdasmen No. 9 Tahun 2025)</em>. Jakarta, Indonesia: Kemendikdasmen, 2025. [Online]. Available: <a href='https://repositori.kemdikdasmen.go.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://repositori.kemdikdasmen.go.id</a>"}, {"no": 8, "mode": "SNBT", "kat": "Regulasi & Portal Resmi", "text": "Badan Pengembangan dan Pembinaan Bahasa, <em>Ejaan yang Disempurnakan (EYD) Edisi V</em>. Jakarta, Indonesia: Kemendikbudristek. [Online]. Available: <a href='https://ejaan.kemdikbud.go.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://ejaan.kemdikbud.go.id</a>"}, {"no": 9, "mode": "SNBT", "kat": "Regulasi & Portal Resmi", "text": "Badan Pengembangan dan Pembinaan Bahasa, <em>Kamus Besar Bahasa Indonesia (KBBI) VI Daring</em>. Jakarta, Indonesia: Kemendikbudristek. [Online]. Available: <a href='https://kbbi.kemdikbud.go.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://kbbi.kemdikbud.go.id</a>"}, {"no": 10, "mode": "SNBT", "kat": "Buku Resmi Pemerintah", "text": "Kemendikbudristek, <em>Buku Teks Utama Matematika, Bahasa Indonesia, dan Bahasa Inggris SMA/MA Kurikulum Merdeka</em>. Jakarta, Indonesia: Pusat Perbukuan. [Online]. Available: <a href='https://buku.kemdikbud.go.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://buku.kemdikbud.go.id</a>"}, {"no": 11, "mode": "SNBT", "kat": "Buku & Bank Soal", "text": "Tim Tentor Wangsit Education, <em>Wangsit Pawang Soal Sulit UTBK-SNBT (Seri TPS &amp; Tes Literasi)</em>. Jakarta, Indonesia: Wangsit Education."}, {"no": 12, "mode": "SNBT", "kat": "Buku & Bank Soal", "text": "Forum Tentor Indonesia, <em>The King Bedah Kisi-Kisi UTBK-SNBT (TPS, Literasi Bahasa, &amp; Penalaran Matematika)</em>. Yogyakarta, Indonesia: Forum Edukasi."}, {"no": 13, "mode": "SNBT", "kat": "Buku & Bank Soal", "text": "Tim Master Eduka, <em>Top Modul &amp; Bank Soal HOTS UTBK-SNBT</em>. Solo, Indonesia: Genta Smart Publisher."}, {"no": 14, "mode": "SNBT", "kat": "Buku & Bank Soal", "text": "Tim Edu Penguin, <em>Kompas &amp; Master Strategi Lulus UTBK-SNBT</em>. Jakarta, Indonesia: Kompas Ilmu."}, {"no": 15, "mode": "SNBT", "kat": "Kerangka Asesmen Internasional", "text": "Educational Testing Service (ETS), <em>Academic Reading Comprehension Framework</em>. Princeton, NJ, USA: ETS."}, {"no": 16, "mode": "STAN", "kat": "Jurnal Ilmiah / Google Scholar", "text": "A. Hermawan and A. Saputra, &ldquo;Analisis pengaruh variabel nilai TIU, TWK, dan TKP terhadap kelulusan SKD pada tes CPNS menggunakan analisa bivariat sederhana,&rdquo; <em>Mars: Jurnal Teknik Mesin, Industri, Elektro dan Ilmu Komputer</em>, vol. 2, no. 1, pp. 46&ndash;55, 2024, doi: 10.61132/mars.v2i1.64."}, {"no": 17, "mode": "STAN", "kat": "Jurnal Ilmiah / Google Scholar", "text": "Tim Peneliti STIE Ganesha, &ldquo;Pelatihan pengerjaan soal-soal Tes Wawasan Kebangsaan (TWK) untuk menghadapi Seleksi Kompetensi Dasar (SKD),&rdquo; <em>Journal of Community Research and Engagement (JCRE)</em>."}, {"no": 18, "mode": "STAN", "kat": "Jurnal Ilmiah / Google Scholar", "text": "Universitas Muhammadiyah Purworejo, &ldquo;Sistem informasi ujian online tryout berbasis web untuk persiapan SPMB PKN STAN (TPA, SKD, dan Bahasa Inggris),&rdquo; <em>Jurnal INTEK</em>."}, {"no": 19, "mode": "STAN", "kat": "Kajian Ilmiah / Repositori", "text": "UIN Maulana Malik Ibrahim Malang, <em>Kajian Pemodelan dan Prediksi Kelulusan Seleksi Kompetensi Dasar (SKD) Berbasis Variabel TWK, TIU, dan TKP</em>. Malang, Indonesia: Repositori Neliti."}, {"no": 20, "mode": "STAN", "kat": "Regulasi & Portal Resmi", "text": "Kementerian PANRB RI, <em>Peraturan Menteri PANRB Nomor 13 Tahun 2026 tentang Penerimaan Peserta Didik Sekolah Kedinasan</em>. Jakarta, Indonesia: KemenPANRB, 2026."}, {"no": 21, "mode": "STAN", "kat": "Regulasi & Portal Resmi", "text": "Majelis Permusyawaratan Rakyat RI, <em>Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (Amandemen I&ndash;IV)</em>. Jakarta, Indonesia: Sekretariat Jenderal MPR RI."}, {"no": 22, "mode": "STAN", "kat": "Regulasi & Portal Resmi", "text": "Republik Indonesia, <em>Undang-Undang Nomor 17 Tahun 2003 tentang Keuangan Negara</em> dan <em>Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara (ASN)</em>. Jakarta, Indonesia."}, {"no": 23, "mode": "STAN", "kat": "Regulasi & Portal Resmi", "text": "Politeknik Keuangan Negara STAN, <em>Portal Resmi SPMB PKN STAN</em>. [Online]. Available: <a href='https://spmb.pknstan.ac.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://spmb.pknstan.ac.id</a>"}, {"no": 24, "mode": "STAN", "kat": "Regulasi & Portal Resmi", "text": "Badan Kepegawaian Negara (BKN), <em>Portal Resmi BKN &amp; Pedoman Sistem Computer Assisted Test (CAT)</em>. [Online]. Available: <a href='https://bkn.go.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://bkn.go.id</a>"}, {"no": 25, "mode": "STAN", "kat": "Buku Resmi Pemerintah", "text": "BPIP and Kemendikbudristek, <em>Modul Pendidikan Pancasila dan Kewarganegaraan</em>. Jakarta, Indonesia: Kemendikbudristek."}, {"no": 26, "mode": "STAN", "kat": "Buku & Bank Soal", "text": "Forum Tentor Indonesia, <em>The King Drilling Soal SKD CPNS &amp; Sekolah Kedinasan (TWK, TIU, TKP)</em>. Yogyakarta, Indonesia: Forum Edukasi."}, {"no": 27, "mode": "STAN", "kat": "Buku & Bank Soal", "text": "Tim Edu Penguin, <em>Panduan Resmi Tes SKD CAT Sekolah Kedinasan &amp; PKN STAN</em>. Jakarta, Indonesia: Kompas Ilmu."}, {"no": 28, "mode": "STAN", "kat": "Buku & Bank Soal", "text": "Tim Master Eduka, <em>All New Tes SKD Kedinasan &amp; PKN STAN (HOTS Edition)</em>. Solo, Indonesia: Genta Smart Publisher."}, {"no": 29, "mode": "AIG", "kat": "Metodologi AIG & Psikometri", "text": "M. J. Gierl and T. M. Haladyna, Eds., <em>Automatic Item Generation: Theory and Practice</em>. New York, NY, USA: Routledge, 2013."}, {"no": 30, "mode": "AIG", "kat": "AIG & Algoritma", "text": "L. E. Matzen, Z. O. Benz, K. R. Dixon, J. Posey, J. K. Kroger, and A. E. Speed, \"Recreating Raven's: Software for systematically generating large numbers of Raven-like matrix problems with normed properties,\" Behavior Research Methods, vol. 42, no. 2, pp. 525–541, May 2010, doi: 10.3758/BRM.42.2.525."}, {"no": 31, "mode": "AIG", "kat": "Jurnal Internasional / Elsevier", "text": "M. E. Arendasy and M. Sommer, &ldquo;The effect of different types of perceptual manipulations on the dimensionality of automatically generated figural matrices,&rdquo; <em>Intelligence</em>, vol. 33, no. 3, pp. 307&ndash;324, 2005."}, {"no": 32, "mode": "HKI", "kat": "Standar Teknis W3C", "text": "World Wide Web Consortium (W3C), <em>Scalable Vector Graphics (SVG) 2 Specification</em>. [Online]. Available: <a href='https://www.w3.org/TR/SVG2/' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://www.w3.org/TR/SVG2/</a>"}, {"no": 33, "mode": "PSY", "kat": "Kerangka Asesmen Internasional", "text": "OECD, <em>PISA 2022 Assessment and Analytical Framework</em>. Paris, France: OECD Publishing, 2023."}, {"no": 34, "mode": "PSY", "kat": "Metodologi AIG & Psikometri", "text": "S. E. Embretson and S. P. Reise, <em>Item Response Theory for Psychologists</em>. Mahwah, NJ, USA: Lawrence Erlbaum Associates, 2000."}, {"no": 35, "mode": "PSY", "kat": "Sains Belajar & Kognitif", "text": "L. W. Anderson and D. R. Krathwohl, <em>A Taxonomy for Learning, Teaching, and Assessing: A Revision of Bloom's Taxonomy of Educational Objectives</em>. New York, NY, USA: Longman, 2001."}, {"no": 36, "mode": "PSY", "kat": "Jurnal Internasional / SAGE", "text": "H. L. Roediger and J. D. Karpicke, &ldquo;Test-enhanced learning: Taking memory tests improves long-term retention,&rdquo; <em>Psychological Science</em>, vol. 17, no. 3, pp. 249&ndash;255, 2006."}, {"no": 37, "mode": "PSY", "kat": "Jurnal Internasional / SAGE", "text": "J. Dunlosky, K. A. Rawson, E. J. Marsh, M. J. Nathan, and D. T. Willingham, &ldquo;Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology,&rdquo; <em>Psychological Science in the Public Interest</em>, vol. 14, no. 1, pp. 4&ndash;58, 2013."}, {"no": 38, "mode": "SD", "kat": "Regulasi & Portal Resmi SD", "text": "Pusat Perbukuan, Kemendikdasmen RI, <em>Sistem Informasi Perbukuan Indonesia (SIBI) &mdash; Katalog Buku Teks Utama Jenjang SD/MI (Kelas I&ndash;VI)</em>. [Online]. Available: <a href='https://buku.kemendikdasmen.go.id/' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://buku.kemendikdasmen.go.id/</a>"}, {"no": 39, "mode": "SD", "kat": "Buku Resmi Pemerintah SD", "text": "Y. Hendrifiana, P. Assagaf, and Lubna, <em>Buku Tematik Terpadu Kurikulum 2013: Kelas I Tema 1 Diriku (Edisi Revisi)</em>. Jakarta, Indonesia: Pusat Kurikulum dan Perbukuan, Kemendikdasmen RI. [Online]. Available: <a href='https://buku.kemendikdasmen.go.id/katalog/Buku-Kelas-I-Tema-1-Diriku' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://buku.kemendikdasmen.go.id/katalog/Buku-Kelas-I-Tema-1-Diriku</a>"}, {"no": 40, "mode": "SD", "kat": "Regulasi & Portal Resmi SD", "text": "Kemendikdasmen RI, <em>Materi Sumber Belajar Jenjang Sekolah Dasar (SD) &mdash; Ruang Murid, Rumah Pendidikan</em>, Aug. 2026. [Online]. Available: <a href='https://pusatinformasi.rumahpendidikan.kemendikdasmen.go.id/hc/id/articles/52341557298201-Materi-Sumber-Belajar-Jenjang-Sekolah-Dasar-SD' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://pusatinformasi.rumahpendidikan.kemendikdasmen.go.id/hc/id/articles/52341557298201-Materi-Sumber-Belajar-Jenjang-Sekolah-Dasar-SD</a>"}, {"no": 41, "mode": "SD", "kat": "Regulasi & Portal Resmi SD", "text": "Kemendikdasmen RI, <em>Mengenal Sumber Belajar Ruang Murid (Struktur Mata Pelajaran SD/Paket A Fase A, B, dan C)</em>, Apr. 2026. [Online]. Available: <a href='https://pusatinformasi.rumahpendidikan.kemendikdasmen.go.id/hc/id/articles/57206217773209-Mengenal-Sumber-Belajar' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://pusatinformasi.rumahpendidikan.kemendikdasmen.go.id/hc/id/articles/57206217773209-Mengenal-Sumber-Belajar</a>"}, {"no": 42, "mode": "PSY", "kat": "Psikologi Perkembangan Anak", "text": "J. Piaget, <em>The Psychology of the Child</em>. New York, NY, USA: Basic Books, 1969. (Landasan tahap perkembangan kognitif: pra-operasional, operasional konkret usia SD 7&ndash;11 tahun, dan operasional formal)."}, {"no": 43, "mode": "PSY", "kat": "Psikologi Perkembangan Anak", "text": "L. S. Vygotsky, <em>Mind in Society: The Development of Higher Psychological Processes</em>. Cambridge, MA, USA: Harvard University Press, 1978. (Landasan <em>Zone of Proximal Development</em> dan <em>scaffolding</em> bertahap pada LKS anak)."}, {"no": 44, "mode": "PSY", "kat": "Psikologi Perkembangan Anak", "text": "J. S. Bruner, <em>Toward a Theory of Instruction</em>. Cambridge, MA, USA: Harvard University Press, 1966. (Landasan representasi enaktif&ndash;ikonik&ndash;simbolik: belajar matematika SD dari benda konkret ke simbol angka)."}, {"no": 45, "mode": "PSY", "kat": "Sains Belajar & Kognitif", "text": "R. E. Mayer, <em>Multimedia Learning</em>, 3rd ed. Cambridge, U.K.: Cambridge University Press, 2020. (Landasan ilmiah penggabungan gambar visual, teks singkat, dan narasi/audio untuk memaksimalkan pemahaman)."}, {"no": 46, "mode": "PSY", "kat": "Sains Belajar & Kognitif", "text": "A. Paivio, <em>Mental Representations: A Dual Coding Approach</em>. New York, NY, USA: Oxford University Press, 1986. (Landasan <em>Dual Coding Theory</em>: kombinasi saluran verbal dan visual meningkatkan daya ingat)."}, {"no": 47, "mode": "PSY", "kat": "Jurnal Internasional / Elsevier", "text": "J. Sweller, &ldquo;Cognitive load theory, learning difficulty, and instructional design,&rdquo; <em>Learning and Instruction</em>, vol. 4, no. 4, pp. 295&ndash;312, 1994. (Landasan pengurangan beban kognitif dengan membatasi panjang teks soal kelas rendah)."}, {"no": 48, "mode": "PSY", "kat": "Jurnal Internasional / Wiley", "text": "L. C. Ehri, &ldquo;Phases of development in learning to read words by sight,&rdquo; <em>Journal of Research in Reading</em>, vol. 18, no. 2, pp. 116&ndash;125, 1995. (Landasan literasi awal: pengenalan huruf, suku kata, dan kata bergambar untuk Kelas 1&ndash;2 SD)."}, {"no": 49, "mode": "PSY", "kat": "Psikologi Perkembangan Anak", "text": "J. W. Santrock, <em>Child Development</em>, 15th ed. New York, NY, USA: McGraw-Hill Education, 2021. (Rujukan psikologi perkembangan inteligensi, bahasa, dan sosio-emosional anak usia sekolah dasar)."}, {"no": 50, "mode": "AIG", "kat": "AIG & Algoritma", "text": "G. Kurdi, J. Leo, B. Parsia, U. Sattler, and S. Al-Emari, \"A systematic review of automatic question generation for educational purposes,\" International Journal of Artificial Intelligence in Education, vol. 30, pp. 121–204, 2020, doi: 10.1007/s40593-019-00186-y."}, {"no": 51, "mode": "AIG", "kat": "AIG & Algoritma", "text": "M. J. Gierl, H. Lai, and S. R. Turner, \"Using automatic item generation to create multiple-choice test items,\" Medical Education, vol. 46, no. 8, pp. 757–765, Aug. 2012, doi: 10.1111/j.1365-2923.2012.04289.x."}, {"no": 52, "mode": "AIG", "kat": "AIG & Algoritma", "text": "Y. S. Kıyak and A. A. Kononowicz, \"Using a hybrid of AI and template-based method in automatic item generation to create multiple-choice questions in medical education: Hybrid AIG,\" JMIR Formative Research, vol. 9, Art. no. e65726, 2025."}, {"no": 53, "mode": "AIG", "kat": "AIG & Algoritma", "text": "T. M. Haladyna, S. M. Downing, and M. C. Rodriguez, \"A review of multiple-choice item-writing guidelines for classroom assessment,\" Applied Measurement in Education, vol. 15, no. 3, pp. 309–333, 2002, doi: 10.1207/s15324818ame1503_5."}, {"no": 54, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "D. Rohrer, \"Interleaving helps students distinguish among similar concepts,\" Educational Psychology Review, vol. 24, no. 3, pp. 355–367, Sep. 2012."}, {"no": 55, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "D. Rohrer, R. F. Dedrick, M. K. Hartwig, and C.-N. Cheung, \"A randomized controlled trial of interleaved mathematics practice,\" Journal of Educational Psychology, vol. 112, no. 1, pp. 40–52, 2020, doi: 10.1037/edu0000367."}, {"no": 56, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "K. M. Taylor and D. Rohrer, \"The effects of interleaved practice,\" Applied Cognitive Psychology, vol. 24, no. 6, pp. 837–848, Sep. 2010, doi: 10.1002/acp.1598."}, {"no": 57, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "M. Brunmair and T. Richter, \"Similarity matters: A meta-analysis of interleaved learning and its moderators,\" Psychological Bulletin, vol. 145, no. 11, pp. 1029–1052, Nov. 2019, doi: 10.1037/bul0000209."}, {"no": 58, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "B. J. Zimmerman, \"Becoming a self-regulated learner: An overview,\" Theory Into Practice, vol. 41, no. 2, pp. 64–70, 2002, doi: 10.1207/s15430421tip4102_2."}, {"no": 59, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "R. M. Ryan and E. L. Deci, \"Intrinsic and extrinsic motivation from a self-determination theory perspective: Definitions, theory, practices, and future directions,\" Contemporary Educational Psychology, vol. 61, Art. no. 101860, 2020, doi: 10.1016/j.cedpsych.2020.101860."}, {"no": 60, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "C.-L. C. Kulik, J. A. Kulik, and R. L. Bangert-Drowns, \"Effectiveness of mastery learning programs: A meta-analysis,\" Review of Educational Research, vol. 60, no. 2, pp. 265–299, Jun. 1990, doi: 10.3102/00346543060002265."}, {"no": 61, "mode": "PSY", "kat": "Psikologi & Sains Belajar", "text": "J. Hattie and H. Timperley, \"The power of feedback,\" Review of Educational Research, vol. 77, no. 1, pp. 81–112, Mar. 2007, doi: 10.3102/003465430298487."}, {"no": 62, "mode": "AIG", "kat": "AIG & Algoritma", "text": "R. Durstenfeld, \"Algorithm 235: Random permutation,\" Communications of the ACM, vol. 7, no. 7, p. 420, Jul. 1964, doi: 10.1145/364520.364540."}, {"no": 63, "mode": "SD", "kat": "Regulasi & Kurikulum SD", "text": "Kementerian Pendidikan Dasar dan Menengah RI, Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 13 Tahun 2025 tentang Perubahan atas Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, Berita Negara RI Tahun 2025 No. 503, Jul. 2025."}, {"no": 64, "mode": "SD", "kat": "Regulasi & Kurikulum SD", "text": "Badan Standar, Kurikulum, dan Asesmen Pendidikan (BSKAP), Kemendikdasmen RI, Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, Jul. 2025."}, {"no": 65, "mode": "PSY", "kat": "Metodologi AIG & Psikometri", "text": "N. L. Webb, <em>Depth-of-Knowledge Levels for Four Content Areas</em>. Madison, WI, USA: Wisconsin Center for Education Research (WCER), Univ. of Wisconsin&ndash;Madison, 2002."}, {"no": 66, "mode": "PSY", "kat": "Jurnal Internasional / Wiley", "text": "T. M. Haladyna and S. M. Downing, &ldquo;Construct-irrelevant variance in high-stakes testing,&rdquo; <em>Educational Measurement: Issues and Practice</em>, vol. 23, no. 1, pp. 17&ndash;27, 2004."}, {"no": 67, "mode": "HKI", "kat": "Standar Teknis W3C", "text": "World Wide Web Consortium (W3C), <em>Web Audio API Specification</em>. [Online]. Available: <a href='https://www.w3.org/TR/webaudio/' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://www.w3.org/TR/webaudio/</a>"}, {"no": 68, "mode": "PSY", "kat": "Jurnal Internasional / Cognitive Science", "text": "J. Sweller, &ldquo;Cognitive load during problem solving: Effects on learning,&rdquo; <em>Cognitive Science</em>, vol. 12, no. 2, pp. 257&ndash;285, 1988."}, {"no": 69, "mode": "PSY", "kat": "Jurnal Internasional / Cognitive Science", "text": "M. T. H. Chi, N. De Leeuw, M.-H. Chiu, and C. LaVancher, &ldquo;Eliciting self-explanations improves understanding,&rdquo; <em>Cognitive Science</em>, vol. 18, no. 3, pp. 439&ndash;477, 1994."}, {"no": 70, "mode": "PSY", "kat": "Jurnal Internasional / SAGE", "text": "V. J. Shute, &ldquo;Focus on formative feedback,&rdquo; <em>Review of Educational Research</em>, vol. 78, no. 1, pp. 153&ndash;189, 2008."}, {"no": 71, "mode": "PSY", "kat": "Jurnal Internasional / APA", "text": "N. J. Cepeda, H. Pashler, E. Vul, J. T. Wixted, and D. Rohrer, &ldquo;Distributed practice in verbal recall tasks: A review and quantitative synthesis,&rdquo; <em>Psychological Bulletin</em>, vol. 132, no. 3, pp. 354&ndash;380, 2006."}, {"no": 72, "mode": "PSY", "kat": "Sains Belajar & Kognitif", "text": "E. L. Bjork and R. A. Bjork, &ldquo;Making things hard on yourself, but in a good way: Creating desirable difficulties to enhance learning,&rdquo; in <em>Psychology and the Real World</em>. New York, NY, USA: Worth Publishers, 2011, pp. 56&ndash;64."}, {"no": 73, "mode": "PSY", "kat": "Sains Belajar & Kognitif", "text": "G. P&oacute;lya, <em>How to Solve It: A New Aspect of Mathematical Method</em>. Princeton, NJ, USA: Princeton University Press, 1945."}, {"no": 74, "mode": "HKI", "kat": "Standar UX & Aksesibilitas", "text": "J. Nielsen, <em>10 Usability Heuristics for User Interface Design</em>. Fremont, CA, USA: Nielsen Norman Group, 1994."}, {"no": 75, "mode": "HKI", "kat": "Standar Teknis W3C", "text": "World Wide Web Consortium (W3C), <em>Web Content Accessibility Guidelines (WCAG) 2.2</em>, 2023. [Online]. Available: <a href='https://www.w3.org/TR/WCAG22/' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://www.w3.org/TR/WCAG22/</a>"}, {"no": 76, "mode": "PSY", "kat": "Jurnal Internasional / APA", "text": "B. Butterfield and J. Metcalfe, &ldquo;Errors committed with high confidence are hypercorrected,&rdquo; <em>Journal of Experimental Psychology: Learning, Memory, and Cognition</em>, vol. 27, no. 6, pp. 1491&ndash;1494, 2001."}, {"no": 77, "mode": "PSY", "kat": "Jurnal Internasional / Elsevier", "text": "J. Dunlosky and K. A. Rawson, &ldquo;Overconfidence produces underachievement: Inaccurate self evaluations undermine students' learning and retention,&rdquo; <em>Learning and Instruction</em>, vol. 22, no. 4, pp. 271&ndash;280, 2012."}, {"no": 78, "mode": "PSY", "kat": "Jurnal Internasional / Pendidikan", "text": "M. A. Newman, &ldquo;An analysis of sixth-grade pupils' errors on written mathematical tasks,&rdquo; <em>Victorian Institute for Educational Research Bulletin</em>, vol. 39, pp. 31&ndash;43, 1977."}, {"no": 79, "mode": "PSY", "kat": "Jurnal Internasional / Psikometri", "text": "S. L. Wise and X. Kong, &ldquo;Response time effort: A new measure of examinee motivation in computer-based tests,&rdquo; <em>Applied Measurement in Education</em>, vol. 18, no. 2, pp. 163&ndash;183, 2005."}, {"no": 80, "mode": "PSY", "kat": "Sains Belajar & Kognitif", "text": "M. Zeidner, <em>Test Anxiety: The State of the Art</em>. New York, NY, USA: Plenum Press, 1998."}, {"no": 81, "mode": "PSY", "kat": "Jurnal Internasional / Kognitif", "text": "P. A. Wo&#378;niak and E. J. Gorzela&#324;czyk, &ldquo;Optimization of repetition spacing in the practice of learning,&rdquo; <em>Acta Neurobiologiae Experimentalis</em>, vol. 54, no. 1, pp. 59&ndash;62, 1994."}, {"no": 82, "mode": "PSY", "kat": "Jurnal Internasional / APA", "text": "P. M. Gollwitzer, &ldquo;Implementation intentions: Strong effects of simple plans,&rdquo; <em>American Psychologist</em>, vol. 54, no. 7, pp. 493&ndash;503, 1999."}, {"no": 83, "mode": "PSY", "kat": "Jurnal Internasional / APA", "text": "R. M. Ryan and E. L. Deci, &ldquo;Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being,&rdquo; <em>American Psychologist</em>, vol. 55, no. 1, pp. 68&ndash;78, 2000."}, {"no": 84, "mode": "PSY", "kat": "Sains Belajar & Kognitif", "text": "W. Kintsch, <em>Comprehension: A Paradigm for Cognition</em>. Cambridge, U.K.: Cambridge University Press, 1998."}, {"no": 85, "mode": "PSY", "kat": "Jurnal Internasional / Pendidikan", "text": "A. Renkl and R. K. Atkinson, &ldquo;Structuring the transition from example study to problem solving in cognitive skill acquisition: A cognitive load perspective,&rdquo; <em>Educational Psychologist</em>, vol. 38, no. 1, pp. 15&ndash;22, 2003."}, {"no": 86, "mode": "HKI", "kat": "Regulasi Hak Cipta RI", "text": "Republik Indonesia, <em>Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta</em> (Pasal 1 angka 1, Pasal 40 ayat 1 huruf s tentang perlindungan program komputer, dan Pasal 113 tentang ketentuan pidana). Jakarta, Indonesia, 2014."}, {"no": 87, "mode": "HKI", "kat": "Portal Resmi HKI", "text": "Direktorat Jenderal Kekayaan Intelektual (DJKI) Kemenkumham RI, <em>Panduan Resmi Pencatatan Ciptaan Program Komputer melalui e-HakCipta</em>. [Online]. Available: <a href='https://e-hakcipta.dgip.go.id' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://e-hakcipta.dgip.go.id</a>"}, {"no": 88, "mode": "HKI", "kat": "Lisensi Resmi Internasional", "text": "Creative Commons, <em>Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0) Official License</em>. [Online]. Available: <a href='https://creativecommons.org/licenses/by-nc-nd/4.0/' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://creativecommons.org/licenses/by-nc-nd/4.0/</a>"}, {"no": 89, "mode": "HKI", "kat": "Jurnal Internasional / ACM Scopus", "text": "B. Barak, O. Goldreich, R. Impagliazzo, S. Rudich, A. Sahai, S. Vadhan, and K. Yang, &ldquo;On the (im)possibility of obfuscating programs,&rdquo; <em>Journal of the ACM</em>, vol. 59, no. 2, Art. no. 6, pp. 1&ndash;48, 2012."}, {"no": 90, "mode": "HKI", "kat": "Buku Keamanan Perangkat Lunak", "text": "C. Collberg and J. Nagra, <em>Surreptitious Software: Obfuscation, Watermarking, and Tamperproofing for Software Protection</em>. Boston, MA, USA: Addison-Wesley Professional, 2009."}, {"no": 91, "mode": "HKI", "kat": "Standar Keamanan Web", "text": "OWASP Foundation, <em>OWASP Web Security Testing Guide (WSTG) &mdash; Client-Side Testing</em>. [Online]. Available: <a href='https://owasp.org/www-project-web-security-testing-guide/' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://owasp.org/www-project-web-security-testing-guide/</a>"}, {"no": 92, "mode": "HKI", "kat": "Standar Teknis W3C", "text": "W3C Speech API Community Group, <em>Web Speech API Specification</em> (landasan teknis fitur Text-to-Speech luring <code>window.speechSynthesis</code>). [Online]. Available: <a href='https://wicg.github.io/speech-api/' target='_blank' rel='noopener noreferrer' style='color:var(--primary);text-decoration:underline;word-break:break-all;'>https://wicg.github.io/speech-api/</a>"}];
const IEEE_REFERENCES_V13 = IEEE_REFERENCES_V12;

const SD_CLASS_META = {
  1: { kelas: 1, fase: "A", faseTitle: "Fase A (Kelas 1–2)", usia: "6–7 tahun", storageKey: "progress_sd_k1", maxOptions: 3, minFont: 20, color: "#ef4444", bg: "#fef2f2", desc: "Teks sangat singkat, ≥70% visual ceria, 3 pilihan (A–C) & tombol Dengarkan Soal." },
  2: { kelas: 2, fase: "A", faseTitle: "Fase A (Kelas 1–2)", usia: "7–8 tahun", storageKey: "progress_sd_k2", maxOptions: 3, minFont: 19, color: "#f97316", bg: "#fff7ed", desc: "Kalimat pendek, bilangan s.d. 100, perkalian awal, jam analog & audio TTS." },
  3: { kelas: 3, fase: "B", faseTitle: "Fase B (Kelas 3–4)", usia: "8–9 tahun", storageKey: "progress_sd_k3", maxOptions: 4, minFont: 17, color: "#ca8a04", bg: "#fefce8", desc: "Visual & teks seimbang, 4 pilihan (A–D), pecahan, keliling, IPAS & B. Inggris." },
  4: { kelas: 4, fase: "B", faseTitle: "Fase B (Kelas 3–4)", usia: "9–10 tahun", storageKey: "progress_sd_k4", maxOptions: 4, minFont: 17, color: "#16a34a", bg: "#f0fdf4", desc: "Pecahan senilai, luas bangun datar, fotosintesis, gaya & makna Pancasila." },
  5: { kelas: 5, fase: "C", faseTitle: "Fase C (Kelas 5–6)", usia: "10–11 tahun", storageKey: "progress_sd_k5", maxOptions: 4, minFont: 16, color: "#0284c7", bg: "#f0f9ff", desc: "Visual analitis, volume kubus/balok, sudut, skala, ekosistem & kotak Yuk Catat!" },
  6: { kelas: 6, fase: "C", faseTitle: "Fase C (Kelas 5–6)", usia: "11–12 tahun", storageKey: "progress_sd_k6", maxOptions: 4, minFont: 16, color: "#7c3aed", bg: "#f5f3ff", desc: "Bilangan bulat, persen, mean/median/modus, tata surya, listrik & persiapan SMP." }
};

const SD_SUBJECTS_BY_FASE = {
  A: ["Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "PJOK", "Seni Rupa", "Seni Musik", "Seni Tari", "Pendidikan Agama & Budi Pekerti"],
  B: ["Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPAS", "Bahasa Inggris", "PJOK", "Seni Rupa", "Seni Musik", "Seni Tari", "Pendidikan Agama & Budi Pekerti"],
  C: ["Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPAS", "Bahasa Inggris", "PJOK", "Seni Rupa", "Seni Musik", "Pendidikan Agama & Budi Pekerti"]
};

const SD_OFFICIAL_BOOKS = [
  {
    title: "📚 SIBI — Katalog Buku Teks Utama Jenjang SD/MI (Kelas I–VI)",
    desc: "Portal resmi Pusat Perbukuan Kemendikdasmen RI. Seluruh buku teks Kurikulum Merdeka dapat dibaca & diunduh gratis.",
    license: "Lisensi Edukasi Non-Komersial (Kemendikdasmen RI)",
    url: "https://buku.kemendikdasmen.go.id/"
  },
  {
    title: "📘 Buku Tematik Terpadu Kelas I: Tema 1 Diriku (Edisi Revisi)",
    desc: "Karya Y. Hendrifiana, P. Assagaf, & Lubna. Pusat Kurikulum dan Perbukuan, Kemendikdasmen RI.",
    license: "Buku Teks Resmi Pemerintah — Gratis",
    url: "https://buku.kemendikdasmen.go.id/katalog/Buku-Kelas-I-Tema-1-Diriku"
  },
  {
    title: "🏫 Materi Sumber Belajar Jenjang SD — Ruang Murid",
    desc: "Panduan resmi akses materi & modul interaktif jenjang Sekolah Dasar di Rumah Pendidikan Kemendikdasmen.",
    license: "Portal Resmi Pemerintah RI (Aug. 2026)",
    url: "https://pusatinformasi.rumahpendidikan.kemendikdasmen.go.id/hc/id/articles/52341557298201-Materi-Sumber-Belajar-Jenjang-Sekolah-Dasar-SD"
  },
  {
    title: "🗂️ Struktur Mata Pelajaran SD / Paket A (Fase A, B & C)",
    desc: "Acuan resmi pemetaan mata pelajaran wajib dan seni pada Ruang Murid Kemendikdasmen RI.",
    license: "Portal Resmi Pemerintah RI (Apr. 2026)",
    url: "https://pusatinformasi.rumahpendidikan.kemendikdasmen.go.id/hc/id/articles/57206217773209-Mengenal-Sumber-Belajar"
  }
];

/* --- HELPER TEXT-TO-SPEECH OFFLINE (UNIVERSAL: SD, STAN, SNBT) --- */
const AbbTTS = {
  rate: 0.95,
  speak(text, lang, customRate) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      if (typeof app !== "undefined" && app.showToast) app.showToast("⚠️ Browser ini belum mendukung Text-to-Speech offline.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const clean = String(text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (!clean) return;
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = lang || "id-ID";
      utter.rate = typeof customRate === "number" ? customRate : this.rate;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  },
  stop() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  },
  cycleRate() {
    const steps = [0.85, 0.95, 1.1, 1.25];
    const idx = steps.indexOf(this.rate);
    this.rate = steps[(idx + 1) % steps.length];
    document.querySelectorAll(".abb-tts-rate-lbl").forEach(el => {
      el.textContent = this.rate + "x";
    });
    if (typeof app !== "undefined" && app.showToast) app.showToast("🔊 Kecepatan suara: " + this.rate + "x");
  }
};

function speakSoalSD(text, lang) {
  AbbTTS.speak(text, lang || "id-ID", 0.9);
}

/* --- SNIPPET KOMPATIBILITAS PROMPT 3: KidsVisualEngineK1 --- */
const KidsVisualEngineK1 = {
  _rand: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
  _drawCircles(count, color, startX = 28, gap = 26, y = 45, crossCount = 0) {
    let out = "";
    for (let i = 0; i < count; i++) {
      const cx = startX + i * gap;
      const isCrossed = i >= count - crossCount;
      out += `<circle cx="${cx}" cy="${y}" r="10" fill="${color}" opacity="${isCrossed ? 0.4 : 1}"/>`;
      if (isCrossed) {
        out += `<line x1="${cx - 10}" y1="${y - 10}" x2="${cx + 10}" y2="${y + 10}" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`;
        out += `<line x1="${cx + 10}" y1="${y - 10}" x2="${cx - 10}" y2="${y + 10}" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`;
      }
    }
    return out;
  },
  _makeOptions(correct, min = 1, max = 10, count = 3) {
    const set = new Set([correct]);
    let guard = 0;
    while (set.size < count && guard < 80) {
      guard++;
      const d = correct + this._rand(-Math.max(2, count), Math.max(2, count));
      if (d >= min && d <= max) set.add(d);
    }
    let fallback = min;
    while (set.size < count) { set.add(fallback++); }
    const sorted = Array.from(set).sort((a, b) => a - b);
    const keys = ["A", "B", "C", "D"];
    return {
      options: sorted.map((val, idx) => ({ key: keys[idx], label: String(val) })),
      answerIndex: sorted.indexOf(correct)
    };
  },
  generateAdd() {
    const a = this._rand(1, 5), b = this._rand(1, 5), ans = a + b;
    const width = Math.max(260, (a + b) * 26 + 70);
    const plusX = 28 + a * 26 + 8;
    const svg = `<svg viewBox="0 0 ${width} 90" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;height:auto;background:#fefce8;border-radius:16px;">${this._drawCircles(a, "#f97316", 28, 26, 45)}<text x="${plusX}" y="53" font-size="24" font-weight="bold" text-anchor="middle" fill="#0f172a">+</text>${this._drawCircles(b, "#3b82f6", plusX + 26, 26, 45)}</svg>`;
    const { options, answerIndex } = this._makeOptions(ans, 2, 10, 3);
    return {
      id: "sd1-gen-add-" + Date.now() + "-" + this._rand(10, 99),
      mapel: "Matematika", tipe: "visual", topik: "Penjumlahan Acak (Offline)", isGenerated: true,
      question: `Ada ${a} bola oranye dan ${b} bola biru. Berapa jumlah semuanya?`,
      ttsText: `Ada ${a} bola oranye ditambah ${b} bola biru. Berapa jumlah semuanya?`,
      ttsLang: "id-ID", svg, options, answerIndex,
      tip: "Gabungkan lalu hitung semua bolanya dari kiri ke kanan.",
      catatanBuku: { kenapaBenar: `${a} bola oranye ditambah ${b} bola biru hasilnya ${ans} bola.`, ringkasan: `${a} + ${b} = ${ans}` }
    };
  },
  generateSub() {
    const total = this._rand(3, 9), take = this._rand(1, total - 1), ans = total - take;
    const width = Math.max(260, total * 28 + 40);
    const svg = `<svg viewBox="0 0 ${width} 90" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;height:auto;background:#eff6ff;border-radius:16px;">${this._drawCircles(total, "#22c55e", 28, 28, 45, take)}</svg>`;
    const { options, answerIndex } = this._makeOptions(ans, 1, 9, 3);
    return {
      id: "sd1-gen-sub-" + Date.now() + "-" + this._rand(10, 99),
      mapel: "Matematika", tipe: "visual", topik: "Pengurangan Acak (Offline)", isGenerated: true,
      question: `Ada ${total} bola hijau, lalu ${take} dicoret. Berapa sisanya?`,
      ttsText: `Ada ${total} bola hijau, lalu ${take} dicoret. Berapa sisa bola yang masih utuh?`,
      ttsLang: "id-ID", svg, options, answerIndex,
      tip: "Hitung bola hijau yang tidak dicoret merah.",
      catatanBuku: { kenapaBenar: `${total} bola dikurangi ${take} bola yang dicoret menyisakan ${ans} bola.`, ringkasan: `${total} - ${take} = ${ans}` }
    };
  }
};

/* --- GENERATOR PROSEDURAL LINTAS FASE: KidsVisualEngine (100% OFFLINE SVG) --- */
const KidsVisualEngine = {
  _rand: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
  _uid(k, tag) { return `sd${k}-gen-${tag}-${Date.now()}-${this._rand(100, 999)}`; },

  _drawCuteObj(kind, x, y) {
    if (kind === "apel") return `<g transform="translate(${x},${y})"><circle r="11" fill="#ef4444"/><rect x="-1.5" y="-16" width="3" height="6" fill="#78350f"/><path d="M0-11 Q3-18 8-16" stroke="#16a34a" stroke-width="2.5" fill="none"/></g>`;
    if (kind === "bintang") return `<polygon transform="translate(${x},${y}) scale(0.72)" points="0,-16 4,-5 16,-4 7,3 10,15 0,8 -10,15 -7,3 -16,-4 -4,-5" fill="#facc15" stroke="#ca8a04" stroke-width="1.8"/>`;
    if (kind === "ikan") return `<g transform="translate(${x},${y})"><ellipse rx="11" ry="7" fill="#0ea5e9"/><polygon points="-10,0 -17,-6 -17,6" fill="#0284c7"/><circle cx="5" cy="-2" r="1.6" fill="#fff"/></g>`;
    return `<g transform="translate(${x},${y})"><ellipse rx="9" ry="12" fill="#a855f7"/><line x1="0" y1="12" x2="0" y2="20" stroke="#64748b" stroke-width="1.5"/></g>`;
  },

  hitungBenda(kelas) {
    const kinds = [
      { id: "apel", nama: "apel merah", bg: "#f0fdf4" },
      { id: "bintang", nama: "bintang kuning", bg: "#fefce8" },
      { id: "ikan", nama: "ikan biru", bg: "#e0f2fe" },
      { id: "balon", nama: "balon ungu", bg: "#faf5ff" }
    ];
    const obj = kinds[this._rand(0, kinds.length - 1)];
    const n = kelas === 1 ? this._rand(3, 10) : this._rand(8, 18);
    const cols = Math.min(n, 6);
    const rows = Math.ceil(n / cols);
    const w = cols * 44 + 28, h = rows * 44 + 24;
    let items = "";
    for (let i = 0; i < n; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      items += this._drawCuteObj(obj.id, 36 + c * 44, 34 + r * 44);
    }
    const svg = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;background:${obj.bg};border-radius:16px;">${items}</svg>`;
    const mo = KidsVisualEngineK1._makeOptions(n, 1, 20, 3);
    return {
      id: this._uid(kelas, "cnt"), mapel: "Matematika", tipe: "visual", topik: "Hitung Benda Konkret (Offline)", isGenerated: true,
      question: `Ada berapa ${obj.nama} pada gambar?`,
      ttsText: `Ada berapa ${obj.nama} pada gambar? Yuk hitung satu per satu.`,
      ttsLang: "id-ID", svg, options: mo.options, answerIndex: mo.answerIndex,
      tip: "Hitung pelan-pelan per baris dari kiri ke kanan.",
      catatanBuku: { kenapaBenar: `Jika dihitung satu per satu, jumlahnya tepat ${n} ${obj.nama}.`, ringkasan: `Jumlah benda = ${n}.` }
    };
  },

  bandingkanJumlah(kelas) {
    const a = kelas === 1 ? this._rand(1, 7) : this._rand(4, 10);
    const b = kelas === 1 ? this._rand(1, 7) : this._rand(4, 10);
    const sym = a > b ? ">" : (a < b ? "<" : "=");
    const labelMap = { ">": "Lebih banyak (>)", "<": "Lebih sedikit (<)", "=": "Sama dengan (=)" };
    let left = "", right = "";
    for (let i = 0; i < a; i++) left += `<circle cx="${24 + (i % 4) * 22}" cy="${30 + Math.floor(i / 4) * 24}" r="8" fill="#ef4444"/>`;
    for (let i = 0; i < b; i++) right += `<circle cx="${178 + (i % 4) * 22}" cy="${30 + Math.floor(i / 4) * 24}" r="8" fill="#2563eb"/>`;
    const svg = `<svg viewBox="0 0 280 96" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:350px;height:auto;background:#f8fafc;border-radius:16px;border:2px solid #e2e8f0;"><rect x="8" y="10" width="104" height="76" rx="10" fill="#fef2f2"/>${left}<text x="140" y="56" font-size="28" font-weight="bold" text-anchor="middle" fill="#0f172a">?</text><rect x="168" y="10" width="104" height="76" rx="10" fill="#eff6ff"/>${right}</svg>`;
    const opts = [
      { key: "A", label: "Lebih banyak (>)" },
      { key: "B", label: "Lebih sedikit (<)" },
      { key: "C", label: "Sama dengan (=)" }
    ];
    return {
      id: this._uid(kelas, "cmp"), mapel: "Matematika", tipe: "visual", topik: "Bandingkan Jumlah (Offline)", isGenerated: true,
      question: `Jumlah titik merah (kiri) ______ dari titik biru (kanan).`,
      ttsText: `Bandingkan titik merah di sebelah kiri dengan titik biru di sebelah kanan. Lebih banyak, lebih sedikit, atau sama dengan?`,
      ttsLang: "id-ID", svg, options: opts, answerIndex: sym === ">" ? 0 : (sym === "<" ? 1 : 2),
      tip: `Hitung dulu kiri (${a}), lalu kanan (${b}).`,
      catatanBuku: { kenapaBenar: `Di kiri ada ${a} dan di kanan ada ${b}, maka ${a} ${sym} ${b} (${labelMap[sym]}).`, ringkasan: `${a} ${sym} ${b}` }
    };
  },

  polaBentukWarna(kelas) {
    const shapes = [
      { name: "Lingkaran Merah", draw: (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#ef4444"/>`, icon: `<svg viewBox="0 0 36 36" width="30" height="30" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="18" r="14" fill="#ef4444"/></svg>` },
      { name: "Kotak Biru", draw: (x, y) => `<rect x="${x-16}" y="${y-16}" width="32" height="32" rx="5" fill="#2563eb"/>`, icon: `<svg viewBox="0 0 36 36" width="30" height="30" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="28" height="28" rx="4" fill="#2563eb"/></svg>` },
      { name: "Segitiga Hijau", draw: (x, y) => `<polygon points="${x},${y-16} ${x+16},${y+15} ${x-16},${y+15}" fill="#16a34a"/>`, icon: `<svg viewBox="0 0 36 36" width="30" height="30" xmlns="http://www.w3.org/2000/svg"><polygon points="18,4 32,32 4,32" fill="#16a34a"/></svg>` }
    ];
    const s0 = this._rand(0, 2);
    const s1 = (s0 + 1) % 3;
    const s2 = (s0 + 2) % 3;
    const seq = kelas === 1 ? [s0, s1, s0, s1] : [s0, s1, s2, s0];
    const ansIdxShape = kelas === 1 ? s0 : s1;
    let body = "";
    seq.forEach((si, idx) => { body += shapes[si].draw(36 + idx * 52, 40); });
    body += `<text x="248" y="51" font-size="34" font-weight="bold" text-anchor="middle" fill="#475569">?</text>`;
    const svg = `<svg viewBox="0 0 280 80" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:350px;height:auto;background:#f8fafc;border-radius:16px;border:2px dashed #cbd5e1;">${body}</svg>`;
    const keys = ["A", "B", "C"];
    return {
      id: this._uid(kelas, "pat"), mapel: "Matematika", tipe: "visual", topik: "Pola Bentuk & Warna (Offline)", isGenerated: true,
      question: "Bentuk apa yang tepat mengisi tanda tanya (?)?",
      ttsText: "Perhatikan urutan bentuk dan warnanya. Bentuk apa yang selanjutnya?",
      ttsLang: "id-ID", svg,
      options: shapes.map((sh, i) => ({ key: keys[i], label: sh.name, optionSvg: sh.icon })),
      answerIndex: ansIdxShape,
      tip: kelas === 1 ? "Polanya bergantian A - B - A - B." : "Polanya berulang 3 bentuk: A - B - C - A - ...",
      catatanBuku: { kenapaBenar: `Setelah ${shapes[seq[3]].name}, urutan pola berikutnya adalah ${shapes[ansIdxShape].name}.`, ringkasan: `Jawaban: ${shapes[ansIdxShape].name}.` }
    };
  },

  jamAnalog(kelas) {
    const hour = this._rand(1, 12);
    const half = kelas === 2 && this._rand(0, 1) === 1;
    const minAngle = half ? 180 : 0;
    const hrAngle = (hour % 12) * 30 + (half ? 15 : 0);
    const rad = d => (d - 90) * Math.PI / 180;
    const hx = 60 + 24 * Math.cos(rad(hrAngle)), hy = 60 + 24 * Math.sin(rad(hrAngle));
    const mx = 60 + 34 * Math.cos(rad(minAngle)), my = 60 + 34 * Math.sin(rad(minAngle));
    const fmt = (h, hf) => `Pukul ${String(h).padStart(2, "0")}.${hf ? "30" : "00"}`;
    const correct = fmt(hour, half);
    const svg = `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" style="width:140px;height:140px;background:#fefce8;border-radius:18px;"><circle cx="60" cy="60" r="48" fill="#fff" stroke="#0f172a" stroke-width="3.5"/><text x="60" y="25" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">12</text><text x="97" y="64" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">3</text><text x="60" y="102" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">6</text><text x="23" y="64" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">9</text><line x1="60" y1="60" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/><line x1="60" y1="60" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#0f172a"/></svg>`;
    const d1 = fmt((hour % 12) + 1, half);
    const d2 = fmt(hour, !half);
    const arr = [correct, d1, d2].sort();
    const keys = ["A", "B", "C"];
    return {
      id: this._uid(kelas, "clk"), mapel: "Matematika", tipe: "visual", topik: "Jam Analog (Offline)", isGenerated: true,
      question: "Jam dinding ini menunjukkan pukul berapa?",
      ttsText: "Lihat jarum pendek merah dan jarum panjang biru. Jam ini menunjukkan pukul berapa?",
      ttsLang: "id-ID", svg,
      options: arr.map((l, i) => ({ key: keys[i], label: l })),
      answerIndex: arr.indexOf(correct),
      tip: half ? "Jarum panjang di angka 6 artinya lewat 30 menit (setengah)." : "Jarum panjang di angka 12 artinya jam tepat (.00).",
      catatanBuku: { kenapaBenar: `Jarum pendek menunjuk jam ${hour} dan jarum panjang di angka ${half ? "6 (.30)" : "12 (.00)"}.`, ringkasan: correct }
    };
  },

  pecahanVisual(kelas) {
    const den = kelas === 3 ? [2, 3, 4, 6][this._rand(0, 3)] : [4, 5, 6, 8][this._rand(0, 3)];
    const num = this._rand(1, den - 1);
    const cellW = Math.floor(220 / den);
    let rects = "";
    for (let i = 0; i < den; i++) {
      rects += `<rect x="${20 + i * cellW}" y="22" width="${cellW}" height="44" fill="${i < num ? "#f97316" : "#ffedd5"}" stroke="#9a3412" stroke-width="2.5"/>`;
    }
    const svg = `<svg viewBox="0 0 ${den * cellW + 40} 88" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;background:#fff7ed;border-radius:16px;">${rects}</svg>`;
    const correct = `${num}/${den}`;
    const set = new Set([correct, `${den - num}/${den}`, `${num}/${den + 1}`, `${Math.min(den, num + 1)}/${den}`, `${den}/${num}`]);
    const list = Array.from(set).slice(0, 4).sort();
    const keys = ["A", "B", "C", "D"];
    return {
      id: this._uid(kelas, "frc"), mapel: "Matematika", tipe: "visual", topik: "Pecahan Visual (Offline)", isGenerated: true,
      question: "Berapa nilai pecahan bagian cokelat yang berwarna oranye?",
      ttsText: "Hitung bagian yang berwarna oranye lalu bandingkan dengan seluruh potongan.",
      ttsLang: "id-ID", svg,
      options: list.map((l, i) => ({ key: keys[i], label: l })),
      answerIndex: list.indexOf(correct),
      tip: "Pembilang (atas) = kotak berwarna oranye. Penyebut (bawah) = semua kotak.",
      catatanBuku: { kenapaBenar: `Ada ${num} kotak berwarna oranye dari total ${den} kotak sama besar.`, ringkasan: `Pecahan = ${correct}` }
    };
  },

  gridPerkalian(kelas) {
    const rows = this._rand(2, kelas === 3 ? 5 : 6);
    const cols = this._rand(2, kelas === 3 ? 6 : 8);
    const ans = rows * cols;
    const sz = 24;
    let cells = "";
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        cells += `<rect x="${16 + c * sz}" y="${16 + r * sz}" width="${sz - 3}" height="${sz - 3}" rx="4" fill="#3b82f6"/>`;
      }
    }
    const svg = `<svg viewBox="0 0 ${cols * sz + 30} ${rows * sz + 30}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;height:auto;background:#eff6ff;border-radius:14px;">${cells}</svg>`;
    const mo = KidsVisualEngineK1._makeOptions(ans, 4, 64, 4);
    return {
      id: this._uid(kelas, "arr"), mapel: "Matematika", tipe: "visual", topik: "Grid Perkalian / Array Model (Offline)", isGenerated: true,
      question: `Ada ${rows} baris dan ${cols} kolom kotak biru. Berapa seluruh kotaknya (${rows} × ${cols})?`,
      ttsText: `Ada ${rows} baris dan ${cols} kolom kotak biru. Berapa hasil ${rows} dikali ${cols}?`,
      ttsLang: "id-ID", svg, options: mo.options, answerIndex: mo.answerIndex,
      tip: `Jumlahkan ${cols} sebanyak ${rows} kali!`,
      catatanBuku: { kenapaBenar: `${rows} baris × ${cols} kolom = ${ans} kotak.`, ringkasan: `${rows} × ${cols} = ${ans}` }
    };
  },

  kelilingLuasGrid(kelas) {
    const p = this._rand(3, 8), l = this._rand(2, 6);
    const askArea = kelas === 4 && this._rand(0, 1) === 1;
    const ans = askArea ? p * l : 2 * (p + l);
    const sz = 24;
    let grid = "";
    for (let r = 0; r < l; r++) {
      for (let c = 0; c < p; c++) {
        grid += `<rect x="${20 + c * sz}" y="${24 + r * sz}" width="${sz}" height="${sz}" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>`;
      }
    }
    const w = p * sz + 64, h = l * sz + 44;
    const svg = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:310px;height:auto;background:#f0fdf4;border-radius:14px;">${grid}<text x="${20 + (p * sz) / 2}" y="17" font-size="12" font-weight="bold" text-anchor="middle" fill="#14532d">${p} satuan</text><text x="${28 + p * sz}" y="${28 + (l * sz) / 2}" font-size="12" font-weight="bold" fill="#14532d">${l}</text></svg>`;
    const mo = KidsVisualEngineK1._makeOptions(ans, 6, 60, 4);
    const unit = askArea ? "persegi satuan" : "satuan";
    return {
      id: this._uid(kelas, "grd"), mapel: "Matematika", tipe: "visual", topik: askArea ? "Luas Berpetak (Offline)" : "Keliling Berpetak (Offline)", isGenerated: true,
      question: askArea ? `Berapa LUAS persegi panjang (${p} × ${l}) di atas?` : `Berapa KELILING persegi panjang (${p} dan ${l}) di atas?`,
      ttsLang: "id-ID", svg,
      options: mo.options.map(o => ({ key: o.key, label: `${o.label} ${unit}` })),
      answerIndex: mo.answerIndex,
      tip: askArea ? "Luas = panjang × lebar (hitung semua kotak hijau)." : "Keliling = 2 × (panjang + lebar).",
      catatanBuku: { kenapaBenar: askArea ? `L = ${p} × ${l} = ${ans} ${unit}.` : `K = 2 × (${p} + ${l}) = ${ans} ${unit}.`, ringkasan: askArea ? `L = p × l = ${ans}` : `K = 2(p + l) = ${ans}` }
    };
  },

  diagramBatang(kelas) {
    const labels = ["Apel", "Jeruk", "Mangga", "Pisang"];
    const vals = labels.map(() => this._rand(2, 10));
    const maxV = Math.max(...vals);
    const uniqCheck = vals.indexOf(maxV);
    vals[uniqCheck] = maxV + 2; // pastikan pemenang tunggal
    const colors = ["#ef4444", "#f97316", "#22c55e", "#eab308"];
    let bars = `<line x1="28" y1="108" x2="262" y2="108" stroke="#334155" stroke-width="2"/>`;
    vals.forEach((v, i) => {
      const bh = v * 7;
      const x = 44 + i * 54, y = 108 - bh;
      bars += `<rect x="${x}" y="${y}" width="34" height="${bh}" rx="4" fill="${colors[i]}"/><text x="${x + 17}" y="${y - 4}" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">${v}</text><text x="${x + 17}" y="122" font-size="10" font-weight="bold" text-anchor="middle" fill="#334155">${labels[i]}</text>`;
    });
    const svg = `<svg viewBox="0 0 280 132" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;background:#f8fafc;border-radius:14px;">${bars}</svg>`;
    const keys = ["A", "B", "C", "D"];
    return {
      id: this._uid(kelas, "bar"), mapel: "Matematika", tipe: "visual", topik: "Diagram Batang (Offline)", isGenerated: true,
      question: "Berdasarkan diagram batang buah favorit siswa, buah mana yang PALING BANYAK disukai?",
      ttsLang: "id-ID", svg,
      options: labels.map((l, i) => ({ key: keys[i], label: l })),
      answerIndex: uniqCheck,
      tip: "Cari batang yang paling tinggi dan angkanya paling besar.",
      catatanBuku: { kenapaBenar: `${labels[uniqCheck]} memiliki batang tertinggi yaitu ${vals[uniqCheck]} siswa.`, ringkasan: `Modus (terbanyak) = ${labels[uniqCheck]} (${vals[uniqCheck]}).` }
    };
  },

  bangunRuang(kelas) {
    const isCube = this._rand(0, 1) === 0;
    const p = this._rand(3, 9), l = isCube ? p : this._rand(2, 6), t = isCube ? p : this._rand(2, 6);
    const ans = p * l * t;
    const svg = `<svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:260px;height:auto;background:#eff6ff;border-radius:14px;"><polygon points="44,42 128,42 160,22 76,22" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/><rect x="44" y="42" width="84" height="50" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.2"/><polygon points="128,42 160,22 160,72 128,92" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2"/><text x="86" y="109" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e3a8a">p=${p} cm</text><text x="184" y="52" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e3a8a">t=${t}</text><text x="158" y="92" font-size="11" font-weight="bold" text-anchor="middle" fill="#1e3a8a">l=${l}</text></svg>`;
    const mo = KidsVisualEngineK1._makeOptions(ans, 8, 800, 4);
    return {
      id: this._uid(kelas, "vol"), mapel: "Matematika", tipe: "visual", topik: isCube ? "Volume Kubus (Offline)" : "Volume Balok (Offline)", isGenerated: true,
      question: isCube ? `Berapa volume kubus dengan panjang rusuk ${p} cm?` : `Berapa volume balok berukuran ${p} cm × ${l} cm × ${t} cm?`,
      ttsLang: "id-ID", svg,
      options: mo.options.map(o => ({ key: o.key, label: `${o.label} cm³` })),
      answerIndex: mo.answerIndex,
      tip: isCube ? "Volume kubus = s × s × s." : "Volume balok = p × l × t.",
      catatanBuku: { kenapaBenar: `V = ${p} × ${l} × ${t} = ${ans} cm³.`, ringkasan: `Volume = ${ans} cm³.` }
    };
  },

  sudutBusur(kelas) {
    const types = [
      { deg: this._rand(25, 75), name: "Sudut Lancip (< 90°)" },
      { deg: 90, name: "Sudut Siku-Siku (90°)" },
      { deg: this._rand(105, 160), name: "Sudut Tumpul (90°–180°)" },
      { deg: 180, name: "Sudut Pelurus (180°)" }
    ];
    const pick = this._rand(0, 3);
    const deg = types[pick].deg;
    const rad = deg * Math.PI / 180;
    const x2 = 110 + 70 * Math.cos(rad), y2 = 90 - 70 * Math.sin(rad);
    const svg = `<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:260px;height:auto;background:#fdf4ff;border-radius:14px;"><line x1="110" y1="90" x2="180" y2="90" stroke="#7e22ce" stroke-width="4" stroke-linecap="round"/><line x1="110" y1="90" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#db2777" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="90" r="4.5" fill="#0f172a"/><text x="110" y="24" font-size="14" font-weight="bold" text-anchor="middle" fill="#6b21a8">${deg}°</text></svg>`;
    const keys = ["A", "B", "C", "D"];
    return {
      id: this._uid(kelas, "ang"), mapel: "Matematika", tipe: "visual", topik: "Jenis Sudut (Offline)", isGenerated: true,
      question: `Sudut sebesar ${deg}° pada gambar termasuk jenis sudut apa?`,
      ttsLang: "id-ID", svg,
      options: types.map((t, i) => ({ key: keys[i], label: t.name })),
      answerIndex: pick,
      tip: "Lancip < 90° | Siku-siku = 90° | Tumpul antara 90° dan 180° | Pelurus = 180°.",
      catatanBuku: { kenapaBenar: `Besar sudut adalah ${deg}°, sehingga termasuk ${types[pick].name}.`, ringkasan: `${deg}° = ${types[pick].name}.` }
    };
  },

  garisBilanganBulat(kelas) {
    const start = this._rand(-5, 3);
    const step = this._rand(2, 6);
    const isAdd = this._rand(0, 1) === 1;
    const end = isAdd ? start + step : start - step;
    const minX = Math.min(start, end, -5), maxX = Math.max(start, end, 5);
    const span = maxX - minX;
    const mapX = v => 22 + ((v - minX) / span) * 256;
    let ticks = `<line x1="16" y1="50" x2="284" y2="50" stroke="#0f172a" stroke-width="2.5"/>`;
    for (let v = minX; v <= maxX; v++) {
      const x = mapX(v);
      ticks += `<line x1="${x.toFixed(1)}" y1="45" x2="${x.toFixed(1)}" y2="55" stroke="#475569" stroke-width="1.5"/><text x="${x.toFixed(1)}" y="68" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#334155">${v}</text>`;
    }
    const sx = mapX(start), ex = mapX(end), mx = (sx + ex) / 2;
    const col = isAdd ? "#16a34a" : "#dc2626";
    const svg = `<svg viewBox="0 0 300 80" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;height:auto;background:#f0f9ff;border-radius:14px;">${ticks}<circle cx="${sx.toFixed(1)}" cy="50" r="5" fill="#2563eb"/><path d="M${sx.toFixed(1)} 44 Q${mx.toFixed(1)} 6 ${ex.toFixed(1)} 44" stroke="${col}" stroke-width="3" fill="none"/><text x="${mx.toFixed(1)}" y="20" font-size="11.5" font-weight="bold" text-anchor="middle" fill="${col}">${isAdd ? "+" + step : "-" + step}</text><circle cx="${ex.toFixed(1)}" cy="50" r="5" fill="${col}"/></svg>`;
    const mo = KidsVisualEngineK1._makeOptions(end, end - 5, end + 5, 4);
    const expr = `${start} ${isAdd ? "+" : "-"} ${step}`;
    return {
      id: this._uid(kelas, "int"), mapel: "Matematika", tipe: "visual", topik: "Garis Bilangan Bulat (Offline)", isGenerated: true,
      question: `Lihat lompatan pada garis bilangan: berapakah hasil dari ${expr}?`,
      ttsLang: "id-ID", svg, options: mo.options, answerIndex: mo.answerIndex,
      tip: isAdd ? "Tambah (+) berarti melompat ke KANAN." : "Kurang (-) berarti melompat ke KIRI.",
      catatanBuku: { kenapaBenar: `Mulai dari ${start}, geser ${step} langkah ke ${isAdd ? "kanan" : "kiri"}, tiba di ${end}.`, ringkasan: `${expr} = ${end}` }
    };
  },

  diagramGarisPersen(kelas) {
    const vals = [this._rand(2, 5) * 10, this._rand(3, 6) * 10, this._rand(5, 8) * 10, this._rand(6, 9) * 10];
    const diff = vals[3] - vals[0];
    const days = ["Sen", "Sel", "Rab", "Kam"];
    const pts = vals.map((v, i) => `${48 + i * 68},${108 - v * 0.9}`).join(" ");
    let dots = "";
    vals.forEach((v, i) => {
      const x = 48 + i * 68, y = 108 - v * 0.9;
      dots += `<circle cx="${x}" cy="${y}" r="5" fill="#0284c7"/><text x="${x}" y="${y - 8}" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">${v}</text><text x="${x}" y="122" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#334155">${days[i]}</text>`;
    });
    const svg = `<svg viewBox="0 0 290 132" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:350px;height:auto;background:#f8fafc;border-radius:14px;"><line x1="26" y1="108" x2="270" y2="108" stroke="#334155" stroke-width="2"/><polyline points="${pts}" fill="none" stroke="#0284c7" stroke-width="3"/>${dots}</svg>`;
    const mo = KidsVisualEngineK1._makeOptions(diff, -40, 90, 4);
    return {
      id: this._uid(kelas, "lin"), mapel: "Matematika", tipe: "visual", topik: "Diagram Garis (Offline)", isGenerated: true,
      question: "Berapa selisih kenaikan data dari hari Senin ke hari Kamis?",
      ttsLang: "id-ID", svg, options: mo.options, answerIndex: mo.answerIndex,
      tip: `Kurangkan nilai Kamis (${vals[3]}) dengan nilai Senin (${vals[0]}).`,
      catatanBuku: { kenapaBenar: `Nilai Kamis = ${vals[3]}, nilai Senin = ${vals[0]}. Selisih = ${vals[3]} - ${vals[0]} = ${diff}.`, ringkasan: `${vals[3]} - ${vals[0]} = ${diff}` }
    };
  },

  generateForClass(kelas, count = 3) {
    const k = Number(kelas);
    let gens = [];
    if (k === 1) {
      gens = [() => KidsVisualEngineK1.generateAdd(), () => KidsVisualEngineK1.generateSub(), () => this.hitungBenda(1), () => this.bandingkanJumlah(1), () => this.polaBentukWarna(1), () => this.jamAnalog(1)];
    } else if (k === 2) {
      gens = [() => this.hitungBenda(2), () => this.bandingkanJumlah(2), () => this.polaBentukWarna(2), () => this.jamAnalog(2), () => KidsVisualEngineK1.generateAdd(), () => KidsVisualEngineK1.generateSub()];
    } else if (k === 3 || k === 4) {
      gens = [() => this.pecahanVisual(k), () => this.gridPerkalian(k), () => this.kelilingLuasGrid(k), () => this.diagramBatang(k)];
    } else {
      gens = [() => this.bangunRuang(k), () => this.sudutBusur(k), () => this.garisBilanganBulat(k), () => this.diagramGarisPersen(k)];
    }
    const out = [];
    const offset = this._rand(0, gens.length - 1);
    for (let i = 0; i < count; i++) out.push(gens[(offset + i) % gens.length]());
    return out;
  }
};

/* --- INTEGRASI UTAMA v12 KE OBJEK app (NON-DESTRUKTIF) --- */
(function applyV12ShieldPatch() {
  if (typeof app === "undefined") return;

  // Replace VERIFIED_REFERENCES in-place with 78 deduplicated IEEE references
  if (typeof VERIFIED_REFERENCES !== "undefined" && Array.isArray(VERIFIED_REFERENCES)) {
    VERIFIED_REFERENCES.length = 0;
    IEEE_REFERENCES_V12.forEach(r => VERIFIED_REFERENCES.push(r));
  }

  // Isolated runtime session generated pools per SD class (never leaked across classes)
  const sdGeneratedPools = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };

  function defaultSdProgress() {
    return { answers: {}, correctMap: {}, stars: 0, streak: 0, bookmarks: [], mistakes: [], index: 0, lksDone: {} };
  }
  function loadSdProgress(k) {
    const meta = SD_CLASS_META[k];
    if (!meta) return defaultSdProgress();
    try {
      const parsed = JSON.parse(localStorage.getItem(meta.storageKey) || "null");
      if (parsed && typeof parsed === "object") {
        return Object.assign(defaultSdProgress(), parsed);
      }
    } catch (_) {}
    return defaultSdProgress();
  }
  function saveSdProgress(k, data) {
    const meta = SD_CLASS_META[k];
    if (!meta) return;
    try { localStorage.setItem(meta.storageKey, JSON.stringify(data)); } catch (_) {}
  }
  function getSdClassPool(k) {
    const base = SD_DATA["kelas" + k] || [];
    const extra = sdGeneratedPools[k] || [];
    return base.concat(extra);
  }
  function safeSvg(svgStr) {
    if (!svgStr) return "";
    if (typeof VisualQuestionEngine !== "undefined" && VisualQuestionEngine.sanitizeSvg) {
      return VisualQuestionEngine.sanitizeSvg(svgStr);
    }
    return String(svgStr).replace(/<script[\s\S]*?<\/script>/gi, "");
  }
  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function stripHtml(s) {
    const d = document.createElement("div");
    d.innerHTML = String(s || "");
    return (d.textContent || d.innerText || "").replace(/\s+/g, " ").trim();
  }

  const _v11Init = app.init.bind(app);
  const _v11GoHome = app.goHome.bind(app);
  const _v11SelectMode = app.selectMode.bind(app);
  const _v11SwitchTab = app.switchTab.bind(app);
  const _v11OpenGlobalTab = app.openGlobalTab.bind(app);
  const _v11UpdateHomeCards = app.updateHomeCards.bind(app);
  const _v11ApplyStudyFilters = app.applyStudyFilters.bind(app);
  const _v11RenderStudyQuestion = app.renderStudyQuestion.bind(app);
  const _v11AnswerStudy = app.answerStudy ? app.answerStudy.bind(app) : null;
  const _v11ImportFullBackup = app.importFullBackup.bind(app);

  Object.assign(app, {
    sdActiveClass: null,
    sdActiveMapel: "ALL",
    sdActiveActivity: "ALL",
    sdShowTip: {},
    studyActivityFilter: "ALL",
    activeRefFilter: "ALL",
    studySessionStars: 0,
    studySessionStreak: 0,

    init() {
      _v11Init();
      this.renderSdOfficialBooks("sdOfficialBooksPicker");
      this.updateSdHomeSummary();
      this.renderReferences("ALL");
    },

    updateBreadcrumb(items) {
      const bc = document.getElementById("globalBreadcrumb");
      if (!bc) return;
      if (!items || !items.length) {
        bc.classList.remove("show");
        bc.innerHTML = "";
        return;
      }
      bc.classList.add("show");
      bc.innerHTML = items.map((it, idx) => {
        const isLast = idx === items.length - 1;
        const sep = idx > 0 ? ' <span aria-hidden="true">&rsaquo;</span> ' : "";
        if (isLast || !it.action) return sep + '<span class="v12-bc-current">' + it.label + '</span>';
        return sep + '<button type="button" class="v12-bc-link" onclick="' + it.action + '">' + it.label + '</button>';
      }).join("");
    },

    goHome() {
      AbbTTS.stop();
      this.sdActiveClass = null;
      _v11GoHome();
      this.updateBreadcrumb([]);
      this.updateSdHomeSummary();
    },

    openGlobalTab(tabId, refSubFilter) {
      AbbTTS.stop();
      _v11OpenGlobalTab(tabId);
      if (tabId === "referensi" && refSubFilter) this.renderReferences(refSubFilter);
      const tabLabel = tabId === "referensi" ? "📖 Daftar Pustaka IEEE (360)" : "⚙️ Pengaturan & Profil";
      this.updateBreadcrumb([
        { label: "🏠 Beranda", action: "app.goHome()" },
        { label: tabLabel }
      ]);
    },

    selectMode(mode, initialTab = "belajar") {
      AbbTTS.stop();
      if (mode === "SD") {
        this.openSdMode();
        return;
      }
      this.sdActiveClass = null;
      this.studyActivityFilter = "ALL";
      _v11SelectMode(mode, initialTab);
      this.renderStudySubtesPills();
      this.syncStudyActivityPills();
      this.updateStudyStreakBadge();
    },

    switchTab(tabId) {
      AbbTTS.stop();
      const kedSchool = (typeof window !== "undefined" && window.getKedinasanSchoolByModeKey && this.activeMode !== "STAN")
        ? window.getKedinasanSchoolByModeKey(this.activeMode)
        : null;
      if (tabId === "materi" && kedSchool && typeof window !== "undefined" && window.AbbKedinasanUI) {
        window.AbbKedinasanUI.open(kedSchool.slug, "materi");
        return;
      }
      _v11SwitchTab(tabId);
      if (tabId === "referensi") {
        const refFilter = kedSchool ? "KEDINASAN" : (this.activeRefFilter || "ALL");
        this.renderReferences(refFilter);
      }
      if (tabId === "pengaturan") this.renderSdSettingsStorage();
      const tabNames = {
        belajar: "💡 Mode Belajar",
        materi: "📚 Perpustakaan Materi & LKS",
        tryout: "⏱️ Mode Try-Out",
        analitik: "📊 Analitik & Buku Salah",
        referensi: "📖 Daftar Pustaka IEEE (596)",
        pengaturan: "⚙️ Pengaturan & Profil"
      };
      const modeLbl = kedSchool
        ? `${kedSchool.icon} ${kedSchool.modeTitle}`
        : this.activeMode === "SNBT"
          ? "🎓 Mode UTBK-SNBT"
          : this.activeMode === "CPNS"
            ? "🛡️ Mode SSCASN CPNS"
            : this.activeMode === "PPPK"
              ? "🤝 Mode SSCASN PPPK"
              : "🏛️ Mode SPMB PKN STAN";
      const backBtn = document.getElementById("wsBackToDashBtn");
      if (backBtn) {
        const showDash = (this.activeMode === "CPNS" || this.activeMode === "STAN" || !!kedSchool);
        backBtn.style.display = showDash ? "inline-flex" : "none";
        backBtn.textContent = kedSchool
          ? `← Dashboard ${kedSchool.shortName}`
          : this.activeMode === "CPNS"
            ? "← Dashboard CPNS"
            : "← Dashboard PKN STAN";
      }
      this.updateBreadcrumb([
        { label: "🏠 Beranda", action: "app.goHome()" },
        { label: modeLbl, action: "app.returnToActiveDashboard()" },
        { label: tabNames[tabId] || tabId }
      ]);
    },

    /* --- ADAPTASI FITUR MODE SD KE PKN STAN & UTBK-SNBT --- */
    renderStudySubtesPills() {
      const wrap = document.getElementById("studySubtesPills");
      const sel = document.getElementById("studySubtes");
      if (!wrap || !sel) return;
      const cur = sel.value || "ALL";
      wrap.innerHTML = Array.from(sel.options).map(opt => {
        const shortLbl = opt.value === "ALL" ? "Semua Subtes" : opt.value;
        return `<button type="button" class="v12-pill ${opt.value === cur ? "active" : ""}" onclick="app.pickStudySubtesPill('${opt.value}')" title="${escHtml(opt.textContent)}">${escHtml(shortLbl)}</button>`;
      }).join("");
    },

    pickStudySubtesPill(val) {
      const sel = document.getElementById("studySubtes");
      if (sel) sel.value = val;
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();
      this.applyStudyFilters();
    },

    setStudyActivityFilter(act) {
      this.studyActivityFilter = act || "ALL";
      this.syncStudyActivityPills();
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();
      this.applyStudyFilters();
    },

    syncStudyActivityPills() {
      document.querySelectorAll("#studyActivityPills .v12-pill-act").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-act") === this.studyActivityFilter);
      });
    },

    updateStudyStreakBadge() {
      const el = document.getElementById("studySessionStreak");
      if (el) el.textContent = `⭐ ${this.studySessionStars} Bintang • 🔥 Streak ${this.studySessionStreak}`;
    },

    applyStudyFilters(keepSavedIdx) {
      _v11ApplyStudyFilters(keepSavedIdx);
      this.renderStudySubtesPills();
      const act = this.studyActivityFilter || "ALL";
      if (act !== "ALL" && Array.isArray(this.studyFiltered)) {
        this.studyFiltered = this.studyFiltered.filter(q => {
          const hasSvg = Boolean(q.svg || q.visualSvg);
          if (act === "VISUAL") return hasSvg;
          if (act === "TEXT") return !hasSvg;
          if (act === "HOTS") return String(q.kesulitan || "").toLowerCase().includes("sulit");
          if (act === "ARCHIVE") return Boolean(q.isArchive);
          return true;
        });
        const prog = this.getCurrentProgress();
        if (prog.index >= this.studyFiltered.length) prog.index = 0;
        this.updateStudyProgressUI();
        this.renderStudyQuestion();
      }
    },

    renderStudyQuestion() {
      _v11RenderStudyQuestion();
      const prog = this.getCurrentProgress();
      const q = (this.studyFiltered && this.studyFiltered[prog.index]) ? this.studyFiltered[prog.index] : null;
      const container = document.getElementById("studyContainer");
      if (!q || !container) return;
      if (container.querySelector(".v12-tts-bar")) return;
      const qTextEl = container.querySelector(".question-text");
      if (!qTextEl) return;
      const isEn = q.subtes === "LBE" || q.subtes === "TBI";
      const lang = isEn ? "en-US" : "id-ID";
      const bar = document.createElement("div");
      bar.className = "v12-tts-bar no-print";
      bar.innerHTML =
        `<button type="button" class="btn btn-primary btn-sm" onclick="app.speakCurrentStudyQuestion('q')">🔊 Dengarkan Soal (${isEn ? "EN" : "ID"})</button>` +
        (prog.answers[q.id] !== undefined ? `<button type="button" class="btn btn-sm" onclick="app.speakCurrentStudyQuestion('exp')">🗣️ Baca Pembahasan</button>` : "") +
        `<button type="button" class="btn btn-sm" onclick="AbbTTS.cycleRate()" title="Ubah kecepatan baca">⚡ <span class="abb-tts-rate-lbl">${AbbTTS.rate}x</span></button>` +
        `<button type="button" class="btn btn-sm" onclick="AbbTTS.stop()">⏹️ Stop</button>`;
      qTextEl.parentNode.insertBefore(bar, qTextEl);
    },

    speakCurrentStudyQuestion(part) {
      const prog = this.getCurrentProgress();
      const q = (this.studyFiltered && this.studyFiltered[prog.index]) ? this.studyFiltered[prog.index] : null;
      if (!q) return;
      if (part === "exp") {
        AbbTTS.speak((q.tips ? "Tips: " + q.tips + ". " : "") + (q.pembahasan || ""), "id-ID");
        return;
      }
      const isEn = q.subtes === "LBE" || q.subtes === "TBI";
      AbbTTS.speak(q.soal || "", isEn ? "en-US" : "id-ID");
    },

    answerStudy(idx) {
      const prog = this.getCurrentProgress();
      const q = (this.studyFiltered && this.studyFiltered[prog.index]) ? this.studyFiltered[prog.index] : null;
      const wasUnanswered = q && prog.answers[q.id] === undefined;
      if (_v11AnswerStudy) _v11AnswerStudy(idx);
      if (wasUnanswered && q) {
        const isOpt = (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? (q.skorOpsi[idx] === 5) : (idx === q.kunci);
        if (isOpt) {
          this.studySessionStars += 1;
          this.studySessionStreak += 1;
          if (this.studySessionStreak >= 3 && this.studySessionStreak % 3 === 0) {
            this.showToast(`🔥 Mantap! Streak ${this.studySessionStreak} jawaban tepat beruntun! ⭐`);
          }
        } else {
          this.studySessionStreak = 0;
        }
        this.updateStudyStreakBadge();
      }
    },

    /* --- MODE SD: LEVEL 2 (PILIH KELAS) & LEVEL 3 (RUANG BELAJAR TERISOLASI) --- */
    updateSdHomeSummary() {
      let totalAns = 0, totalQ = 0, totalStars = 0;
      for (let k = 1; k <= 6; k++) {
        const p = loadSdProgress(k);
        const pool = getSdClassPool(k);
        totalAns += Object.keys(p.answers || {}).length;
        totalQ += pool.length;
        totalStars += Number(p.stars || 0);
      }
      const lbl = document.getElementById("homeSdProgressLabel");
      const bar = document.getElementById("homeSdProgressBar");
      const pct = totalQ ? Math.min(100, Math.round((totalAns / totalQ) * 100)) : 0;
      if (lbl) lbl.textContent = `${totalAns} / ${totalQ} soal (${totalStars} ⭐)`;
      if (bar) bar.style.width = pct + "%";
    },

    updateHomeCards() {
      _v11UpdateHomeCards();
      this.updateSdHomeSummary();
      this.renderSdSettingsStorage();
    },

    renderSdSettingsStorage() {
      const wrap = document.getElementById("setSdStatsList");
      if (!wrap) return;
      let html = '<div style="font-size:0.82rem; font-weight:800; color:var(--text-muted); margin:10px 0 6px;">🎒 MODE SD / SEKOLAH DASAR (TERISOLASI PER KELAS)</div>';
      for (let k = 1; k <= 6; k++) {
        const meta = SD_CLASS_META[k];
        const p = loadSdProgress(k);
        const ans = Object.keys(p.answers || {}).length;
        const mCnt = (p.mistakes || []).length;
        html += `<div class="stat-box" style="margin-bottom:8px; padding:10px 12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div>
              <strong>Kelas ${k} SD (${meta.faseTitle.split(" ")[0]} ${meta.fase})</strong>
              <div style="font-size:0.78rem; color:var(--text-muted);">Key: <code>${meta.storageKey}</code> &bull; ${ans} terjawab &bull; ${p.stars || 0} ⭐ &bull; ${mCnt} salah</div>
            </div>
            <button type="button" class="btn btn-danger btn-sm" onclick="app.sdResetSpecificClass(${k})">Reset K${k}</button>
          </div>
        </div>`;
      }
      wrap.innerHTML = html;
    },

    sdResetSpecificClass(k) {
      const meta = SD_CLASS_META[k];
      if (!confirm(`Yakin ingin mereset seluruh progres, bintang, bookmark & buku salah untuk Kelas ${k} SD (${meta.storageKey})? Kelas lain tidak terpengaruh.`)) return;
      localStorage.removeItem(meta.storageKey);
      this.updateSdHomeSummary();
      this.renderSdSettingsStorage();
      if (this.sdActiveClass === k) this.renderSdWorkspace();
      this.showToast(`🔄 Progres Kelas ${k} SD berhasil di-reset.`);
    },

    renderSdOfficialBooks(containerId) {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = SD_OFFICIAL_BOOKS.map(b => `
        <div class="sd-book-card">
          <div>
            <div style="font-weight:800; font-size:0.95rem;">${b.title}</div>
            <p style="font-size:0.84rem; color:var(--text-muted); margin:4px 0;">${b.desc}</p>
            <span class="badge" style="background:#e0f2fe; color:#075985;">${b.license}</span>
          </div>
          <div>
            <a class="btn btn-primary btn-sm" href="${b.url}" target="_blank" rel="noopener noreferrer">📚 Baca / Unduh Buku Resmi Gratis ↗</a>
          </div>
        </div>
      `).join("");
    },

    openSdMode() {
      AbbTTS.stop();
      if (this.toState && !this.toState.finished) {
        if (!confirm("Sesi Try-Out sedang berjalan. Yakin ingin pindah ke Mode SD?")) return;
        clearInterval(this.toTimerId);
        this.toState = null;
      }
      this.activeMode = "SD";
      this.sdActiveClass = null;
      document.getElementById("workspaceNav").style.display = "none";
      document.getElementById("homeSwitchBtn").style.display = "inline-flex";
      document.getElementById("activeModeBadge").textContent = "MODE SD (1–6)";
      document.getElementById("activeModeSubtitle").textContent = "Sekolah Dasar • Kurikulum Merdeka (Fase A, B & C) • Visual + TTS Offline";
      document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
      document.getElementById("view-sd").classList.add("active");
      document.getElementById("sdClassPickerView").style.display = "block";
      document.getElementById("sdClassWorkspaceView").style.display = "none";
      this.renderSdClassPicker();
      this.renderSdOfficialBooks("sdOfficialBooksPicker");
      this.updateBreadcrumb([
        { label: "🏠 Beranda", action: "app.goHome()" },
        { label: "🎒 Mode SD (Pilih Kelas 1–6)" }
      ]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    renderSdClassPicker() {
      const wrap = document.getElementById("sdPhaseGroupsContainer");
      if (!wrap) return;
      const phases = [
        { code: "A", title: "🌟 Fase A — Kelas 1 &amp; Kelas 2", sub: "Usia 6–8 Tahun | Awal Operasional Konkret • ≥70% Visual, 3 Pilihan (A–C), Audio TTS", classes: [1, 2], border: "#fb923c" },
        { code: "B", title: "🚀 Fase B — Kelas 3 &amp; Kelas 4", sub: "Usia 8–10 Tahun | Operasional Konkret • Visual &amp; Teks Seimbang, 4 Pilihan (A–D), IPAS &amp; B. Inggris", classes: [3, 4], border: "#22c55e" },
        { code: "C", title: "🏆 Fase C — Kelas 5 &amp; Kelas 6", sub: "Usia 10–12 Tahun | Transisi Operasional Formal • Visual Analitis, Grafik, Bangun Ruang &amp; Yuk Catat!", classes: [5, 6], border: "#3b82f6" }
      ];
      wrap.innerHTML = phases.map(ph => {
        const cards = ph.classes.map(k => {
          const m = SD_CLASS_META[k];
          const p = loadSdProgress(k);
          const pool = getSdClassPool(k);
          const ans = Object.keys(p.answers || {}).length;
          const pct = pool.length ? Math.min(100, Math.round((ans / pool.length) * 100)) : 0;
          const mapelCount = SD_SUBJECTS_BY_FASE[m.fase].length;
          return `<div class="sd-class-card" style="border-left:6px solid ${m.color};" onclick="app.openSdClass(${k})">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge" style="background:${m.color}; color:#fff;">KELAS ${k} SD</span>
                <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">${m.usia} &bull; ${mapelCount} Mapel</span>
              </div>
              <h4 style="margin:8px 0 4px; font-size:1.18rem;">🎒 Kelas ${k} — Fase ${m.fase}</h4>
              <p style="margin:0; font-size:0.85rem; color:var(--text-muted);">${m.desc}</p>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700;">
                <span>Progres: ${ans}/${pool.length} (${pct}%)</span>
                <span>⭐ ${p.stars || 0} &bull; 📕 ${(p.mistakes || []).length}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${m.color};"></div></div>
              <div style="margin-top:10px;">
                <button type="button" class="btn btn-primary btn-sm" style="width:100%; justify-content:center; background:${m.color}; border-color:${m.color};">Masuk Kelas ${k} SD →</button>
              </div>
            </div>
          </div>`;
        }).join("");
        return `<div class="sd-fase-group" style="border-top:5px solid ${ph.border};">
          <h3 style="margin:0 0 2px; font-size:1.15rem;">${ph.title}</h3>
          <div style="font-size:0.84rem; color:var(--text-muted); margin-bottom:12px;">${ph.sub}</div>
          <div class="grid-2">${cards}</div>
        </div>`;
      }).join("");
    },

    openSdClass(k) {
      AbbTTS.stop();
      const kelas = Number(k);
      if (!SD_CLASS_META[kelas]) return;
      this.activeMode = "SD";
      this.sdActiveClass = kelas;
      this.sdActiveMapel = "ALL";
      this.sdActiveActivity = "ALL";
      this.sdShowTip = {};
      document.getElementById("workspaceNav").style.display = "none";
      document.getElementById("homeSwitchBtn").style.display = "inline-flex";
      document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
      document.getElementById("view-sd").classList.add("active");
      document.getElementById("sdClassPickerView").style.display = "none";
      const ws = document.getElementById("sdClassWorkspaceView");
      ws.style.display = "block";
      const meta = SD_CLASS_META[kelas];
      ws.className = "sd-fase-" + meta.fase.toLowerCase();
      document.getElementById("activeModeBadge").textContent = `SD KELAS ${kelas}`;
      document.getElementById("activeModeSubtitle").textContent = `Fase ${meta.fase} (${meta.usia}) • Isolasi: ${meta.storageKey}`;
      this.renderSdWorkspace();
      this.updateBreadcrumb([
        { label: "🏠 Beranda", action: "app.goHome()" },
        { label: "🎒 Mode SD", action: "app.openSdMode()" },
        { label: `Kelas ${kelas} (Fase ${meta.fase})` }
      ]);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.nav) SoundEffectEngine.nav();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    sdSetMapel(mapel) {
      AbbTTS.stop();
      this.sdActiveMapel = mapel;
      if (this.sdActiveActivity === "books") this.sdActiveActivity = "ALL";
      const p = loadSdProgress(this.sdActiveClass);
      p.index = 0;
      saveSdProgress(this.sdActiveClass, p);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();
      this.renderSdWorkspace();
    },

    sdSetActivity(act) {
      AbbTTS.stop();
      this.sdActiveActivity = act;
      const p = loadSdProgress(this.sdActiveClass);
      p.index = 0;
      saveSdProgress(this.sdActiveClass, p);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();
      this.renderSdWorkspace();
    },

    sdGetFilteredQuestions() {
      const k = this.sdActiveClass;
      const p = loadSdProgress(k);
      const pool = getSdClassPool(k);
      return pool.filter(q => {
        if (this.sdActiveMapel !== "ALL" && q.mapel !== this.sdActiveMapel) return false;
        if (this.sdActiveActivity === "visual" && q.tipe !== "visual" && !q.svg) return false;
        if (this.sdActiveActivity === "latihan" && q.tipe !== "latihan" && q.svg) return false;
        if (this.sdActiveActivity === "mistakes" && !(p.mistakes || []).includes(q.id)) return false;
        return true;
      });
    },

    renderSdWorkspace() {
      const k = this.sdActiveClass;
      const meta = SD_CLASS_META[k];
      const p = loadSdProgress(k);
      const pool = getSdClassPool(k);
      const ansCount = Object.keys(p.answers || {}).length;
      const pct = pool.length ? Math.min(100, Math.round((ansCount / pool.length) * 100)) : 0;

      const hdrCard = document.getElementById("sdClassHeaderCard");
      if (hdrCard) hdrCard.style.borderColor = meta.color;
      document.getElementById("sdActiveFaseBadge").textContent = "FASE " + meta.fase;
      document.getElementById("sdActiveAgeBadge").textContent = "Usia " + meta.usia;
      document.getElementById("sdActiveKeyBadge").textContent = "💾 " + meta.storageKey;
      document.getElementById("sdClassTitle").textContent = `🎒 Ruang Belajar Kelas ${k} SD`;
      document.getElementById("sdClassSubtitle").textContent = meta.desc;
      document.getElementById("sdStarBadge").textContent = `⭐ ${p.stars || 0} Bintang`;
      document.getElementById("sdProgressLabel").textContent = `Progres Kelas ${k}: ${ansCount} / ${pool.length} soal (${pct}%)`;
      const pbar = document.getElementById("sdProgressBar");
      pbar.style.width = pct + "%";
      pbar.style.background = meta.color;
      document.getElementById("sdMistakeCount").textContent = (p.mistakes || []).length;
      document.getElementById("sdBookmarkCount").textContent = (p.bookmarks || []).length;

      // Dynamic Kemendikdasmen subject filter pills strictly for this class's phase
      const subjects = SD_SUBJECTS_BY_FASE[meta.fase];
      document.getElementById("sdMapelHeading").textContent = `🎨 Mata Pelajaran Kelas ${k} (Fase ${meta.fase} — ${subjects.length} Mapel Resmi Kemendikdasmen):`;
      const mWrap = document.getElementById("sdMapelPills");
      mWrap.innerHTML =
        `<button type="button" class="sd-mapel-pill ${this.sdActiveMapel === "ALL" ? "active" : ""}" onclick="app.sdSetMapel('ALL')">🌈 Semua Mapel (${pool.length})</button>` +
        subjects.map(sub => {
          const cnt = pool.filter(q => q.mapel === sub).length;
          return `<button type="button" class="sd-mapel-pill ${this.sdActiveMapel === sub ? "active" : ""}" onclick="app.sdSetMapel('${sub.replace(/'/g, "\\'")}')">${escHtml(sub)} (${cnt})</button>`;
        }).join("");

      document.querySelectorAll("#sdActivityPills .sd-act-pill").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-sdact") === this.sdActiveActivity);
      });

      const stage = document.getElementById("sdStageContainer");
      if (this.sdActiveActivity === "books") {
        stage.innerHTML = `<div class="card"><div class="card-header"><h3 class="card-title">📚 Buku Resmi Gratis Kemendikdasmen (Kelas ${k} SD)</h3></div><div id="sdOfficialBooksInner" class="grid-2"></div></div>`;
        this.renderSdOfficialBooks("sdOfficialBooksInner");
        return;
      }
      if (this.sdActiveActivity === "lks") {
        this.renderSdLksStage(stage, k, p);
        return;
      }
      if (this.sdActiveActivity === "bookmarks") {
        this.renderSdBookmarksStage(stage, k, p, pool);
        return;
      }

      const list = this.sdGetFilteredQuestions();
      if (!list.length) {
        stage.innerHTML = `<div class="card" style="text-align:center; padding:32px;">
          <div style="font-size:2.4rem;">🌟</div>
          <h3 style="margin:8px 0;">Belum ada soal pada filter ini</h3>
          <p style="color:var(--text-muted); margin:0 0 14px;">${this.sdActiveActivity === "mistakes" ? "Hebat! Buku Salah Kelas " + k + " masih kosong." : "Tambah soal baru sesuai mapel aktif dengan tombol di bawah atau klik Terapkan & Mulai Set Baru."}</p>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" onclick="app.sdSetMapel('ALL'); app.sdSetActivity('ALL');">🌈 Lihat Semua Soal</button>
            <button type="button" class="btn btn-success btn-sm" onclick="app.v13GenerateBatch('sd', 'visual')">🖼️ +3 Soal Bergambar</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="app.v13GenerateBatch('sd', 'text')">📝 +3 Soal Teks</button>
            <button type="button" class="btn btn-sm" onclick="app.v13GenerateBatch('sd', 'mixed')">🎲 +3 Soal Campuran</button>
          </div>
        </div>`;
        return;
      }

      if (p.index >= list.length || p.index < 0) p.index = 0;
      const q = list[p.index];
      const chosen = p.answers[q.id];
      const isAnswered = chosen !== undefined;
      const isCorrect = isAnswered && chosen === q.answerIndex;
      const isBookmarked = (p.bookmarks || []).includes(q.id);
      const showTip = Boolean(this.sdShowTip[q.id]);

      const svgHtml = q.svg ? `<div class="sd-svg-stage">${safeSvg(q.svg)}</div>` : "";
      const optsHtml = q.options.map((opt, idx) => {
        let cls = "sd-opt-btn";
        if (isAnswered) {
          if (idx === q.answerIndex) cls += " correct";
          else if (idx === chosen) cls += " wrong";
        }
        const optSvg = opt.optionSvg ? `<span style="display:inline-flex;align-items:center;flex-shrink:0;">${safeSvg(opt.optionSvg)}</span>` : "";
        return `<button type="button" class="${cls}" onclick="app.sdAnswer('${q.id}', ${idx})">
          <span class="sd-opt-key">${escHtml(opt.key)}</span>
          ${optSvg}
          <span>${escHtml(opt.label)}</span>
        </button>`;
      }).join("");

      const starSvg = `<svg viewBox="0 0 44 44" width="40" height="40" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;"><polygon points="22,3 27,16 41,17 30,26 33,40 22,32 11,40 14,26 3,17 17,16" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/></svg>`;
      const feedbackHtml = isAnswered ? `
        <div class="sd-feedback-banner ${isCorrect ? "sd-feedback-ok" : "sd-feedback-try"}">
          ${isCorrect ? starSvg : '<span style="font-size:2rem;">💛</span>'}
          <div>
            <div style="font-size:1.06rem;">${isCorrect ? "Hore! Jawabanmu Benar! +1 Bintang ⭐" : "Bagus sudah mencoba! Yuk lihat jawabannya ya."}</div>
            <div style="font-size:0.88rem; font-weight:500; margin-top:2px;">Jawaban yang tepat: <strong>${q.options[q.answerIndex].key}. ${escHtml(q.options[q.answerIndex].label)}</strong></div>
          </div>
        </div>
        <div class="sd-notebook-kid">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <strong style="font-size:1rem;">📖 Yuk Catat di Buku!</strong>
            <button type="button" class="btn btn-sm no-print" onclick="app.sdCopyOneNote('${q.id}')">📋 Salin</button>
          </div>
          <div class="notebook-section"><strong>💡 Kenapa Jawabannya Ini?</strong><div style="margin-top:3px;">${escHtml(q.catatanBuku.kenapaBenar)}</div></div>
          <div class="notebook-section"><strong>⚡ Tips Cepat:</strong><div style="margin-top:3px;">${escHtml(q.tip)}</div></div>
          <div class="notebook-section"><strong>✏️ Ringkasan Pendek:</strong><div style="margin-top:3px; font-weight:700;">${escHtml(q.catatanBuku.ringkasan)}</div></div>
        </div>
      ` : "";

      const dotsHtml = list.map((item, i) => {
        const a = p.answers[item.id];
        let bg = "var(--surface-alt)", fg = "var(--text)";
        if (a !== undefined) {
          bg = a === item.answerIndex ? "#16a34a" : "#f59e0b";
          fg = "#fff";
        }
        const ring = i === p.index ? "outline:3px solid " + meta.color + ";" : "";
        return `<button type="button" onclick="app.sdGoTo(${i})" style="min-width:34px;height:34px;border-radius:8px;border:1px solid var(--border);background:${bg};color:${fg};font-weight:800;cursor:pointer;${ring}">${i + 1}</button>`;
      }).join("");

      stage.innerHTML = `<div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <span class="badge" style="background:${meta.color}; color:#fff;">Soal ${p.index + 1} / ${list.length}</span>
            <span class="badge" style="background:#fef3c7; color:#92400e;">${escHtml(q.mapel)}</span>
            <span class="badge" style="background:#e0e7ff; color:#3730a3;">${escHtml(q.topik)}</span>
            ${q.isGenerated ? '<span class="badge" style="background:#dcfce7; color:#166534;">🎲 Offline SVG</span>' : ""}
          </div>
          <button type="button" class="btn btn-sm no-print" onclick="app.sdToggleBookmark('${q.id}')">${isBookmarked ? "🔖 Tersimpan" : "🏷️ Simpan"}</button>
        </div>

        <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
          <button type="button" class="btn btn-primary btn-sm" style="background:#0284c7; border-color:#0284c7;" onclick="app.sdSpeakCurrent()">🔊 Dengarkan Soal</button>
          <button type="button" class="btn btn-sm" onclick="AbbTTS.stop()">⏹️ Stop</button>
          <button type="button" class="btn btn-sm" onclick="app.sdToggleTip('${q.id}')">💡 ${showTip ? "Sembunyikan Petunjuk" : "Lihat Petunjuk"}</button>
          ${isAnswered ? `<button type="button" class="btn btn-sm" onclick="app.sdRetryQuestion('${q.id}')">🔁 Coba Ulang Soal Ini</button>` : ""}
        </div>

        ${showTip ? `<div class="tips-box">💡 <strong>Petunjuk:</strong> ${escHtml(q.tip)}</div>` : ""}
        ${svgHtml}
        <div class="sd-q-text" style="margin:12px 0;">${escHtml(q.question)}</div>
        <div style="display:flex; flex-direction:column; gap:10px;">${optsHtml}</div>
        ${feedbackHtml}

        <div class="no-print" style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:18px; flex-wrap:wrap;">
          <button type="button" class="btn" onclick="app.sdNav(-1)" ${p.index === 0 ? "disabled" : ""}>⬅️ Sebelumnya</button>
          <button type="button" class="btn btn-primary" style="background:${meta.color}; border-color:${meta.color};" onclick="app.sdNav(1)">${p.index >= list.length - 1 ? "🎉 Selesai Set Ini" : "Selanjutnya ➡️"}</button>
        </div>
        <div class="no-print" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:14px; padding-top:12px; border-top:1px solid var(--border);">${dotsHtml}</div>
      </div>`;
    },

    sdSpeakCurrent() {
      const list = this.sdGetFilteredQuestions();
      const p = loadSdProgress(this.sdActiveClass);
      const q = list[p.index];
      if (!q) return;
      speakSoalSD(q.ttsText || q.question, q.ttsLang || "id-ID");
    },

    sdToggleTip(qId) {
      this.sdShowTip[qId] = !this.sdShowTip[qId];
      this.renderSdWorkspace();
    },

    sdAnswer(qId, optIdx) {
      const k = this.sdActiveClass;
      const p = loadSdProgress(k);
      if (p.answers[qId] !== undefined) return;
      const pool = getSdClassPool(k);
      const q = pool.find(x => x.id === qId);
      if (!q) return;
      p.answers[qId] = optIdx;
      const ok = optIdx === q.answerIndex;
      p.correctMap[qId] = ok;
      if (ok) {
        p.stars = (p.stars || 0) + 1;
        p.streak = (p.streak || 0) + 1;
        p.mistakes = (p.mistakes || []).filter(id => id !== qId);
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.correct) SoundEffectEngine.correct();
      } else {
        p.streak = 0;
        if (!p.mistakes) p.mistakes = [];
        if (!p.mistakes.includes(qId)) p.mistakes.push(qId);
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.wrong) SoundEffectEngine.wrong();
      }
      saveSdProgress(k, p);
      this.updateSdHomeSummary();
      this.renderSdWorkspace();
    },

    sdRetryQuestion(qId) {
      const k = this.sdActiveClass;
      const p = loadSdProgress(k);
      delete p.answers[qId];
      saveSdProgress(k, p);
      this.renderSdWorkspace();
    },

    sdToggleBookmark(qId) {
      const k = this.sdActiveClass;
      const p = loadSdProgress(k);
      if (!p.bookmarks) p.bookmarks = [];
      if (p.bookmarks.includes(qId)) p.bookmarks = p.bookmarks.filter(id => id !== qId);
      else p.bookmarks.push(qId);
      saveSdProgress(k, p);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.select) SoundEffectEngine.select();
      this.renderSdWorkspace();
    },

    sdGoTo(idx) {
      AbbTTS.stop();
      const k = this.sdActiveClass;
      const p = loadSdProgress(k);
      p.index = idx;
      saveSdProgress(k, p);
      if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.nav) SoundEffectEngine.nav();
      this.renderSdWorkspace();
    },

    sdNav(delta) {
      AbbTTS.stop();
      const k = this.sdActiveClass;
      const list = this.sdGetFilteredQuestions();
      const p = loadSdProgress(k);
      const next = p.index + delta;
      if (next >= list.length) {
        const allDone = list.every(q => p.answers[q.id] !== undefined);
        if (allDone && confirm(`🎉 Hebat! Kamu sudah menyelesaikan semua ${list.length} soal di set Kelas ${k} ini!\nMau Auto-Reset jawaban set ini agar bisa latihan ulang dari nomor 1? (Bintang ⭐ tetap aman!)`)) {
          list.forEach(q => delete p.answers[q.id]);
          p.index = 0;
          saveSdProgress(k, p);
          if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.finish) SoundEffectEngine.finish();
          this.renderSdWorkspace();
        } else {
          this.showToast("✨ Kamu berada di soal terakhir filter ini. Coba +3 Soal Bergambar Baru!");
        }
        return;
      }
      if (next >= 0) {
        p.index = next;
        saveSdProgress(k, p);
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.nav) SoundEffectEngine.nav();
        this.renderSdWorkspace();
      }
    },

    sdResetClass(askConfirm) {
      const k = this.sdActiveClass;
      if (askConfirm && !confirm(`Reset progres latihan Kelas ${k} SD? Kelas lain tetap aman.`)) return;
      localStorage.removeItem(SD_CLASS_META[k].storageKey);
      this.updateSdHomeSummary();
      this.renderSdWorkspace();
      this.showToast(`🔄 Progres Kelas ${k} SD di-reset ke 0.`);
    },

    sdGenerateVisualBatch() {
      if (typeof this.v13GenerateBatch === "function") {
        this.v13GenerateBatch("sd", "visual");
      }
    },

    renderSdLksStage(stage, k, p) {
      const lksList = (SD_LKS["kelas" + k] || []).filter(l => this.sdActiveMapel === "ALL" || l.mapel === this.sdActiveMapel);
      if (!lksList.length) {
        stage.innerHTML = `<div class="card"><p style="margin:0;">Belum ada LKS mini khusus untuk mapel ini. Pilih <strong>Semua Mapel</strong> untuk melihat LKS Kelas ${k} SD.</p></div>`;
        return;
      }
      stage.innerHTML = lksList.map(lks => {
        const done = p.lksDone && p.lksDone[lks.id];
        const rows = lks.items.map((it, idx) => `
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding:10px; border:1px solid var(--border); border-radius:10px; margin-bottom:8px; background:var(--surface-alt);">
            <span style="flex:1; min-width:200px; font-weight:600;">${idx + 1}. ${escHtml(it.prompt)}</span>
            <input type="text" id="inp_${lks.id}_${idx}" style="width:110px;" placeholder="Jawaban..." />
            <span id="fb_${lks.id}_${idx}" style="font-size:0.84rem; font-weight:700;"></span>
          </div>
        `).join("");
        return `<div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📒 ${escHtml(lks.title)} ${done ? '<span class="badge" style="background:#dcfce7;color:#166534;">✅ Selesai</span>' : ""}</h3>
              <small style="color:var(--text-muted);">${escHtml(lks.mapel)} &bull; ${escHtml(lks.desc)}</small>
            </div>
          </div>
          ${rows}
          <button type="button" class="btn btn-primary btn-sm" onclick="app.sdCheckLks('${lks.id}')">✅ Cek Jawaban LKS</button>
          <strong id="res_${lks.id}" style="margin-left:10px;"></strong>
        </div>`;
      }).join("");
    },

    sdCheckLks(lksId) {
      const k = this.sdActiveClass;
      const lks = (SD_LKS["kelas" + k] || []).find(x => x.id === lksId);
      if (!lks) return;
      let ok = 0;
      lks.items.forEach((it, idx) => {
        const inp = document.getElementById(`inp_${lksId}_${idx}`);
        const fb = document.getElementById(`fb_${lksId}_${idx}`);
        const val = (inp ? inp.value : "").trim().toLowerCase();
        if (val === String(it.answer).trim().toLowerCase()) {
          ok++;
          if (fb) fb.innerHTML = '<span style="color:var(--success);">✅ Benar!</span>';
        } else {
          if (fb) fb.innerHTML = `<span style="color:var(--warning);">💡 Petunjuk: ${escHtml(it.hint)}</span>`;
        }
      });
      const res = document.getElementById("res_" + lksId);
      if (res) res.textContent = `Skor: ${ok} / ${lks.items.length}`;
      if (ok === lks.items.length) {
        const p = loadSdProgress(k);
        if (!p.lksDone) p.lksDone = {};
        if (!p.lksDone[lksId]) {
          p.lksDone[lksId] = true;
          p.stars = (p.stars || 0) + 2;
          saveSdProgress(k, p);
          this.updateSdHomeSummary();
          document.getElementById("sdStarBadge").textContent = `⭐ ${p.stars} Bintang`;
        }
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.finish) SoundEffectEngine.finish();
        this.showToast("🎉 Hebat! Semua isian LKS benar! +2 Bintang ⭐");
      } else if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.chime) {
        SoundEffectEngine.chime();
      }
    },

    renderSdBookmarksStage(stage, k, p, pool) {
      const saved = (p.bookmarks || []).map(id => pool.find(q => q.id === id)).filter(Boolean);
      if (!saved.length) {
        stage.innerHTML = `<div class="card"><p style="margin:0;">Belum ada catatan tersimpan di Kelas ${k} SD. Klik tombol <strong>🏷️ Simpan</strong> pada soal yang ingin dicatat.</p></div>`;
        return;
      }
      stage.innerHTML = `<div class="card">
        <div class="card-header">
          <h3 class="card-title">🔖 Catatan Tersimpan — Kelas ${k} SD (${saved.length})</h3>
          <button type="button" class="btn btn-primary btn-sm no-print" onclick="app.sdCopyAllBookmarks()">📋 Salin Semua</button>
        </div>
        ${saved.map(q => `<div class="bookmark-item">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <strong>${escHtml(q.mapel)} &bull; ${escHtml(q.topik)}</strong>
            <button type="button" class="btn btn-sm no-print" onclick="app.sdToggleBookmark('${q.id}')">✕ Hapus</button>
          </div>
          <div style="margin-top:4px;">${escHtml(q.question)}</div>
          <div style="font-size:0.88rem; color:var(--success); font-weight:700; margin-top:3px;">Jawaban: ${escHtml(q.options[q.answerIndex].label)}</div>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-top:2px;">✏️ ${escHtml(q.catatanBuku.ringkasan)}</div>
        </div>`).join("")}
      </div>`;
    },

    sdCopyOneNote(qId) {
      const k = this.sdActiveClass;
      const pool = getSdClassPool(k);
      const q = pool.find(x => x.id === qId);
      if (!q) return;
      const txt = [
        `Kelas ${k} SD — ${q.mapel}`,
        `Topik: ${q.topik}`,
        `Soal: ${q.question}`,
        `Jawaban: ${q.options[q.answerIndex].key}. ${q.options[q.answerIndex].label}`,
        `Penjelasan: ${q.catatanBuku.kenapaBenar}`,
        `Tips: ${q.tip}`,
        `Ringkasan: ${q.catatanBuku.ringkasan}`
      ].join("\n");
      this.copyRawText(txt);
    },

    sdCopyAllBookmarks() {
      const k = this.sdActiveClass;
      const p = loadSdProgress(k);
      const pool = getSdClassPool(k);
      const saved = (p.bookmarks || []).map(id => pool.find(q => q.id === id)).filter(Boolean);
      const txt = saved.map((q, i) => `${i + 1}. [${q.mapel} - ${q.topik}] ${q.question}\n   Jawaban: ${q.options[q.answerIndex].label}\n   Ringkasan: ${q.catatanBuku.ringkasan}`).join("\n\n");
      this.copyRawText(`CATATAN BELAJAR KELAS ${k} SD (ABB v12)\n\n` + txt);
    },

    /* --- DAFTAR PUSTAKA 100% STANDAR IEEE ([1]–[78]) --- */
    renderReferences(filterMode) {
      const fm = ["ALL", "SNBT", "STAN", "SD", "PSY", "AIG", "HKI"].includes(filterMode) ? filterMode : "ALL";
      this.activeRefFilter = fm;
      ["ALL", "SNBT", "STAN", "SD", "PSY", "AIG", "HKI"].forEach(m => {
        const b = document.getElementById("refTab" + m);
        if (b) b.classList.toggle("active", m === fm);
      });
      const qInput = document.getElementById("refSearchInput");
      const kw = qInput ? qInput.value.toLowerCase().trim() : "";
      const list = IEEE_REFERENCES_V12.filter(r => {
        if (fm !== "ALL" && r.mode !== fm) return false;
        if (kw && !(`[${r.no}] ${r.kat} ${stripHtml(r.text)}`).toLowerCase().includes(kw)) return false;
        return true;
      });
      const modeMeta = {
        SNBT: { lbl: "🎓 UTBK-SNBT", st: "background:#cffafe;color:#155e75;" },
        STAN: { lbl: "🏛️ SPMB PKN STAN", st: "background:#e0e7ff;color:#3730a3;" },
        SD:   { lbl: "🎒 SD & Kurikulum", st: "background:#fef3c7;color:#92400e;" },
        PSY:  { lbl: "🧠 Psikologi & Sains Belajar", st: "background:#f3e8ff;color:#6b21a8;" },
        AIG:  { lbl: "⚙️ AIG & Algoritma", st: "background:#fce7f3;color:#9d174d;" },
        HKI:  { lbl: "⚖️ HKI & Standar Web", st: "background:#dcfce7;color:#166534;" }
      };
      const container = document.getElementById("referencesContainer");
      if (!container) return;
      if (!list.length) {
        container.innerHTML = '<div class="card"><p style="margin:0;color:var(--text-muted);">Tidak ditemukan referensi IEEE yang cocok dengan kata kunci tersebut.</p></div>';
        return;
      }
      container.innerHTML = list.map(r => {
        const mm = modeMeta[r.mode] || modeMeta.PSY;
        return `<div class="ieee-item-card">
          <div class="ieee-num-badge">[${r.no}]</div>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; margin-bottom:5px; align-items:center;">
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <span class="badge" style="${mm.st}">${mm.lbl}</span>
                <span class="badge" style="background:var(--surface);border:1px solid var(--border);color:var(--text-muted);">${r.kat}</span>
              </div>
              <button type="button" class="btn btn-sm no-print" style="padding:3px 8px; font-size:0.74rem;" onclick="app.copyIeeeOne(${r.no})">📋 Salin</button>
            </div>
            <div style="font-size:0.9rem; line-height:1.6;">[${r.no}] ${r.text}</div>
          </div>
        </div>`;
      }).join("");
    },

    copyIeeeOne(no) {
      const r = IEEE_REFERENCES_V12.find(x => x.no === no);
      if (!r) return;
      this.copyRawText(`[${r.no}] ${stripHtml(r.text)}`);
    },

    copyAllIeeeReferences() {
      const all = IEEE_REFERENCES_V12.map(r => `[${r.no}] ${stripHtml(r.text)}`).join("\n");
      this.copyRawText("DAFTAR PUSTAKA (FORMAT IEEE) — ABB APLIKASI BELAJAR BERSAMA v13\n\n" + all);
    },

    /* --- BACKUP & RESTORE EXTENDED (STAN + SNBT + SD K1–K6) --- */
    exportFullBackup() {
      try {
        const payload = {
          app: "ABB — Aplikasi Belajar Bersama by Reynaldi Julian",
          version: "v13-shield",
          officialLink: ABB_OFFICIAL_TEMP_URL,
          exportedAt: new Date().toISOString(),
          progress_pknstan: this.progressStan,
          progress_snbt: this.progressSnbt,
          rj_sound_config: JSON.parse(localStorage.getItem("rj_sound_config") || "null"),
          platform_theme: localStorage.getItem("platform_theme") || "light",
          platform_font: localStorage.getItem("platform_font") || "16",
          rj_daily_goal: localStorage.getItem("rj_daily_goal") || "15",
          rj_if_then_plan: localStorage.getItem("rj_if_then_plan") || "",
          abb_custom_questions_v21: JSON.parse(localStorage.getItem("abb_custom_questions_v21") || "{}")
        };
        for (let k = 1; k <= 6; k++) {
          const key = "progress_sd_k" + k;
          payload[key] = loadSdProgress(k);
        }
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const d = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = "backup-abb-v21-reynaldi-" + d + ".json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (typeof SoundEffectEngine !== "undefined" && SoundEffectEngine.chime) SoundEffectEngine.chime();
        this.showToast("⬇️ Backup v21 (Semua Mode + Bank Soal Kustom) berhasil diunduh!");
      } catch (err) {
        this.showToast("⚠️ Gagal membuat backup: " + err.message);
      }
    },

    importFullBackup(evt) {
      const file = evt && evt.target && evt.target.files && evt.target.files[0];
      if (!file) return;
      const r2 = new FileReader();
      r2.onload = () => {
        try {
          const data = JSON.parse(String(r2.result || "{}"));
          for (let k = 1; k <= 6; k++) {
            const key = "progress_sd_k" + k;
            if (data[key] && typeof data[key] === "object") {
              localStorage.setItem(key, JSON.stringify(Object.assign(defaultSdProgress(), data[key])));
            }
          }
          if (data.abb_custom_questions_v21 && typeof data.abb_custom_questions_v21 === "object") {
            localStorage.setItem("abb_custom_questions_v21", JSON.stringify(data.abb_custom_questions_v21));
            if (typeof AbbQuestionStudio !== "undefined" && AbbQuestionStudio.injectAllCustomQuestions) {
              AbbQuestionStudio.injectAllCustomQuestions();
            }
          }
          this.updateSdHomeSummary();
          this.renderSdSettingsStorage();
        } catch (_) {}
      };
      r2.readAsText(file);
      _v11ImportFullBackup(evt);
    },

    _sdCore: {
      loadSdProgress,
      saveSdProgress,
      getSdClassPool,
      sdGeneratedPools,
      defaultSdProgress,
      safeSvg,
      escHtml
    }
  });
})();

