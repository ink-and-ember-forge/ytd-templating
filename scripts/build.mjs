// Stamps shell/header.html into every page between the shell markers.
// Everything below the header stays in each page, so pages remain standalone HTML.
//
//   node scripts/build.mjs           rewrite pages
//   node scripts/build.mjs --check   exit 1 if any page is out of date (used in CI)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const header = fs.readFileSync(path.join(root, "shell/header.html"), "utf8").trim();
const block = /<!-- shell:header -->[\s\S]*?<!-- \/shell:header -->/;
const stamped = `<!-- shell:header -->\n${header}\n<!-- /shell:header -->`;

let stale = 0;
for (const name of fs.readdirSync(path.join(root, "pages")).filter((f) => f.endsWith(".html"))) {
  const file = path.join(root, "pages", name);
  const html = fs.readFileSync(file, "utf8");
  if (!block.test(html)) continue; // copies of existing pages keep their own header
  const next = html.replace(block, () => stamped);
  if (next === html) continue;
  stale++;
  if (checkOnly) console.error(`out of date: pages/${name}`);
  else fs.writeFileSync(file, next);
}

if (checkOnly && stale) {
  console.error("Run `node scripts/build.mjs` and commit the result.");
  process.exit(1);
}
console.log(checkOnly ? "Shell header is up to date." : `Updated ${stale} page(s).`);
