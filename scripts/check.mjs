// Repo checks, run on every pull request.
//
//   node scripts/check.mjs            offline checks
//   node scripts/check.mjs --online   also verify CDN integrity hashes against the live files
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const online = process.argv.includes("--online");
const errors = [];
const fail = (message) => errors.push(message);

const PAGE_DIRS = ["pages", "library"];
const htmlFiles = [
  "index.html",
  ...PAGE_DIRS.flatMap((dir) =>
    fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".html")).map((f) => `${dir}/${f}`),
  ),
];
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const idsIn = (html) => new Set([...html.matchAll(/\sid=["']([^"']+)["']/g)].map((m) => m[1]));

const externalResources = new Map(); // url -> integrity
const referencedFiles = new Set();

for (const rel of htmlFiles) {
  const html = read(rel);
  const dir = path.dirname(rel);

  // Page-level requirements
  if (!/<meta name="robots" content="noindex/.test(html)) fail(`${rel}: missing noindex meta tag`);
  if (!/<link rel="icon"/.test(html)) fail(`${rel}: missing icon link`);
  if (html.includes("assets/template/template.css") && !/<!-- shell:[\w-]*header -->/.test(html)) {
    fail(`${rel}: pages using the base template need a shell header (it carries the theme switcher)`);
  }
  if (/href="#"/.test(html)) fail(`${rel}: bare href="#"; use href="#placeholder" for a placeholder link`);

  // External scripts and stylesheets need integrity hashes
  for (const tag of html.match(/<(?:link|script)\b[^>]*>/g) ?? []) {
    const url = tag.match(/(?:href|src)=["'](https?:\/\/[^"']+)["']/)?.[1];
    if (!url) continue;
    const integrity = tag.match(/integrity=["']([^"']+)["']/)?.[1];
    if (!integrity) fail(`${rel}: ${url} has no integrity attribute`);
    else externalResources.set(url, integrity);
  }

  // Local links, assets and fragments
  const ids = idsIn(html);
  for (const [, , ref] of html.matchAll(/\b(href|src)=["']([^"']*)["']/g).map((m) => m)) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref) || ref === "") continue;
    const [target, fragment] = ref.split("#");
    if (!target) {
      if (fragment && fragment !== "placeholder" && !ids.has(fragment)) fail(`${rel}: #${fragment} does not exist on this page`);
      continue;
    }
    const resolved = path.normalize(path.join(dir, target));
    referencedFiles.add(resolved);
    if (!fs.existsSync(path.join(root, resolved))) {
      fail(`${rel}: ${ref} points to a missing file`);
    } else if (fragment && fragment !== "placeholder" && resolved.endsWith(".html") && !idsIn(read(resolved)).has(fragment)) {
      fail(`${rel}: ${ref} points to a missing id`);
    }
  }
}

// Every page and the library are linked from the gallery, every placeholder image is used
const gallery = read("index.html");
for (const rel of htmlFiles.filter((f) => f !== "index.html")) {
  if (!gallery.includes(`href="${rel}"`)) fail(`index.html does not link to ${rel}`);
}
for (const name of fs.readdirSync(path.join(root, "assets/placeholders"))) {
  const variants = [name, name.replace(/-gwella\.svg$/, "-ytydysgu.svg"), name.replace(/-ytydysgu\.svg$/, "-gwella.svg")];
  if (!variants.some((variant) => referencedFiles.has(`assets/placeholders/${variant}`))) {
    fail(`assets/placeholders/${name} is not used by any page`);
  }
}

// One base-template version everywhere
const versions = new Map([
  ["template.css header", read("assets/template/template.css").match(/^\/\* Gwella base CSS · version (\S+) \*\//)?.[1]],
  ["template.js header", read("assets/template/template.js").match(/^\/\/ Gwella base JS · version (\S+)/)?.[1]],
]);
for (const rel of htmlFiles) {
  const html = read(rel);
  for (const m of html.matchAll(/data-base-version="([^"]*)"/g)) versions.set(`${rel} data-base-version`, m[1]);
  for (const m of html.matchAll(/<span data-template-version>([^<]*)/g)) versions.set(`${rel} data-template-version`, m[1]);
}
const distinct = new Set(versions.values());
if (distinct.size !== 1) {
  fail(`base template version differs: ${[...versions].map(([k, v]) => `${k}=${v}`).join(", ")}`);
}

// Optional: compare integrity hashes with what the CDNs serve today
if (online) {
  for (const [url, integrity] of externalResources) {
    const [algorithm, expected] = integrity.split("-");
    const response = await fetch(url);
    if (!response.ok) {
      fail(`${url}: HTTP ${response.status}`);
      continue;
    }
    const actual = crypto.createHash(algorithm).update(Buffer.from(await response.arrayBuffer())).digest("base64");
    if (actual !== expected) fail(`${url}: integrity mismatch (live file is ${algorithm}-${actual})`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(`OK: ${htmlFiles.length} pages checked${online ? `, ${externalResources.size} CDN hashes verified` : ""}.`);
