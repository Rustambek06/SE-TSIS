# Personal Engineering Website — Rustambek Rustamkhanov (`SE-TSIS`)

Original personal engineering portfolio and end-to-end traceable Software Engineering artifact repository built for **Software Engineering — TSIS #01** at **Kazakh-British Technical University (KBTU)**.

---

## 1. Project Scope & Highlights

- **Author:** Rustambek Rustamkhanov — 3rd-Year BSc in *Computer Systems and Software* (KBTU, School of Information Technologies and Engineering) & Spring 2026 Exchange Alumnus at *Cracow University of Technology (Politechnika Krakowska)*.
- **Pure Static Web Stack:** Semantic **HTML5** + Modular **CSS3** + Vanilla **ES6 JavaScript** (`0` runtime npm dependencies), engineered to map `public/` directly to **InfinityFree** Apache `/htdocs` over free **HTTPS**.
- **Multilingual Architecture:** Data-driven localization (`public/js/data/locales.js` + `public/js/i18n.js`) separating structured content from presentation, supporting **Kazakh (`kk`)**, **Russian (`ru`)**, **English (`en`)**, plus **Uzbek in Kazakhstan Cyrillic (`uz-Cyrl`)** and **Italian (`it`)** in Iteration 2.
- **Privacy by Design:** Zero tracking cookies, zero server-side visitor PII collection, and strict exclusion of student IDs, exact birth date, phone numbers, home addresses, academic grades/GPAs, and raw official documents.

---

## 2. Repository Structure

```text
SE-TSIS/
├── .agents/skills/                      # Custom Antigravity skills for traceability, i18n, review & packaging
├── docs/
│   ├── 01-requirements-and-backlog.md   # Task #01: FR-01..10, NFR-01..08, US-01..07, AC-01..14 & Backlog
│   ├── 02-privacy-and-ethics.md         # Task #02: Content inventory, licenses, PII matrix & risk assessment
│   ├── 03-architecture-and-design.md    # Task #03: Wireframes, architecture, language routing & ADR trade-offs
│   ├── uml/                             # Editable Mermaid UML sources (sitemap, component, sequence)
│   ├── wireframes/                      # Desktop (1440px) & Mobile (390px) SVG wireframe schematics
│   └── v1-snapshot/                     # Task #04: Exact initial vibe-coding prompt & v1 prototype snapshot
├── public/                              # Production static website (1-to-1 payload for InfinityFree /htdocs)
│   ├── index.html
│   ├── css/                             # tokens.css, layout.css, components.css, animations.css
│   ├── js/                              # data/locales.js, i18n.js, app.js
│   └── assets/                          # profile.jpg slot (with automatic RR monogram fallback) & SVG icons
├── AGENTS.md                            # Workspace engineering rules, commands & acceptance baseline
├── LICENSE                              # MIT License
└── README.md
```

---

## 3. Local Preview, Verification & Packaging Commands

```powershell
# 1. Start local static preview server at http://localhost:8080
python -m http.server 8080 --directory public

# 2. Run automated traceability, i18n, accessibility & privacy verification suite (Task #06)
node tests/verify-site.mjs

# 3. Package clean InfinityFree /htdocs archive (Task #08)
node scripts/package-htdocs.mjs
```

---

## 4. Profile Portrait Setup

Place your personal portrait at `public/assets/profile.jpg`. If `profile.jpg` is absent during local development, the hero frame automatically falls back to the engineered `RR` geometric monogram without broken image icons.

---

## 5. License

All original HTML, CSS, JavaScript, SVG icons, test scripts, and engineering documentation in this repository are released under the [MIT License](./LICENSE). Typography (`Plus Jakarta Sans` and `JetBrains Mono`) is used under the **SIL Open Font License 1.1**.
