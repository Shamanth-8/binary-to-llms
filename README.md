# From binary to LLMs: the computing library

A free library that explains computing from zero, for anyone, and climbs to master's level. Visit it at
**[binary-to-llms.vercel.app](https://binary-to-llms.vercel.app)**.

You walk in through the doors, the entrance explains the place, and a lift takes you to eleven floors: foundations, programming
languages, web and apps, games and graphics, systems, data, AI, cloud, security, the craft of software, and the frontier.

- **73 programming languages and 75 software fields**, one short book each.
- **Every short book has the same ladder:** beginner, confident, advanced, master's level, then a list of real papers and books to
  follow, in order, with what to do for each.
- **Full courses on one page** for the most used languages (Python, JavaScript, TypeScript, Java, C, C++, C#, Go, Rust, SQL, HTML, CSS, Bash):
  lessons from zero, a project with solutions and a tutor that finds your level.
- **54 full books** that teach a subject step by step, with code you can run.
- **A history tower** next door, with one floor for every year from 1936 to today.

**Never studied computers?** Read [Start from zero](content/guides/start-from-zero.md). It takes ten minutes and needs no maths or code.
Then see [From zero to master's level](content/guides/from-zero-to-masters.md) and
[How to read a research paper](content/guides/how-to-read-a-paper.md). [How the tutor works](content/guides/how-the-tutor-works.md) explains the questions on the course pages.

## What is where

```text
binary-to-llms/
├── content/              everything you read
│   ├── guides/           start from zero, reach master's level, read a paper
│   ├── topic-floors/     the eleven floors of the library
│   ├── languages/        one short book per programming language
│   ├── fields/           one short book per software field
│   ├── floors/           the history tower: one file per floor: basement.md, 1936.md ... 2026.md
│   ├── books/
│   │   ├── main-path/    M0 to M24: binary to today's AI, in order
│   │   ├── cs-core/      C1 to C11: the university syllabus, explained
│   │   ├── languages/    G1 to G5: one programming language per guide
│   │   └── tracks/       T1 to T13: a whole field per track, built step by step
│   ├── reference/        contents (reading order), timeline, glossary, topic list
│   └── updates/          a short note each day on what changed in tech and AI
├── code/                 runnable examples, one folder per book
├── web/theme/            the website's look and behaviour (CSS, JavaScript, icon)
├── web/scene/            the 3D hall, the building and its lift (three.js)
├── scripts/              the build: catalogue, page builder, link checker
├── site/                 the built website (plain HTML, made by npm run build; Vercel serves this folder)
├── docs/                 how to contribute, how the site is built, how to deploy
├── CHANGELOG.md          what was added, by date
└── package.json          build commands
```

## The four labels

| Label | Part | Where |
|---|---|---|
| **M** | Main path, M0 to M24: from binary to today's AI | [content/books/main-path/](content/books/main-path/) |
| **C** | CS core, C1 to C11: the university syllabus, explained | [content/books/cs-core/](content/books/cs-core/) |
| **G** | Language guides, G1 to G5: Java, Python, JavaScript and TypeScript, Rust, Go | [content/books/languages/](content/books/languages/) |
| **T** | Build-along tracks, T1 to T13: web, mobile, games, data, AI, security, cloud and more | [content/books/tracks/](content/books/tracks/) |

## Find your way

- [Start from zero](content/guides/start-from-zero.md): what a computer, a program and a language are.
- [Languages](content/languages/) and [fields](content/fields/): the short books.
- [First full book](content/books/main-path/00-setting-up-your-computer.md): Lesson M0, setting up your computer.
- [Table of contents](content/reference/contents.md): every book in reading order, plus routes for each career.
- [Floors](content/floors/): one file per year, each with its story, the books on that floor and a small thing to try.
- [Timeline](content/reference/timeline.md), [glossary](content/reference/glossary.md), [topic list](content/reference/topics.md) and [daily notes](content/updates/).

## Visit the library

You need [Node.js](https://nodejs.org/) 20 or newer. Python 3 is used too when it is there.

```bash
npm ci          # once: installs the build tools
npm run build   # Markdown -> site/
npm run check   # every link, page and anchor must work
npm run check:code   # runs the code on the language pages (needs the languages installed)
npm run serve   # then open http://localhost:8000
```

## Deploy

The website is plain files in `site/`, so any static host works. **Vercel is recommended**: import the repository and press
Deploy, and every push to `main` (including the daily update) goes live by itself.
Step-by-step instructions are in [docs/DEPLOY.md](docs/DEPLOY.md).

## Contributing

Read [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) for the writing style and how to add a book or a floor, and
[docs/HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md) for how the Markdown becomes the website.

## Licence

MIT: free to read, share, change and reuse. See [LICENSE](LICENSE).
