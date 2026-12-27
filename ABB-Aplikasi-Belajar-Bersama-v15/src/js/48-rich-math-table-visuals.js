/* ABB — Aplikasi Belajar Bersama v23.0 | by Reynaldi Julian | src/js/48-rich-math-table-visuals.js */
/* ============================================================================
   MESIN RENDERER KONTEN KAYA 100% OFFLINE (ZERO CDN, XSS-SAFE)
   1. Pecahan Matematika Bertingkat Rekursif (\frac{a}{b}), Akar (\sqrt{}),
      Pangkat (^{}), Indeks (_{}), & Simbol (\times, \div, \pm, \le, \ge, \neq)
   2. Tabel Data Responsif (q.table terstruktur ATAU Markdown | col | col |)
   3. Tabel Poin Nilai TKP (1–5) & PPPK (1–4) otomatis sinkron huruf acak A–E
   4. Diagram SVG Busur Loncatan Deret (q.seriesArcs — gaya soal No. 48–50)
   5. Diagram SVG Posisi Duduk / Meja Analitis (q.seatingDiagram — No. 59–60)
   6. Gambar Lokal Data-URI aman (q.imageDataUrl — zero external URL)
   ============================================================================ */
(function initAbbRichRender(global) {
  "use strict";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Extract balanced {...} starting at openIdx
  function readBraceGroup(s, openIdx) {
    if (s[openIdx] !== "{") return null;
    let depth = 0;
    for (let i = openIdx; i < s.length; i++) {
      if (s[i] === "{") depth++;
      else if (s[i] === "}") {
        depth--;
        if (depth === 0) return { content: s.slice(openIdx + 1, i), nextIdx: i + 1 };
      }
    }
    return null;
  }

  function formatInlineMath(escaped) {
    let s = escaped
      .replace(/\\times\b/g, "×")
      .replace(/\\div\b/g, "÷")
      .replace(/\\cdot\b/g, "·")
      .replace(/\\pm\b/g, "±")
      .replace(/\\le\b/g, "≤")
      .replace(/\\ge\b/g, "≥")
      .replace(/\\neq\b/g, "≠")
      .replace(/\\approx\b/g, "≈")
      .replace(/\\pi\b/g, "π")
      .replace(/\\Delta\b/g, "Δ")
      .replace(/\\mu\b/g, "μ")
      .replace(/\\sigma\b/g, "σ")
      .replace(/\\alpha\b/g, "α")
      .replace(/\\beta\b/g, "β")
      .replace(/\\theta\b/g, "θ")
      .replace(/\\infty\b/g, "∞");

    // Recursive parser for \frac{}{}, \sqrt[n]{}, ^{}, _{}
    let out = "";
    let i = 0;
    while (i < s.length) {
      if (s.startsWith("\\frac{", i)) {
        const g1 = readBraceGroup(s, i + 5);
        if (g1 && s[g1.nextIdx] === "{") {
          const g2 = readBraceGroup(s, g1.nextIdx);
          if (g2) {
            out += `<span class="abb-frac abb-math-inline"><span class="abb-num">${formatInlineMath(g1.content)}</span><span class="abb-den">${formatInlineMath(g2.content)}</span></span>`;
            i = g2.nextIdx;
            continue;
          }
        }
      }
      if (s.startsWith("\\sqrt[", i)) {
        const closeBr = s.indexOf("]{", i + 6);
        if (closeBr !== -1) {
          const idxTxt = s.slice(i + 6, closeBr);
          const g = readBraceGroup(s, closeBr + 1);
          if (g) {
            out += `<span class="abb-sqrt abb-math-inline"><sup class="abb-sqrt-idx">${formatInlineMath(idxTxt)}</sup><span class="abb-sqrt-sign">√</span><span class="abb-sqrt-body">${formatInlineMath(g.content)}</span></span>`;
            i = g.nextIdx;
            continue;
          }
        }
      }
      if (s.startsWith("\\sqrt{", i)) {
        const g = readBraceGroup(s, i + 5);
        if (g) {
          out += `<span class="abb-sqrt abb-math-inline"><span class="abb-sqrt-sign">√</span><span class="abb-sqrt-body">${formatInlineMath(g.content)}</span></span>`;
          i = g.nextIdx;
          continue;
        }
      }
      if (s.startsWith("^{", i)) {
        const g = readBraceGroup(s, i + 1);
        if (g) {
          out += `<sup>${formatInlineMath(g.content)}</sup>`;
          i = g.nextIdx;
          continue;
        }
      }
      if (s.startsWith("_{", i)) {
        const g = readBraceGroup(s, i + 1);
        if (g) {
          out += `<sub>${formatInlineMath(g.content)}</sub>`;
          i = g.nextIdx;
          continue;
        }
      }
      out += s[i];
      i++;
    }
    return out;
  }

  function renderTableHtml(tbl) {
    if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return "";
    const caption = tbl.caption ? `<caption>${formatInlineMath(esc(tbl.caption))}</caption>` : "";
    const head = tbl.headers.map(h => `<th>${formatInlineMath(esc(h))}</th>`).join("");
    const body = tbl.rows.map(row => {
      const cells = (Array.isArray(row) ? row : []).map(cell => {
        const txt = String(cell == null ? "" : cell).trim();
        const isNum = /^[\d.,+\-−%Rp\s/()]+$/.test(txt) && /\d/.test(txt) && txt.length <= 24;
        return `<td class="${isNum ? "is-num" : ""}">${formatInlineMath(esc(txt))}</td>`;
      }).join("");
      return `<tr>${cells}</tr>`;
    }).join("");
    return `<div class="abb-table-scroll"><table class="abb-rich-table">${caption}<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }

  // Parse Markdown pipe tables mixed with normal lines
  function renderText(raw) {
    if (raw == null || raw === "") return "";
    const lines = String(raw).replace(/\r\n/g, "\n").split("\n");
    const chunks = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();
      const next = (lines[i + 1] || "").trim();
      // Detect Markdown table header + separator row
      if (line.includes("|") && next && /^\|?[\s:\-|]+\|?$/.test(next) && next.includes("-")) {
        const parseRow = (l) => l.replace(/^\||\|$/g, "").split("|").map(c => c.trim());
        const headers = parseRow(line);
        const rows = [];
        i += 2;
        while (i < lines.length && lines[i].trim().includes("|")) {
          rows.push(parseRow(lines[i].trim()));
          i++;
        }
        chunks.push(renderTableHtml({ headers, rows }));
        continue;
      }
      if (line === "") {
        chunks.push("<br/>");
      } else {
        chunks.push(formatInlineMath(esc(lines[i])));
        if (i < lines.length - 1 && !(lines[i + 1] || "").trim().includes("|")) {
          chunks.push("<br/>");
        }
      }
      i++;
    }
    return chunks.join("");
  }

  function isSafeDataImageUrl(url) {
    if (typeof url !== "string") return false;
    const rx = new RegExp("^data:image/(?:png|jpeg|jpg|webp|svg\\+xml);base64,[A-Za-z0-9+/=]+$", "i");
    return rx.test(url.trim());
  }

  function renderImageHtml(dataUrl, altText) {
    if (!isSafeDataImageUrl(dataUrl)) return "";
    return `<img class="abb-rich-img" src="${dataUrl.trim()}" alt="${esc(altText || "Ilustrasi soal")}" loading="lazy" />`;
  }

  // SVG Series Jump Arcs (gaya soal No. 48, 49, 50)
  function renderSeriesArcsSvg(data) {
    if (!data || !Array.isArray(data.items) || data.items.length < 2) return "";
    const items = data.items;
    const hops = Array.isArray(data.hops) ? data.hops : [];
    const skip = Number(data.step) || 1; // 1 = adjacent, 2 = alternating 2-larik
    const hi = typeof data.highlightIndex === "number" ? data.highlightIndex : items.length - 1;
    const gap = Math.max(54, Math.min(72, Math.floor(460 / Math.max(items.length, 2))));
    const padX = 36;
    const width = padX * 2 + (items.length - 1) * gap;
    const baseY = 34;
    const height = skip === 2 ? 104 : 84;

    const nodes = items.map((val, idx) => {
      const cx = padX + idx * gap;
      const isHi = idx === hi;
      return `<text x="${cx}" y="${baseY}" text-anchor="middle" font-size="16" font-weight="${isHi ? "900" : "700"}" fill="${isHi ? "#1d4ed8" : "currentColor"}">${esc(val)}</text>`;
    }).join("");

    const arcs = [];
    for (let i = 0; i + skip < items.length; i++) {
      const x1 = padX + i * gap;
      const x2 = padX + (i + skip) * gap;
      const midX = (x1 + x2) / 2;
      const depth = skip === 2 ? (i % 2 === 0 ? 44 : 62) : 28;
      const labelY = baseY + depth + 14;
      const strokeCol = (skip === 2 && i % 2 === 1) ? "#0891b2" : "#2563eb";
      const lbl = hops[i] != null ? String(hops[i]) : "";
      arcs.push(`<path d="M ${x1} ${baseY + 8} Q ${midX} ${baseY + 8 + depth * 1.15} ${x2} ${baseY + 8}" fill="none" stroke="${strokeCol}" stroke-width="1.8" stroke-linecap="round"/>`);
      if (lbl) {
        arcs.push(`<text x="${midX}" y="${labelY}" text-anchor="middle" font-size="12" font-weight="700" fill="${strokeCol}">${esc(lbl)}</text>`);
      }
    }

    const title = data.title ? `<div class="abb-visual-card-title">${esc(data.title)}</div>` : "";
    return `<div class="abb-visual-card">${title}<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(data.title || "Diagram pola loncatan deret")}">${nodes}${arcs.join("")}</svg></div>`;
  }

  // SVG Seating / Table Analytical Diagram (gaya soal No. 59–60)
  function renderSeatingSvg(data) {
    if (!data || !Array.isArray(data.positions) || !data.positions.length) return "";
    // positions: [{ side: 'top'|'right'|'bottom'|'left', slot: 0..1, label: 'K(M)' }]
    const width = 340;
    const height = 190;
    const rx = 86, ry = 50, rw = 112, rh = 86;
    const groups = { top: [], right: [], bottom: [], left: [] };
    data.positions.forEach(p => { if (groups[p.side]) groups[p.side].push(p); });

    const seatNodes = [];
    const placeSide = (side, list) => {
      list.forEach((p, idx) => {
        const frac = list.length === 1 ? 0.5 : idx / (list.length - 1);
        let cx = rx + rw / 2, cy = ry + rh / 2, tx = cx, ty = cy, anchor = "middle";
        if (side === "top") { cx = rx + 22 + frac * (rw - 44); cy = ry; tx = cx; ty = cy - 13; }
        else if (side === "bottom") { cx = rx + 22 + frac * (rw - 44); cy = ry + rh; tx = cx; ty = cy + 20; }
        else if (side === "left") { cx = rx; cy = ry + 18 + frac * (rh - 36); tx = cx - 10; ty = cy + 4; anchor = "end"; }
        else if (side === "right") { cx = rx + rw; cy = ry + 18 + frac * (rh - 36); tx = cx + 10; ty = cy + 4; anchor = "start"; }
        const hi = !!p.highlight;
        seatNodes.push(`<circle cx="${cx}" cy="${cy}" r="${hi ? 5.5 : 4}" fill="${hi ? "#1d4ed8" : "currentColor"}"/>`);
        seatNodes.push(`<text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="12" font-weight="${hi ? "800" : "600"}" fill="${hi ? "#1d4ed8" : "currentColor"}">${esc(p.label)}</text>`);
      });
    };
    Object.keys(groups).forEach(s => placeSide(s, groups[s]));

    const legend = Array.isArray(data.legend)
      ? data.legend.map((l, i) => `<text x="234" y="${78 + i * 18}" font-size="11.5" fill="currentColor">${esc(l)}</text>`).join("")
      : "";
    const title = data.title ? `<div class="abb-visual-card-title">${esc(data.title)}</div>` : "";
    return `<div class="abb-visual-card">${title}<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(data.title || "Denah posisi duduk meja")}">
      <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
      ${seatNodes.join("")}
      ${legend}
    </svg></div>`;
  }

  // Auto-synced Weighted Score Table (TKP 1-5 / PPPK 1-4) matching current shuffled A-E order
  function renderScoreTableHtml(q, userChoice, letters) {
    if (!q || !Array.isArray(q.skorOpsi) || !Array.isArray(q.opsi) || q.skorOpsi.length !== q.opsi.length) return "";
    const ltrs = letters || ["A", "B", "C", "D", "E"];
    const maxPts = Math.max(...q.skorOpsi);
    const rows = q.opsi.map((opt, idx) => {
      const pts = q.skorOpsi[idx];
      const cls = [
        pts === maxPts ? "is-best" : "",
        idx === userChoice ? "is-chosen" : ""
      ].filter(Boolean).join(" ");
      const shortOpt = String(opt || "").length > 74 ? String(opt).slice(0, 72) + "…" : String(opt || "");
      return `<tr class="${cls}"><td class="is-center"><strong>${ltrs[idx] || idx + 1}</strong></td><td class="is-center"><strong>${pts}</strong></td><td>${formatInlineMath(esc(shortOpt))}${pts === maxPts ? ' <span class="badge badge-mudah" style="margin-left:6px;">Optimal</span>' : ""}${idx === userChoice ? ' <span class="badge" style="margin-left:4px;">Pilihan Anda</span>' : ""}</td></tr>`;
    }).join("");
    return `<div class="abb-table-scroll abb-score-table-wrap"><table class="abb-rich-table"><caption>📊 Tabel Poin Nilai (Tersinkronisasi Urutan Acak)</caption><thead><tr><th class="is-center">Pilihan</th><th class="is-center">Poin Nilai</th><th>Ringkasan Tindakan</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function renderPreVisuals(q) {
    if (!q) return "";
    const parts = [];
    if (q.imageDataUrl) parts.push(renderImageHtml(q.imageDataUrl, q.topik || "Gambar soal"));
    if (q.table) parts.push(renderTableHtml(q.table));
    if (q.seatingDiagram && q.seatingInStem) parts.push(renderSeatingSvg(q.seatingDiagram));
    if (q.seriesArcs && q.seriesInStem) parts.push(renderSeriesArcsSvg(q.seriesArcs));
    return parts.join("");
  }

  function renderPostVisuals(q, userChoice) {
    if (!q) return "";
    const parts = [];
    if (q.seriesArcs && !q.seriesInStem) parts.push(renderSeriesArcsSvg(q.seriesArcs));
    if (q.seatingDiagram && !q.seatingInStem) parts.push(renderSeatingSvg(q.seatingDiagram));
    if (q.expTable) parts.push(renderTableHtml(q.expTable));
    if (Array.isArray(q.skorOpsi) && q.skorOpsi.length >= 4) {
      parts.push(renderScoreTableHtml(q, userChoice, ["A", "B", "C", "D", "E"]));
    }
    return parts.join("");
  }

  global.AbbRichRender = {
    esc,
    formatInlineMath,
    renderText,
    renderTableHtml,
    renderImageHtml,
    renderSeriesArcsSvg,
    renderSeatingSvg,
    renderScoreTableHtml,
    renderPreVisuals,
    renderPostVisuals,
    isSafeDataImageUrl
  };

  // Non-invasively enhance app.renderStudyQuestion across ALL modes (CPNS, STAN, PPPK, SNBT, 7 KED_*)
  function hookStudyRenderer() {
    if (typeof app === "undefined" || !app || typeof app.renderStudyQuestion !== "function") return;
    if (app._v23RichWrapped) return;
    app._v23RichWrapped = true;
    const orig = app.renderStudyQuestion.bind(app);
    app.renderStudyQuestion = function patchedRichRenderStudy() {
      orig();
      try {
        const container = document.getElementById("studyContainer");
        const prog = this.getCurrentProgress ? this.getCurrentProgress() : null;
        const q = (this.studyFiltered && prog) ? this.studyFiltered[prog.index] : null;
        if (!container || !q) return;

        // 1. Re-render question stem with math/table support if it has rich tokens
        const qEl = container.querySelector(".question-text");
        if (qEl && q.soal && /\\frac|\\sqrt|\^\{|_\{|\\times|\\div|\|.*\|/.test(q.soal)) {
          qEl.innerHTML = renderText(q.soal);
        }

        // 2. Inject pre-answer rich visuals (table / local image / seating in stem)
        const preHtml = renderPreVisuals(q);
        if (preHtml && qEl && !container.querySelector(".abb-v23-pre-vis")) {
          const wrap = document.createElement("div");
          wrap.className = "abb-v23-pre-vis";
          wrap.innerHTML = preHtml;
          qEl.insertAdjacentElement("afterend", wrap);
        }

        // 3. Re-render options with inline math (\frac, \sqrt, ^, _)
        container.querySelectorAll(".options-list .option-item").forEach((btn, idx) => {
          const rawOpt = q.opsi && q.opsi[idx];
          if (!rawOpt || !/\\frac|\\sqrt|\^\{|_\{|\\times|\\div|\\pm|\\le|\\ge|\\neq|\\pi/.test(rawOpt)) return;
          const spans = btn.querySelectorAll("span");
          const txtSpan = spans[1];
          if (txtSpan) txtSpan.innerHTML = formatInlineMath(esc(rawOpt));
        });

        // 4. Enhance post-answer explanation with math/table + SVG arcs/seating + TKP/PPPK score table
        const userChoice = prog.answers[q.id];
        if (userChoice !== undefined) {
          const nb = container.querySelector(".notebook-box");
          if (nb) {
            const expSec = nb.querySelectorAll(".notebook-section")[1];
            if (expSec) {
              const expDiv = expSec.querySelector("div");
              if (expDiv && q.pembahasan && /\\frac|\\sqrt|\^\{|_\{|\\times|\\div|\|.*\|/.test(q.pembahasan)) {
                expDiv.innerHTML = renderText(q.pembahasan);
              }
            }
            if (!nb.querySelector(".abb-v23-post-vis")) {
              const postHtml = renderPostVisuals(q, userChoice);
              if (postHtml) {
                const pw = document.createElement("div");
                pw.className = "abb-v23-post-vis";
                pw.innerHTML = postHtml;
                nb.appendChild(pw);
              }
            }
          }
        }
      } catch (err) {
        console.warn("[AbbRichRender] warning:", err);
      }
    };
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hookStudyRenderer);
    else hookStudyRenderer();
    setTimeout(hookStudyRenderer, 80);
  }
})(typeof window !== "undefined" ? window : globalThis);
