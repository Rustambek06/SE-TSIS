---
name: infinityfree-packager
description: >-
  Validates static Apache hosting readiness and packages the public/ directory
  into a clean htdocs archive for InfinityFree HTTPS deployment. Use this skill
  before uploading to InfinityFree or preparing release v1.0.0.
---

# InfinityFree Deployment & Packaging Runbook

Ensure `public/` deploys cleanly to InfinityFree's Apache `/htdocs` environment over free HTTPS with zero broken links or encoding defects.

## Pre-Flight Verification Steps

1. **Automated Suite Gate:**
   - Run `node tests/verify-site.mjs` and confirm 100% of checks pass.
2. **Apache / InfinityFree Compatibility Checks:**
   - Confirm `public/index.html` is at the root of `public/` (lowercase filename—Linux Apache on InfinityFree is case-sensitive!).
   - Verify every asset reference (`./css/...`, `./js/...`, `./assets/...`) matches exact file casing on disk.
   - Confirm `public/.htaccess` uses directives supported on InfinityFree shared Apache (`RewriteEngine On` HTTPS redirect, `AddDefaultCharset UTF-8`, `ErrorDocument 404 /404.html`, and safe `<IfModule mod_headers.c>` blocks so missing Apache modules never trigger `500 Internal Server Error`).
   - Confirm zero Node.js server runtime dependencies exist inside `public/`.
3. **Clean Packaging:**
   - Run `node scripts/package-htdocs.mjs` to bundle the contents of `public/` (including `.htaccess`) into `dist/infinityfree-htdocs.zip` without wrapping them in an extra parent folder.
4. **Post-Upload Live Checks:**
   - Upload `infinityfree-htdocs.zip` into InfinityFree `/htdocs` via File Manager (`Upload & Unzip`) or FTP.
   - Verify `https://<subdomain>` opens without mixed-content warnings, displays Kazakh/Russian/Uzbek/Italian UTF-8 characters properly, switches all 5 languages, and serves `404.html` on non-existent routes.
