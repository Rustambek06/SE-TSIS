# Task #07 — AI Workflow, Context Engineering, and Agentic Code Review

**Project:** Personal Engineering Website — Rustambek Rustamkhanov  
**Course:** Software Engineering (TSIS #01)  
**Author:** Rustambek Rustamkhanov  
**Review Date:** December 3, 2026  
**Primary Tool:** Google Antigravity IDE (`Gemini` model family, free tier)

---

## 1. Context Engineering Architecture

Instead of relying on vague one-line prompts, I engineered persistent workspace context before generating application code:
1. **`AGENTS.md`:** Enforces privacy boundaries (zero Student IDs, GPA/grades, exact DOB, phone, or home address), semantic HTML5/CSS3/ES6 architecture compatible with InfinityFree `/htdocs`, WCAG 2.1 AA accessibility, and 5-language UTF-8 parity.
2. **Custom Workspace Skills (`.agents/skills/`):**
   - `se-traceability-guard` — Maintains `FR` -> `US` -> `AC` -> `TC` traceability across docs and tests.
   - `pentalingual-i18n-auditor` — Enforces recursive key parity and script accuracy across `en`, `ru`, `kk`, `uz-Cyrl`, and `it`.
   - `tsis-agentic-reviewer` — Structures code/security/accessibility reviews into verifiable triageable findings.
   - `infinityfree-packager` — Validates relative paths, `.htaccess`, and `/htdocs` packaging.

---

## 2. AI-Use Record (Six+ Meaningful SDLC Exchanges)

| Exchange | SDLC Phase | Tool & Date | Prompt Summary & Context Provided | Output Used | Problems Found & Changes Made | Verification Source |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **#1** | **Planning & Context Engineering** | Google Antigravity (`Gemini`), Dec 3, 2026 | Provided TSIS #01 PDF rubric, KBTU/Politechnika Krakowska background, and InfinityFree constraints to design a task-by-task Agile plan and custom Antigravity skills (`AGENTS.md`, `.agents/skills/`). | Implementation plan + `AGENTS.md` + 4 custom skills. | Initial Uzbek rule assumed Uzbekistan Latin script (`Oʻzbekcha`). Corrected to Kazakhstan Cyrillic Uzbek (`Ўзбекча`, `uz-Cyrl`) in commit `68f6eeb`. | Git commits `7e9eadc`, `68f6eeb`; TSIS PDF checklist. |
| **#2** | **Implementation (`v1` Prototype)** | Google Antigravity (`Gemini`), Dec 3, 2026 | Supplied pre-code specs (`01-requirements`, `02-privacy`, `03-architecture`, `AGENTS.md`) to generate semantic HTML5/CSS3/JS `v1` prototype with `EN`/`RU`/`KK` and save `docs/v1-snapshot/`. | Initial `public/` `v1` site, `README.md`, and `docs/v1-snapshot/`. | Browser inspection caught `.portrait-frame img { display: block }` overriding `[hidden]` on the `RR` fallback monogram (`DEF-01`). Fixed in `tokens.css` (`803bb12`). | Live Chromium inspection on `http://localhost:8080`. |
| **#3** | **Refactoring & Localization (`v2`)** | Google Antigravity (`Gemini`), Dec 3, 2026 | Requested refactoring `v1` into 12-col Swiss Bento Grid with Light/Dark themes, interactive Coursework/Project filters, and 5-language expansion (`en`, `ru`, `kk`, `uz-Cyrl`, `it`). | Bento CSS system, `app.js` filter state, 205-key `locales.js`. | Two issues found on review: (1) `components.css` cascade caused `15.5px` header overflow on `390px` mobile (`4914167`); (2) AI altered my surname in `kk`/`uz` (`Рүстемханов`/`Рустамхонов`) and added `SYS // ENG` / `NODE //` jargon (`8c289cd`, `9cacf5c`). | Mobile `390x844` browser check + 5-language key parity check. |
| **#4** | **Automated Testing & Edge Security** | Google Antigravity (`Gemini`), Dec 3, 2026 | Instructed agent using `AGENTS.md` and `se-traceability-guard` to build `public/404.html`, `public/.htaccess`, `tests/verify-site.mjs` (`16` checks), and `06-traceability-and-test-report.md`. | `verify-site.mjs` (`16/16 PASS`), `.htaccess`, `404.html`, RTM report. | Verified zero PII/grade leaks across 18 files and guarded `<IfModule mod_headers.c>` directives so InfinityFree Apache won't return `500`. | `node tests/verify-site.mjs` execution (`16/16` pass). |
| **#5** | **Debugging & Domain Refinement** | Google Antigravity (`Gemini`), Dec 3, 2026 | Audited location metadata and mobile layout after `v2` inspection; requested removing `NODE //` prefix and fixing Kraków/Almaty current location status. | Updated `index.html`, `locales.js`, and CSS cascade order. | Confirmed Almaty as current residence (exchange ended) and zero horizontal overflow across all viewports. | Git commits `4914167`, `4affc7e`, `9cacf5c`. |
| **#6** | **Agentic Code Review & Triage** | Google Antigravity (`Gemini`), Dec 3, 2026 | Invoked `tsis-agentic-reviewer` to inspect `public/` for reliability, WCAG 2.1 AA contrast, ARIA validation, CSP headers, and maintainability without auto-editing. | 6 line-referenced candidate findings (`F-01`..`F-06`). | Triaged findings: applied 5 valid fixes (`F-01`..`F-05`), caught a minor Russian typo (`почтовый` -> `почтовое`) during review, and rejected `F-06` (`fetch()` JSON split). | `node tests/verify-site.mjs` (`16/16` pass post-refactor). |

---

## 3. Agentic Code Review Triage Log (Task #07)

To satisfy Task #07 critically rather than blindly applying every suggestion, all AI-generated findings and localization outputs were verified against source files and architectural constraints (`ADR-01`–`ADR-03`).

### 3.1 Accepted Suggestions (`5` Verified & Implemented)

| Finding | File & Line(s) | Verified Issue | Applied Fix & Evidence |
| :--- | :--- | :--- | :--- |
| **`F-01` (Reliability)** | `public/js/app.js` (`L486–L492`) | `navigator.clipboard.writeText()` lacked `.catch()`, and the fallback branch falsely displayed "Copied" even when clipboard access was unavailable. | Added `.catch()` handler, `legacyCopyText()` textarea fallback, and a localized `copyFailed` error message across all 5 locales in `locales.js`. |
| **`F-02` (WCAG 2.1 AA Contrast)** | `public/css/tokens.css` (`L37`), `components.css` (`L402`) | In Dark Obsidian mode, active filter pills rendered white `#ffffff` text (`0.78rem`) on `#ef4444` (`3.76:1` contrast, failing `4.5:1` AA). | Added `[data-theme="dark"] .filter-pill[aria-pressed="true"] { background: #b91c1c; }` (`6.4:1` contrast ratio). |
| **`F-03` (Accessibility & Focus)** | `public/js/app.js` (`L433–L471`) | Invalid form submissions updated `#form-feedback` but did not mark the offending input with `aria-invalid="true"` or move focus to it. | Added `showValidationError()` setting `aria-invalid="true"` + `.focus()` on the invalid field and clearing `aria-invalid` on re-validation. |
| **`F-04` (Edge Security CSP)** | `public/.htaccess` (`L16–L21`) | `.htaccess` omitted a `Content-Security-Policy` header restricting script and form origins. | Added `Content-Security-Policy` allowing `'self'` scripts, Google Fonts styles/fonts, `'self' data:` images, and `'self' mailto:` form actions. |
| **`F-05` (Maintainability & CSP Compatibility)** | `public/404.html` (`L14`, `L35–L97`) | `404.html` used an inline `style="..."` and an inline `<script>`, which strict `script-src 'self'` CSP would block. | Moved layout rule to `.not-found-main` in `public/css/layout.css` and extracted script to `public/js/not-found.js`. |

### 3.2 Corrected Suggestions (`2` Refined by Author)

| ID | Original AI Output / Assumption | Author Correction & Rationale | Evidence |
| :---: | :--- | :--- | :--- |
| **`C-01`** | Initial `AGENTS.md` and i18n plan assumed Uzbek localization should use Uzbekistan's Latin script (`Oʻzbekcha`). | Corrected to **Kazakhstan Cyrillic Uzbek (`uz-Cyrl`, `Ўзбекча`)** using `Ў, Қ, Ғ, Ҳ` because Kazakhstan's Uzbek community in Karnak/Turkestan Region writes Uzbek in Cyrillic. | Commit `68f6eeb` (`AGENTS.md`, `pentalingual-i18n-auditor`, `locales.js`). |
| **`C-02`** | Iteration 2 translation output phonetically altered my proper name (`Рүстемханов` in `kk`, `Рустамхонов` in `uz`, surname-first order) and added `SYS // ENG` / `NODE //` jargon tags. | Corrected to preserve exact legal/personal spelling **`Рустамбек Рустамханов`** across all Cyrillic locales (`ru`, `kk`, `uz`) and replaced `NODE //` / `SYS // ENG` with plain location labels (`Almaty, Kazakhstan`). | Commits `8c289cd`, `4affc7e`, `9cacf5c`. |

### 3.3 Rejected Suggestion (`1` Declined with Architectural Justification)

| Finding | Proposed Change | Reason for Rejection |
| :---: | :--- | :--- |
| **`F-06` (Split `locales.js` into 5 Async `fetch()` JSON Files)** | Extract `public/js/data/locales.js` into `en.json`, `ru.json`, `kk.json`, `uz.json`, `it.json` loaded asynchronously via `fetch()`. | **Rejected (`ADR-02` & `NFR-06`):** Total site payload is already **`162.1 KB`** (`< 180 KB` budget). Splitting into 5 separate `fetch()` files adds HTTP round-trip latency and potential UI flicker on InfinityFree shared hosting, breaks local `file://` inspection without a server, and complicates synchronous `<html lang>` hydration—for negligible parse-time savings. |
