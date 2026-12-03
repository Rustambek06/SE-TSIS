---
name: se-traceability-guard
description: >-
  Enforces end-to-end Software Engineering traceability across requirements,
  user stories, acceptance criteria, UML design models, implementation files,
  and verification tests. Use this skill whenever creating, editing, or auditing
  requirements, architecture docs, website features, or the traceability matrix.
---

# Software Engineering Traceability Guard

Maintain strict bidirectional traceability from baseline requirements through production verification.

## Canonical Identifier Conventions

- **Functional Requirements:** `FR-01` .. `FR-10`
- **Non-Functional Requirements:** `NFR-01` .. `NFR-08` (must cover Responsiveness, Usability, Accessibility, Privacy, Security, Performance, Maintainability, and Localization Integrity)
- **User Stories:** `US-01` .. `US-07`
- **Acceptance Criteria:** `AC-01` .. `AC-14` (written strictly in *Given / When / Then* format)
- **Test Cases:** `TC-01` .. `TC-15+`

## Workflow

1. **Before Modifying Scope or Code:**
   - Read `docs/01-requirements-and-backlog.md` to confirm the target `FR-xx`, `NFR-xx`, `US-xx`, and `AC-xx` identifiers.
   - Verify no new UI element or data field violates `docs/02-privacy-and-ethics.md` redaction boundaries.
2. **During Design & Implementation:**
   - Keep `docs/uml/*.mmd` component and sequence diagrams synchronized with actual module names (`index.html`, `locales.js`, `i18n.js`, `app.js`).
   - Tag significant feature blocks and automated assertions with their corresponding `FR-xx` / `AC-xx` IDs.
3. **Validation Check:**
   - Confirm zero orphan IDs exist: every `AC-xx` in `docs/01-requirements-and-backlog.md` must map to at least one executable or manual `TC-xx` in `tests/verify-site.mjs` and `docs/06-traceability-and-test-report.md`.
   - Record any scope evolution between Iteration 1 (`v1`) and Iteration 2 (`v2`) under the Supervision Checkpoints log.
