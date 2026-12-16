// Stamps the shared shell files (shell/*.html) into every page between matching markers:
//   <!-- shell:header --> ... <!-- /shell:header -->        uses shell/header.html
//   <!-- shell:library-header --> ... <!-- /shell:library-header -->
// A shell file can include shell/theme-switcher.html with {{theme-switcher}}.
// Everything below the header stays in each page, so pages remain standalone HTML.
//
//   node scripts/build.mjs           rewrite pages
//   node scripts/build.mjs --check   exit 1 if any page is out of date (used in CI)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const PAGE_DIRS = ["pages", "library"];

const readShell = (name) => fs.readFileSync(path.join(root, "shell", `${name}.html`), "utf8").trim();
const shellContent = (name) =>
  readShell(name).replace(/\{\{([\w-]+)\}\}/g, (_, include) => readShell(include));

const marker = /<!-- shell:([\w-]+) -->[\s\S]*?<!-- \/shell:\1 -->/g;

let stale = 0;
for (const dir of PAGE_DIRS) {
  for (const name of fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".html"))) {
    const file = path.join(root, dir, name);
    const html = fs.readFileSync(file, "utf8");
    // Copies of existing pages have no markers and keep their own header.
    const next = html.replace(
      marker,
      (_, shell) => `<!-- shell:${shell} -->\n${shellContent(shell)}\n<!-- /shell:${shell} -->`,
    );
    if (next === html) continue;
    stale++;
    if (checkOnly) console.error(`out of date: ${dir}/${name}`);
    else fs.writeFileSync(file, next);
  }
}

if (checkOnly && stale) {
  console.error("Run `node scripts/build.mjs` and commit the result.");
  process.exit(1);
}
console.log(checkOnly ? "Shell is up to date." : `Updated ${stale} page(s).`);
