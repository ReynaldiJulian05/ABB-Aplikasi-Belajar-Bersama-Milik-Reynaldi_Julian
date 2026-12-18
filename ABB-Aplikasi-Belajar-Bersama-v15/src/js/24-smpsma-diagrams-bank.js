/* ABB — Aplikasi Belajar Bersama v15.2 (Modular + PWA) | by Reynaldi Julian | src/js/24-smpsma-diagrams-bank.js */
/* ============================================================================
   EKSPANSI BANK SOAL SMP (K7–9) & SMA (K10–12) + MESIN DIAGRAM SVG INTERAKTIF
   - Diagram SVG 100% offline untuk Geometri, Grafik Fungsi, Rangkaian Listrik,
     Gelombang, Atom Bohr, Fluida Statis, Kurva Pasar, Peredaran Darah & SIG.
   - +30 soal kurasi Kurikulum Merdeka baru (15 SMP + 15 SMA) lengkap dengan
     diagram visual, konsep inti, pembahasan langkah demi langkah, & aturan emas.
   ============================================================================ */
(function initSmpSmaDiagramsAndExpansion(global) {
  "use strict";

  /* ==================== MESIN DIAGRAM SVG GEOMETRI & SAINS (100% OFFLINE) ==================== */
  const Visuals = {
    wrapSvg(title, viewBox, inner, caption) {
      return `<div class="svg-box smpsma-diagram-card">
        <div class="smpsma-diagram-head"><span>📐 ${title}</span><span class="smpsma-diagram-tag">Diagram Interaktif SVG</span></div>
        <svg viewBox="${viewBox}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>
        ${caption ? `<div class="smpsma-diagram-caption">${caption}</div>` : ""}
      </div>`;
    },

    pythagorasTriangle(cfg) {
      const a = cfg.a || "6 cm";
      const b = cfg.b || "8 cm";
      const c = cfg.c || "c = ?";
      const inner = `
        <defs>
          <linearGradient id="triFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#10b981" stop-opacity="0.10"/>
          </linearGradient>
        </defs>
        <polygon points="72,28 72,174 282,174" fill="url(#triFill)" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
        <polyline points="72,154 92,154 92,174" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
        <circle cx="72" cy="28" r="4.5" fill="#1d4ed8"/>
        <circle cx="72" cy="174" r="4.5" fill="#f59e0b"/>
        <circle cx="282" cy="174" r="4.5" fill="#1d4ed8"/>
        <text x="58" y="24" font-size="13" font-weight="700" fill="currentColor">A</text>
        <text x="54" y="186" font-size="13" font-weight="700" fill="currentColor">B (90°)</text>
        <text x="288" y="186" font-size="13" font-weight="700" fill="currentColor">C</text>
        <rect x="8" y="90" width="56" height="24" rx="6" fill="#dbeafe" stroke="#93c5fd"/>
        <text x="36" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">${a}</text>
        <rect x="148" y="182" width="66" height="24" rx="6" fill="#dcfce7" stroke="#86efac"/>
        <text x="181" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">${b}</text>
        <rect x="184" y="68" width="76" height="26" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
        <text x="222" y="85" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">${c}</text>
      `;
      return this.wrapSvg(cfg.title || "Segitiga Siku-Siku (Teorema Pythagoras)", "0 0 340 214", inner, cfg.caption || "Sisi miring (hipotenusa) selalu berada di depan sudut siku-siku 90°.");
    },

    cylinderSolid(cfg) {
      const r = cfg.r || "r = 7 cm";
      const h = cfg.h || "t = 10 cm";
      const inner = `
        <ellipse cx="165" cy="44" rx="76" ry="20" fill="#dbeafe" fill-opacity="0.65" stroke="#2563eb" stroke-width="2.5"/>
        <path d="M89,44 L89,158 A76,20 0 0,0 241,158 L241,44" fill="#93c5fd" fill-opacity="0.22" stroke="#2563eb" stroke-width="2.5"/>
        <ellipse cx="165" cy="158" rx="76" ry="20" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4"/>
        <line x1="165" y1="44" x2="241" y2="44" stroke="#dc2626" stroke-width="2.5"/>
        <circle cx="165" cy="44" r="3.5" fill="#dc2626"/>
        <line x1="258" y1="44" x2="258" y2="158" stroke="#059669" stroke-width="2.2" stroke-dasharray="4,3"/>
        <line x1="251" y1="44" x2="265" y2="44" stroke="#059669" stroke-width="2"/>
        <line x1="251" y1="158" x2="265" y2="158" stroke="#059669" stroke-width="2"/>
        <rect x="172" y="16" width="66" height="22" rx="6" fill="#fee2e2" stroke="#fca5a5"/>
        <text x="205" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">${r}</text>
        <rect x="266" y="89" width="68" height="24" rx="6" fill="#dcfce7" stroke="#86efac"/>
        <text x="300" y="105" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">${h}</text>
      `;
      return this.wrapSvg(cfg.title || "Bangun Ruang Sisi Lengkung — Tabung", "0 0 350 196", inner, cfg.caption || "Volume Tabung V = π · r² · t | Luas Selimut = 2 · π · r · t");
    },

    linearGradientGraph(cfg) {
      const p1 = cfg.p1 || "(1, 2)";
      const p2 = cfg.p2 || "(4, 8)";
      const eq = cfg.eq || "m = Δy / Δx";
      const inner = `
        <g stroke="currentColor" stroke-opacity="0.14" stroke-width="1">
          <line x1="60" y1="20" x2="60" y2="180"/><line x1="110" y1="20" x2="110" y2="180"/>
          <line x1="160" y1="20" x2="160" y2="180"/><line x1="210" y1="20" x2="210" y2="180"/>
          <line x1="260" y1="20" x2="260" y2="180"/><line x1="310" y1="20" x2="310" y2="180"/>
          <line x1="40" y1="40" x2="330" y2="40"/><line x1="40" y1="80" x2="330" y2="80"/>
          <line x1="40" y1="120" x2="330" y2="120"/><line x1="40" y1="160" x2="330" y2="160"/>
        </g>
        <line x1="60" y1="185" x2="60" y2="15" stroke="currentColor" stroke-width="2"/>
        <line x1="35" y1="160" x2="330" y2="160" stroke="currentColor" stroke-width="2"/>
        <text x="66" y="24" font-size="12" font-weight="700" fill="currentColor">y</text>
        <text x="322" y="176" font-size="12" font-weight="700" fill="currentColor">x</text>
        <line x1="85" y1="145" x2="285" y2="35" stroke="#2563eb" stroke-width="3.2"/>
        <polyline points="110,131 260,131 260,49" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5,4"/>
        <circle cx="110" cy="131" r="5.5" fill="#dc2626"/>
        <circle cx="260" cy="49" r="5.5" fill="#059669"/>
        <text x="82" y="122" font-size="11.5" font-weight="700" fill="#dc2626">${p1}</text>
        <text x="266" y="46" font-size="11.5" font-weight="700" fill="#059669">${p2}</text>
        <text x="182" y="147" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Δx</text>
        <text x="275" y="96" font-size="11.5" font-weight="700" fill="#b45309">Δy</text>
        <rect x="82" y="24" width="112" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="138" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">${eq}</text>
      `;
      return this.wrapSvg(cfg.title || "Grafik Persamaan Garis Lurus & Gradien", "0 0 350 198", inner, cfg.caption || "Gradien garis m = (y₂ - y₁) / (x₂ - x₁).");
    },

    parabolaGraph(cfg) {
      const label = cfg.label || "f(x) = x² - 4x + 3";
      const vertex = cfg.vertex || "Puncak (2, -1)";
      const r1 = cfg.r1 || "x₁ = 1";
      const r2 = cfg.r2 || "x₂ = 3";
      const inner = `
        <g stroke="currentColor" stroke-opacity="0.12" stroke-width="1">
          <line x1="60" y1="15" x2="60" y2="185"/><line x1="120" y1="15" x2="120" y2="185"/>
          <line x1="180" y1="15" x2="180" y2="185"/><line x1="240" y1="15" x2="240" y2="185"/>
          <line x1="300" y1="15" x2="300" y2="185"/>
          <line x1="30" y1="45" x2="330" y2="45"/><line x1="30" y1="90" x2="330" y2="90"/>
          <line x1="30" y1="135" x2="330" y2="135"/>
        </g>
        <line x1="70" y1="185" x2="70" y2="16" stroke="currentColor" stroke-width="2"/>
        <line x1="28" y1="125" x2="332" y2="125" stroke="currentColor" stroke-width="2"/>
        <path d="M90,22 Q180,295 270,22" fill="none" stroke="#7c3aed" stroke-width="3.2"/>
        <line x1="180" y1="22" x2="180" y2="178" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,4"/>
        <circle cx="132" cy="125" r="5" fill="#16a34a"/>
        <circle cx="228" cy="125" r="5" fill="#16a34a"/>
        <circle cx="180" cy="158" r="5.5" fill="#dc2626"/>
        <text x="116" y="114" font-size="11" font-weight="800" fill="#15803d">${r1}</text>
        <text x="234" y="114" font-size="11" font-weight="800" fill="#15803d">${r2}</text>
        <rect x="132" y="166" width="96" height="22" rx="6" fill="#fee2e2" stroke="#fca5a5"/>
        <text x="180" y="181" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">${vertex}</text>
        <rect x="218" y="18" width="118" height="24" rx="6" fill="#ede9fe" stroke="#c4b5fd"/>
        <text x="277" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">${label}</text>
      `;
      return this.wrapSvg(cfg.title || "Grafik Fungsi Kuadrat (Parabola)", "0 0 350 198", inner, cfg.caption || "Sumbu simetri x = -b / 2a membagi parabola menjadi dua bagian simetris.");
    },

    transverseWave(cfg) {
      const amp = cfg.amp || "A";
      const lam = cfg.lam || "λ = 2 m";
      const inner = `
        <line x1="24" y1="100" x2="334" y2="100" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5,4"/>
        <path d="M32,100 Q68,26 104,100 T176,100 T248,100 T320,100" fill="none" stroke="#0284c7" stroke-width="3.5"/>
        <line x1="68" y1="100" x2="68" y2="63" stroke="#dc2626" stroke-width="2.2"/>
        <circle cx="68" cy="63" r="4" fill="#dc2626"/>
        <text x="74" y="84" font-size="11.5" font-weight="800" fill="#dc2626">${amp}</text>
        <line x1="32" y1="42" x2="176" y2="42" stroke="#059669" stroke-width="2.2"/>
        <line x1="32" y1="35" x2="32" y2="49" stroke="#059669" stroke-width="2"/>
        <line x1="176" y1="35" x2="176" y2="49" stroke="#059669" stroke-width="2"/>
        <rect x="64" y="16" width="80" height="22" rx="6" fill="#dcfce7" stroke="#86efac"/>
        <text x="104" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">${lam}</text>
        <text x="68" y="156" text-anchor="middle" font-size="11" fill="currentColor">1 Bukit</text>
        <text x="140" y="156" text-anchor="middle" font-size="11" fill="currentColor">1 Lembah</text>
        <text x="254" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">v = λ × f</text>
      `;
      return this.wrapSvg(cfg.title || "Diagram Gelombang Transversal (1λ = 1 Bukit + 1 Lembah)", "0 0 350 176", inner, cfg.caption || "Cepat rambat gelombang v = λ · f = λ / T.");
    },

    resistorCircuit(cfg) {
      const v = cfg.v || "12 V";
      const r1 = cfg.r1 || "R₁ = 6 Ω";
      const r2 = cfg.r2 || "R₂ = 3 Ω";
      const r3 = cfg.r3 || "R₃ = 2 Ω";
      const inner = `
        <rect x="38" y="42" width="276" height="122" rx="8" fill="none" stroke="#334155" stroke-width="2.5"/>
        <!-- Parallel branch top -->
        <rect x="108" y="18" width="114" height="48" rx="6" fill="var(--surface, #fff)" stroke="#2563eb" stroke-width="2.2"/>
        <rect x="134" y="8" width="64" height="20" rx="5" fill="#dbeafe" stroke="#2563eb"/>
        <text x="166" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">${r1}</text>
        <rect x="134" y="56" width="64" height="20" rx="5" fill="#dbeafe" stroke="#2563eb"/>
        <text x="166" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">${r2}</text>
        <!-- Series resistor right -->
        <rect x="282" y="82" width="62" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
        <text x="313" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">${r3}</text>
        <!-- Battery left -->
        <rect x="10" y="84" width="56" height="28" rx="6" fill="#fee2e2" stroke="#dc2626"/>
        <text x="38" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">${v}</text>
        <!-- Current arrow bottom -->
        <text x="176" y="155" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">← Arus Total I = V / R_total</text>
      `;
      return this.wrapSvg(cfg.title || "Skema Rangkaian Listrik Arus Searah (Paralel + Seri)", "0 0 356 182", inner, cfg.caption || "Hitung hambatan paralel R₁ || R₂ terlebih dahulu, lalu jumlahkan dengan seri R₃.");
    },

    bohrAtom(cfg) {
      const symbol = cfg.symbol || "Na (Z=11)";
      const shells = cfg.shells || [2, 8, 1];
      const radii = [32, 54, 76];
      let dots = "";
      shells.forEach((cnt, idx) => {
        const rad = radii[idx];
        for (let i = 0; i < cnt; i++) {
          const ang = (Math.PI * 2 * i) / cnt - Math.PI / 2;
          const x = (120 + rad * Math.cos(ang)).toFixed(1);
          const y = (94 + rad * Math.sin(ang)).toFixed(1);
          dots += `<circle cx="${x}" cy="${y}" r="4.2" fill="${idx === shells.length - 1 ? "#dc2626" : "#2563eb"}"/>`;
        }
      });
      const inner = `
        <circle cx="120" cy="94" r="76" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
        <circle cx="120" cy="94" r="54" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="120" cy="94" r="32" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="120" cy="94" r="16" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <text x="120" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Inti</text>
        ${dots}
        <rect x="218" y="34" width="120" height="114" rx="10" fill="var(--surface-alt, #f8fafc)" stroke="var(--border, #cbd5e1)"/>
        <text x="278" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${symbol}</text>
        <text x="232" y="80" font-size="11.5" font-weight="700" fill="#1d4ed8">Kulit K = ${shells[0] || 0}</text>
        <text x="232" y="100" font-size="11.5" font-weight="700" fill="#1d4ed8">Kulit L = ${shells[1] || 0}</text>
        <text x="232" y="120" font-size="11.5" font-weight="800" fill="#dc2626">Kulit M = ${shells[2] || 0} (Valensi)</text>
      `;
      return this.wrapSvg(cfg.title || "Model Atom Bohr & Konfigurasi Elektron", "0 0 352 188", inner, cfg.caption || "Titik merah menunjukkan elektron valensi pada kulit terluar (penentu golongan utama).");
    },

    hydrostaticTank(cfg) {
      const h = cfg.h || "h = 10 m";
      const rho = cfg.rho || "ρ = 1.000 kg/m³";
      const inner = `
        <rect x="44" y="28" width="176" height="142" rx="6" fill="#bae6fd" fill-opacity="0.45" stroke="#0284c7" stroke-width="2.5"/>
        <path d="M44,44 Q66,36 88,44 T132,44 T176,44 T220,44" fill="none" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="132" cy="134" r="9" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <text x="132" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">P</text>
        <line x1="168" y1="44" x2="168" y2="134" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4,3"/>
        <line x1="160" y1="44" x2="176" y2="44" stroke="#dc2626" stroke-width="2"/>
        <line x1="160" y1="134" x2="176" y2="134" stroke="#dc2626" stroke-width="2"/>
        <rect x="234" y="42" width="110" height="96" rx="10" fill="var(--surface-alt, #f8fafc)" stroke="var(--border, #cbd5e1)"/>
        <text x="289" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">${h}</text>
        <text x="289" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">${rho}</text>
        <text x="289" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">Ph = ρ · g · h</text>
      `;
      return this.wrapSvg(cfg.title || "Fluida Statis — Tekanan Hidrostatis pada Kedalaman h", "0 0 356 184", inner, cfg.caption || "Kedalaman h selalu diukur tegak lurus dari permukaan zat cair.");
    },

    supplyDemandCurve(cfg) {
      const eqLabel = cfg.eqLabel || "E (Q*, P*)";
      const inner = `
        <line x1="56" y1="22" x2="56" y2="168" stroke="currentColor" stroke-width="2.2"/>
        <line x1="56" y1="168" x2="318" y2="168" stroke="currentColor" stroke-width="2.2"/>
        <text x="40" y="28" font-size="12" font-weight="800" fill="currentColor">P</text>
        <text x="312" y="183" font-size="12" font-weight="800" fill="currentColor">Q</text>
        <line x1="82" y1="42" x2="278" y2="152" stroke="#dc2626" stroke-width="3"/>
        <line x1="82" y1="152" x2="278" y2="42" stroke="#16a34a" stroke-width="3"/>
        <line x1="56" y1="97" x2="180" y2="97" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,4"/>
        <line x1="180" y1="97" x2="180" y2="168" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,4"/>
        <circle cx="180" cy="97" r="6" fill="#2563eb"/>
        <text x="284" y="156" font-size="12" font-weight="800" fill="#dc2626">D (Demand)</text>
        <text x="284" y="44" font-size="12" font-weight="800" fill="#16a34a">S (Supply)</text>
        <rect x="192" y="84" width="84" height="24" rx="6" fill="#dbeafe" stroke="#2563eb"/>
        <text x="234" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">${eqLabel}</text>
      `;
      return this.wrapSvg(cfg.title || "Kurva Keseimbangan Pasar (Demand & Supply)", "0 0 360 192", inner, cfg.caption || "Titik keseimbangan E terjadi saat jumlah diminta (Qd) = jumlah ditawarkan (Qs).");
    },

    pulmonaryHeart(cfg) {
      const inner = `
        <rect x="120" y="14" width="110" height="36" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="175" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">🫁 Paru-Paru</text>
        <rect x="92" y="96" width="82" height="68" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="133" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Jantung Kanan</text>
        <text x="133" y="142" text-anchor="middle" font-size="10" fill="#0369a1">(Kaya CO₂)</text>
        <rect x="178" y="96" width="82" height="68" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="219" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">Jantung Kiri</text>
        <text x="219" y="142" text-anchor="middle" font-size="10" fill="#991b1b">(Kaya O₂)</text>
        <path d="M126,96 L126,50" stroke="#0284c7" stroke-width="3" fill="none"/>
        <text x="64" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">Arteri Pulmonalis ↑</text>
        <path d="M224,50 L224,96" stroke="#dc2626" stroke-width="3" fill="none"/>
        <text x="290" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">↓ Vena Pulmonalis (O₂)</text>
      `;
      return this.wrapSvg(cfg.title || "Skema Peredaran Darah Kecil (Pulmonalis)", "0 0 356 178", inner, cfg.caption || "Vena Pulmonalis membawa darah kaya O₂ dari paru-paru menuju serambi kiri jantung.");
    },

    gisOverlay(cfg) {
      const inner = `
        <polygon points="48,46 168,26 248,54 128,74" fill="#dcfce7" fill-opacity="0.88" stroke="#16a34a" stroke-width="2"/>
        <text x="148" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Layer 1: Kemiringan Lereng</text>
        <polygon points="48,92 168,72 248,100 128,120" fill="#dbeafe" fill-opacity="0.88" stroke="#2563eb" stroke-width="2"/>
        <text x="148" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">Layer 2: Curah Hujan</text>
        <polygon points="48,138 168,118 248,146 128,166" fill="#fef3c7" fill-opacity="0.88" stroke="#d97706" stroke-width="2"/>
        <text x="148" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Layer 3: Jenis Tanah</text>
        <rect x="256" y="74" width="90" height="52" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="301" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">OVERLAY</text>
        <text x="301" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Peta Rawan</text>
      `;
      return this.wrapSvg(cfg.title || "Analisis SIG — Tumpang Susun (Overlay)", "0 0 356 180", inner, cfg.caption || "Overlay menggabungkan beberapa peta tematik menjadi peta informasi spasial baru.");
    },

    opticsConvexLens(cfg) {
      const inner = `
        <line x1="20" y1="95" x2="334" y2="95" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4,4"/>
        <ellipse cx="176" cy="95" rx="12" ry="64" fill="#bae6fd" fill-opacity="0.6" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="116" cy="95" r="3.5" fill="#dc2626"/><text x="112" y="113" font-size="11" font-weight="800" fill="#dc2626">F₁</text>
        <circle cx="236" cy="95" r="3.5" fill="#dc2626"/><text x="232" y="113" font-size="11" font-weight="800" fill="#dc2626">F₂</text>
        <line x1="76" y1="95" x2="76" y2="54" stroke="#1d4ed8" stroke-width="3"/>
        <text x="58" y="48" font-size="11" font-weight="800" fill="#1d4ed8">Benda (s)</text>
        <polyline points="76,54 176,54 296,136" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
        <line x1="76" y1="54" x2="296" y2="136" stroke="#059669" stroke-width="2"/>
        <line x1="296" y1="95" x2="296" y2="136" stroke="#7c3aed" stroke-width="3"/>
        <text x="256" y="154" font-size="11" font-weight="800" fill="#7c3aed">Bayangan (s')</text>
      `;
      return this.wrapSvg(cfg.title || "Lensa Cembung (Konvergen) — 1/f = 1/s + 1/s'", "0 0 352 172", inner, cfg.caption || "Sinar sejajar sumbu utama dibiaskan melalui titik fokus F₂.");
    }
  };

  global.ABB_SMPSMA_VISUALS = Visuals;

  const DATA = global.ABB_SMPSMA_DATA;
  if (!DATA) return;

  function qItem(id, kelas, mapel, topik, kesulitan, soal, opsi, kunci, tips, pembahasan, konsepInti, aturanEmas, visualSvg) {
    const jenjang = kelas <= 9 ? "SMP" : "SMA";
    return {
      id, jenjang, kelas, mapel, topik, kesulitan, soal, opsi, kunci,
      tips, pembahasan, konsepInti, aturanEmas,
      visualSvg: visualSvg || "",
      sumberReferensi: `Buku Teks Resmi Kurikulum Merdeka ${jenjang} Kelas ${kelas} (SIBI Kemendikdasmen)`
    };
  }

  /* ==================== PASANG DIAGRAM SVG KE SOAL KURASI YANG SUDAH ADA ==================== */
  const diagramAttachMap = {
    "smp8-mat-1": Visuals.pythagorasTriangle({ a: "6 cm", b: "8 cm", c: "c = ?" }),
    "smp8-ipa-2": Visuals.transverseWave({ amp: "A", lam: "λ = 2 m" }),
    "smp9-mat-2": Visuals.cylinderSolid({ r: "r = 7 cm", h: "t = 10 cm" }),
    "sma10-kim-1": Visuals.bohrAtom({ symbol: "Na (Z = 11)", shells: [2, 8, 1] }),
    "sma11-fis-1": Visuals.hydrostaticTank({ h: "h = 10 m", rho: "ρ = 1.000 kg/m³" }),
    "sma11-bio-1": Visuals.pulmonaryHeart({}),
    "sma12-fis-1": Visuals.resistorCircuit({ v: "12 V", r1: "6 Ω", r2: "3 Ω", r3: "2 Ω" }),
    "sma12-geo-1": Visuals.gisOverlay({})
  };

  DATA.SMP_CURATED_QUESTIONS.forEach(q => {
    if (diagramAttachMap[q.id] && !q.visualSvg) q.visualSvg = diagramAttachMap[q.id];
  });
  DATA.SMA_CURATED_QUESTIONS.forEach(q => {
    if (diagramAttachMap[q.id] && !q.visualSvg) q.visualSvg = diagramAttachMap[q.id];
  });

  /* ==================== +15 SOAL KURASI BARU SMP (KELAS 7–9) ==================== */
  const EXTRA_SMP = [
    // Kelas 7 (+5)
    qItem("smp7-v2-mat-1", 7, "Matematika", "Segitiga & Sudut (Geometri Datar)", "Sedang",
      "Sebuah segitiga siku-siku memiliki panjang sisi penyiku 9 cm dan 12 cm. Panjang sisi miring (hipotenusa) segitiga tersebut adalah...",
      ["13 cm", "15 cm", "18 cm", "21 cm"], 1,
      "Gunakan kelipatan tripel Pythagoras dasar 3-4-5 dikali 3!",
      "c = √(9² + 12²) = √(81 + 144) = √225 = 15 cm.",
      "Pada segitiga siku-siku berlaku a² + b² = c².",
      "Tripel 3-4-5 × 3 = 9-12-15.",
      Visuals.pythagorasTriangle({ a: "9 cm", b: "12 cm", c: "c = ?" })),
    qItem("smp7-v2-ipa-1", 7, "IPA", "Suhu & Kalor (Konversi Termometer)", "Sedang",
      "Suhu udara di ruang laboratorium tercatat 40°C. Jika diukur menggunakan skala Reamur (°R), nilai suhu tersebut adalah...",
      ["28°R", "32°R", "36°R", "50°R"], 1,
      "Perbandingan C : R = 5 : 4, jadi R = (4/5) × C.",
      "t°R = (4/5) × 40 = 4 × 8 = 32°R.",
      "Perbandingan skala termometer C : R : (F-32) : (K-273) = 5 : 4 : 9 : 5.",
      "Dari Celcius ke Reamur selalu dikali 4/5."),
    qItem("smp7-v2-ips-1", 7, "IPS", "Permintaan, Penawaran & Harga Pasar", "Sedang",
      "Perhatikan kurva pasar di atas. Titik perpotongan E antara kurva permintaan (D) dan kurva penawaran (S) menunjukkan kondisi...",
      ["Harga keseimbangan (ekuilibrium) pasar", "Kelebihan penawaran mutlak (surplus)", "Kelangkaan bahan baku lokal", "Inflasi biaya produksi"], 0,
      "Perpotongan D dan S = Equilibrium (jumlah diminta = jumlah ditawarkan).",
      "Titik E(Q*, P*) adalah harga dan kuantitas keseimbangan pasar di mana kesepakatan antara pembeli dan penjual tercapai.",
      "Hukum permintaan: harga naik -> permintaan turun; hukum penawaran: harga naik -> penawaran naik.",
      "Perpotongan D & S = Ekuilibrium.",
      Visuals.supplyDemandCurve({ eqLabel: "E (Q*, P*)" })),
    qItem("smp7-v2-bind-1", 7, "Bahasa Indonesia", "Teks Prosedur & Kalimat Imperatif", "Mudah",
      "Manakah kalimat berikut yang merupakan ciri kebahasaan kalimat imperatif (perintah) dalam teks prosedur?",
      ["Air rebusan jahe terasa sangat hangat di tenggorokan.", "Tuangkan 200 ml air hangat ke dalam gelas lalu aduk hingga larut.", "Jahe merah telah lama dimanfaatkan masyarakat Nusantara.", "Mengapa minuman herbal banyak diminati saat musim hujan?"], 1,
      "Kalimat imperatif diawali kata kerja perintah (-kan / -lah).",
      "Kata 'Tuangkan' dan 'aduk' adalah verba imperatif yang memberi instruksi langkah kerja secara langsung pada teks prosedur.",
      "Teks prosedur memuat tujuan, alat/bahan, langkah berurutan, kalimat imperatif, dan konjungsi temporal.",
      "Cari kata kerja perintah: tuangkan, potonglah, masukkan, aduk."),
    qItem("smp7-v2-ppkn-1", 7, "Pendidikan Pancasila", "Keberagaman & Bhinneka Tunggal Ika", "Mudah",
      "Semboyan 'Bhinneka Tunggal Ika' pada lambang negara Garuda Pancasila berasal dari kitab Sutasoma karangan...",
      ["Mpu Prapanca", "Mpu Tantular", "Mpu Gandring", "Mpu Sedah"], 1,
      "Sutasoma = Mpu Tantular; Negarakertagama = Mpu Prapanca.",
      "Frasa Bhinneka Tunggal Ika tertulis dalam Kakawin Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit, bermakna berbeda-beda tetapi tetap satu jua.",
      "Keberagaman suku, agama, ras, dan antargolongan (SARA) merupakan kekayaan bangsa yang dipersatukan Pancasila.",
      "Sutasoma -> Mpu Tantular."),

    // Kelas 8 (+5)
    qItem("smp8-v2-mat-1", 8, "Matematika", "Persamaan Garis Lurus (Gradien)", "Sedang",
      "Perhatikan grafik garis lurus yang melalui titik A(1, 2) dan B(4, 8). Besar gradien (kemiringan) garis tersebut adalah...",
      ["1", "2", "3", "4"], 1,
      "Gradien m = Δy / Δx = (y₂ - y₁) / (x₂ - x₁).",
      "m = (8 - 2) / (4 - 1) = 6 / 3 = 2.",
      "Gradien positif menandakan garis naik dari kiri ke kanan; gradien negatif menandakan garis turun.",
      "Selalu kurangkan y dengan y di pembilang, dan x dengan x di penyebut secara konsisten.",
      Visuals.linearGradientGraph({ p1: "(1, 2)", p2: "(4, 8)", eq: "m = (8-2)/(4-1)" })),
    qItem("smp8-v2-ipa-1", 8, "IPA", "Optika Geometri — Lensa Cembung", "Sulit",
      "Sebuah benda diletakkan 30 cm di depan lensa cembung yang memiliki jarak fokus 15 cm. Jarak bayangan yang terbentuk adalah...",
      ["15 cm", "20 cm", "30 cm", "45 cm"], 2,
      "Gunakan 1/f = 1/s + 1/s' (atau ingat: jika benda tepat di 2f, bayangan juga di 2f!).",
      "1/s' = 1/15 - 1/30 = 2/30 - 1/30 = 1/30 => s' = 30 cm (nyata, terbalik, sama besar).",
      "Rumus lensa tipis: 1/f = 1/s + 1/s' dengan perbesaran M = |s'/s|.",
      "Benda di 2f lensa cembung selalu menghasilkan bayangan nyata, terbalik, sama besar di 2f.",
      Visuals.opticsConvexLens({})),
    qItem("smp8-v2-bing-1", 8, "Bahasa Inggris", "Simple Past Tense & Recount Text", "Mudah",
      "Last Sunday, my classmates and I ___ to the science museum and observed a solar system model.",
      ["go", "goes", "went", "going"], 2,
      "Penanda waktu 'Last Sunday' menandakan Simple Past Tense (Verb 2).",
      "Verb 2 (past form) dari 'go' adalah 'went', selaras dengan klausa paralel 'observed' (V2).",
      "Recount text menceritakan pengalaman lampau menggunakan Simple Past Tense.",
      "Last week / yesterday / ago -> pakai Verb 2."),
    qItem("smp8-v2-ips-1", 8, "IPS", "Mobilitas Sosial & Salurannya", "Sedang",
      "Seorang guru teladan di sebuah SMP negeri kemudian diangkat menjadi kepala sekolah karena prestasi dan dedikasinya. Bentuk mobilitas sosial tersebut adalah...",
      ["Mobilitas vertikal naik (social climbing)", "Mobilitas vertikal turun (social sinking)", "Mobilitas horizontal", "Mobilitas geografis semata"], 0,
      "Status/jabatan meningkat ke tingkat lebih tinggi = vertical climbing.",
      "Promosi dari guru menjadi kepala sekolah menaikkan kedudukan/tanggung jawab sosial secara vertikal ke atas (social climbing).",
      "Pendidikan dan organisasi profesi merupakan saluran utama mobilitas sosial vertikal.",
      "Naik jabatan = Social Climbing; Pindah setara = Horizontal."),
    qItem("smp8-v2-ppkn-1", 8, "Pendidikan Pancasila", "Tata Urutan Peraturan Perundang-undangan", "Sedang",
      "Menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011, peraturan perundang-undangan yang kedudukannya tepat berada satu tingkat di bawah UUD NRI Tahun 1945 adalah...",
      ["Undang-Undang / Perppu", "Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR)", "Peraturan Pemerintah (PP)", "Peraturan Presiden (Perpres)"], 1,
      "Hafalkan urutan 7 tingkat: UUD -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda Prov -> Perda Kab/Kota.",
      "Hierarki Pasal 7 UU 12/2011 menempatkan Ketetapan MPR tepat di bawah UUD NRI Tahun 1945 dan di atas UU/Perppu.",
      "Asas lex superior derogat legi inferiori: peraturan yang lebih rendah tidak boleh bertentangan dengan yang lebih tinggi.",
      "UUD -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda."),

    // Kelas 9 (+5)
    qItem("smp9-v2-mat-1", 9, "Matematika", "Grafik Fungsi Kuadrat & Titik Puncak", "Sedang",
      "Perhatikan grafik parabola f(x) = x² - 4x + 3 di atas. Koordinat titik puncak (minimum) parabola tersebut adalah...",
      ["(2, -1)", "(2, 1)", "(-2, -1)", "(1, 3)"], 0,
      "Sumbu simetri xp = -b / (2a), lalu substitusi xp ke f(x) untuk mencari yp!",
      "a = 1, b = -4, c = 3. Maka xp = -(-4)/(2·1) = 2, dan yp = 2² - 4(2) + 3 = 4 - 8 + 3 = -1. Titik puncak = (2, -1).",
      "Jika a > 0 parabola terbuka ke atas (memiliki nilai minimum); jika a < 0 terbuka ke bawah.",
      "xp = -b/(2a), yp = f(xp).",
      Visuals.parabolaGraph({ label: "f(x) = x² - 4x + 3", vertex: "Puncak (2, -1)", r1: "x₁ = 1", r2: "x₂ = 3" })),
    qItem("smp9-v2-ipa-1", 9, "IPA", "Rangkaian Listrik & Daya Listrik", "Sedang",
      "Sebuah lampu belajar bekerja pada tegangan 12 V dan mengalirkan arus 0,5 A selama 2 menit (120 detik). Energi listrik yang digunakan lampu tersebut adalah...",
      ["360 Joule", "720 Joule", "1.440 Joule", "12 Joule"], 1,
      "Ubah menit ke detik dulu! Rumus energi listrik: W = V × I × t.",
      "W = 12 V × 0,5 A × 120 s = 6 W × 120 s = 720 Joule.",
      "Daya listrik P = V · I (Watt), dan energi listrik W = P · t = V · I · t (Joule).",
      "Selalu konversi waktu t ke satuan SI (detik) untuk hasil Joule."),
    qItem("smp9-v2-bind-1", 9, "Bahasa Indonesia", "Teks Pidato Persuasif (Ethos, Pathos, Logos)", "Sedang",
      "Dalam pidato persuasif, pembicara menyajikan data statistik pengurangan sampah plastik sebesar 35% guna meyakinkan audiens secara rasional. Pendekatan persuasi ini disebut...",
      ["Logos (pendekatan logika & data)", "Pathos (pendekatan emosi)", "Ethos (etika/kredibilitas semata)", "Satire fiksi"], 0,
      "Logos = Logika/data; Pathos = Perasaan/emosi; Ethos = Etika/kredibilitas.",
      "Penyajian fakta, angka statistik, dan penalaran logis merupakan strategi persuasi Logos.",
      "Tiga pilar persuasi Aristoteles: Ethos (kepercayaan), Pathos (empati), Logos (bukti rasional).",
      "Data & logika = Logos."),
    qItem("smp9-v2-bing-1", 9, "Bahasa Inggris", "Passive Voice (Simple Present & Past)", "Sedang",
      "Active: 'The students clean the school library every Friday.' The correct passive form is...",
      ["The school library is cleaned by the students every Friday.", "The school library was cleaned by the students every Friday.", "The school library cleans by the students every Friday.", "The school library is cleaning every Friday."], 0,
      "Simple Present Passive = is/am/are + Verb 3.",
      "Kalimat aktif berbentuk Simple Present ('clean' + 'every Friday'), sehingga bentuk pasifnya menggunakan 'is + V3 (cleaned)'.",
      "Pola dasar Passive Voice: Object -> Subject + to be (sesuai tense) + V3 + by Agent.",
      "Periksa tense kalimat aktif dulu: V1 -> is/are + V3; V2 -> was/were + V3."),
    qItem("smp9-v2-ips-1", 9, "IPS", "Globalisasi & Ekonomi Kreatif", "Mudah",
      "Pemanfaatan platform digital oleh pengrajin batik lokal untuk memasarkan karya hingga ke mancanegara merupakan contoh dampak positif globalisasi di bidang...",
      ["Ekonomi dan perluasan akses pasar UMKM", "Penghapusan seluruh budaya daerah", "Isolasi perdagangan internasional", "Penurunan literasi teknologi"], 0,
      "Perluasan pasar produk lokal lewat teknologi = dampak positif ekonomi globalisasi.",
      "Globalisasi digital membuka peluang ekonomi kreatif dan UMKM lokal menembus pasar ekspor tanpa perantara panjang.",
      "Sikap bijak menghadapi globalisasi adalah adaptif terhadap teknologi sambil menjaga jati diri budaya bangsa.",
      "Bedakan dampak positif (inovasi, akses pasar) vs tantangan (konsumerisme, lunturnya budaya).")
  ];

  /* ==================== +15 SOAL KURASI BARU SMA (KELAS 10–12) ==================== */
  const EXTRA_SMA = [
    // Kelas 10 (+5)
    qItem("sma10-v2-mat-1", 10, "Matematika", "Fungsi Kuadrat & Sumbu Simetri", "Sedang",
      "Perhatikan grafik parabola f(x) = x² - 6x + 8. Nilai minimum fungsi dan titik potong sumbu-X berturut-turut adalah...",
      ["Minimum -1; titik potong (2,0) dan (4,0)", "Minimum 1; titik potong (2,0) dan (4,0)", "Minimum -1; titik potong (-2,0) dan (-4,0)", "Minimum -2; titik potong (1,0) dan (8,0)", "Minimum 0; titik potong (3,0) saja"], 0,
      "Faktorkan x² - 6x + 8 = (x - 2)(x - 4) = 0, lalu substitusi x puncak = 3.",
      "Akar-akar: (x-2)(x-4)=0 -> x=2 dan x=4. Sumbu simetri xp = (2+4)/2 = 3, sehingga nilai minimum f(3) = 9 - 18 + 8 = -1.",
      "Sumbu simetri selalu berada tepat di tengah dua akar real: xp = (x₁ + x₂) / 2.",
      "Cek cepat: (x-2)(x-4) -> jumlah 6, hasil kali 8.",
      Visuals.parabolaGraph({ label: "f(x) = x² - 6x + 8", vertex: "Puncak (3, -1)", r1: "x₁ = 2", r2: "x₂ = 4" })),
    qItem("sma10-v2-fis-1", 10, "Fisika", "Hukum II Newton & Dinamika Partikel", "Sedang",
      "Sebuah balok bermassa 4 kg berada di lantai datar licin dan ditarik gaya horizontal 20 N ke kanan serta gaya 8 N ke kiri. Percepatan balok tersebut adalah...",
      ["2 m/s² ke kanan", "3 m/s² ke kanan", "5 m/s² ke kanan", "7 m/s² ke kanan", "3 m/s² ke kiri"], 1,
      "Cari resultan gaya dulu: ΣF = F_kanan - F_kiri, lalu a = ΣF / m.",
      "ΣF = 20 N - 8 N = 12 N ke kanan. Menurut Hukum II Newton: a = ΣF / m = 12 / 4 = 3 m/s² ke kanan.",
      "Hukum II Newton: ΣF = m · a (arah percepatan selalu searah resultan gaya).",
      "Gaya berlawanan arah dikurangkan; gaya searah dijumlahkan."),
    qItem("sma10-v2-kim-1", 10, "Kimia", "Stoikiometri — Konsep Mol & Massa Molar", "Sedang",
      "Diketahui Ar C = 12 dan Ar O = 16. Jumlah mol yang terkandung dalam 22 gram gas karbon dioksida (CO₂) adalah...",
      ["0,25 mol", "0,5 mol", "1,0 mol", "1,5 mol", "2,0 mol"], 1,
      "Hitung Mr CO₂ = 12 + 2(16) = 44, lalu n = massa / Mr.",
      "Mr CO₂ = 12 + 32 = 44 g/mol. Jumlah mol n = 22 / 44 = 0,5 mol.",
      "Hubungan mol: n = m / Mr = V(STP) / 22,4 = N / (6,02 × 10²³).",
      "Hitung Mr senyawa dengan teliti sebelum membagi massa."),
    qItem("sma10-v2-eko-1", 10, "Ekonomi", "Keseimbangan Pasar (Fungsi Demand & Supply)", "Sulit",
      "Diketahui fungsi permintaan Qd = 40 - 2P dan fungsi penawaran Qs = -10 + 3P. Harga (P*) dan kuantitas (Q*) keseimbangan pasar berturut-turut adalah...",
      ["P* = 10 dan Q* = 20", "P* = 8 dan Q* = 24", "P* = 12 dan Q* = 16", "P* = 10 dan Q* = 30", "P* = 6 dan Q* = 28"], 0,
      "Syarat keseimbangan pasar: Qd = Qs!",
      "40 - 2P = -10 + 3P => 50 = 5P => P* = 10. Substitusi ke Qd: Q* = 40 - 2(10) = 20.",
      "Keseimbangan pasar terjadi saat Qd = Qs atau Pd = Ps.",
      "Uji balik hasil P* ke KEDUA persamaan: Qd(10)=20 dan Qs(10)=20 (cocok!).",
      Visuals.supplyDemandCurve({ eqLabel: "E (20, 10)" })),
    qItem("sma10-v2-bio-1", 10, "Biologi", "Struktur & Replikasi Virus", "Mudah",
      "Virus disebut sebagai makhluk peralihan (metaorganisme) karena hanya dapat berkembang biak di dalam sel hidup inang dan dapat dikristalkan. Materi genetik virus berupa...",
      ["DNA saja atau RNA saja (tidak pernah keduanya sekaligus)", "Selalu DNA dan RNA secara bersamaan", "Hanya dinding sel selulosa", "Mitokondria dan ribosom lengkap", "Kloroplas autotrof"], 0,
      "Virus tidak punya organel sel; asam nukleatnya hanya salah satu: DNA ATAU RNA.",
      "Setiap jenis virus hanya memiliki satu jenis asam nukleat (DNA atau RNA) yang diselubungi kapsid protein dan bersifat parasit obligat intraseluler.",
      "Siklus replikasi virus terdiri atas siklus litik (memecah sel inang) dan lisogenik (profag).",
      "Virus = aseluler + (DNA atau RNA) + kapsid."),

    // Kelas 11 (+5)
    qItem("sma11-v2-mat-1", 11, "Matematika", "Limit Fungsi Aljabar (Pemfaktoran)", "Sedang",
      "Nilai dari lim (x → 3) (x² - 9) / (x - 3) adalah...",
      ["0", "3", "6", "9", "Tak hingga"], 2,
      "Bentuk 0/0! Faktorkan pembilang x² - 9 = (x - 3)(x + 3) lalu coret faktor pembuat nol.",
      "lim (x→3) [(x-3)(x+3)/(x-3)] = lim (x→3) (x + 3) = 3 + 3 = 6.",
      "Untuk limit bentuk tak tentu 0/0, lakukan pemfaktoran, perkalian sekawan, atau aturan L'Hôpital.",
      "Selalu cek substitusi langsung dulu; jika 0/0, faktorkan!"),
    qItem("sma11-v2-fis-1", 11, "Fisika", "Gelombang Berjalan & Cepat Rambat", "Sedang",
      "Perhatikan diagram gelombang transversal di atas. Jika panjang 1 gelombang λ = 2 m dan frekuensi sumber getar f = 5 Hz, maka cepat rambat gelombang tersebut adalah...",
      ["2,5 m/s", "5 m/s", "7 m/s", "10 m/s", "20 m/s"], 3,
      "Cepat rambat gelombang v = λ × f.",
      "v = 2 m × 5 Hz = 10 m/s.",
      "Hubungan periode T = 1/f dan cepat rambat v = λ·f = λ/T.",
      "Satuan SI: λ (meter), f (Hz = 1/s), v (m/s).",
      Visuals.transverseWave({ amp: "A", lam: "λ = 2 m" })),
    qItem("sma11-v2-kim-1", 11, "Kimia", "Laju Reaksi & Faktor yang Memengaruhinya", "Mudah",
      "Pada reaksi pelarutan tablet effervescent dalam air, cara yang paling efektif untuk mempercepat laju reaksi adalah...",
      ["Menghancurkan tablet menjadi serbuk dan menggunakan air hangat", "Membiarkan tablet utuh dan menggunakan air es", "Menurunkan suhu air hingga 0°C", "Mengurangi luas permukaan bidang sentuh", "Menghilangkan pengadukan dan mendinginkan wadah"], 0,
      "Luas permukaan lebih besar (serbuk) + suhu lebih tinggi = tumbukan efektif meningkat!",
      "Memperluas bidang sentuh (serbuk) dan menaikkan suhu memperbesar energi kinetik partikel sehingga frekuensi tumbukan efektif meningkat tajam.",
      "Empat faktor laju reaksi: konsentrasi, luas permukaan, suhu, dan katalis (menurunkan energi aktivasi Ea).",
      "Serbuk + Panas + Katalis = Reaksi makin cepat."),
    qItem("sma11-v2-geo-1", 11, "Geografi", "Litosfer & Mitigasi Bencana Gempa", "Mudah",
      "Indonesia berada pada pertemuan tiga lempeng tektonik utama (Indo-Australia, Eurasia, dan Pasifik). Tindakan mitigasi struktural prabencana yang tepat terhadap ancaman gempa bumi adalah...",
      ["Menerapkan standar bangunan tahan gempa dan jalur evakuasi jelas", "Membangun permukiman padat tepat di garis sesar aktif", "Menghapus simulasi evakuasi di sekolah", "Mengabaikan peta zonasi rawan bencana", "Menutup akses informasi BMKG"], 0,
      "Mitigasi struktural prabencana = penguatan fisik bangunan & infrastruktur keselamatan.",
      "Bangunan tahan gempa, pemetaan sesar aktif, dan jalur evakuasi merupakan langkah kunci mitigasi prabencana untuk menekan risiko korban jiwa.",
      "Siklus penanggulangan bencana: Prabencana (mitigasi/kesiapsiagaan) -> Tanggap Darurat -> Pascabencana (rehabilitasi/rekonstruksi).",
      "Prabencana = pencegahan & kesiapsiagaan sebelum bencana terjadi."),
    qItem("sma11-v2-sej-1", 11, "Sejarah", "Sumpah Pemuda 28 Oktober 1928", "Mudah",
      "Makna strategis ikrar ketiga Sumpah Pemuda 28 Oktober 1928 ('menjunjung bahasa persatuan, bahasa Indonesia') bagi integrasi bangsa adalah...",
      ["Menyatukan komunikasi lintas ratusan suku bangsa tanpa menghapus bahasa daerah", "Melarang penggunaan seluruh bahasa daerah di rumah tangga", "Mengganti aksara Nusantara dengan bahasa kolonial Belanda", "Membatasi organisasi pemuda hanya di Pulau Jawa", "Menghapus keragaman budaya lokal"], 0,
      "Bahasa Indonesia = lingua franca pemersatu sambil tetap melestarikan bahasa daerah.",
      "Kongres Pemuda II menegaskan bahasa Indonesia sebagai bahasa persatuan yang menjembatani komunikasi nasional sekaligus menghormati keberagaman bahasa daerah.",
      "Tiga ikrar Sumpah Pemuda: satu tanah air, satu bangsa, satu bahasa persatuan.",
      "Kongres Pemuda II (27–28 Okt 1928) -> pertama kali dikumandangkan Indonesia Raya."),

    // Kelas 12 (+5)
    qItem("sma12-v2-mat-1", 12, "Matematika", "Peluang Kejadian Majemuk (Dua Dadu)", "Sedang",
      "Dua buah dadu bersisi enam dilempar bersama-sama satu kali. Peluang munculnya mata dadu berjumlah 7 adalah...",
      ["1/12", "1/9", "1/6", "5/36", "7/36"], 2,
      "n(S) dua dadu = 36. Pasangan berjumlah 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 pasang!",
      "Banyak titik sampel n(S) = 6 × 6 = 36. Banyak kejadian berjumlah 7 adalah n(A) = 6, sehingga P(A) = 6/36 = 1/6.",
      "Peluang kejadian P(A) = n(A) / n(S), dengan 0 ≤ P(A) ≤ 1.",
      "Jumlah 7 adalah jumlah paling sering muncul pada lemparan 2 dadu (6 dari 36)."),
    qItem("sma12-v2-fis-1", 12, "Fisika", "Induksi Elektromagnetik (Transformator Ideal)", "Sedang",
      "Sebuah transformator ideal memiliki lilitan primer 500 lilitan dan lilitan sekunder 100 lilitan. Jika tegangan masukan primer 220 V, tegangan keluaran sekundernya adalah...",
      ["22 V", "44 V", "110 V", "440 V", "1.100 V"], 1,
      "Trafo ideal: Vp / Vs = Np / Ns (lilitan turun 5× -> tegangan juga turun 5×!).",
      "Vs = (Ns / Np) × Vp = (100 / 500) × 220 V = (1/5) × 220 = 44 V (trafo step-down).",
      "Pada trafo ideal berlaku Vp/Vs = Np/Ns = Is/Ip (efisiensi 100%).",
      "Ns < Np = Step-Down (penurun tegangan); Ns > Np = Step-Up."),
    qItem("sma12-v2-kim-1", 12, "Kimia", "Sifat Koligatif Larutan (Penurunan Titik Beku)", "Sulit",
      "Penerapan prinsip penurunan titik beku larutan (ΔTf) dalam kehidupan sehari-hari tampak pada peristiwa...",
      ["Penaburan garam dapur pada es batu pembuat es puter agar suhu lebih dingin dari 0°C", "Pembuatan gula merah dari nira kelapa dengan pemanasan", "Penggunaan karbon aktif untuk menjernihkan air sumur", "Pembakaran bahan bakar bensin dalam silinder mesin", "Pelapisan besi menggunakan cat minyak agar tidak berkarat"], 0,
      "Zat terlarut (garam) menurunkan titik beku pelarut (air) di bawah 0°C!",
      "Penambahan NaCl pada es batu menurunkan titik beku campuran es-air sehingga es mencair sambil menyerap kalor dari adonan es puter (suhu turun di bawah 0°C).",
      "Empat sifat koligatif hanya bergantung pada jumlah partikel zat terlarut: ΔP, ΔTb, ΔTf, dan π (tekanan osmotik).",
      "Garam di es puter / pencair salju = Penurunan Titik Beku (ΔTf)."),
    qItem("sma12-v2-bio-1", 12, "Biologi", "Metabolisme Sel — Cara Kerja Enzim", "Sedang",
      "Pernyataan yang paling tepat mengenai sifat enzim sebagai biokatalisator dalam metabolisme sel adalah...",
      ["Mempercepat reaksi dengan menurunkan energi aktivasi tanpa ikut habis bereaksi", "Mengubah arah keseimbangan reaksi secara permanen dan habis terpakai", "Bekerja efektif pada semua rentang suhu hingga 100°C", "Terdiri atas asam nukleat murni yang tidak dipengaruhi pH", "Hanya berfungsi di luar tubuh makhluk hidup"], 0,
      "Katalis = menurunkan energi aktivasi (Ea) & kembali utuh setelah reaksi!",
      "Enzim (umumnya protein) bekerja spesifik pada substrat tertentu (Lock & Key / Induced Fit), menurunkan energi aktivasi, bekerja pada suhu & pH optimum, dan tidak ikut habis bereaksi.",
      "Suhu terlalu tinggi (>55°C) menyebabkan denaturasi enzim (kerusakan struktur protein permanen).",
      "Enzim: spesifik + turunkan Ea + tidak habis + sensitif suhu/pH."),
    qItem("sma12-v2-eko-1", 12, "Ekonomi", "Kebijakan Moneter Bank Sentral (Inflasi)", "Sedang",
      "Saat laju inflasi meningkat tajam akibat jumlah uang beredar terlalu banyak, kebijakan moneter kontraktif yang dapat ditempuh Bank Indonesia adalah...",
      ["Menaikkan suku bunga acuan (BI-Rate) dan menjual surat berharga (SBI/SBN)", "Menurunkan suku bunga acuan serendah mungkin", "Menurunkan rasio giro wajib minimum (GWM) bank umum", "Membeli surat berharga pemerintah dari masyarakat secara besar-besaran", "Mencetak uang kartal baru tanpa batas"], 0,
      "Inflasi (uang terlalu banyak) -> REM peredaran uang: naikkan bunga, naikkan GWM, JUAL surat berharga!",
      "Menaikkan suku bunga acuan mendorong masyarakat menabung, dan menjual surat berharga (operasi pasar terbuka) menyerap kelebihan uang beredar sehingga tekanan inflasi mereda.",
      "Moneter kontraktif (tight money policy) melawan inflasi; moneter ekspansif (easy money policy) mendorong pertumbuhan saat resesi.",
      "Ingat kata kunci inflasi: Naikkan Bunga, Naikkan GWM, Jual SBN.")
  ];

  // Append uniquely to SMP & SMA banks
  const smpIds = new Set(DATA.SMP_CURATED_QUESTIONS.map(q => q.id));
  EXTRA_SMP.forEach(q => { if (!smpIds.has(q.id)) DATA.SMP_CURATED_QUESTIONS.push(q); });

  const smaIds = new Set(DATA.SMA_CURATED_QUESTIONS.map(q => q.id));
  EXTRA_SMA.forEach(q => { if (!smaIds.has(q.id)) DATA.SMA_CURATED_QUESTIONS.push(q); });

  /* ==================== TAMBAHKAN MODUL VISUAL INTERAKTIF KE RINGKASAN MATERI ==================== */
  if (DATA.STUDY_MODULES && Array.isArray(DATA.STUDY_MODULES.SMP)) {
    DATA.STUDY_MODULES.SMP.push({
      title: "📊 Galeri Diagram Visual Geometri & Sains SMP (Pythagoras, Tabung, Gelombang & Kurva Pasar)",
      keywords: "diagram svg visual pythagoras tabung gelombang pasar gradien lensa",
      body: `<div class="grid-2">${Visuals.pythagorasTriangle({ a: "a (tegak)", b: "b (alas)", c: "c = √(a²+b²)" })}${Visuals.transverseWave({ amp: "Amplitudo", lam: "1λ (1 Bukit+1 Lembah)" })}</div>`
    });
  }
  if (DATA.STUDY_MODULES && Array.isArray(DATA.STUDY_MODULES.SMA)) {
    DATA.STUDY_MODULES.SMA.push({
      title: "📊 Galeri Diagram Visual Matematika, Sains & IPS SMA (Parabola, Rangkaian, Atom Bohr & SIG)",
      keywords: "diagram svg visual parabola rangkaian bohr atom hidrostatis sig overlay pasar",
      body: `<div class="grid-2">${Visuals.resistorCircuit({ v: "12 V", r1: "6 Ω", r2: "3 Ω", r3: "2 Ω" })}${Visuals.bohrAtom({ symbol: "Na (Z = 11)", shells: [2, 8, 1] })}</div>`
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
