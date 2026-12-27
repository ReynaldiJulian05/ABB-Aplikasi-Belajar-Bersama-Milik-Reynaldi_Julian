/* ABB — Aplikasi Belajar Bersama v15.0 (Modular + PWA) | by Reynaldi Julian | src/js/19-pwa-runtime.js */
/* ============================================================================
   v14.4 FINAL RELEASE QUICK WINS (NON-DESTRUCTIVE):
   - Proteksi beforeunload saat sesi Try-Out (STAN, SNBT, maupun SD) aktif
   - Global Error Handler (window.error & unhandledrejection) dengan banner
     pemulihan dan tombol salin log error
   - Tombol eksplisit Hapus Gemini API Key (app.clearAiApiKey)
   ============================================================================ */
(function applyV14FinalQuickWins() {
  "use strict";

  let _lastErrMsg = "";
  function showRecoveryBanner(title, detail) {
    try {
      const msg = `[${new Date().toISOString()}] ${title}: ${detail}`;
      if (msg === _lastErrMsg) return;
      _lastErrMsg = msg;
      const box = document.getElementById("abbGlobalErrorBanner");
      const txt = document.getElementById("abbGlobalErrorText");
      const btn = document.getElementById("abbCopyErrorBtn");
      if (!box || !txt) return;
      txt.textContent = msg;
      if (btn) {
        btn.onclick = function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(msg).then(() => {
              btn.textContent = "✅ Tersalin!";
              setTimeout(() => { btn.textContent = "📋 Salin Detail Error"; }, 2200);
            }).catch(() => {});
          }
        };
      }
      box.classList.add("open");
    } catch (_) {}
  }

  window.addEventListener("error", function (ev) {
    const src = ev.filename ? `${ev.filename.split("/").pop()}:${ev.lineno || 0}` : "inline";
    showRecoveryBanner("RuntimeError", `${ev.message || "Unknown error"} (${src})`);
  });

  window.addEventListener("unhandledrejection", function (ev) {
    const reason = ev && ev.reason
      ? (ev.reason.message || String(ev.reason))
      : "Promise rejection tanpa keterangan";
    showRecoveryBanner("AsyncError", reason);
  });

  window.addEventListener("beforeunload", function (ev) {
    try {
      const activeEl = document.getElementById("tryoutActive");
      const isVisible = activeEl && activeEl.style.display !== "none" && activeEl.offsetParent !== null;
      const hasState = typeof app !== "undefined" && app && app.toState && !app.toState.finished;
      if (isVisible && hasState) {
        const warning = "Sesi Try-Out masih berlangsung. Progres ujian saat ini belum selesai — yakin ingin keluar?";
        ev.preventDefault();
        ev.returnValue = warning;
        return warning;
      }
    } catch (_) {}
  });

  if (typeof app !== "undefined" && app) {
    app.clearAiApiKey = function () {
      const input = document.getElementById("geminiApiKeyInput");
      const model = (document.getElementById("geminiModelSelect") && document.getElementById("geminiModelSelect").value) || "gemini-2.5-flash";
      if (input) input.value = "";
      this.aiConfig = { apiKey: "", model };
      try { localStorage.setItem("rj_ai_config", JSON.stringify(this.aiConfig)); } catch (_) {}
      const st = document.getElementById("aiSettingsStatus");
      if (st) {
        st.textContent = "🗑️ API Key berhasil dihapus dari browser.";
        setTimeout(() => { st.textContent = ""; }, 3500);
      }
      if (typeof this.showToast === "function") {
        this.showToast("🗑️ Gemini API Key telah dihapus.");
      }
    };
  }
})();


/* ============================================================================
   v15.0 PWA RUNTIME & INPUT SANITIZER (Service Worker + Install Prompt + XSS Guard)
   © 2026 Reynaldi Julian (reynaldijulian05@gmail.com)
   ============================================================================ */
window.abbSanitizeHtml = function (dirty) {
  let s = String(dirty == null ? "" : dirty);
  s = s.replace(/<\s*(script|iframe|object|embed|applet|link|meta|style|base|form)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "");
  s = s.replace(/<\s*(script|iframe|object|embed|applet|link|meta|base)\b[^>]*\/?>/gi, "");
  s = s.replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  s = s.replace(/(href|src|xlink:href)\s*=\s*(["'])\s*javascript:[\s\S]*?\2/gi, '$1=$2#$2');
  return s;
};

window.AbbPWA = (function () {
  "use strict";
  let _deferredPrompt = null;

  function showBtn(visible) {
    const btn = document.getElementById("pwaInstallBtn");
    if (btn) btn.style.display = visible ? "inline-flex" : "none";
  }

  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    _deferredPrompt = ev;
    showBtn(true);
  });

  window.addEventListener("appinstalled", function () {
    _deferredPrompt = null;
    showBtn(false);
    if (typeof app !== "undefined" && app && typeof app.showToast === "function") {
      app.showToast("📲 ABB berhasil dipasang! Sekarang dapat dibuka langsung 100% offline.");
    }
  });

  // Daftarkan Service Worker hanya di origin HTTP/HTTPS (aman pada file:// lokal)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(function () {});
    });
  }

  return {
    async promptInstall() {
      if (!_deferredPrompt) {
        if (typeof app !== "undefined" && app && typeof app.showToast === "function") {
          app.showToast("ℹ️ Gunakan menu browser → 'Install App' / 'Tambahkan ke Layar Utama'.");
        }
        return;
      }
      try {
        _deferredPrompt.prompt();
        await _deferredPrompt.userChoice;
      } catch (_) {}
      _deferredPrompt = null;
      showBtn(false);
    }
  };
})();

function _abbBootAll() {
  app.init();
  if (typeof AbbRouter !== "undefined" && AbbRouter.init) AbbRouter.init();
}
if (document.readyState === "loading") { window.addEventListener("DOMContentLoaded", _abbBootAll); } else { _abbBootAll(); }
