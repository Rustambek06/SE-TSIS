import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DIST_DIR = path.join(ROOT, "dist");
const ZIP_PATH = path.join(DIST_DIR, "infinityfree-htdocs.zip");

// 1. Pre-flight verification gate
console.log("Running pre-flight verification suite...");
execFileSync("node", [path.join(ROOT, "tests", "verify-site.mjs")], { stdio: "inherit" });

// 2. Ensure dist/ exists
fs.mkdirSync(DIST_DIR, { recursive: true });
if (fs.existsSync(ZIP_PATH)) {
  fs.unlinkSync(ZIP_PATH);
}

// 3. Verify required root files in public/
for (const required of ["index.html", "404.html", ".htaccess"]) {
  const target = path.join(PUBLIC_DIR, required);
  if (!fs.existsSync(target)) {
    throw new Error(`Missing required InfinityFree root file: public/${required}`);
  }
}

// 4. Package public/ contents into dist/infinityfree-htdocs.zip (preserving .htaccess dotfiles & forward slashes)
const pyScript = `
import os, zipfile, sys
public_dir, zip_path = sys.argv[1], sys.argv[2]
count = 0
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, _, files in os.walk(public_dir):
        for fname in sorted(files):
            full = os.path.join(root, fname)
            rel = os.path.relpath(full, public_dir).replace(os.sep, "/")
            zf.write(full, rel)
            count += 1
print(f"Packaged {count} files into {zip_path}")
with zipfile.ZipFile(zip_path, "r") as zf:
    names = zf.namelist()
    assert ".htaccess" in names, ".htaccess missing from zip!"
    assert "index.html" in names, "index.html missing from zip!"
    print("Verified zip root entries:", ", ".join(sorted([n for n in names if "/" not in n])))
`;

execFileSync("python", ["-c", pyScript, PUBLIC_DIR, ZIP_PATH], { stdio: "inherit" });
const sizeKb = (fs.statSync(ZIP_PATH).size / 1024).toFixed(1);
console.log(`Archive ready: ${path.relative(ROOT, ZIP_PATH)} (${sizeKb} KB)\n`);
