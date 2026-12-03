(function () {
  const THEME_KEY = "rr_portfolio_theme";
  const state = {
    courseFilter: "all",
    projectFilter: "all"
  };

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      // Ignore storage blocks
    }
  }

  function clearChildren(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function attachSpotlight(cell) {
    if (!cell || cell.dataset.spotBound === "true") return;
    cell.dataset.spotBound = "true";
    cell.addEventListener("mousemove", function (event) {
      const rect = cell.getBoundingClientRect();
      cell.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
      cell.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
    });
    cell.addEventListener("mouseleave", function () {
      cell.style.setProperty("--spot-x", "-999px");
      cell.style.setProperty("--spot-y", "-999px");
    });
  }

  function initTheme() {
    const saved = safeGet(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
    applyTheme(initial, false);

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark", true);
      });
    }
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#080b11" : "#f4f6f9");
    }
    if (persist) {
      safeSet(THEME_KEY, theme);
    }
  }

  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!btn || !nav) return;

    function closeMenu() {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMenu();
      }
    });
  }

  function initPortraitFallback() {
    const img = document.getElementById("profile-img");
    const fallback = document.getElementById("profile-fallback");
    if (!img || !fallback) return;

    const candidates = ["./assets/profile.jpg", "./assets/profile.png", "./assets/profile.webp"];
    let idx = 0;

    function tryNextOrFallback() {
      idx += 1;
      if (idx < candidates.length) {
        img.src = candidates[idx];
      } else {
        img.hidden = true;
        fallback.hidden = false;
      }
    }

    img.addEventListener("load", function () {
      img.hidden = false;
      fallback.hidden = true;
    });

    img.addEventListener("error", tryNextOrFallback);
    if (img.complete && img.naturalWidth === 0) {
      tryNextOrFallback();
    }
  }

  function renderFilterBar(containerId, filtersObj, activeKey, onSelect) {
    const bar = document.getElementById(containerId);
    if (!bar || !filtersObj) return;
    clearChildren(bar);

    Object.keys(filtersObj).forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.setAttribute("data-filter", key);
      btn.setAttribute("aria-pressed", key === activeKey ? "true" : "false");
      btn.textContent = filtersObj[key];
      btn.addEventListener("click", function () {
        onSelect(key);
      });
      bar.appendChild(btn);
    });
  }

  function renderCoursework(bundle) {
    const cw = bundle.coursework;
    if (!cw) return;

    renderFilterBar("coursework-filters", cw.filters, state.courseFilter, function (nextKey) {
      state.courseFilter = nextKey;
      renderCoursework(bundle);
    });

    const grid = document.getElementById("coursework-grid");
    if (!grid) return;
    clearChildren(grid);

    const visible = cw.items.filter((item) => state.courseFilter === "all" || item.category === state.courseFilter);
    visible.forEach((course) => {
      const card = document.createElement("article");
      card.className = "bento-cell span-4 card-enter";

      const top = document.createElement("div");
      top.className = "cell-topline";

      const dom = document.createElement("span");
      dom.className = "coord-tag";
      dom.textContent = course.domain;

      const status = document.createElement("span");
      const isCurrent = course.status === "active";
      status.className = "status-chip" + (isCurrent ? " is-active" : "");
      status.textContent = isCurrent ? cw.statusActive : cw.statusCompleted;

      top.appendChild(dom);
      top.appendChild(status);

      const h3 = document.createElement("h3");
      h3.className = "card-title";
      h3.textContent = course.title;

      const p = document.createElement("p");
      p.className = "card-desc";
      p.textContent = course.desc;

      card.appendChild(top);
      card.appendChild(h3);
      card.appendChild(p);
      attachSpotlight(card);
      grid.appendChild(card);
    });
  }

  function renderProjects(bundle) {
    const pr = bundle.projects;
    if (!pr) return;

    renderFilterBar("project-filters", pr.filters, state.projectFilter, function (nextKey) {
      state.projectFilter = nextKey;
      renderProjects(bundle);
    });

    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    clearChildren(grid);

    const visible = pr.items.filter((item) => state.projectFilter === "all" || item.category === state.projectFilter);
    visible.forEach((proj) => {
      const spanClass = state.projectFilter === "all" ? (proj.span || "span-6") : "span-6";
      const card = document.createElement("article");
      card.className = "bento-cell " + spanClass + " card-enter";

      const top = document.createElement("div");
      top.className = "cell-topline";

      const ctx = document.createElement("span");
      ctx.className = "coord-tag";
      ctx.textContent = proj.context;
      top.appendChild(ctx);

      if (!proj.repoUrl && !proj.demoUrl) {
        const badge = document.createElement("span");
        badge.className = "status-chip";
        badge.textContent = pr.docBadge;
        top.appendChild(badge);
      }

      const h3 = document.createElement("h3");
      h3.className = "card-title";
      h3.textContent = proj.title;

      const desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = proj.desc;

      const tags = document.createElement("div");
      tags.className = "tag-row";
      proj.tags.forEach((t) => {
        const pill = document.createElement("span");
        pill.className = "tech-tag";
        pill.textContent = t;
        tags.appendChild(pill);
      });

      card.appendChild(top);
      card.appendChild(h3);
      card.appendChild(desc);
      card.appendChild(tags);

      if (proj.repoUrl || proj.demoUrl) {
        const links = document.createElement("div");
        links.className = "project-links";
        if (proj.repoUrl) {
          const aRepo = document.createElement("a");
          aRepo.href = proj.repoUrl;
          aRepo.target = "_blank";
          aRepo.rel = "noopener noreferrer";
          aRepo.textContent = pr.repoLabel;
          links.appendChild(aRepo);
        }
        if (proj.demoUrl) {
          const aDemo = document.createElement("a");
          aDemo.href = proj.demoUrl;
          aDemo.target = "_blank";
          aDemo.rel = "noopener noreferrer";
          aDemo.textContent = pr.demoLabel;
          links.appendChild(aDemo);
        }
        card.appendChild(links);
      }

      attachSpotlight(card);
      grid.appendChild(card);
    });
  }

  function renderAllSections(bundle) {
    // Hero metrics & facts
    const metricsEl = document.getElementById("hero-metrics");
    if (metricsEl && bundle.identity && Array.isArray(bundle.identity.metrics)) {
      clearChildren(metricsEl);
      bundle.identity.metrics.forEach((m) => {
        const box = document.createElement("div");
        box.className = "metric-box";
        const val = document.createElement("span");
        val.className = "metric-val";
        val.textContent = m.val;
        const lbl = document.createElement("span");
        lbl.className = "metric-lbl";
        lbl.textContent = m.lbl;
        box.appendChild(val);
        box.appendChild(lbl);
        metricsEl.appendChild(box);
      });
    }

    const factsEl = document.getElementById("quick-facts");
    if (factsEl && bundle.identity && Array.isArray(bundle.identity.quickFacts)) {
      clearChildren(factsEl);
      bundle.identity.quickFacts.forEach((fact) => {
        const li = document.createElement("li");
        li.textContent = fact;
        factsEl.appendChild(li);
      });
    }

    // Education Bento
    const eduEl = document.getElementById("education-list");
    if (eduEl && bundle.education && Array.isArray(bundle.education.items)) {
      clearChildren(eduEl);
      bundle.education.items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "bento-cell " + (item.span || "span-6") + " edu-card";

        const period = document.createElement("span");
        period.className = "edu-period";
        period.textContent = item.period;

        const h3 = document.createElement("h3");
        h3.className = "card-title";
        h3.textContent = item.institution;

        const prog = document.createElement("p");
        prog.className = "edu-program";
        prog.textContent = item.program;

        const desc = document.createElement("p");
        desc.className = "card-desc";
        desc.textContent = item.details;

        li.appendChild(period);
        li.appendChild(h3);
        li.appendChild(prog);
        li.appendChild(desc);
        attachSpotlight(li);
        eduEl.appendChild(li);
      });
    }

    renderCoursework(bundle);
    renderProjects(bundle);

    // Honors, Life & Trajectory
    const tr = bundle.trajectory;
    if (tr) {
      const honorsEl = document.getElementById("honors-list");
      if (honorsEl && Array.isArray(tr.honors)) {
        clearChildren(honorsEl);
        tr.honors.forEach((h) => {
          const li = document.createElement("li");
          li.textContent = h;
          honorsEl.appendChild(li);
        });
      }

      const futureCopy = document.getElementById("future-copy");
      if (futureCopy) {
        futureCopy.textContent = tr.futureCopy;
      }

      const futureSteps = document.getElementById("future-steps");
      if (futureSteps && Array.isArray(tr.futureSteps)) {
        clearChildren(futureSteps);
        tr.futureSteps.forEach((step) => {
          const li = document.createElement("li");
          li.textContent = step;
          futureSteps.appendChild(li);
        });
      }

      const lifeSummary = document.getElementById("life-summary");
      if (lifeSummary) {
        lifeSummary.textContent = tr.lifeSummary;
      }

      const langChips = document.getElementById("lang-proficiency");
      if (langChips && Array.isArray(tr.langChips)) {
        clearChildren(langChips);
        tr.langChips.forEach((chipText) => {
          const span = document.createElement("span");
          span.className = "tech-tag";
          span.textContent = chipText;
          langChips.appendChild(span);
        });
      }

      const citiesEl = document.getElementById("cities-list");
      if (citiesEl && Array.isArray(tr.cities)) {
        clearChildren(citiesEl);
        tr.cities.forEach((city) => {
          const span = document.createElement("span");
          span.className = "city-pill";
          span.textContent = city;
          citiesEl.appendChild(span);
        });
      }

      const hobbiesEl = document.getElementById("hobbies-list");
      if (hobbiesEl && Array.isArray(tr.hobbies)) {
        clearChildren(hobbiesEl);
        tr.hobbies.forEach((hb) => {
          const li = document.createElement("li");
          li.textContent = hb;
          hobbiesEl.appendChild(li);
        });
      }
    }
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-item");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    items.forEach((el) => observer.observe(el));
  }

  function validateComposerInputs() {
    const bundle = window.I18nController.getBundle(window.I18nController.current);
    const v = bundle.connect.validation;
    const nameEl = document.getElementById("sender-name");
    const emailEl = document.getElementById("sender-email");
    const messageEl = document.getElementById("sender-message");

    [nameEl, emailEl, messageEl].forEach((el) => {
      if (el) el.removeAttribute("aria-invalid");
    });

    const name = (nameEl ? nameEl.value : "").trim();
    const email = (emailEl ? emailEl.value : "").trim();
    const message = (messageEl ? messageEl.value : "").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (name.length < 2) {
      return { valid: false, error: v.nameRequired, field: nameEl };
    }
    if (!emailRegex.test(email)) {
      return { valid: false, error: v.emailInvalid, field: emailEl };
    }
    if (message.length < 10) {
      return { valid: false, error: v.messageShort, field: messageEl };
    }
    return { valid: true, name: name, email: email, message: message, messages: v };
  }

  function showValidationError(result) {
    setFeedback(result.error, true);
    if (result.field) {
      result.field.setAttribute("aria-invalid", "true");
      result.field.focus();
    }
  }

  function legacyCopyText(text) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function setFeedback(text, isError) {
    const fb = document.getElementById("form-feedback");
    if (!fb) return;
    fb.textContent = text;
    fb.className = "form-feedback " + (isError ? "is-error" : "is-success");
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const copyBtn = document.getElementById("copy-message-btn");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const result = validateComposerInputs();
      if (!result.valid) {
        showValidationError(result);
        return;
      }
      setFeedback(result.messages.mailReady, false);
      const subject = encodeURIComponent("Portfolio Inquiry from " + result.name);
      const body = encodeURIComponent("From: " + result.name + " (" + result.email + ")\n\n" + result.message);
      window.location.href = "mailto:rusik.khanov06@gmail.com?subject=" + subject + "&body=" + body;
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const result = validateComposerInputs();
        if (!result.valid) {
          showValidationError(result);
          return;
        }
        const formatted = "To: rusik.khanov06@gmail.com\nFrom: " + result.name + " <" + result.email + ">\n\n" + result.message;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(formatted)
            .then(function () {
              setFeedback(result.messages.copied, false);
            })
            .catch(function () {
              if (legacyCopyText(formatted)) {
                setFeedback(result.messages.copied, false);
              } else {
                setFeedback(result.messages.copyFailed, true);
              }
            });
        } else if (legacyCopyText(formatted)) {
          setFeedback(result.messages.copied, false);
        } else {
          setFeedback(result.messages.copyFailed, true);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMobileNav();
    initPortraitFallback();
    document.querySelectorAll(".bento-cell").forEach(attachSpotlight);

    window.addEventListener("portfolio:localeChanged", function (e) {
      renderAllSections(e.detail.bundle);
      setFeedback("", false);
    });

    window.I18nController.init();
    initScrollReveal();
    initContactForm();
  });
})();
