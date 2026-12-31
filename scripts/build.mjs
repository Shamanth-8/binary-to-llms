#!/usr/bin/env node
/*
 * Build the library website: Markdown in, plain HTML out.
 *
 *   node scripts/build.mjs        (or: npm run build)
 *
 * 1. Refresh the catalogue: runs `python3 scripts/build_library.py` when
 *    Python 3 is available, otherwise uses the committed scripts/library.json.
 * 2. Renders every page into site/ as ready-made HTML: the lobby (a 3D tower
 *    with a lift), one room per floor (content/floors/<year>.md plus the
 *    timeline), one page per book (content/books/**), the floor directory,
 *    the timeline, the glossary, the daily notes, a 404 page, sitemap.xml,
 *    robots.txt and a search index.
 * 3. Bundles the theme: every web/theme/*.css into assets/style.css, every
 *    web/theme/*.js into assets/app.js, plus web/theme/favicon.svg.
 *
 * The output is deterministic: the same Markdown always gives byte-for-byte
 * the same site/, files are only rewritten when they change, and pages that
 * no longer exist are removed. No dates or random values come from the build
 * machine, so daily diffs stay small.
 *
 * Site address (used only for sitemap.xml and canonical links), first found:
 *   SITE_URL env var, Vercel's VERCEL_PROJECT_PRODUCTION_URL, then
 *   "library.siteUrl" in package.json.
 */

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import hljs from "highlight.js";
import { buildSync } from "esbuild";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "site");
const THEME = path.join(ROOT, "web", "theme");
const CATALOGUE = path.join(ROOT, "scripts", "library.json");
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
  const r = spawnSync("python3", [path.join("scripts", "build_library.py"), "--quiet"], { cwd: ROOT, encoding: "utf8" });
  if (r.error) return "python3 not found, using the committed scripts/library.json";
  if (r.status !== 0) {
    if (!fs.existsSync(CATALOGUE)) {
      console.error(r.stderr || r.stdout);
      throw new Error("build_library.py failed and there is no library.json to fall back on");
    }
    return "build_library.py failed, using the committed scripts/library.json:\n" + (r.stderr || r.stdout).trim();
  }
  return "rebuilt with python3 scripts/build_library.py";
}

function siteUrl() {
  const env = process.env;
  let u = env.SITE_URL || "";
  if (!u && env.VERCEL_PROJECT_PRODUCTION_URL) u = "https://" + env.VERCEL_PROJECT_PRODUCTION_URL;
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
const P = lib.paths || {};
const PATHS = {
  books: P.books || "content/books", floors: P.floors || "content/floors", updates: P.updates || "content/updates",
  contents: P.contents || "content/reference/contents.md", timeline: P.timeline || "content/reference/timeline.md",
  glossary: P.glossary || "content/reference/glossary.md", topics: P.topics || "content/reference/topics.md",
};
const DOC_PAGES = {
  [PATHS.contents]: "contents.html",
  [PATHS.timeline]: "timeline.html",
  [PATHS.glossary]: "glossary.html",
  [PATHS.topics]: "topics.html",
  "CHANGELOG.md": "changelog.html",
  [`${PATHS.updates}/README.md`]: "updates.html",
  "README.md": "index.html",
};
// Floor files open as their floor's page.
for (const f of lib.floors) if (f.file) DOC_PAGES[f.file] = `floors/${f.key}.html`;
// Topic floors, languages and fields: one Markdown file each, straight from content/.
function frontMatter(rel) {
  const m = read(rel).match(/^---\n([\s\S]*?)\n---\n+([\s\S]*)$/);
  if (!m) throw new Error(`${rel}: no front matter`);
  const d = { file: rel, body: m[2] };
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-z]+):\s*(.*)$/);
    if (!kv) continue;
    const v = kv[2].trim();
    d[kv[1]] = v.startsWith("[") ? v.slice(1, -1).split(",").map((x) => x.trim()).filter(Boolean)
      : v.startsWith('"') ? JSON.parse(v) : /^\d+$/.test(v) ? Number(v) : v;
  }
  d.summary = stripMd(m[2].split(/\n\s*\n/)[0]);
  return d;
}
function collection(dir, kind, url) {
  return fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".md")).sort().map((f) => {
    const d = frontMatter(`${dir}/${f}`);
    if (!d.slug) d.slug = f.replace(/\.md$/, "");
    for (const id of d.books || []) if (!books.has(id)) warn(`${d.file}: unknown book ${id}`);
    return Object.assign(d, { kind, url: `${url}/${d.slug}.html`, key: `${kind[0].toUpperCase()}:${d.slug}` });
  });
}
const LEVELS = collection("content/topic-floors", "floor", "library").sort((a, b) => a.number - b.number);
const LANGS = collection("content/languages", "language", "languages").sort((a, b) => a.order - b.order);
const FIELDS = collection("content/fields", "field", "fields").sort((a, b) => a.order - b.order);
const GUIDES = collection("content/guides", "guide", "guides").sort((a, b) => a.order - b.order);
const langBySlug = new Map(LANGS.map((l) => [l.slug, l]));
const levelBySlug = new Map(LEVELS.map((l) => [l.slug, l]));
for (const f of FIELDS) {
  if (!levelBySlug.has(f.floor)) throw new Error(`${f.file}: unknown floor "${f.floor}"`);
  f.languages = f.languages.filter((x) => langBySlug.has(x) || warn(`${f.file}: unknown language ${x}`));
}
for (const t of [...LEVELS, ...LANGS, ...FIELDS, ...GUIDES]) DOC_PAGES[t.file] = t.url;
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
  if (p === PATHS.updates) return { href: ctx.root + "updates.html" + hash };
  if (p === PATHS.floors) return { href: ctx.root + "floors.html" + hash };
  if (p === PATHS.books) return { href: ctx.root + "catalogue.html" + hash };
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
      // Diagrams: a ```mermaid block is drawn by Mermaid in the browser (and by GitHub).
      if (raw === "mermaid") return `<figure class="diagram"><pre class="mermaid">${esc(text)}</pre></figure>\n`;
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

// style.css and app.js first, then the other files in name order (library-3d.css, lift.js).
const themeFiles = (ext, first) => [first, ...fs.readdirSync(THEME).filter((f) => f.endsWith(ext) && f !== first).sort()]
  .filter((f) => fs.existsSync(path.join(THEME, f)));
const CSS = themeFiles(".css", "style.css").map((f) => fs.readFileSync(path.join(THEME, f), "utf8")).join("\n");
const JS = themeFiles(".js", "app.js").map((f) => fs.readFileSync(path.join(THEME, f), "utf8")).join("\n");
// Pages with diagrams load Mermaid from a CDN; without it the diagram's text still shows.
const MERMAID_LOADER = `<script type="module">import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
mermaid.initialize({ startOnLoad: true, theme: "neutral", securityLevel: "strict", fontFamily: "inherit" });</script>
`;
const FAVICON = fs.readFileSync(path.join(THEME, "favicon.svg"), "utf8");
// The 3D hall, bundled with three.js into one file that only the pages with a hall load.
const HALL = buildSync({
  entryPoints: [path.join(ROOT, "web", "scene", "hall.js")], bundle: true, minify: true, write: false,
  format: "iife", target: "es2020", legalComments: "none", logLevel: "warning",
}).outputFiles[0].text;
const V_CSS = hash8(CSS), V_JS = hash8(JS), V_HALL = hash8(HALL);
const FONTS = {
  "caslon-display.woff2": "libre-caslon-display/files/libre-caslon-display-latin-400-normal.woff2",
  "caslon-text.woff2": "libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2",
  "caslon-text-italic.woff2": "libre-caslon-text/files/libre-caslon-text-latin-400-italic.woff2",
  "caslon-text-bold.woff2": "libre-caslon-text/files/libre-caslon-text-latin-700-normal.woff2",
};

const THEME_BOOT = `(function(){try{var t=localStorage.getItem("b2l:theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t);if(sessionStorage.getItem("b2l:ride")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("arriving")}catch(e){}})();`;

function layout({ out, root, title, description, main, bodyClass = "", data = {}, wide = false, noindex = false }) {
  const canonical = SITE_URL ? `${SITE_URL}/${publicPath(out)}` : "";
  const attrs = Object.entries(data).filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => ` data-${k}="${esc(v)}"`).join("");
  const nav = [
    ["index.html", "Entrance"], ["start.html", "Start here"], ["library/languages.html", "Languages"], ["fields.html", "Fields"],
    ["catalogue.html", "Full books"], ["floors.html", "History"], ["glossary.html", "Glossary"],
  ].map(([u, t]) => `<a href="${root}${u}"${out === u ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  return `<!doctype html>
<html lang="en" data-root="${root}" data-hall-src="${root}assets/hall.js?v=${V_HALL}">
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
<link rel="preload" href="${root}assets/fonts/caslon-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css?v=${V_CSS}">
<script>${THEME_BOOT}</script>
<script defer src="${root}assets/app.js?v=${V_JS}"></script>
${main.includes('class="mermaid"') ? MERMAID_LOADER : ""}</head>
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
    <p>The library has ${LEVELS.length} <strong>topic floors</strong>. Each holds short books: one for every programming language and one for every
    software field. Take the <strong>lift</strong> to a floor and pull a book off the shelf. Longer, step-by-step courses are the <strong>full books</strong>.
    The <strong>history tower</strong> next door has one floor for every year of computing.</p>
    <p>New to computers? Read <a href="${root}${GUIDES[0].url}">${esc(GUIDES[0].title)}</a>, then follow <a href="${root}start.html">Start here</a>. Every short book climbs from beginner to master's level. Tick <em>Mark as read</em> as you go:
    your marks stay in this browser only.</p>
    <h3>Keyboard</h3>
    <dl class="keys">
      <div><dt><kbd>/</kbd></dt><dd>Search</dd></div>
      <div><dt><kbd>↑</kbd> <kbd>↓</kbd></dt><dd>In the lift panel: move between floors</dd></div>
      <div><dt><kbd>Enter</kbd></dt><dd>Ride the lift to the chosen floor</dd></div>
      <div><dt><kbd>]</kbd> or <kbd>k</kbd></dt><dd>Lift up: the next floor or year</dd></div>
      <div><dt><kbd>[</kbd> or <kbd>j</kbd></dt><dd>Lift down: the floor or year below</dd></div>
      <div><dt><kbd>n</kbd> / <kbd>p</kbd></dt><dd>Next / previous book</dd></div>
      <div><dt><kbd>m</kbd></dt><dd>Mark this book as read</dd></div>
      <div><dt><kbd>g</kbd> / <kbd>s</kbd></dt><dd>Entrance / Start here</dd></div>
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

// The lift --------------------------------------------------------------------

/*
 * Every floor has a position in the building: the basement is 0, the lobby
 * (ground floor, "G") is 1, then 1936 is 2 and so on up to the newest year.
 * The tower, the lift buttons and the lift display all use this position.
 */
const LOBBY_POS = 1;
const floorPos = (key) => (key === "basement" ? 0 : floorOrder.indexOf(key) + 1);
const TOP_POS = floorOrder.length; // the newest floor

function floorShortTitle(f) {
  if (f.short) return f.short;
  if (f.key === "basement") return `Ideas before ${lib.first_year}`;
  return f.events.length ? f.events[0].text : "";
}
function floorFullTitle(f) {
  if (f.key === "basement") return f.title || `Basement: ideas before ${lib.first_year}`;
  const short = floorShortTitle(f);
  return short ? `${f.key}: ${short}` : `Floor ${f.key}`;
}
const booksText = (ids) => (ids.length ? ids.join(", ") : "no books yet");

/** One lift button: year on the face, title and books in the label and tooltip. */
function floorButton(root, key, { current = "" } = {}) {
  const f = floors.get(key);
  const short = floorShortTitle(f);
  const name = key === "basement" ? "Basement" : key;
  const label = `${name}: ${short}. Books: ${booksText(f.books)}.`;
  const tip = `${name}: ${short}${f.books.length ? ` · ${f.books.join(", ")}` : " · empty shelf"}`;
  return `<li><a class="floor-btn era-${f.era || 0}${f.books.length ? "" : " is-empty"}" href="${root}${floorUrl(key)}"${key === current ? ' aria-current="page"' : ""}
 data-floor="${key}" data-pos="${floorPos(key)}" data-label="${floorShort(key)}" data-title="${esc(short)}" data-books="${f.books.join(" ")}" data-tip="${esc(tip)}" aria-label="${esc(label)}"><span class="fb-year">${floorShort(key)}</span><span class="fb-title">${esc(short)}</span><span class="fb-books">${f.books.length ? f.books.join(" · ") : "empty shelf"}</span></a></li>`;
}

/** Floor keys grouped by era, newest era first (the top of the panel is the top of the building). */
function eraGroups() {
  const groups = [];
  for (const e of lib.eras) {
    const keys = floorOrder.filter((k) => k !== "basement" && floors.get(k).era === e.n);
    if (keys.length) groups.push({ era: e, keys });
  }
  // Years that belong to no era (no floor file and no timeline chapter).
  const loose = floorOrder.filter((k) => k !== "basement" && !floors.get(k).era);
  if (loose.length) groups.push({ era: { n: 0, name: "Other years", start: Number(loose[0]), end: Number(loose[loose.length - 1]) }, keys: loose });
  return groups.reverse();
}

function eraLabel(e) {
  return `${e.start} to ${e.end >= lib.last_year ? "today" : e.end}`;
}

/** The big lift panel: one button per floor, grouped by era, newest at the top. */
function liftButtons(root, current = "", { compact = false } = {}) {
  const parts = eraGroups().map(({ era, keys }) => `<div class="lp-era era-${era.n}"><h3 class="lp-era-title"><span>${esc(era.name)}</span><small>${esc(eraLabel(era))}</small></h3>
<ol class="lp-buttons" role="list">${keys.slice().reverse().map((k) => floorButton(root, k, { current })).join("")}</ol></div>`);
  const b = floors.get("basement");
  parts.push(`<div class="lp-era lp-ground"><h3 class="lp-era-title"><span>Ground and below</span><small>the lobby and ideas before ${lib.first_year}</small></h3>
<ol class="lp-buttons" role="list"><li><a class="floor-btn floor-btn-lobby" href="${root}index.html"${current === "lobby" ? ' aria-current="page"' : ""} data-floor="lobby" data-pos="${LOBBY_POS}" data-label="G" data-title="Lobby" data-books="" data-tip="G: the lobby" aria-label="G: the lobby, ground floor"><span class="fb-year">G</span><span class="fb-title">Lobby</span><span class="fb-books">ground floor</span></a></li>${floorButton(root, "basement", { current })}</ol></div>`);
  if (lib.reference_wing.length) {
    parts.push(`<div class="lp-era era-r"><h3 class="lp-era-title"><span>Side wing</span><small>books not tied to one year</small></h3><ol class="lp-buttons" role="list"><li><a class="floor-btn era-r" href="${root}${floorUrl("reference")}"${current === "reference" ? ' aria-current="page"' : ""} data-floor="reference" data-pos="${LOBBY_POS}" data-label="R" data-title="Reference wing" data-books="${lib.reference_wing.join(" ")}" data-tip="R: reference wing · ${lib.reference_wing.join(", ")}" aria-label="Reference wing. Books: ${lib.reference_wing.join(", ")}."><span class="fb-year">R</span><span class="fb-title">Reference wing</span><span class="fb-books">${lib.reference_wing.join(" · ")}</span></a></li></ol></div>`);
  }
  return `<nav class="lift-panel${compact ? " is-compact" : ""}" aria-label="Lift buttons: one per floor" data-lift-panel>${parts.join("\n")}</nav>`;
}

/** The lift's pixel display: the floor it is at, the title and the books there. */
function liftScreen(key) {
  const f = key && floors.get(key);
  const label = key === "lobby" || !key ? "G" : floorShort(key);
  const title = key === "lobby" || !key ? "Lobby: press a floor button" : key === "reference" ? "Reference wing" : floorShortTitle(f);
  const bk = f ? (f.books.length ? `Books: ${f.books.join(" · ")}` : "Empty shelf") : `${floorOrder.length} floors · ${lib.books.length} books`;
  return `<div class="lift-screen" data-lift-screen><span class="ls-arrow" data-ls-arrow aria-hidden="true">◆</span><span class="ls-year" data-ls-year>${esc(label)}</span><span class="ls-text"><span class="ls-title" data-ls-title>${esc(title)}</span><span class="ls-books" data-ls-books>${esc(bk)}</span></span></div>
<p class="visually-hidden" role="status" aria-live="polite" data-ls-live></p>`;
}

/** The narrow lift beside each floor room: every floor top to bottom. */
function liftPanel(root, currentKey) {
  const rows = [];
  let lastEra = null;
  for (let i = floorOrder.length - 1; i >= 0; i--) {
    const key = floorOrder[i];
    const f = floors.get(key);
    if (f.era && f.era !== lastEra && key !== "basement") {
      const e = eras.get(f.era);
      if (e) rows.push(`<li class="lift-era era-${e.n}" aria-hidden="true"><span>${esc(e.name)}</span></li>`);
      lastEra = f.era;
    }
    if (key === "basement") rows.push(`<li class="lift-era" aria-hidden="true"><span>Ground and below</span></li>`,
      `<li class="lift-row"><a class="lift-stop" href="${root}index.html" data-floor="lobby" data-pos="${LOBBY_POS}" data-label="G" data-title="Lobby" data-books="" aria-label="G: the lobby" title="G: the lobby"><span class="lift-num">G</span><span class="lift-count">lobby</span></a></li>`);
    const short = floorShortTitle(f);
    const label = `${key === "basement" ? "Basement" : key}: ${short}. Books: ${booksText(f.books)}.`;
    const cur = key === currentKey ? ' aria-current="page"' : "";
    rows.push(`<li class="lift-row era-${f.era || 0}${f.books.length ? "" : " is-empty"}"><a class="lift-stop" href="${root}${floorUrl(key)}"${cur} data-floor="${key}" data-pos="${floorPos(key)}" data-label="${floorShort(key)}" data-title="${esc(short)}" data-books="${f.books.join(" ")}" aria-label="${esc(label)}" title="${esc(label)}"><span class="lift-num">${floorShort(key)}</span><span class="lift-count">${f.books.length || "·"}</span></a></li>`);
  }
  if (lib.reference_wing.length) {
    rows.push(`<li class="lift-era" aria-hidden="true"><span>Side wing</span></li>`);
    rows.push(`<li class="lift-row"><a class="lift-stop" href="${root}${floorUrl("reference")}"${currentKey === "reference" ? ' aria-current="page"' : ""} data-floor="reference" data-pos="${LOBBY_POS}" data-label="R" data-title="Reference wing" data-books="${lib.reference_wing.join(" ")}" aria-label="Reference wing. Books: ${lib.reference_wing.join(", ")}." title="Reference wing"><span class="lift-num">R</span><span class="lift-count">${lib.reference_wing.length}</span></a></li>`);
  }
  return `<nav class="lift crt" aria-label="Lift: choose a floor" data-lift-panel><div class="lift-display" aria-hidden="true"><span class="lift-arrow" data-ls-arrow>▲▼</span><span class="lift-now" data-ls-year>${floorShort(currentKey)}</span></div><ol class="lift-shaft" role="list">${rows.join("")}</ol><p class="visually-hidden" role="status" aria-live="polite" data-ls-live></p></nav>`;
}

/** A lift you can call from any reading page: a button in the corner that opens the panel. */
function liftCall(root, current) {
  return `<details class="lift-call"><summary class="lift-call-btn"><span aria-hidden="true">▲▼</span> Lift</summary>
<div class="lift-call-panel crt">${liftScreen(current)}${liftButtons(root, current, { compact: true })}</div></details>`;
}

/** The building seen from outside: one storey per floor, a glass lift shaft and its cabin. */
function tower(root) {
  const storeys = [];
  for (const key of floorOrder) {
    const f = floors.get(key);
    const pos = floorPos(key);
    storeys.push(`<div class="storey era-${f.era || 0}${key === "basement" ? " is-basement" : ""}${f.books.length ? "" : " is-empty"}" style="--i:${pos}" data-go="${key}"><span class="storey-front"><b>${floorShort(key)}</b> ${esc(floorShortTitle(f))}</span><span class="storey-side"></span></div>`);
  }
  storeys.push(`<div class="storey is-lobby" style="--i:${LOBBY_POS}" data-go="lobby"><span class="storey-front"><b>G</b> Ground floor</span><span class="storey-side"></span></div>`);
  storeys.push(`<div class="storey is-roof" style="--i:${TOP_POS + 1}"><span class="storey-front"><b>▲</b> Still being built</span><span class="storey-side"></span><span class="storey-top"></span></div>`);
  return `<div class="tower-scene" aria-hidden="true" data-tower-scene>
<div class="tower-stars"></div>
<div class="tower" style="--pos:${LOBBY_POS};--n:${TOP_POS + 2}" data-tower>${storeys.join("")}
<div class="shaft"><div class="cabin" data-cabin><span class="cabin-door"></span><span class="cabin-door"></span></div></div>
</div>
<div class="tower-ground"></div>
</div>`;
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

/** Stable pseudo-random numbers from a word, so a book always has the same size and colour. */
function dice(word) {
  let h = parseInt(hash8(word), 16) >>> 0;
  return (n) => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return (h >>> 8) % n; };
}
const LEATHERS = 10;
const onLevel = (lv) => (lv.slug === "languages" ? LANGS : FIELDS.filter((f) => f.floor === lv.slug));
const countText = (lv) => (lv.slug === "languages" ? plural(LANGS.length, "language") : plural(onLevel(lv).length, "field"));

/** A book on a wooden shelf. The spines are a picture of the list below them, so screen readers and Tab skip them. */
function spine(t, root) {
  const d = dice(t.slug), long = t.name.length > 21;
  return `<a class="spine leather-${d(LEATHERS)}${long ? " is-wide" : ""}" style="--tall:${((84 + d(17)) / 100).toFixed(2)}" href="${root}${t.url}" data-book="${t.key}" data-open-book tabindex="-1" title="${esc(t.name)}: ${esc(t.summary)}"><span>${esc(t.name)}</span></a>`;
}
const spineShelf = (items, root) => `<div class="spines${items.length < 11 ? " is-few" : ""}" aria-hidden="true">${items.map((t) => spine(t, root)).join("")}</div>`;

const hasCourse = (t) => /^```tutor$/m.test(t.body);

function topicCard(t, root) {
  const d = dice(t.slug);
  return `<li data-find="${esc(`${t.name} ${t.summary} ${t.by || ""} ${(t.languages || []).map((x) => langBySlug.get(x).name).join(" ")}`.toLowerCase())}"><a class="topic-card leather-${d(LEATHERS)}" href="${root}${t.url}" data-book="${t.key}" data-open-book><strong>${esc(t.name)}${t.year ? ` <small>${t.year}</small>` : ""}</strong>${hasCourse(t) ? '<b class="has-course">Full course</b>' : ""}<span>${esc(t.summary)}</span></a></li>`;
}
const topicList = (items, root) => `<ul class="topic-list" role="list">${items.map((t) => topicCard(t, root)).join("")}</ul>`;

function finder(what, n) {
  return `<div class="finder" data-finder hidden><label for="finder-input">Find a ${what}</label><input id="finder-input" type="search" autocomplete="off" placeholder="Type to search ${n} ${what}s"><p role="status" data-finder-status></p></div>`;
}

const liftTo = (lv) => `data-lift-to="${lv.number}" data-lift-name="${esc(lv.title)}"`;

/** The building cut open: one lit room per topic floor, with the lift running up the side. */
function cutaway(root) {
  const row = (lv) => `<li style="--accent-floor:${lv.accent}"><a class="cut-room" href="${root}${lv.url}" ${liftTo(lv)}>
<span class="cut-num">${lv.number}</span><span class="cut-text"><strong>${esc(lv.title)}</strong><span>${esc(lv.tagline)}</span></span>
<span class="cut-books" aria-hidden="true">${onLevel(lv).slice(0, 26).map((t) => { const d = dice(t.slug); return `<i class="leather-${d(LEATHERS)}" style="--h:${58 + d(42)}%"></i>`; }).join("")}</span>
<span class="cut-count">${countText(lv)}</span></a></li>`;
  const plan = LEVELS.map((lv) => ({ slug: lv.slug, title: lv.title, accent: lv.accent }));
  return `<div class="lift-hall" data-lift-hall>
<div class="lift-model" aria-hidden="true"><canvas data-floors="${esc(JSON.stringify(plan))}"></canvas><p class="lift-now-at"><b data-now-number>1</b><span data-now-name>${esc(LEVELS[0].title)}</span></p></div>
<div class="cutaway" data-cutaway><div class="cut-shaft" aria-hidden="true"><span class="cut-cabin" data-cut-cabin></span></div>
<ol class="cut-floors" role="list" reversed>${LEVELS.slice().reverse().map(row).join("\n")}</ol></div></div>`;
}

/** The lift in the corner of a topic page. */
function topicLift(root, current) {
  return `<details class="lift-call"><summary class="lift-call-btn"><span aria-hidden="true">▲▼</span> Lift</summary>
<nav class="lift-call-panel topic-lift" aria-label="Lift: choose a floor"><ol role="list">${LEVELS.slice().reverse().map((lv) => `<li><a href="${root}${lv.url}" ${liftTo(lv)}${current === lv ? ' aria-current="true"' : ""}><b>${lv.number}</b> ${esc(lv.title)}</a></li>`).join("")}
<li><a href="${root}index.html"><b>G</b> Entrance</a></li><li><a href="${root}floors.html"><b>H</b> History tower</a></li></ol></nav></details>`;
}

function buildLobby() {
  const root = "";
  const first = lib.start_here[0];
  const today = NEWS[0];
  const topicCount = LANGS.length + FIELDS.length;
  const main = `
<section class="walk" data-hall="walk" aria-label="Walk into the library">
  <div class="walk-view" aria-hidden="true"><canvas></canvas></div>
  <div class="walk-signs">
    <header class="sign sign-title">
      <h1>The computing library</h1>
      <p>Every programming language and software field, explained from the very beginning in plain words.</p>
      <p class="sign-actions"><a class="btn btn-accent btn-big" href="#inside" data-walk-in>Walk in</a> <a class="btn btn-big btn-ghost" href="#lift">Go straight to the lift</a></p>
    </header>
    <section class="sign is-left" id="inside"><h2>What this place is</h2>
      <p>Everything about computers, from a switch that is on or off to the language models behind today's AI. It is written for people who have never studied any of it.</p></section>
    <section class="sign is-right"><h2>A floor for every topic</h2>
      <p>${LEVELS.length} floors, ${topicCount} short books. One floor holds ${LANGS.length} programming languages. The others cover ${FIELDS.length} software fields, from web pages to spacecraft.</p></section>
    <section class="sign is-left"><h2>From zero to master's level</h2>
      <p>Every short book starts in plain words and climbs four levels: beginner, confident, advanced and master's. It ends with a project and the research papers to read next, in order. ${lib.books.length} full books go step by step with code you can run.</p></section>
    <section class="sign is-right"><h2>Free, and open to everyone</h2>
      <p>No account and no cost. The whole library is on <a rel="noopener" href="${GITHUB}">GitHub</a>, so anyone can correct a page or add a book.</p></section>
  </div>
</section>

<section class="directory" id="lift" aria-labelledby="lift-title">
  <div class="section-head"><h2 id="lift-title">Choose a floor</h2><p>Point at a floor and the lift goes there. Press it to step out.</p></div>
  ${cutaway(root)}
</section>

<section class="ways" aria-labelledby="ways-title">
  <h2 id="ways-title">Not sure where to go?</h2>
  <ul role="list">
    <li><a href="${GUIDES[0].url}"><strong>I know nothing about computers</strong><span>Read ${esc(GUIDES[0].title)}. In ${GUIDES[0].minutes} minutes it explains what a computer, a program and a language are, and what this library is for.</span></a></li>
    <li><a href="${first ? bookUrl(first) : "start.html"}" data-continue-card><strong>I have never written code</strong><span>Follow the beginner path: ${lib.start_here.length} books, in order, from setting up your computer.</span></a></li>
    <li><a href="library/languages.html" ${liftTo(levelBySlug.get("languages"))}><strong>I want to pick a language</strong><span>Compare ${LANGS.length} of them. ${LANGS.filter(hasCourse).length} have a full course with a project and a tutor.</span></a></li>
    <li><a href="fields.html"><strong>I am choosing a career</strong><span>Read what each of the ${FIELDS.length} fields does, how to learn it and which jobs it leads to.</span></a></li>
    <li><a href="${GUIDES[1].url}"><strong>I want to reach master's level</strong><span>How the four levels work, a twelve-week project plan, and how to read a research paper.</span></a></li>
  </ul>
  <p class="resume" data-resume hidden></p>
</section>

<section class="next-door" aria-labelledby="tower-title">
  <h2 id="tower-title">Next door: the history tower</h2>
  <p>${floorOrder.length} more floors, one for every year from ${lib.first_year} to ${lib.last_year}, with a basement for older ideas. Ride to the year you were born and see what computers could do.</p>
  <p><a class="btn" href="floors.html">Visit the history tower</a> <a class="btn btn-quiet" href="timeline.html">Read the timeline</a></p>
</section>

${today ? `<section class="notice" aria-labelledby="today-title">
  <h2 id="today-title">Latest change</h2>
  <p><time datetime="${today.date}">${prettyDate(today.date)}</time>. ${esc(truncate(today.text, 300))}</p>
  <p><a href="${today.url}">Read the full note</a></p>
</section>` : ""}`;
  emit("index.html", layout({
    out: "index.html", root, title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description: `A free, beginner-friendly library of computing: ${LANGS.length} programming languages and ${FIELDS.length} software fields on ${LEVELS.length} floors, plus ${lib.books.length} full books, from binary to large language models.`,
    main, bodyClass: "page-lobby", wide: true,
    data: { up: LEVELS[0].url, start: lib.start_here.join(" "), floor: "lobby", pos: LOBBY_POS, level: 0 },
  }));
}

// Topic floors, languages and fields -------------------------------------------

const slugId = (s) => slugify(s);

function buildLevel(lv) {
  const root = "../", items = onLevel(lv), i = LEVELS.indexOf(lv);
  const above = LEVELS[i + 1], below = LEVELS[i - 1], isLang = lv.slug === "languages";
  const shelves = isLang ? [...new Set(LANGS.map((l) => l.shelf))].map((name) => [name, LANGS.filter((l) => l.shelf === name)]) : [["On these shelves", items]];
  const spoken = isLang ? [] : [...new Set(items.flatMap((f) => f.languages))].map((x) => langBySlug.get(x)).sort((a, b) => a.order - b.order);
  const step = (x, dir) => x ? `<a class="hall-step" href="${root}${x.url}" ${liftTo(x)} rel="${dir > 0 ? "next" : "prev"}"><span aria-hidden="true">${dir > 0 ? "▲" : "▼"}</span> ${x.number}: ${esc(x.title)}</a>` : dir < 0 ? `<a class="hall-step" href="${root}index.html"><span aria-hidden="true">▼</span> Entrance</a>` : "";
  const main = `<section class="hall-hero" data-hall="floor" data-accent="${lv.accent}">
  <div class="walk-view" aria-hidden="true"><canvas></canvas></div>
  <div class="hall-title"><p class="hall-num">Floor ${lv.number}</p><h1>${esc(lv.title)}</h1><p>${esc(lv.tagline)}. ${countText(lv)}${isLang ? "" : ", each a short read"}.</p></div>
  <nav class="hall-steps" aria-label="Neighbouring floors">${step(above, 1)}${step(below, -1)}</nav>
</section>
<div class="level-body">
<div class="prose level-intro">${render(lv.body, lv.file, root).html}</div>
${isLang ? finder("language", LANGS.length) : ""}
${shelves.map(([name, list]) => `<section class="level-shelf" aria-labelledby="shelf-${slugId(name)}" data-find-group><h2 id="shelf-${slugId(name)}">${esc(name)}</h2>${spineShelf(list, root)}${topicList(list, root)}</section>`).join("\n")}
${spoken.length ? `<section class="level-more" aria-labelledby="spoken-title"><h2 id="spoken-title">Languages used on this floor</h2><div class="chips">${spoken.map((l) => topicChip(l, root)).join("")}</div></section>` : ""}
<section class="level-more" aria-labelledby="full-title"><h2 id="full-title">Full books</h2><p class="muted">Longer courses that teach a subject from zero, with code to run.</p>${progress(lv.books, "Full books read on this floor")}${shelf(lv.books, root)}</section>
</div>
${topicLift(root, lv)}`;
  emit(lv.url, layout({
    out: lv.url, root, title: `${lv.title} · ${SITE_NAME}`, description: truncate(`Floor ${lv.number}: ${lv.title}. ${items.map((t) => t.name).join(", ")}`, 300),
    main, wide: true, bodyClass: "page-level", data: { up: above ? above.url : "", down: below ? below.url : "index.html", level: lv.number },
  }));
  searchIndex.push({ k: "floor", t: lv.title, s: `Floor ${lv.number}: ${lv.tagline}`, u: lv.url });
}

/*
 * The tutor: a ```tutor block in a language or field page becomes one-question-at-a-time practice.
 *   # Skill name -> heading-id     ? question     | a line of code     ~ hint     ! why
 *   * right choice   - wrong choice      or      = typed answer || another accepted answer
 * Three questions per skill, easiest first. Without JavaScript the same questions show as a plain list.
 */
function parseTutor(t) {
  const m = t.body.match(/^```tutor\n([\s\S]*?)\n```$/m);
  if (!m) return null;
  const fail = (msg) => { throw new Error(`${t.file}: tutor block: ${msg}`); };
  const skills = [];
  let q = null;
  for (const line of m[1].split("\n")) {
    if (!line.trim()) continue;
    const mark = line[0], text = line.slice(2);
    if (mark === "#") {
      const [name, at] = text.split(" -> ");
      if (!at) fail(`"${text}" needs " -> heading-id"`);
      skills.push({ name: name.trim(), at: at.trim(), qs: [] });
      q = null;
    } else if (mark === "?") {
      if (!skills.length) fail("a question before the first skill");
      q = { q: text, code: [], right: "", wrong: [], typed: [], hint: "", why: "" };
      skills.at(-1).qs.push(q);
    } else if (!q) fail(`"${line}" is outside a question`);
    else if (mark === "|") q.code.push(text);
    else if (mark === "*") { if (q.right) fail(`two right choices for "${q.q}"`); q.right = text; }
    else if (mark === "-") q.wrong.push(text);
    else if (mark === "=") q.typed = text.split(" || ").map((x) => x.trim());
    else if (mark === "~") q.hint = text;
    else if (mark === "!") q.why = text;
    else fail(`can't read "${line}"`);
  }
  for (const s of skills) {
    if (s.qs.length !== 3) fail(`"${s.name}" has ${s.qs.length} questions, expected 3`);
    for (const x of s.qs) {
      if (!x.hint || !x.why) fail(`"${x.q}" needs a hint (~) and a why (!)`);
      if (x.typed.length ? x.right || x.wrong.length : !x.right || !x.wrong.length) fail(`"${x.q}" needs either = or both * and -`);
    }
  }
  if (skills.length < 4 || skills.length > 10) fail(`${skills.length} skills, expected 4 to 10`);
  return { block: m[0], skills };
}

function tutorHtml(t, tutor, headings, root) {
  const at = new Set(headings.map((h) => h.id));
  const md = (x) => renderInline(x, t.file, root);
  const seen = new Set();
  const skills = tutor.skills.map((s) => {
    if (!at.has(s.at)) throw new Error(`${t.file}: tutor block: no heading with the id "${s.at}"`);
    return { name: s.name, at: s.at, qs: s.qs.map((x) => {
      const id = hash8(x.q + x.code.join("\n"));
      if (seen.has(id)) throw new Error(`${t.file}: tutor block: "${x.q}" appears twice`);
      seen.add(id);
      return { id, q: md(x.q), code: x.code.join("\n"), right: x.right && md(x.right), wrong: x.wrong.map(md), typed: x.typed, hint: md(x.hint), why: md(x.why) };
    }) };
  });
  const plain = skills.map((s) => `<h3>${esc(s.name)}</h3><ol>${s.qs.map((x) => `<li><p>${x.q}</p>${x.code ? `<pre><code>${esc(x.code)}</code></pre>` : ""}<details class="answer"><summary>Show answer</summary><span>${x.right || `<code>${esc(x.typed[0])}</code>`}. ${x.why}</span></details></li>`).join("")}</ol>`).join("");
  const json = JSON.stringify({ topic: t.name, skills }).replace(/</g, "\\u003c");
  return `<div class="tutor" data-tutor="${t.key}"><div class="tutor-plain">${plain}</div><script type="application/json">${json}</script></div>`;
}

function topicChip(t, root) {
  return `<a class="chip chip-topic" href="${root}${t.url}" data-book="${t.key}" title="${esc(t.summary)}"><span class="chip-title">${esc(t.name)}</span></a>`;
}

function buildTopic(t) {
  const root = "../", isLang = t.kind === "language";
  const lv = levelBySlug.get(isLang ? "languages" : t.floor);
  const mates = onLevel(lv), i = mates.indexOf(t);
  const tutor = parseTutor(t);
  const slot = "TUTORSLOT";
  const r = render((tutor ? t.body.replace(tutor.block, () => slot) : t.body).replace(/^[^\n]+\n+/, ""), t.file, root);
  // A text block right after code is what the code prints.
  r.html = r.html.replace(/(<\/code><\/pre><\/div>\n<div class="code-block" data-lang=")Text"/g, '$1Output"');
  if (tutor) r.html = r.html.replace(`<p>${slot}</p>`, () => tutorHtml(t, tutor, r.headings, root));
  // A page with lessons inside its levels is long, so it gets a table of contents.
  const lessons = r.headings.filter((h) => h.depth === 4);
  const toc = lessons.length ? `<details class="toc" open><summary class="toc-title">On this page</summary><nav aria-label="On this page"><ol>${r.headings.filter((h) => h.depth > 1 && h.depth < 5).map((h) =>
    `<li class="toc-${h.depth}"><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ol></nav></details>` : "";
  const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "");
  const usedIn = isLang ? FIELDS.filter((f) => f.languages.includes(t.slug)) : t.languages.map((x) => langBySlug.get(x));
  const near = isLang ? LANGS.filter((l) => l.shelf === t.shelf && l !== t) : mates.filter((f) => f !== t);
  const facts = isLang
    ? row("First appeared", t.year >= lib.first_year && floors.has(String(t.year)) ? `<a href="${root}${floorUrl(String(t.year))}">${t.year}</a>` : t.year) + row("Made by", esc(t.by)) + row("Types", esc(t.typing)) + row("How it runs", esc(t.runs)) + row("Files", `<code>${esc(t.files)}</code>`)
    : row("Floor", `<a href="${root}${lv.url}">${lv.number}: ${esc(lv.title)}</a>`) + row("Languages", usedIn.map((l) => `<a href="${root}${l.url}">${esc(l.name)}</a>`).join(", "));
  const pn = (x, dir) => (x ? `<a class="pn pn-${dir}" href="${root}${x.url}" rel="${dir}"><small>${dir === "prev" ? "← Previous" : "Next →"} on this shelf</small><strong>${esc(x.name)}</strong></a>` : '<span class="pn is-empty"></span>');
  const mark = `<button type="button" class="btn mark-read" data-mark="${t.key}" data-mark-name="${esc(t.name)}" aria-pressed="false"><span class="mark-off">Mark as read</span><span class="mark-on">✓ Read</span></button>`;
  const d = dice(t.slug), leather = `leather-${d(LEATHERS)}`;
  const main = `${crumbs(root, [["Entrance", "index.html"], [`Floor ${lv.number}: ${lv.title}`, lv.url], [t.name]])}
<div class="open-book ${leather}" style="--accent-floor:${lv.accent}">
<div class="open-cover ${leather}" aria-hidden="true"><span>${esc(t.name)}</span></div>
<article class="topic-page">
<header class="topic-head"><h1>${esc(t.name)}</h1><p class="lead">${esc(t.summary)}</p></header>
${climb(t, r.headings, tutor)}
<div class="topic-cols${toc ? " has-toc" : ""}"><div class="prose">${r.html}</div>
<aside class="topic-side" aria-label="At a glance">${toc}<dl class="index-card">${facts}</dl>
${isLang && usedIn.length ? `<h2>Used in</h2><div class="chips">${usedIn.map((x) => topicChip(x, root)).join("")}</div>` : ""}
<h2>${isLang ? "On the same shelf" : "Also on this floor"}</h2><div class="chips">${near.map((x) => topicChip(x, root)).join("")}</div></aside></div>
<section class="topic-full" aria-labelledby="full-title"><h2 id="full-title">Read more in the full books</h2>${shelf(t.books, root)}</section>
<footer class="topic-foot">${mark}<nav class="prev-next" aria-label="Previous and next on this shelf">${pn(mates[i - 1], "prev")}${pn(mates[i + 1], "next")}</nav>
<p class="muted small-print">Something wrong or missing? <a class="ext" rel="noopener" href="${ghBlob(t.file)}">Edit this page on GitHub</a>.</p></footer>
</article></div>
${topicLift(root, lv)}`;
  emit(t.url, layout({
    out: t.url, root, title: `${t.name} · ${SITE_NAME}`, description: truncate(`${t.name}. ${t.summary}`, 300), main, wide: true, bodyClass: "page-topic",
    data: { up: lv.url, down: "index.html", next: mates[i + 1] ? mates[i + 1].url : "", prev: mates[i - 1] ? mates[i - 1].url : "", level: lv.number },
  }));
  searchIndex.push({ k: t.kind, t: t.name, s: t.summary, u: t.url });
  // "Theory", "Code" and the like stand under every level: useless as search results.
  const PARTS = /^(Theory|Worked example|Code|Try it yourself|Common mistakes|Diagram|Research questions|More worked examples|Another program to read|Project for this level)/;
  for (const h of lessons.filter((x) => !PARTS.test(x.text))) searchIndex.push({ k: "section", t: h.text.replace(/^[\d.]+\s*/, ""), s: `${t.name}: a lesson`, u: `${t.url}#${h.id}` });
}

/** The stairs at the top of a topic: jump to your level. */
function climb(t, headings, tutor) {
  const at = headings.filter((h) => /^Level \d:/.test(h.text));
  const deep = headings.find((h) => /^Go deeper/.test(h.text));
  if (at.length !== 4 || !deep) throw new Error(`${t.file}: needs "Level 1:" to "Level 4:" headings and a "Go deeper (MTech / PhD level)" list`);
  const steps = [...at.map((h) => [h.id, h.text.replace(/^Level \d:\s*/, "").replace(/ level$/, "")]), [deep.id, "Research"]];
  return `<nav class="climb" aria-label="Jump to your level"><ol role="list">${steps.map(([id, text], i) => `<li style="--step:${i}"><a href="#${id}">${esc(text)}</a></li>`).join("")}</ol>
${tutor ? `<p class="climb-tutor"><a class="btn btn-accent" href="#${headings.find((h) => /^Test yourself/.test(h.text)).id}">Find my level</a> Already know some ${esc(t.name)}? Five questions tell you where to start.</p>\n`
  : t.kind === "language" && !headings.some((h) => h.depth === 4) ? `<p>This page is a short overview. For lessons from zero, take a full course: ${LANGS.filter(hasCourse).map((l) => `<a href="${l.slug}.html">${esc(l.name)}</a>`).join(", ")}.</p>\n` : ""}<p>Never studied computers? Read <a href="../${GUIDES[0].url}">${esc(GUIDES[0].title)}</a> first. It takes ${GUIDES[0].minutes} minutes.</p></nav>`;
}

/** Guides: how to begin, how to climb and how to read research. */
const guideList = (root) => `<ol class="guide-list" role="list">${GUIDES.map((g) => `<li><a href="${root}${g.url}"><strong>${esc(g.title)}</strong><span>${esc(g.summary)}</span><small>${g.minutes} minutes</small></a></li>`).join("")}</ol>`;

function buildGuides() {
  for (const g of GUIDES) {
    const after = GUIDES[GUIDES.indexOf(g) + 1];
    docPage({
      source: g.file, out: g.url, title: g.title, eyebrow: `Guide ${g.order} of ${GUIDES.length} · ${g.minutes} minutes`, lead: esc(g.summary), md: g.body.replace(/^[^\n]+\n+/, ""),
      crumbsItems: [["Entrance", "index.html"], ["Start here", "start.html"], [g.title]], description: truncate(g.summary, 300),
      postHtml: (html, root) => html + (after ? `<p><a class="btn btn-accent" href="${root}${after.url}">Next: ${esc(after.title)}</a></p>` : `<p><a class="btn btn-accent" href="${root}index.html#lift">Choose a floor</a></p>`),
    });
    searchIndex.push({ k: "guide", t: g.title, s: g.summary, u: g.url });
  }
}

function buildFields() {
  const root = "";
  const main = `${crumbs(root, [["Entrance", "index.html"], ["Fields"]])}
<header class="page-head"><h1>Every software field</h1><p class="lead">${FIELDS.length} kinds of work, grouped by floor. Each page says what the work is, how to learn it, what to build first and which jobs it leads to.</p></header>
${finder("field", FIELDS.length)}
${LEVELS.filter((lv) => lv.slug !== "languages").map((lv) => `<section class="level-shelf" data-find-group aria-labelledby="f-${lv.slug}"><h2 id="f-${lv.slug}"><a href="${lv.url}" ${liftTo(lv)}>${esc(lv.title)}</a> <small class="muted">floor ${lv.number}</small></h2>${topicList(onLevel(lv), root)}</section>`).join("\n")}
${topicLift(root, null)}`;
  emit("fields.html", layout({ out: "fields.html", root, title: `Software fields · ${SITE_NAME}`, description: `${FIELDS.length} software fields explained in plain words, from web development to quantum computing.`, main, wide: true, bodyClass: "page-fields" }));
}

/** The floor directory: every floor with its title, era and books, as one page. */
function buildFloorsIndex() {
  const root = "";
  const row = (key) => {
    const f = floors.get(key);
    return `<li class="dir-row era-${f.era || 0}"><a class="dir-year" href="${floorUrl(key)}" data-ride="${key}">${floorShort(key)}</a><span class="dir-title"><a href="${floorUrl(key)}">${esc(floorFullTitle(f))}</a></span><span class="dir-books">${f.books.length ? f.books.map((id) => chip(id, root)).join("") : '<span class="muted">Empty shelf: new books arrive daily</span>'}</span></li>`;
  };
  const groups = eraGroups().map(({ era, keys }) => `<section class="dir-era era-${era.n}" aria-labelledby="era-${era.n}-title"><h2 id="era-${era.n}-title"><span class="dir-swatch" aria-hidden="true"></span>${esc(era.name)} <small class="muted">${esc(eraLabel(era))}</small></h2>
<ol class="dir-list" role="list">${keys.slice().reverse().map(row).join("")}</ol></section>`).join("\n");
  const main = `${crumbs(root, [["Entrance", "index.html"], ["History tower"]])}
<header class="page-head"><h1>The history tower</h1>
<p class="lead">${floorOrder.length} floors: a basement for ideas before ${lib.first_year}, then one floor for every year up to ${lib.last_year}. Press a year to ride there.</p></header>
<section class="building" aria-label="Take the lift to a year"><div class="building-grid">
    ${tower(root)}
    <div class="lift-console crt">
      ${liftScreen("lobby")}
      ${liftButtons(root)}
    </div>
</div></section>
${groups}
<section class="dir-era" aria-labelledby="era-b-title"><h2 id="era-b-title">Below ground</h2><ol class="dir-list" role="list">${row("basement")}</ol></section>`;
  emit("floors.html", layout({ out: "floors.html", root, title: `History tower · ${SITE_NAME}`, description: "The history of computing, one floor for every year, with the books that explain it.", main, bodyClass: "page-floors", wide: true, data: { floor: "lobby", pos: LOBBY_POS } }));
}

// Start here -----------------------------------------------------------------

function buildStart() {
  const root = "";
  const readme = exists(PATHS.contents) ? read(PATHS.contents) : "";
  const section = (readme.split(/^## Start here.*$/m)[1] || "").split(/^## /m)[0].trim();
  const intro = section ? render(section, PATHS.contents, root).html : "";
  const routes = (lib.routes || []).map((r) => `<details class="route"><summary><span class="route-name">${esc(r.name)}</span><span class="route-count" data-count="${r.books.join(" ")}">${r.books.length} books</span></summary><div class="chips">${r.books.map((id) => chip(id, root)).join("")}</div></details>`).join("");
  const main = `${crumbs(root, [["Entrance", "index.html"], ["Start here"]])}
<header class="page-head"><p class="eyebrow">For complete beginners</p><h1>Start here</h1>
<p class="lead">You need no maths, no code and no experience. Begin with three short guides, then follow the path one book at a time.</p>
${progress(lib.start_here, "Start-here books read")}</header>
<section aria-labelledby="guides-title"><h2 id="guides-title">First, three short guides</h2>${guideList(root)}</section>
<section aria-labelledby="order-title"><h2 id="order-title">Then, the full books in order</h2><div class="prose">${intro}</div></section>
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
  const main = `${crumbs(root, [["Entrance", "index.html"], ["All books"]])}
<header class="page-head"><p class="eyebrow">The catalogue</p><h1>Every book in the library</h1>
<p class="lead">${lib.books.length} books in four wings. The letter on each spine tells you the wing: ${partOrder.map((p) => `<strong>${p}</strong> ${esc(lib.parts[p].name.toLowerCase())}`).join(", ")}.</p>
${progress(lib.books.map((b) => b.id), "Books read in the whole library")}</header>
${legend(root)}
${wings}`;
  emit("catalogue.html", layout({ out: "catalogue.html", root, title: `All books · ${SITE_NAME}`, description: "Every book in the computing library, by wing.", main, bodyClass: "page-catalogue" }));
}

// Floors ---------------------------------------------------------------------

/** A book you can pull off the shelf: spine, cover and top, built with CSS 3D. */
function book3d(id, root, tag = "") {
  const b = books.get(id);
  if (!b) return "";
  const time = b.reading_short || `${b.minutes} min`;
  return `<li class="b3-slot"><a class="book3d part-${b.part}" href="${root}${bookUrl(id)}" data-book="${id}" aria-label="${esc(`${id}: ${b.title}. ${partName(b.part)}, ${time}.${tag ? " " + tag + "." : ""}`)}">
<span class="b3-spine" aria-hidden="true"><b>${id}</b><span>${esc(b.title)}</span></span>
<span class="b3-cover" aria-hidden="true"><b>${id}</b><span>${esc(b.title)}</span><small>${esc(time)}</small></span>
<span class="b3-top" aria-hidden="true"></span>
<span class="b3-tag" aria-hidden="true">${id} · ${esc(b.title)}</span>
<span class="b3-read" aria-hidden="true">✓</span></a></li>`;
}

/** First code block of the floor's "Try this" section, for the screen on the room's wall. */
function tryThisCode(md) {
  const sec = (md.split(/^## Try this.*$/m)[1] || "");
  const m = sec.match(/```[^\n]*\n([\s\S]*?)```/);
  return m ? m[1].trimEnd() : "";
}

function nearestWithBooks(idx, step) {
  for (let i = idx + step; i >= 0 && i < floorOrder.length; i += step) {
    if (floors.get(floorOrder[i]).books.length) return floorOrder[i];
  }
  return null;
}

function buildFloor(key) {
  const root = "../";
  const out = floorUrl(key);
  const isRef = key === "reference";
  const f = isRef ? { key, events: [], books: lib.reference_wing, new_books: lib.reference_wing, landing: false, era: null, story: null, title: "The reference wing" } : floors.get(key);
  const idx = floorOrder.indexOf(key);
  const below = isRef ? null : idx > 0 ? floorOrder[idx - 1] : null;
  const above = isRef ? null : idx < floorOrder.length - 1 ? floorOrder[idx + 1] : null;
  const era = f.era ? eras.get(f.era) : null;
  const level = key === "basement" ? "Below ground" : isRef ? "Side wing" : `Floor ${f.year - lib.first_year + 1} of ${lib.last_year - lib.first_year + 1}`;
  const title = isRef ? "The reference wing" : floorFullTitle(f);
  const short = isRef ? "Books not tied to one year" : floorShortTitle(f);

  // The story on the wall: the floor file, minus its front matter, headings one level down.
  let storyMd = "", storyHtml = "", firstPara = "";
  if (f.story && exists(f.story)) {
    storyMd = read(f.story).replace(/^---\n[\s\S]*?\n---\n*/, "");
    firstPara = stripMd((storyMd.split(/\n\s*\n/).find((x) => x.trim() && !x.startsWith("#")) || "").trim());
    storyHtml = render(storyMd.replace(/^(#{2,5})\s/gm, "#$1 "), f.story, root).html
      // "**M5, C from scratch**: ..." in the list becomes a link to the book.
      .replace(/<li><strong>([MCGT]\d+),\s*([\s\S]*?)<\/strong>/g, (m, id, rest) => books.has(id)
        ? `<li><a class="story-book part-${id[0]}" href="${root}${bookUrl(id)}"><strong>${id}, ${rest}</strong></a>` : m);
  }
  const code = storyMd ? tryThisCode(storyMd) : "";

  const shelfBooks = f.books;
  const bookcase = shelfBooks.length
    ? `<div class="bookcase"><ul class="bookcase-shelf" role="list" aria-label="Books on this floor">${shelfBooks.map((id) => book3d(id, root, !isRef && f.new_books.includes(id) ? "First shelved here" : "")).join("")}</ul></div>`
    : `<div class="bookcase is-empty"><div class="empty-shelf"><p class="glow">Empty shelf</p><p>New books arrive daily. Until then, read the story on the wall${nearestWithBooks(idx, -1) || nearestWithBooks(idx, 1) ? " or ride to a floor nearby that has books" : ""}.</p></div></div>`;

  const room = `<section class="room-scene era-${f.era || 0}" aria-labelledby="room-title">
<h2 id="room-title" class="visually-hidden">Inside the room: ${shelfBooks.length ? `${plural(shelfBooks.length, "book")} on the shelf` : "an empty shelf"}</h2>
<div class="room">
  <div class="wall wall-back">
    <p class="wall-sign" aria-hidden="true"><span>${esc(floorShort(key))}</span>${esc(short)}</p>
    ${bookcase}
  </div>
  <div class="wall wall-left" aria-hidden="true"><div class="wall-plaque"><small>${esc(era ? era.name : level)}</small><strong>${esc(floorShort(key))}</strong><p>${esc(truncate(firstPara || short, 150))}</p></div></div>
  <div class="wall wall-right" aria-hidden="true"><div class="wall-crt"><small>Try this</small><pre>${esc(code ? code.split("\n").slice(0, 7).join("\n") : "print(\"hello, " + floorShort(key) + "\")")}</pre></div></div>
  <div class="room-floor" aria-hidden="true"></div>
  <div class="room-ceiling" aria-hidden="true"><span class="lamp"></span></div>
</div>
<div class="lift-doors" aria-hidden="true"><span></span><span></span></div>
</section>`;

  const plaques = f.events.length ? `<section aria-labelledby="plaques-title"><h2 id="plaques-title">${key === "basement" ? "What was discovered down here" : `On the timeline for ${key}`}</h2>
<ul class="plaques" role="list">${f.events.map((e) => `<li class="plaque${e.highlight ? " is-highlight" : ""}"><span class="plaque-date">${esc(e.label)}</span><p class="plaque-text">${esc(e.text)}</p>${(e.books.length || e.planned.length) ? `<div class="chips"><span class="chips-label">Read about it:</span>${e.books.map((id) => chip(id, root)).join("")}${e.planned.map((p) => `<span class="chip chip-planned" title="On the list of books still to write"><span class="chip-id">Soon</span><span class="chip-title">${esc(p)}</span></span>`).join("")}</div>` : ""}</li>`).join("\n")}</ul></section>` : "";

  const wallText = storyHtml ? `<section class="wall-text" aria-labelledby="story-title"><h2 id="story-title">The story on the wall</h2><div class="prose">${storyHtml}</div>
<p class="muted small-print">This floor is written in <a class="ext" rel="noopener" href="${ghBlob(f.story)}">${esc(f.story)}</a>. The daily update adds to it.</p></section>` : "";

  const refNote = isRef ? `<section class="wall-text"><h2 id="story-title">About this wing</h2><p>These books are about choices and practice rather than one moment in time, so they stand in a side wing instead of on a year's floor.</p></section>` : "";

  const lift = `<nav class="floor-lift" aria-label="Neighbouring floors">
${below ? `<a class="lift-btn" href="${root}${floorUrl(below)}" rel="prev" data-floor="${below}" data-pos="${floorPos(below)}" data-label="${floorShort(below)}" aria-label="Down to ${esc(floorLabel(below))}"><span aria-hidden="true">▼</span> ${floorShort(below)}</a>` : `<span class="lift-btn is-off" aria-hidden="true">▼</span>`}
<a class="lift-btn lift-lobby" href="${root}index.html" data-floor="lobby" data-pos="${LOBBY_POS}" data-label="G" aria-label="Back to the lobby">G</a>
${above ? `<a class="lift-btn" href="${root}${floorUrl(above)}" rel="next" data-floor="${above}" data-pos="${floorPos(above)}" data-label="${floorShort(above)}" aria-label="Up to ${esc(floorLabel(above))}">${floorShort(above)} <span aria-hidden="true">▲</span></a>` : `<span class="lift-btn is-off" aria-hidden="true">▲</span>`}
</nav>`;

  const main = `<div class="floor-layout">
${liftPanel(root, key)}
<div class="floor-main">
${crumbs(root, [["Entrance", "index.html"], ["History tower", "floors.html"], [floorLabel(key)]])}
<header class="floor-head era-${f.era || 0}">
  <div class="floor-badge crt" aria-hidden="true"><small>${esc(level)}</small><strong class="glow">${esc(floorShort(key))}</strong></div>
  <div class="floor-titles">
    <p class="eyebrow">${era ? `${esc(era.name)} · ${esc(eraLabel(era))}` : key === "basement" ? "Where the ideas started" : "Off the main lift"}</p>
    <h1>${esc(title)}</h1>
    <p class="lead">${shelfBooks.length ? `${plural(shelfBooks.length, "book")} on the shelf` : "An empty shelf for now"}${f.events.length ? ` · ${plural(f.events.length, "event")} on the timeline` : ""}.</p>
  </div>
  ${isRef ? "" : lift}
</header>
${room}
${shelfBooks.length ? progress(shelfBooks, "Books read on this floor") : ""}
${wallText}${refNote}${plaques}
</div></div>
${liftCall(root, key)}`;

  const desc = firstPara ? `${title}. ${firstPara}` : f.events.length ? `${title}: ${f.events.map((e) => e.text).join("; ")}` : `${title} in the computing library.`;
  emit(out, layout({
    out, root, title: `${title} · ${SITE_NAME}`, description: truncate(desc, 300), main, wide: true,
    bodyClass: `page-floor${f.landing ? " is-landing" : ""}`,
    data: { up: above ? floorUrl(above) : "", down: below ? floorUrl(below) : "", floor: key, pos: isRef ? LOBBY_POS : floorPos(key) },
    noindex: !!f.landing,
  }));
  if (!isRef) searchIndex.push({ k: "floor", t: title, s: truncate(firstPara || booksText(f.books), 160), u: out });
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
${crumbs(root, [["Entrance", "index.html"], ["History tower", "floors.html"], [floorLabel(fl), floorUrl(fl)], [`${b.id}: ${b.title}`]])}
<header class="book-head">
  <p class="eyebrow"><span class="part-badge part-${b.part}">${b.part}</span> ${esc(partName(b.part))}${b.section && b.section !== partName(b.part) ? ` · ${esc(b.section)}` : ""}</p>
  <h1><span class="book-head-id">${b.id}</span> ${esc(b.title)}</h1>
  ${metaHtml ? `<p class="book-meta-line">${metaHtml}</p>` : ""}
  <div class="book-actions">
    <button type="button" class="btn btn-accent mark-read" data-mark="${b.id}" aria-pressed="false"><span class="mark-off">Mark as read</span><span class="mark-on">✓ Read</span></button>
    <a class="btn" href="${root}${floorUrl(fl)}"${fl !== "reference" ? ` data-floor="${fl}" data-pos="${floorPos(fl)}" data-label="${floorShort(fl)}"` : ""}><span aria-hidden="true">▲▼</span> Back to ${esc(floorLabel(fl).replace(/^Floor /, "floor "))}</a>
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
  <p class="back-to-floor"><a class="btn" href="${root}${floorUrl(fl)}">Back to the shelf on ${esc(floorLabel(fl).replace(/^Floor /, "floor "))}</a> <a class="btn btn-quiet" href="${root}index.html">Back to the lobby</a></p>
</footer>
</article>
</div>
${liftCall(root, fl)}`;

  const desc = parts.learn.length ? `${b.title}. ${parts.learn.map(stripMd).join("; ")}` : b.title;
  emit(out, layout({
    out, root, title: `${b.id}: ${b.title} · ${SITE_NAME}`, description: truncate(desc, 300), main, wide: true,
    bodyClass: `page-book part-${b.part}`,
    data: {
      book: b.id, floor: fl, pos: fl === "reference" ? LOBBY_POS : floorPos(fl),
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
<div class="prose">${html}</div>
${liftCall(root, "")}`;
  emit(out, layout({ out, root, title: `${title} · ${SITE_NAME}`, description, main, bodyClass }));
  return r.headings;
}

function buildTimeline() {
  if (!exists(PATHS.timeline)) return;
  // Link each year cell to its floor.
  const lines = read(PATHS.timeline).split("\n").map((line) => {
    const m = line.match(/^\|\s*([^|]+?)\s*\|(.*)$/);
    if (!m || /^:?-{2,}/.test(m[1]) || /^(year|date)$/i.test(m[1])) return line;
    const y = parseYear(m[1]);
    const key = y === null ? null : yearToFloor(y);
    if (!key) return line;
    return `| [${m[1]}](site:${floorUrl(key)}) |${m[2]}`;
  });
  docPage({
    source: PATHS.timeline, out: "timeline.html", title: "The timeline", eyebrow: "The whole story on one page",
    lead: "Every event in the library, oldest first. Press a year to visit its floor, or a label to open the book that explains it.",
    md: lines.join("\n"), crumbsItems: [["Entrance", "index.html"], ["Timeline"]],
    description: "The history of computing from binary to large language models, year by year.", bodyClass: "page-doc page-timeline",
  });
}

function buildGlossary() {
  if (!exists(PATHS.glossary)) return;
  const known = new Set(books.keys());
  const lines = read(PATHS.glossary).split("\n").map((line) => {
    const m = line.match(/^(\s*[-*]\s+\*\*.+?:\*\*\s*.+?)\s*\(([^()]*)\)\s*$/);
    if (!m) return line;
    const ids = m[2].split(/\s*,\s*/);
    if (!ids.every((x) => known.has(x.trim()))) return line;
    return `${m[1]} <span class="term-refs">(${ids.map((x) => `[${x.trim()}](site:${bookUrl(x.trim())})`).join(", ")})</span>`;
  });
  // A raw <span> would be escaped by safeHtml, so mark it and swap after rendering.
  const md = lines.join("\n").replace(/<span class="term-refs">/g, "⟦refs⟧").replace(/<\/span>/g, "⟦/refs⟧");
  docPage({
    source: PATHS.glossary, out: "glossary.html", title: "Glossary", eyebrow: "Plain-English definitions",
    lead: "Every technical word in the library, explained in one line, with the book that explains it properly.",
    md, crumbsItems: [["Entrance", "index.html"], ["Glossary"]],
    description: "Plain-English definitions of computing and AI words, each linked to the book that explains it.", bodyClass: "page-doc page-glossary",
    postHtml: (html) => html
      .replace(/⟦refs⟧/g, '<span class="term-refs">').replace(/⟦\/refs⟧/g, "</span>")
      .replace(/<li><strong>([\s\S]*?):<\/strong>/g, (m, term) => `<li id="term-${slugify(stripTags(term))}"><strong>${term}:</strong>`),
  });
  for (const g of lib.glossary) searchIndex.push({ k: "term", t: g.term, s: g.definition, u: `glossary.html#term-${slugify(g.term)}` });
}

function buildDocs() {
  if (exists(PATHS.contents)) docPage({
    source: PATHS.contents, out: "contents.html", title: "Table of contents", eyebrow: "Every book, in reading order",
    lead: "Every lesson, guide and track, the Start-here path and the suggested routes.",
    md: read(PATHS.contents), crumbsItems: [["Entrance", "index.html"], ["Table of contents"]],
    description: "The table of contents of the From binary to LLMs computer science manual.",
  });
  if (exists(PATHS.topics)) docPage({
    source: PATHS.topics, out: "topics.html", title: "Books still to write", eyebrow: "The topic list",
    lead: "The daily update takes the next unticked item from this list and writes it.",
    md: read(PATHS.topics), crumbsItems: [["Entrance", "index.html"], ["Books still to write"]],
    description: "The list of books and topics still to be written for the computing library.",
  });
  if (exists("CHANGELOG.md")) docPage({
    source: "CHANGELOG.md", out: "changelog.html", title: "Changelog", eyebrow: "What was added, by date",
    md: read("CHANGELOG.md"), crumbsItems: [["Entrance", "index.html"], ["Changelog"]],
    description: "What was added to the computing library, by date.",
  });
  // Daily notes.
  const ups = lib.updates || [];
  const list = ups.length ? `\n\n## All daily notes\n\n${ups.map((u) => `- [${u.date}: ${u.title.replace(/[[\]]/g, "")}](${u.date}.md)`).join("\n")}\n`
    : "\n\n## All daily notes\n\nNo daily notes yet. The first one appears after the next daily update.\n";
  docPage({
    source: `${PATHS.updates}/README.md`, out: "updates.html", title: "Daily notes", eyebrow: "What changed in tech and AI",
    md: (exists(`${PATHS.updates}/README.md`) ? read(`${PATHS.updates}/README.md`) : "# Daily updates\n") + list,
    crumbsItems: [["Entrance", "index.html"], ["Daily notes"]],
    description: "A short note each day on what changed in tech and AI, tied to the books that explain it.",
  });
  ups.forEach((u, i) => docPage({
    source: u.path, out: `updates/${u.date}.html`, title: u.title, eyebrow: `Daily note · ${prettyDate(u.date)}`,
    md: read(u.path) + `\n\n---\n\n${ups[i + 1] ? `**Older:** [${ups[i + 1].date}](${ups[i + 1].date}.md) · ` : ""}${ups[i - 1] ? `**Newer:** [${ups[i - 1].date}](${ups[i - 1].date}.md) · ` : ""}[All daily notes](README.md)\n`,
    crumbsItems: [["Entrance", "index.html"], ["Daily notes", "updates.html"], [u.date]],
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
  files.set("assets/hall.js", HALL);
  files.set("assets/favicon.svg", FAVICON);
  for (const [name, from] of Object.entries(FONTS)) files.set(`assets/fonts/${name}`, fs.readFileSync(path.join(ROOT, "node_modules", "@fontsource", from)));
  searchIndex.sort((a, b) => (a.u < b.u ? -1 : a.u > b.u ? 1 : a.t < b.t ? -1 : a.t > b.t ? 1 : 0));
  files.set("assets/search-index.json", JSON.stringify({ version: 1, items: searchIndex }) + "\n");

  const urls = [...new Set(sitemap)].sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a < b ? -1 : 1));
  const loc = (u) => `${SITE_URL}/${publicPath(u)}`;
  files.set("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n${SITE_URL ? "" : "<!-- Set library.siteUrl in package.json (or the SITE_URL variable) to make these addresses absolute. Vercel builds fill it in by themselves. -->\n"}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(loc(u))}</loc></url>`).join("\n")}\n</urlset>\n`);
  // Vercel settings. The Vercel project's Root Directory is site/, so its vercel.json lives here.
  files.set("vercel.json", JSON.stringify({
    $schema: "https://openapi.vercel.sh/vercel.json",
    framework: null,
    installCommand: "echo 'prebuilt site, nothing to install'",
    buildCommand: "echo 'prebuilt site, nothing to build'",
    outputDirectory: ".",
    cleanUrls: true,
    trailingSlash: false,
    headers: [
      { source: "/(.*)", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ] },
      { source: "/assets/(.*)\\.(css|js)", headers: [{ key: "Cache-Control", value: "public, max-age=3600" }] },
      { source: "/assets/fonts/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
    ],
  }, null, 2) + "\n");
  files.set("robots.txt", `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ""}`);

  let written = 0, unchanged = 0, removed = 0;
  for (const [rel, content] of [...files.entries()].sort()) {
    const full = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    if (fs.existsSync(full) && fs.readFileSync(full).equals(Buffer.from(content))) { unchanged++; continue; }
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
for (const lv of LEVELS) buildLevel(lv);
for (const t of [...LANGS, ...FIELDS]) buildTopic(t);
buildGuides();
buildFields();
buildFloorsIndex();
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
  `${LEVELS.length} topic floors · ${LANGS.length} languages · ${FIELDS.length} fields · ${lib.floors.length} year floors (${lib.floors.filter((f) => f.landing).length} landings) · ${lib.books.length} books · ${searchIndex.length} search entries` +
  (SITE_URL ? ` · site address ${SITE_URL}` : " · no site address set (sitemap uses relative paths)"));
for (const w of [...new Set(warnings)].sort()) console.warn("  warning:", w);
