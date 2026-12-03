# Task #06 — Traceability Matrix, Testing, Security, and Quality Report

**Project:** Personal Engineering Website — Rustambek Rustamkhanov  
**Course:** Software Engineering (TSIS #01)  
**Author:** Rustambek Rustamkhanov  
**Verification Date:** December 3, 2026  
**Automated Test Suite:** [`tests/verify-site.mjs`](../tests/verify-site.mjs) (`16/16` checks passing)

---

## 1. Requirements Traceability Matrix (RTM)

Every functional requirement (`FR-01`–`FR-10`), non-functional requirement (`NFR-01`–`NFR-08`), user story (`US-01`–`US-07`), and Given/When/Then acceptance criterion (`AC-01`–`AC-14`) defined in Task #01 traces directly to implemented modules and executed test cases:

| Req ID | Story & AC | Implemented In | Test Case(s) | Execution Status |
| :--- | :--- | :--- | :--- | :---: |
| **`FR-01`** | `US-02`, `AC-08` | `public/index.html`, `public/js/app.js` (`initPortraitFallback`) | `TC-11`, `TC-17` | **PASS** |
| **`FR-02`** | `US-01`, `AC-01` | `public/index.html`, `public/js/i18n.js`, `public/js/data/locales.js` | `TC-03`, `TC-05`, `TC-17` | **PASS** |
| **`FR-03`** | `US-01`, `AC-02` | `public/js/i18n.js` (`setLocale`, `safeSetStorage`) | `TC-05`, `TC-10`, `TC-17` | **PASS** |
| **`FR-04`** | `US-02`, `AC-03` | `public/index.html` (`#education`), `public/js/data/locales.js` | `TC-07`, `TC-17` | **PASS** |
| **`FR-05`** | `US-02`, `AC-04` | `public/index.html` (`#coursework`), `public/js/app.js` (`renderCoursework`) | `TC-07`, `TC-12`, `TC-17` | **PASS** |
| **`FR-06`** | `US-03`, `AC-05`, `AC-06` | `public/index.html` (`#projects`), `public/js/app.js` (`renderProjects`) | `TC-07`, `TC-09`, `TC-12` | **PASS** |
| **`FR-07`** | `US-04`, `AC-07` | `public/index.html` (`#trajectory`), `public/js/data/locales.js` | `TC-07`, `TC-17` | **PASS** |
| **`FR-08`** | `US-04`, `AC-07` | `public/index.html` (`#future-copy`, `#future-steps`) | `TC-07` | **PASS** |
| **`FR-09`** | `US-05`, `AC-09`, `AC-10` | `public/index.html` (`#contact-form`), `public/js/app.js` (`validateComposerInputs`) | `TC-12`, `TC-17`, `TC-18` | **PASS** |
| **`FR-10`** | `US-06`, `US-07`, `AC-13`, `AC-14` | `public/js/app.js` (`initTheme`), `public/404.html`, `public/.htaccess` | `TC-15`, `TC-17`, `TC-19` | **PASS** |
| **`NFR-01`** | `US-06`, `AC-11` | `public/css/layout.css`, `public/css/components.css` | `TC-13`, `TC-17`, `TC-18` | **PASS** |
| **`NFR-02`** | `US-01`, `AC-01` | Sticky `.site-header`, `.lang-switcher`, `.filter-bar` | `TC-05`, `TC-17`, `TC-18` | **PASS** |
| **`NFR-03`** | `US-06`, `AC-12` | `public/index.html` (ARIA, skip-link), `public/css/animations.css` | `TC-01`, `TC-11`, `TC-13` | **PASS** |
| **`NFR-04`** | `US-02`, `US-05`, `AC-04` | `.gitignore`, `public/js/data/locales.js`, `docs/02-privacy-and-ethics.md` | `TC-06` | **PASS** |
| **`NFR-05`** | `US-03`, `US-05`, `US-07`, `AC-06`, `AC-13` | `public/.htaccess`, `public/js/i18n.js`, `public/js/app.js` | `TC-08`, `TC-09`, `TC-10`, `TC-15` | **PASS** |
| **`NFR-06`** | `US-07`, `AC-13` | Zero-dependency static bundle (`public/`) | `TC-14`, `TC-16` | **PASS** |
| **`NFR-07`** | — | Modular `css/` + `js/`, `AGENTS.md`, `README.md`, `docs/uml/*.mmd` | `TC-16` | **PASS** |
| **`NFR-08`** | `US-01`, `AC-02` | `public/js/data/locales.js` (`en`, `ru`, `kk`, `uz-Cyrl`, `it`), `.htaccess` | `TC-02`, `TC-03`, `TC-04` | **PASS** |

---

## 2. Automated Verification Execution Results (`tests/verify-site.mjs`)

Command executed:
```powershell
node tests/verify-site.mjs
```

| Test ID | Verification Scope | Observed Result | Status |
| :---: | :--- | :--- | :---: |
| **`TC-01`** | Semantic HTML5 landmarks & skip-link | Verified `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, and `.skip-link` | **PASS** |
| **`TC-02`** | UTF-8 `<meta>` declaration & BOM-free files | `<meta charset="UTF-8">` within first 512 bytes; zero UTF-8 BOM across `public/` | **PASS** |
| **`TC-03`** | 5-language recursive key & array parity | Verified `205` recursive paths with identical structure and non-empty values across `en`, `ru`, `kk`, `uz`, `it` | **PASS** |
| **`TC-04`** | Authentic UTF-8 glyphs & proper name consistency | Verified Kazakh (`ә, і, ң, ғ, ү, ұ, қ, ө, һ`), Kazakhstan Cyrillic Uzbek (`ў, қ, ғ, ҳ`, `lang="uz-Cyrl"`), Italian accents (`à, è, é, ì, ò, ù`), and exact name `Рустамбек Рустамханов` | **PASS** |
| **`TC-05`** | Language switcher & dynamic metadata router | All 5 switcher buttons, `<html lang>`, `<title>`, `<meta name="description">`, and `?lang=` sync verified | **PASS** |
| **`TC-06`** | Zero PII, Student ID, GPA, or raw score leaks | Scanned `18` files in `public/` and `docs/` with `0` forbidden identifier/grade regex matches | **PASS** |
| **`TC-07`** | Required KBTU, exchange, 5 projects, honors & future plan | All required educational milestones, 5 projects, coursework, and MSc/NVIDIA goals present | **PASS** |
| **`TC-08`** | DOM XSS prevention (`textContent` only) | Zero `.innerHTML`, `.outerHTML`, or `insertAdjacentHTML` sinks in `i18n.js` and `app.js` | **PASS** |
| **`TC-09`** | External `target="_blank"` link security | Verified `rel="noopener noreferrer"` and `https://` on all static and dynamic external links | **PASS** |
| **`TC-10`** | Fault-tolerant `localStorage` access | Storage reads/writes wrapped in `try/catch` in both `i18n.js` and `app.js` | **PASS** |
| **`TC-11`** | Portrait `alt` text & `RR` SVG fallback | Verified `alt` attribute and `initPortraitFallback()` handler | **PASS** |
| **`TC-12`** | Interactive filtering & localized form validation | Verified `renderCoursework()`, `renderProjects()`, `validateComposerInputs()`, and `aria-live="polite"` | **PASS** |
| **`TC-13`** | Responsive breakpoints, `:focus-visible`, `reduced-motion` | Verified `@media (max-width: 980px)`, `@media (max-width: 640px)`, `:focus-visible`, and `prefers-reduced-motion: reduce` | **PASS** |
| **`TC-14`** | Relative asset paths & exact disk existence | Verified all `9` local relative references exist with matching casing | **PASS** |
| **`TC-15`** | Custom `404.html` & InfinityFree `.htaccess` | Verified `404.html` fallback, `AddDefaultCharset UTF-8`, HTTPS redirect, `ErrorDocument 404 /404.html`, and guarded `mod_headers` | **PASS** |
| **`TC-16`** | Editable Mermaid UML sources & core payload budget | Verified all 3 `.mmd` files exist; total uncached static core payload = **`160.2 KB`** (`< 180 KB`) | **PASS** |

---

## 3. Defects Found, Logged, and Fixed During Testing

| Defect ID | Found During | Description & Root Cause | Fix & Commit Verification |
| :---: | :--- | :--- | :--- |
| **`DEF-01`** | `TC-17` Browser Verification (`v1`) | When `profile.jpg` was absent, the browser rendered a broken image icon instead of the `RR` fallback monogram because `.portrait-frame img { display: block; }` overrode the browser's `[hidden]` attribute. | Added global `[hidden] { display: none !important; }` in `public/css/tokens.css` (commit `803bb12`); verified clean `RR` monogram rendering in Chromium. |
| **`DEF-02`** | `TC-17` Mobile `390x844` Inspection (`v2`) | On `390x844` mobile viewports, `<header>` overflowed horizontally by `~15.5px` and the desktop hamburger icon remained visible because `components.css` loaded after `layout.css` and overrode `.mobile-menu-btn` and `.brand-meta` rules. | Moved responsive `.mobile-menu-btn`, `.brand-name`, and compact `.lang-btn` overrides to the end of `public/css/components.css` (commit `4914167`); re-verified `0px` horizontal overflow (`scrollWidth <= clientWidth`). |
| **`DEF-03`** | Author Localization & UI Review (`v2`) | Early translation output modified proper name spelling across Kazakh/Uzbek (`Рүстемханов` / `Рустамхонов`) and included decorative `SYS // ENG` / `NODE //` jargon labels. | Standardized exact name `Рустамбек Рустамханов` across all Cyrillic locales (`8c289cd`) and replaced decorative prefix tags with plain location text (`9cacf5c`). |

---

## 4. Browser & Manual Peer Usability Testing (`TC-17` – `TC-19`)

### `TC-17` — Cross-Viewport & Stateful Language/Filter Browser Verification (Local `http://localhost:8080`)
- **Desktop (`1280x800`):** Verified Light Blueprint and Dark Obsidian themes, 5-language switching (`EN`, `RU`, `KK`, `UZ` with `<html lang="uz-Cyrl">`, `IT`), Coursework filter persistence (`Systems, IoT & Robotics` retained 3 matching cards and scroll offset `y ≈ 130px` when switching `EN` -> `UZ`), and `0` JS console errors.
- **Mobile (`390x844`):** Verified single-column Bento stacking, `0px` horizontal overflow across `<header>`, `<main>`, and `<footer>`, and keyboard/tap opening & closing of `#mobile-menu-toggle`.

### `TC-18` — Manual User Testing with External Peer *(To Be Completed Before Final Submission)*
- **Tester:** `[Classmate / Peer Name — e.g., Student at KBTU]`
- **Device & Browser:** `[e.g., iPhone / Android Chrome mobile browser]`
- **Tasks Tested:** Language switching (`KK` / `RU` / `EN` / `UZ`), Coursework & Project filtering, Contact form validation, and readability on mobile.
- **Observations & Adjustments:** `[Record 1–2 real observations from your peer test before building 01_Report.pdf]`

### `TC-19` — Post-Deployment Live HTTPS Verification on InfinityFree *(Pending Task #08)*
- **Scope:** Verify `https://<subdomain>` loads with valid TLS lock, all 5 languages render UTF-8 glyphs, relative assets load (`HTTP 200`), contact validation works, and non-existent routes serve `/404.html`.

---

## 5. Security and Dependability Review

1. **Transport Security (`HTTPS`):** `public/.htaccess` forces `301` redirection to `HTTPS` when `HTTPS` is off or `X-Forwarded-Proto` is not `https`, preventing downgrade or plain-HTTP interception on InfinityFree.
2. **Input Validation & XSS Defense:** The Contact composer validates name (`>= 2` chars), email regex, and message length (`>= 10` chars) with localized `aria-live` feedback before building URL-encoded `mailto:` payloads. All DOM updates use `textContent` and `setAttribute` (`TC-08`), eliminating DOM XSS.
3. **HTTP Security Headers:** Guarded `<IfModule mod_headers.c>` directives set `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
4. **Secret Handling & Authentication Scope:** Zero API keys, database credentials, or `.env` files exist in the static site or Git history. Authentication is intentionally omitted (rather than implementing an insecure client-side password gate) because all published content is vetted as public-safe.
5. **Graceful Failure & Backup Strategy:** Missing `profile.jpg` falls back cleanly to an inline SVG `RR` monogram; restricted `localStorage` fails silently inside `try/catch`; missing URLs route to `public/404.html`; and full source + documentation history is backed up via versioned Git commits on `https://github.com/Rustambek06/SE-TSIS`.
