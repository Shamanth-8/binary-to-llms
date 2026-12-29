# The library: how the website is built

The Markdown manual is also a website that works like a real library building.
The Markdown files stay the source of truth. The build turns them into plain HTML pages in `site/`:
no framework, no server code, no database, nothing loaded from other websites.

| In the building | In the files |
|---|---|
| **Floor** | One year of computing history, 1936 to today. Years before 1936 share the **Basement**. One page each: `site/floors/1972.html`. |
| **Plaque** | One row of [timeline.md](../timeline.md) for that year ("1972: The C language; Pong"). |
| **Book** | One lesson file: M main path, C CS core, G language guides, T tracks. One page each: `site/books/M5.html`. |
| **Shelf** | The books a floor's plaques point to. A book can stand on several floors; "First shelved here" marks the floor where its story starts. |
| **Landing** | A year with no events and no books yet. A thin line in the lift, a small dark button in the lobby. It fills in as the timeline grows. |
| **Wings** | Every book of one part (M, C, G or T), plus a **Reference wing** (`site/floors/reference.html`) for books not tied to a year. |
| **Lift** | The panel beside every floor, the big button panel in the lobby, and the ▼ G ▲ buttons. |
| **Information desk** | Timeline, glossary, table of contents (README), topic list, changelog and daily notes, each as its own page. |

## The pipeline

```
lessons, timeline.md, glossary.md, README.md, updates/*.md
        │
        ▼  python3 library/build_library.py      (the catalogue: what is on which floor)
library/library.json
        │
        ▼  npm run build  =  node scripts/build.mjs   (renders every page)
site/   index.html, start.html, catalogue.html, timeline.html, glossary.html, contents.html,
        topics.html, changelog.html, updates.html, updates/<date>.html, 404.html,
        floors/<year>.html, floors/basement.html, floors/reference.html, books/<ID>.html,
        sitemap.xml, robots.txt, assets/{style.css, app.js, favicon.svg, search-index.json}
        │
        ▼  npm run check  =  node scripts/check-site.mjs  (links, anchors, pages, JSON, sitemap)
```

`npm run build` runs the Python step itself when `python3` exists, and otherwise uses the committed `library.json`
(some hosting services have no Python). Both steps are **deterministic**: the same Markdown always gives the same
files, byte for byte, nothing depends on the clock, and files are only rewritten when their content changes.
Pages that are no longer produced (for example a renamed book) are deleted from `site/`. So a day's commit only
shows the pages that really changed.

## Files

| File | What it does |
|---|---|
| [`build_library.py`](build_library.py) | Reads the Markdown and writes `library.json`. Python 3 standard library only. `--check` exits with an error if `library.json` is out of date. |
| [`library.json`](library.json) | The catalogue: floors, events, books, start-here path, routes, glossary. **Generated: don't edit it by hand.** |
| [`../scripts/build.mjs`](../scripts/build.mjs) | Renders every page into `site/` with [marked](https://marked.js.org/) (Markdown) and [highlight.js](https://highlightjs.org/) (code colours), both pinned in `package.json`. |
| [`../scripts/check-site.mjs`](../scripts/check-site.mjs) | Checks the built site: every internal link, asset and `#anchor`, links into this repository on GitHub, one page per book and floor, valid JSON and sitemap. |
| [`../theme/style.css`](../theme/style.css) | All the looks: wood, brass, CRT screens and neon; light and dark; phone layouts; print; reduced motion. |
| [`../theme/app.js`](../theme/app.js) | Small extras on top of working HTML: read marks, search, keyboard lift, theme switch, reading progress, copy buttons. |
| [`../site/`](../site/) | The built website. **Generated and committed**, so the HTML pages are in the repository. Don't edit it by hand. |
| [`../vercel.json`](../vercel.json), [`../amplify.yml`](../amplify.yml) | Hosting settings for Vercel and AWS Amplify (see the README's Deploy section). |
| [`../.github/workflows/build.yml`](../.github/workflows/build.yml) | On every push and pull request: install, catalogue check, build, link check, and a check that the committed `site/` matches the Markdown. |
| [`../index.html`](../index.html) | Only forwards to `site/index.html`, for servers that show the repository root. |

## What a reader gets on each page

- **Lobby:** a welcome screen, today's update (newest daily note or changelog line), the lift panel with every year grouped by era,
  the Start-here books, the four wings (M, C, G, T) and how to use the library.
- **Floor:** brass plaques for that year's events, each linking to the books that explain it; the shelf of books; ▼ G ▲ lift buttons;
  the full lift beside it. A landing says it is empty and offers the nearest floors with content.
- **Book:** breadcrumbs (Lobby › Floor › Book), the lesson rendered with coloured code and a copy button on every code block,
  a table of contents that follows the scroll, a reading progress bar, **In plain words** (the lesson's own "What you'll learn" list),
  a **Real-life example** box when the lesson contains one, "Read first", the floors the book stands on, its code folders on GitHub,
  **Mark as read**, and previous / next along the Start-here path (or along its wing for books not on that path).
  "Check yourself" answers stay folded until clicked.
- **Everywhere:** search (press `/`) over books, chapters, glossary words and timeline events; light and dark mode (`t`);
  keyboard lift (`[` and `]`, or `j` and `k`); help (`?`). Read marks are kept only in the reader's own browser.

Links between lessons become links between pages. Links into `code/` open the folder on GitHub. Any other repository file opens on GitHub.

## Writing for the library

A book is any `.md` file outside `code/`, `library/`, `updates/`, `site/`, `theme/` and `scripts/` whose first line is
`# Lesson M4: Title`, `# CS Core C3: Title`, `# Guide G1: Title` or `# Track T8: Title`. Use the standard opening:

```markdown
# Track T14: Quantum computing

**For:** ... · **Before this:** [CS Core 10](../cs-core/C10-cryptography.md) · **Era:** 1980 to today · **Time to read:** about 50 minutes

## What you'll learn

- First thing, in plain words
- Second thing
```

- The **What you'll learn** list becomes the "In plain words" box at the top of the page, so write it for someone who has never coded.
- A **real-life example** is found, never invented: a section whose heading says "worked example", "real-life" or "everyday example";
  a paragraph that starts with `**Worked example.**`; a paragraph that starts with "Imagine", "Picture" or "Think of"; or, clearest of all,
  a blockquote:

  ```markdown
  > **Real-life example:** When you pay with UPI, your phone and the bank ...
  ```

  Other labelled blockquotes become coloured callouts too: `> **Warning:**`, `> **Tip:**`, `> **Rule of thumb:**`, `> **Note:**`.
- Answers written as `*(Answer: ...)*` or `<details><summary>Answer</summary> ... </details>` fold away until clicked.
- Only a few HTML tags are allowed inside Markdown (`details`, `summary`, `kbd`, `sub`, `sup`, `br` and similar, without attributes).
  Anything else is shown as text.

## The daily job

Each daily update edits Markdown, then rebuilds and commits:

1. Write or extend the lesson as usual. A new book needs the standard opening above.
2. Add or update the rows in `timeline.md` that link to it. That is what puts it on a floor; a new row for an empty year turns that landing into a floor.
3. Add new words to `glossary.md` in the usual `- **Term:** definition. (T14)` form, and a dated line to `CHANGELOG.md`
   (and a note in `updates/YYYY-MM-DD.md` if there is news). The newest of these shows as "Today's update" in the lobby.
4. Run, from the repository folder:

   ```bash
   python3 library/build_library.py   # read any warnings it prints
   npm run build                      # (npm ci first on a fresh machine)
   npm run check                      # must say "site check passed"
   ```

5. Commit the Markdown, `library/library.json` **and** `site/` together. Vercel or Amplify redeploys by itself after the push.

Nothing in `theme/` or `scripts/` needs to change when books or floors are added.

## Site address

The pages use relative links, so they work at a domain's root, under a sub-folder (GitHub Pages) or from a local server.
Only `sitemap.xml` and the canonical links need the full address. The build takes it from, in order: the `SITE_URL` variable,
Vercel's own production address, Amplify's branch address, then `library.siteUrl` in `package.json`.
With none of them (for example on your own computer) the sitemap uses paths starting with `/`.

## Run it on your own computer

```bash
npm install
npm run build
python3 -m http.server 8000 -d site    # or: npx serve site
```

Open <http://localhost:8000>. Search needs a web server like this; every other part also works when a page is opened straight from the disk.
