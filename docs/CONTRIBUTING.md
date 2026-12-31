# Contributing to the library

Thank you for helping. This library is for people who have never written code, so every page has to make sense to them.
Read the style rules first, then the section for what you want to add.

## Style rules

- **Plain words.** Write for a curious beginner. Explain every technical word the first time it appears, or link it to the
  [glossary](../content/reference/glossary.md). Short sentences, one idea each.
- **Real-life examples.** Every idea gets an everyday picture (a kitchen, a library, a UPI payment, a train timetable) before the formal version.
- **Runnable code.** Every code block should run as shown. Longer examples go in [code/](../code/), in the book's own folder, with a README that says how to run them and what you should see.
- **No em dashes.** Use a colon, a comma, brackets or a new sentence instead.
- **Links only in "Go deeper".** Everything a reader needs is explained in the text. Outside links appear only in each book's
  "Go deeper (MTech / PhD level)" list at the end. Links between books, to `code/`, to the timeline and to the glossary are fine anywhere.
- **Labels.** Every book has a letter and a number: **M** main path, **C** CS core, **G** language guides, **T** build-along tracks.
  Refer to books by label ("see C3") so readers can find them on any shelf.
- **Facts that change** (model names, prices, versions, rankings) carry the month and year you checked them.
- **Relative links only** between files in this repository, so they work on GitHub, on your computer and on the website.

## Where things go

| You are adding | Put it in | File name |
|---|---|---|
| A main-path lesson | `content/books/main-path/` | `NN-short-title.md` (e.g. `25-quantum-computing.md`) |
| A CS core book | `content/books/cs-core/` | `CNN-short-title.md` |
| A language guide | `content/books/languages/` | `GNN-short-title.md` |
| A build-along track | `content/books/tracks/` | `TNN-short-title.md` |
| Runnable code for a book | `code/<part>/<label>-<topic>/` (main path: `code/NN-topic/`) | with a `README.md` |
| A programming language | `content/languages/` | `name.md`, copy a neighbour such as `rust.md` |
| A software field | `content/fields/` | `name.md`, copy a neighbour such as `databases.md` |
| A topic floor | `content/topic-floors/` | `NN-name.md` |
| A beginner or study guide | `content/guides/` | `short-title.md` |
| A year's story | `content/floors/` | `YYYY.md`, or `basement.md` for ideas before 1936 |
| A timeline event | `content/reference/timeline.md` | one table row |
| A word | `content/reference/glossary.md` | `- **Term:** definition. (C3)` |
| A daily note | `content/updates/` | `YYYY-MM-DD.md` |
| A change log line | `CHANGELOG.md` | `- YYYY-MM-DD: what changed` |

Keep a book's file name once it is published: other books and the website link to it.

## Add a book

1. Create the file in the right folder with the standard opening. The first line must be `# Lesson M25: Title`,
   `# CS Core C12: Title`, `# Guide G6: Title` or `# Track T14: Title`:

   ```markdown
   # Track T14: Quantum computing

   **For:** anyone curious · **Before this:** [CS Core 10](../cs-core/C10-cryptography.md) · **Era:** 1980 to today · **Time to read:** about 50 minutes

   ## What you'll learn

   - First thing, in plain words
   - Second thing
   ```

   The "What you'll learn" list becomes the **In plain words** box at the top of the book's page.
2. Give it a real-life example the website can find. The clearest way is a labelled blockquote:

   ```markdown
   > **Real-life example:** When you pay with UPI, your phone and the bank ...
   ```

   A section heading with "worked example", "real-life" or "everyday example", or a paragraph that starts with
   "Imagine", "Picture" or "Think of", also works. Other labels become coloured callouts: `> **Tip:**`, `> **Warning:**`, `> **Note:**`.
3. Draw processes and structures as a `mermaid` code block (flowchart, sequence or state diagram), with one sentence before it saying what it shows. See [DAILY-PLAN.md](DAILY-PLAN.md#diagrams-and-flowcharts).
4. Put "Check yourself" answers in `*(Answer: ...)*` so they stay folded until clicked.
5. End with "Key terms", "Check yourself", "Try this next" and "Go deeper (MTech / PhD level)".
6. Put it on a floor: add its label to the `books:` list of the floor where its story starts (see below), and link it from that year's row in the timeline.
7. Add it to the right table in [contents.md](../content/reference/contents.md) and tick it off in [topics.md](../content/reference/topics.md).

## Upgrade a page

Every topic climbs from beginner to advanced, with theory, runnable code and a real-life example. The full standard for a
deep page, and how much the daily update does, is in [DAILY-PLAN.md](DAILY-PLAN.md). Progress is tracked in
[upgrade-progress.md](../content/reference/upgrade-progress.md).

- **Fields and languages:** add `## Learn it, level by level` before `## Tools you will meet` (fields) or before
  `## Go deeper` (languages): one paragraph each, starting `**1. Beginner.**`, `**2. Confident.**`, `**3. Advanced.**`, `**4. Master's level.**`.
  Then `## See it in code`: one runnable example, `**What you should see:**` in a sentence, and the real output in a
  `text` block. Run the code before you paste its output. Prefer the standard library so readers need nothing extra.
- **Full books:** every major section gets a `> **Real-life example:**` callout, and the parts climb from beginner to advanced.

## Add a language or a field

Copy the page of a similar one and change it. The build makes its page, puts it on the right floor and adds it to the search by itself.

- Front matter for a **language**: `name`, `year`, `by`, `shelf` (use an existing shelf name), `typing`, `runs`, `files`, `books`, `order`.
  For a **field**: `name`, `floor` (the slug of a topic floor), `languages` (file names without `.md`), `books`, `order`.
- The first line of text is the one-sentence summary shown on the shelf.
- Keep the ladder: `### Level 1: Beginner`, `### Level 2: Confident`, `### Level 3: Advanced`, `### Level 4: Master's level`.
  The build stops with a message if a level or the reading list is missing.
- End with `## Go deeper (MTech / PhD level)`: a numbered list in reading order. Say what to do with each item. Open every paper's
  link and check its title, authors and year before you add it. Never add a reference from memory.

### Turn a language page into a full course

Readers often read one page only, so a course must need no other page. Copy the shape of [python.md](../content/languages/python.md):

- Lessons are `####` headings inside the four levels. Each has a plain explanation, short code, its real output and often a
  **Predict:** question with the answer folded in `*(Answer: ...)*`. Level 4 explains ideas and open questions, not only names.
- `## Project: ...` builds one program in steps. Each step says "try it yourself" and folds its solution in `<details>`.
- `## Test yourself` holds one `tutor` code block. Its format is described above `parseTutor` in [build.mjs](../scripts/build.mjs):
  4 to 10 skills, three questions each from easy to hard, every one with a hint that asks a smaller question and a reason.
- Put a `text` block directly after a code block to show its output. `npm run check:code -- python` runs the code and compares.
  It skips a language whose tools are missing and says so. For TypeScript, set `TSC` to your `tsc` if it is not on the path.
  Its settings cover the languages that have a course today: add a line to `RUN` in
  [check-examples.mjs](../scripts/check-examples.mjs) for a new one.

## Add to a year in the history tower

Every year is one Markdown file in `content/floors/`: `basement.md`, then `1936.md` to the newest year. Each starts with front matter:

```markdown
---
year: 1972
title: "1972: C and Pong"
era: Minicomputers and Unix
books: [M5, T4]
---

Three or four short paragraphs: what happened this year, in plain words.

## On this floor

- **M5, C from scratch**: one line on why to read it.

## Try this

A tiny thing to do, with a code block of a few lines.
```

- `title` is shown on the lift button and the room's sign. Keep it short: the year, a colon, a few words.
- `era` groups floors in the lift and colours them. Use one of the existing era names so the lift stays in order:
  Foundations, Mainframes, Minicomputers and Unix, Personal computers, The internet age, Mobile and cloud, Deep learning, The AI era.
- `books` is the shelf, in the order the books stand. Use labels only (`M5`, `C3`). An empty list `[]` shows an empty-shelf sign.
- In "On this floor", start each item with `**LABEL, Title**`: the website turns it into a link to the book.
- To open a new year, create `YYYY.md` with the same front matter. The build adds the floor, its lift button and its room by itself.

## The daily update

The repository is updated every morning. A day's update:

1. Picks the next item from [topics.md](../content/reference/topics.md): a new book in `content/books/<part>/`, or more depth,
   examples and code for an existing one (code in `code/`).
2. Updates the floor file(s) in `content/floors/` where that book's story belongs: its label in `books:`, a line in "On this floor",
   and new story lines if something happened that year.
3. Adds timeline rows to [timeline.md](../content/reference/timeline.md), new words to [glossary.md](../content/reference/glossary.md),
   a note in `content/updates/YYYY-MM-DD.md` if there is news, and a dated line to [CHANGELOG.md](../CHANGELOG.md).
4. Runs, from the repository folder:

   ```bash
   npm ci                              # first time on a machine
   python3 scripts/build_library.py    # read any warnings it prints
   npm run build                       # Markdown -> site/
   npm run check                       # must say "site check passed"
   ```

5. Commits the Markdown, `scripts/library.json` and `site/` together and pushes to `main`. Vercel redeploys by itself.

Nothing in `web/` or `scripts/` needs to change when books or floors are added. How the build works is in [HOW-IT-WORKS.md](HOW-IT-WORKS.md).

## Licence

By contributing you agree that your work is shared under the repository's [MIT licence](../LICENSE).
