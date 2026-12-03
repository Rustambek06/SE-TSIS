# Task #03 — Software Design, Wireframes, and UML Models

**Project:** Personal Engineering Website — Rustambek Rustamkhanov  
**Course:** Software Engineering (TSIS #01)  
**Author:** Rustambek Rustamkhanov  
**Design Date:** December 3, 2026  
**Linked Requirements:** `FR-01`–`FR-10`, `NFR-01`–`NFR-08`

---

## 1. Architectural Overview

To host my engineering portfolio reliably on **InfinityFree** (`Apache` over free `HTTPS`) with sub-second load times and zero server-side attack surface, I designed a **modular, data-driven static client architecture** using semantic **HTML5**, layered **CSS3**, and vanilla **ES6 JavaScript**.

Instead of hardcoding biographical prose five times inside HTML markup, I separated the system into four clean layers inside `public/` (which maps 1-to-1 to InfinityFree's `/htdocs` directory):

1. **Server & Edge Configuration Layer (`.htaccess`, `404.html`):** Configures HTTPS redirection, `AddDefaultCharset UTF-8` headers so Cyrillic and accented characters never break on Apache, defensive security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), and a custom `404.html` error route.
2. **Semantic View Shell (`index.html`):** Provides accessible HTML5 landmarks (`<header>`, `<nav>`, `<main>`, six indexed `<section>` blocks `01`–`06`, `<footer>`), a keyboard skip-link, and declarative `data-i18n` hooks.
3. **Design System & Layout Layer (`css/tokens.css`, `layout.css`, `components.css`, `animations.css`):** Implements a **Swiss Architectural Bento Grid** inspired by restrained engineering portfolios (Andrej Karpathy, Mihail Eric, Lex Fridman) enhanced with modern grid geometry, Light Blueprint / Dark Obsidian theme variables, cursor spotlight hover physics, and strict `@media (prefers-reduced-motion: reduce)` fallbacks.
4. **Localization & Interaction Layer (`js/data/locales.js`, `js/i18n.js`, `js/app.js`):**
   - `locales.js` holds the complete structured dictionary for **English (`en`)**, **Russian (`ru`)**, **Kazakh (`kk`)**, **Uzbek in Kazakhstan Cyrillic (`uz`)**, and **Italian (`it`)**.
   - `i18n.js` resolves the active language, updates `<html lang>`, `<title>`, `<meta name="description">`, static labels, and triggers stateful re-rendering of filtered cards.
   - `app.js` manages coursework/project category filtering, theme switching, profile photo fallback, spotlight coordinates, and client-side contact message validation.

---

## 2. Sitemap and Navigation Structure

Editable Mermaid source: [`docs/uml/sitemap.mmd`](../docs/uml/sitemap.mmd)

```mermaid
flowchart TD
    Entry["HTTPS Entry (/ or /index.html)"]
    LocaleParam["Locale State (?lang=en | ru | kk | uz | it)"]
    Header["Sticky Architectural Header (Nav + 5-Lang Switcher + Theme Toggle)"]

    Sec01["01 // Identity (Hero Bio, Status, Portrait / RR Monogram)"]
    Sec02["02 // Education (KBTU, Politechnika Krakowska, Kentau Daryn, Karnak Lyceum)"]
    Sec03["03 // Coursework (Filterable Matrix: All | Systems & IoT | Software & Web | AI & Math)"]
    Sec04["04 // Projects (5 Case Studies: Cold Chain IoT, PGT, CryptoWeb, PhysicsAR, Iris CAD)"]
    Sec05["05 // Beyond Code & Trajectory (Olympiads, 11-City Exchange Map, Sports, MSc / NVIDIA Plan)"]
    Sec06["06 // Connect & Privacy (Validated Composer, GitHub, LinkedIn, Privacy Notice)"]

    ExtGitHub["External HTTPS: GitHub Repositories"]
    ExtDemos["External HTTPS: Live Demos (Vercel / PythonAnywhere)"]
    ExtLinkedIn["External HTTPS: LinkedIn Profile"]
    Err404["Fallback Error Page (/404.html)"]

    Entry --> LocaleParam
    LocaleParam --> Header
    Header --> Sec01
    Header --> Sec02
    Header --> Sec03
    Header --> Sec04
    Header --> Sec05
    Header --> Sec06

    Sec04 -->|"rel=noopener noreferrer"| ExtGitHub
    Sec04 -->|"rel=noopener noreferrer"| ExtDemos
    Sec06 -->|"rel=noopener noreferrer"| ExtLinkedIn
    Err404 -->|"Return Home CTA"| Entry
```

### Navigation Design
- **Desktop (`>= 960px`):** A sticky architectural topbar keeps section anchor links (`01`–`06`), the 5-pill language selector (`EN | RU | KK | UZ | IT`), and the theme toggle permanently reachable within 1 click.
- **Mobile (`< 960px`):** Section links collapse into an accessible toggleable mobile navigation drawer (`aria-expanded`), while the 5-language pill bar remains directly visible in the header so mobile visitors never have to hunt inside a hidden menu to switch languages (`US-01`, `NFR-02`).

---

## 3. Low-Fidelity Desktop and Mobile Wireframes

Vector schematics saved in repository:
- Desktop (`1440px` 12-Column Swiss Bento Grid): [`docs/wireframes/desktop-wireframe.svg`](../docs/wireframes/desktop-wireframe.svg)
- Mobile (`390px` Single-Column Responsive Stack): [`docs/wireframes/mobile-wireframe.svg`](../docs/wireframes/mobile-wireframe.svg)

### 3.1 Desktop Layout Structure (`12-Column Grid`)
```text
+-----------------------------------------------------------------------------------+
| [RR] Rustambek   01.Bio 02.Edu 03.Courses 04.Projects 05.Life   [EN|RU|KK|UZ|IT]  |
+-------------------------------------------------------+---------------------------+
| 01 // IDENTITY (8 Cols)                               | PORTRAIT & FACTS (4 Cols) |
| Rustambek Rustamkhanov — Computer Systems & Software  | [profile.jpg / RR SVG]    |
| KBTU BSc · Politechnika Krakowska Exchange            | • Almaty / Karnak         |
| [Explore Projects]  [Connect]                         | • 5+ Languages · Robotics |
+-------------------------------+-----------------------+---------------------------+
| 02 // EDUCATION (5 Cols)      | 03 // COURSEWORK MATRIX (7 Cols, Zero Grades)     |
| • KBTU SITE (2024–Present)    | Filter: [All] [Systems & IoT] [Software] [AI/Math]|
| • Politechnika Krakowska (26) | +---------------+ +---------------+ +-----------+ |
| • Kentau "Daryn" (Altyn Belgi)| | IoT/Embedded  | | OOP & Web Dev | | DSA & ML  | |
| • M. Kashgari Lyceum, Karnak  | +---------------+ +---------------+ +-----------+ |
+-------------------------------+---------------------------------------------------+
| 04 // ENGINEERING PROJECTS (12 Cols) — Filter: [All] [IoT & CAD] [Web] [AR & AI]  |
| [Cold Chain IoT]  [PGT Tracker]  [CryptoWeb]  [PhysicsAR]  [Iris Diaphragm CAD]   |
+-------------------------------------------+---------------------------------------+
| 05 // HONORS, LIFE & TRAJECTORY (6 Cols)  | 06 // SAFE CONNECT & PRIVACY (6 Cols) |
| • Olympiads, Altyn Belgi, Univ Grants     | • [GitHub]  [LinkedIn]                |
| • 11 EU Cities · AC Milan · Chess         | • Validated Composer (Name/Email/Msg) |
| • MSc Robotics / Bio-Robotics -> NVIDIA   | • Explicit Zero-Tracking Privacy Note |
+-------------------------------------------+---------------------------------------+
```

### 3.2 Mobile Layout Structure (`360px`–`480px` Single-Column Stack)
- All multi-column Bento cells collapse cleanly into `1fr` full-width cards (`gap: 12px`, horizontal padding `16px`).
- Touch targets (language buttons, filter pills, external project links, submit/copy actions) enforce a minimum interactive height of `40px`–`44px` without horizontal overflow (`AC-11`).

---

## 4. Editable UML Diagrams

### 4.1 Component Architecture Diagram
Editable Mermaid source: [`docs/uml/component-architecture.mmd`](../docs/uml/component-architecture.mmd)

```mermaid
flowchart LR
    subgraph Host["InfinityFree Apache Server (/htdocs)"]
        HTAccess[".htaccess (HTTPS Redirect, UTF-8, Security Headers, 404 Route)"]
        IndexHTML["index.html (Semantic Landmarks & ARIA Shell)"]
        ErrorHTML["404.html (Multilingual Fallback View)"]
    end

    subgraph Styles["Modular CSS3 Layer (public/css/)"]
        Tokens["tokens.css (Design Tokens & Light/Dark Palettes)"]
        Layout["layout.css (12-Col Swiss Bento Grid & Breakpoints)"]
        Components["components.css (Cards, Pills, Timeline, Composer)"]
        Animations["animations.css (Spotlight, Reveal & Reduced Motion)"]
    end

    subgraph Logic["Vanilla ES6 Layer (public/js/)"]
        AppJS["app.js (Theme Engine, Filters, Form Validator, Spotlight)"]
        I18nJS["i18n.js (Locale Router & Metadata Synchronizer)"]
        LocalesJS["data/locales.js (EN, RU, KK, UZ-Cyrl, IT Content Store)"]
    end

    subgraph Assets["Static Media & Browser APIs"]
        Portrait["assets/profile.jpg + Inline SVG RR Fallback"]
        WebAPIs["Browser APIs (localStorage, History API, matchMedia, IntersectionObserver)"]
    end

    HTAccess --> IndexHTML
    HTAccess --> ErrorHTML
    IndexHTML --> Tokens
    Tokens --> Layout
    Layout --> Components
    Components --> Animations
    IndexHTML --> AppJS
    AppJS --> I18nJS
    I18nJS --> LocalesJS
    IndexHTML --> Portrait
    AppJS <--> WebAPIs
    I18nJS <--> WebAPIs
```

### 4.2 Sequence Diagram — Stateful Pentalingual Switching
Editable Mermaid source: [`docs/uml/sequence-language-switch.mmd`](../docs/uml/sequence-language-switch.mmd)

```mermaid
sequenceDiagram
    actor Visitor
    participant Nav as "Header Language Pills (DOM)"
    participant I18n as "I18nController (js/i18n.js)"
    participant Dict as "LocalesBundle (js/data/locales.js)"
    participant App as "UIController (js/app.js)"
    participant Store as "URL & SafeStorage"

    Visitor->>Nav: Clicks locale button (e.g. "KK" or "UZ")
    Nav->>I18n: setLocale(targetCode)
    I18n->>Dict: getDictionary(targetCode) with "en" fallback
    Dict-->>I18n: Validated UTF-8 locale object
    I18n->>I18n: Update <html lang> ("kk" or "uz-Cyrl"), <title> & <meta description>
    I18n->>Nav: Update [data-i18n], placeholders, aria-labels & aria-pressed
    I18n->>App: reRenderDynamicCards(activeCourseFilter, activeProjectFilter)
    App-->>Nav: Re-render filtered Bento cards via textContent (scroll preserved)
    I18n->>Store: history.replaceState(?lang=...) & try localStorage.setItem()
```

---

## 5. Language-Switching and Client Storage Mechanism

### 5.1 Locale Resolution Precedence
On page load, `I18nController.init()` determines the initial language using a deterministic 4-step chain:
1. **Explicit URL Query (`?lang=kk|ru|en|uz|it`):** Enables direct shareable links to a specific language version (e.g., `https://<subdomain>/?lang=kk`).
2. **Saved Browser Preference (`localStorage.getItem('rr_portfolio_lang')`):** Restores the visitor's prior selection across refreshes.
3. **Browser `navigator.language` Prefix Match:** Matches `kk*`, `ru*`, `uz*`, or `it*` automatically on first visit.
4. **Default Fallback (`en`):** Defaults cleanly to English if none of the above match.

### 5.2 HTML `lang` Mapping & Safe DOM Rendering
- Because Kazakhstan's Uzbek community writes Uzbek in Cyrillic (`Ўзбекча`), selecting `UZ` sets `<html lang="uz-Cyrl">`, while Kazakh, Russian, Italian, and English map to `kk`, `ru`, `it`, and `en` respectively (`FR-03`, `NFR-08`).
- Every localized string is injected strictly via `element.textContent` and `element.setAttribute(...)`—never `innerHTML`—eliminating DOM-based XSS vectors (`NFR-05`).

### 5.3 Fault-Tolerant Storage Approach
- No server database, cookies, or session tokens are used.
- Only two keys are stored locally in the visitor's browser: `rr_portfolio_lang` and `rr_portfolio_theme`.
- Both reads and writes are wrapped inside a `safeStorage` helper (`try / catch`), guaranteeing zero unhandled exceptions when visitors browse in strict incognito/private modes with storage disabled.

---

## 6. Key Design Decisions and Trade-Offs

### ADR-01: Pure Vanilla HTML5/CSS3/ES6 vs. SPA Frameworks (React/Next.js)
- **Decision:** Build with zero-dependency semantic HTML5, modular CSS3, and vanilla ES6 scripts rather than React/Vite or Next.js.
- **Why:** InfinityFree provides static/PHP Apache hosting without a Node.js SSR runtime (`Constraint 2.2`). Vanilla code eliminates `150+ KB` of framework runtime overhead, avoids npm supply-chain vulnerabilities, deploys 1-to-1 into `/htdocs`, and keeps every line transparent and inspectable.
- **Trade-Off:** Dynamic card filtering and translation binding must be written explicitly in `app.js` and `i18n.js` (~250 lines of clean controller code) instead of using declarative JSX state. For a bounded 6-section portfolio, this explicit control is faster and cleaner than shipping a virtual DOM.

### ADR-02: Single HTML Shell + Structured JS Locale Module vs. Five Separate HTML Pages
- **Decision:** Maintain one semantic `index.html` shell backed by `js/data/locales.js` (loaded synchronously/ES-module compatible without `fetch()` CORS failures on local preview) rather than duplicating `index-en.html`, `index-ru.html`, `index-kk.html`, `index-uz.html`, and `index-it.html`.
- **Why:** Maintaining five separate HTML files creates a 5x markup duplication hazard where structural or accessibility fixes easily drift out of sync. With one shell + `locales.js`, switching languages happens instantaneously (`< 10 ms`) without losing scroll position or active coursework/project filter state (`AC-01`), and automated key-parity tests in `tests/verify-site.mjs` can mathematically verify 100% completeness across all 5 languages.
- **Trade-Off:** Search crawlers that do not execute JavaScript see the default English markup before hydration; however, `index.html` ships meaningful semantic fallback copy in HTML and updates `<title>` / `<meta>` + `?lang=` URL parameters for modern browsers and crawlers.

### ADR-03: Client-Side Validated `mailto:` & Clipboard Composer vs. Backend PHP Mailer
- **Decision:** Implement a localized client-side validated message composer that validates inputs and either launches a pre-filled `mailto:` draft or copies the formatted message to the clipboard, paired with direct GitHub and LinkedIn links.
- **Why:** Free shared hosting blocks or rate-limits outbound `PHP mail()` via port 25 (often landing messages in spam or failing silently) and requires server-side anti-spam CAPTCHAs. A client-side composer works reliably offline and online, requires zero visitor PII storage on shared servers, and demonstrates full 5-language input validation (`AC-09`, `AC-10`).
- **Trade-Off:** Opening `mailto:` depends on the visitor having a default mail handler configured; adding a one-click **"Copy Formatted Message & Email"** button directly alongside `mailto:` removes friction for webmail-only users.

---

## 7. Component Reuse and Licensing Summary

| Component / Resource | Origin | License | Integration Notes |
| :--- | :--- | :--- | :--- |
| Portfolio HTML, CSS Bento System, JS Controllers & Automated Tests | Original work by Rustambek Rustamkhanov | **MIT License** | Full repository licensed in root [`LICENSE`](../LICENSE) |
| Custom Geometric SVG Icons & `RR` Fallback Monogram | Original vector paths by Rustambek Rustamkhanov | **MIT License** | Inline accessible SVGs (`aria-hidden="true"`) |
| `Plus Jakarta Sans` & `JetBrains Mono` Web Fonts | Google Fonts / Tokotype & JetBrains | **SIL OFL-1.1** | Loaded with `display=swap` and clean system-font fallbacks |
| Native Browser Platform APIs (`IntersectionObserver`, `History`, `Clipboard`, `localStorage`) | W3C / WHATWG Web Standards | Standard Platform APIs | Zero external JS library dependencies (`0` npm runtime packages) |
