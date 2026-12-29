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

## Learn it, level by level

**1. Beginner.** JavaScript runs in every web browser and, with Node.js, on servers. Learn variables (`let`, `const`), functions, `if` and loops, arrays and objects, then how to change a web page when a button is clicked.

**2. Confident.** Learn array methods (`map`, `filter`, `reduce`), arrow functions, modules, JSON, and fetching data from an API. Understand that JavaScript does slow work (network, timers) **asynchronously**, using promises and `async` and `await`.

**3. Advanced.** Advanced JavaScript: closures, the event loop, `this`, classes and prototypes, error handling in async code, a framework such as React, testing, and TypeScript for safety in big projects.

**4. Master's level.** Master's level: how engines like V8 compile and optimise code, memory and garbage collection, the language specification, and performance on the web.

## See it in code

```javascript
// Pretend network calls that take time, handled with async/await.
const wait = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));

async function getPrice(city) {
  const prices = { Bengaluru: 42, Mumbai: 48, Delhi: 45 };
  return wait(50, prices[city]);          // like fetch() returning later
}

async function main() {
  const cities = ["Bengaluru", "Mumbai", "Delhi"];
  const start = Date.now();
  const prices = await Promise.all(cities.map(getPrice));   // all requests at once
  console.log(cities.map((c, i) => `${c}: Rs ${prices[i]}`).join(", "));
  console.log(`three requests took about ${Math.round((Date.now() - start) / 50) * 50} ms, not 150`);

  const cheap = prices.filter(p => p < 46).length;
  const avg = prices.reduce((a, b) => a + b, 0) / prices.length;
  console.log(`cheaper than Rs 46: ${cheap}, average Rs ${avg.toFixed(1)}`);
}
main();
```

**What you should see:** Three slow lookups finish together in about the time of one, because `Promise.all` waits for them in parallel. Then `filter` and `reduce` summarise the results.

```text
Bengaluru: Rs 42, Mumbai: Rs 48, Delhi: Rs 45
three requests took about 50 ms, not 150
cheaper than Rs 46: 2, average Rs 45.0
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [JavaScript: the first 20 years](https://doi.org/10.1145/3386327) (Wirfs-Brock and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Eloquent JavaScript* (Haverbeke, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
