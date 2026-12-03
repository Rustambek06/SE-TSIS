# Task #01 — Requirements Baseline and Agile Plan

**Project:** Personal Engineering Website — Rustambek Rustamkhanov  
**Course:** Software Engineering (TSIS #01)  
**Author:** Rustambek Rustamkhanov (KBTU, School of Information Technologies and Engineering — *Computer Systems and Software*)  
**Baseline Date:** December 3, 2026  
**Document Status:** Approved Pre-Code Baseline (Established Prior to Code Generation)

---

## 1. Stakeholder Analysis, Target Audience, and User Goals

The personal website serves as a verifiable, multilingual engineering portfolio connecting academic foundations at **Kazakh-British Technical University (KBTU)** and **Cracow University of Technology (*Politechnika Krakowska*)** with applied systems, IoT, software, and robotics work.

| Audience Segment | Representative Persona | Primary User Goals | Language Needs |
| :--- | :--- | :--- | :--- |
| **1. Academic Evaluators & MSc Admissions Committees** | Course instructors, teaching assistants, and graduate admissions reviewers in Computer/Electrical Engineering & Robotics | Verify educational background, completed engineering coursework, research honors, and architectural rigor quickly without broken links or clutter. | English (`en`), Kazakh (`kk`), Russian (`ru`) |
| **2. Engineering Recruiters & Hiring Managers** | Technical recruiters and engineering leads at hardware-software/AI firms (e.g., NVIDIA, robotics & systems labs) | Inspect concrete project architectures (`Cold Chain IoT`, `PGT`, `CryptoWeb`, `PhysicsAR`, `10-Blade Iris Diaphragm CAD`), live demos, GitHub source repositories, and technical stack breadth. | English (`en`), Italian (`it`), Russian (`ru`) |
| **3. Peers, Collaborators & Local Community** | University classmates in Kazakhstan and Poland, hackathon teammates, and community readers from Turkestan Region / Karnak | Explore background, olympiad milestones, exchange experiences across Europe, shared interests, and safe professional contact channels in their preferred language. | Kazakh (`kk`), Russian (`ru`), Uzbek Cyrillic (`uz`), Italian (`it`), English (`en`) |

---

## 2. Project Scope, Constraints, Risks, and Exclusions

### 2.1 In-Scope Deliverables
1. **Single-Page Architectural Portfolio (`public/index.html`)** organized into six structured coordinate sections (`01 // Identity`, `02 // Education`, `03 // Coursework`, `04 // Projects`, `05 // Achievements & Trajectory`, `06 // Connect & Privacy`) plus a localized fallback error page (`public/404.html`).
2. **Pentalingual Localization Engine (`en`, `ru`, `kk`, `uz-Cyrl`, `it`)** delivering complete translation parity across body copy, navigation, interactive category filters, form validation messages, and HTML metadata (`<html lang>`, `<title>`, `<meta name="description">`).
3. **Interactive UX Controls** including live category filtering for coursework and engineering projects, Light Blueprint / Dark Obsidian theme persistence, subtle cursor-spotlight and scroll-reveal animations (respecting `prefers-reduced-motion`), and client-side validated contact composition.
4. **End-to-End Engineering Artifacts** covering privacy/ethics classification, editable Mermaid UML diagrams, initial prototype snapshot (`v1`), automated verification scripts, agentic code review records, and public **HTTPS** deployment on **InfinityFree**.

### 2.2 Technical, Operational, and Financial Constraints
- **Zero-Cost Mandate (`$0` Budget):** Hosted exclusively on a free **InfinityFree** account and free subdomain using a free SSL certificate; zero paid domains, paid hosting plans, or paid AI platform subscriptions.
- **Hosting Runtime Constraint (InfinityFree Shared Apache):** InfinityFree serves static files (`HTML`, `CSS`, `JS`) and `PHP` from `/htdocs` and does **not** run persistent Node.js SSR processes. The production site must therefore compile to pure static semantic HTML5, modular CSS3, and vanilla ES6 JavaScript using clean relative asset paths.
- **Strict Schedule Constraint:** Complete engineering lifecycle, live HTTPS verification, and formatted submission package must finalize before **December 6, 2026, 23:59:59**.

### 2.3 Risk Register and Mitigations

| Risk ID | Risk Description | Likelihood | Impact | Mitigation Strategy |
| :--- | :--- | :---: | :---: | :--- |
| **R-01** | **Accidental PII or Academic Record Disclosure:** Publishing student IDs, exact birth date, course grades/GPA, or internal decree numbers violates privacy rules. | Medium | Critical | Enforce strict pre-code exclusion list in Task #02 and automated regex scanning in `tests/verify-site.mjs` prior to every release. |
| **R-02** | **UTF-8 Mojibake on Shared Apache Hosting:** Kazakh (`Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`), Russian, Kazakhstan Cyrillic Uzbek (`Ў, Қ, Ғ, Ҳ`), or Italian (`à, è, é, ì, ò, ù`) characters render garbled if server headers default to `ISO-8859-1`. | Medium | High | Declare `<meta charset="UTF-8">` as the first tag in `<head>`, save all files in UTF-8 without BOM, and set `AddDefaultCharset UTF-8` in `public/.htaccess`. |
| **R-03** | **InfinityFree SSL Provisioning & Case-Sensitivity Delays:** Free TLS certificate issuance or Linux filename casing mismatches (`Profile.jpg` vs `profile.jpg`) cause broken assets over HTTPS. | Medium | High | Enforce lowercase asset naming, add graceful `onerror` SVG monogram fallback on the profile image, and verify all relative paths automatically before upload. |
| **R-04** | **Translation Drift Across 5 Languages:** Adding or editing content in English leaves missing keys or untranslated strings in `kk`, `ru`, `uz`, or `it`. | Medium | High | Centralize strings in `public/js/data/locales.js` and validate 100% recursive key parity via automated test assertions. |
| **R-05** | **InfinityFree Anti-Bot Cookie (`aes.js`) Blocking CLI Scrapers:** InfinityFree challenges headless non-browser HTTP clients (`curl`), causing false-positive link checks. | High | Low | Perform post-deployment verification in a real Chromium/mobile browser and document this hosting limitation explicitly in `04_Demo.txt`. |

### 2.4 Explicit Exclusions (Out of Scope)
1. **Forbidden Personal & Academic Data:** No university student IDs, national IIN/passport numbers, exact birth day/month, home street address, personal phone number, course grades/percentages, semester/cumulative GPA, raw standardized exam point totals, university administrative order numbers, or scanned academic transcripts/certificates.
2. **Cosmetic Login Screens:** No fake client-side password prompts. Because all published portfolio sections are curated for safe public viewing, authentication is intentionally excluded rather than simulated cosmetically.
3. **Server-Side Database / Unauthenticated Third-Party Form Relays:** No storage of visitor PII in MySQL or unverified third-party form endpoints; contact interactions use validated client-side composition (`mailto:` + one-click clipboard copy) alongside verified GitHub and LinkedIn links.

---

## 3. Functional Requirements (`FR-01` – `FR-10`)

| ID | Requirement Title | Specification | Priority |
| :--- | :--- | :--- | :---: |
| **`FR-01`** | **Hero Identity & Profile Frame** | The home view shall present Rustambek Rustamkhanov's concise engineering identity, current academic status (3rd-year BSc at KBTU), core engineering domains (Embedded/IoT, Full-Stack Software, Robotics), and a profile photo frame (`./assets/profile.jpg`) with an automatic SVG monogram fallback if the image is absent or fails to load. | Must |
| **`FR-02`** | **Persistent Pentalingual Switcher** | The navigation bar shall provide an accessible language selector supporting **Kazakh (`kk`)**, **Russian (`ru`)**, **English (`en`)**, **Uzbek in Kazakhstan Cyrillic (`uz`)**, and **Italian (`it`)** from any scroll position without page reload, scroll jump, or loss of active filter state. | Must |
| **`FR-03`** | **Dynamic Document Metadata & State Sync** | Switching languages shall synchronously update `<html lang="...">` (`kk`, `ru`, `en`, `uz-Cyrl`, `it`), `<title>`, `<meta name="description">`, URL query state (`?lang=`), and `localStorage` preference (with safe fallback when storage is restricted). | Must |
| **`FR-04`** | **Chronological Education Timeline** | The website shall display an accurate educational timeline covering Mahmud Kashgari School-Lyceum (Karnak, 2012–2019), Kentau Specialized Boarding School "Daryn" (2019–2024, *Altyn Belgi*), KBTU SITE (*Computer Systems and Software*, 2024–Present), and the Academic Mobility Exchange semester at *Politechnika Krakowska* (Spring 2026). | Must |
| **`FR-05`** | **Interactive Coursework Portfolio Matrix** | The website shall present completed and current university subjects with accurate competency descriptions and interactive category filters (`All`, `Systems, IoT & Robotics`, `Software & Web`, `AI & Math Foundations`), strictly omitting all grades and GPA figures. | Must |
| **`FR-06`** | **Filterable Engineering Projects Showcase** | The website shall showcase 5 verified engineering projects (`Automated Cold Chain IoT System`, `PGT — Personal Growth Tracker`, `CryptoWeb`, `PhysicsAR`, and `10-Blade Parametric Iris Diaphragm CAD`) with category filtering, problem/architecture summaries, technology tags, and safe public repository/demo links. | Must |
| **`FR-07`** | **Achievements, Extracurriculars & Cultural Footprint** | The website shall present verified academic/olympiad honors (*Altyn Belgi*, Republican & Regional Informatics/Physics/Biology/Robotics/Linguistics awards, university scholarship offers), multilingual background, 11-city European exchange journey, and sports/hobbies (AC Milan, Golden State Warriors, volleyball, table tennis, chess). | Must |
| **`FR-08`** | **Future Study & Engineering Trajectory** | The website shall articulate future academic and career plans, specifically pursuing an MSc in Computer/Electrical Engineering or Robotics, exploring Bio-Robotics, and targeting systems/robotics engineering roles at industry leaders such as NVIDIA. | Must |
| **`FR-09`** | **Validated Safe Contact & Privacy Statement** | The website shall provide verified professional links (GitHub, LinkedIn), a client-side validated message composer (validating name, email format, and message length with localized feedback in all 5 languages before triggering `mailto:` or copying formatted text), and a clear Privacy & Data Ethics Statement. | Must |
| **`FR-10`** | **Theme Toggle & Graceful 404 Error Page** | The website shall provide an accessible Light Blueprint / Dark Obsidian theme toggle respecting OS color-scheme defaults, plus a custom `404.html` error page returning visitors cleanly to the main portfolio. | Should |

---

## 4. Non-Functional Requirements (`NFR-01` – `NFR-08`)

| ID | Quality Attribute | Measurable Engineering Specification |
| :--- | :--- | :--- |
| **`NFR-01`** | **Responsiveness** | Layouts shall adapt fluidly without horizontal overflow across mobile (`360px`–`480px`), tablet (`768px`–`1024px`), and desktop (`1280px`–`1920px+`) viewports using CSS Grid and fluid typography (`clamp()`). |
| **`NFR-02`** | **Usability** | A visitor shall reach any of the 6 core sections or switch among the 5 supported languages within `<= 2` clicks/taps, aided by clear visual hierarchy, sticky navigation, and active filter indicators. |
| **`NFR-03`** | **Accessibility (WCAG 2.1 AA)** | All text/background pairs shall maintain `>= 4.5:1` contrast (`>= 3:1` for large text/UI borders); the page shall provide semantic HTML5 landmarks, a skip-to-content link, keyboard `:focus-visible` rings, `aria-pressed`/`aria-live` attributes, meaningful `alt` text, and full `@media (prefers-reduced-motion: reduce)` support. |
| **`NFR-04`** | **Privacy** | Zero private identifiers, home addresses, phone numbers, academic grades/GPAs, or official personal documents shall exist anywhere in rendered HTML, JS bundles, CSS, comments, or Git history. |
| **`NFR-05`** | **Security & Dependability** | Public deployment shall enforce `HTTPS`, set defensive HTTP headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`) via `.htaccess`, prevent DOM XSS by rendering translations via `textContent`, enforce `rel="noopener noreferrer"` on external links, and handle storage/image failures gracefully. |
| **`NFR-06`** | **Performance** | Total uncached core payload (`HTML` + `CSS` + `JS`, excluding optional user portrait) shall remain `< 180 KB` with zero render-blocking framework bundles, achieving sub-second local interactive rendering. |
| **`NFR-07`** | **Maintainability** | Presentation (`css/*.css`), structure (`index.html`), localization data (`js/data/locales.js`), and controllers (`js/i18n.js`, `js/app.js`) shall remain modularly separated and documented via `README.md`, `AGENTS.md`, and editable Mermaid UML models. |
| **`NFR-08`** | **Localization & UTF-8 Integrity** | All 5 locales (`en`, `ru`, `kk`, `uz`, `it`) shall maintain 100% structural key parity in UTF-8 encoding, rendering Kazakh, Russian, Kazakhstan Cyrillic Uzbek, and accented Italian glyphs accurately on both local and InfinityFree servers. |

---

## 5. User Stories (`US-01` – `US-07`) & Acceptance Criteria (`AC-01` – `AC-14`)

### `US-01` — Multilingual Switching Without Losing Context (`FR-02`, `FR-03`, `NFR-02`, `NFR-08`)
> **As a** trilingual or international visitor, **I want to** switch the website language among Kazakh, Russian, English, Uzbek, and Italian at any point, **so that** I can read the portfolio comfortably in my preferred language without losing my place.

- **`AC-01`:** **Given** a visitor has scrolled to the Projects section and filtered by `IoT & Hardware`, **when** they click the `KK` (or `RU` / `UZ` / `IT` / `EN`) button in the header, **then** all visible headings, project cards, filter labels, and buttons update immediately to the selected language while preserving scroll position and active filter state.
- **`AC-02`:** **Given** the visitor selects Kazakh (`KK`) or Kazakhstan Cyrillic Uzbek (`UZ`), **when** the DOM updates, **then** `<html lang>` changes to `kk` or `uz-Cyrl`, `document.title` and `<meta name="description">` update in UTF-8 without garbled characters, and reloading the page restores the chosen locale.

### `US-02` — Verifying Academic Background & Coursework (`FR-01`, `FR-04`, `FR-05`, `NFR-04`)
> **As an** academic evaluator or MSc admissions reviewer, **I want to** inspect Rustambek's educational progression and completed university coursework by domain, **so that** I can assess his theoretical and systems preparation while respecting academic privacy.

- **`AC-03`:** **Given** a visitor views the Education section, **when** scanning the chronological timeline, **then** KBTU (*Computer Systems and Software*), *Politechnika Krakowska* (Spring 2026 exchange), Kentau "Daryn" (*Altyn Belgi*), and Mahmud Kashgari School-Lyceum are displayed accurately in chronological order.
- **`AC-04`:** **Given** a visitor interacts with the Coursework filter tabs (`All`, `Systems, IoT & Robotics`, `Software & Web`, `AI & Math Foundations`), **when** selecting a category, **then** only matching subjects and competency summaries are shown, and zero course grades, percentages, or GPA figures appear anywhere in the DOM or source.

### `US-03` — Evaluating Engineering Projects & Evidence of Skills (`FR-06`, `NFR-05`)
> **As a** technical recruiter or engineering lead, **I want to** filter and examine Rustambek's real software, IoT, AR, and CAD projects with direct links to public code and live demos, **so that** I can verify his practical engineering capabilities.

- **`AC-05`:** **Given** a visitor opens the Projects section, **when** they inspect the project cards or apply a domain filter, **then** all 5 projects (`Cold Chain IoT`, `PGT`, `CryptoWeb`, `PhysicsAR`, `Iris Diaphragm CAD`) display accurate architectural summaries and tech stack tags across all 5 locales.
- **`AC-06`:** **Given** a project card includes external GitHub or live demo links, **when** inspected in the DOM, **then** every external link uses `https://`, opens safely with `rel="noopener noreferrer"`, and points only to public repositories/deployments.

### `US-04` — Exploring Achievements, Interests & Career Trajectory (`FR-07`, `FR-08`)
> **As a** peer or prospective mentor, **I want to** read about Rustambek's olympiad awards, international exchange experience, hobbies, and MSc/Bio-Robotics/NVIDIA ambitions, **so that** I understand both his engineering motivation and personal background.

- **`AC-07`:** **Given** a visitor browses Section `05`, **when** reading Achievements, Cultural Footprint, and Future Trajectory, **then** verified research/olympiad honors, scholarship recognitions, 11 European cities visited, sports/hobbies, and MSc Robotics / Bio-Robotics / NVIDIA goals are clearly presented in the active language.
- **`AC-08`:** **Given** `public/assets/profile.jpg` is missing or blocked on a slow connection, **when** the Hero section loads, **then** the `onerror` handler activates cleanly to display the engineered `RR` SVG monogram without a broken-image icon.

### `US-05` — Safe Contact & Transparent Privacy Boundaries (`FR-09`, `NFR-04`, `NFR-05`)
> **As a** visitor wishing to connect professionally, **I want** a clear contact method and transparent privacy notice that does not require exposing sensitive personal data, **so that** I can reach out safely and confidently.

- **`AC-09`:** **Given** a visitor submits the Contact message composer with an empty name, invalid email address, or overly short message, **when** clicking the send/copy action, **then** submission is blocked and accessible `aria-live` error messages appear in the currently selected language (`en`, `ru`, `kk`, `uz`, or `it`).
- **`AC-10`:** **Given** valid inputs are entered in the Contact composer, **when** triggered, **then** the user can open a pre-populated `mailto:` draft or copy the formatted message, while a visible Privacy Statement explains what data is omitted and confirms zero server-side tracking.

### `US-06` — Accessible Mobile & Keyboard Experience (`FR-10`, `NFR-01`, `NFR-03`)
> **As a** mobile or keyboard-only visitor, **I want** responsive layouts, readable contrast in both light and dark themes, keyboard-operable controls, and reduced-motion support, **so that** the website is comfortable to navigate on any device.

- **`AC-11`:** **Given** a mobile viewport of `390x844` (or `360px` width), **when** scrolling from top to bottom and switching languages, **then** bento grid columns collapse cleanly to single-column cards with zero horizontal scrolling or clipped text.
- **`AC-12`:** **Given** a user navigates solely via `Tab` / `Shift+Tab` / `Enter` or enables OS `prefers-reduced-motion: reduce`, **when** interacting with the skip link, language pills, theme toggle, and filters, **then** `:focus-visible` outlines remain clearly visible and non-essential animations are suppressed.

### `US-07` — Secure Production HTTPS Hosting & Error Recovery (`FR-10`, `NFR-05`, `NFR-06`)
> **As a** visitor opening the public InfinityFree subdomain, **I want** the site to load quickly over `HTTPS` and handle mistyped URLs gracefully, **so that** my connection is secure and I am never stranded on a raw server error screen.

- **`AC-13`:** **Given** the release archive is deployed to InfinityFree `/htdocs`, **when** opening the public `https://` URL on desktop and mobile, **then** all CSS, JS, icons, and 5-language UTF-8 strings load with zero broken essential links or mixed-content warnings.
- **`AC-14`:** **Given** a visitor requests a non-existent path on the hosted domain (or previews `404.html`), **when** the server responds, **then** the styled custom `404.html` page renders with a clear link back to the main portfolio.

---

## 6. Prioritized Agile Backlog & Two-Iteration Plan

| Backlog ID | Work Item | Linked IDs | Priority | Planned Iteration |
| :---: | :--- | :--- | :---: | :---: |
| `BL-01` | Establish requirements, user stories, privacy inventory, and ethical risk baseline | `NFR-04` | Must | Iteration 1 |
| `BL-02` | Produce sitemap, desktop/mobile wireframes, editable Mermaid UML diagrams, and architecture decisions | `NFR-07` | Must | Iteration 1 |
| `BL-03` | Generate semantic HTML/CSS/JS prototype (`v1`) with trilingual (`EN`/`RU`/`KK`) baseline and archive exact `v1` prompt + output | `FR-01`, `FR-04`–`FR-09` | Must | Iteration 1 |
| `BL-04` | Refactor layout into interactive Swiss Architectural Bento Grid with coursework/project category filters, theme toggle, and spotlight/reveal animations | `FR-05`, `FR-06`, `FR-10`, `NFR-01`–`NFR-03` | Must | Iteration 2 |
| `BL-05` | Expand localization to full 5-language parity (`EN`, `RU`, `KK`, `UZ-Cyrl`, `IT`) with dynamic `<html lang>`, metadata, and localized form validation | `FR-02`, `FR-03`, `FR-09`, `NFR-08` | Must | Iteration 2 |
| `BL-06` | Implement automated verification runner (`15+` checks), `.htaccess` security/HTTPS config, `404.html`, peer usability test, and agentic code review fixes | `NFR-03`–`NFR-08`, `AC-01`–`AC-14` | Must | Iteration 2 |
| `BL-07` | Package `/htdocs`, deploy to InfinityFree over `HTTPS`, tag `v1.0.0`, and compile final report & reflection | `AC-13`, `AC-14` | Must | Iteration 2 |

---

## 7. Supervision Checkpoints & Iteration Evolution Log

This table tracks scope, architectural, and quality adjustments across the five course checkpoints (updated progressively as each checkpoint concludes):

| Checkpoint | Milestone Focus | Status | Recorded Decisions & Changes |
| :--- | :--- | :---: | :--- |
| **Checkpoint #01** | Requirements, Scope, Public/Private Boundaries & Backlog | **Completed (Dec 3, 2026)** | Defined 10 `FR`s, 8 `NFR`s, 7 `US`s, and 14 `AC`s prior to code generation. Excluded cosmetic login screens and all transcript grade/GPA/ID fields. Expanded language scope from mandatory 3 (`kk`, `ru`, `en`) to 5 by adding native **Kazakhstan Cyrillic Uzbek (`uz-Cyrl`)** and **Italian (`it`)**. |
| **Checkpoint #02** | Design Approval: Sitemap, Wireframes, UML & Architecture | **Completed (Dec 3, 2026)** | Finalized 12-column Swiss Bento desktop & single-column mobile wireframes, 3 editable Mermaid models (`sitemap.mmd`, `component-architecture.mmd`, `sequence-language-switch.mmd`), fault-tolerant `localStorage` + `?lang=` router, and 3 documented trade-offs (`ADR-01..03`). |
| **Checkpoint #03** | Prototype Review: First Local/Deployed `v1` & Risk Review | **Completed (Dec 3, 2026)** | Generated working semantic `v1` prototype with `EN`/`RU`/`KK` support (`docs/v1-snapshot/`). Scheduled Iteration 2 upgrades: 12-col Swiss Bento grid, dark/light theme toggle, interactive coursework & project category filters, and expansion to `UZ-Cyrl` + `IT`. |
| **Checkpoint #04** | Quality Review: Traceability, Tests, Defects & Agentic Review | **Completed (Dec 3, 2026)** | Executed `tests/verify-site.mjs` (`16/16` PASS), logged & fixed `DEF-01..03`, and completed Task #07 Agentic Review (`5` Accepted `F-01..05`, `2` Corrected `C-01..02`, `1` Rejected `F-06`) in `docs/07-ai-workflow-and-review.md`. |
| **Checkpoint #05** | Launch Review: Public HTTPS URL, Evidence & Reflection | *Pending (Task #08)* | *To be recorded following live InfinityFree HTTPS verification and `v1.0.0` release tagging.* |
