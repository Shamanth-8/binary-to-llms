# Guide G3: JavaScript and TypeScript

**For:** anyone who knows some Python and wants the language of every web browser, plus the typed version most teams now use · **Before this:** [Lesson 10: The internet and the web](../main-path/10-the-internet-and-the-web.md), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md), and [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md) for what "compiled" and "memory" mean · **Time to read:** about 70 minutes, plus an evening of building

## What you'll learn

- How a language written in 10 days in 1995 ended up running on billions of devices
- JavaScript syntax from zero: values, types, `let` and `const`, functions and arrow functions
- Objects, arrays and the big three array methods: `map`, `filter`, `reduce`
- Closures, prototypes and classes, and how they connect
- **The event loop**, explained with diagrams, and why JavaScript never blocks
- Callbacks, promises and `async`/`await`
- Modules, the DOM in the browser, and Node.js on the server (`fs`, `http`)
- TypeScript: types, interfaces, generics, narrowing and `tsconfig.json`
- Build along: a Node command-line tool and a typed TypeScript module, both with tests

---

## 1. How this field got here

In **May 1995**, **Brendan Eich** at **Netscape** was asked for a scripting language so web pages could react to clicks without asking the server. He wrote the first version in about **10 days**. Called Mocha, then LiveScript, it was renamed **JavaScript** in a marketing deal with Sun, whose Java was the hot new thing; the two languages are otherwise unrelated.

Microsoft copied it as **JScript** for Internet Explorer 3 in 1996. Two slightly different languages was a mess, so Netscape gave it to the standards body **Ecma International**. The standard is called **ECMAScript**; "JavaScript" is the everyday name.

| Year | Milestone | Why it mattered |
|---|---|---|
| 1995 | JavaScript ships in Netscape Navigator 2 | Web pages can run code |
| 1996 to early 2000s | **The browser wars**: Netscape vs Internet Explorer | Each browser added its own features; code often worked in only one. IE won, then development stalled for years |
| 1997, 1999 | ECMAScript 1, then ES3; Microsoft adds `XMLHttpRequest` to IE5 | One written standard, and pages can fetch data in the background |
| 2004 to 2005 | Gmail and Google Maps; the term **AJAX** ("Asynchronous JavaScript and XML") is coined in 2005 | Web pages start feeling like desktop apps |
| 2008 | Google Chrome ships with the **V8** engine | V8 compiles JavaScript to machine code just in time (JIT). JavaScript got many times faster, and the other browsers raced to catch up |
| 2009 | ES5 (strict mode, built-in JSON); **Node.js** by Ryan Dahl | Node took V8 out of the browser and added an event loop for files and networks. JavaScript on servers |
| 2010 | **npm**, the Node package manager | Sharing code became one command. Today it is the largest package registry in the world |
| 2012 | **TypeScript** from Microsoft, led by Anders Hejlsberg (who also designed C#) | JavaScript with optional static types, compiled down to plain JavaScript |
| 2015 | **ES2015 (ES6)**, the biggest update ever: `let`/`const`, arrow functions, classes, modules, promises, template strings | Modern JavaScript. Since then a new edition comes out every year (ES2016, ES2017 ...) |

Today JavaScript is the only programming language every browser runs from source (the other option, WebAssembly, is a compact binary format that C, C++, Rust and Go can compile to). With Node.js it also runs servers, command-line tools, desktop apps (VS Code is built on Electron, which is Chrome plus Node) and phone apps (React Native).

## 2. Running JavaScript

Two places to run it:

- **The browser**: press F12, open the Console tab, type `2 + 3`. Every browser has a JavaScript engine (V8 in Chrome and Edge, SpiderMonkey in Firefox, JavaScriptCore in Safari).
- **Node.js** on your laptop: install it, then `node file.js`, or just `node` for an interactive prompt like Python's.

V8 first turns your code into bytecode and interprets it; functions that run many times ("hot" code) are then compiled to machine code by an optimising JIT compiler, the same idea as Java's JVM (Lesson 7).

## 3. Values, types, `let` and `const`

JavaScript is **dynamically typed** like Python: variables do not have types, values do. There are seven **primitive** types and then objects. From `01_basics.js`:

```js
const examples = [42, 3.14, "Bangalore", true, undefined, null, 10n, Symbol("id"), {}, [], function () {}];
for (const v of examples) console.log(String(v).padEnd(12), typeof v);
```

| Value | `typeof` | Notes |
|---|---|---|
| `42`, `3.14` | `number` | Every number is a 64-bit float (Lesson 1), so `0.1 + 0.2` is `0.30000000000000004` |
| `"Bangalore"`, `true` | `string`, `boolean` | Strings take single, double or backtick quotes |
| `undefined` | `undefined` | "No value was ever given" |
| `null` | `object` | "Deliberately empty". The `object` answer is a 1995 bug kept so old pages don't break |
| `10n`, `Symbol("id")` | `bigint`, `symbol` | Whole numbers of any size; unique keys |
| `{}`, `[]`, `function () {}` | `object`, `object`, `function` | Arrays and functions are objects too |

Declare variables with `const` (cannot be reassigned) or `let` (can be). Both live only inside the `{ }` block where they are declared. You will see the old `var` in older code: avoid it, its scoping rules are confusing.

```js
let count = 1;
count = count + 1;          // fine
const city = "Bangalore";
// city = "Mysuru";         // TypeError: Assignment to constant variable.
```

Use `const` by default. It stops reassignment, not change: a `const` array can still be pushed to.

Three traps for Python people:

```js
console.log('5 == "5" ->', 5 == "5");    // true: == converts types first
console.log('5 === "5" ->', 5 === "5");  // false: === compares type and value
const marks = 0;
console.log(marks || 50, marks ?? 50);   // 50 0
```

- **Always use `===` and `!==`.** The loose `==` has surprising conversion rules.
- **Falsy values**: `0`, `""`, `null`, `undefined`, `NaN` and `false`. Everything else, including `[]` and `{}`, is truthy (unlike Python, where an empty list is falsy).
- `a || b` falls back for any falsy `a`, so a mark of 0 becomes 50. `a ?? b` falls back only for `null` or `undefined`, which is usually what you meant.

Strings with backticks are **template literals**, like Python f-strings: `` `Hello, ${name}! 2 + 3 = ${2 + 3}` ``.

## 4. Functions and arrow functions

```js
function add(a, b) { return a + b; }           // declaration
const multiply = function (a, b) { return a * b; };  // expression
const square = (x) => x * x;                   // arrow function, implicit return

function greet(person = "friend", ...extras) { // default and rest parameters
  return `Hi ${person}` + (extras.length ? ` and ${extras.join(", ")}` : "");
}
greet("Asha", "Ravi", "Meera");  // "Hi Asha and Ravi, Meera"
```

Functions are **first-class values**: store them, pass them, return them. Arrow functions are the normal choice for small callbacks; unlike other functions they do not get their own `this`, they use the surrounding one.

## 5. Objects, arrays, and `map`, `filter`, `reduce`

An **object** is a bag of key-value pairs, like a Python dict, written with almost the same syntax. From `02_objects_arrays.js`:

```js
const student = { name: "Asha", marks: 88, skills: ["Python", "SQL"] };
student.city = "Bangalore";        // add a property
delete student.skills;             // remove one
const { name, marks } = student;   // destructuring: pull fields into variables
const updated = { ...student, marks: 91 };  // spread: copy with one change
```

Arrays have methods that take functions. Learn these three and you can replace most loops:

```js
const students = [
  { name: "Asha", marks: 88 }, { name: "Ravi", marks: 74 },
  { name: "Meera", marks: 95 }, { name: "Kiran", marks: 58 },
];
const names  = students.map((s) => s.name);              // transform each item
const passed = students.filter((s) => s.marks >= 60);    // keep some items
const total  = students.reduce((sum, s) => sum + s.marks, 0);  // fold into one value
const ranked = [...students].sort((a, b) => b.marks - a.marks);
```

```
names: [ 'Asha', 'Ravi', 'Meera', 'Kiran' ]
passed: [ 'Asha', 'Ravi', 'Meera' ]
average: 78.75
ranked: Meera(95) Asha(88) Ravi(74) Kiran(58)
```

How `reduce` walks the array, with the running total called the **accumulator**:

```
start: sum = 0
Asha  88 -> sum = 0 + 88   = 88
Ravi  74 -> sum = 88 + 74  = 162
Meera 95 -> sum = 162 + 95 = 257
Kiran 58 -> sum = 257 + 58 = 315   <- the result
```

Two warnings. `sort` changes the array in place, so copy it first with `[...arr]`. And without a compare function, `sort` compares items as strings, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. Always pass `(a, b) => a - b` for numbers.

Objects are passed **by reference**, like Python lists: `const b = a; b.x = 99;` changes `a.x` too. `JSON.stringify` and `JSON.parse` convert objects to and from JSON text.

## 6. Closures, prototypes and classes

A **closure** is a function that remembers the variables of the place where it was created, even after that place has finished running. From `03_closures_classes.js`:

```js
function makeCounter() {
  let count = 0;             // private: nothing outside can reach it
  return () => { count += 1; return count; };
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1(), c1(), c1(), "| c2:", c2());   // 1 2 3 | c2: 1
```

```
makeCounter() call #1           makeCounter() call #2
+-----------------+             +-----------------+
| count: 3        | <- c1       | count: 1        | <- c2
+-----------------+             +-----------------+
each returned arrow function keeps its own box alive
```

Closures are everywhere in JavaScript: every event handler and callback that uses an outside variable is one.

**Prototypes.** JavaScript did not start with classes. Instead every object has a hidden link to another object, its **prototype**. When you read a property that the object does not have, JavaScript follows the link and looks there, then that object's prototype, and so on (the **prototype chain**).

```js
const animal = { speak() { return `${this.name} makes a sound`; } };
const dog = Object.create(animal);   // dog's prototype is animal
dog.name = "Bruno";
dog.speak();                          // "Bruno makes a sound", found on animal
```

```
dog { name: "Bruno" } --prototype--> animal { speak() } --prototype--> Object.prototype --> null
```

**Classes** arrived in ES2015 as nicer syntax over exactly this system:

```js
class Account {
  #balance = 0;                          // # makes a truly private field
  constructor(owner) { this.owner = owner; }
  deposit(amount) {
    if (amount <= 0) throw new Error("amount must be positive");
    this.#balance += amount;
    return this;                         // return this so calls can be chained
  }
  get balance() { return this.#balance; }
}
class SavingsAccount extends Account {
  constructor(owner, rate) { super(owner); this.rate = rate; }
  addInterest() { return this.deposit(this.balance * this.rate); }
}
const acc = new SavingsAccount("Sham", 0.05);
acc.deposit(1000).addInterest();         // Sham: Rs 1050
```

`typeof Account` is `"function"`, and the methods live on `SavingsAccount.prototype`. Classes are prototypes wearing a suit.

## 7. The event loop

This is the single most important idea in JavaScript. JavaScript runs your code on **one thread**. Yet a web page can wait for a network reply, a timer and a click all at once without freezing. How?

The answer: JavaScript never waits. Slow work (timers, network, disk) is handed to the browser or to Node's C library (libuv), which do it in the background. When the work finishes, a **callback** is put in a queue. The **event loop** takes callbacks from the queues and runs them, one at a time, whenever the call stack is empty.

```
   +---------------------+       hands off slow work      +---------------------------+
   |     CALL STACK      | -----------------------------> | Browser / libuv (C code)  |
   | (your code, 1 at a  |   setTimeout, fetch, fs.read   | timers, network, disk     |
   |  time, to the end)  |                                +-------------+-------------+
   +----------^----------+                                              | done: queue callback
              |                                                         v
              |            +---------------------------------------------------------+
              |            | MICROTASK QUEUE: promise .then, await continuations      |  run ALL first
              +--EVENT-----+---------------------------------------------------------+
                 LOOP      | TASK (MACROTASK) QUEUE: timers, I/O callbacks, events    |  then ONE of these
                           +---------------------------------------------------------+
```

The rule the loop follows:

1. Run the current script to the end. Nothing interrupts it.
2. Run **every** microtask (promise callbacks), including any new ones they add.
3. Take **one** task (a timer, an I/O callback, a click) and run it.
4. Back to step 2. In a browser, the screen is repainted between tasks.

Predict the output of `04_event_loop.js` before running it:

```js
console.log("1 sync: start");
setTimeout(() => console.log("6 macrotask: setTimeout 0"), 0);
setImmediate(() => console.log("7 macrotask: setImmediate (Node only)"));
Promise.resolve().then(() => console.log("4 microtask: promise.then"));
queueMicrotask(() => console.log("5 microtask: queueMicrotask"));
process.nextTick(() => console.log("3 nextTick (Node runs these before promises)"));
console.log("2 sync: end");
```

```
1 sync: start
2 sync: end
3 nextTick (Node runs these before promises)
4 microtask: promise.then
5 microtask: queueMicrotask
6 macrotask: setTimeout 0
7 macrotask: setImmediate (Node only)
8 busy for 200 ms...
9 a 10 ms timer actually fired after 200 ms
```

Even a 0 ms timer waits for the script and all microtasks. (Lines 6 and 7 can swap between runs; a Node detail.) In part two, a `while` loop spins for 200 ms, so a 10 ms timer set just before it fires after 200 ms. **Never block the event loop**: a long calculation freezes the whole web page, or makes a Node server stop answering every user at once. Heavy work goes to a Worker thread or another service.

## 8. Callbacks, promises and `async`/`await`

Three generations of the same idea: "do this, and when it finishes, run that". From `05_async.js`:

**Callbacks** (Node's original style). The function takes another function to call later, error first:

```js
fs.readFile(fileA, "utf8", (err, data) => {
  if (err) return console.error(err);
  console.log("callback:", data);
});
```

Fine for one step, but several steps in a row nest deeper and deeper, the famous **callback hell**.

**Promises** (ES2015). A promise is an object standing for a value that is not ready yet. It is **pending**, then either **fulfilled** with a value or **rejected** with an error. You attach steps with `.then` and one error handler with `.catch`:

```js
fsp.readFile(fileB, "utf8")
  .then((text) => { console.log("promise:", text); return fsp.readFile("missing.txt", "utf8"); })
  .catch((e) => console.log("promise caught:", e.code));   // ENOENT
```

You can make your own promise by wrapping a callback API:

```js
function sleep(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
```

**`async`/`await`** (ES2017). Mark a function `async` and you may write `await` before a promise. The function pauses there without blocking anything else (the rest of it becomes a microtask), and errors become normal exceptions you catch with `try`/`catch`:

```js
async function main() {
  const text = await fsp.readFile(fileA, "utf8");
  try { await fsp.readFile("nope.txt"); } catch (e) { console.log("caught:", e.code); }

  await sleep(150); await sleep(150);                           // one after another: ~300 ms
  const both = await Promise.all([sleep(150, "x"), sleep(150, "y")]);  // together: ~150 ms
}
```

```
sequential took ~300 ms
parallel took ~150 ms [ 'x', 'y' ]
```

`Promise.all` is the habit to learn: when steps do not depend on each other, start them all and await them together.

## 9. Modules

For years JavaScript had no module system, so Node invented **CommonJS** (`require` and `module.exports`, used in the `cli/` project). ES2015 added the official **ES modules** (`import` and `export`), which browsers and Node both support. Files ending in `.mjs`, or any `.js` in a folder whose `package.json` says `"type": "module"`, are ES modules. From `06_modules/`:

```js
// grades.mjs
export const PASS_MARK = 40;
export function grade(marks) { /* ... */ }
export default function average(list) { /* ... */ }

// main.mjs
import average, { grade, PASS_MARK } from "./grades.mjs";
```

Anything not exported stays private to the file. **npm** is how you get other people's modules: `npm install express` downloads a package into `node_modules/` and records it in `package.json`. Never commit `node_modules/`.

## 10. The DOM: JavaScript in the browser

When the browser loads HTML, it builds a tree of objects, the **Document Object Model** (DOM). JavaScript can find, change, add and remove nodes in that tree, and listen for events.

```
document
 └─ html
     └─ body
         ├─ h1#title     "To-do"
         ├─ form#form
         │   ├─ input#task
         │   └─ button   "Add"
         ├─ ul#list      <- we add <li> nodes here
         └─ p#count      "0 tasks"
```

From `08_dom/app.js` (open `08_dom/index.html` in any browser):

```js
const form = document.querySelector("#form");
const list = document.querySelector("#list");
form.addEventListener("submit", (event) => {
  event.preventDefault();                 // stop the page reloading
  const li = document.createElement("li");
  li.textContent = input.value.trim();    // textContent, never innerHTML, for user input
  li.addEventListener("click", () => li.remove());
  list.append(li);
});
```

Using `innerHTML` with text a user typed lets them inject their own HTML and scripts, an attack called **cross-site scripting (XSS)**. `textContent` treats it as plain text. Frameworks like React do this DOM work for you, but underneath it is exactly this.

## 11. Node.js basics: files and HTTP

Node gives JavaScript what a browser deliberately hides: files, processes and raw network sockets. Its built-in modules start with `node:`. A complete web server from `07_http_server.js`:

```js
const http = require("node:http");
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from Node\n");
  } else if (req.method === "GET" && req.url === "/api/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ now: new Date().toISOString() }));
  } else {
    res.writeHead(404); res.end("Not found\n");
  }
});
```

The demo listens on 127.0.0.1 on a free port, calls itself with the built-in `fetch`, prints, and stops:

```
200 / Hello from Node
200 /api/time {"now":"2026-12-27T08:04:02.294Z"}
404 /nope Not found
```

One thread serves many users because each handler finishes quickly and all waiting happens through the event loop. Express (Track 2) adds routing and middleware on top of this same module.

## 12. TypeScript

JavaScript's flexibility hurts in big codebases: you rename a field and find out at run time, in production, that some file still uses the old name. **TypeScript** adds static types that are checked by the compiler `tsc` and then **erased**: the output is plain JavaScript. Every JavaScript file is already valid TypeScript, so teams can add types gradually.

```ts
interface Student { id: number; name: string; marks: number }
const s: Student = { id: 1, name: "Asha", marks: "88" };
function shout(x: string | number) { return x.toUpperCase(); }
```

```
a.ts(2,43): error TS2322: Type 'string' is not assignable to type 'number'.
a.ts(4,12): error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
  Property 'toUpperCase' does not exist on type 'number'.
```

Both bugs are caught before the code ever runs. The main tools, all in `ts/src/gradebook.ts`:

**Basic and union types.** `number`, `string`, `boolean`, arrays `number[]`, and unions with `|`. A union of string literals works like an enum:

```ts
export type Grade = "O" | "A" | "B" | "C" | "D" | "F";
```

**Interfaces** describe object shapes. `?` marks an optional property and `readonly` stops changes:

```ts
export interface Student {
  readonly id: number;
  name: string;
  marks: number;
  email?: string;
}
```

**Narrowing.** A value of type `unknown` (for example parsed JSON from the internet) cannot be used until you check it. Each `typeof` check narrows the type, and TypeScript follows your `if`s:

```ts
export function parseStudent(input: unknown): Result<Student> {
  if (typeof input !== "object" || input === null) return { ok: false, error: "not an object" };
  const { id, name, marks } = input as Record<string, unknown>;
  if (typeof id !== "number" || !Number.isInteger(id)) return { ok: false, error: "id must be an integer" };
  // ... same for name and marks; after the checks TypeScript knows id is a number
}
```

**Discriminated unions** make "success or failure" explicit. Check the `ok` field and TypeScript knows which half you have:

```ts
export type Result<T> = { ok: true; value: T } | { ok: false; error: string };
const r = parseStudent(data);
if (r.ok) console.log(r.value.name);   // value exists only here
else console.log(r.error);             // error exists only here
```

**Generics** let one function or class work for many types while keeping them checked. `T` is a type parameter, filled in at each use:

```ts
export function groupBy<T, K extends string>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of items) (groups[keyOf(item)] ??= []).push(item);
  return groups;
}
export class Registry<T extends { readonly id: number }> { /* add, get, all */ }
```

`extends` adds a **constraint**: `Registry<Student>` works because `Student` has an `id`; `Registry<string>` is a compile error.

**`tsconfig.json`** tells `tsc` what to do. The important settings in `ts/tsconfig.json`:

| Setting | Meaning |
|---|---|
| `"strict": true` | All the safety checks, such as no silent `any` and `null` not allowed everywhere. Always on for new code |
| `"noUncheckedIndexedAccess": true` | `arr[5]` has type `T \| undefined`, because the item might not exist |
| `"target": "ES2022"`, `"module": "NodeNext"` | Which JavaScript to output, and Node's module rules (imports end in `.js`) |
| `"rootDir": "src"`, `"outDir": "dist"` | Read TypeScript from here, write JavaScript there |

Remember that types are erased: TypeScript checks your code, not your data. Data from outside (a request body, a file) still needs run-time checks like `parseStudent`.

## 13. How AI is changing it

- **AI tools write a lot of JavaScript and TypeScript.** Web apps are what people most often ask coding assistants for, usually as React with TypeScript (Lesson 22). Your job shifts to reading, testing and fixing that code, so the event loop and closures matter more, not less.
- **Types help the AI and you.** `tsc` is a fast, cheap check on generated code, and types give an assistant precise context about your project.
- **Faster tools.** Much JavaScript tooling is being rewritten in faster languages: esbuild is written in Go, several bundlers and linters in Rust, and in 2025 Microsoft announced it is porting the TypeScript compiler itself to Go for much faster builds. You will meet both languages in the next two lessons.
- **Supply-chain risk.** An assistant can suggest an npm package that does not exist, and attackers register such names with malicious code. Check every package name and its download history before `npm install`.

---

## Build along

All code is in [`code/languages/G03-js-ts/`](../../../code/languages/G03-js-ts/). Its README lists every file, how to run it and what was tested. Work through `01_basics.js` to `07_http_server.js` in order, then open `08_dom/index.html` in a browser.

**Project 1: `cli/textstats.js`, a command-line tool.** It counts lines, words and characters like Unix `wc`, and shows the most common words with a bar chart. It reads a file or standard input, takes `--top N`, `--skip-common` and `--json`, and exits with code 2 on bad options. The logic lives in `textstats-lib.js` so it can be tested without running the CLI.

```bash
node cli/textstats.js cli/sample.txt --top 4 --skip-common
```

```
lines: 3  words: 27  chars: 124
top 4 words:
  dog                3 ###
  fox                3 ###
  lazy               2 ##
  quick              2 ##
```

Tests use Node's built-in runner `node:test` with `assert.deepEqual(topWords("b a b c a b", 2), [["b", 3], ["a", 2]])` style checks, so nothing needs installing: `node --test cli/textstats.test.js` runs 8 tests, two of which start the real CLI as a child process.

A real bug the tests caught: the first word pattern `/[\p{L}\p{N}']+/gu` cut "ನಮಸ್ಕಾರ" into pieces, because Kannada vowel signs are Unicode **combining marks**, not letters. Adding `\p{M}` fixed it. Test with your own language.

**Project 2: `ts/`, a typed grade book module.** `src/gradebook.ts` has the `Grade` union, the `Student` interface, the `Result<T>` union, `parseStudent` with narrowing, a generic `groupBy` and a generic `Registry<T>` class, and a `summarise` function. `src/gradebook.test.ts` tests all of it.

```bash
cd ts
tsc                          # strict compile: src/*.ts -> dist/*.js
node --test dist/*.test.js   # 6 tests, all pass
```

The test file imports `node:test`, which needs type information, normally from `npm install --save-dev @types/node`. To stay download-free, `ts/types/node-test.d.ts` is a small hand-written **declaration file**: types only, no code, which is how TypeScript learns about JavaScript libraries.

## Key terms

- **ECMAScript**, **V8**, **JIT compilation**, **Node.js**, **npm**
- **Primitive type**, **`typeof`**, **`===` vs `==`**, **truthy / falsy**, **`??`**
- **Arrow function**, **first-class function**, **destructuring**, **spread (`...`)**
- **`map` / `filter` / `reduce`**, **accumulator**
- **Closure**, **prototype**, **prototype chain**, **class**, **private field (`#`)**
- **Event loop**, **call stack**, **task (macrotask) queue**, **microtask queue**, **blocking**
- **Callback**, **promise** (pending, fulfilled, rejected), **`async` / `await`**, **`Promise.all`**
- **CommonJS vs ES modules**, **DOM**, **XSS**
- **TypeScript**, **type erasure**, **interface**, **union type**, **narrowing**, **discriminated union**, **generic**, **constraint**, **declaration file (`.d.ts`)**, **`tsconfig.json`**

## Check yourself

1. Why does `[10, 9, 1].sort()` return `[1, 10, 9]`, and how do you fix it?
2. A page runs `setTimeout(f, 0)` and then `Promise.resolve().then(g)`. Which runs first, `f` or `g`, and why?
3. In `makeCounter`, where does `count` live after `makeCounter` has returned, and why do `c1` and `c2` not share it?
4. TypeScript types are erased when compiled. What does that mean for data that arrives from an HTTP request, and what should your code do about it?

## Try this next

1. **Add a `--min-len N` option** to `textstats.js` that ignores words shorter than N characters. Add it to `parseArgs`, use it in `topWords`, and write two new tests before you write the code.
2. **Make the HTTP server fetch-friendly.** Add `POST /api/echo` to `07_http_server.js` that reads the JSON body and sends it back with a `received_at` field. Collect the body chunks with `req.on("data")` and `req.on("end")`, and return 400 for invalid JSON.
3. **Type the CLI.** Convert `textstats-lib.js` to TypeScript in the `ts/` folder: give `counts` a return type `{ lines: number; words: number; chars: number }`, type `topWords` as returning `[string, number][]`, and see which mistakes `strict` mode finds.

## Go deeper (MTech / PhD level)

- *JavaScript: The Definitive Guide* by David Flanagan: the complete reference to the language and its platform, at a level that answers "why" questions.
- The ECMAScript Language Specification (ECMA-262) from Ecma International: the official definition of the language, including the exact job-queue rules behind the event loop.
- *Programming TypeScript* by Boris Cherny: types, generics and the type system's theory, aimed at engineers building large codebases.
- "JavaScript: The First 20 Years" by Allen Wirfs-Brock and Brendan Eich (HOPL IV, 2020): the detailed history of the language written by two people who shaped it.

**Next:** [Guide G4: Rust from scratch](G04-rust-from-scratch.md)

**Back to:** [README](../../reference/contents.md)
