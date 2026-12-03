import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");

const results = [];

function runCheck(id, acIds, name, fn) {
  try {
    const detail = fn();
    results.push({ id, acIds, name, status: "PASS", detail: detail || "OK" });
  } catch (err) {
    results.push({ id, acIds, name, status: "FAIL", detail: err.message });
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (!exts || exts.some((ext) => entry.name.toLowerCase().endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const indexHtml = fs.readFileSync(path.join(PUBLIC_DIR, "index.html"), "utf8");
const notFoundHtml = fs.readFileSync(path.join(PUBLIC_DIR, "404.html"), "utf8");
const htaccess = fs.readFileSync(path.join(PUBLIC_DIR, ".htaccess"), "utf8");
const localesRaw = fs.readFileSync(path.join(PUBLIC_DIR, "js", "data", "locales.js"), "utf8");
const i18nJs = fs.readFileSync(path.join(PUBLIC_DIR, "js", "i18n.js"), "utf8");
const appJs = fs.readFileSync(path.join(PUBLIC_DIR, "js", "app.js"), "utf8");
const cssAll = walkFiles(path.join(PUBLIC_DIR, "css"), [".css"])
  .map((f) => fs.readFileSync(f, "utf8"))
  .join("\n");

const sandbox = { window: {} };
vm.runInNewContext(localesRaw, sandbox);
const LOCALES = sandbox.window.PORTFOLIO_LOCALES;

// TC-01: Semantic HTML5 landmarks & skip-link
runCheck("TC-01", "NFR-03, AC-12", "Semantic HTML5 landmarks and skip-to-content link", () => {
  const requiredTags = ["<header", "<nav", "<main", "<section", "<footer", 'class="skip-link"'];
  for (const tag of requiredTags) {
    assert(indexHtml.includes(tag), `Missing required semantic landmark or skip-link: ${tag}`);
  }
  return "All 5 HTML5 landmarks and skip-link verified";
});

// TC-02: UTF-8 charset declaration & zero BOM
runCheck("TC-02", "NFR-08, AC-02", "UTF-8 charset declaration within head & no BOM", () => {
  assert(indexHtml.slice(0, 512).includes('<meta charset="UTF-8">'), "Missing <meta charset=\"UTF-8\"> in first 512 bytes");
  for (const file of walkFiles(PUBLIC_DIR, [".html", ".css", ".js"])) {
    const buf = fs.readFileSync(file);
    assert(!(buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf), `UTF-8 BOM detected in ${path.relative(ROOT, file)}`);
  }
  return "UTF-8 meta tag and BOM-free files verified";
});

// TC-03: 5-Language recursive key & array parity
runCheck("TC-03", "FR-02, NFR-08, AC-01", "100% recursive key parity across EN, RU, KK, UZ, IT", () => {
  function flatten(obj, prefix = "") {
    const keys = [];
    for (const k of Object.keys(obj)) {
      const p = prefix ? `${prefix}.${k}` : k;
      const v = obj[k];
      if (Array.isArray(v)) {
        keys.push(`${p}[len=${v.length}]`);
        v.forEach((item, idx) => {
          if (item && typeof item === "object") {
            keys.push(...flatten(item, `${p}[${idx}]`));
          }
        });
      } else if (v && typeof v === "object") {
        keys.push(...flatten(v, p));
      } else {
        if (typeof v === "string" && v.trim() === "" && !p.endsWith("Url")) {
          throw new Error(`Empty translation string at ${p}`);
        }
        keys.push(p);
      }
    }
    return keys.sort();
  }
  const base = flatten(LOCALES.en);
  for (const lang of ["ru", "kk", "uz", "it"]) {
    assert(LOCALES[lang], `Missing locale object: ${lang}`);
    const current = flatten(LOCALES[lang]);
    assert(current.join("|") === base.join("|"), `Key/array parity mismatch in locale: ${lang}`);
  }
  return `Verified ${base.length} recursive paths across 5 locales`;
});

// TC-04: Authentic UTF-8 script glyphs & proper name consistency
runCheck("TC-04", "NFR-08, AC-02", "Authentic KK, RU, UZ-Cyrl, IT glyphs & exact proper name", () => {
  const kkStr = JSON.stringify(LOCALES.kk);
  const uzStr = JSON.stringify(LOCALES.uz);
  const itStr = JSON.stringify(LOCALES.it);
  assert(/[әіңғүұқөһ]/i.test(kkStr), "Kazakh-specific Cyrillic letters missing in kk");
  assert(/[ўқғҳ]/i.test(uzStr), "Kazakhstan Cyrillic Uzbek letters (ў, қ, ғ, ҳ) missing in uz");
  assert(/[àèéìòù]/i.test(itStr), "Italian accented characters missing in it");
  assert(LOCALES.uz.htmlLang === "uz-Cyrl", "uz htmlLang must be uz-Cyrl");
  for (const cyr of ["ru", "kk", "uz"]) {
    assert(LOCALES[cyr].identity.name === "Рустамбек Рустамханов", `Exact name mismatch in ${cyr}`);
  }
  return "Script glyphs and exact proper name verified across all 5 locales";
});

// TC-05: Language switcher & metadata synchronization
runCheck("TC-05", "FR-02, FR-03, AC-01, AC-02", "Language switcher buttons & dynamic metadata router", () => {
  for (const lang of ["en", "ru", "kk", "uz", "it"]) {
    assert(indexHtml.includes(`data-lang="${lang}"`), `Missing language button data-lang="${lang}"`);
  }
  assert(i18nJs.includes('document.documentElement.setAttribute("lang"'), "Missing <html lang> dynamic update");
  assert(i18nJs.includes("document.title ="), "Missing dynamic document.title update");
  assert(i18nJs.includes('querySelector(\'meta[name="description"]\')'), "Missing dynamic meta description update");
  assert(i18nJs.includes("history.replaceState"), "Missing URL ?lang= state synchronization");
  return "All 5 switcher buttons and metadata/URL updates verified";
});

// TC-06: Zero PII, Student ID, GPA, or Grade leaks
runCheck("TC-06", "NFR-04, AC-04", "Zero PII, Student ID, GPA, raw score, or decree leaks", () => {
  const forbiddenPatterns = [
    /24B031090/i,
    /2006-09-09/,
    /09\.09\.2006/,
    /\bGPA\s*[:=]?\s*[0-4]\.\d{2}\b/i,
    /\bIELTS\s*[:=]?\s*7\.0\b/i,
    /\b120\s*(баллов|points)\b/i,
    /№\s*(272|256|470|367|393)\/с/i,
    /\+7\s?\(?\d{3}\)?[\s-]?\d{3}/
  ];
  const filesToScan = [
    ...walkFiles(PUBLIC_DIR, [".html", ".css", ".js"]),
    ...walkFiles(path.join(ROOT, "docs"), [".md", ".mmd", ".svg"])
  ];
  for (const file of filesToScan) {
    const content = fs.readFileSync(file, "utf8");
    for (const rx of forbiddenPatterns) {
      assert(!rx.test(content), `Forbidden PII/grade pattern ${rx} matched in ${path.relative(ROOT, file)}`);
    }
  }
  return `Scanned ${filesToScan.length} files with 0 PII or grade leaks`;
});

// TC-07: Required academic & personal content completeness
runCheck("TC-07", "FR-04, FR-05, FR-06, FR-07, FR-08, AC-03, AC-05, AC-07", "Required KBTU, exchange, 5 projects, honors, and future plan coverage", () => {
  const enStr = JSON.stringify(LOCALES.en);
  for (const term of ["KBTU", "Politechnika Krakowska", "Daryn", "Mahmud Kashgari", "Cold Chain", "PGT", "CryptoWeb", "PhysicsAR", "Iris Diaphragm", "NVIDIA", "Bio-Robotics"]) {
    assert(enStr.includes(term), `Required content term missing: ${term}`);
  }
  assert(LOCALES.en.projects.items.length === 5, "Expected 5 engineering projects");
  assert(LOCALES.en.coursework.items.length >= 6, "Expected >= 6 coursework subjects");
  return "All required academic, project, and trajectory items verified";
});

// TC-08: DOM XSS protection (zero innerHTML usage)
runCheck("TC-08", "NFR-05", "DOM XSS prevention via textContent (no innerHTML sinks)", () => {
  for (const jsContent of [i18nJs, appJs]) {
    assert(!/\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML/.test(jsContent), "Unsafe HTML sink detected in JS");
  }
  assert(appJs.includes(".textContent ="), "Expected textContent DOM rendering in app.js");
  return "Zero innerHTML/outerHTML sinks in client controllers";
});

// TC-09: External link security (rel="noopener noreferrer" & HTTPS)
runCheck("TC-09", "NFR-05, AC-06", "External target=_blank links enforce rel='noopener noreferrer' and HTTPS", () => {
  const blankMatches = [...indexHtml.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)];
  assert(blankMatches.length >= 2, "Expected external target=_blank links in index.html");
  for (const m of blankMatches) {
    assert(m[0].includes('rel="noopener noreferrer"'), `Missing rel="noopener noreferrer" on: ${m[0]}`);
    assert(m[0].includes('href="https://'), `External link must use https:// on: ${m[0]}`);
  }
  assert(appJs.includes('rel = "noopener noreferrer"'), "Dynamic project links must set rel='noopener noreferrer'");
  return `Verified ${blankMatches.length} static + dynamic external link attributes`;
});

// TC-10: Fault-tolerant localStorage handling
runCheck("TC-10", "FR-03, NFR-05", "Fault-tolerant localStorage access wrapped in try/catch", () => {
  assert(i18nJs.includes("safeGetStorage") && i18nJs.includes("try {"), "i18n.js storage must be try/catch guarded");
  assert(appJs.includes("safeGet") && appJs.includes("try {"), "app.js storage must be try/catch guarded");
  return "Graceful storage exception handling verified";
});

// TC-11: Portrait alt text & graceful onerror SVG fallback
runCheck("TC-11", "FR-01, NFR-03, AC-08", "Image alt text and graceful RR SVG monogram fallback", () => {
  assert(indexHtml.includes('id="profile-img"') && indexHtml.includes("alt="), "Missing profile image or alt attribute");
  assert(indexHtml.includes('id="profile-fallback"'), "Missing RR SVG fallback container");
  assert(appJs.includes("initPortraitFallback"), "Missing portrait onerror fallback controller");
  return "Image alt text and fallback controller verified";
});

// TC-12: Interactive filtering & form validation presence
runCheck("TC-12", "FR-05, FR-06, FR-09, AC-04, AC-09, AC-10", "Coursework/project filters & localized contact validation", () => {
  assert(appJs.includes("renderCoursework") && appJs.includes("renderProjects"), "Missing filterable card renderers");
  assert(appJs.includes("validateComposerInputs") && indexHtml.includes('aria-live="polite"'), "Missing accessible form validator");
  return "Interactive filters and aria-live contact validator verified";
});

// TC-13: Responsive breakpoints & prefers-reduced-motion support
runCheck("TC-13", "NFR-01, NFR-03, AC-11, AC-12", "Responsive mobile breakpoints & prefers-reduced-motion CSS", () => {
  assert(cssAll.includes("@media (max-width: 980px)") && cssAll.includes("@media (max-width: 640px)"), "Missing responsive CSS breakpoints");
  assert(cssAll.includes("prefers-reduced-motion: reduce"), "Missing prefers-reduced-motion accessibility rule");
  assert(cssAll.includes(":focus-visible"), "Missing keyboard :focus-visible outline rule");
  return "Responsive breakpoints, focus-visible, and reduced-motion verified";
});

// TC-14: Relative asset paths & exact case-sensitive disk existence
runCheck("TC-14", "NFR-05, NFR-06, AC-13", "All relative CSS/JS/icon paths exist with exact filename casing", () => {
  const refs = [...indexHtml.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)].map((m) => m[1]);
  assert(refs.length >= 7, "Expected local relative asset references");
  for (const rel of refs) {
    const clean = rel.replace(/^\.\//, "");
    if (clean === "assets/profile.jpg") continue; // Optional user photo slot with verified fallback
    const full = path.join(PUBLIC_DIR, clean);
    assert(fs.existsSync(full), `Referenced asset missing on disk: ${rel}`);
  }
  return `Verified ${refs.length} relative asset paths`;
});

// TC-15: Custom 404 page & InfinityFree .htaccess configuration
runCheck("TC-15", "FR-10, NFR-05, AC-13, AC-14", "Custom 404.html & InfinityFree .htaccess HTTPS/UTF-8/Security rules", () => {
  assert(notFoundHtml.includes('<meta charset="UTF-8">') && notFoundHtml.includes("404"), "Invalid public/404.html");
  assert(htaccess.includes("AddDefaultCharset UTF-8"), "Missing AddDefaultCharset UTF-8 in .htaccess");
  assert(htaccess.includes("RewriteEngine On") && htaccess.includes("HTTPS"), "Missing HTTPS redirect in .htaccess");
  assert(htaccess.includes("ErrorDocument 404 /404.html"), "Missing ErrorDocument 404 /404.html in .htaccess");
  assert(htaccess.includes("<IfModule mod_headers.c>") && htaccess.includes("X-Content-Type-Options"), "Missing guarded security headers in .htaccess");
  return "Custom 404.html and Apache .htaccess directives verified";
});

// TC-16: Traceable UML source files & Core Payload Size (< 180 KB)
runCheck("TC-16", "NFR-06, NFR-07", "Editable Mermaid UML models & lightweight core payload (< 180 KB)", () => {
  for (const mmd of ["sitemap.mmd", "component-architecture.mmd", "sequence-language-switch.mmd"]) {
    assert(fs.existsSync(path.join(ROOT, "docs", "uml", mmd)), `Missing UML source: ${mmd}`);
  }
  let totalBytes = 0;
  for (const f of walkFiles(PUBLIC_DIR, [".html", ".css", ".js", ".svg"])) {
    totalBytes += fs.statSync(f).size;
  }
  const kb = (totalBytes / 1024).toFixed(1);
  assert(totalBytes < 180 * 1024, `Core payload exceeded 180 KB budget: ${kb} KB`);
  return `Core payload size: ${kb} KB (< 180 KB budget)`;
});

// Print summary table
console.log("\n=== SE-TSIS Automated Verification Suite ===");
let failed = 0;
for (const r of results) {
  const tag = r.status === "PASS" ? "[PASS]" : "[FAIL]";
  if (r.status === "FAIL") failed++;
  console.log(`${tag} ${r.id} (${r.acIds}) — ${r.name}: ${r.detail}`);
}
console.log(`\nSummary: ${results.length - failed}/${results.length} checks passed.\n`);
process.exit(failed > 0 ? 1 : 0);
