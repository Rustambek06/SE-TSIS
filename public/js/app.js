(function () {
  function clearChildren(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function renderDynamicSections(bundle) {
    // Quick facts
    const factsEl = document.getElementById("quick-facts");
    if (factsEl && bundle.identity && Array.isArray(bundle.identity.quickFacts)) {
      clearChildren(factsEl);
      bundle.identity.quickFacts.forEach((fact) => {
        const li = document.createElement("li");
        li.textContent = fact;
        factsEl.appendChild(li);
      });
    }

    // Education timeline
    const eduEl = document.getElementById("education-list");
    if (eduEl && bundle.education && Array.isArray(bundle.education.items)) {
      clearChildren(eduEl);
      bundle.education.items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "timeline-item";

        const period = document.createElement("span");
        period.className = "timeline-period";
        period.textContent = item.period;

        const h3 = document.createElement("h3");
        h3.textContent = item.institution;

        const prog = document.createElement("p");
        prog.style.fontWeight = "600";
        prog.style.margin = "0 0 6px";
        prog.textContent = item.program;

        const desc = document.createElement("p");
        desc.style.margin = "0";
        desc.textContent = item.details;

        li.appendChild(period);
        li.appendChild(h3);
        li.appendChild(prog);
        li.appendChild(desc);
        eduEl.appendChild(li);
      });
    }

    // Coursework cards
    const courseGrid = document.getElementById("coursework-grid");
    if (courseGrid && bundle.coursework && Array.isArray(bundle.coursework.items)) {
      clearChildren(courseGrid);
      bundle.coursework.items.forEach((course) => {
        const card = document.createElement("article");
        card.className = "item-card";

        const badge = document.createElement("span");
        badge.className = "tag-pill";
        badge.textContent = course.code;

        const h3 = document.createElement("h3");
        h3.textContent = course.title;

        const p = document.createElement("p");
        p.style.margin = "0";
        p.textContent = course.desc;

        card.appendChild(badge);
        card.appendChild(h3);
        card.appendChild(p);
        courseGrid.appendChild(card);
      });
    }

    // Projects
    const projectsGrid = document.getElementById("projects-grid");
    if (projectsGrid && bundle.projects && Array.isArray(bundle.projects.items)) {
      clearChildren(projectsGrid);
      bundle.projects.items.forEach((proj) => {
        const card = document.createElement("article");
        card.className = "item-card";

        const ctx = document.createElement("span");
        ctx.className = "timeline-period";
        ctx.textContent = proj.context;

        const h3 = document.createElement("h3");
        h3.textContent = proj.title;

        const desc = document.createElement("p");
        desc.style.margin = "0";
        desc.textContent = proj.desc;

        const tags = document.createElement("div");
        tags.className = "tag-row";
        proj.tags.forEach((tagText) => {
          const tag = document.createElement("span");
          tag.className = "tag-pill";
          tag.textContent = tagText;
          tags.appendChild(tag);
        });

        card.appendChild(ctx);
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
            aRepo.textContent = bundle.projects.repoLabel;
            links.appendChild(aRepo);
          }
          if (proj.demoUrl) {
            const aDemo = document.createElement("a");
            aDemo.href = proj.demoUrl;
            aDemo.target = "_blank";
            aDemo.rel = "noopener noreferrer";
            aDemo.textContent = bundle.projects.demoLabel;
            links.appendChild(aDemo);
          }
          card.appendChild(links);
        }

        projectsGrid.appendChild(card);
      });
    }

    // Trajectory & Honors
    if (bundle.trajectory) {
      const honorsEl = document.getElementById("honors-list");
      if (honorsEl && Array.isArray(bundle.trajectory.honors)) {
        clearChildren(honorsEl);
        bundle.trajectory.honors.forEach((h) => {
          const li = document.createElement("li");
          li.textContent = h;
          honorsEl.appendChild(li);
        });
      }

      const lifeSummary = document.getElementById("life-summary");
      if (lifeSummary) {
        lifeSummary.textContent = bundle.trajectory.lifeSummary;
      }

      const citiesEl = document.getElementById("cities-list");
      if (citiesEl && Array.isArray(bundle.trajectory.cities)) {
        clearChildren(citiesEl);
        bundle.trajectory.cities.forEach((city) => {
          const pill = document.createElement("span");
          pill.className = "tag-pill";
          pill.textContent = city;
          citiesEl.appendChild(pill);
        });
      }

      const hobbiesEl = document.getElementById("hobbies-list");
      if (hobbiesEl && Array.isArray(bundle.trajectory.hobbies)) {
        clearChildren(hobbiesEl);
        hobbiesEl.style.marginTop = "14px";
        bundle.trajectory.hobbies.forEach((hb) => {
          const li = document.createElement("li");
          li.textContent = hb;
          hobbiesEl.appendChild(li);
        });
      }

      const futureCopy = document.getElementById("future-copy");
      if (futureCopy) {
        futureCopy.textContent = bundle.trajectory.futureCopy;
      }
    }
  }

  function initPortraitFallback() {
    const img = document.getElementById("profile-img");
    const fallback = document.getElementById("profile-fallback");
    if (!img || !fallback) return;

    function activateFallback() {
      img.hidden = true;
      fallback.hidden = false;
    }

    img.addEventListener("error", activateFallback);
    if (img.complete && img.naturalWidth === 0) {
      activateFallback();
    }
  }

  function validateComposerInputs() {
    const bundle = window.I18nController.getBundle(window.I18nController.current);
    const v = bundle.connect.validation;
    const name = (document.getElementById("sender-name").value || "").trim();
    const email = (document.getElementById("sender-email").value || "").trim();
    const message = (document.getElementById("sender-message").value || "").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (name.length < 2) {
      return { valid: false, error: v.nameRequired };
    }
    if (!emailRegex.test(email)) {
      return { valid: false, error: v.emailInvalid };
    }
    if (message.length < 10) {
      return { valid: false, error: v.messageShort };
    }
    return { valid: true, name: name, email: email, message: message, messages: v };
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
        setFeedback(result.error, true);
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
          setFeedback(result.error, true);
          return;
        }
        const formatted = "To: rusik.khanov06@gmail.com\nFrom: " + result.name + " <" + result.email + ">\n\n" + result.message;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(formatted).then(function () {
            setFeedback(result.messages.copied, false);
          });
        } else {
          setFeedback(result.messages.copied, false);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPortraitFallback();
    window.addEventListener("portfolio:localeChanged", function (e) {
      renderDynamicSections(e.detail.bundle);
      setFeedback("", false);
    });
    window.I18nController.init();
    initContactForm();
  });
})();
