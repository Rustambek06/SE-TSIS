# Task #02 — Content Inventory, Privacy Classification, and Ethical Review

**Project:** Personal Engineering Website — Rustambek Rustamkhanov  
**Course:** Software Engineering (TSIS #01)  
**Author:** Rustambek Rustamkhanov  
**Review Date:** December 3, 2026  
**Linked Requirements:** `FR-01`–`FR-09`, `NFR-04`, `NFR-05`, `NFR-08`

---

## 1. Pentalingual Content Inventory (`KK` · `RU` · `EN` · `UZ-Cyrl` · `IT`)

All essential content, navigation labels, interactive filters, form validation messages, error state copy, and HTML metadata are maintained in parallel across the **three mandatory languages** (**Kazakh**, **Russian**, **English**) plus **two additional languages** (**Kazakhstan Cyrillic Uzbek** as native mother tongue and **Italian** as an acquired foreign language).

| Content Block | Section / View | Curated Factual Scope | `KK` | `RU` | `EN` | `UZ-Cyrl` | `IT` | Verification Source |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Document Metadata & Navigation** | `<head>`, `<header>`, `<nav>` | Page `<title>`, `<meta name="description">`, skip-link, 6 section jump links, language selector pills, theme toggle label | Complete | Complete | Complete | Complete | Complete | Manual author review + `i18n.js` parity check |
| **Hero Identity & Summary** | `01 // Identity` | Full name, BSc status at KBTU SITE (*Computer Systems and Software*), *Politechnika Krakowska* exchange highlight, core domains (Embedded/IoT, Full-Stack, Robotics), Karnak heritage | Complete | Complete | Complete | Complete | Complete | University enrollment status & author bio |
| **Education Timeline** | `02 // Education` | 4 verified milestones: KBTU (2024–Present), *Politechnika Krakowska* exchange (Spring 2026), Kentau "Daryn" Boarding School (2019–2024, *Altyn Belgi*), Mahmud Kashgari School-Lyceum in Karnak (2012–2019) | Complete | Complete | Complete | Complete | Complete | Official academic history (public-safe fields only) |
| **Coursework Matrix** | `03 // Coursework` | 18 completed & current subjects grouped into `Systems, IoT & Robotics`, `Software & Web`, and `AI & Math Foundations` with concise skill descriptions (zero grades/GPA) | Complete | Complete | Complete | Complete | Complete | KBTU & *Politechnika Krakowska* syllabi |
| **Engineering Projects** | `04 // Projects` | 5 verified projects: `Cold Chain IoT System`, `PGT (Personal Growth Tracker)`, `CryptoWeb`, `PhysicsAR`, and `10-Blade Parametric Iris Diaphragm CAD` with category filters & stack tags | Complete | Complete | Complete | Complete | Complete | Public GitHub repositories & university lab reports |
| **Achievements, Cultural Footprint & Trajectory** | `05 // Beyond Code` | *Altyn Belgi*, Republican/Regional Informatics, Physics, Biology, Robotics, Kazakh & Linguistics olympiad/research honors, scholarship offers, 5+ languages, 11 European cities visited, sports/hobbies (AC Milan, Golden State Warriors, volleyball, table tennis, chess), MSc Robotics / Bio-Robotics / NVIDIA career plan | Complete | Complete | Complete | Complete | Complete | Competition records & personal engineering roadmap |
| **Safe Contact & Privacy Notice** | `06 // Connect` & `<footer>` | Professional links (GitHub, LinkedIn), validated message composer labels + 5-language validation error strings, and concise Privacy & Data Ethics Statement | Complete | Complete | Complete | Complete | Complete | Verified personal accounts |
| **Fallback Error View** | `404.html` | Accessible recovery message and return-to-home navigation control | Complete | Complete | Complete | Complete | Complete | Hosted Apache `ErrorDocument 404` |

---

## 2. Asset, Media, Font, and External Resource Ownership Register

Every photograph, vector graphic, stylesheet font, and outbound hyperlink included in the website has verified provenance and licensing:

| Asset / Item | Location | Source & Copyright Owner | License / Permission Status | Usage Policy |
| :--- | :--- | :--- | :--- | :--- |
| **Author Portrait (`profile.jpg`)** | `public/assets/profile.jpg` | Personal photograph owned by **Rustambek Rustamkhanov** ( depicts solely the author; zero third-party individuals ) | First-party personal copyright | Published by owner; paired with automatic `onerror` SVG monogram fallback |
| **Architectural Monogram (`RR`) & UI Icons** | Inline SVG in `public/index.html` & `public/assets/icons/` | Custom-authored clean geometric vector paths created specifically for this portfolio | **MIT License** (Rustambek Rustamkhanov) | Free of third-party trademarked logos or unattributed stock art |
| **Web Typography (`Plus Jakarta Sans` & `JetBrains Mono`)** | System UI stack with optional Google Fonts CSS fallback | Tokotype (`Plus Jakarta Sans`) & JetBrains (`JetBrains Mono`) | **SIL Open Font License 1.1 (OFL-1.1)** | Permits free web embedding without attribution barriers; degrades cleanly to system sans/monospace |
| **Project Repository & Live Demo Links** | Section `04 // Projects` | Public repositories owned by **Rustambek Rustamkhanov** (`github.com/Rustambek06/PhysicsAR`, `PGT`, `CryptoWeb`, `SE-TSIS`) and author-owned deployments (`pgtracker.vercel.app`, `cryptoweb.pythonanywhere.com`) | First-party public source repositories | Linked over `https://` with `rel="noopener noreferrer"` |
| **Professional Profile Link** | Section `06 // Connect` | Official LinkedIn profile of **Rustambek Rustamkhanov** | First-party public professional account | Linked over `https://` with `rel="noopener noreferrer"` |
| **Academic Certificates & Transcript Scans** | *Excluded from repository & website* | KBTU / Ministry of Education / Examination boards | *Restricted personal records* | **Omitted intentionally**—achievements are summarized in text without uploading raw certificate/transcript PDFs |

### Third-Party Consent Verification
- **Zero Third-Party Personal Data:** No photographs, private emails, or personal stories depicting classmates, roommates, family members, or professors are published on the website. For example, language practice with an Italian roommate in Kraków during academic mobility is described anonymously without naming or identifying the roommate, and university courses list institutional program titles rather than instructors' private details.

---

## 3. Personal Data Classification Matrix (`Public` / `Private` / `Omitted`)

To comply strictly with privacy boundaries (*"Do not publish private identifiers, home address, phone number, grades or documents"*), every candidate biographical datum was audited prior to implementation:

| Data Element | Classification | Handling Decision & Rationale |
| :--- | :---: | :--- |
| Full Name (*Rustambek Rustamkhanov*) | **Public** | Displayed in site header, metadata, copyright notice, and professional links. |
| Birthplace Region (*Karnak village, Turkestan Region*) & Cultural Heritage (*Uzbek*) | **Public** | Shared voluntarily to contextualize early education at Mahmud Kashgari School-Lyceum and native Kazakhstan Cyrillic Uzbek (`uz-Cyrl`) fluency. |
| Exact Date of Birth (*Day and Month*) | **Omitted (Private)** | Exact birth day and month are excluded from all HTML/JS/docs to prevent identity-verification correlation attacks; only general academic cohort timelines (e.g., school/university years) are shown. |
| University Student ID, National ID (IIN) & Passport Number | **Omitted (Private)** | Strictly excluded from code, subdomain choice, comments, and documentation; verified by automated regex checks in `tests/verify-site.mjs`. |
| University Administrative Decree Numbers (Enrollment & Mobility Orders) | **Omitted (Private)** | Internal institutional order identifiers from academic records are excluded; only the public fact of the Spring 2026 *Politechnika Krakowska* exchange semester is stated. |
| Education Institutions, Degree Program & Study Years | **Public** | KBTU SITE (*Computer Systems and Software*), *Politechnika Krakowska* exchange, Kentau "Daryn", and Mahmud Kashgari Lyceum are safe, verifiable academic facts. |
| Completed & Current University Subject Titles & Skill Summaries | **Public** | Course names and engineering topics learned are displayed in the interactive Coursework Matrix. |
| Course Percentage Scores, Letter Grades, Semester GPA & Cumulative GPA | **Omitted (Private)** | Strictly forbidden by project boundaries; zero numeric grades, letter marks, GPA values, or raw standardized exam point totals appear anywhere on the website. |
| Official Academic Transcripts, Diploma Scans & Raw Certificate PDFs | **Omitted (Private)** | Excluded via `.gitignore` (`*.pdf`) and never uploaded to `/htdocs` or GitHub. |
| Olympiad Placements, *Altyn Belgi* Distinction & Merit Scholarship Offers | **Public** | Public competitive honors (Republican/Regional Informatics, Physics, Biology, Robotics, Kazakh & Linguistics awards; KBTU, Atyrau Univ., and Coventry Univ. Kazakhstan grant offers; certified Academic English) are presented qualitatively without raw test score sheets. |
| Home Street Address & Personal Mobile Phone Number | **Omitted (Private)** | Completely excluded to prevent unwanted solicitation, doxxing, or SIM-swap targeting. |
| Public GitHub, LinkedIn & Dedicated Contact Email | **Public** | Provided in Section `06 // Connect` as safe, standard engineering communication channels. |
| Hobbies, Sports Fandom, European Cities Visited & Career Goals | **Public** | Voluntarily shared personal context (AC Milan match `26.04.2026`, Golden State Warriors, volleyball, table tennis, chess, 11 European cities, MSc Robotics / Bio-Robotics / NVIDIA trajectory). |

---

## 4. Privacy and Ethical Risk Assessment

### 4.1 Oversharing and Mosaic Identity Risk
- **Risk:** Combining full name, exact birth date, student ID, phone number, and street address enables social-engineering or credential-reset attacks.
- **Controls Applied:** Strict data minimization removes exact DOB, student ID, phone number, home address, grades, and official documents. Automated static scanning (`tests/verify-site.mjs`) blocks release builds if forbidden numeric patterns or student ID formats appear in `public/`.

### 4.2 Copyright and Intellectual Property Compliance
- **Risk:** Embedding unattributed images, scraped brand logos (e.g., commercial club crests or corporate trademarks), or proprietary UI kits infringes copyright.
- **Controls Applied:** All visual geometry uses original MIT-licensed SVG linework and OFL-1.1 typography; institutions and sports teams (KBTU, *Politechnika Krakowska*, NVIDIA, AC Milan, Golden State Warriors) are referenced nominatively in plain text rather than copying trademarked vector logos; the profile portrait is wholly owned by the author.

### 4.3 False Claims and AI Hallucination Prevention
- **Risk:** AI text generation or translation can inflate student project roles, invent metrics, or misstate academic credentials (e.g., turning an exchange semester into a dual degree, or turning interest in Bio-Robotics/NVIDIA into claimed employment).
- **Controls Applied:** Every claim in `locales.js` is anchored to verifiable facts: *Politechnika Krakowska* is explicitly labeled as a **Spring 2026 Academic Mobility Exchange Semester**; ongoing Fall 2026 courses (*Autonomous Mobile Robot*, *Computer Systems Architecture*, *Software Development Tools*) are distinguished from completed courses; and MSc Robotics / Bio-Robotics / NVIDIA are clearly framed under **Future Trajectory**.

### 4.4 Linguistic and Cultural Bias in Multilingual Text
- **Risk:** Machine-translated Kazakh (`kk`), Kazakhstan Cyrillic Uzbek (`uz-Cyrl`), Russian (`ru`), or Italian (`it`) prose can introduce unnatural calques, gendered/cultural stereotyping, or wrong script conventions (such as defaulting Kazakhstan Uzbek to Tashkent Latin orthography instead of the Cyrillic script used in Karnak/Turkestan Region).
- **Controls Applied:** Localization explicitly adopts `uz-Cyrl` (`Ўзбекча`) reflecting the author's real community usage in Kazakhstan, maintains respectful neutral academic register across all 5 languages, and undergoes direct author verification across English, Russian, Kazakh, Uzbek, and Italian.

### 4.5 Hosting, Repository, and Account Security
- **Risk:** Committing `.env` tokens, FTP credentials, or hosting passwords to a public GitHub repository compromises hosting infrastructure; serving portfolio pages over plain `HTTP` exposes visitors to traffic tampering.
- **Controls Applied:** Zero server-side secrets exist in the static architecture; `.gitignore` blocks `.env*` and private `.pdf` files; InfinityFree `/htdocs/.htaccess` enforces `HTTPS` redirection and security headers; and `04_Demo.txt` excludes all personal, email, GitHub, and InfinityFree account passwords.

---

## 5. Privacy-Preserving Contact Design

To allow recruiters, professors, and peers to initiate contact without exposing personal phone numbers, messaging IDs tied to phone numbers, or unauthenticated backend databases:
1. **Verified Professional Profiles:** Direct `https://` links (`rel="noopener noreferrer"`) to GitHub (`github.com/Rustambek06`) and LinkedIn.
2. **Zero-Storage Validated Message Composer:** Visitors enter their name, return email, subject, and message in the browser. Client-side validation in `app.js` checks formatting and displays accessible `aria-live` feedback in the active locale (`en`, `ru`, `kk`, `uz`, `it`), then either opens the visitor's local mail client (`mailto:`) or copies a cleanly formatted message to their clipboard—meaning **zero visitor personal data is ever transmitted to or stored on third-party servers**.
3. **On-Page Privacy Notice:** A concise statement in Section `06 // Connect` informs visitors in all 5 languages that the website sets no tracking cookies, collects no server-side analytics, stores only local theme/language preferences in the visitor's own browser, and omits sensitive personal and academic records by design.
