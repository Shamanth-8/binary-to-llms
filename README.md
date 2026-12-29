# From binary to LLMs: the computing library

A free library that explains computing from zero, for anyone. It works like a real building:
**one floor for every year** from 1936 to today (older ideas live in the basement), and **one book for every idea**,
from on/off switches to today's AI. Every book is written in plain words, with real-life examples and code you can run.
New pages are added every day.

The books are Markdown files in [content/](content/). A small build turns them into a website you can walk through:
ride the lift to a year, step into that floor's room and pull a book off the shelf.

## What is where

```text
binary-to-llms/
├── content/              everything you read
│   ├── floors/           one file per floor: basement.md, 1936.md ... 2026.md
│   ├── books/
│   │   ├── main-path/    M0 to M24: binary to today's AI, in order
│   │   ├── cs-core/      C1 to C11: the university syllabus, explained
│   │   ├── languages/    G1 to G5: one programming language per guide
│   │   └── tracks/       T1 to T13: a whole field per track, built step by step
│   ├── reference/        contents (reading order), timeline, glossary, topic list
│   └── updates/          a short note each day on what changed in tech and AI
├── code/                 runnable examples, one folder per book
├── web/theme/            the website's look and behaviour (CSS, JavaScript, icon)
├── scripts/              the build: catalogue, page builder, link checker
├── site/                 the built website (plain HTML, made by npm run build)
├── docs/                 how to contribute, how the site is built, how to deploy
├── CHANGELOG.md          what was added, by date
├── package.json          build commands
├── vercel.json           Vercel settings
└── amplify.yml           AWS Amplify settings
```

## The four labels

| Label | Part | Where |
|---|---|---|
| **M** | Main path, M0 to M24: from binary to today's AI | [content/books/main-path/](content/books/main-path/) |
| **C** | CS core, C1 to C11: the university syllabus, explained | [content/books/cs-core/](content/books/cs-core/) |
| **G** | Language guides, G1 to G5: Java, Python, JavaScript and TypeScript, Rust, Go | [content/books/languages/](content/books/languages/) |
| **T** | Build-along tracks, T1 to T13: web, mobile, games, data, AI, security, cloud and more | [content/books/tracks/](content/books/tracks/) |

## Find your way

- [Start here](content/books/main-path/00-setting-up-your-computer.md): Lesson M0, setting up your computer.
- [Table of contents](content/reference/contents.md): every book in reading order, plus routes for each career.
- [Floors](content/floors/): one file per year, each with its story, the books on that floor and a small thing to try.
- [Timeline](content/reference/timeline.md), [glossary](content/reference/glossary.md), [topic list](content/reference/topics.md) and [daily notes](content/updates/).

## Visit the library

You need [Node.js](https://nodejs.org/) 20 or newer. Python 3 is used too when it is there.

```bash
npm ci          # once: installs the two build tools
npm run build   # Markdown -> site/
npm run check   # every link, page and anchor must work
npm run serve   # then open http://localhost:8000
```

## Deploy

The website is plain files in `site/`, so any static host works. **Vercel is recommended**: import the repository and press
Deploy, and every push to `main` (including the daily update) goes live by itself. AWS Amplify works too.
Step-by-step instructions for both are in [docs/DEPLOY.md](docs/DEPLOY.md).

## Contributing

Read [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) for the writing style and how to add a book or a floor, and
[docs/HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md) for how the Markdown becomes the website.

## Licence

MIT: free to read, share, change and reuse. See [LICENSE](LICENSE).
