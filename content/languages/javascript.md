---
name: "JavaScript"
year: 1995
by: "Brendan Eich at Netscape"
shelf: "Everyday scripting"
typing: "dynamic, weak"
runs: "compiled on the fly in a browser or Node.js"
files: ".js, .mjs"
books: [G3, T1]
order: 24
---

The language built into every web browser.

## What it is

Eich wrote the first version in ten days so that web pages could react to clicks. It is still the everyday language of every browser, and with Node.js it runs on servers too. Despite the name, it is not related to Java.

> **Real-life example:** When a page updates without reloading, such as a like count going up, that is JavaScript.

## A first taste

```javascript
const books = ["Binary", "Logic", "JavaScript"];
const lengths = books.map((title) => `${title}: ${title.length} letters`);
console.log(lengths.join("\n"));
```

To run it:

```bash
node hello.js
```

## Good at

- Anything on a web page
- One language for browser and server
- Enormous package collection

## Watch out for

- Odd corners left over from its early days
- Tools and frameworks change quickly

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A tip calculator on a web page.

### Level 2: Confident

- Functions, arrays and objects
- Promises and fetch
- Change a page with code

### Level 3: Advanced

- Closures and the event loop
- Memory leaks
- Build and test tools

### Level 4: Master's level

- How engines optimise
- Language history and standards
- Program analysis of dynamic code

**A master's-size project:** Write a small promise library that passes a public test suite, then explain the event loop with it.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [JavaScript: the first 20 years](https://doi.org/10.1145/3386327) (Wirfs-Brock and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Eloquent JavaScript* (Haverbeke, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
