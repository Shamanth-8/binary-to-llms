# The library: how the website works

This folder turns the Markdown manual into a website that works like a real library building.
The Markdown files stay the source of truth. The website only reads them.

| In the building | In the files |
|---|---|
| **Floor** | One year of computing history, 1936 to today. Years before 1936 share the **Basement**. |
| **Plaque** | One row of [timeline.md](../timeline.md) for that year ("1972: The C language; Pong"). |
| **Book** | One lesson file: M main path, C CS core, G language guides, T tracks. |
| **Shelf** | The books a floor's plaques point to, grouped by wing. A book can stand on several floors; "First shelved here" marks the floor where its story starts. |
| **Landing** | A year with no events and no books yet. It shows as a thin line in the lift, and fills in as the timeline grows. |
| **Wings** | Every book of one part (M, C, G or T), plus a **Reference wing** for books that aren't tied to a year (for example "Choosing a language"). |
| **Lift** | The panel on the left (a pop-up on phones) for moving between floors. |
| **Information desk** | README, timeline, glossary, topic list, changelog and the daily notes, readable in the same reader. |

## Files

| File | What it does |
|---|---|
| [`../index.html`](../index.html) | The page itself. Put the repository on GitHub Pages and this is the home page. |
| [`app.js`](app.js) | All the behaviour: lift, floors, shelves, reading room, search, progress, keyboard. No framework. |
| [`style.css`](style.css) | All the looks, with light and dark themes and phone layouts. |
| [`build_library.py`](build_library.py) | Reads the Markdown and writes `library.json`. Python 3 standard library only. |
| [`library.json`](library.json) | The catalogue the page loads. **Generated: don't edit it by hand.** |
| [`../.nojekyll`](../.nojekyll) | Tells GitHub Pages to serve the `.md` files as they are (without it, Pages converts them and the reader can't fetch them). |

The page loads two libraries from the jsDelivr CDN, pinned to exact versions with integrity hashes:
[marked](https://marked.js.org/) 18.4.5 to turn Markdown into HTML, and [highlight.js](https://highlightjs.org/) 11.11.1 to colour code.
If the CDN can't be reached, books still open as plain text.

## What the reader can do

- Ride the **lift** between years; press a thin landing line to visit an empty year.
- Read each year's **plaques**, then open a **book** from the shelf.
- In the **reading room**: a table of contents that follows your scroll, a reading progress bar,
  "Read first" books, the floors the book appears on, links to its code, **Mark as read**, and next / previous book.
  Links between lessons open inside the reader. Links into `code/` open the folder on GitHub (or its README, when run locally).
  "Check yourself" answers written as `<details>` stay folded until clicked.
- **Start here**: the beginner path from README.md, in order, with progress.
- **Reading map**: every floor as a square, coloured by how many of its books you've read. Read marks are saved only in your browser (localStorage).
- **Search** (press `/`): book titles and summaries, glossary words and timeline events.
- Light and dark mode, keyboard shortcuts (press `?` on the page), and a layout for phones.

## Run it on your own computer

Browsers block `fetch()` from files opened straight from the disk, so use a tiny web server:

```bash
cd binary-to-llms                    # the folder that holds index.html
python3 library/build_library.py     # refresh the catalogue
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Stop the server with `Ctrl+C`.

## How the catalogue is built

`python3 library/build_library.py` does this, the same way every time:

1. **Books.** Every `.md` file outside `code/`, `library/` and `updates/` whose first line looks like
   `# Lesson M4: Title`, `# CS Core C3: Title`, `# Guide G1: Title` or `# Track T8: Title` becomes a book.
   From each file it takes the title, the "Era", "Time to read" (or "Time") and "Before this" fields of the line under the title,
   and the bullet list under "What you'll learn" (or "What you'll be able to build / do") as the summary.
2. **Floors.** Each row of timeline.md lands on a floor by its first year:
   `1958 / 1959` → 1958, `Late 1940s` → 1947, `Mid 1990s` → 1994, `1970s to 1980s` → 1970, `1 Jan 1983` → 1983, `Feb 2026` → 2026.
   Years before 1936 go to the Basement. Floors run from 1936 to 2026, or to the latest year in the timeline if that is later,
   so a 2027 row adds a 2027 floor by itself.
3. **Where a book is first shelved.** The earliest timeline year that links to it. A book that no timeline row links to
   goes on the year from its "Era" line; with no Era line either, it goes to the Reference wing.
4. **Extras.** Glossary terms (with the books in brackets), the "Start here" list and "Suggested routes" from README.md,
   the shelf headings from README.md's tables, the daily notes in `updates/`, and which `code/` folders have a README.
5. It prints a summary and warnings (a lesson with no "What you'll learn" list, a link to a file that doesn't exist).

It only rewrites `library.json` when something changed, so running it twice gives the same file.
`python3 library/build_library.py --check` exits with an error if `library.json` is out of date (useful in CI).

## The daily job

Each daily update already writes Markdown. Add one step at the end:

1. Write or extend the lesson as usual. A new book needs the standard first lines:

   ```markdown
   # Track T14: Quantum computing

   **For:** ... · **Before this:** [CS Core 10](../cs-core/C10-cryptography.md) · **Era:** 1980 to today · **Time to read:** about 50 minutes

   ## What you'll learn

   - First thing
   - Second thing
   ```

2. Add or update the rows in `timeline.md` that link to it. That is what puts it on a floor.
   A new row for an empty year turns that landing into a floor.
3. Add new words to `glossary.md` in the usual `- **Term:** definition. (T14)` form.
4. Run `python3 library/build_library.py`, read any warnings, and commit the Markdown **and** `library/library.json` together.

Nothing in `index.html`, `app.js` or `style.css` needs to change when books or floors are added.

Optional: let GitHub rebuild the catalogue on every push by adding `.github/workflows/library.yml`:

```yaml
name: Rebuild library catalogue
on:
  push:
    paths: ["**.md", "library/build_library.py"]
permissions:
  contents: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: python3 library/build_library.py
      - run: |
          git config user.name "library-bot"
          git config user.email "library-bot@users.noreply.github.com"
          git add library/library.json
          git diff --cached --quiet || git commit -m "Rebuild library catalogue"
          git push
```

## Put it on GitHub Pages

1. Push the contents of this folder (`binary-to-llms`, with `index.html` at the top) to a GitHub repository.
   Keep the `.nojekyll` file.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute the library is live at `https://<your-user>.github.io/<repository>/`.
   Everything uses relative addresses and `#/...` routes, so it works under that sub-path with no build step.
4. "View on GitHub" and code links find the repository by themselves on a `github.io` address.
   On a custom domain, or if `index.html` sits in a sub-folder of the repository, fill in the three
   `library-repo`, `library-branch` and `library-root` lines near the top of `index.html`.

## Addresses inside the site

| Address | Opens |
|---|---|
| `#/` | The lobby |
| `#/floor/1972`, `#/floor/basement` | A floor |
| `#/read/M5`, `#/read/C5/tcp` | A book, optionally at a section |
| `#/doc/timeline.md` | Any other Markdown page |
| `#/start`, `#/part/T`, `#/wing/reference`, `#/map` | Start here, a wing, the reference wing, the reading map |

These addresses can be shared: they open the same room for anyone.
