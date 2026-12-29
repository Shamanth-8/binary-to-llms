#!/usr/bin/env node
/*
 * Build the library website: Markdown in, plain HTML out.
 *
 *   node scripts/build.mjs        (or: npm run build)
 *
 * 1. Refresh the catalogue: runs `python3 library/build_library.py` when
 *    Python 3 is available, otherwise uses the committed library/library.json.
 * 2. Renders every page into site/ as ready-made HTML: the lobby, one page per
 *    floor (year), one page per book, the timeline, the glossary, the daily
 *    notes, a 404 page, sitemap.xml, robots.txt and a search index.
 * 3. Copies the theme (theme/style.css, theme/app.js, theme/favicon.svg).
 *
 * The output is deterministic: the same Markdown always gives byte-for-byte
 * the same site/, files are only rewritten when they change, and pages that
 * no longer exist are removed. No dates or random values come from the build
 * machine, so daily diffs stay small.
 *
 * Site address (used only for sitemap.xml and canonical links), first found:
 *   SITE_URL env var, Vercel's VERCEL_PROJECT_PRODUCTION_URL, Amplify's
 *   AWS_BRANCH + AWS_APP_ID, then "library.siteUrl" in package.json.
 */

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import hljs from "highlight.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "site");
const THEME = path.join(ROOT, "theme");
const CATALOGUE = path.join(ROOT, "library", "library.json");
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const CONF = PKG.library || {};
const REPO = CONF.repo || "Shamanth-8/binary-to-llms";
const BRANCH = CONF.branch || "main";
const GITHUB = `https://github.com/${REPO}`;
const SITE_NAME = "Binary to LLMs";
const SITE_TAGLINE = "the computing library";
const QUIET = process.argv.includes("--quiet");

const log = (...a) => { if (!QUIET) console.log(...a); };
const warnings = [];
const warn = (msg) => warnings.push(msg);

// ---------------------------------------------------------------- catalogue

function refreshCatalogue() {
  if (process.env.SKIP_CATALOGUE === "1") return "skipped (SKIP_CATALOGUE=1)";
  const r = spawnSync("python3", [path.join("library", "build_library.py"), "--quiet"], { cwd: ROOT, encoding: "utf8" });
  if (r.error) return "python3 not found, using the committed library.json";
  if (r.status !== 0) {
    if (!fs.existsSync(CATALOGUE)) {
      console.error(r.stderr || r.stdout);
      throw new Error("build_library.py failed and there is no library.json to fall back on");
    }
    return "build_library.py failed, using the committed library.json:\n" + (r.stderr || r.stdout).trim();
  }
  return "rebuilt with python3 library/build_library.py";
}

function siteUrl() {
  const env = process.env;
  let u = env.SITE_URL || "";
  if (!u && env.VERCEL_PROJECT_PRODUCTION_URL) u = "https://" + env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!u && env.AWS_APP_ID && env.AWS_BRANCH) u = `https://${env.AWS_BRANCH}.${env.AWS_APP_ID}.amplifyapp.com`;
  if (!u) u = CONF.siteUrl || "";
  return u.replace(/\/+$/, "");
}

// ------------------------------------------------------------------ helpers

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/\r\n/g, "\n");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const isDir = (rel) => { try { return fs.statSync(path.join(ROOT, rel)).isDirectory(); } catch { return false; } };

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function unescapeHtml(s) {
  return String(s).replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (m, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#x27": "'", nbsp: " " }[e]));
}

const stripTags = (html) => unescapeHtml(String(html).replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

function stripMd(text) {
  return String(text)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(?<![\w*])\*([^*]+)\*(?!\w)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** GitHub-style heading slug, so anchors written for GitHub keep working. */
function slugify(text) {
  return String(text).trim().toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

function posixNormalize(p) {
  const out = [];
  for (const seg of p.split("/")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") { if (!out.length) return null; out.pop(); } else out.push(seg);
  }
  return out.join("/");
}

function resolveRepoPath(fromRel, target) {
  const dir = fromRel.includes("/") ? fromRel.slice(0, fromRel.lastIndexOf("/") + 1) : "";
  return posixNormalize(dir + target);
}

function truncate(text, n) {
  if (text.length <= n) return text;
  const cut = text.slice(0, n);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (stop > n * 0.55) return cut.slice(0, stop + 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;
const ghBlob = (p) => `${GITHUB}/blob/${BRANCH}/${p.split("/").map(encodeURIComponent).join("/")}`;
const ghTree = (p) => `${GITHUB}/tree/${BRANCH}/${p.split("/").map(encodeURIComponent).join("/")}`;
const hash8 = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);

// ----------------------------------------------------------------- the data

const catalogueStatus = refreshCatalogue();
const lib = JSON.parse(fs.readFileSync(CATALOGUE, "utf8"));
const SITE_URL = siteUrl();
// Vercel serves /books/M5.html as /books/M5 (cleanUrls in vercel.json), so its sitemap and canonical links drop ".html".
const CLEAN_URLS = process.env.VERCEL === "1";
const publicPath = (out) => (out === "index.html" ? "" : CLEAN_URLS ? out.replace(/\.html$/, "") : out);

const books = new Map(lib.books.map((b) => [b.id, b]));
const bookByPath = new Map(lib.books.map((b) => [b.path, b]));
const floors = new Map(lib.floors.map((f) => [f.key, f]));
const floorOrder = lib.floors.map((f) => f.key); // basement, 1936 ... last
const eras = new Map(lib.eras.map((e) => [e.n, e]));
const partName = (p) => (lib.parts[p] || {}).name || p;
const partOrder = Object.keys(lib.parts).sort((a, b) => lib.parts[a].order - lib.parts[b].order);

// Pages generated from non-book Markdown files: repo path -> site path.
const DOC_PAGES = {
  "README.md": "contents.html",
  "timeline.md": "timeline.html",
  "glossary.md": "glossary.html",
  "TOPICS.md": "topics.html",
  "CHANGELOG.md": "changelog.html",
  "updates/README.md": "updates.html",
};
for (const u of lib.updates || []) DOC_PAGES[u.path] = `updates/${u.date}.html`;

const bookUrl = (id) => `books/${id}.html`;
const floorUrl = (key) => `floors/${key}.html`;

function floorLabel(key) {
  if (key === "basement") return "Basement";
  if (key === "reference") return "Reference wing";
  return `Floor ${key}`;
}
function floorShort(key) {
  if (key === "basement") return "B";
  if (key === "reference") return "R";
  return key;
}

// Same rule as build_library.py: the floor a timeline date label lives on.
function parseYear(label) {
  const text = stripMd(label).toLowerCase();
  const m = text.match(/\b(1[0-9]{3}|20[0-9]{2})(s)?\b/);
  if (!m) return null;
  let year = Number(m[1]);
  if (m[2]) {
    const before = text.slice(0, m.index);
    if (/\blate\s*$/.test(before)) year += 7;
    else if (/\bmid(?:dle)?[\s-]*$/.test(before)) year += 4;
  }
  return year;
}
const yearToFloor = (y) => (y < lib.first_year ? "basement" : floors.has(String(y)) ? String(y) : null);

// Latest dated entry: from updates/ notes and the CHANGELOG.
function latestNews() {
  const out = [];
  if (exists("CHANGELOG.md")) {
    for (const line of read("CHANGELOG.md").split("\n")) {
      const m = line.match(/^\s*[-*]\s+(\d{4}-\d{2}-\d{2}):\s*(.+)$/);
      if (m) out.push({ date: m[1], text: stripMd(m[2]), url: "changelog.html", kind: "Changelog" });
    }
  }
  for (const u of lib.updates || []) {
    // The note's title plus its first paragraph.
    const para = (exists(u.path) ? read(u.path) : "").split(/\n\s*\n/).map((x) => x.trim())
      .find((x) => x && !x.startsWith("#") && !x.startsWith("|") && !x.startsWith("```")) || "";
    out.push({ date: u.date, text: [u.title, stripMd(para.replace(/^[-*]\s+/, ""))].filter(Boolean).join(": "), url: `updates/${u.date}.html`, kind: "Daily note" });
  }
  out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.kind === "Daily note" ? -1 : 1));
  return out;
}
const NEWS = latestNews();
const LAST_UPDATED = NEWS.length ? NEWS[0].date : "";

function prettyDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

// ------------------------------------------------------------ Markdown setup

/*
 * One render context per document: where the Markdown file lives (to resolve
 * its relative links), how deep the output page is (for relative URLs), and the
 * headings found (for the table of contents and anchor checks).
 */
let ctx = null;

const LANG_ALIAS = {
  asm: "x86asm", nasm: "x86asm", sh: "bash", shell: "bash", zsh: "bash", console: "bash",
  js: "javascript", ts: "typescript", py: "python", "c++": "cpp", cuda: "cpp", cu: "cpp",
  make: "makefile", toml: "ini", yml: "yaml", md: "markdown", text: "plaintext", txt: "plaintext",
  gdscript: "python", html: "xml", kt: "kotlin",
};
const LANG_LABEL = {
  x86asm: "Assembly", bash: "Terminal", javascript: "JavaScript", typescript: "TypeScript", python: "Python",
  cpp: "C++", c: "C", go: "Go", rust: "Rust", java: "Java", sql: "SQL", json: "JSON", xml: "HTML",
  yaml: "YAML", dockerfile: "Dockerfile", glsl: "GLSL", kotlin: "Kotlin", dart: "Dart", css: "CSS",
  makefile: "Makefile", ini: "TOML", markdown: "Markdown", plaintext: "Text",
};

// Raw HTML allowed inside Markdown (everything else is shown as text).
const ALLOWED_TAGS = new Set(["details", "summary", "br", "kbd", "sub", "sup", "b", "i", "em", "strong", "code", "mark", "small"]);
function safeHtml(html) {
  const tags = [...html.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/g)];
  const ok = tags.every((t) => ALLOWED_TAGS.has(t[1].toLowerCase()) && !/\S/.test(t[2].replace(/\/$/, "")));
  return ok ? html : esc(html);
}

/** Turn a link written for GitHub into the right address on the site. */
function rewriteHref(href) {
  if (!href) return { href: "#" };
  if (href.startsWith("site:")) return { href: ctx.root + href.slice(5) };
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return { href, external: /^https?:/i.test(href) };
  if (href.startsWith("#")) return { href };
  const [beforeHash, ...rest] = href.split("#");
  const hash = rest.length ? "#" + rest.join("#") : "";
  const target = beforeHash.split("?")[0];
  let p = resolveRepoPath(ctx.source, decodeURI(target));
  if (p === null) { warn(`${ctx.source}: link outside the repository: ${href}`); return { href: GITHUB }; }
  const trailing = target.endsWith("/");
  p = p.replace(/\/$/, "");
  const book = bookByPath.get(p);
  if (book) return { href: ctx.root + bookUrl(book.id) + hash };
  if (DOC_PAGES[p]) return { href: ctx.root + DOC_PAGES[p] + hash };
  if (p === "updates") return { href: ctx.root + "updates.html" + hash };
  if (p === "" || p === "index.html") return { href: ctx.root + "index.html" };
  if (!exists(p)) warn(`${ctx.source}: link to a missing file: ${href}`);
  if (/(^|\/)README\.md$/i.test(p) && p.startsWith("code/")) return { href: ghTree(p.replace(/\/?README\.md$/i, "")) + hash, external: true, code: true };
  if (trailing || isDir(p)) return { href: ghTree(p) + hash, external: true, code: p.startsWith("code") };
  return { href: ghBlob(p) + hash, external: true, code: p.startsWith("code") };
}

const marked = new Marked({ gfm: true });
marked.use({
  renderer: {
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      const text = stripTags(inner);
      let id = slugify(text) || "section";
      const n = ctx.slugs.get(id) || 0;
      ctx.slugs.set(id, n + 1);
      if (n) id = `${id}-${n}`;
      ctx.headings.push({ depth, text, id });
      const anchor = depth > 1 ? `<a class="h-anchor" href="#${id}" aria-label="Link to this section">#</a>` : "";
      return `<h${depth} id="${id}">${inner}${anchor}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const inner = this.parser.parseInline(tokens);
      const r = rewriteHref(href);
      const cls = [r.external ? "ext" : "", r.code ? "code-link" : ""].filter(Boolean).join(" ");
      return `<a href="${esc(r.href)}"${title ? ` title="${esc(title)}"` : ""}${cls ? ` class="${cls}"` : ""}${r.external ? ' rel="noopener"' : ""}>${inner}</a>`;
    },
    image({ href, title, text }) {
      const r = rewriteHref(href);
      let src = r.href;
      // Images inside the repository are served from GitHub's raw host.
      if (src.startsWith(GITHUB + "/blob/")) src = src.replace(GITHUB + "/blob/", `https://raw.githubusercontent.com/${REPO}/`);
      return `<img src="${esc(src)}" alt="${esc(text)}"${title ? ` title="${esc(title)}"` : ""} loading="lazy">`;
    },
    code({ text, lang }) {
      const raw = (lang || "").trim().split(/\s+/)[0].toLowerCase();
      const name = LANG_ALIAS[raw] || raw;
      let body;
      if (name && name !== "plaintext" && hljs.getLanguage(name)) {
        body = hljs.highlight(text, { language: name, ignoreIllegals: true }).value;
      } else body = esc(text);
      const label = LANG_LABEL[name] || (raw ? raw.toUpperCase() : "");
      const cls = name ? ` class="hljs language-${esc(name)}"` : ' class="hljs"';
      return `<div class="code-block"${label ? ` data-lang="${esc(label)}"` : ""}><pre><code${cls}>${body}</code></pre></div>\n`;
    },
    html({ text }) {
      return safeHtml(text);
    },
    table(token) {
      let header = "";
      for (const cell of token.header) header += this.tablecell(cell);
      let body = "";
      for (const row of token.rows) {
        let cells = "";
        for (const cell of row) cells += this.tablecell(cell);
        body += `<tr>${cells}</tr>\n`;
      }
      return `<div class="table-wrap" tabindex="0"><table>\n<thead><tr>${header}</tr></thead>\n${body ? `<tbody>${body}</tbody>` : ""}</table></div>\n`;
    },
  },
});

function render(md, source, root) {
  ctx = { source, root, slugs: new Map(), headings: [] };
  let html = marked.parse(md);
  // "Check yourself" answers written as *(Answer: ...)* fold away until clicked.
  html = html.replace(/<em>\(Answer:\s*([\s\S]*?)\)<\/em>/g,
    '<details class="answer"><summary>Show answer</summary><span>$1</span></details>');
  html = html.replace(/<details>\s*<summary>/g, '<details class="answer"><summary>');
  // Callouts: a blockquote that starts with a bold label.
  html = html.replace(/<blockquote>\s*<p><strong>([^<]{2,40}?)([:.]?)<\/strong>/g, (m, label, punct) => {
    const l = label.toLowerCase();
    const kind = /real[- ]?life|real[- ]?world|everyday|example/.test(l) ? "example"
      : /warning|careful|danger|important|caution/.test(l) ? "warn"
        : /tip|rule of thumb|remember|note/.test(l) ? "tip" : "note";
    return `<blockquote class="callout callout-${kind}"><p><strong>${label}${punct}</strong>`;
  });
  const result = { html, headings: ctx.headings, links: [] };
  ctx = null;
  return result;
}

function renderInline(md, source, root) {
  ctx = { source, root, slugs: new Map(), headings: [] };
  const html = marked.parseInline(md);
  ctx = null;
  return html;
}

// ------------------------------------------------------------ book analysis

const LEARN_RE = /^##\s+(What you'?ll (?:learn|be able to [^\n]*|build[^\n]*|get[^\n]*))\s*$/i;
const EXAMPLE_HEADING_RE = /\b(real[- ]?life|real[- ]?world|everyday example|worked example|in real life|a real example)\b/i;

/** Split a lesson into its parts: title, meta line, "what you'll learn" list and body. */
function splitBook(md) {
  const lines = md.split("\n");
  let i = lines.findIndex((l) => l.startsWith("# "));
  const title = i >= 0 ? lines[i] : "";
  const body = lines.slice(i + 1);
  // Meta line: the first bold-led line right under the title.
  let meta = "";
  for (let j = 0; j < Math.min(body.length, 10); j++) {
    if (body[j].startsWith("#")) break;
    if (body[j].startsWith("**")) { meta = body[j].trim(); body.splice(j, 1); break; }
  }
  // "What you'll learn" section.
  let learnTitle = "", learn = [];
  const s = body.findIndex((l) => LEARN_RE.test(l));
  if (s >= 0) {
    learnTitle = body[s].replace(/^##\s+/, "").trim();
    let e = s + 1;
    while (e < body.length && !/^##\s/.test(body[e]) && body[e].trim() !== "---") e++;
    const section = body.slice(s + 1, e);
    learn = section.filter((l) => /^\s*[-*]\s+/.test(l)).map((l) => l.replace(/^\s*[-*]\s+/, "").trim());
    if (body[e] && body[e].trim() === "---") e++;
    body.splice(s, e - s);
  }
  return { title, meta, learnTitle, learn, body: body.join("\n").replace(/^\s+/, "") };
}

/** Text of a paragraph, plus the list right after it when the paragraph ends with a colon. */
function excerptFrom(htmlAfterPara, paraInner) {
  let text = stripTags(paraInner);
  if (text.length < 80) {
    // A very short opener ("Think of a kitchen."): add the paragraph that follows.
    const next = htmlAfterPara.match(/^\s*<p>([\s\S]*?)<\/p>([\s\S]*)/);
    if (next) { text += " " + stripTags(next[1]); htmlAfterPara = next[2]; }
  }
  if (/:$/.test(text) || text.length < 80) {
    const list = htmlAfterPara.match(/^\s*<(ul|ol)>([\s\S]*?)<\/\1>/);
    if (list) {
      const items = [...list[2].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => stripTags(m[1]).replace(/[.;]$/, ""));
      if (items.length) text += " " + items.join("; ") + ".";
    }
  }
  return truncate(text, 340);
}

function exampleTitle(heading) {
  return heading.replace(/^\d+\.\s*/, "").replace(/^(an?\s+)?(worked|real[- ]life|everyday)\s+example:?\s*/i, "").replace(/,?\s*with a worked example$/i, "").trim();
}

/** Find a real-life example the lesson already contains (never invented). */
function findExample(html, headings) {
  // 1. A section whose heading says it is an example from real life.
  for (const h of headings) {
    if (h.depth >= 2 && EXAMPLE_HEADING_RE.test(h.text)) {
      const after = (html.split(`id="${h.id}"`)[1] || "").split(/<h[12] /)[0];
      // Prefer a paragraph labelled "Worked example." inside the section.
      const labelled = after.match(/<p><strong>(?:Worked|Real[- ]life|Everyday) example[.:]?<\/strong>\s*([\s\S]*?)<\/p>([\s\S]*)/i);
      const p = labelled || after.match(/<p>([\s\S]*?)<\/p>([\s\S]*)/);
      if (p) return { title: exampleTitle(h.text), text: excerptFrom(p[2], p[1]), anchor: h.id };
    }
  }
  // 2. A callout or paragraph labelled as one, or an everyday picture ("Imagine…", "Think of…").
  const patterns = [
    /<blockquote class="callout callout-example">\s*<p>([\s\S]*?)<\/p>/,
    /<p><strong>(?:Real[- ]life example|Worked example|Everyday example|Example from real life)[.:]?<\/strong>([\s\S]*?)<\/p>/i,
    /<p>((?:Imagine|Picture|Think of|Think about) [\s\S]*?)<\/p>/,
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (!m) continue;
    // Give the paragraph an id so the callout can link to it.
    const id = "real-life-example";
    const tagged = m[0].replace(/^<(p|blockquote)/, `<$1 id="${id}"`);
    const rest = html.slice(html.indexOf(m[0]) + m[0].length);
    const text = excerptFrom(rest, m[1].replace(/^<strong>Real[- ]life example:?<\/strong>:?\s*/i, ""));
    return { title: "", text, anchor: id, replace: [m[0], tagged] };
  }
  return null;
}

// ------------------------------------------------------------------ layout

const CSS = fs.readFileSync(path.join(THEME, "style.css"), "utf8");
const JS = fs.readFileSync(path.join(THEME, "app.js"), "utf8");
const FAVICON = fs.readFileSync(path.join(THEME, "favicon.svg"), "utf8");
const V_CSS = hash8(CSS), V_JS = hash8(JS);

const THEME_BOOT = `(function(){try{var t=localStorage.getItem("b2l:theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

function layout({ out, root, title, description, main, bodyClass = "", data = {}, wide = false, noindex = false }) {
  const canonical = SITE_URL ? `${SITE_URL}/${publicPath(out)}` : "";
  const attrs = Object.entries(data).filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => ` data-${k}="${esc(v)}"`).join("");
  const nav = [
    ["index.html", "Lobby"], ["start.html", "Start here"], ["timeline.html", "Timeline"],
    ["catalogue.html", "All books"], ["glossary.html", "Glossary"],
  ].map(([u, t]) => `<a href="${root}${u}"${out === u ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  return `<!doctype html>
<html lang="en" data-root="${root}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">\n` : ""}${noindex ? '<meta name="robots" content="noindex">\n' : ""}<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f3e9d6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#120e0b" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/style.css?v=${V_CSS}">
<script>${THEME_BOOT}</script>
<script defer src="${root}assets/app.js?v=${V_JS}"></script>
</head>
<body class="${esc(bodyClass)}"${attrs}>
<a class="skip-link" href="#main">Skip to the content</a>
<div class="read-progress" aria-hidden="true"><span></span></div>
<header class="topbar">
  <a class="brand" href="${root}index.html" aria-label="${SITE_NAME}: back to the lobby">
    <span class="brand-mark" aria-hidden="true">01</span>
    <span class="brand-text"><strong>${SITE_NAME}</strong><span>${SITE_TAGLINE}</span></span>
  </a>
  <nav class="topnav" aria-label="Main">${nav}</nav>
  <div class="search" role="search">
    <label class="visually-hidden" for="search-input">Search books, words and years</label>
    <input id="search-input" type="search" autocomplete="off" spellcheck="false" placeholder="Search the library  ( / )"
      role="combobox" aria-expanded="false" aria-controls="search-results" aria-autocomplete="list">
    <div id="search-results" class="search-results" role="listbox" aria-label="Search results" hidden></div>
  </div>
  <div class="top-actions">
    <button class="icon-btn" type="button" id="theme-toggle" aria-label="Switch between light and dark" title="Light / dark (t)"><span aria-hidden="true">◐</span></button>
    <button class="icon-btn" type="button" id="help-toggle" aria-label="Help and keyboard shortcuts" title="Help (?)"><span aria-hidden="true">?</span></button>
  </div>
</header>
<main id="main" class="main${wide ? " is-wide" : ""}" tabindex="-1">
${main}
</main>
<footer class="footer">
  <p><strong>${SITE_NAME}</strong> is free and open (MIT licence). Every page is built from Markdown files in
  <a class="ext" rel="noopener" href="${GITHUB}">the GitHub repository</a>, updated daily (see the <a href="${root}changelog.html">changelog</a>).</p>
  <p class="footer-links"><a href="${root}contents.html">Table of contents</a> · <a href="${root}topics.html">Books still to write</a> · <a href="${root}changelog.html">Changelog</a> · <a href="${root}updates.html">Daily notes</a></p>
</footer>
<dialog class="help" id="help-dialog" aria-labelledby="help-title">
  <form method="dialog">
    <h2 id="help-title">How the library works</h2>
    <p>Every year of computing history is a <strong>floor</strong>. What happened that year is written on brass <strong>plaques</strong>,
    and the <strong>books</strong> that explain those ideas stand on the floor's shelves. Use the <strong>lift</strong> to move between years.
    Years where nothing has been written yet are <em>landings</em>.</p>
    <p>New to computers? Open <a href="${root}start.html">Start here</a> and read the books in that order. Tick <em>Mark as read</em> as you go:
    your marks stay in this browser only.</p>
    <h3>Keyboard</h3>
    <dl class="keys">
      <div><dt><kbd>/</kbd></dt><dd>Search</dd></div>
      <div><dt><kbd>]</kbd> or <kbd>k</kbd></dt><dd>Lift up: a later year</dd></div>
      <div><dt><kbd>[</kbd> or <kbd>j</kbd></dt><dd>Lift down: an earlier year</dd></div>
      <div><dt><kbd>n</kbd> / <kbd>p</kbd></dt><dd>Next / previous book</dd></div>
      <div><dt><kbd>m</kbd></dt><dd>Mark this book as read</dd></div>
      <div><dt><kbd>g</kbd> / <kbd>s</kbd></dt><dd>Lobby / Start here</dd></div>
      <div><dt><kbd>t</kbd></dt><dd>Light or dark</dd></div>
    </dl>
    <button class="btn btn-accent" value="close">Got it</button>
  </form>
</dialog>
</body>
</html>
`;
}

// Small building blocks ------------------------------------------------------

function bookCard(b, root, { step = 0, tag = "", compact = false } = {}) {
  const meta = [b.reading_short || `${b.minutes} min`, partName(b.part)].filter(Boolean).join(" · ");
  return `<li class="shelf-item"><a class="book part-${b.part}${compact ? " is-compact" : ""}" href="${root}${bookUrl(b.id)}" data-book="${b.id}">
<span class="book-spine" aria-hidden="true"><span>${b.id}</span></span>
<span class="book-body"><span class="book-top"><span class="book-id">${b.id}</span>${step ? `<span class="book-step">Step ${step}</span>` : ""}${tag ? `<span class="book-tag">${esc(tag)}</span>` : ""}</span>
<span class="book-title">${esc(b.title)}</span>
<span class="book-meta">${esc(meta)}</span><span class="book-read" aria-hidden="true">✓ Read</span></span></a></li>`;
}

function shelf(ids, root, opts = {}) {
  const items = ids.filter((id) => books.has(id)).map((id, i) =>
    bookCard(books.get(id), root, { step: opts.numbered ? i + 1 : 0, tag: opts.newIds && opts.newIds.includes(id) ? "First shelved here" : "" }));
  return `<ul class="shelf${opts.className ? " " + opts.className : ""}" role="list">${items.join("\n")}</ul>`;
}

function chip(id, root) {
  const b = books.get(id);
  if (!b) return "";
  return `<a class="chip part-${b.part}" href="${root}${bookUrl(id)}" data-book="${id}" title="${esc(b.title)}"><span class="chip-id">${id}</span><span class="chip-title">${esc(b.title)}</span></a>`;
}

function progress(ids, label) {
  if (!ids.length) return "";
  return `<div class="progress" data-books="${ids.join(" ")}"><div class="progress-track" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${ids.length}" aria-valuenow="0"><span class="progress-fill"></span></div><span class="progress-text">0 of ${plural(ids.length, "book")} read</span></div>`;
}

function crumbs(root, items) {
  return `<nav class="crumbs" aria-label="You are here"><ol>${items.map(([t, u], i) =>
    `<li>${u && i < items.length - 1 ? `<a href="${root}${u}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join("")}</ol></nav>`;
}

function eraLabel(e) {
  return `${e.start} to ${e.end >= lib.last_year ? "today" : e.end}`;
}

/** The lift: every floor top to bottom, with era signs and thin landings. */
function liftPanel(root, currentKey) {
  const rows = [];
  let lastEra = null;
  for (let i = floorOrder.length - 1; i >= 0; i--) {
    const key = floorOrder[i];
    const f = floors.get(key);
    if (f.era && f.era !== lastEra) {
      const e = eras.get(f.era);
      rows.push(`<li class="lift-era" aria-hidden="true"><span>${esc(eraLabel(e))}</span></li>`);
      lastEra = f.era;
    }
    if (key === "basement") rows.push(`<li class="lift-era" aria-hidden="true"><span>Below ground</span></li>`);
    const cur = key === currentKey ? ' aria-current="page"' : "";
    const label = f.landing ? `${key}, landing: nothing written yet` : `${floorLabel(key)}: ${plural(f.events.length, "event")}, ${plural(f.books.length, "book")}`;
    rows.push(`<li class="lift-row${f.landing ? " is-landing" : ""}"><a class="lift-stop" href="${root}${floorUrl(key)}"${cur} aria-label="${esc(label)}" title="${esc(label)}"${f.books.length ? ` data-books="${f.books.join(" ")}"` : ""}><span class="lift-num">${floorShort(key)}</span>${f.landing ? "" : `<span class="lift-count">${f.books.length}</span>`}</a></li>`);
  }
  if (lib.reference_wing.length) {
    rows.push(`<li class="lift-era" aria-hidden="true"><span>Side wing</span></li>`);
    rows.push(`<li class="lift-row"><a class="lift-stop" href="${root}${floorUrl("reference")}"${currentKey === "reference" ? ' aria-current="page"' : ""} aria-label="Reference wing: ${plural(lib.reference_wing.length, "book")}" data-books="${lib.reference_wing.join(" ")}"><span class="lift-num">R</span><span class="lift-count">${lib.reference_wing.length}</span></a></li>`);
  }
  return `<nav class="lift crt" aria-label="Lift: choose a floor"><div class="lift-display" aria-hidden="true"><span class="lift-arrow">▲▼</span><span class="lift-now">${floorShort(currentKey)}</span></div><ol class="lift-shaft">${rows.join("")}</ol></nav>`;
}

/** The big elevator panel in the lobby: every floor as a button, grouped by era. */
function elevatorPanel(root) {
  const groups = [];
  const basement = floors.get("basement");
  groups.push(`<div class="panel-era era-0"><h3 class="panel-era-title"><span>Below ground</span><small>before ${lib.first_year}</small></h3><ol class="panel-buttons">
<li><a class="floor-btn" href="${root}${floorUrl("basement")}" data-books="${basement.books.join(" ")}" aria-label="Basement: ideas before ${lib.first_year}, ${plural(basement.events.length, "event")}"><span>B</span></a></li></ol></div>`);
  for (const e of lib.eras) {
    const keys = floorOrder.filter((k) => floors.get(k).era === e.n && k !== "basement");
    if (!keys.length) continue;
    const btns = keys.map((k) => {
      const f = floors.get(k);
      if (f.landing) return `<li><a class="floor-btn is-landing" href="${root}${floorUrl(k)}" aria-label="${k}: landing, nothing written yet" title="${k}: landing"><span>${k}</span></a></li>`;
      return `<li><a class="floor-btn" href="${root}${floorUrl(k)}" data-books="${f.books.join(" ")}" aria-label="${k}: ${plural(f.events.length, "event")}, ${plural(f.books.length, "book")}" title="${esc(f.events.map((x) => x.text).join(" · "))}"><span>${k}</span></a></li>`;
    }).join("");
    groups.push(`<div class="panel-era era-${e.n}"><h3 class="panel-era-title"><span>${esc(e.name)}</span><small>${esc(eraLabel(e))}</small></h3><ol class="panel-buttons">${btns}</ol></div>`);
  }
  if (lib.reference_wing.length) {
    groups.push(`<div class="panel-era era-r"><h3 class="panel-era-title"><span>Side wing</span><small>books not tied to one year</small></h3><ol class="panel-buttons"><li><a class="floor-btn" href="${root}${floorUrl("reference")}" data-books="${lib.reference_wing.join(" ")}" aria-label="Reference wing"><span>R</span></a></li></ol></div>`);
  }
  return `<div class="elevator crt">${groups.reverse().join("\n")}</div>`;
}

function legend(root) {
  return `<ul class="legend" role="list">${partOrder.map((p) => {
    const n = lib.books.filter((b) => b.part === p).length;
    return `<li><a class="legend-item part-${p}" href="${root}catalogue.html#wing-${p}"><span class="legend-letter" aria-hidden="true">${p}</span><span class="legend-name">${esc(lib.parts[p].name)}</span><span class="legend-blurb">${esc(lib.parts[p].blurb)}</span><span class="legend-count">${plural(n, "book")}</span></a></li>`;
  }).join("")}</ul>`;
}

// ------------------------------------------------------------------ pages

const pages = new Map(); // site path -> content
const searchIndex = [];
const sitemap = [];

function emit(out, content, { inSitemap = !/<meta name="robots" content="noindex">/.test(content) } = {}) {
  pages.set(out, content);
  if (inSitemap && out.endsWith(".html") && out !== "404.html") sitemap.push(out);
}

// Lobby ---------------------------------------------------------------------

function buildLobby() {
  const root = "";
  const s = lib.stats;
  const years = lib.floors.filter((f) => f.year && !f.landing).length;
  const first = lib.start_here[0];
  const today = NEWS[0];
  const startIds = lib.start_here.slice(0, 8);
  const main = `
<section class="hero crt" aria-labelledby="hero-title">
  <p class="eyebrow">Lobby · ground floor · open every day</p>
  <h1 id="hero-title"><span class="glow">Welcome to the library of computing</span></h1>
  <p class="lead">Every year of computing history is a <strong>floor</strong>. Every idea is a <strong>book</strong> on its shelves.
  Take the lift to any year, pull a book off the shelf and read it in plain language, from the first on/off switch to today's AI.
  No experience needed.</p>
  <div class="hero-actions">
    <a class="btn btn-accent btn-big" href="${first ? bookUrl(first) : "start.html"}" data-continue>Start here: I'm a complete beginner</a>
    <a class="btn btn-big" href="${floorUrl("basement")}">Begin in the basement</a>
    <a class="btn btn-big" href="${floorUrl(String(lib.last_year))}">Go to today (${lib.last_year})</a>
  </div>
  <p class="resume" data-resume hidden></p>
  ${LAST_UPDATED ? `<p class="muted">Last update: <time datetime="${LAST_UPDATED}">${prettyDate(LAST_UPDATED)}</time></p>` : ""}
</section>

<section class="stats" aria-label="The library in numbers"><ul class="stat-list">
  <li><strong>${s.books}</strong><span>books</span></li>
  <li><strong>${lib.floors.length}</strong><span>floors</span></li>
  <li><strong>${years}</strong><span>years with plaques</span></li>
  <li><strong>${s.events}</strong><span>timeline events</span></li>
  <li><strong>${s.glossary_terms}</strong><span>words explained</span></li>
</ul></section>

${today ? `<section class="today" aria-labelledby="today-title">
  <h2 id="today-title"><span class="led" aria-hidden="true"></span>Today's update</h2>
  <p><time datetime="${today.date}">${prettyDate(today.date)}</time> · <span class="muted">${esc(today.kind)}</span></p>
  <p>${esc(truncate(today.text, 420))}</p>
  <p><a href="${today.url}">Read the full note</a> · <a href="changelog.html">Everything that changed</a></p>
</section>` : ""}

<section class="lobby-lift" aria-labelledby="lift-title">
  <div class="section-head"><h2 id="lift-title">The lift: choose a year</h2>
  <p class="muted">Lit buttons are floors with plaques and books. Small dark buttons are <em>landings</em>: years nothing has been written about yet. They fill in as the library grows.</p></div>
  ${elevatorPanel(root)}
</section>

<section class="panel" aria-labelledby="start-title">
  <div class="section-head"><h2 id="start-title">Start here</h2>
  <p class="muted">Never written code? Read these in order. Each book explains everything from zero.</p></div>
  ${progress(lib.start_here, "Start-here books read")}
  ${shelf(startIds, root, { numbered: true })}
  <p><a class="btn" href="start.html">See the whole path (${lib.start_here.length} books)</a></p>
</section>

<section class="panel" aria-labelledby="wings-title">
  <div class="section-head"><h2 id="wings-title">The four wings</h2>
  <p class="muted">Every book carries a letter: which part of the library it belongs to.</p></div>
  ${legend(root)}
</section>

<section class="panel" aria-labelledby="how-title">
  <h2 id="how-title">How to use this library</h2>
  <ol class="how-steps">
    <li><strong>Ride the lift.</strong> Each button is a year, from the ${lib.first_year}s to ${lib.last_year}. Ideas older than ${lib.first_year} live in the basement.</li>
    <li><strong>Read the plaques.</strong> Each floor says, in one line each, what happened that year.</li>
    <li><strong>Pick a book.</strong> Each book explains one idea in plain words, with real examples and code you can run. Press <em>Mark as read</em> when you finish.</li>
  </ol>
</section>`;
  emit("index.html", layout({
    out: "index.html", root, title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description: `A free, beginner-friendly library of computing: one floor for every year from ${lib.first_year} to ${lib.last_year}, one book for every idea, from binary to large language models.`,
    main, bodyClass: "page-lobby", wide: true,
    data: { up: floorUrl(String(lib.last_year)), down: floorUrl("basement"), start: lib.start_here.join(" ") },
  }));
}

// Start here -----------------------------------------------------------------

function buildStart() {
  const root = "";
  const readme = exists("README.md") ? read("README.md") : "";
  const section = (readme.split(/^## Start here.*$/m)[1] || "").split(/^## /m)[0].trim();
  const intro = section ? render(section, "README.md", root).html : "";
  const routes = (lib.routes || []).map((r) => `<details class="route"><summary><span class="route-name">${esc(r.name)}</span><span class="route-count" data-count="${r.books.join(" ")}">${r.books.length} books</span></summary><div class="chips">${r.books.map((id) => chip(id, root)).join("")}</div></details>`).join("");
  const main = `${crumbs(root, [["Lobby", "index.html"], ["Start here"]])}
<header class="page-head"><p class="eyebrow">For complete beginners</p><h1>Start here</h1>
<p class="lead">Read these books in this order. Each one explains its idea from zero, in plain words, and tells you what to read next.</p>
${progress(lib.start_here, "Start-here books read")}</header>
<div class="prose">${intro}</div>
<section aria-labelledby="path-title"><h2 id="path-title">The path, step by step</h2>${shelf(lib.start_here, root, { numbered: true, className: "shelf-path" })}</section>
${routes ? `<section aria-labelledby="routes-title"><h2 id="routes-title">Routes by career</h2><p class="muted">Already know what you want to become? Follow a route.</p><div class="routes">${routes}</div></section>` : ""}`;
  emit("start.html", layout({ out: "start.html", root, title: `Start here · ${SITE_NAME}`, description: "The beginner path through the computing library, in reading order.", main, bodyClass: "page-start", data: { start: lib.start_here.join(" ") } }));
}

// Catalogue ------------------------------------------------------------------

function buildCatalogue() {
  const root = "";
  const wings = partOrder.map((p) => {
    const ids = lib.books.filter((b) => b.part === p).map((b) => b.id);
    return `<section class="wing" id="wing-${p}" aria-labelledby="wing-${p}-title"><h2 id="wing-${p}-title"><span class="wing-letter part-${p}" aria-hidden="true">${p}</span> ${esc(lib.parts[p].name)}</h2>
<p class="muted">${esc(lib.parts[p].blurb)}</p>${progress(ids, `${lib.parts[p].name} books read`)}${shelf(ids, root)}</section>`;
  }).join("\n");
  const main = `${crumbs(root, [["Lobby", "index.html"], ["All books"]])}
<header class="page-head"><p class="eyebrow">The catalogue</p><h1>Every book in the library</h1>
<p class="lead">${lib.books.length} books in four wings. The letter on each spine tells you the wing: ${partOrder.map((p) => `<strong>${p}</strong> ${esc(lib.parts[p].name.toLowerCase())}`).join(", ")}.</p>
${progress(lib.books.map((b) => b.id), "Books read in the whole library")}</header>
${legend(root)}
${wings}`;
  emit("catalogue.html", layout({ out: "catalogue.html", root, title: `All books · ${SITE_NAME}`, description: "Every book in the computing library, by wing.", main, bodyClass: "page-catalogue" }));
}

// Floors ---------------------------------------------------------------------

function nearestWithContent(idx, step) {
  for (let i = idx + step; i >= 0 && i < floorOrder.length; i += step) {
    if (!floors.get(floorOrder[i]).landing) return floorOrder[i];
  }
  return null;
}

function buildFloor(key) {
  const root = "../";
  const out = floorUrl(key);
  const isRef = key === "reference";
  const f = isRef ? { key, events: [], books: lib.reference_wing, new_books: lib.reference_wing, landing: false, era: null } : floors.get(key);
  const idx = floorOrder.indexOf(key);
  const below = isRef ? null : idx > 0 ? floorOrder[idx - 1] : null;
  const above = isRef ? null : idx < floorOrder.length - 1 ? floorOrder[idx + 1] : null;
  const era = f.era ? eras.get(f.era) : null;
  const level = key === "basement" ? "Below ground" : isRef ? "Side wing" : `Level ${f.year - lib.first_year + 1} of ${lib.last_year - lib.first_year + 1}`;
  const title = key === "basement" ? `Basement: ideas before ${lib.first_year}` : isRef ? "The reference wing" : `Floor ${key}`;

  const plaques = f.events.length ? `<section aria-labelledby="plaques-title"><h2 id="plaques-title">${key === "basement" ? "What was discovered down here" : `What happened in ${key}`}</h2>
<ul class="plaques" role="list">${f.events.map((e) => `<li class="plaque${e.highlight ? " is-highlight" : ""}"><span class="plaque-date">${esc(e.label)}</span><p class="plaque-text">${esc(e.text)}</p>${(e.books.length || e.planned.length) ? `<div class="chips"><span class="chips-label">Read about it:</span>${e.books.map((id) => chip(id, root)).join("")}${e.planned.map((p) => `<span class="chip chip-planned" title="On the list of books still to write"><span class="chip-id">Soon</span><span class="chip-title">${esc(p)}</span></span>`).join("")}</div>` : ""}</li>`).join("\n")}</ul></section>` : "";

  const shelfHtml = f.books.length ? `<section aria-labelledby="shelf-title"><h2 id="shelf-title">${isRef ? "Books on these shelves" : "On the shelves"}</h2>
<p class="muted">${isRef ? "These books are about choices and practice rather than one moment in time." : "Books that explain this year's ideas. \"First shelved here\" marks a book whose story starts on this floor."}</p>
${progress(f.books, "Books read on this floor")}${shelf(f.books, root, { newIds: isRef ? [] : f.new_books })}</section>` : "";

  let landing = "";
  if (f.landing) {
    const dn = nearestWithContent(idx, -1), up = nearestWithContent(idx, +1);
    landing = `<section class="landing-note crt"><p class="glow">Landing ${esc(key)}</p><p>Nothing from ${esc(key)} has been written into the library yet. The daily update fills in empty years as the timeline grows.</p>
<p class="landing-jumps">${dn ? `<a class="btn" href="${root}${floorUrl(dn)}">▼ Nearest floor below: ${floorShort(dn)}</a>` : ""} ${up ? `<a class="btn" href="${root}${floorUrl(up)}">Nearest floor above: ${floorShort(up)} ▲</a>` : ""}</p></section>`;
  }

  const lift = `<nav class="floor-lift" aria-label="Neighbouring floors">
${below ? `<a class="lift-btn" href="${root}${floorUrl(below)}" rel="prev" aria-label="Down to ${esc(floorLabel(below))}"><span aria-hidden="true">▼</span> ${floorShort(below)}</a>` : `<span class="lift-btn is-off" aria-hidden="true">▼</span>`}
<a class="lift-btn lift-lobby" href="${root}index.html" aria-label="Back to the lobby">G</a>
${above ? `<a class="lift-btn" href="${root}${floorUrl(above)}" rel="next" aria-label="Up to ${esc(floorLabel(above))}">${floorShort(above)} <span aria-hidden="true">▲</span></a>` : `<span class="lift-btn is-off" aria-hidden="true">▲</span>`}
</nav>`;

  const main = `<div class="floor-layout">
${liftPanel(root, key)}
<div class="floor-main">
${crumbs(root, [["Lobby", "index.html"], [floorLabel(key)]])}
<header class="floor-head era-${f.era || 0}">
  <div class="floor-badge crt" aria-hidden="true"><small>${esc(level)}</small><strong class="glow">${esc(floorShort(key))}</strong></div>
  <div class="floor-titles">
    <p class="eyebrow">${era ? `Era ${era.n} · ${esc(era.name)} · ${esc(eraLabel(era))}` : key === "basement" ? "Where the ideas started" : "Off the main lift"}</p>
    <h1>${esc(title)}</h1>
    <p class="lead">${f.landing ? "A quiet landing between floors." : `${plural(f.events.length, "plaque")} and ${plural(f.books.length, "book")} on this floor.`}</p>
  </div>
  ${isRef ? "" : lift}
</header>
${landing}${plaques}${shelfHtml}
</div></div>`;

  const desc = f.events.length ? `${title}: ${f.events.map((e) => e.text).join("; ")}` : f.landing ? `${title}: a landing in the computing library.` : `${title} in the computing library.`;
  emit(out, layout({
    out, root, title: `${title} · ${SITE_NAME}`, description: truncate(desc, 300), main, wide: true,
    bodyClass: `page-floor${f.landing ? " is-landing" : ""}`,
    data: { up: above ? floorUrl(above) : "", down: below ? floorUrl(below) : "", floor: key },
    // Empty landings stay out of search engines until they get content.
    noindex: !!f.landing,
  }));
  for (const e of f.events) searchIndex.push({ k: "event", t: e.label, s: e.text, u: out });
}

// Books ----------------------------------------------------------------------

function bookNeighbours(b) {
  const sh = lib.start_here;
  const i = sh.indexOf(b.id);
  if (i >= 0) return { prev: sh[i - 1], next: sh[i + 1], via: "the Start-here path" };
  const same = lib.books.filter((x) => x.part === b.part).map((x) => x.id);
  const j = same.indexOf(b.id);
  return { prev: same[j - 1], next: same[j + 1], via: `the ${partName(b.part)} wing` };
}

function buildBook(b) {
  const root = "../";
  const out = bookUrl(b.id);
  const md = read(b.path);
  const parts = splitBook(md);
  const r = render(parts.body, b.path, root);
  let html = r.html;
  const example = findExample(html, r.headings);
  if (example && example.replace) html = html.replace(example.replace[0], example.replace[1]);

  const metaHtml = parts.meta ? renderInline(parts.meta, b.path, root) : "";
  const learnHtml = parts.learn.map((l) => `<li>${renderInline(l, b.path, root)}</li>`).join("");
  const nb = bookNeighbours(b);
  const floorKey = b.floor;
  const fl = floorKey === "reference" ? "reference" : floorKey;

  const toc = r.headings.filter((h) => h.depth === 2 || h.depth === 3);
  const tocHtml = toc.length ? `<details class="toc" open><summary class="toc-title">In this book</summary><nav aria-label="In this book"><ol>${toc.map((h) =>
    `<li class="toc-${h.depth}"><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ol></nav></details>` : "";

  const plain = learnHtml ? `<section class="plain-words" aria-labelledby="plain-title"><h2 id="plain-title"><span aria-hidden="true">💡</span> In plain words: ${esc(parts.learnTitle.toLowerCase().replace(/^what you/, "what you"))}</h2><ul>${learnHtml}</ul></section>` : "";
  const exampleHtml = example ? `<aside class="callout callout-example real-life" aria-labelledby="example-title"><p class="callout-title" id="example-title"><span aria-hidden="true">🌍</span> Real-life example${example.title ? `: ${esc(example.title)}` : ""}</p><p>${esc(example.text)}</p><p><a href="#${example.anchor}">Read it in the book</a></p></aside>` : "";

  const prereqs = (b.prereqs || []).length ? `<div class="book-facts-row"><span class="facts-label">Read first</span><div class="chips">${b.prereqs.map((id) => chip(id, root)).join("")}</div></div>` : "";
  const onFloors = (b.timeline_years || []).length ? `<div class="book-facts-row"><span class="facts-label">On these floors</span><div class="chips">${[...new Set(b.timeline_years.map(yearToFloor).filter(Boolean))].map((k) => `<a class="chip chip-floor" href="${root}${floorUrl(k)}"><span class="chip-id">${floorShort(k)}</span><span class="chip-title">${esc(floorLabel(k))}</span></a>`).join("")}</div></div>` : "";
  const code = (b.code_dirs || []).length ? `<div class="book-facts-row"><span class="facts-label">Code to run</span><div class="chips">${b.code_dirs.map((d) => `<a class="chip chip-code ext" rel="noopener" href="${ghTree(d)}"><span class="chip-id">&lt;/&gt;</span><span class="chip-title">${esc(d)}</span></a>`).join("")}</div></div>` : "";

  const pn = (id, dir) => {
    const x = id && books.get(id);
    if (!x) return `<span class="pn pn-${dir} is-empty"></span>`;
    return `<a class="pn pn-${dir} part-${x.part}" href="${root}${bookUrl(x.id)}" rel="${dir}" data-book="${x.id}"><small>${dir === "prev" ? "← Previous" : "Next →"} on ${esc(nb.via)}</small><strong>${x.id}: ${esc(x.title)}</strong></a>`;
  };

  const main = `<div class="book-layout">
<aside class="book-side">${tocHtml}</aside>
<article class="book-page part-${b.part}" data-book-page="${b.id}">
${crumbs(root, [["Lobby", "index.html"], [floorLabel(fl), floorUrl(fl)], [`${b.id}: ${b.title}`]])}
<header class="book-head">
  <p class="eyebrow"><span class="part-badge part-${b.part}">${b.part}</span> ${esc(partName(b.part))}${b.section && b.section !== partName(b.part) ? ` · ${esc(b.section)}` : ""}</p>
  <h1><span class="book-head-id">${b.id}</span> ${esc(b.title)}</h1>
  ${metaHtml ? `<p class="book-meta-line">${metaHtml}</p>` : ""}
  <div class="book-actions">
    <button type="button" class="btn btn-accent mark-read" data-mark="${b.id}" aria-pressed="false"><span class="mark-off">Mark as read</span><span class="mark-on">✓ Read</span></button>
    <a class="btn btn-quiet ext" rel="noopener" href="${ghBlob(b.path)}">View the Markdown on GitHub</a>
  </div>
</header>
${plain}
${exampleHtml}
<div class="book-facts">${prereqs}${onFloors}${code}</div>
<div class="prose">
${html}
</div>
<footer class="book-foot">
  <button type="button" class="btn btn-accent mark-read" data-mark="${b.id}" aria-pressed="false"><span class="mark-off">I've finished: mark as read</span><span class="mark-on">✓ Read</span></button>
  <nav class="prev-next" aria-label="Previous and next book">${pn(nb.prev, "prev")}${pn(nb.next, "next")}</nav>
</footer>
</article>
</div>`;

  const desc = parts.learn.length ? `${b.title}. ${parts.learn.map(stripMd).join("; ")}` : b.title;
  emit(out, layout({
    out, root, title: `${b.id}: ${b.title} · ${SITE_NAME}`, description: truncate(desc, 300), main, wide: true,
    bodyClass: `page-book part-${b.part}`,
    data: {
      book: b.id,
      next: nb.next ? bookUrl(nb.next) : "", prev: nb.prev ? bookUrl(nb.prev) : "",
      up: fl !== "reference" && floorOrder.indexOf(fl) < floorOrder.length - 1 ? floorUrl(floorOrder[floorOrder.indexOf(fl) + 1]) : "",
      down: fl !== "reference" && floorOrder.indexOf(fl) > 0 ? floorUrl(floorOrder[floorOrder.indexOf(fl) - 1]) : "",
    },
  }));

  searchIndex.push({ k: "book", id: b.id, p: b.part, t: b.title, s: parts.learn.map(stripMd).join(" · "), u: out });
  for (const h of r.headings) {
    if (h.depth < 2 || h.depth > 3) continue;
    if (/^(key terms|check yourself|try this next|go deeper.*|what was tested.*)$/i.test(h.text)) continue;
    searchIndex.push({ k: "section", id: b.id, p: b.part, t: h.text.replace(/^\d+\.\s*/, ""), s: `${b.id}: ${b.title}`, u: `${out}#${h.id}` });
  }
  return r.headings;
}

// Documents (README, timeline, glossary, topics, changelog, updates) ----------

function docPage({ source, out, title, eyebrow, lead, md, crumbsItems, description, bodyClass = "page-doc", postHtml }) {
  const depth = out.split("/").length - 1;
  const root = depth ? "../".repeat(depth) : "";
  let body = md;
  // Drop the file's own H1: the page header shows the title.
  body = body.replace(/^#\s+.*\n+/, "");
  const r = render(body, source, root);
  let html = r.html;
  if (postHtml) html = postHtml(html, root);
  const toc = r.headings.filter((h) => h.depth === 2);
  const tocHtml = toc.length > 2 ? `<nav class="toc toc-inline" aria-label="On this page"><p class="toc-title">On this page</p><ol>${toc.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ol></nav>` : "";
  const main = `${crumbs(root, crumbsItems)}
<header class="page-head"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}
<p><a class="btn btn-quiet ext" rel="noopener" href="${ghBlob(source)}">View the Markdown on GitHub</a></p></header>
${tocHtml}
<div class="prose">${html}</div>`;
  emit(out, layout({ out, root, title: `${title} · ${SITE_NAME}`, description, main, bodyClass }));
  return r.headings;
}

function buildTimeline() {
  if (!exists("timeline.md")) return;
  // Link each year cell to its floor.
  const lines = read("timeline.md").split("\n").map((line) => {
    const m = line.match(/^\|\s*([^|]+?)\s*\|(.*)$/);
    if (!m || /^:?-{2,}/.test(m[1]) || /^(year|date)$/i.test(m[1])) return line;
    const y = parseYear(m[1]);
    const key = y === null ? null : yearToFloor(y);
    if (!key) return line;
    return `| [${m[1]}](site:${floorUrl(key)}) |${m[2]}`;
  });
  docPage({
    source: "timeline.md", out: "timeline.html", title: "The timeline", eyebrow: "The whole story on one page",
    lead: "Every event in the library, oldest first. Press a year to visit its floor, or a label to open the book that explains it.",
    md: lines.join("\n"), crumbsItems: [["Lobby", "index.html"], ["Timeline"]],
    description: "The history of computing from binary to large language models, year by year.", bodyClass: "page-doc page-timeline",
  });
}

function buildGlossary() {
  if (!exists("glossary.md")) return;
  const known = new Set(books.keys());
  const lines = read("glossary.md").split("\n").map((line) => {
    const m = line.match(/^(\s*[-*]\s+\*\*.+?:\*\*\s*.+?)\s*\(([^()]*)\)\s*$/);
    if (!m) return line;
    const ids = m[2].split(/\s*,\s*/);
    if (!ids.every((x) => known.has(x.trim()))) return line;
    return `${m[1]} <span class="term-refs">(${ids.map((x) => `[${x.trim()}](site:${bookUrl(x.trim())})`).join(", ")})</span>`;
  });
  // A raw <span> would be escaped by safeHtml, so mark it and swap after rendering.
  const md = lines.join("\n").replace(/<span class="term-refs">/g, "⟦refs⟧").replace(/<\/span>/g, "⟦/refs⟧");
  docPage({
    source: "glossary.md", out: "glossary.html", title: "Glossary", eyebrow: "Plain-English definitions",
    lead: "Every technical word in the library, explained in one line, with the book that explains it properly.",
    md, crumbsItems: [["Lobby", "index.html"], ["Glossary"]],
    description: "Plain-English definitions of computing and AI words, each linked to the book that explains it.", bodyClass: "page-doc page-glossary",
    postHtml: (html) => html
      .replace(/⟦refs⟧/g, '<span class="term-refs">').replace(/⟦\/refs⟧/g, "</span>")
      .replace(/<li><strong>([\s\S]*?):<\/strong>/g, (m, term) => `<li id="term-${slugify(stripTags(term))}"><strong>${term}:</strong>`),
  });
  for (const g of lib.glossary) searchIndex.push({ k: "term", t: g.term, s: g.definition, u: `glossary.html#term-${slugify(g.term)}` });
}

function buildDocs() {
  if (exists("README.md")) docPage({
    source: "README.md", out: "contents.html", title: "Table of contents", eyebrow: "The manual's front page",
    lead: "The same contents as the repository's README: every lesson, guide and track, and suggested routes.",
    md: read("README.md"), crumbsItems: [["Lobby", "index.html"], ["Table of contents"]],
    description: "The table of contents of the From binary to LLMs computer science manual.",
  });
  if (exists("TOPICS.md")) docPage({
    source: "TOPICS.md", out: "topics.html", title: "Books still to write", eyebrow: "The topic list",
    lead: "The daily update takes the next unticked item from this list and writes it.",
    md: read("TOPICS.md"), crumbsItems: [["Lobby", "index.html"], ["Books still to write"]],
    description: "The list of books and topics still to be written for the computing library.",
  });
  if (exists("CHANGELOG.md")) docPage({
    source: "CHANGELOG.md", out: "changelog.html", title: "Changelog", eyebrow: "What was added, by date",
    md: read("CHANGELOG.md"), crumbsItems: [["Lobby", "index.html"], ["Changelog"]],
    description: "What was added to the computing library, by date.",
  });
  // Daily notes.
  const ups = lib.updates || [];
  const list = ups.length ? `\n\n## All daily notes\n\n${ups.map((u) => `- [${u.date}: ${u.title.replace(/[[\]]/g, "")}](${u.date}.md)`).join("\n")}\n`
    : "\n\n## All daily notes\n\nNo daily notes yet. The first one appears after the next daily update.\n";
  docPage({
    source: "updates/README.md", out: "updates.html", title: "Daily notes", eyebrow: "What changed in tech and AI",
    md: (exists("updates/README.md") ? read("updates/README.md") : "# Daily updates\n") + list,
    crumbsItems: [["Lobby", "index.html"], ["Daily notes"]],
    description: "A short note each day on what changed in tech and AI, tied to the books that explain it.",
  });
  ups.forEach((u, i) => docPage({
    source: u.path, out: `updates/${u.date}.html`, title: u.title, eyebrow: `Daily note · ${prettyDate(u.date)}`,
    md: read(u.path) + `\n\n---\n\n${ups[i + 1] ? `**Older:** [${ups[i + 1].date}](${ups[i + 1].date}.md) · ` : ""}${ups[i - 1] ? `**Newer:** [${ups[i - 1].date}](${ups[i - 1].date}.md) · ` : ""}[All daily notes](README.md)\n`,
    crumbsItems: [["Lobby", "index.html"], ["Daily notes", "updates.html"], [u.date]],
    description: `Daily note for ${prettyDate(u.date)}: ${u.title}`,
  }));
}

function build404() {
  const root = "/";
  const main = `<section class="landing-note crt not-found"><p class="glow big">404</p>
<h1>This floor isn't in the building</h1>
<p>The page you asked for doesn't exist, or it moved when the library was rearranged.</p>
<p class="landing-jumps"><a class="btn btn-accent" href="/index.html">Back to the lobby</a> <a class="btn" href="/catalogue.html">See every book</a> <a class="btn" href="/timeline.html">Open the timeline</a></p></section>`;
  emit("404.html", layout({ out: "404.html", root, title: `Not found · ${SITE_NAME}`, description: "Page not found.", main, bodyClass: "page-404", noindex: true }), { inSitemap: false });
}

// ------------------------------------------------------------------- write

function writeAll() {
  const files = new Map(pages);
  files.set("assets/style.css", CSS);
  files.set("assets/app.js", JS);
  files.set("assets/favicon.svg", FAVICON);
  searchIndex.sort((a, b) => (a.u < b.u ? -1 : a.u > b.u ? 1 : a.t < b.t ? -1 : a.t > b.t ? 1 : 0));
  files.set("assets/search-index.json", JSON.stringify({ version: 1, items: searchIndex }) + "\n");

  const urls = [...new Set(sitemap)].sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a < b ? -1 : 1));
  const loc = (u) => `${SITE_URL}/${publicPath(u)}`;
  files.set("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n${SITE_URL ? "" : "<!-- Set library.siteUrl in package.json (or the SITE_URL variable) to make these addresses absolute. Vercel and Amplify builds fill it in by themselves. -->\n"}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(loc(u))}</loc></url>`).join("\n")}\n</urlset>\n`);
  files.set("robots.txt", `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ""}`);

  let written = 0, unchanged = 0, removed = 0;
  for (const [rel, content] of [...files.entries()].sort()) {
    const full = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    if (fs.existsSync(full) && fs.readFileSync(full, "utf8") === content) { unchanged++; continue; }
    fs.writeFileSync(full, content);
    written++;
  }
  // Remove pages that are no longer generated (a renamed book, an old asset).
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
  for (const full of walk(OUT)) {
    const rel = path.relative(OUT, full).split(path.sep).join("/");
    if (!files.has(rel)) { fs.unlinkSync(full); removed++; }
  }
  // Drop empty folders.
  const prune = (dir) => {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) if (d.isDirectory()) prune(path.join(dir, d.name));
    if (dir !== OUT && !fs.readdirSync(dir).length) fs.rmdirSync(dir);
  };
  prune(OUT);
  return { total: files.size, written, unchanged, removed };
}

// -------------------------------------------------------------------- main

fs.mkdirSync(OUT, { recursive: true });
buildLobby();
buildStart();
buildCatalogue();
for (const key of floorOrder) buildFloor(key);
if (lib.reference_wing.length) buildFloor("reference");
for (const b of lib.books) buildBook(b);
buildTimeline();
buildGlossary();
buildDocs();
build404();
const stats = writeAll();

log(`catalogue: ${catalogueStatus}`);
log(`site/: ${stats.total} files (${stats.written} written, ${stats.unchanged} unchanged, ${stats.removed} removed) · ` +
  `${lib.floors.length} floors (${lib.floors.filter((f) => f.landing).length} landings) · ${lib.books.length} books · ${searchIndex.length} search entries` +
  (SITE_URL ? ` · site address ${SITE_URL}` : " · no site address set (sitemap uses relative paths)"));
for (const w of [...new Set(warnings)].sort()) console.warn("  warning:", w);
