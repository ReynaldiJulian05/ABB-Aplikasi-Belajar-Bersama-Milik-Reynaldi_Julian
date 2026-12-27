/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/08-visual-engine.js */
/* ============================================================================
   UPGRADE PATCH v6:
   1. VisualQuestionEngine (Inline SVG Programatik Adaptif Light/Dark Mode + Sanitasi)
   2. Ekspansi Bank Soal HOTS UTBK-SNBT (7 Subtes) + Tambahan Materi & LKS SNBT
   3. Gemini API Question Generator (gemini-2.5-flash + Graceful Auto-Fallback)
   4. Impor Bank Soal Hasil OCR / Teks / JSON (localStorage terpisah)
   ============================================================================ */
class VisualQuestionEngine {
  static randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  static pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  static uid(prefix) { return `${prefix}-${Date.now()}-${this.randInt(1000, 9999)}`; }

  static sanitizeSvg(raw) {
    if (!raw || typeof raw !== "string") return "";
    let s = raw.trim();
    const start = s.indexOf("<svg");
    const end = s.lastIndexOf("</svg>");
    if (start === -1 || end === -1) return "";
    s = s.slice(start, end + 6);
    s = s.replace(/<script[\s\S]*?<\/script>/gi, "")
         .replace(/<(iframe|object|embed|foreignObject)[\s\S]*?<\/\1>/gi, "")
         .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
         .replace(/javascript:/gi, "");
    return s;
  }

  // --- STAN 1: TIU Figural Rotasi (45/90/180 derajat) ---
  static stanFiguralRotation() {
    const start = this.pick([0, 45, 90, 180]);
    const step = this.pick([45, 90]);
    const ansAngle = (start + 3 * step) % 360;
    const dirs = {
      0: "Atas (0°)", 45: "Kanan Atas (45°)", 90: "Kanan (90°)", 135: "Kanan Bawah (135°)",
      180: "Bawah (180°)", 225: "Kiri Bawah (225°)", 270: "Kiri (270°)", 315: "Kiri Atas (315°)"
    };
    const cell = (x, ang) => `
      <rect x="${x}" y="12" width="84" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      <g transform="translate(${x+42},54) rotate(${ang})">
        <line x1="0" y1="18" x2="0" y2="-22" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
        <polygon points="0,-28 -7,-16 7,-16" fill="#2563eb"/>
        <circle cx="0" cy="18" r="5" fill="#f59e0b"/>
      </g>`;
    const svg = `<svg viewBox="0 0 420 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pola Rotasi Figural">
      ${cell(10, start)}${cell(112, (start+step)%360)}${cell(214, (start+2*step)%360)}
      <rect x="316" y="12" width="84" height="84" rx="8" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6,4"/>
      <text x="358" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#f59e0b">?</text>
    </svg>`;
    const wrongAngles = Object.keys(dirs).map(Number).filter(a => a !== ansAngle).sort(() => Math.random() - 0.5).slice(0, 4);
    return {
      id: this.uid("VIS-STAN-ROT"), subtes: "TIU", aspek: "Kemampuan Figural - Serial",
      topik: "Pola Rotasi Figural (Visual Engine)", kesulitan: "Sedang",
      visualType: "svg-figural-rotation", visualSvg: svg, svg: svg,
      soal: "Perhatikan pola rotasi anak panah biru dengan pangkal titik kuning pada tiga kotak pertama. Arah panah pada kotak keempat (?) adalah...",
      opsi: [`Mengarah ke ${dirs[ansAngle]}`, ...wrongAngles.map(a => `Mengarah ke ${dirs[a]}`)],
      kunci: 0,
      tips: `Setiap langkah panah berputar searah jarum jam sebesar ${step}°.`,
      pembahasan: `Pola rotasi searah jarum jam +${step}°: ${start}° → ${(start+step)%360}° → ${(start+2*step)%360}° → ${ansAngle}° (${dirs[ansAngle]}).`,
      sumberReferensi: "VisualQuestionEngine — Blueprint TIU Figural BKN", isGenerated: true
    };
  }

  // --- STAN 2: TIU Figural Odd One Out (Grid 5 Kotak) ---
  static stanFiguralOddOneOut() {
    const odd = this.randInt(0, 4);
    const items = [0,1,2,3,4].map(i => {
      const x = 6 + i * 82;
      const isOdd = i === odd;
      const dots = isOdd ? 3 : 4;
      let dotSvg = "";
      for (let d = 0; d < dots; d++) {
        const dx = x + 22 + (d % 2) * 32;
        const dy = 38 + Math.floor(d / 2) * 30;
        dotSvg += `<circle cx="${dx}" cy="${dy}" r="6" fill="#2563eb"/>`;
      }
      return `<rect x="${x}" y="12" width="76" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.75"/>
        <text x="${x+10}" y="26" font-size="11" font-weight="700" fill="currentColor">(${i+1})</text>${dotSvg}`;
    }).join("");
    const svg = `<svg viewBox="0 0 420 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ketidaksamaan Figural">${items}</svg>`;
    const ansNum = odd + 1;
    const others = [1,2,3,4,5].filter(n => n !== ansNum);
    return {
      id: this.uid("VIS-STAN-ODD"), subtes: "TIU", aspek: "Kemampuan Figural - Ketidaksamaan",
      topik: "Cari Gambar Berbeda / Odd One Out (Visual Engine)", kesulitan: "Mudah",
      visualType: "svg-figural-odd", visualSvg: svg, svg: svg,
      soal: "Perhatikan lima kotak berlabel (1) sampai (5) di bawah ini. Satu gambar memiliki jumlah dan pola elemen yang berbeda dibandingkan empat gambar lainnya, yaitu...",
      opsi: [
        `Gambar (${ansNum}), karena hanya memuat 3 elemen lingkaran (ganjil)`,
        ...others.map(n => `Gambar (${n}), karena memiliki 4 elemen simetris`)
      ],
      kunci: 0,
      tips: "Hitung jumlah elemen di dalam tiap kotak secara cepat sebelum membandingkan posisi.",
      pembahasan: `Empat kotak lainnya masing-masing memiliki 4 lingkaran yang tersusun simetris, sedangkan Gambar (${ansNum}) hanya memiliki 3 lingkaran.`,
      sumberReferensi: "VisualQuestionEngine — Blueprint TIU Figural BKN", isGenerated: true
    };
  }

  // --- STAN 3: TIU Numerik Grafik Batang Perbandingan Data ---
  static stanDataBarChart() {
    const labels = ["Q1", "Q2", "Q3", "Q4"];
    const vals = [this.randInt(40, 75), this.randInt(50, 90), this.randInt(60, 100), this.randInt(70, 115)];
    const maxV = Math.max(...vals);
    const bars = vals.map((v, i) => {
      const h = Math.round((v / (maxV + 15)) * 110);
      const x = 55 + i * 85;
      const y = 145 - h;
      return `<rect x="${x}" y="${y}" width="46" height="${h}" rx="4" fill="#2563eb" opacity="0.88"/>
        <text x="${x+23}" y="${y-6}" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">${v}</text>
        <text x="${x+23}" y="164" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">${labels[i]}</text>`;
    }).join("");
    const svg = `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik Batang Realisasi">
      <text x="210" y="18" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">Realisasi Penerimaan Layanan (Miliar Rp)</text>
      <line x1="35" y1="145" x2="395" y2="145" stroke="currentColor" stroke-width="2"/>
      <line x1="35" y1="30" x2="35" y2="145" stroke="currentColor" stroke-width="2"/>
      ${bars}
    </svg>`;
    const total = vals.reduce((a, b) => a + b, 0);
    const avg = (total / 4).toFixed(2).replace(".", ",");
    const opsi = [
      `${avg} miliar`,
      `${((total + 8)/4).toFixed(2).replace(".", ",")} miliar`,
      `${((total - 8)/4).toFixed(2).replace(".", ",")} miliar`,
      `${((total + 12)/4).toFixed(2).replace(".", ",")} miliar`,
      `${((total - 4)/4).toFixed(2).replace(".", ",")} miliar`
    ];
    return {
      id: this.uid("VIS-STAN-BAR"), subtes: "TIU", aspek: "Kemampuan Numerik - Analisis Data",
      topik: "Membaca Grafik Batang & Rata-Rata (Visual Engine)", kesulitan: "Sedang",
      visualType: "svg-bar-chart", visualSvg: svg, svg: svg, visualData: { labels, vals },
      soal: "Berdasarkan grafik batang realisasi penerimaan layanan empat triwulan (Q1–Q4) di atas, rata-rata realisasi per triwulan adalah...",
      opsi, kunci: 0,
      tips: "Jumlahkan keempat angka di puncak batang, lalu bagi 4.",
      pembahasan: `Total = ${vals.join(" + ")} = ${total}. Rata-rata = ${total} / 4 = ${avg} miliar.`,
      sumberReferensi: "VisualQuestionEngine — TIU Numerik & Statistika", isGenerated: true
    };
  }

  // --- SNBT 1: Geometri Segitiga Siku-Siku (PK / PM) ---
  static snbtGeometryTriangle() {
    const triples = [[3,4,5], [6,8,10], [5,12,13], [8,15,17], [9,12,15]];
    const [a, b, c] = this.pick(triples);
    const luas = (a * b) / 2;
    const keliling = a + b + c;
    const svg = `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Segitiga Siku-Siku">
      <polygon points="70,155 250,155 70,40" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="3"/>
      <rect x="70" y="139" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="52" y="102" font-size="14" font-weight="700" fill="currentColor">${a} cm</text>
      <text x="160" y="176" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">${b} cm</text>
      <text x="176" y="88" font-size="14" font-weight="700" fill="#d97706">c = ?</text>
      <text x="56" y="34" font-size="13" font-weight="700" fill="currentColor">A</text>
      <text x="56" y="168" font-size="13" font-weight="700" fill="currentColor">B</text>
      <text x="258" y="168" font-size="13" font-weight="700" fill="currentColor">C</text>
    </svg>`;
    const opsi = [
      `Keliling ${keliling} cm dan Luas ${luas} cm²`,
      `Keliling ${keliling + 2} cm dan Luas ${luas} cm²`,
      `Keliling ${keliling} cm dan Luas ${luas * 2} cm²`,
      `Keliling ${a + b + c - 2} cm dan Luas ${luas + 4} cm²`,
      `Keliling ${keliling + 4} cm dan Luas ${luas - 2} cm²`
    ];
    return {
      id: this.uid("VIS-SNBT-GEO"), subtes: "PK", aspek: "Geometri & Pengukuran",
      topik: "Teorema Pythagoras, Luas & Keliling Segitiga (Visual Engine)", kesulitan: "Sedang",
      visualType: "svg-geometry-triangle", visualSvg: svg, svg: svg, visualData: { a, b, c },
      soal: `Perhatikan segitiga siku-siku ABC (siku-siku di B) pada gambar di atas dengan panjang AB = ${a} cm dan BC = ${b} cm. Keliling dan luas segitiga ABC berturut-turut adalah...`,
      opsi, kunci: 0,
      tips: `Gunakan tripel Pythagoras (${a}, ${b}, ${c}) untuk langsung menemukan sisi miring c = ${c} cm, lalu hitung Luas = ½ × alas × tinggi.`,
      pembahasan: `Sisi miring AC = √(${a}² + ${b}²) = √(${a*a + b*b}) = ${c} cm. Keliling = ${a} + ${b} + ${c} = ${keliling} cm. Luas = ½ × ${b} × ${a} = ${luas} cm².`,
      sumberReferensi: "VisualQuestionEngine — Pengetahuan Kuantitatif SNPMB", isGenerated: true
    };
  }

  // --- SNBT 2: Bidang Koordinat Kartesius (Fungsi Linear) ---
  static snbtCartesianGraph() {
    const xInt = this.pick([2, 3, 4]);
    const yInt = this.pick([2, 3, 4]);
    const scale = 28;
    const ox = 150, oy = 145;
    const px = ox + xInt * scale;
    const py = oy - yInt * scale;
    const svg = `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik Koordinat Kartesius">
      <line x1="30" y1="${oy}" x2="330" y2="${oy}" stroke="currentColor" stroke-width="2"/>
      <line x1="${ox}" y1="15" x2="${ox}" y2="178" stroke="currentColor" stroke-width="2"/>
      <text x="335" y="${oy+4}" font-size="12" font-weight="700" fill="currentColor">X</text>
      <text x="${ox+6}" y="22" font-size="12" font-weight="700" fill="currentColor">Y</text>
      <line x1="${ox - 30}" y1="${py - Math.round((yInt/xInt)*30)}" x2="${px + 30}" y2="${oy + Math.round((yInt/xInt)*30)}" stroke="#0891b2" stroke-width="3"/>
      <circle cx="${ox}" cy="${py}" r="5" fill="#ef4444"/>
      <circle cx="${px}" cy="${oy}" r="5" fill="#ef4444"/>
      <text x="${ox-34}" y="${py+4}" font-size="12" font-weight="700" fill="#ef4444">(0,${yInt})</text>
      <text x="${px-8}" y="${oy+18}" font-size="12" font-weight="700" fill="#ef4444">(${xInt},0)</text>
      <text x="${ox-14}" y="${oy+15}" font-size="11" fill="currentColor">O</text>
    </svg>`;
    const eq = `${yInt}x + ${xInt}y = ${xInt * yInt}`;
    const opsi = [
      eq,
      `${xInt}x + ${yInt}y = ${xInt * yInt}`,
      `${yInt}x - ${xInt}y = ${xInt * yInt}`,
      `${yInt}x + ${xInt}y = ${xInt + yInt}`,
      `${xInt}x - ${yInt}y = -${xInt * yInt}`
    ];
    return {
      id: this.uid("VIS-SNBT-CART"), subtes: "PK", aspek: "Aljabar & Fungsi",
      topik: "Persamaan Garis Lurus di Bidang Kartesius (Visual Engine)", kesulitan: "Sedang",
      visualType: "svg-cartesian", visualSvg: svg, svg: svg, visualData: { xInt, yInt },
      soal: `Perhatikan grafik garis lurus pada bidang koordinat Kartesius di atas yang memotong sumbu Y di (0, ${yInt}) dan sumbu X di (${xInt}, 0). Persamaan garis tersebut adalah...`,
      opsi, kunci: 0,
      tips: "Rumus cepat garis memotong (0, a) dan (b, 0): ax + by = a·b!",
      pembahasan: `Dengan titik potong sumbu Y di (0, ${yInt}) dan sumbu X di (${xInt}, 0), berlaku ${yInt}x + ${xInt}y = ${yInt} × ${xInt} ⇒ ${eq}.`,
      sumberReferensi: "VisualQuestionEngine — Aljabar & Fungsi SNPMB", isGenerated: true
    };
  }

  // --- SNBT 3: Diagram Venn Literasi Data / Penalaran Matematika ---
  static snbtVennDiagram() {
    const both = this.randInt(8, 16);
    const onlyA = this.randInt(10, 22);
    const onlyB = this.randInt(9, 20);
    const outside = this.randInt(4, 10);
    const total = onlyA + both + onlyB + outside;
    const svg = `<svg viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram Venn">
      <rect x="10" y="10" width="360" height="165" rx="10" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6"/>
      <text x="22" y="30" font-size="12" font-weight="700" fill="currentColor">S = ${total} siswa</text>
      <circle cx="145" cy="96" r="58" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="2.5"/>
      <circle cx="225" cy="96" r="58" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2.5"/>
      <text x="112" y="52" font-size="12" font-weight="700" fill="#2563eb">Sains (A)</text>
      <text x="225" y="52" font-size="12" font-weight="700" fill="#10b981">Sosial (B)</text>
      <text x="122" y="102" font-size="16" font-weight="800" text-anchor="middle" fill="currentColor">${onlyA}</text>
      <text x="185" y="102" font-size="16" font-weight="800" text-anchor="middle" fill="#d97706">x</text>
      <text x="248" y="102" font-size="16" font-weight="800" text-anchor="middle" fill="currentColor">${onlyB}</text>
      <text x="325" y="158" font-size="14" font-weight="700" fill="currentColor">${outside}</text>
    </svg>`;
    const opsi = [
      `${both} siswa`, `${both + 2} siswa`, `${Math.max(1, both - 2)} siswa`, `${both + 4} siswa`, `${outside + both} siswa`
    ];
    return {
      id: this.uid("VIS-SNBT-VENN"), subtes: "PM", aspek: "Penalaran Matematika - Himpunan & Data",
      topik: "Analisis Diagram Venn (Visual Engine)", kesulitan: "Mudah",
      visualType: "svg-venn", visualSvg: svg, svg: svg, visualData: { total, onlyA, onlyB, both, outside },
      soal: `Diagram Venn di atas menunjukkan survei minat klub belajar dari ${total} siswa. Diketahui ${onlyA} siswa hanya menyukai Sains, ${onlyB} siswa hanya menyukai Sosial, dan ${outside} siswa tidak menyukai keduanya. Banyak siswa yang menyukai keduanya (x) adalah...`,
      opsi, kunci: 0,
      tips: "Total semesta S = (hanya A) + (irisan x) + (hanya B) + (luar).",
      pembahasan: `x = ${total} - (${onlyA} + ${onlyB} + ${outside}) = ${total} - ${onlyA + onlyB + outside} = ${both} siswa.`,
      sumberReferensi: "VisualQuestionEngine — Penalaran Matematika SNPMB", isGenerated: true
    };
  }

  static generateForMode(mode, count = 3) {
    const out = [];
    const stanGens = [() => this.stanFiguralRotation(), () => this.stanFiguralOddOneOut(), () => this.stanDataBarChart()];
    const snbtGens = [() => this.snbtGeometryTriangle(), () => this.snbtCartesianGraph(), () => this.snbtVennDiagram()];
    const pool = mode === "SNBT" ? snbtGens : stanGens;
    for (let i = 0; i < count; i++) out.push(pool[i % pool.length]());
    return out;
  }
}

// --- EKSPANSI BANK SOAL UTBK-SNBT (+51 SOAL BARU = 100 SOAL BAWAAN) ---
const EXTRA_SNBT_QUESTIONS = [
  // PU (8 soal)
  { id: "SNBT-PU-08", subtes: "PU", aspek: "Penalaran Deduktif", topik: "Silogisme Hipotetis & Kontraposisi", kesulitan: "Sedang", soal: "Jika curah hujan tinggi, maka debit sungai meningkat. Jika debit sungai meningkat, maka pintu air dibuka. Hari ini pintu air tidak dibuka. Simpulan yang paling tepat adalah...", opsi: ["Curah hujan tidak tinggi", "Curah hujan tinggi tetapi sungai surut", "Debit sungai meningkat drastis", "Pintu air rusak", "Tidak dapat disimpulkan"], kunci: 0, tips: "Gunakan rantai p → q → r dan Modus Tollens (~r → ~p).", pembahasan: "Karena pintu air tidak dibuka (~r), maka debit sungai tidak meningkat (~q), sehingga curah hujan tidak tinggi (~p).", sumberReferensi: "Framework TPS SNPMB" },
  { id: "SNBT-PU-09", subtes: "PU", aspek: "Penalaran Induktif", topik: "Memperlemah Argumen", kesulitan: "Sulit", soal: "Sebuah studi menyimpulkan bahwa penggunaan transportasi umum secara langsung menurunkan tingkat stres pekerja karena waktu tempuh lebih dapat diprediksi. Manakah pernyataan yang paling MEMPERLEMAH simpulan tersebut?", opsi: ["Sebagian besar responden pengguna transportasi umum dalam studi tersebut bekerja dengan jam kerja fleksibel yang memang rendah stres", "Tarif transportasi umum lebih hemat dibandingkan biaya parkir mobil pribadi", "Banyak pekerja menggunakan waktu di kereta untuk membaca buku", "Jumlah armada bus kota bertambah 20% tahun ini", "Pekerja pengguna kendaraan pribadi lebih sering terkena kemacetan"], kunci: 0, tips: "Cari variabel perancu (confounding variable) yang menjelaskan penurunan stres bukan karena transportasi umum.", pembahasan: "Pernyataan kunci menunjukkan faktor perancu lain (jam kerja fleksibel) sebagai penyebab rendahnya stres, sehingga melemahkan klaim kausalitas langsung.", sumberReferensi: "Framework TPS Penalaran Umum SNPMB" },
  { id: "SNBT-PU-10", subtes: "PU", aspek: "Penalaran Kuantitatif", topik: "Deret Bilangan & Pola", kesulitan: "Sedang", soal: "Perhatikan barisan bilangan: 4, 9, 19, 39, 79, ... Bilangan selanjutnya adalah...", opsi: ["159", "149", "158", "160", "139"], kunci: 0, tips: "Cek pola ×2 + 1 pada tiap suku.", pembahasan: "4×2+1=9, 9×2+1=19, 19×2+1=39, 39×2+1=79, maka 79×2+1 = 159.", sumberReferensi: "Framework TPS Penalaran Umum SNPMB" },
  { id: "SNBT-PU-11", subtes: "PU", aspek: "Penalaran Deduktif", topik: "Negasi Pernyataan Majemuk", kesulitan: "Sedang", soal: "Ingkaran (negasi) yang sah dari pernyataan 'Semua siswa kelas XII mengikuti simulasi UTBK dan membawa kartu peserta' adalah...", opsi: ["Ada siswa kelas XII yang tidak mengikuti simulasi UTBK atau tidak membawa kartu peserta", "Semua siswa kelas XII tidak mengikuti simulasi UTBK dan tidak membawa kartu peserta", "Ada siswa kelas XII yang tidak mengikuti simulasi UTBK dan membawa kartu peserta", "Tidak ada siswa kelas XII yang membawa kartu peserta", "Semua siswa kelas XII membawa kartu peserta tetapi tidak ikut simulasi"], kunci: 0, tips: "Negasi 'Semua' = 'Ada/Beberapa'; negasi 'dan' = 'atau' (Hukum De Morgan).", pembahasan: "Negasi dari ∀x(P(x) ∧ Q(x)) adalah ∃x(~P(x) ∨ ~Q(x)).", sumberReferensi: "Logika Matematika & TPS PU" },
  { id: "SNBT-PU-12", subtes: "PU", aspek: "Penalaran Induktif", topik: "Kualitas Simpulan Data", kesulitan: "Sedang", soal: "Dalam 5 tahun terakhir, penjualan buku elektronik meningkat 15% per tahun, sementara penjualan buku cetak turun 4% per tahun. Simpulan yang PASTI BENAR berdasarkan data tersebut adalah...", opsi: ["Laju pertumbuhan persentase buku elektronik lebih tinggi dibandingkan buku cetak dalam 5 tahun terakhir", "Jumlah total buku elektronik yang terjual kini melebihi buku cetak", "Toko buku cetak akan tutup seluruhnya dalam 3 tahun ke depan", "Pembaca muda tidak lagi membeli buku cetak", "Harga buku elektronik jauh lebih murah daripada buku cetak"], kunci: 0, tips: "Persentase kenaikan tidak otomatis berarti volume absolutnya lebih besar.", pembahasan: "Data hanya membandingkan laju persentase perubahan, bukan volume awal absolut.", sumberReferensi: "Framework TPS SNPMB" },
  { id: "SNBT-PU-13", subtes: "PU", aspek: "Penalaran Kuantitatif", topik: "Perbandingan Proporsi", kesulitan: "Mudah", soal: "Sebuah mesin mencetak 120 lembar dalam 4 menit. Dengan kecepatan sama, waktu yang dibutuhkan untuk mencetak 450 lembar adalah...", opsi: ["15 menit", "12 menit", "16 menit", "18 menit", "14 menit"], kunci: 0, tips: "Kecepatan = 120/4 = 30 lembar/menit -> 450/30 = 15 menit.", pembahasan: "450 ÷ 30 = 15 menit.", sumberReferensi: "Framework TPS SNPMB" },
  { id: "SNBT-PU-14", subtes: "PU", aspek: "Penalaran Deduktif", topik: "Syarat Perlu & Cukup", kesulitan: "Sulit", soal: "Seseorang hanya dapat mendaftar beasiswa unggulan jika memiliki nilai rata-rata minimal 85. Rani tidak memiliki nilai rata-rata minimal 85. Simpulan yang tepat adalah...", opsi: ["Rani tidak dapat mendaftar beasiswa unggulan", "Rani tetap dapat mendaftar dengan surat rekomendasi", "Rani pasti mendaftar beasiswa jalur lain", "Semua pemilik nilai di atas 85 pasti diterima beasiswa", "Rani memiliki nilai 84"], kunci: 0, tips: "'Hanya jika' berarti syarat mutlak (mendaftar → nilai ≥ 85). Dengan Modus Tollens, nilai < 85 → tidak dapat mendaftar.", pembahasan: "Karena nilai ≥ 85 adalah syarat perlu, tidak terpenuhinya syarat tersebut memastikan Rani tidak dapat mendaftar.", sumberReferensi: "Framework TPS SNPMB" },
  { id: "SNBT-PU-15", subtes: "PU", aspek: "Penalaran Kuantitatif", topik: "Aritmetika Sosial Cepat", kesulitan: "Mudah", soal: "Harga sebuah tas setelah diskon 25% adalah Rp150.000,00. Harga tas sebelum diskon adalah...", opsi: ["Rp200.000,00", "Rp187.500,00", "Rp175.000,00", "Rp225.000,00", "Rp190.000,00"], kunci: 0, tips: "75% = 3/4 dari harga awal -> Harga awal = (4/3) × 150.000 = 200.000.", pembahasan: "0,75 × H = 150.000 ⇒ H = 150.000 / 0,75 = Rp200.000,00.", sumberReferensi: "Framework TPS SNPMB" },

  // PPU (7 soal)
  { id: "SNBT-PPU-08", subtes: "PPU", aspek: "Makna Kata & Semantik", topik: "Makna Kontekstual", kesulitan: "Sedang", soal: "Dalam kalimat 'Kebijakan fiskal tersebut menjadi katalisator pemulihan ekonomi daerah', kata 'katalisator' bermakna...", opsi: ["Sesuatu yang mempercepat terjadinya perubahan atau proses", "Penghambat utama pertumbuhan ekonomi", "Laporan evaluasi akhir tahun", "Bantuan dana tunai langsung", "Peraturan sanksi administratif"], kunci: 0, tips: "Dalam kimia maupun kiasan bahasa, katalisator = pemicu/pemercepat proses.", pembahasan: "Menurut KBBI VI, katalisator adalah seseorang atau sesuatu yang menyebabkan terjadinya perubahan dan menimbulkan kejadian baru atau mempercepat suatu peristiwa.", sumberReferensi: "KBBI VI & Framework PPU SNPMB" },
  { id: "SNBT-PPU-09", subtes: "PPU", aspek: "Relasi Makna", topik: "Hiponim & Hipernim", kesulitan: "Mudah", soal: "Pasangan kata yang memiliki hubungan hipernim–hiponim (umum–khusus) yang tepat adalah...", opsi: ["Bunga : Anggrek", "Panas : Dingin", "Buku : Halaman", "Dokter : Rumah Sakit", "Mobil : Roda"], kunci: 0, tips: "Hipernim = kata umum (bunga), hiponim = jenis khususnya (anggrek).", pembahasan: "Anggrek adalah salah satu jenis bunga (hubungan hipernim–hiponim), sedangkan mobil–roda adalah hubungan bagian–keseluruhan (meronim).", sumberReferensi: "Framework PPU SNPMB" },
  { id: "SNBT-PPU-10", subtes: "PPU", aspek: "Morfologi", topik: "Makna Imbuhan ke-...-an", kesulitan: "Sedang", soal: "Makna imbuhan ke-...-an pada kata 'kehujanan' dalam kalimat 'Mereka kehujanan di perjalanan' sepadan dengan makna imbuhan pada kata...", opsi: ["kedinginan", "keadilan", "kerajaan", "kementerian", "kebersihan"], kunci: 0, tips: "'Kehujanan' bermakna mengalami/terkena sesuatu secara tidak sengaja (seperti 'kedinginan', 'kepanasan').", pembahasan: "Konfiks ke-...-an pada 'kehujanan' dan 'kedinginan' sama-sama menyatakan makna menderita/terkena keadaan.", sumberReferensi: "Tata Bahasa Baku Bahasa Indonesia" },
  { id: "SNBT-PPU-11", subtes: "PPU", aspek: "Frasa & Klausa", topik: "Pola Frasa Setara", kesulitan: "Sulit", soal: "Frasa 'rumah sakit jiwa' memiliki pola struktur yang paling dekat dengan frasa...", opsi: ["kantor pos pusat", "sangat indah sekali", "sedang membaca buku", "telah pergi kemarin", "dua ekor ayam"], kunci: 0, tips: "Keduanya adalah frasa nomina endosentris atributif dengan inti di depan (DM).", pembahasan: "'Rumah sakit jiwa' dan 'kantor pos pusat' sama-sama tersusun dari inti nomina yang diterangkan oleh pewatas di belakangnya.", sumberReferensi: "Framework PPU SNPMB" },
  { id: "SNBT-PPU-12", subtes: "PPU", aspek: "Sikap Penulis", topik: "Nada/Tone Paragraf", kesulitan: "Sedang", soal: "Bacalah kutipan: 'Meski inovasi kecerdasan buatan menjanjikan efisiensi luar biasa, penerapannya tanpa regulasi etika yang kuat berisiko memperlebar ketimpangan sosial.' Sikap penulis pada kalimat tersebut adalah...", opsi: ["Kritis dan berhati-hati", "Apatis dan menolak total", "Sangat antusias tanpa syarat", "Pesimistis ekstrem", "Sarkastis"], kunci: 0, tips: "Penulis mengakui manfaat ('menjanjikan efisiensi') sekaligus mengingatkan risiko ('berisiko memperlebar ketimpangan') -> kritis & berhati-hati.", pembahasan: "Penggunaan konjungsi konsesif 'Meski' menunjukkan keseimbangan analisis yang kritis dan hati-hati.", sumberReferensi: "Framework PPU SNPMB" },
  { id: "SNBT-PPU-13", subtes: "PPU", aspek: "Makna Kata", topik: "Kata Berkonotasi Netral", kesulitan: "Mudah", soal: "Di antara kata-kata berikut yang memiliki makna sekelompok, manakah yang berkonotasi paling netral?", opsi: ["meninggal", "gugur", "tewas", "mangkat", "mati"], kunci: 0, tips: "Gugur/mangkat = bernilai rasa tinggi/hormat; tewas = tragis; meninggal = paling netral dalam ragam formal.", pembahasan: "Kata 'meninggal' lazim digunakan secara netral dalam bahasa Indonesia baku untuk manusia.", sumberReferensi: "KBBI VI & Framework PPU SNPMB" },
  { id: "SNBT-PPU-14", subtes: "PPU", aspek: "Kohesi & Koherensi", topik: "Hubungan Antarkalimat", kesulitan: "Sedang", soal: "'Pemanasan global mempercepat pencairan es kutub. ______, permukaan air laut di berbagai wilayah pesisir terus meningkat.' Konjungsi antarkalimat yang paling tepat mengisi rumpang adalah...", opsi: ["Akibatnya", "Sebaliknya", "Meskipun demikian", "Akan tetapi", "Sementara itu"], kunci: 0, tips: "Kalimat 1 adalah sebab, kalimat 2 adalah akibat -> 'Akibatnya'.", pembahasan: "Hubungan sebab-akibat antarkalimat ditandai secara tepat oleh konjungsi 'Akibatnya'.", sumberReferensi: "EYD V & Framework PPU SNPMB" },

  // PBM (7 soal)
  { id: "SNBT-PBM-08", subtes: "PBM", aspek: "EYD Edisi V", topik: "Penulisan Bentuk Terikat", kesulitan: "Mudah", soal: "Penulisan gabungan kata bentuk terikat yang tepat sesuai EYD Edisi V adalah...", opsi: ["pascasarjana, nonformal, antarkota", "pasca sarjana, non formal, antar kota", "pasca-sarjana, nonformal, antarkota", "pascasarjana, non-formal, antar-kota", "pascasarjana, non formal, antarkota"], kunci: 0, tips: "Bentuk terikat (pasca-, non-, antar-, sub-, tuna-) ditulis SERANGKAI tanpa tanda hubung jika diikuti kata dasar huruf kecil.", pembahasan: "Sesuai EYD V, bentuk terikat ditulis serangkai dengan kata berikutnya: pascasarjana, nonformal, antarkota.", sumberReferensi: "EYD Edisi V, Badan Bahasa" },
  { id: "SNBT-PBM-09", subtes: "PBM", aspek: "EYD Edisi V", topik: "Penulisan Partikel 'pun'", kesulitan: "Sedang", soal: "Penggunaan partikel 'pun' yang benar sesuai EYD Edisi V terdapat pada kalimat...", opsi: ["Apa pun yang terjadi, kita harus tetap menjaga kejujuran.", "Walaupun hujan deras, ia tetap berangkat kesekolah.", "Satu kalipun ia belum pernah melanggar aturan kampus.", "Bagaimanapun juga, masalah itu harus diselesaikan bersama.", "Siapapun dilarang merokok di dalam ruang ujian."], kunci: 0, tips: "Partikel 'pun' ditulis TERPISAH ('apa pun', 'siapa pun', 'satu kali pun'), kecuali pada kata penghubung yang sudah padu (walaupun, meskipun, bagaimanapun — hindari pengecoh yang memuat kesalahan ejaan seperti 'kesekolah', 'kalipun', 'siapapun', atau pleonasme 'bagaimanapun juga').", pembahasan: "'Apa pun' ditulis terpisah karena bukan konjungsi padu, dan seluruh ejaan pada kalimat kunci tersebut baku.", sumberReferensi: "EYD Edisi V — Partikel" },
  { id: "SNBT-PBM-10", subtes: "PBM", aspek: "Kalimat Efektif", topik: "Kelogisan & Kehematan Kalimat", kesulitan: "Sedang", soal: "Manakah kalimat berikut yang paling efektif?", opsi: ["Untuk mempersingkat waktu, marilah kita mulai acara ini.", "Demi menghemat waktu, mari kita langsung memulai acara ini.", "Kepada para hadirin sekalian dimohon untuk berdiri.", "Waktu dan tempat kami persilakan kepada pembicara.", "Banyak siswa-siswa yang mendaftar pada jalur SNBT."], kunci: 1, tips: "Waktu tidak bisa 'dipersingkat', melainkan 'dihemat'; hindari 'para hadirin sekalian', 'banyak siswa-siswa', dan 'waktu dipersilakan'.", pembahasan: "Kalimat 'Demi menghemat waktu, mari kita langsung memulai acara ini.' logis ('menghemat waktu') dan hemat kata tanpa pleonasme.", sumberReferensi: "Pedoman Kalimat Efektif, Badan Bahasa" },
  { id: "SNBT-PBM-11", subtes: "PBM", aspek: "EYD Edisi V", topik: "Huruf Miring (Italic)", kesulitan: "Mudah", soal: "Sesuai EYD Edisi V, huruf miring digunakan untuk hal-hal berikut, KECUALI...", opsi: ["Menuliskan nama lembaga resmi negara", "Menuliskan judul buku atau surat kabar dalam kalimat", "Menegaskan huruf atau bagian kata tertentu", "Menuliskan ungkapan bahasa asing yang belum diserap", "Menuliskan istilah bahasa daerah yang belum masuk KBBI"], kunci: 0, tips: "Nama lembaga resmi negara ditulis dengan huruf kapital tegak, bukan huruf miring.", pembahasan: "EYD V menetapkan huruf miring untuk judul karya, penegasan huruf/kata, dan kata/ungkapan bahasa daerah atau bahasa asing.", sumberReferensi: "EYD Edisi V — Huruf Miring" },
  { id: "SNBT-PBM-12", subtes: "PBM", aspek: "Struktur Kalimat", topik: "Inti Kalimat Panjang", kesulitan: "Sulit", soal: "Perhatikan kalimat: 'Penelitian terbaru yang dilakukan oleh tim ilmuwan dari tiga universitas ternama di Indonesia menemukan bahwa pola tidur teratur meningkatkan daya ingat jangka panjang.' Inti kalimat tersebut adalah...", opsi: ["Penelitian menemukan pola tidur meningkatkan daya ingat", "Tim ilmuwan dari tiga universitas ternama di Indonesia", "Pola tidur teratur di tiga universitas ternama", "Penelitian terbaru dilakukan oleh tim ilmuwan", "Daya ingat jangka panjang meningkat secara alami"], kunci: 0, tips: "Hilangkan anak kalimat perluasan subjek ('yang dilakukan oleh...') untuk melihat S-P-O utamanya.", pembahasan: "Subjek = Penelitian; Predikat = menemukan; Objek = bahwa pola tidur teratur meningkatkan daya ingat.", sumberReferensi: "Framework PBM SNPMB" },
  { id: "SNBT-PBM-13", subtes: "PBM", aspek: "EYD Edisi V", topik: "Penulisan Bilangan", kesulitan: "Sedang", soal: "Penulisan bilangan dalam teks yang sesuai dengan EYD Edisi V adalah...", opsi: ["Sebanyak 15 peserta mengikuti lomba debat tingkat nasional.", "15 peserta mengikuti lomba debat tingkat nasional.", "Panitia membeli dua puluh lima kursi, tiga puluh meja, dan empat puluh papan.", "Dia menonton drama itu sampai ke tiga kalinya.", "Harga buku itu Rp. 75.000,- per eksemplar."], kunci: 0, tips: "Angka tidak boleh di awal kalimat (B salah); perincian pakai angka (C salah); 'ketiga' serangkai (D salah); 'Rp75.000,00' tanpa titik setelah Rp (E salah).", pembahasan: "Kalimat kunci benar karena menghindari angka di awal kalimat dengan menambahkan kata 'Sebanyak'.", sumberReferensi: "EYD Edisi V — Angka dan Bilangan" },
  { id: "SNBT-PBM-14", subtes: "PBM", aspek: "Tanda Baca", topik: "Penggunaan Titik Dua (:)", kesulitan: "Mudah", soal: "Penggunaan tanda titik dua (:) yang tepat terdapat pada kalimat...", opsi: ["Mereka memerlukan perabot rumah tangga: kursi, meja, dan lemari.", "Kita memerlukan: kursi, meja, dan lemari.", "Hanya ada dua pilihan: hidup atau mati, dan keduanya berat.", "Ibu membeli: beras, gula, dan minyak goreng.", "Peserta membawa: pensil, penghapus, serta penggaris."], kunci: 0, tips: "Tanda titik dua dipakai di akhir pernyataan LENGKAP yang diikuti pemerincian, bukan langsung setelah predikat transitif ('memerlukan:', 'membeli:').", pembahasan: "Kalimat yang tepat memiliki pernyataan lengkap ('Mereka memerlukan perabot rumah tangga') sebelum tanda titik dua dan pemerincian.", sumberReferensi: "EYD Edisi V — Tanda Titik Dua" },

  // PK (7 soal + visual)
  { id: "SNBT-PK-08", subtes: "PK", aspek: "Kecukupan Data (Data Sufficiency)", topik: "Menentukan Nilai Variabel", kesulitan: "Sulit", soal: "Berapakah nilai dari x + y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 2x + 2y = 18\n(2) x - y = 3", opsi: ["Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup", "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup", "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup", "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup", "Pernyataan (1) dan (2) tidak cukup untuk menjawab pertanyaan"], kunci: 0, tips: "Uji (1) sendiri: bagi 2 langsung dapat x + y = 9 (Cukup!). Uji (2) sendiri: x - y = 3 tidak memberi nilai x + y.", pembahasan: "Dari pernyataan (1), 2(x + y) = 18 ⇒ x + y = 9, sehingga (1) saja sudah cukup.", sumberReferensi: "Framework Pengetahuan Kuantitatif SNPMB" },
  { id: "SNBT-PK-09", subtes: "PK", aspek: "Aljabar & Fungsi", topik: "Fungsi Komposisi", kesulitan: "Sedang", soal: "Diketahui f(x) = 2x + 3 dan g(x) = x - 4. Nilai dari (f ∘ g)(6) adalah...", opsi: ["7", "11", "9", "5", "15"], kunci: 0, tips: "Hitung dari dalam: g(6) = 6 - 4 = 2, lalu masukkan ke f(2).", pembahasan: "g(6) = 2, sehingga f(g(6)) = f(2) = 2(2) + 3 = 7.", sumberReferensi: "Framework Pengetahuan Kuantitatif SNPMB" },
  { id: "SNBT-PK-10", subtes: "PK", aspek: "Bilangan", topik: "Sifat Keterbagian", kesulitan: "Sedang", soal: "Jika bilangan bulat positif n dibagi 5 bersisa 3, maka sisa pembagian (2n + 4) oleh 5 adalah...", opsi: ["0", "1", "2", "3", "4"], kunci: 0, tips: "Trik cepat: ambil nilai n paling kecil yang memenuhi, misal n = 3! Maka 2(3) + 4 = 10, dibagi 5 bersisa 0.", pembahasan: "Misalkan n = 5k + 3. Maka 2n + 4 = 10k + 10 = 5(2k + 2), habis dibagi 5 (sisa 0).", sumberReferensi: "Framework Pengetahuan Kuantitatif SNPMB" },
  { id: "SNBT-PK-11", subtes: "PK", aspek: "Geometri", topik: "Sudut pada Garis Sejajar", kesulitan: "Mudah", soal: "Dua garis sejajar dipotong oleh sebuah garis transversal sehingga membentuk dua sudut dalam sepihak yang besarnya (3x + 15)° dan (2x + 15)°. Nilai x adalah...", opsi: ["30", "25", "35", "20", "45"], kunci: 0, tips: "Jumlah dua sudut dalam sepihak = 180°.", pembahasan: "(3x + 15) + (2x + 15) = 180 ⇒ 5x + 30 = 180 ⇒ 5x = 150 ⇒ x = 30.", sumberReferensi: "Framework Pengetahuan Kuantitatif SNPMB" },
  { id: "SNBT-PK-12", subtes: "PK", aspek: "Matriks & Aljabar", topik: "Determinan Matriks 2×2", kesulitan: "Sedang", soal: "Diketahui matriks A = [[4, 3], [2, x]]. Jika determinan matriks A sama dengan 14, maka nilai x adalah...", opsi: ["5", "4", "6", "3", "7"], kunci: 0, tips: "det(A) = ad - bc = 4x - 6 = 14.", pembahasan: "4x - (3)(2) = 14 ⇒ 4x = 20 ⇒ x = 5.", sumberReferensi: "Framework Pengetahuan Kuantitatif SNPMB" },
  { id: "SNBT-PK-13", subtes: "PK", aspek: "Peluang & Kombinatorika", topik: "Aturan Pengisian Tempat", kesulitan: "Sedang", soal: "Dari angka 1, 2, 3, 4, 5 akan disusun bilangan terdiri dari 3 angka berbeda yang kurang dari 400. Banyak bilangan yang dapat dibentuk adalah...", opsi: ["36", "48", "60", "24", "30"], kunci: 0, tips: "Ratusan hanya boleh {1, 2, 3} = 3 pilihan; puluhan sisa 4 pilihan; satuan sisa 3 pilihan -> 3 × 4 × 3.", pembahasan: "Banyak bilangan = 3 × 4 × 3 = 36 bilangan.", sumberReferensi: "Framework Pengetahuan Kuantitatif SNPMB" },
  { id: "SNBT-PK-14", subtes: "PK", aspek: "Perbandingan Kuantitas P & Q", topik: "Eksponen & Akar", kesulitan: "Sedang", soal: "Diketahui P = 2⁴ + 3³ dan Q = 5² + 4². Hubungan yang tepat antara kuantitas P dan Q adalah...", opsi: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Informasi tidak cukup"], kunci: 0, tips: "Hitung langsung: P = 16 + 27 = 43; Q = 25 + 16 = 41.", pembahasan: "P = 43 dan Q = 41, sehingga P > Q.", sumberReferensi: "Framework Pengetahuan Kuantitatif SNPMB" },

  // LBI (7 soal)
  { id: "SNBT-LBI-08", subtes: "LBI", aspek: "Literasi Teks Informasi", topik: "Gagasan Utama Bacaan", kesulitan: "Sedang", soal: "Bacalah teks: 'Pertanian vertikal di perkotaan memanfaatkan sistem hidroponik bertingkat yang mampu menghemat penggunaan air hingga 90% dibandingkan pertanian konvensional. Selain mengurangi jarak distribusi pangan, metode ini juga menjaga pasokan sayuran segar sepanjang tahun tanpa bergantung pada musim.' Gagasan utama paragraf tersebut adalah...", opsi: ["Keunggulan pertanian vertikal perkotaan dalam efisiensi air dan ketahanan pasokan pangan", "Mahalnya biaya instalasi sistem hidroponik bertingkat di kota besar", "Ketergantungan petani tradisional terhadap perubahan musim", "Jarak distribusi pangan dari desa ke kota semakin panjang", "Jenis sayuran yang cocok ditanam secara konvensional"], kunci: 0, tips: "Gabungkan ide kalimat pertama dan kedua: seluruh kalimat memaparkan keunggulan pertanian vertikal.", pembahasan: "Paragraf tersebut secara utuh menjelaskan keunggulan pertanian vertikal (hemat air 90%, pangkas distribusi, pasokan sepanjang tahun).", sumberReferensi: "Framework Literasi Bahasa Indonesia SNPMB" },
  { id: "SNBT-LBI-09", subtes: "LBI", aspek: "Literasi Teks Informasi", topik: "Evaluasi Pernyataan Sesuai Teks", kesulitan: "Sedang", soal: "Merujuk teks pertanian vertikal pada soal sebelumnya, pernyataan yang TIDAK sesuai dengan isi bacaan adalah...", opsi: ["Pertanian vertikal membutuhkan pasokan air yang jauh lebih banyak daripada pertanian biasa", "Sistem hidroponik bertingkat dapat diterapkan di wilayah perkotaan", "Pertanian vertikal membantu memangkas jarak distribusi pangan", "Pasokan sayuran dari pertanian vertikal tidak bergantung pada musim", "Penghematan air pada sistem ini dapat mencapai 90%"], kunci: 0, tips: "Cek kata pembalik makna: teks menyebut 'menghemat air hingga 90%', bukan membutuhkan lebih banyak.", pembahasan: "Pernyataan bahwa pertanian vertikal membutuhkan pasokan air lebih banyak bertentangan langsung dengan informasi teks yang menyatakan hemat air hingga 90%.", sumberReferensi: "Framework Literasi Bahasa Indonesia SNPMB" },
  { id: "SNBT-LBI-10", subtes: "LBI", aspek: "Literasi Teks Sastra", topik: "Amanat & Nilai Sosial", kesulitan: "Mudah", soal: "Bacalah kutipan cerpen: 'Meski warung kopinya kecil dan hanya berdinding kayu, Pak Darma selalu menyisihkan sebagian keuntungannya setiap Jumat untuk membeli buku tulis bagi anak-anak di gang belakang.' Nilai yang paling menonjol dalam kutipan tersebut adalah...", opsi: ["Kepedulian sosial dan kedermawanan di tengah keterbatasan", "Ambisi memperluas usaha kuliner", "Ketegasan dalam menegakkan disiplin keluarga", "Persaingan dagang antarpedagang kecil", "Kegemaran membaca buku sastra"], kunci: 0, tips: "Fokus pada tindakan tokoh: menyisihkan keuntungan meski hidup sederhana.", pembahasan: "Tindakan Pak Darma mencerminkan nilai sosial berupa kepedulian dan kedermawanan terhadap pendidikan anak-anak sekitar.", sumberReferensi: "Framework Literasi Bahasa Indonesia SNPMB" },
  { id: "SNBT-LBI-11", subtes: "LBI", aspek: "Literasi Teks Informasi", topik: "Makna Istilah Ilmiah", kesulitan: "Sedang", soal: "Dalam wacana kesehatan masyarakat: 'Pemberian imunisasi massal bertujuan membentuk kekebalan kelompok (herd immunity) guna memutus rantai penularan penyakit menular.' Maksud frasa 'memutus rantai penularan' adalah...", opsi: ["Menghentikan penyebaran penyakit dari satu individu ke individu lainnya", "Menghapus seluruh jenis virus dari muka bumi dalam sekejap", "Membatasi mobilitas seluruh penduduk secara permanen", "Mengganti pengobatan medis dengan terapi herbal", "Menurunkan biaya produksi obat-obatan di rumah sakit"], kunci: 0, tips: "Rantai penularan = alur perpindahan penyakit antarorang.", pembahasan: "Memutus rantai penularan berarti mencegah patogen berpindah dari orang terinfeksi ke orang sehat.", sumberReferensi: "Framework Literasi Bahasa Indonesia SNPMB" },
  { id: "SNBT-LBI-12", subtes: "LBI", aspek: "Literasi Teks Informasi", topik: "Inferensi Kausal", kesulitan: "Sulit", soal: "Teks: 'Ketika literasi keuangan masyarakat rendah, tawaran investasi ilegal berimbal hasil tidak wajar mudah menarik banyak korban.' Inferensi paling logis yang dapat ditarik adalah...", opsi: ["Peningkatan edukasi literasi keuangan dapat membantu menekan jumlah korban investasi ilegal", "Semua masyarakat berpendidikan tinggi pasti terhindar dari penipuan", "Investasi legal selalu menawarkan imbal hasil yang sangat tinggi", "Otoritas keuangan tidak perlu mengawasi lembaga investasi", "Masyarakat tidak membutuhkan produk investasi jangka panjang"], kunci: 0, tips: "Jika sebab (literasi rendah) memicu masalah, maka perbaikan sebab (edukasi literasi) membantu menekan masalah.", pembahasan: "Pernyataan mengenai peningkatan edukasi literasi keuangan merupakan inferensi paling logis dan proporsional tanpa melebih-lebihkan klaim teks.", sumberReferensi: "Framework Literasi Bahasa Indonesia SNPMB" },
  { id: "SNBT-LBI-13", subtes: "LBI", aspek: "Literasi Teks Informasi", topik: "Tujuan Penulis", kesulitan: "Sedang", soal: "Teks: 'Sebelum membuang sampah elektronik seperti baterai dan ponsel bekas, masyarakat perlu memilahnya secara khusus karena kandungan logam beratnya dapat mencemari air tanah.' Tujuan utama penulis menyampaikan informasi tersebut adalah...", opsi: ["Mengajak masyarakat mengelola sampah elektronik secara bijak demi mencegah pencemaran", "Melarang masyarakat membeli perangkat elektronik baru", "Mempromosikan merek baterai ramah lingkungan tertentu", "Menjelaskan sejarah perkembangan industri ponsel pintar", "Menghitung kerugian ekonomi akibat kerusakan air tanah"], kunci: 0, tips: "Kata 'perlu memilahnya' menandakan tujuan persuasif-edukatif.", pembahasan: "Penulis bertujuan mengedukasi dan mengajak masyarakat memilah sampah elektronik agar tidak mencemari lingkungan.", sumberReferensi: "Framework Literasi Bahasa Indonesia SNPMB" },
  { id: "SNBT-LBI-14", subtes: "LBI", aspek: "Literasi Teks Informasi", topik: "Fakta vs Opini", kesulitan: "Mudah", soal: "Manakah kalimat berikut yang merupakan FAKTA objektif?", opsi: ["Indonesia memiliki lebih dari 17.000 pulau yang tersebar dari Sabang sampai Merauke.", "Destinasi wisata bahari Indonesia adalah yang paling indah di seluruh dunia.", "Pemerintah sebaiknya segera membangun jembatan penghubung di semua pulau kecil.", "Liburan ke pantai jauh lebih menyenangkan daripada mendaki gunung.", "Kualitas pelayanan transportasi laut saat ini dirasa masih kurang memuaskan."], kunci: 0, tips: "Fakta dapat diverifikasi datanya dan bebas kata sifat subjektif ('paling indah', 'sebaiknya', 'lebih menyenangkan').", pembahasan: "Jumlah pulau di Indonesia merupakan data geografis faktual yang dapat diverifikasi.", sumberReferensi: "Framework Literasi Bahasa Indonesia SNPMB" },

  // LBE (7 soal)
  { id: "SNBT-LBE-08", subtes: "LBE", aspek: "Reading Comprehension", topik: "Main Idea of Passage", kesulitan: "Sedang", soal: "Read the passage: 'Urban green spaces, such as public parks and tree-lined avenues, play a crucial role in mitigating the urban heat island effect. Beyond cooling city temperatures, these areas also support mental well-being by offering residents peaceful environments for recreation.' What is the main idea of the passage?", opsi: ["Urban green spaces provide both environmental cooling and mental health benefits", "Public parks are too expensive for most municipal governments to maintain", "Tree-lined avenues cause traffic congestion in dense cities", "Mental well-being depends solely on outdoor physical exercise", "Urban heat islands only occur in tropical countries"], kunci: 0, tips: "Gabungkan kalimat 1 (cooling) dan kalimat 2 (mental well-being).", pembahasan: "Teks menekankan dua manfaat utama ruang terbuka hijau perkotaan: menurunkan suhu kota dan mendukung kesehatan mental.", sumberReferensi: "Framework Literasi Bahasa Inggris SNPMB" },
  { id: "SNBT-LBE-09", subtes: "LBE", aspek: "Vocabulary in Context", topik: "Synonym in Academic Text", kesulitan: "Mudah", soal: "In the passage above ('...play a crucial role in mitigating the urban heat island effect...'), the word 'mitigating' is closest in meaning to...", opsi: ["reducing", "worsening", "ignoring", "creating", "measuring"], kunci: 0, tips: "'Mitigate' = mengurangi/meredakan dampak negatif ('reduce / alleviate').", pembahasan: "Dalam konteks lingkungan, 'mitigating' berarti mengurangi keparahan dampak.", sumberReferensi: "Framework Literasi Bahasa Inggris SNPMB" },
  { id: "SNBT-LBE-10", subtes: "LBE", aspek: "Reading Comprehension", topik: "Inference Question", kesulitan: "Sulit", soal: "Read the excerpt: 'While digital textbooks offer interactive quizzes and instant search features, several cognitive studies reveal that students reading long academic chapters on paper tend to retain complex details better due to spatial memory cues.' What can be inferred from the excerpt?", opsi: ["Both digital and printed textbooks have distinct advantages depending on the learning task", "Digital textbooks should be completely banned from university campuses", "Printed books are always faster to search for specific keywords", "Students never learn anything from interactive digital quizzes", "Spatial memory cues only work for mathematics textbooks"], kunci: 0, tips: "Hindari opsi ekstrem ('always', 'never', 'completely banned'). Pilih simpulan seimbang.", pembahasan: "Teks menunjukkan kelebihan masing-masing media (interaktif/pencarian pada digital vs retensi bacaan panjang pada kertas).", sumberReferensi: "Framework Literasi Bahasa Inggris SNPMB" },
  { id: "SNBT-LBE-11", subtes: "LBE", aspek: "Reading Comprehension", topik: "Reference Question", kesulitan: "Mudah", soal: "Read the sentence: 'Coral reefs shelter nearly a quarter of all marine species, yet rising ocean temperatures threaten their survival.' The word 'their' refers to...", opsi: ["coral reefs'", "ocean temperatures'", "all marine species' exclusively", "coastal cities'", "scientists'"], kunci: 0, tips: "Cek subjek utama klausa pertama: 'Coral reefs'.", pembahasan: "Kata ganti posesif 'their' merujuk pada subjek utama kalimat, yakni 'coral reefs' (terumbu karang).", sumberReferensi: "Framework Literasi Bahasa Inggris SNPMB" },
  { id: "SNBT-LBE-12", subtes: "LBE", aspek: "Reading Comprehension", topik: "Author's Purpose", kesulitan: "Sedang", soal: "Read the excerpt: 'To prevent burnout during intense exam preparation, educators advise students to divide study sessions into focused 45-minute blocks followed by short breaks, rather than cramming overnight.' What is the author's primary purpose?", opsi: ["To recommend an effective study strategy that prevents exhaustion", "To criticize students who prefer studying at night", "To prove that exams should be shorter than 45 minutes", "To advertise a paid time-management application", "To describe the biological structure of the human brain"], kunci: 0, tips: "Perhatikan frasa 'To prevent burnout... educators advise...' -> memberi rekomendasi strategi belajar.", pembahasan: "Penulis bertujuan merekomendasikan strategi belajar terjadwal untuk mencegah kelelahan (burnout).", sumberReferensi: "Framework Literasi Bahasa Inggris SNPMB" },
  { id: "SNBT-LBE-13", subtes: "LBE", aspek: "Reading Comprehension", topik: "Detail Question (NOT Mentioned)", kesulitan: "Sedang", soal: "Read the excerpt: 'Renewable energy adoption has accelerated globally due to falling solar panel costs, supportive government incentives, and growing corporate climate commitments.' Which factor is NOT mentioned as a driver of renewable energy adoption?", opsi: ["A sudden ban on all electric vehicles", "Decreasing prices of solar panels", "Government policy incentives", "Corporate commitments to climate goals", "Global shift toward clean power"], kunci: 0, tips: "Cocokkan ketiga faktor di teks: (1) falling solar costs, (2) government incentives, (3) corporate commitments.", pembahasan: "Pelarangan kendaraan listrik tidak disebutkan dalam teks.", sumberReferensi: "Framework Literasi Bahasa Inggris SNPMB" },
  { id: "SNBT-LBE-14", subtes: "LBE", aspek: "Vocabulary in Context", topik: "Academic Transition", kesulitan: "Mudah", soal: "'The prototype passed all laboratory safety tests; ______, engineers decided to conduct additional field trials before mass production.' Which transition best completes the sentence?", opsi: ["nevertheless", "therefore", "consequently", "similarly", "for example"], kunci: 0, tips: "Sudah lulus uji lab, NAMUN tetap dilakukan uji lapangan tambahan -> butuh penanda kontras ('nevertheless / however').", pembahasan: "'Nevertheless' (meskipun demikian) tepat menunjukkan kontras antara kelulusan uji lab dan keputusan uji tambahan.", sumberReferensi: "Framework Literasi Bahasa Inggris SNPMB" },

  // PM (8 soal)
  { id: "SNBT-PM-08", subtes: "PM", aspek: "Aritmetika Kontekstual", topik: "Tarif Parkir Progresif", kesulitan: "Mudah", soal: "Tarif parkir sebuah gedung adalah Rp5.000,00 untuk 2 jam pertama dan Rp2.000,00 untuk setiap jam berikutnya (bagian jam dibulatkan ke atas). Jika Dika memarkir mobil dari pukul 09.15 hingga pukul 13.45, total biaya parkir yang harus dibayar adalah...", opsi: ["Rp11.000,00", "Rp9.000,00", "Rp13.000,00", "Rp10.000,00", "Rp12.000,00"], kunci: 0, tips: "Durasi = 4 jam 30 menit -> dibulatkan ke atas menjadi 5 jam = 2 jam pertama (5.000) + 3 jam tambahan (3 × 2.000).", pembahasan: "09.15 ke 13.45 = 4,5 jam → dibulatkan 5 jam. Biaya = 5.000 + 3(2.000) = Rp11.000,00.", sumberReferensi: "Framework Penalaran Matematika SNPMB" },
  { id: "SNBT-PM-09", subtes: "PM", aspek: "Statistika & Peluang", topik: "Peluang Pengambilan Acak", kesulitan: "Sedang", soal: "Dalam sebuah kotak terdapat 5 bola merah, 3 bola biru, dan 2 bola kuning. Jika diambil 1 bola secara acak, peluang terambilnya bola BUKAN kuning adalah...", opsi: ["4/5", "1/5", "3/10", "1/2", "7/10"], kunci: 0, tips: "Total bola = 10; bukan kuning = 5 + 3 = 8 -> 8/10 = 4/5.", pembahasan: "P(bukan kuning) = (5 + 3) / 10 = 8/10 = 4/5.", sumberReferensi: "Framework Penalaran Matematika SNPMB" },
  { id: "SNBT-PM-10", subtes: "PM", aspek: "Fungsi & Pemodelan", topik: "Titik Impas (Break-Even Point)", kesulitan: "Sedang", soal: "Sebuah usaha katering memiliki biaya tetap Rp1.200.000,00 per bulan dan biaya produksi Rp15.000,00 per kotak. Jika setiap kotak dijual Rp25.000,00, banyak kotak minimal yang harus terjual dalam sebulan agar mencapai titik impas (BEP) adalah...", opsi: ["120 kotak", "80 kotak", "100 kotak", "150 kotak", "60 kotak"], kunci: 0, tips: "Margin per kotak = 25.000 - 15.000 = 10.000. BEP = Biaya Tetap / Margin = 1.200.000 / 10.000.", pembahasan: "25.000n = 1.200.000 + 15.000n ⇒ 10.000n = 1.200.000 ⇒ n = 120 kotak.", sumberReferensi: "Framework Penalaran Matematika SNPMB" },
  { id: "SNBT-PM-11", subtes: "PM", aspek: "Geometri Kontekstual", topik: "Pemasangan Keramik Lantai", kesulitan: "Sedang", soal: "Lantai sebuah ruang kelas berukuran panjang 8 m dan lebar 6 m akan dipasangi ubin keramik berbentuk persegi berukuran 40 cm × 40 cm. Banyak ubin keramik minimal yang dibutuhkan adalah...", opsi: ["300 buah", "240 buah", "360 buah", "400 buah", "250 buah"], kunci: 0, tips: "Ubah ke cm: (800 × 600) / (40 × 40) = 20 × 15 = 300.", pembahasan: "Banyak ubin = (800/40) × (600/40) = 20 × 15 = 300 buah.", sumberReferensi: "Framework Penalaran Matematika SNPMB" },
  { id: "SNBT-PM-12", subtes: "PM", aspek: "Barisan & Deret", topik: "Pertumbuhan Tabungan Aritmetika", kesulitan: "Sedang", soal: "Nadia menabung Rp50.000,00 pada minggu pertama dan selalu menambah tabungannya sebesar Rp10.000,00 setiap minggu berikutnya (minggu ke-2 Rp60.000, dst.). Total tabungan Nadia setelah 10 minggu adalah...", opsi: ["Rp950.000,00", "Rp900.000,00", "Rp1.000.000,00", "Rp850.000,00", "Rp1.050.000,00"], kunci: 0, tips: "S₁₀ = (10/2) × [2(50.000) + 9(10.000)] = 5 × 190.000.", pembahasan: "Deret aritmetika a = 50.000, b = 10.000, n = 10: S₁₀ = 5 × (100.000 + 90.000) = Rp950.000,00.", sumberReferensi: "Framework Penalaran Matematika SNPMB" },
  { id: "SNBT-PM-13", subtes: "PM", aspek: "Rasio & Skala", topik: "Skala Peta & Luas Wilayah", kesulitan: "Sulit", soal: "Pada sebuah peta berskala 1 : 200.000, sebuah kawasan hutan digambarkan berbentuk persegi panjang berukuran 3 cm × 2 cm. Luas sebenarnya kawasan hutan tersebut adalah...", opsi: ["24 km²", "12 km²", "48 km²", "6 km²", "120 km²"], kunci: 0, tips: "1 cm di peta = 2 km sebenarnya! Maka panjang = 6 km, lebar = 4 km -> Luas = 6 × 4 = 24 km².", pembahasan: "200.000 cm = 2 km. Ukuran asli = (3×2 km) × (2×2 km) = 6 km × 4 km = 24 km².", sumberReferensi: "Framework Penalaran Matematika SNPMB" },
  { id: "SNBT-PM-14", subtes: "PM", aspek: "Kecepatan & Debit", topik: "Pengisian Bak Air Dua Keran", kesulitan: "Sedang", soal: "Keran A dapat mengisi penuh sebuah bak dalam 20 menit, sedangkan keran B dapat mengisinya dalam 30 menit. Jika kedua keran dibuka bersamaan sejak bak kosong, bak akan penuh dalam waktu...", opsi: ["12 menit", "15 menit", "10 menit", "25 menit", "18 menit"], kunci: 0, tips: "t = (20 × 30) / (20 + 30) = 600 / 50 = 12 menit.", pembahasan: "1/t = 1/20 + 1/30 = 5/60 = 1/12 ⇒ t = 12 menit.", sumberReferensi: "Framework Penalaran Matematika SNPMB" },
  { id: "SNBT-PM-15", subtes: "PM", aspek: "Statistika", topik: "Median Data Frekuensi", kesulitan: "Sedang", soal: "Nilai kuis 9 siswa adalah: 70, 85, 65, 90, 75, 80, 75, 95, 85. Median dari data nilai tersebut adalah...", opsi: ["80", "75", "85", "77,5", "82,5"], kunci: 0, tips: "Urutkan dari terkecil lalu ambil data ke-5 (tengah dari 9 data).", pembahasan: "Urutan: 65, 70, 75, 75, [80], 85, 85, 90, 95. Data ke-5 adalah 80.", sumberReferensi: "Framework Penalaran Matematika SNPMB" }
];

// Masukkan soal ekspansi + 3 soal visual bawaan ke SNBT_QUESTIONS, serta 3 soal visual bawaan ke STATIC_QUESTIONS
SNBT_QUESTIONS.push(...EXTRA_SNBT_QUESTIONS, ...VisualQuestionEngine.generateForMode("SNBT", 4));
STATIC_QUESTIONS.push(...VisualQuestionEngine.generateForMode("STAN", 3));

// Tambahkan materi & LKS ekstra ke Perpustakaan Materi UTBK-SNBT
if (typeof SNBT_CONCEPT_CARDS !== "undefined") {
  SNBT_CONCEPT_CARDS.push(
    {
      sub: "PK & PM",
      badge: "badge-pk",
      title: "Strategi Data Sufficiency (Kecukupan Data) & Visual Grafik",
      desc: "1) Uji Pernyataan (1) SECARA TERPISAH tanpa mengingat (2). 2) Uji Pernyataan (2) SECARA TERPISAH. 3) Hanya gabungkan (1)+(2) jika keduanya gagal sendiri. 4) Untuk grafik Kartesius, ingat rumus cepat garis memotong (0,a) dan (b,0): ax + by = ab. Untuk Diagram Venn, selalu gunakan Total = Hanya A + Irisan + Hanya B + Luar."
    },
    {
      sub: "LBI & LBE",
      badge: "badge-lbi",
      title: "Teknik Skimming & Eliminasi Jebakan Ekstrem pada Teks Panjang",
      desc: "Baca pertanyaan lebih dulu sebelum membaca wacana panjang! Waspadai opsi jawaban yang memakai kata ekstrem ('selalu', 'tidak pernah', 'semua', 'only', 'never', 'banned') karena dalam literasi SNPMB jawaban benar hampir selalu bersifat proporsional dan berbasis bukti eksplisit atau inferensi logis teks."
    }
  );
}
if (typeof SNBT_LKS1_ITEMS !== "undefined") {
  SNBT_LKS1_ITEMS.push(
    { q: "Bentuk penulisan gabungan terikat yang baku sesuai EYD V:", opts: ["pascasarjana", "pasca sarjana", "pasca-sarjana"], ans: "pascasarjana" },
    { q: "Penulisan partikel 'pun' yang benar sesuai EYD V:", opts: ["apa pun", "apapun", "apa-pun"], ans: "apa pun" }
  );
}
if (typeof SNBT_LKS2_ITEMS !== "undefined") {
  SNBT_LKS2_ITEMS.push(
    { label: "PK (Garis Lurus)", prompt: "Garis memotong (0, 3) dan (4, 0). Nilai gradien (m) garis tersebut adalah ___", ans: "-0.75", exp: "m = (0 - 3) / (4 - 0) = -3/4 = -0,75." },
    { label: "PM (Titik Impas)", prompt: "Biaya tetap Rp1.000.000, margin untung Rp20.000/unit. BEP tercapai pada ___ unit", ans: "50", exp: "BEP = 1.000.000 / 20.000 = 50 unit." }
  );
}

// --- EXTEND APP OBJECT DENGAN VISUAL RENDERER, GEMINI 2.5 FLASH + FALLBACK, & IMPOR OCR ---
Object.assign(app, {
  aiConfig: { apiKey: "", model: "gemini-2.5-flash" },

  renderQuestionVisual(q) {
    const rawSvg = q.visualSvg || q.svg || "";
    if (!rawSvg) return "";
    const safe = VisualQuestionEngine.sanitizeSvg(rawSvg);
    if (!safe) return "";
    return `<div class="svg-box">${safe}</div>`;
  },

  loadCustomAndAiSettings() {
    try {
      const ai = JSON.parse(localStorage.getItem("rj_ai_config") || "null");
      if (ai) this.aiConfig = { apiKey: ai.apiKey || "", model: ai.model || "gemini-2.5-flash" };
      const keyEl = document.getElementById("geminiApiKeyInput");
      const modEl = document.getElementById("geminiModelSelect");
      if (keyEl) keyEl.value = this.aiConfig.apiKey;
      if (modEl) modEl.value = this.aiConfig.model;

      const cStan = JSON.parse(localStorage.getItem("custom_questions_stan") || "[]");
      const cSnbt = JSON.parse(localStorage.getItem("custom_questions_snbt") || "[]");
      if (Array.isArray(cStan) && cStan.length) this.stanPool.unshift(...cStan);
      if (Array.isArray(cSnbt) && cSnbt.length) this.snbtPool.unshift(...cSnbt);
      this.updateHomeCards();
    } catch (e) { console.warn("loadCustomAndAiSettings:", e); }
  },

  saveAiSettings() {
    const apiKey = (document.getElementById("geminiApiKeyInput")?.value || "").trim();
    const model = document.getElementById("geminiModelSelect")?.value || "gemini-2.5-flash";
    this.aiConfig = { apiKey, model };
    localStorage.setItem("rj_ai_config", JSON.stringify(this.aiConfig));
    const st = document.getElementById("aiSettingsStatus");
    if (st) { st.textContent = `✅ Tersimpan (Model: ${model})`; setTimeout(() => { st.textContent = ""; }, 3500); }
  },

  generateVisualQuestions() {
    const mode = this.activeMode || "STAN";
    const batch = VisualQuestionEngine.generateForMode(mode, 3).map(q => this.shuffleQuestionOptions(q));
    if (mode === "SNBT") this.snbtPool.unshift(...batch);
    else this.stanPool.unshift(...batch);
    this.applyStudyFilters();
    this.updateHomeCards();
  },

  async generateAIQuestions() {
    const btn = document.getElementById("btnGenAI");
    const mode = this.activeMode || "STAN";
    const sub = document.getElementById("studySubtes")?.value || "ALL";
    const apiKey = (this.aiConfig && this.aiConfig.apiKey) ? this.aiConfig.apiKey.trim() : "";

    if (!apiKey) {
      // Graceful fallback ke generator offline + visual jika API Key belum diisi
      this.generateVisualQuestions();
      alert("Info: Gemini API Key belum diisi di tab Pengaturan. Sistem otomatis menggunakan Generator Soal Bergambar Offline (+3 soal baru ditambahkan).");
      return;
    }

    if (btn) { btn.disabled = true; btn.textContent = "⏳ Memuat AI..."; }
    const primary = this.aiConfig.model || "gemini-2.5-flash";
    const fallbackOrder = [primary, "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"]
      .filter((v, i, a) => a.indexOf(v) === i);

    const promptText = `Buat 3 soal latihan HOTS berbahasa Indonesia untuk mode ${mode} (subtes: ${sub === "ALL" ? (mode === "SNBT" ? "PK/PM/PU" : "TIU/TWK/TKP") : sub}).
Kembalikan HANYA JSON array valid tanpa markdown. Setiap objek wajib memiliki field:
"subtes", "aspek", "topik", "kesulitan" ("Mudah"|"Sedang"|"Sulit"), "soal", "opsi" (array tepat 5 string), "kunci" (integer 0-4), "tips", "pembahasan", "sumberReferensi", dan opsional "visualSvg" (berisi kode <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">...</svg> yang bersih, adaptif dengan currentColor, tanpa script, khusus untuk soal figural/geometri/grafik).`;

    let parsed = null;
    let usedModel = null;
    for (const modelName of fallbackOrder) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: { temperature: 0.7, responseMimeType: "application/json" }
          })
        });
        if (!res.ok) continue;
        const data = await res.json();
        const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const cleaned = txt.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
        const arr = JSON.parse(cleaned);
        if (Array.isArray(arr) && arr.length > 0) {
          parsed = arr;
          usedModel = modelName;
          break;
        }
      } catch (err) {
        console.warn(`Model ${modelName} gagal, mencoba fallback...`, err);
      }
    }

    if (btn) { btn.disabled = false; btn.textContent = "✨ +3 Soal AI"; }

    if (parsed) {
      const normalized = parsed.map((q, idx) => {
        const safeSvg = q.visualSvg ? VisualQuestionEngine.sanitizeSvg(q.visualSvg) : "";
        return this.shuffleQuestionOptions({
          id: `AI-${mode}-${Date.now()}-${idx}`,
          subtes: q.subtes || (mode === "SNBT" ? "PK" : "TIU"),
          aspek: q.aspek || "Latihan AI",
          topik: (q.topik || "Soal AI") + ` (${usedModel})`,
          kesulitan: q.kesulitan || "Sedang",
          soal: String(q.soal || ""),
          opsi: Array.isArray(q.opsi) && q.opsi.length === 5 ? q.opsi.map(String) : ["A","B","C","D","E"],
          kunci: Number.isInteger(q.kunci) ? q.kunci : 0,
          tips: q.tips || "Analisis kata kunci soal dengan teliti.",
          pembahasan: q.pembahasan || "Lihat kunci jawaban yang tepat.",
          sumberReferensi: q.sumberReferensi || `Generated by ${usedModel}`,
          visualSvg: safeSvg,
          svg: safeSvg,
          isGenerated: true
        });
      });
      if (mode === "SNBT") this.snbtPool.unshift(...normalized);
      else this.stanPool.unshift(...normalized);
      this.applyStudyFilters();
      this.updateHomeCards();
    } else {
      // Fallback akhir ke VisualQuestionEngine offline agar aplikasi tidak pernah error
      this.generateVisualQuestions();
      alert("Model AI sedang tidak tersedia/limit. Sistem otomatis beralih ke Generator Soal Bergambar Offline (+3 soal baru ditambahkan).");
    }
  },

  handleImportFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const ta = document.getElementById("importTextArea");
      if (ta) ta.value = e.target.result || "";
    };
    reader.readAsText(file, "utf-8");
  },

  parseOcrQuestions(rawText, defaultSubtes) {
    const trimmed = rawText.trim();
    if (!trimmed) return [];
    // 1) Cek apakah JSON array
    if (trimmed.startsWith("[")) {
      try {
        const arr = JSON.parse(trimmed);
        if (Array.isArray(arr)) {
          return arr.filter(q => q && q.soal && Array.isArray(q.opsi) && q.opsi.length >= 4).map((q, i) => ({
            id: q.id || `IMP-${Date.now()}-${i}`,
            subtes: q.subtes || defaultSubtes,
            aspek: q.aspek || "Impor Bank Soal",
            topik: q.topik || "Soal Impor OCR/JSON",
            kesulitan: q.kesulitan || "Sedang",
            soal: String(q.soal),
            opsi: q.opsi.slice(0, 5).map(String),
            kunci: Number.isInteger(q.kunci) ? q.kunci : 0,
            tips: q.tips || "Cermati kalimat inti dan eliminasi pengecoh.",
            pembahasan: q.pembahasan || "Sesuai kunci jawaban hasil impor.",
            sumberReferensi: q.sumberReferensi || "Impor Pengguna (OCR/JSON)",
            visualSvg: q.visualSvg ? VisualQuestionEngine.sanitizeSvg(q.visualSvg) : "",
            svg: q.visualSvg ? VisualQuestionEngine.sanitizeSvg(q.visualSvg) : ""
          }));
        }
      } catch (e) {}
    }
    // 2) Parser Teks OCR bernomor (1. ... A. ... B. ... C. ... D. ... E. ...)
    const blocks = trimmed.split(/(?:^|\n)\s*\d+[\.\)]\s+/).map(b => b.trim()).filter(Boolean);
    const out = [];
    const letterMap = { A: 0, B: 1, C: 2, D: 3, E: 4 };
    blocks.forEach((blk, idx) => {
      const optMatch = blk.match(/(?:^|\n)\s*A[\.\)]\s+([\s\S]*?)(?:\n\s*B[\.\)]\s+)([\s\S]*?)(?:\n\s*C[\.\)]\s+)([\s\S]*?)(?:\n\s*D[\.\)]\s+)([\s\S]*?)(?:\n\s*E[\.\)]\s+)([\s\S]*?)(?=\n\s*(?:Kunci|Jawaban|Pembahasan)\s*:|$)/i);
      if (!optMatch) return;
      const soalPart = blk.slice(0, optMatch.index).trim();
      if (!soalPart) return;
      const opsi = [optMatch[1], optMatch[2], optMatch[3], optMatch[4], optMatch[5]].map(s => s.trim());
      const kunciM = blk.match(/(?:Kunci|Jawaban)\s*:\s*([A-E])/i);
      const pembM = blk.match(/Pembahasan\s*:\s*([\s\S]*)$/i);
      const kunci = kunciM ? (letterMap[kunciM[1].toUpperCase()] ?? 0) : 0;
      out.push({
        id: `OCR-${Date.now()}-${idx}`,
        subtes: defaultSubtes,
        aspek: "Impor OCR PDF",
        topik: "Soal Hasil OCR Pengguna",
        kesulitan: "Sedang",
        soal: soalPart,
        opsi,
        kunci,
        tips: "Periksa kata kunci pada narasi soal.",
        pembahasan: pembM ? pembM[1].trim() : `Kunci jawaban: ${["A","B","C","D","E"][kunci]}.`,
        sumberReferensi: "Impor Teks OCR Pengguna"
      });
    });
    return out;
  },

  importCustomQuestions() {
    const raw = document.getElementById("importTextArea")?.value || "";
    const targetMode = document.getElementById("importTargetMode")?.value || "SNBT";
    const defSub = document.getElementById("importDefaultSubtes")?.value || (targetMode === "SNBT" ? "PU" : "TIU");
    const st = document.getElementById("importStatus");
    const parsed = this.parseOcrQuestions(raw, defSub);
    if (!parsed.length) {
      if (st) { st.style.color = "var(--danger)"; st.textContent = "❌ Tidak ada soal valid terdeteksi. Pastikan format bernomor 1. ... A-E atau JSON."; }
      return;
    }
    const key = targetMode === "SNBT" ? "custom_questions_snbt" : "custom_questions_stan";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    const merged = [...parsed, ...existing];
    localStorage.setItem(key, JSON.stringify(merged));
    if (targetMode === "SNBT") this.snbtPool.unshift(...parsed);
    else this.stanPool.unshift(...parsed);
    this.updateHomeCards();
    if (this.activeMode === targetMode) this.applyStudyFilters();
    if (st) { st.style.color = "var(--success)"; st.textContent = `✅ Berhasil mengimpor ${parsed.length} soal ke Mode ${targetMode}!`; }
  },

  clearImportedQuestions() {
    if (!confirm("Hapus semua soal hasil impor OCR/JSON dari browser?")) return;
    localStorage.removeItem("custom_questions_stan");
    localStorage.removeItem("custom_questions_snbt");
    this.initPools();
    this.updateHomeCards();
    if (this.activeMode) this.applyStudyFilters();
    const st = document.getElementById("importStatus");
    if (st) { st.style.color = "var(--warning)"; st.textContent = "🗑️ Soal impor telah dihapus."; }
  }
});

// Panggil loadCustomAndAiSettings setelah app.init()
const _origInit = app.init.bind(app);
app.init = function() {
  _origInit();
  this.loadCustomAndAiSettings();
};


/* ============================================================================
   UPGRADE PATCH v7:
   1. ProceduralAIGEngine (100% Non-AI Parametric SVG Generator + SVG Options)
   2. 4 Fitur Sains Belajar: Smart Mistake Bank (2x Streak), SVG Analytics Dashboard,
      Bookmark & Export Catatan, dan Pomodoro Focus Timer (25/5 menit)
   3. 9 Referensi Internasional Terverifikasi (No. 29–37: AIG, Psikometri, Sains Belajar)
   ============================================================================ */

// Tambah 9 Referensi Internasional Terverifikasi (29-37)
if (typeof VERIFIED_REFERENCES !== "undefined" && VERIFIED_REFERENCES.length === 28) {
  VERIFIED_REFERENCES.push(
    { no: 29, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "Gierl, M. J., & Haladyna, T. M. (Eds.). (2013). Automatic Item Generation: Theory and Practice. New York: Routledge / Taylor & Francis. (Referensi utama algoritma pembangkit soal otomatis berbasis template/AIG)." },
    { no: 30, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "Matzen, L. E., Benz, Z. O., Dixon, K. R., Posey, J., Kroger, J. K., & Speed, A. E. (2010). Recreating Raven's: Software for systematically generating large numbers of Raven-like matrix problems with normed properties. Behavior Research Methods, 42(2), 525–541. (Springer / PubMed — dasar algoritma generate soal figural matriks tanpa AI)." },
    { no: 31, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "Arendasy, M. E., & Sommer, M. (2005). The effect of different types of perceptual manipulations on the dimensionality of automatically generated figural matrices. Intelligence, 33(3), 307–324. (Elsevier / Scopus — rujukan desain pengecoh/distractor soal figural)." },
    { no: 32, mode: "INTL", kat: "Metodologi AIG & Standar Teknis", text: "World Wide Web Consortium (W3C). Scalable Vector Graphics (SVG) 2 Specification (w3.org/TR/SVG2/) — Standar resmi rendering grafik vektor prosedural di browser." },
    { no: 33, mode: "INTL", kat: "Psikometri Ujian & HOTS Internasional", text: "OECD (2023). PISA 2022 Assessment and Analytical Framework (Mathematics, Reading, and Creative Thinking). Paris: OECD Publishing. (Rujukan internasional soal literasi & penalaran matematika HOTS yang selaras dengan SNBT)." },
    { no: 34, mode: "INTL", kat: "Psikometri Ujian & HOTS Internasional", text: "Embretson, S. E., & Reise, S. P. (2000). Item Response Theory for Psychologists. Mahwah, NJ: Lawrence Erlbaum Associates. (Referensi ilmiah sistem penilaian IRT yang digunakan dalam UTBK-SNBT)." },
    { no: 35, mode: "INTL", kat: "Psikometri Ujian & HOTS Internasional", text: "Anderson, L. W., & Krathwohl, D. R. (2001). A Taxonomy for Learning, Teaching, and Assessing: A Revision of Bloom's Taxonomy of Educational Objectives. New York: Longman. (Dasar perumusan soal tingkat tinggi / HOTS C4–C6)." },
    { no: 36, mode: "INTL", kat: "Sains Belajar Mandiri & Retensi Memori", text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention. Psychological Science, 17(3), 249–255. (SAGE / Google Scholar — landasan ilmiah fitur latihan berulang & Auto-Reset)." },
    { no: 37, mode: "INTL", kat: "Sains Belajar Mandiri & Retensi Memori", text: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving Students' Learning With Effective Learning Techniques: Promising Directions From Cognitive and Educational Psychology. Psychological Science in the Public Interest, 14(1), 4–58. (SAGE / Google Scholar — landasan ilmiah Practice Testing dan Distributed Practice)." }
  );
}

class ProceduralAIGEngine {
  static randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  static pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  static uid(prefix) { return `${prefix}-${Date.now()}-${this.randInt(1000, 9999)}`; }

  static _drawGlyph(cx, cy, shape, rot, count, fillStyle) {
    const color = "#2563eb";
    const accent = "#f59e0b";
    const fill = fillStyle === "solid" ? color : (fillStyle === "striped" ? "rgba(37,99,235,0.28)" : "none");
    let body = "";
    if (shape === "arrow") {
      body = `<line x1="0" y1="14" x2="0" y2="-16" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>
              <polygon points="0,-22 -6,-11 6,-11" fill="${fillStyle === 'outline' ? 'none' : color}" stroke="${color}" stroke-width="2"/>`;
    } else if (shape === "triangle") {
      body = `<polygon points="0,-18 -15,12 15,12" fill="${fill}" stroke="${color}" stroke-width="2.5"/>`;
    } else {
      body = `<polygon points="0,-17 15,0 0,17 -15,0" fill="${fill}" stroke="${color}" stroke-width="2.5"/>`;
    }
    let dots = "";
    for (let i = 0; i < count; i++) {
      const dx = -((count - 1) * 7) / 2 + i * 7;
      dots += `<circle cx="${dx}" cy="22" r="2.6" fill="${accent}"/>`;
    }
    return `<g transform="translate(${cx},${cy})"><g transform="rotate(${rot})">${body}</g>${dots}</g>`;
  }

  static _miniSvg(shape, rot, count, fillStyle) {
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="60" height="60" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      ${this._drawGlyph(32, 29, shape, rot, count, fillStyle)}
    </svg>`;
  }

  // --- STAN AIG 1: Matriks Raven 3x3 (Rotasi + Jumlah Elemen + Fill) ---
  static stanRavenMatrix3x3() {
    const shapes = ["arrow", "triangle", "diamond"];
    const fills = ["solid", "striped", "outline"];
    const shape = this.pick(shapes);
    const startRot = this.pick([0, 45, 90]);
    const stepCol = this.pick([45, 90]);
    const stepRow = this.pick([45, 90]);

    let cells = "";
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const x = 14 + c * 94, y = 12 + r * 84;
        if (r === 2 && c === 2) {
          cells += `<rect x="${x}" y="${y}" width="84" height="76" rx="8" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <text x="${x+42}" y="${y+49}" font-size="28" font-weight="800" text-anchor="middle" fill="#f59e0b">?</text>`;
        } else {
          const rot = (startRot + c * stepCol + r * stepRow) % 360;
          const cnt = (c + 1);
          const fl = fills[(r + c) % 3];
          cells += `<rect x="${x}" y="${y}" width="84" height="76" rx="8" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.65"/>
                    ${this._drawGlyph(x + 42, y + 34, shape, rot, cnt, fl)}`;
        }
      }
    }
    const svg = `<svg viewBox="0 0 302 272" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriks Pola 3x3 Raven">${cells}</svg>`;

    const ansRot = (startRot + 2 * stepCol + 2 * stepRow) % 360;
    const ansCnt = 3;
    const ansFill = fills[(2 + 2) % 3];
    const fillLabel = { solid: "penuh (solid)", striped: "arsir tipis", outline: "garis tepi kosong" };

    const candidates = [
      { rot: ansRot, cnt: ansCnt, fl: ansFill, desc: `Rotasi ${ansRot}°, 3 titik, isi ${fillLabel[ansFill]}` },
      { rot: (ansRot + 90) % 360, cnt: ansCnt, fl: ansFill, desc: `Rotasi ${(ansRot + 90) % 360}°, 3 titik, isi ${fillLabel[ansFill]}` },
      { rot: ansRot, cnt: 2, fl: ansFill, desc: `Rotasi ${ansRot}°, 2 titik, isi ${fillLabel[ansFill]}` },
      { rot: ansRot, cnt: ansCnt, fl: fills[(2 + 2 + 1) % 3], desc: `Rotasi ${ansRot}°, 3 titik, isi ${fillLabel[fills[(2 + 2 + 1) % 3]]}` },
      { rot: (ansRot + 180) % 360, cnt: 1, fl: fills[(2 + 2 + 2) % 3], desc: `Rotasi ${(ansRot + 180) % 360}°, 1 titik, isi ${fillLabel[fills[(2 + 2 + 2) % 3]]}` }
    ];

    return {
      id: this.uid("AIG-STAN-RAV"), subtes: "TIU", aspek: "Kemampuan Figural - Matriks 3×3",
      topik: "Matriks Pola 3×3 (AIG Raven-Style Offline)", kesulitan: "Sulit",
      visualType: "aig-raven-3x3", visualSvg: svg, svg: svg,
      soal: "Perhatikan matriks pola 3×3 di bawah ini yang mengikuti tiga aturan serentak (rotasi, jumlah titik kuning, dan pola isi/arsiran). Gambar yang tepat untuk melengkapi kotak kanan bawah (?) adalah...",
      opsi: candidates.map(c => c.desc),
      opsiSvg: candidates.map(c => this._miniSvg(shape, c.rot, c.cnt, c.fl)),
      kunci: 0,
      tips: `Pisahkan 3 aturan: (1) Kolom ke kanan berputar +${stepCol}°, baris ke bawah +${stepRow}°; (2) Jumlah titik per kolom selalu 1, 2, 3; (3) Pola isi bergeser siklik tiap kolom/baris.`,
      pembahasan: `Pada sel (baris 3, kolom 3): sudut = (${startRot}° + 2×${stepCol}° + 2×${stepRow}°) mod 360° = ${ansRot}°; jumlah titik kolom ke-3 = 3 titik; isi siklik = ${fillLabel[ansFill]}.`,
      sumberReferensi: "ProceduralAIGEngine — Matzen et al. (2010) & Arendasy & Sommer (2005)", isGenerated: true
    };
  }

  // --- STAN AIG 2: Analogi & Transformasi Pencerminan + Skala ---
  static stanMirrorAnalogy() {
    const mirrorAxis = this.pick(["horizontal", "vertical"]);
    const scaleDir = this.pick(["kecil", "besar"]);
    const rBig = scaleDir === "kecil" ? 22 : 13;
    const rSmall = scaleDir === "kecil" ? 13 : 22;
    const tx1 = mirrorAxis === "horizontal" ? "scale(-1,1)" : "scale(1,-1)";

    const drawL = (cx, cy, s, flip) => `<g transform="translate(${cx},${cy}) ${flip ? tx1 : ''} scale(${s})">
      <path d="M -12,-14 L -12,14 L 12,14" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="-12" cy="-14" r="3.5" fill="#f59e0b"/>
    </g>`;

    const s1 = scaleDir === "kecil" ? 1.15 : 0.72;
    const s2 = scaleDir === "kecil" ? 0.72 : 1.15;

    const svg = `<svg viewBox="0 0 440 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Analogi Transformasi Pencerminan dan Skala">
      <rect x="6" y="10" width="84" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      ${drawL(48, 52, s1, false)}
      <text x="103" y="58" font-size="20" font-weight="800" fill="currentColor">→</text>
      <rect x="122" y="10" width="84" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      ${drawL(164, 52, s2, true)}
      <text x="220" y="58" font-size="22" font-weight="800" fill="#2563eb">::</text>
      <rect x="242" y="10" width="84" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.7"/>
      <g transform="translate(284,52) scale(${s1})">
        <polygon points="-14,-14 -14,14 14,14" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="3"/>
        <circle cx="-14" cy="-14" r="3.5" fill="#f59e0b"/>
      </g>
      <text x="338" y="58" font-size="20" font-weight="800" fill="currentColor">→</text>
      <rect x="356" y="10" width="78" height="84" rx="8" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5,4"/>
      <text x="395" y="60" font-size="28" font-weight="800" text-anchor="middle" fill="#f59e0b">?</text>
    </svg>`;

    const triOpt = (sc, tf) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="60" height="60" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      <g transform="translate(32,32) ${tf} scale(${sc})">
        <polygon points="-14,-14 -14,14 14,14" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="3"/>
        <circle cx="-14" cy="-14" r="3.5" fill="#f59e0b"/>
      </g>
    </svg>`;

    const axisIndo = mirrorAxis === "horizontal" ? "pencerminan horizontal (kiri ↔ kanan)" : "pencerminan vertikal (atas ↔ bawah)";
    const wrongAxis = mirrorAxis === "horizontal" ? "scale(1,-1)" : "scale(-1,1)";
    const opts = [
      { desc: `Diperkecil/diperbesar (${scaleDir}) + ${axisIndo}`, svg: triOpt(s2, tx1) },
      { desc: `Ukuran tetap + ${axisIndo}`, svg: triOpt(s1, tx1) },
      { desc: `Ukuran menjadi lebih ${scaleDir} tanpa pencerminan`, svg: triOpt(s2, "") },
      { desc: `Ukuran menjadi lebih ${scaleDir} + pencerminan sumbu berlawanan`, svg: triOpt(s2, wrongAxis) },
      { desc: `Ukuran menjadi lebih ${scaleDir} + rotasi 180°`, svg: triOpt(s2, "rotate(180)") }
    ];

    return {
      id: this.uid("AIG-STAN-ANA"), subtes: "TIU", aspek: "Kemampuan Figural - Analogi",
      topik: "Analogi Transformasi Pencerminan & Skala (AIG Offline)", kesulitan: "Sedang",
      visualType: "aig-mirror-analogy", visualSvg: svg, svg: svg,
      soal: "Perhatikan pasangan gambar kiri untuk mengidentifikasi dua aturan transformasi geometrisnya (skala dan pencerminan), lalu terapkan aturan identik pada segitiga hijau di kanan:",
      opsi: opts.map(o => o.desc),
      opsiSvg: opts.map(o => o.svg),
      kunci: 0,
      tips: `Bandingkan pasangan kiri: bangun menjadi lebih ${scaleDir} dan mengalami ${axisIndo}.`,
      pembahasan: `Transformasi pasangan pertama terdiri atas perubahan skala menjadi lebih ${scaleDir} disertai ${axisIndo}. Diterapkan pada segitiga hijau menghasilkan Opsi benar dengan titik kuning berpindah sesuai sumbu cermin.`,
      sumberReferensi: "ProceduralAIGEngine — Gierl & Haladyna (2013)", isGenerated: true
    };
  }

  // --- STAN AIG 3: Odd One Out (Rotasi Identik vs Pencerminan Pelanggar Aturan) ---
  static stanOddOneOutAig() {
    const oddIdx = this.randInt(0, 4);
    const angles = [0, 90, 180, 270, 45];
    let boxes = "";
    for (let i = 0; i < 5; i++) {
      const x = 6 + i * 82;
      const isOdd = i === oddIdx;
      const tf = isOdd ? `scale(-1,1) rotate(${angles[i]})` : `rotate(${angles[i]})`;
      boxes += `<rect x="${x}" y="12" width="76" height="84" rx="8" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.7"/>
        <text x="${x+8}" y="26" font-size="11" font-weight="700" fill="currentColor">(${i+1})</text>
        <g transform="translate(${x+38},58) ${tf}">
          <path d="M -12,-16 L -12,14 L 12,14" fill="none" stroke="${isOdd ? '#2563eb' : '#2563eb'}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="12" cy="14" r="4" fill="#ef4444"/>
        </g>`;
    }
    const svg = `<svg viewBox="0 0 420 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ketidaksamaan Rotasi vs Pencerminan">${boxes}</svg>`;
    const ansNum = oddIdx + 1;
    const others = [1,2,3,4,5].filter(n => n !== ansNum);
    return {
      id: this.uid("AIG-STAN-ODD"), subtes: "TIU", aspek: "Kemampuan Figural - Ketidaksamaan",
      topik: "Ketidaksamaan Rotasi vs Pencerminan (AIG Offline)", kesulitan: "Sulit",
      visualType: "aig-odd-one-out", visualSvg: svg, svg: svg,
      soal: "Empat dari lima gambar berlabel (1) sampai (5) di atas merupakan hasil rotasi murni dari bangun yang sama di bidang datar, sedangkan satu gambar merupakan hasil pencerminan (melanggar aturan orientasi). Gambar yang berbeda adalah...",
      opsi: [
        `Gambar (${ansNum}), karena merupakan hasil pencerminan (orientasi terbalik)`,
        ...others.map(n => `Gambar (${n}), karena hanya diputar sebesar ${angles[n-1]}°`)
      ],
      kunci: 0,
      tips: "Bayangkan kamu berjalan dari ujung garis tanpa titik menuju sudut siku-siku: pada 4 gambar rotasi, titik merah selalu berada di sisi kiri arah jalanmu; pada 1 gambar pencerminan, titik merah berbalik ke sisi kanan!",
      pembahasan: `Keempat gambar selain (${ansNum}) tetap mempertahankan orientasi kiralitas yang sama walau diputar, sedangkan Gambar (${ansNum}) mengalami pencerminan (flip).`,
      sumberReferensi: "ProceduralAIGEngine — Arendasy & Sommer (2005)", isGenerated: true
    };
  }

  // --- SNBT AIG 1: Geometri Parametrik (Trapesium Siku-Siku / Segitiga / Lingkaran) ---
  static snbtGeometryParametric() {
    const mode = this.randInt(1, 3);
    if (mode === 1) {
      // Trapesium siku-siku dengan tripel Pythagoras
      const [h, diff, slant] = this.pick([[4, 3, 5], [8, 6, 10], [12, 5, 13]]);
      const a = this.randInt(6, 14);
      const b = a + diff;
      const luas = ((a + b) * h) / 2;
      const kel = a + b + h + slant;
      const svg = `<svg viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapesium Siku-Siku">
        <polygon points="75,45 215,45 285,155 75,155" fill="rgba(8,145,178,0.16)" stroke="#0891b2" stroke-width="3"/>
        <rect x="75" y="139" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"/>
        <text x="145" y="36" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">a = ${a} cm</text>
        <text x="180" y="176" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">b = ${b} cm</text>
        <text x="48" y="104" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">t = ${h} cm</text>
        <text x="278" y="96" font-size="13" font-weight="700" fill="#d97706">s = ?</text>
      </svg>`;
      return {
        id: this.uid("AIG-SNBT-TRAP"), subtes: "PK", aspek: "Geometri & Pengukuran",
        topik: "Luas & Keliling Trapesium Siku-Siku (AIG Offline)", kesulitan: "Sedang",
        visualType: "aig-trapezoid", visualSvg: svg, svg: svg,
        soal: `Perhatikan trapesium siku-siku di atas dengan panjang sisi sejajar a = ${a} cm dan b = ${b} cm serta tinggi t = ${h} cm. Luas dan keliling trapesium tersebut berturut-turut adalah...`,
        opsi: [
          `Luas ${luas} cm² dan Keliling ${kel} cm`,
          `Luas ${luas} cm² dan Keliling ${kel + 2} cm`,
          `Luas ${luas + h} cm² dan Keliling ${kel} cm`,
          `Luas ${luas * 2} cm² dan Keliling ${kel - 2} cm`,
          `Luas ${luas - h} cm² dan Keliling ${kel + 4} cm`
        ],
        kunci: 0,
        tips: `Selisih alas = ${b} - ${a} = ${diff} cm. Gunakan tripel Pythagoras (${h}, ${diff}, ${slant}) untuk sisi miring s = ${slant} cm!`,
        pembahasan: `Luas = ½ × (${a} + ${b}) × ${h} = ${luas} cm². Sisi miring s = √(${h}² + ${diff}²) = ${slant} cm. Keliling = ${a} + ${b} + ${h} + ${slant} = ${kel} cm.`,
        sumberReferensi: "ProceduralAIGEngine — OECD PISA (2023) & SNPMB PK", isGenerated: true
      };
    } else if (mode === 2) {
      // Juring Lingkaran
      const r = this.pick([7, 14, 21]);
      const angle = this.pick([60, 90, 120]);
      const luasJuring = Math.round((angle / 360) * (22 / 7) * r * r * 10) / 10;
      const rad = (angle * Math.PI) / 180;
      const x2 = 180 + Math.round(70 * Math.cos(-rad));
      const y2 = 105 + Math.round(70 * Math.sin(-rad));
      const svg = `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Juring Lingkaran">
        <circle cx="180" cy="105" r="70" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/>
        <path d="M 180 105 L 250 105 A 70 70 0 0 0 ${x2} ${y2} Z" fill="rgba(245,158,11,0.28)" stroke="#d97706" stroke-width="2.5"/>
        <text x="215" y="122" font-size="13" font-weight="700" fill="currentColor">r = ${r} cm</text>
        <text x="198" y="92" font-size="13" font-weight="800" fill="#d97706">${angle}°</text>
      </svg>`;
      const fmt = v => String(v).replace(".", ",");
      return {
        id: this.uid("AIG-SNBT-CIRC"), subtes: "PK", aspek: "Geometri & Pengukuran",
        topik: "Luas Juring Lingkaran (AIG Offline)", kesulitan: "Mudah",
        visualType: "aig-circle-sector", visualSvg: svg, svg: svg,
        soal: `Perhatikan lingkaran berjari-jari r = ${r} cm dengan daerah juring berarsir bersudut pusat ${angle}° (gunakan π = 22/7). Luas daerah juring berarsir tersebut adalah...`,
        opsi: [
          `${fmt(luasJuring)} cm²`,
          `${fmt(Math.round(luasJuring * 2 * 10)/10)} cm²`,
          `${fmt(Math.round((luasJuring + 11) * 10)/10)} cm²`,
          `${fmt(Math.round((luasJuring / 2) * 10)/10)} cm²`,
          `${fmt(Math.round((luasJuring + 22) * 10)/10)} cm²`
        ],
        kunci: 0,
        tips: `Luas juring = (${angle}° / 360°) × (22/7) × ${r}².`,
        pembahasan: `L = (${angle}/360) × (22/7) × ${r} × ${r} = ${fmt(luasJuring)} cm².`,
        sumberReferensi: "ProceduralAIGEngine — SNPMB Pengetahuan Kuantitatif", isGenerated: true
      };
    } else {
      // Segitiga jumlah sudut 180 derajat
      const xVal = this.randInt(15, 28);
      const a = 2, b = 3, c = 1;
      const rem = 180 - (a + b + c) * xVal;
      const angA = a * xVal, angB = b * xVal, angC = c * xVal + rem;
      const svg = `<svg viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sudut Segitiga">
        <polygon points="65,155 295,155 165,35" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="3"/>
        <text x="165" y="64" font-size="13" font-weight="700" text-anchor="middle" fill="#d97706">${a}x°</text>
        <text x="108" y="146" font-size="13" font-weight="700" fill="currentColor">${b}x°</text>
        <text x="220" y="146" font-size="13" font-weight="700" fill="currentColor">(x + ${rem})°</text>
      </svg>`;
      return {
        id: this.uid("AIG-SNBT-ANG"), subtes: "PK", aspek: "Geometri & Pengukuran",
        topik: "Jumlah Sudut Interior Segitiga (AIG Offline)", kesulitan: "Mudah",
        visualType: "aig-triangle-angle", visualSvg: svg, svg: svg,
        soal: `Berdasarkan segitiga pada gambar di atas yang memiliki besar sudut dalam ${a}x°, ${b}x°, dan (x + ${rem})°, besar sudut terbesar dalam segitiga tersebut adalah...`,
        opsi: [
          `${Math.max(angA, angB, angC)}°`,
          `${Math.min(angA, angB, angC)}°`,
          `${xVal}°`,
          `${Math.max(angA, angB, angC) + 10}°`,
          `${Math.max(angA, angB, angC) - 8}°`
        ],
        kunci: 0,
        tips: `Jumlah sudut segitiga = 180° ⇒ ${a}x + ${b}x + x + ${rem} = 180 ⇒ 6x = ${180 - rem} ⇒ x = ${xVal}.`,
        pembahasan: `6x + ${rem} = 180 ⇒ x = ${xVal}. Ketiga sudutnya adalah ${angA}°, ${angB}°, dan ${angC}°. Sudut terbesar adalah ${Math.max(angA, angB, angC)}°.`,
        sumberReferensi: "ProceduralAIGEngine — SNPMB Pengetahuan Kuantitatif", isGenerated: true
      };
    }
  }

  // --- SNBT AIG 2: Grafik Parabola pada Bidang Kartesius ---
  static snbtParabolaGraph() {
    const r1 = this.pick([-3, -2, -1]);
    const r2 = this.pick([2, 3, 4]);
    const bCoef = -(r1 + r2);
    const cCoef = r1 * r2;
    const vx = (r1 + r2) / 2;
    const vy = (vx - r1) * (vx - r2);
    const ox = 180, oy = 125, sc = 26;
    let pts = [];
    for (let x = r1 - 1; x <= r2 + 1; x += 0.25) {
      const y = (x - r1) * (x - r2);
      const px = ox + x * sc;
      const py = oy - y * (sc * 0.6);
      if (py >= 10 && py <= 185) pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    const svg = `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik Fungsi Kuadrat">
      <line x1="25" y1="${oy}" x2="335" y2="${oy}" stroke="currentColor" stroke-width="1.8"/>
      <line x1="${ox}" y1="12" x2="${ox}" y2="185" stroke="currentColor" stroke-width="1.8"/>
      <polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="3"/>
      <circle cx="${ox + r1*sc}" cy="${oy}" r="4.5" fill="#ef4444"/>
      <circle cx="${ox + r2*sc}" cy="${oy}" r="4.5" fill="#ef4444"/>
      <circle cx="${ox}" cy="${oy - cCoef*(sc*0.6)}" r="4.5" fill="#f59e0b"/>
      <text x="${ox + r1*sc - 18}" y="${oy - 10}" font-size="11" font-weight="700" fill="#ef4444">(${r1},0)</text>
      <text x="${ox + r2*sc + 4}" y="${oy - 10}" font-size="11" font-weight="700" fill="#ef4444">(${r2},0)</text>
      <text x="${ox + 7}" y="${oy - cCoef*(sc*0.6) + 4}" font-size="11" font-weight="700" fill="#d97706">(0,${cCoef})</text>
      <text x="340" y="${oy+4}" font-size="11" font-weight="700" fill="currentColor">X</text>
      <text x="${ox+6}" y="20" font-size="11" font-weight="700" fill="currentColor">Y</text>
    </svg>`;
    const fmtSign = n => n > 0 ? `+ ${n}` : (n < 0 ? `- ${Math.abs(n)}` : "");
    const eq = `f(x) = x² ${bCoef !== 0 ? fmtSign(bCoef) + 'x ' : ''}${fmtSign(cCoef)}`.replace(/\s+/g, " ").trim();
    const opsi = [
      eq,
      `f(x) = x² ${fmtSign(-bCoef)}x ${fmtSign(cCoef)}`,
      `f(x) = x² ${fmtSign(bCoef)}x ${fmtSign(-cCoef)}`,
      `f(x) = -x² ${fmtSign(bCoef)}x ${fmtSign(cCoef)}`,
      `f(x) = x² ${fmtSign(r1 + r2)}x ${fmtSign(r1 - r2)}`
    ];
    return {
      id: this.uid("AIG-SNBT-PAR"), subtes: "PK", aspek: "Aljabar & Fungsi Kuadrat",
      topik: "Menentukan Persamaan Parabola dari Grafik (AIG Offline)", kesulitan: "Sulit",
      visualType: "aig-parabola", visualSvg: svg, svg: svg,
      soal: `Grafik fungsi kuadrat f(x) pada bidang Kartesius di atas terbuka ke atas, memotong sumbu X di (${r1}, 0) dan (${r2}, 0), serta memotong sumbu Y di (0, ${cCoef}). Rumus fungsi f(x) adalah...`,
      opsi, kunci: 0,
      tips: `Gunakan bentuk faktor f(x) = a(x - x₁)(x - x₂) = a(x - (${r1}))(x - ${r2}), lalu uji titik potong sumbu Y (0, ${cCoef}) untuk memastikan a = 1.`,
      pembahasan: `f(x) = 1·(x - (${r1}))(x - ${r2}) = x² - (${r1 + r2})x + (${r1}×${r2}) ⇒ ${eq}.`,
      sumberReferensi: "ProceduralAIGEngine — SNPMB Pengetahuan Kuantitatif", isGenerated: true
    };
  }

  // --- SNBT AIG 3: Diagram Lingkaran (Pie Chart) Literasi Data ---
  static snbtPieChartData() {
    const p1 = this.pick([20, 25, 30]);
    const p2 = this.pick([15, 20, 25]);
    const p3 = this.pick([15, 20]);
    const p4 = 100 - p1 - p2 - p3;
    const totalPop = this.pick([400, 600, 800, 1000]);
    const slices = [
      { name: "Sains", pct: p1, col: "#2563eb" },
      { name: "Teknik", pct: p2, col: "#10b981" },
      { name: "Ekonomi", pct: p3, col: "#f59e0b" },
      { name: "Hukum", pct: p4, col: "#8b5cf6" }
    ];
    let startDeg = 0, paths = "", legend = "";
    slices.forEach((sl, idx) => {
      const deg = (sl.pct / 100) * 360;
      const endDeg = startDeg + deg;
      const r = 68, cx = 115, cy = 95;
      const rad1 = (startDeg - 90) * Math.PI / 180;
      const rad2 = (endDeg - 90) * Math.PI / 180;
      const x1 = cx + r * Math.cos(rad1), y1 = cy + r * Math.sin(rad1);
      const x2 = cx + r * Math.cos(rad2), y2 = cy + r * Math.sin(rad2);
      const large = deg > 180 ? 1 : 0;
      paths += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${sl.col}" stroke="#ffffff" stroke-width="1.5"/>`;
      legend += `<rect x="215" y="${38 + idx*32}" width="14" height="14" rx="3" fill="${sl.col}"/>
        <text x="236" y="${50 + idx*32}" font-size="13" font-weight="700" fill="currentColor">${sl.name}: ${sl.pct}%</text>`;
      startDeg = endDeg;
    });
    const svg = `<svg viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram Lingkaran Peminatan">
      <text x="190" y="18" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">Distribusi Peminatan ${totalPop} Pendaftar</text>
      ${paths}${legend}
    </svg>`;
    const diffCount = Math.abs(p4 - p2) * totalPop / 100;
    const ansText = `${diffCount} orang`;
    return {
      id: this.uid("AIG-SNBT-PIE"), subtes: "PM", aspek: "Penalaran Matematika - Statistika & Data",
      topik: "Interpretasi Diagram Lingkaran (AIG Offline)", kesulitan: "Sedang",
      visualType: "aig-pie-chart", visualSvg: svg, svg: svg,
      soal: `Diagram lingkaran di atas menunjukkan distribusi pilihan jurusan dari total ${totalPop} pendaftar SNBT di sebuah kota. Selisih banyak pendaftar jurusan Hukum (${p4}%) dan jurusan Teknik (${p2}%) adalah...`,
      opsi: [
        ansText,
        `${diffCount + 20} orang`,
        `${Math.max(10, diffCount - 20)} orang`,
        `${(p4 * totalPop) / 100} orang`,
        `${diffCount + 40} orang`
      ],
      kunci: 0,
      tips: `Hitung selisih persentasenya dulu: |${p4}% - ${p2}%| = ${Math.abs(p4 - p2)}%, lalu kalikan ${totalPop}.`,
      pembahasan: `Selisih = |${p4}% - ${p2}%| × ${totalPop} = ${Math.abs(p4 - p2)}% × ${totalPop} = ${diffCount} orang.`,
      sumberReferensi: "ProceduralAIGEngine — OECD PISA (2023) & SNPMB PM", isGenerated: true
    };
  }

  static generateForMode(mode, count = 3) {
    const stanGens = [
      () => this.stanRavenMatrix3x3(),
      () => this.stanMirrorAnalogy(),
      () => this.stanOddOneOutAig(),
      () => VisualQuestionEngine.stanDataBarChart()
    ];
    const snbtGens = [
      () => this.snbtGeometryParametric(),
      () => this.snbtParabolaGraph(),
      () => this.snbtPieChartData(),
      () => VisualQuestionEngine.snbtVennDiagram()
    ];
    const pool = mode === "SNBT" ? snbtGens : stanGens;
    const out = [];
    for (let i = 0; i < count; i++) out.push(pool[i % pool.length]());
    return out;
  }
}

// --- EXTEND APP OBJECT DENGAN FITUR v7 ---
(function upgradeAppToV7() {
  const _v6ShuffleOptions = app.shuffleQuestionOptions.bind(app);
  const _v6LoadStorage = app.loadStorage.bind(app);
  const _v6SwitchTab = app.switchTab.bind(app);
  const _v6ApplyStudyFilters = app.applyStudyFilters.bind(app);
  const _v6AnswerStudyQuestion = app.answerStudyQuestion.bind(app);
  const _v6FinishTryOut = app.finishTryOut.bind(app);
  const _v6RenderReferences = app.renderReferences.bind(app);
  const _v6SelectMode = app.selectMode.bind(app);

  function ensureV7ProgressFields(p) {
    if (!p.mistakes || typeof p.mistakes !== "object") p.mistakes = {};
    if (!p.subtesStats || typeof p.subtesStats !== "object") p.subtesStats = {};
    if (!Array.isArray(p.bookmarks)) p.bookmarks = [];
    return p;
  }

  Object.assign(app, {
    mistakeFilterOnly: false,
    pomoState: { running: false, phase: "focus", remainingSec: 25 * 60, timerId: null },

    loadStorage() {
      _v6LoadStorage();
      ensureV7ProgressFields(this.progressStan);
      if (this.progressSscasn) ensureV7ProgressFields(this.progressSscasn);
      if (this.progressPppk) ensureV7ProgressFields(this.progressPppk);
      ensureV7ProgressFields(this.progressSnbt);
    },

    shuffleQuestionOptions(q) {
      return _v6ShuffleOptions(q);
    },

    selectMode(mode, initialTab = "belajar") {
      this.mistakeFilterOnly = false;
      _v6SelectMode(mode, initialTab);
      this.updateMistakeBadge();
      if (initialTab === "analitik") this.renderAnalyticsDashboard();
    },

    switchTab(tabId) {
      _v6SwitchTab(tabId);
      if (tabId === "analitik") this.renderAnalyticsDashboard();
      if (tabId === "referensi") this.renderReferences("ALL");
    },

    recordOutcomeToAnalytics(q, isOptimal) {
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      // 1) Update subtesStats
      if (!prog.subtesStats[q.subtes]) prog.subtesStats[q.subtes] = { right: 0, total: 0 };
      prog.subtesStats[q.subtes].total += 1;
      if (isOptimal) prog.subtesStats[q.subtes].right += 1;

      // 2) Update Smart Mistake Bank (2x benar berturut-turut -> mastered)
      const entry = prog.mistakes[q.id];
      if (!isOptimal) {
        prog.mistakes[q.id] = {
          count: (entry ? entry.count : 0) + 1,
          streak: 0,
          mastered: false,
          lastWrong: Date.now(),
          snapshot: {
            id: q.id, subtes: q.subtes, aspek: q.aspek, topik: q.topik,
            kesulitan: q.kesulitan, soal: q.soal, opsi: q.opsi, opsiSvg: q.opsiSvg || null,
            analisisOpsi: q.analisisOpsi || null, docRefIds: q.docRefIds || null, ieeeRefNos: q.ieeeRefNos || null,
            isBaru2026: !!q.isBaru2026,
            kunci: q.kunci, skorOpsi: q.skorOpsi || null, tips: q.tips, pembahasan: q.pembahasan,
            sumberReferensi: q.sumberReferensi, visualSvg: q.visualSvg || q.svg || ""
          }
        };
      } else if (entry && !entry.mastered) {
        entry.streak = (entry.streak || 0) + 1;
        if (entry.streak >= 2) entry.mastered = true;
      }
      this.saveModeProgress();
      this.updateMistakeBadge();
    },

    updateMistakeBadge() {
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      const activeCount = Object.values(prog.mistakes).filter(m => !m.mastered).length;
      const el = document.getElementById("mistakeCountBadge");
      if (el) el.textContent = activeCount;
      const btn = document.getElementById("btnMistakeMode");
      if (btn) {
        btn.style.outline = this.mistakeFilterOnly ? "3px solid #f59e0b" : "none";
      }
    },

    toggleMistakeBankFilter() {
      this.mistakeFilterOnly = !this.mistakeFilterOnly;
      this.updateMistakeBadge();
      this.applyStudyFilters();
    },

    startMistakeDrill() {
      this.mistakeFilterOnly = true;
      this.switchTab("belajar");
      this.updateMistakeBadge();
      this.applyStudyFilters();
    },

    applyStudyFilters(keepSavedIdx = false) {
      if (!this.mistakeFilterOnly) {
        _v6ApplyStudyFilters(keepSavedIdx);
        this.updateMistakeBadge();
        return;
      }
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      const activeMistakes = Object.values(prog.mistakes).filter(m => !m.mastered && m.snapshot).map(m => m.snapshot);
      this.studyFiltered = activeMistakes;
      this.autoResetShownForSet = false;
      if (!keepSavedIdx || prog.index >= this.studyFiltered.length) prog.index = 0;
      this.updateStudyProgressUI();
      this.renderStudyQuestion();
      this.updateMistakeBadge();
    },

    answerStudyQuestion(qId, optIdx) {
      const q = this.studyFiltered.find(item => item.id === qId) || this.getCurrentPool().find(item => item.id === qId);
      if (q) {
        const isOptimal = (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? q.skorOpsi[optIdx] === 5 : (optIdx === q.kunci);
        this.recordOutcomeToAnalytics(q, isOptimal);
      }
      _v6AnswerStudyQuestion(qId, optIdx);
    },

    finishTryOut() {
      if (this.toState && Array.isArray(this.toState.questions)) {
        const st = this.toState;
        st.questions.forEach((q, i) => {
          const a = st.answers[i];
          const isOptimal = (a !== undefined) && ((q.subtes === "TKP" && Array.isArray(q.skorOpsi)) ? q.skorOpsi[a] === 5 : (a === q.kunci));
          this.recordOutcomeToAnalytics(q, isOptimal);
        });
      }
      _v6FinishTryOut();
    },

    // Override generateVisualQuestions agar memakai ProceduralAIGEngine 100% Offline
    generateVisualQuestions() {
      const mode = this.activeMode || "STAN";
      const batch = ProceduralAIGEngine.generateForMode(mode === "CPNS" ? "STAN" : mode, 3).map(q => this.shuffleQuestionOptions(q));
      if (mode === "SNBT") this.snbtPool.unshift(...batch);
      else if (mode === "CPNS") this.cpnsPool.unshift(...batch);
      else this.stanPool.unshift(...batch);
      this.mistakeFilterOnly = false;
      this.applyStudyFilters();
      this.updateHomeCards();
    },

    // Patch renderStudyQuestion untuk mendukung SVG Options + Tombol "Simpan ke Catatan" + Badge Mistake Streak
    renderStudyQuestion() {
      const container = document.getElementById("studyContainer");
      if (!this.studyFiltered.length) {
        container.innerHTML = this.mistakeFilterOnly
          ? `<div class="stat-box">🎉 Hebat! Tidak ada soal salah aktif di Buku Salah Otomatis. <button class="btn btn-primary btn-sm" style="margin-left:8px;" onclick="app.toggleMistakeBankFilter()">Kembali ke Semua Soal</button></div>`
          : `<div class="stat-box">Tidak ada soal yang cocok dengan filter saat ini.</div>`;
        return;
      }
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      const q = this.studyFiltered[prog.index];
      const userChoice = prog.answers[q.id];
      const isAnswered = userChoice !== undefined;
      const tipOpen = !!this.studyShowTip[q.id];
      const letters = ["A", "B", "C", "D", "E"];
      const isBookmarked = prog.bookmarks.some(b => b.id === q.id);
      const mInfo = prog.mistakes[q.id];

      const optionsHtml = q.opsi.map((opt, idx) => {
        let cls = "option-item";
        let tag = "";
        if (isAnswered) {
          if (q.subtes === "TKP" && Array.isArray(q.skorOpsi)) {
            const pts = q.skorOpsi[idx];
            if (pts === 5) cls += " correct";
            else if (idx === userChoice) cls += " selected";
            tag = `<span class="badge" style="margin-left:auto; background:#e2e8f0; color:#0f172a;">Poin: ${pts}</span>`;
          } else {
            if (idx === q.kunci) cls += " correct";
            else if (idx === userChoice) cls += " wrong";
          }
        }
        const optSvg = (Array.isArray(q.opsiSvg) && q.opsiSvg[idx]) ? VisualQuestionEngine.sanitizeSvg(q.opsiSvg[idx]) : "";
        const bodyHtml = optSvg
          ? `<div class="opt-svg-wrap"><div class="opt-svg-thumb">${optSvg}</div><span>${this.escapeHtml(opt)}</span></div>`
          : `<span style="flex:1;">${this.escapeHtml(opt)}</span>`;
        return `<button type="button" class="${cls}" onclick="app.answerStudyQuestion('${q.id}', ${idx})"><span class="option-letter">${letters[idx]}</span>${bodyHtml}${tag}</button>`;
      }).join("");

      let notebookHtml = "";
      if (isAnswered) {
        const concept = this.getConceptForQuestion(q);
        const isRight = q.subtes === "TKP" && Array.isArray(q.skorOpsi) ? q.skorOpsi[userChoice] === 5 : userChoice === q.kunci;
        const statusHtml = q.subtes === "TKP" && Array.isArray(q.skorOpsi)
          ? `<strong style="color:${isRight ? "var(--success)" : "var(--warning)"};">Skor Anda: +${q.skorOpsi[userChoice]}/5</strong> (Opsi optimal poin 5: <strong>${letters[q.kunci]}</strong>)`
          : (isRight
              ? `<strong style="color:var(--success);">✅ Jawaban Anda Benar!</strong>`
              : `<strong style="color:var(--danger);">❌ Belum Tepat.</strong> Kunci benar: <strong>Opsi ${letters[q.kunci]}</strong>. <em>(Otomatis masuk Buku Salah)</em>`);

        const notePlain = `=== CATATAN BELAJAR (${this.activeMode}) ===\nSubtes: ${q.subtes} — ${q.topik}\n1. KONSEP/RUMUS INTI: ${concept.dasar}\n2. LANGKAH & PEMBAHASAN: Opsi ${letters[q.kunci]} (${q.opsi[q.kunci]}). ${q.pembahasan}\n3. POIN RINGKAS SIAP CATAT: ${q.tips || concept.catatan}\nSumber: ${q.sumberReferensi || "Referensi Resmi"}`;

        notebookHtml = `
          <div class="notebook-box">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
              <strong style="font-size:1.04rem; color:var(--warning);">📖 Materi &amp; Bahan Catatan Buku</strong>
              <div style="display:flex; gap:6px; flex-wrap:wrap;" class="no-print">
                <button class="btn btn-warning btn-sm" onclick="app.toggleBookmarkQuestion('${q.id}')">${isBookmarked ? "★ Tersimpan di Catatan" : "🔖 Simpan ke Catatan"}</button>
                <button class="btn btn-sm" onclick="app.copyRawText(decodeURIComponent('${encodeURIComponent(notePlain)}'))">📋 Salin Catatan</button>
                <button class="btn btn-sm" onclick="window.print()">🖨️ Cetak</button>
              </div>
            </div>
            <div style="margin-top:6px;">${statusHtml}</div>
            <div class="notebook-section"><strong>1. Konsep / Rumus Inti:</strong><div style="margin-top:4px; font-size:0.93rem;">${this.escapeHtml(concept.dasar)}</div></div>
            <div class="notebook-section"><strong>2. Langkah Pengerjaan Sistematis:</strong><div style="margin-top:4px; font-size:0.93rem;">${this.escapeHtml(q.pembahasan)}</div></div>
            <div class="notebook-section"><strong>3. Poin Ringkas untuk Disalin ke Buku Tulis:</strong><div style="margin-top:4px; font-size:0.92rem;">• ${this.escapeHtml(q.tips || concept.catatan)}</div></div>
            <div style="margin-top:8px; font-size:0.8rem; color:var(--text-muted);">Referensi: ${this.escapeHtml(q.sumberReferensi || "Standar Resmi")}</div>
          </div>`;
      }

      const mistakeBadge = mInfo
        ? (mInfo.mastered
            ? `<span class="badge" style="background:#dcfce7;color:#166534;">✅ Sudah Dikuasai</span>`
            : `<span class="badge" style="background:#fee2e2;color:#991b1b;">📕 Buku Salah (Streak Benar: ${mInfo.streak || 0}/2)</span>`)
        : "";

      container.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-bottom:10px; border-bottom:1px solid var(--border);">
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <strong>Soal ${prog.index + 1} / ${this.studyFiltered.length}</strong>
            <span class="badge badge-${q.subtes.toLowerCase()}">${q.subtes}</span>
            <span class="badge badge-${(q.kesulitan || "sedang").toLowerCase()}">${q.kesulitan || "Sedang"}</span>
            <span style="font-size:0.84rem; color:var(--text-muted);">${this.escapeHtml(q.topik || q.aspek)}</span>
            ${mistakeBadge}
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;" class="no-print">
            <button class="btn btn-sm" onclick="app.toggleBookmarkQuestion('${q.id}')">${isBookmarked ? "★ Tersimpan" : "🔖 Simpan"}</button>
            <button class="btn btn-sm" onclick="app.toggleStudyTip('${q.id}')">💡 ${tipOpen ? "Tutup" : "Lihat"} Trik</button>
          </div>
        </div>
        <div class="question-text">${this.escapeHtml(q.soal)}</div>
        ${this.renderQuestionVisual(q)}
        ${tipOpen ? `<div class="tips-box"><strong>💡 Trik Cepat:</strong> ${this.escapeHtml(q.tips)}</div>` : ""}
        <div class="options-list">${optionsHtml}</div>
        ${notebookHtml}
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px; padding-top:12px; border-top:1px solid var(--border);" class="no-print">
          <button class="btn" onclick="app.navStudy(-1)" ${prog.index === 0 ? "disabled" : ""}>← Sebelumnya</button>
          <span style="font-size:0.84rem; color:var(--text-muted);">Gunakan panah ← / →</span>
          <button class="btn btn-primary" onclick="app.navStudy(1)" ${prog.index >= this.studyFiltered.length - 1 ? "disabled" : ""}>Berikutnya →</button>
        </div>`;
    },

    // --- BOOKMARK & EXPORT CATATAN ---
    toggleBookmarkQuestion(qId) {
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      const idx = prog.bookmarks.findIndex(b => b.id === qId);
      if (idx >= 0) {
        prog.bookmarks.splice(idx, 1);
      } else {
        const q = this.studyFiltered.find(x => x.id === qId) || this.getCurrentPool().find(x => x.id === qId);
        if (!q) return;
        const letters = ["A","B","C","D","E"];
        prog.bookmarks.unshift({
          id: q.id, type: "soal", subtes: q.subtes,
          title: `${q.subtes} — ${q.topik || q.aspek}`,
          content: `Soal: ${q.soal}\nKunci: ${letters[q.kunci]} (${q.opsi[q.kunci]})\nTrik: ${q.tips || "-"}\nPembahasan: ${q.pembahasan}`,
          savedAt: new Date().toLocaleDateString("id-ID")
        });
      }
      this.saveModeProgress();
      this.renderStudyQuestion();
    },

    filterSnbtModules(query) {
      const kw = (query || "").toLowerCase().trim();
      const items = document.querySelectorAll("#snbtMateriList details.materi-acc");
      items.forEach(d => {
        const hay = ((d.dataset.keywords || "") + " " + d.textContent).toLowerCase();
        d.style.display = (!kw || hay.includes(kw)) ? "" : "none";
      });
    },

    bookmarkLibraryMaterial(matId, title) {
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      if (prog.bookmarks.some(b => b.id === matId)) {
        alert("Materi ini sudah tersimpan di daftar Catatan Belajar.");
        return;
      }
      let content = "";
      if (matId === "STAN-LKS") {
        content = "Ringkasan LKS & Pasal Krusial UUD 1945: Pasal 23 (APBN), Pasal 23A (Pajak), Pasal 23E (BPK), Pasal 24C (MK), Pasal 27(3) & 30 (Bela Negara), Rumus Cepat TIU & Matriks Skor 5 TKP.";
      } else if (matId === "SNBT-MODUL") {
        const el = document.getElementById("snbtMateriList");
        const titles = el ? Array.from(el.querySelectorAll("summary")).map(s => "• " + s.textContent.replace("▼", "").trim()).join("\n") : "10 Modul Lengkap UTBK-SNBT";
        content = "Daftar 10 Modul Ringkasan Pra-Tes & Referensi UTBK-SNBT:\n" + titles + "\n\nTips Inti: Pahami IRT, Hukum Logika PU, Relasi Makna PPU, EYD V PBM, Data Sufficiency PK, Skimming LBI, ETS Reading LBE, serta Pemodelan PISA PM (BEP, tarif progresif, skala, debit, Diagram Venn).";
      } else {
        content = (typeof SNBT_CONCEPT_CARDS !== "undefined")
          ? SNBT_CONCEPT_CARDS.map(c => `[${c.sub || c.badge}] ${c.title}: ${c.desc || c.body}`).join("\n\n")
          : "Ringkasan 7 Subtes Resmi UTBK-SNBT (PU, PPU, PBM, PK, LBI, LBE, PM).";
      }
      prog.bookmarks.unshift({
        id: matId, type: "lks", subtes: this.activeMode, title, content,
        savedAt: new Date().toLocaleDateString("id-ID")
      });
      this.saveModeProgress();
      alert("✅ Berhasil disimpan ke tab 'Analitik, Buku Salah & Catatan'!");
    },

    removeBookmark(bmId) {
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      prog.bookmarks = prog.bookmarks.filter(b => b.id !== bmId);
      this.saveModeProgress();
      this.renderAnalyticsDashboard();
    },

    copyAllBookmarks() {
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      if (!prog.bookmarks.length) { alert("Belum ada catatan tersimpan."); return; }
      const txt = prog.bookmarks.map((b, i) => `${i+1}. [${b.title}] (${b.savedAt})\n${b.content}`).join("\n\n----------------------------------------\n\n");
      this.copyRawText(txt);
    },

    printAllBookmarks() {
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      if (!prog.bookmarks.length) { alert("Belum ada catatan tersimpan untuk dicetak."); return; }
      this.togglePrintFocus();
      setTimeout(() => window.print(), 250);
    },

    // --- DASBOR ANALITIK KELEMAHAN PER SUBTES (GRAFIK SVG) ---
    renderAnalyticsDashboard() {
      const mode = this.activeMode || "STAN";
      const prog = ensureV7ProgressFields(this.getCurrentProgress());
      const subList = mode === "SNBT" ? ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"] : ["TWK", "TIU", "TKP", "TPA", "TBI"];
      const titleEl = document.getElementById("analyticsModeTitle");
      if (titleEl) titleEl.textContent = `📊 Dasbor Analitik Kelemahan per Subtes — Mode ${mode === "SNBT" ? "UTBK-SNBT" : "SPMB PKN STAN"}`;

      const rows = subList.map(s => {
        const st = prog.subtesStats[s] || { right: 0, total: 0 };
        const pct = st.total > 0 ? Math.round((st.right / st.total) * 100) : 0;
        return { subtes: s, right: st.right, total: st.total, pct };
      });

      const attempted = rows.filter(r => r.total > 0);
      const weakest = attempted.length ? attempted.reduce((a, b) => (a.pct <= b.pct ? a : b)) : rows[0];

      const bannerEl = document.getElementById("weakestBanner");
      if (bannerEl) {
        bannerEl.innerHTML = `
          <div class="analytics-banner">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
              <div>
                <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:#b91c1c;">Rekomendasi Fokus Belajar Hari Ini</div>
                <div style="font-size:1.1rem; font-weight:800; margin-top:2px;">
                  🎯 Fokus belajar hari ini: <span style="color:var(--primary);">${weakest.subtes}</span>
                  ${attempted.length ? `(Akurasi saat ini: ${weakest.pct}% dari ${weakest.total} soal)` : `(Belum ada data latihan — mulai dari ${weakest.subtes}!)`}
                </div>
              </div>
              <button class="btn btn-primary btn-sm no-print" onclick="app.focusWeakestSubtes('${weakest.subtes}')">🚀 Latih ${weakest.subtes} Sekarang</button>
            </div>
          </div>`;
      }

      // Render Inline SVG Horizontal Bar Chart
      const rowH = 38, padTop = 26, chartH = padTop + rows.length * rowH + 14;
      const barMaxW = 340;
      const barsSvg = rows.map((r, i) => {
        const y = padTop + i * rowH;
        const w = Math.round((r.pct / 100) * barMaxW);
        const col = r.total === 0 ? "#94a3b8" : (r.pct >= 75 ? "#16a34a" : (r.pct >= 50 ? "#f59e0b" : "#ef4444"));
        return `
          <text x="12" y="${y + 18}" font-size="13" font-weight="800" fill="currentColor">${r.subtes}</text>
          <rect x="78" y="${y + 4}" width="${barMaxW}" height="20" rx="6" fill="currentColor" opacity="0.12"/>
          <rect x="78" y="${y + 4}" width="${Math.max(r.total > 0 ? 6 : 0, w)}" height="20" rx="6" fill="${col}"/>
          <text x="${78 + barMaxW + 12}" y="${y + 18}" font-size="12" font-weight="700" fill="currentColor">${r.pct}% (${r.right}/${r.total})</text>`;
      }).join("");

      const svgChart = `<svg viewBox="0 0 530 ${chartH}" style="width:100%; max-width:680px; height:auto; display:block;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik Akurasi per Subtes">
        <text x="12" y="16" font-size="12" font-weight="700" fill="currentColor" opacity="0.75">Subtes</text>
        <text x="78" y="16" font-size="12" font-weight="700" fill="currentColor" opacity="0.75">Akurasi Jawaban Benar / Optimal (%)</text>
        ${barsSvg}
      </svg>`;
      const svgBox = document.getElementById("analyticsSvgContainer");
      if (svgBox) svgBox.innerHTML = svgChart;

      // Render Mistake Bank List
      const mListEl = document.getElementById("mistakeBankList");
      if (mListEl) {
        const entries = Object.values(prog.mistakes);
        if (!entries.length) {
          mListEl.innerHTML = `<div class="stat-box" style="font-size:0.88rem; color:var(--text-muted);">Belum ada soal yang tercatat salah. Setiap soal yang dijawab kurang tepat di Mode Belajar atau Try-Out akan otomatis masuk ke sini.</div>`;
        } else {
          mListEl.innerHTML = entries.slice(0, 15).map(m => {
            const snap = m.snapshot || {};
            const badge = m.mastered
              ? `<span class="badge" style="background:#dcfce7;color:#166534;">✅ Sudah Dikuasai</span>`
              : `<span class="badge" style="background:#fee2e2;color:#991b1b;">Streak: ${m.streak || 0}/2</span>`;
            return `<div class="stat-box" style="margin-bottom:8px; font-size:0.86rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong>[${this.escapeHtml(snap.subtes || "-")}] ${this.escapeHtml(snap.topik || snap.id || "Soal")}</strong>
                ${badge}
              </div>
              <div style="color:var(--text-muted); margin-top:4px;">${this.escapeHtml((snap.soal || "").slice(0, 110))}...</div>
            </div>`;
          }).join("");
        }
      }

      // Render Bookmarks List
      const bmEl = document.getElementById("bookmarksList");
      if (bmEl) {
        if (!prog.bookmarks.length) {
          bmEl.innerHTML = `<div class="stat-box" style="font-size:0.88rem; color:var(--text-muted);">Belum ada catatan yang di-bookmark. Klik tombol <strong>🔖 Simpan ke Catatan</strong> pada soal atau LKS untuk mengumpulkannya di sini.</div>`;
        } else {
          bmEl.innerHTML = prog.bookmarks.map(b => `
            <div class="bookmark-item">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong style="font-size:0.9rem;">${this.escapeHtml(b.title)}</strong>
                <button class="btn btn-sm no-print" onclick="app.removeBookmark('${b.id}')">✕</button>
              </div>
              <pre style="white-space:pre-wrap; font-family:inherit; font-size:0.84rem; margin:6px 0 0; color:var(--text-muted);">${this.escapeHtml(b.content)}</pre>
            </div>`).join("");
        }
      }
    },

    focusWeakestSubtes(subtes) {
      this.mistakeFilterOnly = false;
      this.switchTab("belajar");
      const sel = document.getElementById("studySubtes");
      if (sel) sel.value = subtes;
      this.applyStudyFilters();
    },

    // --- POMODORO FOCUS TIMER (25m / 5m) ---
    togglePomodoroBar() {
      const bar = document.getElementById("pomodoroBar");
      if (bar) bar.classList.toggle("open");
      this.updatePomodoroUI();
    },

    updatePomodoroUI() {
      const st = this.pomoState;
      const mm = String(Math.floor(st.remainingSec / 60)).padStart(2, "0");
      const ss = String(st.remainingSec % 60).padStart(2, "0");
      const clk = document.getElementById("pomoClock");
      const ph = document.getElementById("pomoPhaseBadge");
      const btn = document.getElementById("pomoStartBtn");
      if (clk) clk.textContent = `${mm}:${ss}`;
      if (ph) {
        ph.textContent = st.phase === "focus" ? "Fokus Belajar (25m)" : "Istirahat Sejenak (5m)";
        ph.style.background = st.phase === "focus" ? "#f59e0b" : "#22c55e";
      }
      if (btn) btn.textContent = st.running ? "⏸️ Jeda" : "▶️ Mulai";
    },

    togglePomodoroRun() {
      const st = this.pomoState;
      if (st.running) {
        clearInterval(st.timerId);
        st.running = false;
      } else {
        st.running = true;
        st.timerId = setInterval(() => {
          st.remainingSec--;
          if (st.remainingSec <= 0) {
            clearInterval(st.timerId);
            st.running = false;
            const nextPhase = st.phase === "focus" ? "break" : "focus";
            alert(st.phase === "focus" ? "🍅 Sesi fokus 25 menit selesai! Saatnya istirahat 5 menit." : "⚡ Istirahat 5 menit selesai! Siap lanjut sesi fokus berikutnya.");
            st.phase = nextPhase;
            st.remainingSec = nextPhase === "focus" ? 25 * 60 : 5 * 60;
          }
          this.updatePomodoroUI();
        }, 1000);
      }
      this.updatePomodoroUI();
    },

    resetPomodoro() {
      clearInterval(this.pomoState.timerId);
      this.pomoState.running = false;
      this.pomoState.remainingSec = this.pomoState.phase === "focus" ? 25 * 60 : 5 * 60;
      this.updatePomodoroUI();
    },

    switchPomodoroPhase() {
      clearInterval(this.pomoState.timerId);
      this.pomoState.running = false;
      this.pomoState.phase = this.pomoState.phase === "focus" ? "break" : "focus";
      this.pomoState.remainingSec = this.pomoState.phase === "focus" ? 25 * 60 : 5 * 60;
      this.updatePomodoroUI();
    },

    // --- OVERRIDE RENDER REFERENCES (DUKUNG 37 SUMBER + TAB INTL) ---
    renderReferences(filterMode) {
      ["ALL", "SNBT", "STAN", "INTL"].forEach(m => {
        const b = document.getElementById("refTab" + m);
        if (b) b.classList.toggle("active", m === filterMode);
      });
      const list = VERIFIED_REFERENCES.filter(r => filterMode === "ALL" || r.mode === filterMode);
      const katColor = (k) => k.includes("AIG") ? "background:#f3e8ff;color:#6b21a8;"
        : k.includes("Psikometri") ? "background:#fce7f3;color:#9d174d;"
        : k.includes("Sains Belajar") ? "background:#dcfce7;color:#166534;"
        : k.includes("Jurnal") ? "background:#dbeafe;color:#1e40af;"
        : k.includes("Regulasi") ? "background:#dcfce7;color:#166534;"
        : "background:#fef3c7;color:#92400e;";
      const modeBadge = (m) => m === "SNBT"
        ? '<span class="badge" style="background:#cffafe;color:#155e75;">Mode UTBK-SNBT</span>'
        : m === "STAN"
          ? '<span class="badge" style="background:#e0e7ff;color:#3730a3;">Mode SPMB PKN STAN</span>'
          : '<span class="badge" style="background:#0f172a;color:#fbbf24;">Internasional (Scopus/Springer/OECD/W3C)</span>';
      document.getElementById("referencesContainer").innerHTML = list.map(r => `
        <div style="display:flex; gap:12px; padding:12px; border:1px solid var(--border); border-radius:10px; margin-bottom:10px; background:var(--surface-alt);">
          <div style="min-width:34px; height:34px; border-radius:8px; background:var(--primary); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.9rem; flex-shrink:0;">${r.no}</div>
          <div style="flex:1;">
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:5px;">
              ${modeBadge(r.mode)}
              <span class="badge" style="${katColor(r.kat)}">${this.escapeHtml(r.kat)}</span>
            </div>
            <div style="font-size:0.91rem; line-height:1.55;">${this.escapeHtml(r.text)}</div>
          </div>
        </div>
      `).join("");
    }
  });
})();


