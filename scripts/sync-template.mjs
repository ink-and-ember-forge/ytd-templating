// Copies the base template files from a ytd-tooling checkout into this repo and
// updates everything that carries the version number.
//
//   node scripts/sync-template.mjs <path/to/template.css> <path/to/template.js>
//
// Review the result with `git diff`, open index.html locally, then commit.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [cssSource, jsSource] = process.argv.slice(2);
if (!cssSource || !jsSource) {
  console.error("Usage: node scripts/sync-template.mjs <template.css> <template.js>");
  process.exit(1);
}

const versionOf = (file, pattern) => {
  const match = fs.readFileSync(file, "utf8").match(pattern);
  if (!match) throw new Error(`No version header in ${file}`);
  return match[1];
};
const cssVersion = versionOf(cssSource, /^\/\* Gwella base CSS · version (\S+) \*\//);
const jsVersion = versionOf(jsSource, /^\/\/ Gwella base JS · version (\S+)/);
if (cssVersion !== jsVersion) {
  console.error(`Version mismatch: CSS is ${cssVersion}, JS is ${jsVersion}.`);
  process.exit(1);
}

fs.copyFileSync(cssSource, path.join(root, "assets/template/template.css"));
fs.copyFileSync(jsSource, path.join(root, "assets/template/template.js"));

const pages = ["pages", "library"].flatMap((dir) =>
  fs.readdirSync(path.join(root, dir)).map((f) => path.join(dir, f)),
);
for (const rel of [...pages, "index.html"]) {
  const file = path.join(root, rel);
  const html = fs.readFileSync(file, "utf8");
  const next = html
    .replace(/data-base-version="[^"]*"/g, `data-base-version="${cssVersion}"`)
    .replace(/(<span data-template-version>)[^<]*/g, `$1${cssVersion}`);
  if (next !== html) fs.writeFileSync(file, next);
}
console.log(`Synced base template version ${cssVersion}.`);
