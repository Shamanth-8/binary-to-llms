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

#### Theory

JavaScript is the language of the web: every browser runs it, so it is the only language that can change a web page directly. With Node.js it also runs on servers and in the terminal, which is how the examples here are run (`node file.js`).

Make variables with `let` (can change) and `const` (cannot be reassigned); avoid the old `var`. The basic types are numbers (one type for whole and decimal numbers), strings, booleans, `null`, `undefined`, objects and arrays. **Template literals** with backticks put values inside text: `` `Total: ${total}` ``.

Choices use `if`, `else if` and `else`; loops use `for`, `for...of` and `while`. Functions can be written `function tip(bill) { ... }` or as arrow functions `const tip = (bill) => bill * 0.1`. Curly braces mark blocks, and semicolons end statements.

Use `===` (strict equality) rather than `==`, which converts types first and gives surprises such as `"5" == 5` being true. When something fails, the console shows the error type, the message and the file and line.

#### Worked example

> **Real-life example:** Friends at a restaurant want to split a bill with a tip. A tiny tip calculator is the classic first JavaScript program, and later it becomes a web page.

1. Store the bill and the number of people in constants.
2. Write a function that adds the tip and splits the total.
3. Loop over three tip rates and print each person's share.
4. Round to two decimals with `toFixed(2)` for display.

#### Code

```javascript
const bill = 2450;          // rupees
const people = 4;

function share(amount, tipRate, count) {
  const total = amount * (1 + tipRate);
  return total / count;
}

for (const rate of [0.05, 0.1, 0.15]) {
  const each = share(bill, rate, people);
  console.log(`tip ${rate * 100}%: each pays Rs ${each.toFixed(2)}`);
}

console.log("5" == 5, "5" === 5);   // loose vs strict equality
console.log(typeof bill, typeof "hi", typeof [1, 2], typeof undefined);
```

**What you should see:** Each person's share at a 5%, 10% and 15% tip, then `true false` showing why `===` is safer, then the types of a number, a string, an array (reported as "object") and `undefined`.

```text
tip 5%: each pays Rs 643.13
tip 10%: each pays Rs 673.75
tip 15%: each pays Rs 704.38
true false
number string object undefined
```

#### Try it yourself

1. Change the code so it also prints the total tip for the table at 10%. *(Answer: `console.log(`tip total: Rs ${(bill * 0.1).toFixed(2)}`)` prints Rs 245.00)*
2. Why does `typeof [1, 2]` print "object"? *(Answer: arrays are a kind of object in JavaScript; use `Array.isArray(x)` to test for one)*

#### Common mistakes

- Using `==` and getting surprising type conversions; use `===`.
- Declaring with `const` and then trying to reassign, which throws a TypeError.
- Forgetting that numbers are floating point, so 0.1 + 0.2 is not exactly 0.3.

### Level 2: Confident

- Functions, arrays and objects
- Promises and fetch
- Change a page with code

#### Theory

**Objects** group named values: `{ name: "Asha", marks: 88 }`. **Arrays** hold ordered lists and come with powerful methods that take functions: `map` transforms each item, `filter` keeps some, `reduce` combines them into one value, and `find` returns the first match. Chaining them reads like a sentence.

**Destructuring** pulls values out (`const { name } = student`), and the **spread** operator copies (`[...list]`, `{...obj}`). **Modules** split code into files with `export` and `import`.

Much of JavaScript waits on slow things: networks, files, timers. A **promise** stands for a value that will arrive later. `async` functions can `await` a promise, writing waiting code top to bottom. `fetch(url)` returns a promise for a web response. Handle failures with `try` and `catch`.

In the browser, the **DOM** is the page as objects: `document.querySelector("#total").textContent = "Rs 612"` changes text, and `addEventListener("click", fn)` runs code when someone clicks.

#### Worked example

> **Real-life example:** A food delivery app shows restaurants near you. It fetches a list from its server, filters to open ones, sorts by rating and shows the top three.

1. Pretend to fetch restaurants with a promise that resolves after a short delay (the real app would call `fetch`).
2. `await` the list inside an `async` function.
3. Chain `filter`, `sort` and `map` to get the top three open restaurants.
4. Use `reduce` for the average delivery time, and `try`/`catch` for a failed request.

#### Code

```javascript
const fakeFetch = (ok = true) =>
  new Promise((resolve, reject) =>
    setTimeout(() => ok ? resolve([
      { name: "Dosa Point", rating: 4.5, open: true, mins: 25 },
      { name: "Biryani House", rating: 4.7, open: true, mins: 40 },
      { name: "Chai Corner", rating: 4.2, open: false, mins: 15 },
      { name: "Pizza Planet", rating: 4.1, open: true, mins: 30 },
      { name: "Thali Tales", rating: 4.6, open: true, mins: 35 },
    ]) : reject(new Error("network down")), 50));

async function main() {
  const list = await fakeFetch();
  const top = list
    .filter((r) => r.open)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)
    .map(({ name, rating }) => `${name} (${rating})`);
  console.log("top open:", top.join(", "));
  const avg = list.reduce((sum, r) => sum + r.mins, 0) / list.length;
  console.log(`average delivery: ${avg} minutes`);
  try {
    await fakeFetch(false);
  } catch (err) {
    console.log("request failed:", err.message);
  }
}
main();
```

**What you should see:** The three best-rated open restaurants in order, the average delivery time of 29 minutes, then a caught error message for the failed request.

```text
top open: Biryani House (4.7), Thali Tales (4.6), Dosa Point (4.5)
average delivery: 29 minutes
request failed: network down
```

#### Try it yourself

1. Change the chain to list restaurants that deliver within 30 minutes. *(Answer: replace the filter with `.filter((r) => r.open && r.mins <= 30)`, which gives Pizza Planet and Dosa Point)*
2. What happens if you forget `await` before `fakeFetch()`? *(Answer: `list` is a pending Promise, not an array, so `list.filter` throws a TypeError)*

#### Common mistakes

- Forgetting `await`, so code works on a Promise instead of the value.
- Using `sort()` without a compare function on numbers; it sorts them as text, so 10 comes before 9.
- Not catching rejected promises, which crashes Node with an unhandled rejection.

### Level 3: Advanced

- Closures and the event loop
- Memory leaks
- Build and test tools

#### Theory

A **closure** is a function that remembers the variables from where it was created, even after that outer function has returned. Closures give private state (a counter only one function can change) and are behind callbacks, event handlers and many library designs.

JavaScript runs your code on a single thread with an **event loop**. Synchronous code runs first. Finished timers and I/O put callbacks in the **task queue**; resolved promises put callbacks in the **microtask queue**, which is emptied completely before the next task. That is why a resolved promise's `then` runs before a `setTimeout` of zero.

Long synchronous work blocks the loop, freezing the page or stalling the server; split it up or move it to a worker. **Memory leaks** happen when something keeps a reference you no longer need, such as an event listener never removed or a cache that only grows.

Real projects use **build and test tools**: npm for packages, a bundler such as Vite or esbuild, a test runner such as Vitest or Node's built-in `node:test`, and a linter. TypeScript adds static types on top.

#### Worked example

> **Real-life example:** A ticket-booking page shows a countdown and updates seat counts from the server. Bugs appear because callbacks run in an order the developer did not expect.

1. Log from plain code, a `setTimeout` of 0, a resolved promise and `queueMicrotask`.
2. Predict the order before running.
3. Use a closure to make a seat counter that nothing else can change.

#### Code

```javascript
console.log("1 sync start");
setTimeout(() => console.log("5 timeout (task queue)"), 0);
Promise.resolve().then(() => console.log("3 promise then (microtask)"));
queueMicrotask(() => console.log("4 queueMicrotask (microtask)"));
console.log("2 sync end");

function makeSeatCounter(total) {
  let left = total;                        // private: only the closure can see it
  return {
    book(n) {
      if (n > left) return `only ${left} left`;
      left -= n;
      return `booked ${n}, ${left} left`;
    },
  };
}
const show = makeSeatCounter(5);
setTimeout(() => {
  console.log(show.book(3));
  console.log(show.book(3));
  console.log("left visible from outside?", typeof left);
}, 10);
```

**What you should see:** The lines print in the order 1, 2, 3, 4, 5 even though the timeout was set second, then the seat counter books 3, refuses the next 3, and `left` is invisible outside the closure.

```text
1 sync start
2 sync end
3 promise then (microtask)
4 queueMicrotask (microtask)
5 timeout (task queue)
booked 3, 2 left
only 2 left
left visible from outside? undefined
```

#### Try it yourself

1. Where would `await null` inside an async function run relative to a `setTimeout(..., 0)`? *(Answer: before it: the code after `await` continues in a microtask)*
2. How can you write a function that runs at most once? *(Answer: use a closure: `const once = (fn) => { let done = false; return (...a) => done ? undefined : (done = true, fn(...a)); }`)*

#### Common mistakes

- Assuming `setTimeout(fn, 0)` runs immediately; it waits for all synchronous code and microtasks.
- Creating closures in a loop with `var`, so every callback sees the last value; use `let`.
- Adding event listeners repeatedly without removing them, which leaks memory.

#### Diagram

How the event loop picks what runs next:

```mermaid
flowchart TD
    S[Run all synchronous code] --> M{Microtasks waiting?}
    M -- yes --> R[Run every microtask: promise callbacks]
    R --> M
    M -- no --> T{Task waiting?}
    T -- yes --> K[Run one task: timer or I/O callback]
    K --> M
    T -- no --> W[Wait for new events]
    W --> T
```

### Level 4: Master's and PhD level

- How engines optimise
- Language history and standards
- Program analysis of dynamic code

**A master's-size project:** Write a small promise library that passes a public test suite, then explain the event loop with it.

#### Theory

At master's and PhD level you study how engines run JavaScript fast. V8 (Chrome, Node), SpiderMonkey (Firefox) and JavaScriptCore (Safari) parse code to bytecode, run it in an interpreter, and **just-in-time compile** hot functions to machine code, using **type feedback** from earlier runs. If assumptions break, they **deoptimise** back to the interpreter.

Engines speed up property access with **hidden classes** (shapes): objects created the same way share a shape, so a property's position can be cached. Code that sees one shape is **monomorphic** and fast; code that sees many shapes becomes megamorphic and slower. Garbage collectors are generational: most objects die young.

Numbers are IEEE 754 doubles, so integers are exact only up to 2^53 - 1; **BigInt** gives exact big integers. **Typed arrays** give fixed-type, contiguous memory, used by WebGL, WebAssembly and audio code.

The language evolves through **TC39**, the committee that writes the ECMAScript standard, with proposals passing stages 0 to 4. Research on dynamic languages covers static analysis of JavaScript, type inference, security of third-party scripts, and formal semantics of the standard.

#### Worked example

> **Real-life example:** A payment system adds money amounts in JavaScript. A tiny rounding error, repeated millions of times, becomes a real accounting difference, so engineers must know how numbers really work.

1. Show that 0.1 + 0.2 is not exactly 0.3, and find the largest safe integer.
2. Show integers going wrong past 2^53, then fix them with BigInt.
3. Store amounts as whole paise in a typed array and total them exactly.

#### Code

```javascript
console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3);
console.log("largest safe integer:", Number.MAX_SAFE_INTEGER);
console.log("2^53 + 1 as a number:", 2 ** 53 + 1);
console.log("2^53 + 1 as a BigInt:", (2n ** 53n + 1n).toString());

const paise = new Int32Array([1050, 2099, 30001]);   // Rs 10.50, 20.99, 300.01
let total = 0;
for (const p of paise) total += p;
console.log(`total: Rs ${(total / 100).toFixed(2)} from exact integer paise ${total}`);

let floats = 0;
for (let i = 0; i < 1_000_000; i++) floats += 0.1;
console.log("adding 0.1 a million times gives", floats);
```

**What you should see:** 0.1 + 0.2 printing as 0.30000000000000004, the largest safe integer, 2^53 + 1 rounding down as a number but exact as a BigInt, an exact total from integer paise, and a million additions of 0.1 drifting slightly away from 100,000.

```text
0.30000000000000004 false
largest safe integer: 9007199254740991
2^53 + 1 as a number: 9007199254740992
2^53 + 1 as a BigInt: 9007199254740993
total: Rs 331.50 from exact integer paise 33150
adding 0.1 a million times gives 100000.00000133288
```

#### Try it yourself

1. Why do payment systems store money as integer paise or cents? *(Answer: integers are exact in floating point up to 2^53, so totals never pick up rounding errors)*
2. What makes a function megamorphic? *(Answer: its property accesses see many different object shapes, so the engine's inline caches give up and use slower generic lookups)*

#### Common mistakes

- Storing money in floating-point numbers.
- Mixing BigInt and Number in one expression, which throws a TypeError.
- Micro-benchmarking without warm-up, so you measure the interpreter instead of optimised code.

#### Diagram

How a modern JavaScript engine runs your code:

```mermaid
flowchart LR
    S[source] --> P[parser]
    P --> B[bytecode interpreter]
    B -- hot function plus type feedback --> J[optimising JIT: machine code]
    J -- assumption broken --> D[deoptimise]
    D --> B
```

#### Research questions

- How precisely can static analysis find bugs and security flaws in dynamic JavaScript, including code that uses eval and reflection?
- Can engines predict object shapes earlier to reduce deoptimisations in large web apps?
- How should the security of third-party scripts on web pages be measured and enforced?

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [JavaScript: the first 20 years](https://doi.org/10.1145/3386327) (Wirfs-Brock and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Eloquent JavaScript* (Haverbeke, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
