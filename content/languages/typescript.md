---
name: "TypeScript"
year: 2012
by: "Anders Hejlsberg's team at Microsoft"
shelf: "Everyday scripting"
typing: "static, gradual"
runs: "translated to JavaScript"
files: ".ts, .tsx"
books: [G3, T1]
order: 25
---

JavaScript with labels that catch mistakes before the page loads.

## What it is

TypeScript adds types to JavaScript: you say that a price is a number, and the editor warns you if you hand it text. The types are then removed, leaving plain JavaScript that any browser can run.

> **Real-life example:** Large web apps, including the VS Code editor, are written in TypeScript.

## A first taste

```typescript
type Book = { title: string; pages: number };

const books: Book[] = [
  { title: "Binary", pages: 40 },
  { title: "TypeScript", pages: 65 },
];
const total: number = books.reduce((sum, b) => sum + b.pages, 0);
console.log(`Total pages: ${total}`);
```

To run it:

```bash
npx tsx hello.ts
```

## Good at

- Large web projects
- Excellent editor help
- You can add it to old JavaScript bit by bit

## Watch out for

- An extra step before running
- Advanced types can become puzzles

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Convert a small JavaScript project and count the bugs it finds.

### Level 2: Confident

- Types for objects and functions
- Union types and narrowing
- Turn on strict mode

### Level 3: Advanced

- Generics
- Conditional and mapped types
- Types for old code

### Level 4: Master's level

- Gradual typing theory
- Soundness trade-offs
- Compiler internals

**A master's-size project:** Take bugs from an open-source JavaScript project and count how many types would have caught.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Understanding TypeScript](https://doi.org/10.1007/978-3-662-44202-9_11) (Bierman and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) (Microsoft). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
