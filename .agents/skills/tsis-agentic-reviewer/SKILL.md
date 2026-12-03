---
name: tsis-agentic-reviewer
description: >-
  Performs a structured Software Engineering code review across requirements
  compliance, client-side security, WCAG 2.1 AA accessibility, privacy redaction,
  and maintainability. Use this skill during Task #07 or pre-release quality gates
  to produce verifiable findings for human triage (Accept, Correct, Reject).
---

# TSIS Agentic Code & Security Reviewer

Conduct an evidence-based review of `public/`, `docs/`, and `tests/` and present candidate findings for explicit human engineering judgment before modifying code.

## Review Dimensions

1. **Privacy & Redaction Audit (Zero-Tolerance):**
   - Scan all tracked files for accidental Student IDs, GPA/grade figures, exact birth dates, decree numbers, phone numbers, home addresses, or exposed credentials.
2. **Security & Dependability:**
   - Inspect DOM manipulation for XSS sinks (`innerHTML`, `outerHTML`, `insertAdjacentHTML` with dynamic data).
   - Verify `rel="noopener noreferrer"` on external `target="_blank"` anchors.
   - Check client-side input validation boundaries, `.htaccess` HTTPS redirect + CSP/security headers, `localStorage` exception handling, and `404.html` fallback.
3. **Accessibility (WCAG 2.1 AA) & Responsive UX:**
   - Verify semantic landmarks, heading hierarchy (`h1` -> `h2` -> `h3`), keyboard tab order, `:focus-visible` contrast, `aria-label` / `aria-live` usage on dynamic filters and form messages, image `alt` + `onerror` fallback, and `@media (prefers-reduced-motion: reduce)`.
4. **Maintainability & Clean Repository:**
   - Flag dead CSS selectors, unused JS helpers, hardcoded strings bypassing `locales.js`, or drift between UML diagrams and source files.

## Output Format for Human Triage

Present at least **5 concrete findings** with file paths and line numbers so the developer can independently verify each item and classify decisions into:
- **Accepted (`>= 3`):** Validated improvements applied directly in a `refactor(review)` commit.
- **Corrected (`>= 1`):** Partially valid agent suggestion refined or adapted by the developer before implementation.
- **Rejected (`>= 1`):** Agent suggestion declined with documented architectural or trade-off justification.
