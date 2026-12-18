/* ABB — Aplikasi Belajar Bersama v15.1 (Modular + PWA) | by Reynaldi Julian | src/js/21-scratchpad.js */
/* ============================================================================
   DIGITAL SCRATCHPAD (CORETAN DIGITAL OFFLINE — HTML5 CANVAS + MATH NOTES)
   Mendukung Pena, Stabilo, Penghapus, Undo/Redo, Kertas Grid/Titik/Polos,
   Simpan PNG, Catatan Teks + Simbol Matematika, dan penyimpanan per soal.
   ============================================================================ */
(function initAbbScratchpad(global) {
  "use strict";

  const MATH_SUBJECTS = new Set([
    "TIU", "PK", "PM", "TPA",
    "Matematika", "Fisika", "Kimia", "Ekonomi", "IPA", "IPAS"
  ]);

  const MATH_SYMBOLS = ["√", "²", "³", "π", "×", "÷", "±", "≤", "≥", "≠", "∫", "°", "→"];

  const state = {
    isOpen: false,
    layoutMode: "split",  // "split" (side-by-side on desktop >=1100px) | "floating"
    dockSide: "right",    // "right" | "left"
    tool: "pen",          // "pen" | "highlighter" | "eraser"
    color: "#1d4ed8",
    size: 3,
    paper: "bg-grid",     // "bg-grid" | "bg-dots" | "bg-plain"
    currentKey: "global",
    currentLabel: "Coretan Bebas",
    store: {},            // key -> { strokes: [], redo: [], notes: "" }
    drawing: false,
    activeStroke: null,
    canvas: null,
    ctx: null,
    panel: null,
    notesEl: null
  };

  function getBucket(key) {
    const k = key || "global";
    if (!state.store[k]) {
      state.store[k] = { strokes: [], redo: [], notes: "" };
    }
    return state.store[k];
  }

  function isMathSubject(sub) {
    if (!sub) return false;
    return MATH_SUBJECTS.has(String(sub).trim());
  }

  function ensurePanel() {
    if (state.panel) return state.panel;
    const el = document.createElement("aside");
    el.id = "abbScratchpadPanel";
    el.className = "scratchpad-floating no-print";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Coretan Digital Matematika dan TIU");
    el.innerHTML = `
      <div class="scratchpad-header">
        <strong>✏️ Coretan Digital <span id="spContextBadge" style="font-weight:500;font-size:0.76rem;opacity:0.85;"></span></strong>
        <div style="display:flex;gap:4px;align-items:center;">
          <button type="button" class="btn btn-ghost btn-sm" id="spLayoutModeBtn" style="padding:3px 7px;font-size:0.74rem;" onclick="AbbScratchpad.toggleLayoutMode()" title="Beralih antara tampilan Split berdampingan atau Melayang" aria-label="Ubah mode tampilan Split atau Melayang">◫ Split</button>
          <button type="button" class="btn btn-ghost btn-sm" id="spDockSideBtn" style="padding:3px 7px;font-size:0.74rem;" onclick="AbbScratchpad.toggleSide()" title="Pindah posisi Kiri / Kanan" aria-label="Pindah posisi Coretan Kiri atau Kanan">⇄</button>
          <button type="button" class="btn btn-ghost btn-sm" style="padding:3px 7px;font-size:0.74rem;" onclick="AbbScratchpad.downloadPng()" title="Simpan coretan sebagai PNG">💾</button>
          <button type="button" class="btn btn-ghost btn-sm" style="padding:3px 7px;font-size:0.74rem;" onclick="AbbScratchpad.close()" aria-label="Tutup Coretan Digital">✕</button>
        </div>
      </div>
      <div class="scratchpad-toolbar">
        <button type="button" class="sp-tool-btn active" data-sp-tool="pen" onclick="AbbScratchpad.setTool('pen')">✏️ Pena</button>
        <button type="button" class="sp-tool-btn" data-sp-tool="highlighter" onclick="AbbScratchpad.setTool('highlighter')">🖍️ Stabilo</button>
        <button type="button" class="sp-tool-btn" data-sp-tool="eraser" onclick="AbbScratchpad.setTool('eraser')">🧽 Hapus</button>
        <span style="width:1px;height:18px;background:var(--border);margin:0 2px;"></span>
        <button type="button" class="sp-color-dot active" data-sp-color="#1d4ed8" style="background:#1d4ed8;" onclick="AbbScratchpad.setColor('#1d4ed8')" aria-label="Warna biru"></button>
        <button type="button" class="sp-color-dot" data-sp-color="#0f172a" style="background:#0f172a;" onclick="AbbScratchpad.setColor('#0f172a')" aria-label="Warna hitam"></button>
        <button type="button" class="sp-color-dot" data-sp-color="#dc2626" style="background:#dc2626;" onclick="AbbScratchpad.setColor('#dc2626')" aria-label="Warna merah"></button>
        <button type="button" class="sp-color-dot" data-sp-color="#15803d" style="background:#15803d;" onclick="AbbScratchpad.setColor('#15803d')" aria-label="Warna hijau"></button>
        <button type="button" class="sp-color-dot" data-sp-color="#d97706" style="background:#d97706;" onclick="AbbScratchpad.setColor('#d97706')" aria-label="Warna kuning oranye"></button>
        <span style="width:1px;height:18px;background:var(--border);margin:0 2px;"></span>
        <select id="spWidthSelect" aria-label="Ketebalan pena" style="width:auto;padding:3px 6px;font-size:0.76rem;border-radius:7px;" onchange="AbbScratchpad.setSize(Number(this.value))">
          <option value="2">Tipis</option>
          <option value="3" selected>Sedang</option>
          <option value="6">Tebal</option>
        </select>
        <button type="button" class="sp-tool-btn" id="spPaperBtn" onclick="AbbScratchpad.cyclePaper()" title="Ganti pola kertas">▦ Grid</button>
        <button type="button" class="sp-tool-btn" onclick="AbbScratchpad.undo()" title="Undo">↩️</button>
        <button type="button" class="sp-tool-btn" onclick="AbbScratchpad.redo()" title="Redo">↪️</button>
        <button type="button" class="sp-tool-btn" onclick="AbbScratchpad.clearCurrent()" title="Bersihkan coretan soal ini">🗑️</button>
      </div>
      <div id="spCanvasWrap" class="sp-canvas-wrap bg-grid">
        <canvas id="abbScratchpadCanvas"></canvas>
      </div>
      <div class="sp-notes-bar">
        <div class="sp-math-symbols">
          ${MATH_SYMBOLS.map(s => `<button type="button" class="sp-sym-btn" onclick="AbbScratchpad.insertSymbol('${s}')">${s}</button>`).join("")}
        </div>
        <textarea id="spNotesInput" placeholder="Catatan hitung cepat / rumus soal ini (otomatis tersimpan per soal)..."></textarea>
      </div>
    `;
    document.body.appendChild(el);
    state.panel = el;
    state.canvas = el.querySelector("#abbScratchpadCanvas");
    state.ctx = state.canvas.getContext("2d");
    state.notesEl = el.querySelector("#spNotesInput");

    state.notesEl.addEventListener("input", function () {
      const b = getBucket(state.currentKey);
      b.notes = state.notesEl.value;
    });

    bindCanvasPointerEvents(state.canvas);
    window.addEventListener("resize", function () {
      if (state.isOpen) {
        syncLayoutClasses();
        resizeCanvas();
      }
    });
    return el;
  }

  function syncLayoutClasses() {
    if (!state.panel) return;
    const isDesktop = (typeof window !== "undefined" ? window.innerWidth : 1280) >= 1100;
    const useSplit = state.isOpen && state.layoutMode === "split" && isDesktop;
    state.panel.classList.toggle("mode-split", useSplit);
    state.panel.classList.toggle("dock-left", state.dockSide === "left");
    if (document.body) {
      document.body.classList.toggle("abb-scratchpad-split", useSplit);
      document.body.classList.toggle("abb-scratchpad-left", useSplit && state.dockSide === "left");
    }
    const modeBtn = state.panel.querySelector("#spLayoutModeBtn");
    if (modeBtn) {
      modeBtn.textContent = state.layoutMode === "split" ? "◫ Split" : "⬜ Layang";
    }
  }

  function resizeCanvas() {
    if (!state.canvas) return;
    const wrap = state.canvas.parentElement;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(240, Math.floor(rect.width));
    const h = Math.max(180, Math.floor(rect.height));
    state.canvas.width = Math.floor(w * dpr);
    state.canvas.height = Math.floor(h * dpr);
    state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  function getPoint(ev) {
    const rect = state.canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top
    };
  }

  function bindCanvasPointerEvents(canvas) {
    canvas.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      ev.preventDefault();
      canvas.setPointerCapture(ev.pointerId);
      const pt = getPoint(ev);
      const isDark = document.body.classList.contains("dark");
      let strokeColor = state.color;
      if (state.tool === "pen" && strokeColor === "#0f172a" && isDark) {
        strokeColor = "#f8fafc";
      }
      state.drawing = true;
      state.activeStroke = {
        tool: state.tool,
        color: strokeColor,
        size: state.tool === "highlighter" ? Math.max(14, state.size * 4) : (state.tool === "eraser" ? Math.max(16, state.size * 5) : state.size),
        alpha: state.tool === "highlighter" ? 0.32 : 1,
        points: [pt]
      };
      drawStrokeSegment(state.activeStroke, pt, pt);
    });

    canvas.addEventListener("pointermove", function (ev) {
      if (!state.drawing || !state.activeStroke) return;
      ev.preventDefault();
      const pt = getPoint(ev);
      const pts = state.activeStroke.points;
      const prev = pts[pts.length - 1];
      pts.push(pt);
      drawStrokeSegment(state.activeStroke, prev, pt);
    });

    function finishStroke() {
      if (!state.drawing || !state.activeStroke) return;
      const b = getBucket(state.currentKey);
      b.strokes.push(state.activeStroke);
      b.redo = [];
      state.activeStroke = null;
      state.drawing = false;
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
  }

  function drawStrokeSegment(stroke, p0, p1) {
    const ctx = state.ctx;
    if (!ctx) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = stroke.size;
    if (stroke.tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = stroke.alpha;
      ctx.strokeStyle = stroke.color;
    }
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
    ctx.restore();
  }

  function redraw() {
    if (!state.ctx || !state.canvas) return;
    const wrap = state.canvas.parentElement;
    const w = wrap ? wrap.clientWidth : state.canvas.width;
    const h = wrap ? wrap.clientHeight : state.canvas.height;
    state.ctx.clearRect(0, 0, w, h);
    const b = getBucket(state.currentKey);
    for (let i = 0; i < b.strokes.length; i++) {
      const s = b.strokes[i];
      const pts = s.points;
      if (!pts.length) continue;
      if (pts.length === 1) {
        drawStrokeSegment(s, pts[0], pts[0]);
      } else {
        for (let j = 1; j < pts.length; j++) {
          drawStrokeSegment(s, pts[j - 1], pts[j]);
        }
      }
    }
  }

  const AbbScratchpad = {
    isMathSubject,

    setQuestionContext(qKey, label) {
      state.currentKey = qKey || "global";
      state.currentLabel = label || "Coretan Bebas";
      if (!state.panel) return;
      const badge = state.panel.querySelector("#spContextBadge");
      if (badge) badge.textContent = "• " + state.currentLabel;
      const b = getBucket(state.currentKey);
      if (state.notesEl) state.notesEl.value = b.notes || "";
      if (state.isOpen) redraw();
    },

    open(qKey, label) {
      ensurePanel();
      if (qKey) this.setQuestionContext(qKey, label);
      state.isOpen = true;
      state.panel.classList.add("open");
      syncLayoutClasses();
      setTimeout(() => {
        resizeCanvas();
        const b = getBucket(state.currentKey);
        if (state.notesEl) state.notesEl.value = b.notes || "";
      }, 30);
    },

    close() {
      state.isOpen = false;
      if (state.panel) state.panel.classList.remove("open");
      syncLayoutClasses();
    },

    toggle(qKey, label) {
      if (state.isOpen && (!qKey || qKey === state.currentKey)) {
        this.close();
      } else {
        this.open(qKey || state.currentKey, label || state.currentLabel);
      }
    },

    setTool(t) {
      state.tool = t;
      if (!state.panel) return;
      state.panel.querySelectorAll("[data-sp-tool]").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-sp-tool") === t);
      });
    },

    setColor(hex) {
      state.color = hex;
      if (state.tool === "eraser") this.setTool("pen");
      if (!state.panel) return;
      state.panel.querySelectorAll("[data-sp-color]").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-sp-color") === hex);
      });
    },

    setSize(px) {
      state.size = Math.max(1, Math.min(16, Number(px) || 3));
    },

    cyclePaper() {
      const order = ["bg-grid", "bg-dots", "bg-plain"];
      const labels = { "bg-grid": "▦ Grid", "bg-dots": "⁘ Titik", "bg-plain": "▢ Polos" };
      const idx = (order.indexOf(state.paper) + 1) % order.length;
      state.paper = order[idx];
      if (!state.panel) return;
      const wrap = state.panel.querySelector("#spCanvasWrap");
      const btn = state.panel.querySelector("#spPaperBtn");
      if (wrap) {
        wrap.classList.remove("bg-grid", "bg-dots", "bg-plain");
        wrap.classList.add(state.paper);
      }
      if (btn) btn.textContent = labels[state.paper];
    },

    toggleSide() {
      ensurePanel();
      state.dockSide = state.dockSide === "right" ? "left" : "right";
      syncLayoutClasses();
    },

    toggleLayoutMode() {
      ensurePanel();
      state.layoutMode = state.layoutMode === "split" ? "floating" : "split";
      syncLayoutClasses();
      setTimeout(() => resizeCanvas(), 30);
    },

    undo() {
      const b = getBucket(state.currentKey);
      if (!b.strokes.length) return;
      b.redo.push(b.strokes.pop());
      redraw();
    },

    redo() {
      const b = getBucket(state.currentKey);
      if (!b.redo.length) return;
      b.strokes.push(b.redo.pop());
      redraw();
    },

    clearCurrent() {
      const b = getBucket(state.currentKey);
      b.strokes = [];
      b.redo = [];
      b.notes = "";
      if (state.notesEl) state.notesEl.value = "";
      redraw();
    },

    insertSymbol(sym) {
      if (!state.notesEl) return;
      const el = state.notesEl;
      const start = el.selectionStart || el.value.length;
      const end = el.selectionEnd || el.value.length;
      el.value = el.value.slice(0, start) + sym + el.value.slice(end);
      el.selectionStart = el.selectionEnd = start + sym.length;
      el.focus();
      getBucket(state.currentKey).notes = el.value;
    },

    downloadPng() {
      if (!state.canvas) return;
      const tmp = document.createElement("canvas");
      tmp.width = state.canvas.width;
      tmp.height = state.canvas.height;
      const tctx = tmp.getContext("2d");
      tctx.fillStyle = document.body.classList.contains("dark") ? "#0f172a" : "#ffffff";
      tctx.fillRect(0, 0, tmp.width, tmp.height);
      tctx.drawImage(state.canvas, 0, 0);
      const a = document.createElement("a");
      a.href = tmp.toDataURL("image/png");
      a.download = "coretan-abb-" + state.currentKey.replace(/[^a-z0-9_-]/gi, "_") + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (typeof app !== "undefined" && app.showToast) {
        app.showToast("💾 Gambar coretan berhasil diunduh (.png)");
      }
    }
  };

  global.AbbScratchpad = AbbScratchpad;
})(typeof window !== "undefined" ? window : globalThis);
