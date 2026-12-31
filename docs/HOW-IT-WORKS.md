# The library: how the website is built

The Markdown in `content/` is also a website that works like a real library building.
The Markdown files stay the source of truth. The build turns them into plain HTML pages in `site/`:
no framework, no server code, no database, nothing loaded from other websites. The 3D tower, the lift ride
and the rooms are CSS and a little JavaScript on top of ordinary links, so every page also works without them.

| In the building | In the files |
|---|---|
| **Floor** | One year of computing history, 1936 to today, written in [content/floors/](../content/floors/) (`1972.md`). Years before 1936 share the **Basement** (`basement.md`). One room each: `site/floors/1972.html`. |
| **Wall text** | The floor file's story, its "On this floor" list and its "Try this" code, shown on the room's wall. |
| **Plaque** | One row of [timeline.md](../content/reference/timeline.md) for that year ("1972: The C language; Pong"). |
| **Book** | One lesson file in [content/books/](../content/books/): M main path, C CS core, G language guides, T tracks. One page each: `site/books/M5.html`. |
| **Shelf** | The books in the floor file's `books:` list, then any others the timeline links from that year. A book can stand on several floors; "First shelved here" marks the floor where its story starts. |
| **Empty shelf** | A floor whose `books:` list is empty and whose timeline rows link no book. The room shows its story and a sign that new books arrive daily. |
| **Landing** | A year with no floor file, no events and no books. Kept out of search engines until it gets content. |
| **Wings** | Every book of one part (M, C, G or T), plus a **Reference wing** (`site/floors/reference.html`) for books not tied to a year. |
| **Lift** | The tower and button panel in the lobby, the narrow lift beside every room, the ▼ G ▲ buttons and the **Lift** button in the corner of every reading page. |
| **Information desk** | Floor directory, timeline, glossary, table of contents, topic list, changelog and daily notes, each as its own page. |

## The entrance, the lift and the topic floors

- `content/topic-floors/`, `content/languages/`, `content/fields/` and `content/guides/` are read by `scripts/build.mjs` directly: front
  matter first, then Markdown. They become `library/`, `languages/`, `fields/` and `guides/` on the site.
- `web/scene/hall.js` draws the 3D parts with three.js: the walk through the entrance, the hall on each floor, and the cut-open
  building whose lift goes where you point. The build bundles it with esbuild into `site/assets/hall.js`. It loads only on pages that
  use it, and pauses when it is off the screen.
- `web/theme/library.js` connects the scene to the page. Without JavaScript or WebGL the same content shows as a plain page with a
  drawn building, and with "reduce motion" switched on nothing moves by itself.
- The title fonts are copied from npm packages, so the site loads nothing from other websites.

## The pipeline

```
content/floors/*.md, content/books/**, content/reference/*.md, content/updates/*.md
        │
        ▼  python3 scripts/build_library.py      (the catalogue: what is on which floor)
scripts/library.json
        │
        ▼  npm run build  =  node scripts/build.mjs   (renders every page)
site/   index.html, floors.html, start.html, catalogue.html, timeline.html, glossary.html, contents.html,
        topics.html, changelog.html, updates.html, updates/<date>.html, 404.html,
        floors/<year>.html, floors/basement.html, floors/reference.html, books/<ID>.html,
        sitemap.xml, robots.txt, assets/{style.css, app.js, favicon.svg, search-index.json}
        │
        ▼  npm run check  =  node scripts/check-site.mjs  (links, anchors, pages, JSON, sitemap)
```

`npm run build` runs the Python step itself when `python3` exists, and otherwise uses the committed `scripts/library.json`
(some hosting services have no Python). Both steps are **deterministic**: the same Markdown always gives the same
files, byte for byte, nothing depends on the clock, and files are only rewritten when their content changes.
Pages that are no longer produced (for example a renamed book) are deleted from `site/`. So a day's commit only
shows the pages that really changed.

## Files

| File | What it does |
|---|---|
| [`scripts/build_library.py`](../scripts/build_library.py) | Reads the Markdown and writes `scripts/library.json`. Python 3 standard library only. `--check` exits with an error if `library.json` is out of date. |
| [`scripts/library.json`](../scripts/library.json) | The catalogue: floors (title, era, books, story file), events, books, start-here path, routes, glossary. **Generated: don't edit it by hand.** |
| [`scripts/build.mjs`](../scripts/build.mjs) | Renders every page into `site/` with [marked](https://marked.js.org/) (Markdown) and [highlight.js](https://highlightjs.org/) (code colours), both pinned in `package.json`. |
| [`scripts/check-site.mjs`](../scripts/check-site.mjs) | Checks the built site (every internal link, asset and `#anchor`, links into this repository on GitHub, one page per book and floor, valid JSON and sitemap) and every relative link in the Markdown. |
| [`scripts/check-examples.mjs`](../scripts/check-examples.mjs) | Runs the code on the language pages and compares its output with the page. Not part of the build. |
| [`web/theme/tutor.js`](../web/theme/tutor.js), [`tutor.css`](../web/theme/tutor.css) | The tutor on course pages. Its questions are the `tutor` block in the page's Markdown. Without JavaScript they show as a list with folded answers. |
| [`web/theme/style.css`](../web/theme/style.css) | The base looks: wood, brass, CRT screens and neon; light and dark; phone layouts; print. |
| [`web/theme/library-3d.css`](../web/theme/library-3d.css) | The 3D building: the tower and lift console, the rooms, the books you pull off the shelf, the lift doors. |
| [`web/theme/app.js`](../web/theme/app.js) | Small extras on top of working HTML: read marks, search, keyboard shortcuts, theme switch, reading progress, copy buttons. |
| [`web/theme/lift.js`](../web/theme/lift.js) | The lift ride: the cabin moves, the display counts the years, the doors close, then the floor opens. |
| [`site/`](../site/) | The built website. **Generated and committed**, so the HTML pages are in the repository. Don't edit it by hand. |
| [`site/vercel.json`](../site/vercel.json) | Hosting settings for Vercel (see [DEPLOY.md](DEPLOY.md)). |
| [`.github/workflows/build.yml`](../.github/workflows/build.yml) | On every push and pull request: install, catalogue check, build, link check, and a check that the committed `site/` matches the Markdown. |

The build bundles every `.css` file in `web/theme/` into `site/assets/style.css` (`style.css` first) and every `.js` file into
`site/assets/app.js` (`app.js` first), so a new theme file needs no change to the build.

## What a reader gets on each page

- **Lobby:** a welcome screen; the building seen from outside, a CSS 3D tower with one storey per floor and a glass lift shaft;
  the lift console beside it, with a pixel display and one button per floor grouped by era (hover or focus a button to see the
  floor's title and books, press it to ride); today's update; the Start-here books; the four wings (M, C, G, T).
- **Floor:** a room in CSS 3D. The back wall holds the bookcase, where every book is a spine you can pull out (hover or focus)
  and open (click). The side walls carry the year's plaque and a screen with the "Try this" code. Below the room: the full wall
  text from the floor file, the brass timeline plaques and the narrow lift. A floor with no books shows an empty-shelf sign.
- **Book:** breadcrumbs (Lobby › Floors › Floor › Book), the lesson rendered with coloured code and a copy button on every code block,
  a table of contents that follows the scroll, a reading progress bar, **In plain words** (the lesson's own "What you'll learn" list),
  a **Real-life example** box when the lesson contains one, "Read first", the floors the book stands on, its code folders on GitHub,
  **Mark as read**, previous / next along the Start-here path (or along its wing), **Back to the floor**, and the **Lift** button.
  "Check yourself" answers stay folded until clicked.
- **Everywhere:** search (press `/`) over books, floors, chapters, glossary words and timeline events; light and dark mode (`t`);
  keyboard lift (`↑` and `↓` on lift buttons, `Enter` to ride; `[` and `]` anywhere); help (`?`). Read marks are kept only in the reader's own browser.
- **Phones:** the lift becomes a vertical list showing each floor's year, title and books; rooms flatten into a grid of books.
  **Reduced motion:** the lift moves instantly and the doors stay open.

Links between lessons become links between pages. Links to a floor file open that floor. Links into `code/` open the folder on GitHub.
Any other repository file opens on GitHub.

## Writing for the library

The writing style, the standard opening of a book, callouts and how to add a book or a floor are in [CONTRIBUTING.md](CONTRIBUTING.md).

## The daily job

See "The daily update" in [CONTRIBUTING.md](CONTRIBUTING.md). In short: edit Markdown in `content/`, run
`npm run build` and `npm run check`, and commit the Markdown, `scripts/library.json` and `site/` together.
Nothing in `web/` or `scripts/` needs to change when books or floors are added.

## Site address

The pages use relative links, so they work at a domain's root, under a sub-folder (GitHub Pages) or from a local server.
Only `sitemap.xml` and the canonical links need the full address. The build takes it from, in order: the `SITE_URL` variable,
Vercel's own production address, then `library.siteUrl` in `package.json`.
With none of them (for example on your own computer) the sitemap uses paths starting with `/`.

## Run it on your own computer

```bash
npm ci
npm run build
npm run serve    # or: python3 -m http.server 8000 -d site
```

Open <http://localhost:8000>. Search needs a web server like this; every other part also works when a page is opened straight from the disk.
