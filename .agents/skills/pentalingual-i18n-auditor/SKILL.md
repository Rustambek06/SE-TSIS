---
name: pentalingual-i18n-auditor
description: >-
  Audits five-language localization parity, UTF-8 encoding integrity, natural
  terminology, and dynamic metadata updates across English (en), Russian (ru),
  Kazakh (kk), Uzbek (uz), and Italian (it). Use this skill when authoring,
  updating, or testing translations and language-switching logic.
---

# Pentalingual i18n & UTF-8 Auditor

Guarantee complete, natural, and lossless five-language support across `en`, `ru`, `kk`, `uz`, and `it`.

## Audit Checklist

1. **Recursive Structural Key Parity:**
   - Compare key trees of `en`, `ru`, `kk`, `uz`, and `it` inside `public/js/data/locales.js`.
   - Every essential text element—hero copy, navigation items, section headers, filter pills, coursework/project descriptions, form labels, validation error messages, `404` copy, `<title>`, and `<meta name="description">`—must exist in all five locales with zero empty strings or English fallbacks left in non-English dictionaries.
2. **UTF-8 Script & Orthography Verification:**
   - **Kazakh (`kk`):** Confirm proper Kazakh Cyrillic letters (`Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`) and accurate academic terminology (e.g., *Есептеу техникасы және бағдарламалық қамтамасыз ету*).
   - **Russian (`ru`):** Confirm clean Cyrillic UTF-8 encoding without mojibake.
   - **Uzbek (`uz` / `uz-Cyrl`):** Confirm Kazakhstan Cyrillic Uzbek orthography (`Ўзбекча`: `Ў, Қ, Ғ, Ҳ`, `ў, қ, ғ, ҳ`) and natural native phrasing rather than auto-transliterated Latin.
   - **Italian (`it`):** Confirm proper grave/acute accents (`à, è, é, ì, ò, ù`) and idiomatic academic/engineering terminology.
3. **Stateful Switching & Accessibility:**
   - Switching languages must update `document.documentElement.lang`, `document.title`, `<meta name="description">`, and `aria-pressed` states on language selector buttons.
   - Switching languages must preserve current scroll offset and active coursework/project filter category.
   - Verify `public/index.html` declares `<meta charset="UTF-8">` within the first 512 bytes and `public/.htaccess` sets `AddDefaultCharset UTF-8`.
