# AGENTS.md — Workspace Engineering Rules & Context Specification

## 1. Project Scope & Identity
- **Project:** Personal Engineering Website & Traceable Software Engineering Portfolio (`SE-TSIS`)
- **Author:** Rustambek Rustamkhanov (KBTU, School of Information Technologies and Engineering — *Computer Systems and Software*)
- **Target Hosting:** InfinityFree Apache Web Server (`public/` maps 1-to-1 to `/htdocs` over HTTPS)
- **Repository:** `https://github.com/Rustambek06/SE-TSIS`

This repository follows a traceable Software Engineering lifecycle across Requirements (`T1`), Privacy & Ethics (`T2`), Architecture & UML (`T3`), Vibe-Coded Implementation (`T4`), Pentalingual & Accessible UX (`T5`), Automated & Manual Verification (`T6`), Agentic Code Review (`T7`), and Production Launch (`T8`).

---

## 2. Non-Negotiable Privacy & Security Boundaries
1. **Zero PII / Forbidden Data Leaks:** Never commit, hardcode, or render any of the following in HTML, CSS, JS, comments, or documentation:
   - University student IDs, national IDs (IIN), passport numbers, or internal university decree numbers.
   - Exact date of birth (day/month), home street address, or personal phone number.
   - Course grades, percentage marks, semester/cumulative GPA, raw standardized exam point totals, or official academic transcripts/documents.
   - Account passwords, API tokens, FTP credentials, or `.env` secrets.
2. **DOM & Client Security:**
   - Render localized strings using `textContent` and `setAttribute`—never inject untrusted strings via `innerHTML`.
   - Every external `<a target="_blank">` link must include `rel="noopener noreferrer"`.
   - Wrap `localStorage` reads/writes in `try/catch` blocks so strict browser privacy modes fail gracefully.

---

## 3. Architecture & Coding Conventions
- **Stack:** Semantic HTML5 + Modular CSS3 (`tokens.css`, `layout.css`, `components.css`, `animations.css`) + Vanilla ES6 JavaScript (`locales.js`, `i18n.js`, `app.js`). Do not introduce Node-only SSR runtimes or heavy frontend frameworks.
- **Separation of Concerns:** Keep structured content and UI strings strictly inside `public/js/data/locales.js`, separate from layout markup (`public/index.html`) and interaction controllers (`public/js/app.js`, `public/js/i18n.js`).
- **Design System:** Swiss Architectural Bento Grid—crisp `1px` structural grid lines, coordinate section headers (`01`–`06`), high-contrast Light Blueprint and Dark Obsidian themes, subtle interactive animations, and full `@media (prefers-reduced-motion: reduce)` support.
- **Relative Asset Paths:** Use clean relative paths inside `public/` (`./css/...`, `./js/...`, `./assets/...`) so local static preview and InfinityFree `/htdocs` behave identically.

---

## 4. Pentalingual & Accessibility Requirements
- **Supported Locales (100% Key Parity Required):**
  - `en` — English
  - `ru` — Russian (Cyrillic UTF-8)
  - `kk` — Kazakh (Cyrillic UTF-8 including `Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`)
  - `uz` (`uz-Cyrl`) — Uzbek in Kazakhstan Cyrillic UTF-8 (`Ўзбекча`, including `Ў, Қ, Ғ, Ҳ` — native mother tongue)
  - `it` — Italian (UTF-8 including accented vowels `à, è, é, ì, ò, ù`)
- **Language Switching:** Switching locales must dynamically update `<html lang="...">`, `<title>`, `<meta name="description">`, navigation labels, interactive filter buttons, form validation messages, and URL query state (`?lang=`) without losing scroll position or UI state.
- **Accessibility (WCAG 2.1 AA):** Include a skip-to-content link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), visible `:focus-visible` outlines, accessible `aria-pressed` / `aria-label` states, and meaningful `alt` text on images with graceful `onerror` fallback.

---

## 5. Standard Commands
```powershell
# Preview website locally on http://localhost:8080
python -m http.server 8080 --directory public

# Run deterministic automated test & traceability verification suite
node tests/verify-site.mjs

# Build clean InfinityFree /htdocs upload archive
node scripts/package-htdocs.mjs
```

---

## 6. Definition of Done & Acceptance Baseline
- Requirements (`FR-01..10`, `NFR-01..08`), User Stories (`US-01..07`), and Acceptance Criteria (`AC-01..14`) are established prior to code generation and traced end-to-end to automated and peer-manual tests (`TC-01..15+`).
- Editable Mermaid UML diagrams (`docs/uml/*.mmd`) match the implemented architecture.
- All 5 locales pass recursive key-parity and UTF-8 character checks with zero untranslated placeholders.
- Public InfinityFree deployment loads cleanly over `https://` with zero broken links, missing assets, or console errors.
