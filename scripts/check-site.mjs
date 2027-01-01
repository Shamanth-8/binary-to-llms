#!/usr/bin/env node
/*
 * Check the built site/ folder (run after `npm run build`):
 *
 *   node scripts/check-site.mjs     (or: npm run check)
 *
 * - every internal link and asset points to a file that exists in site/
 * - every #anchor points to an id on the target page
 * - links into this repository on GitHub point to files that exist
 * - every book and floor in scripts/library.json has its page
 * - library.json, search-index.json and sitemap.xml are valid and complete
 * - each page has a title, one <h1>, a language and no duplicate ids
 * - every relative link in the Markdown (README.md, content/, code/, docs/)
 *   points to a file or folder that exists in the repository
 *
 * Exits with 1 if anything is wrong. Standard library only.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "site");
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const REPO = (PKG.library && PKG.library.repo) || "Shamanth-8/binary-to-llms";
const BRANCH = (PKG.library && PKG.library.branch) || "main";
const GH_PREFIXES = [`https://github.com/${REPO}/blob/${BRANCH}/`, `https://github.com/${REPO}/tree/${BRANCH}/`];

const errors = [];
const err = (m) => errors.push(m);

if (!fs.existsSync(SITE)) { console.error("site/ does not exist: run npm run build first"); process.exit(1); }

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const files = walk(SITE).map((f) => path.relative(SITE, f).split(path.sep).join("/")).sort();
const fileSet = new Set(files);
const htmlFiles = files.filter((f) => f.endsWith(".html"));

const unescape = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

// Ids on every page, for anchor checks.
const idsByFile = new Map();
const contents = new Map();
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(SITE, f), "utf8");
  contents.set(f, html);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => unescape(m[1]));
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) err(`${f}: duplicate id "${id}"`);
    seen.add(id);
  }
  idsByFile.set(f, seen);
}

function resolveLink(fromFile, href) {
  if (href.startsWith("/")) return href.slice(1);
  const base = path.posix.dirname(fromFile);
  const joined = path.posix.normalize(path.posix.join(base, href));
  return joined.startsWith("..") ? null : joined;
}

let internal = 0, anchors = 0, external = 0, github = 0;

function checkTarget(fromFile, rawHref, what) {
  const href = unescape(rawHref);
  if (!href || href.startsWith("data:") || href.startsWith("mailto:") || href.startsWith("javascript:")) return;
  if (/^https?:\/\//i.test(href)) {
    external++;
    const gh = GH_PREFIXES.find((p) => href.startsWith(p));
    if (gh) {
      github++;
      const rel = decodeURIComponent(href.slice(gh.length).split("#")[0]);
      if (!fs.existsSync(path.join(ROOT, rel))) err(`${fromFile}: GitHub ${what} to a path that doesn't exist in the repository: ${rel}`);
    }
    return;
  }
  const [pathPart, hash] = href.split("#");
  const clean = pathPart.split("?")[0];
  let target = fromFile;
  if (clean) {
    internal++;
    target = resolveLink(fromFile, decodeURI(clean));
    if (target === null) { err(`${fromFile}: ${what} escapes site/: ${href}`); return; }
    if (target === "" || target.endsWith("/")) target += "index.html";
    if (!fileSet.has(target)) { err(`${fromFile}: broken ${what}: ${href}`); return; }
  }
  if (hash !== undefined && hash !== "" && target.endsWith(".html")) {
    anchors++;
    const ids = idsByFile.get(target);
    if (!ids || !ids.has(decodeURIComponent(hash))) err(`${fromFile}: missing anchor #${hash} in ${target}`);
  }
}

for (const f of htmlFiles) {
  const html = contents.get(f);
  // Links and assets (code inside <pre> never contains real attributes, but skip it to be safe).
  const scan = html.replace(/<pre>[\s\S]*?<\/pre>/g, "");
  for (const m of scan.matchAll(/<(a|link|script|img)\b[^>]*?\s(href|src)="([^"]*)"/g)) {
    if (m[1] === "link" && /rel="canonical"/.test(m[0])) continue;
    checkTarget(f, m[3], m[1] === "a" ? "link" : "asset");
  }
  if (!/<html lang="en"/.test(html)) err(`${f}: missing <html lang>`);
  if (!/<title>[^<]+<\/title>/.test(html)) err(`${f}: missing <title>`);
  const h1s = (scan.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) err(`${f}: has ${h1s} <h1> elements (expected 1)`);
  if (/<script\b[^>]*src="https?:/.test(html) || /<link\b[^>]*rel="stylesheet"[^>]*href="https?:/.test(html)) err(`${f}: loads a script or stylesheet from another site`);
}

// The catalogue and generated files.
let lib;
try { lib = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "library.json"), "utf8")); }
catch (e) { err(`scripts/library.json is not valid JSON: ${e.message}`); }

if (lib) {
  for (const b of lib.books) if (!fileSet.has(`books/${b.id}.html`)) err(`missing page for book ${b.id}`);
  for (const fl of lib.floors) if (!fileSet.has(`floors/${fl.key}.html`)) err(`missing page for floor ${fl.key}`);
  if (lib.reference_wing.length && !fileSet.has("floors/reference.html")) err("missing floors/reference.html");
  for (const u of lib.updates || []) if (!fileSet.has(`updates/${u.date}.html`)) err(`missing page for daily note ${u.date}`);
  const extraBooks = files.filter((f) => /^books\/.+\.html$/.test(f) && !lib.books.some((b) => `books/${b.id}.html` === f));
  for (const f of extraBooks) err(`stale book page ${f} (not in library.json)`);
}

// One page per language, field and topic floor, and no page left over from a deleted file.
for (const [dir, out] of [["languages", "languages"], ["fields", "fields"], ["topic-floors", "library"], ["guides", "guides"]]) {
  const want = new Set(fs.readdirSync(path.join(ROOT, "content", dir)).filter((f) => f.endsWith(".md")).map((f) => `${out}/${f.replace(/^\d+-/, "").replace(/\.md$/, ".html")}`));
  for (const f of want) if (!fileSet.has(f)) err(`missing page ${f}`);
  for (const f of files) if (f.startsWith(out + "/") && !want.has(f)) err(`stale page ${f} (no Markdown file in content/${dir})`);
}

for (const f of ["index.html", "fields.html", "assets/hall.js", "floors.html", "start.html", "catalogue.html", "timeline.html", "glossary.html", "404.html", "sitemap.xml", "robots.txt",
  "assets/style.css", "assets/app.js", "assets/favicon.svg", "assets/search-index.json"]) {
  if (!fileSet.has(f)) err(`missing ${f}`);
}

let searchItems = 0;
try {
  const idx = JSON.parse(fs.readFileSync(path.join(SITE, "assets", "search-index.json"), "utf8"));
  searchItems = idx.items.length;
  for (const it of idx.items) {
    if (!it.t || !it.u || !it.k) { err(`search index item without k/t/u: ${JSON.stringify(it)}`); continue; }
    checkTarget("index.html", it.u, "search result");
  }
} catch (e) { err(`assets/search-index.json is not valid JSON: ${e.message}`); }

let sitemapUrls = 0;
if (fileSet.has("sitemap.xml")) {
  const xml = fs.readFileSync(path.join(SITE, "sitemap.xml"), "utf8");
  if (!/^<\?xml version="1.0" encoding="UTF-8"\?>/.test(xml) || !/<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/.test(xml)) err("sitemap.xml has no XML header or urlset");
  // An address may be a clean URL (Vercel builds drop ".html").
  const toFile = (loc) => {
    const p = unescape(loc).replace(/^https?:\/\/[^/]+/, "").replace(/^\//, "") || "index.html";
    return fileSet.has(p) ? p : fileSet.has(p + ".html") ? p + ".html" : p;
  };
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    sitemapUrls++;
    if (!fileSet.has(toFile(m[1]))) err(`sitemap.xml lists a page that doesn't exist: ${m[1]}`);
  }
  const listed = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toFile(m[1])));
  for (const f of htmlFiles) {
    const noindex = /<meta name="robots" content="noindex">/.test(contents.get(f));
    if (!noindex && !listed.has(f)) err(`sitemap.xml is missing ${f}`);
    if (noindex && listed.has(f)) err(`sitemap.xml lists ${f}, which is marked noindex`);
  }
}

// A language or field ticked in the daily queue since 2027 must be a full course: lessons, project and tutor.
const queue = fs.readFileSync(path.join(ROOT, "content/reference/upgrade-progress.md"), "utf8").replace(/\r\n/g, "\n");
const PARTS = /^(Theory|Worked example|Code$|Try it yourself|Common mistakes|Diagram|Research questions|More worked examples|Another program to read|Project for this level)/;
for (const m of queue.matchAll(/^- \[x\] ([a-z0-9-]+) \((.*)\)$/gm)) {
  if (/^\d+$/.test(m[1])) continue;   // a year is a history floor, not a language or field
  if (!(m[2].match(/\d{4}-\d\d-\d\d/g) || []).some((day) => day >= "2027-01-01")) continue;
  const file = ["languages", "fields"].map((d) => `content/${d}/${m[1]}.md`).find((f) => fs.existsSync(path.join(ROOT, f)));
  if (!file) { err(`upgrade-progress.md: no page for "${m[1]}"`); continue; }
  const src = fs.readFileSync(path.join(ROOT, file), "utf8").replace(/\r\n/g, "\n");
  const body = src.replace(/^```[\s\S]*?^```$/gm, "");
  const lacks = [1, 2, 3, 4].filter((n) => {
    const level = body.split(new RegExp(`^### Level ${n}\\b.*$`, "m"))[1] || "";
    return [...level.split(/^#{2,3} /m)[0].matchAll(/^#### (.+)$/gm)].filter((h) => !PARTS.test(h[1])).length < 3;
  }).map((n) => `three lessons in Level ${n}`);
  if (!/^## Project: /m.test(body)) lacks.push("a project");
  if (!/^```tutor$/m.test(src)) lacks.push("a tutor");
  if (lacks.length) err(`${file}: ticked as done but lacks ${lacks.join(", ")} (see docs/DAILY-PLAN.md)`);
}

// Relative links inside the Markdown sources (outside fenced and inline code).
let mdFiles = 0, mdLinks = 0;
const repoWalk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  if (d.name.startsWith(".") || d.name === "node_modules") return [];
  const full = path.join(dir, d.name);
  return d.isDirectory() ? repoWalk(full) : [full];
});
const mdSources = ["README.md", "CHANGELOG.md"].map((f) => path.join(ROOT, f)).filter((f) => fs.existsSync(f));
for (const top of ["content", "code", "docs"]) if (fs.existsSync(path.join(ROOT, top))) mdSources.push(...repoWalk(path.join(ROOT, top)));
for (const full of mdSources.filter((f) => f.endsWith(".md")).sort()) {
  mdFiles++;
  const rel = path.relative(ROOT, full).split(path.sep).join("/");
  let fence = null;
  for (const line of fs.readFileSync(full, "utf8").split("\n")) {
    const fm = line.match(/^\s*(```|~~~)/);
    if (fm) { if (!fence) fence = fm[1]; else if (line.trim().startsWith(fence)) fence = null; continue; }
    if (fence) continue;
    const plain = line.replace(/`[^`]*`/g, "``");
    for (const m of plain.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const href = m[1];
      if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("#")) continue;
      const target = decodeURI(href.split("#")[0].split("?")[0]);
      if (!target) continue;
      mdLinks++;
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(rel), target));
      if (resolved.startsWith("..") || !fs.existsSync(path.join(ROOT, resolved))) err(`${rel}: broken Markdown link: ${href}`);
    }
  }
}

const summary = `${htmlFiles.length} pages, ${files.length} files · ${internal} internal links, ${anchors} anchors, ${external} external links (${github} into the repository) · ${searchItems} search entries · ${sitemapUrls} sitemap URLs · ${mdLinks} Markdown links in ${mdFiles} files`;
if (errors.length) {
  console.error(`site check FAILED (${errors.length} problems)\n${summary}`);
  for (const e of errors.slice(0, 200)) console.error("  " + e);
  if (errors.length > 200) console.error(`  ... and ${errors.length - 200} more`);
  process.exit(1);
}
console.log(`site check passed: ${summary}`);
