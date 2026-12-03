(function () {
  const STORAGE_KEY = "rr_portfolio_lang";
  const SUPPORTED = ["en", "ru", "kk"];

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage quota or strict privacy mode blocks
    }
  }

  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, part) {
      return acc && Object.prototype.hasOwnProperty.call(acc, part) ? acc[part] : undefined;
    }, obj);
  }

  function detectInitialLocale() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED.includes(fromQuery)) {
      return fromQuery;
    }

    const stored = (safeGetStorage(STORAGE_KEY) || "").toLowerCase();
    if (SUPPORTED.includes(stored)) {
      return stored;
    }

    const navLang = (navigator.language || "en").toLowerCase();
    for (const code of SUPPORTED) {
      if (navLang.startsWith(code)) {
        return code;
      }
    }
    return "en";
  }

  const I18nController = {
    current: "en",

    init: function () {
      const initial = detectInitialLocale();
      this.setLocale(initial, { updateUrl: false });

      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-lang");
          if (target) {
            this.setLocale(target, { updateUrl: true });
          }
        });
      });
    },

    getBundle: function (code) {
      const locales = window.PORTFOLIO_LOCALES || {};
      return locales[code] || locales.en;
    },

    setLocale: function (code, options) {
      const opts = options || { updateUrl: true };
      const resolved = SUPPORTED.includes(code) ? code : "en";
      const bundle = this.getBundle(resolved);
      this.current = resolved;

      document.documentElement.setAttribute("lang", bundle.htmlLang || resolved);
      document.title = bundle.meta.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", bundle.meta.description);
      }

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const val = getByPath(bundle, key);
        if (typeof val === "string") {
          el.textContent = val;
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        const val = getByPath(bundle, key);
        if (typeof val === "string") {
          el.setAttribute("placeholder", val);
        }
      });

      document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
        const key = el.getAttribute("data-i18n-alt");
        const val = getByPath(bundle, key);
        if (typeof val === "string") {
          el.setAttribute("alt", val);
        }
      });

      document.querySelectorAll(".lang-btn").forEach((btn) => {
        const isActive = btn.getAttribute("data-lang") === resolved;
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      safeSetStorage(STORAGE_KEY, resolved);

      if (opts.updateUrl && window.history && window.history.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", resolved);
        window.history.replaceState({}, "", url.toString());
      }

      window.dispatchEvent(new CustomEvent("portfolio:localeChanged", { detail: { code: resolved, bundle: bundle } }));
    }
  };

  window.I18nController = I18nController;
})();
