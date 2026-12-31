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

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Run your first line

You already have JavaScript: it is inside your web browser.

1. Open any web page on a computer and press **F12** (on a Mac, Cmd+Option+J in Chrome). Choose **Console**.
2. Click beside the small arrow, type the line below and press Enter.

```javascript
console.log("Hello");
```
```text
Hello
```

`console.log` shows something in the console. The round brackets hold what to show. The quotes say "this is text". The semicolon ends the instruction, like a full stop.

To keep programs in files, install Node.js from nodejs.org. It runs JavaScript outside the browser. Save the line in `hello.js`, open a terminal in that folder and type `node hello.js`.

#### Values and names

A **value** is one piece of data, such as the number `40` or the text `"Asha"`. A **variable** is a name for a value, so that you can use it again.

> **Real-life example:** A variable is a label on a jar. With `let` you may refill the jar. With `const` the lid is sealed: that label stays on that content.

```javascript
const price = 40;
let count = 3;
let total = price * count;
count = 5;
console.log(total, count);
console.log(typeof price, typeof "Asha", typeof true);
```
```text
120 5
number string boolean
```

Read `=` as "becomes". `total` was worked out when `count` was 3, and it does not change by itself later. The program runs once, from top to bottom.

Use `const` by default and `let` only when the value must change. You will meet `var` in old code: it has confusing rules, so do not write it.

`typeof` tells you the kind of value. JavaScript has one kind of number for both `3` and `2.5`. Text is called a **string**. Yes or no is a **boolean**. A variable with no value yet holds `undefined`.

**Predict:** what does `"3" + 4` give, and what does `"3" * 4` give? *(Answer: `"34"` and `12`. With text on one side `+` joins, but `*` only makes sense for numbers, so JavaScript converts the text for you. Convert it yourself with `Number("3")` and there are no surprises.)*

#### Choices

`if` runs the lines in its curly brackets only when the test is true.

```javascript
const marks = 72;
if (marks >= 90) {
  console.log("Excellent");
} else if (marks >= 50) {
  console.log("Pass");
} else {
  console.log("Try again");
}
console.log(5 == "5", 5 === "5");
```
```text
Pass
true false
```

Compare with `===` (same) and `!==` (different). The shorter `==` converts types before comparing, which hides mistakes. Join tests with `&&` (and), `||` (or) and `!` (not).

In a test, these count as false: `false`, `0`, `""`, `null`, `undefined` and `NaN` ("not a number"). Everything else counts as true.

**Predict:** `const items = []; if (items) console.log("yes");` Does it print? *(Answer: yes. An empty list is not on the false list. Ask `items.length > 0` instead.)*

#### Loops

A loop repeats lines. Use `for ... of` to walk through a list and a counting `for` when you need numbers.

```javascript
for (const fruit of ["mango", "apple"]) {
  console.log(fruit);
}
for (let i = 1; i <= 3; i++) {
  console.log("Day", i);
}
```
```text
mango
apple
Day 1
Day 2
Day 3
```

The brackets of the second loop have three parts: start with `i = 1`, continue while `i <= 3`, add one after each round. `i++` means "add one to i".

**Predict:** you write `i >= 3` instead of `i <= 3`. How many rounds run? *(Answer: none. The test is false at the very start, so the loop never begins.)*

#### Lists and objects

An **array** is a list in order. An **object** stores values under names, like a form with labelled boxes.

```javascript
const fruits = ["mango", "apple"];
fruits.push("banana");
console.log(fruits[0], fruits.length, fruits[9]);

const book = { title: "Binary", pages: 40 };
book.pages += 5;
console.log(book.title, book.pages, book.author);
```
```text
mango 3 undefined
Binary 45 undefined
```

Counting starts at 0. Asking for something that is not there gives `undefined`, not an error. The error comes one step later, for example when you ask `undefined` for its length.

`const` seals the label, not the contents, so you may still push into a `const` array.

**Predict:** `const a = [1]; const b = a; b.push(2);` What is `a.length`? *(Answer: 2. There is one array with two names. `[...a]` makes a copy.)*

#### Functions

A **function** is a named set of instructions. Values go in through the brackets, and `return` hands one back.

```javascript
function withTax(price, rate = 0.18) {
  return price * (1 + rate);
}
const double = (n) => n * 2;

console.log(withTax(100), double(21));
```
```text
118 42
```

The second form is an **arrow function**. When it has one expression, it returns it without the word `return`. `rate = 0.18` is a default for when you leave it out.

**Predict:** a function has no `return`. What does calling it give? *(Answer: `undefined`.)*

#### Reading an error message

| Message | What it means |
|---|---|
| `ReferenceError: x is not defined` | misspelt name, or used outside the brackets where it was made |
| `TypeError: Cannot read properties of undefined` | the thing **before** the dot was missing |
| `TypeError: x is not a function` | you put brackets after something that is not a function |
| `SyntaxError: Unexpected token` | a bracket, comma or quote is missing, often just before |

Under the message is a file name and line number. Go there first and print the value before the dot.

**You are ready for level 2 when** you can write, without looking, a function that takes an array of numbers and returns the largest.

#### Theory recap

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

#### Work with whole lists

Three methods replace most loops. Each takes a function and runs it on every item.

```javascript
const cart = [
  { name: "pen", price: 10, qty: 3 },
  { name: "book", price: 250, qty: 1 },
];
const names = cart.map((item) => item.name);
const cheap = cart.filter((item) => item.price < 100);
const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log(names, cheap.length, total);
```
```text
[ 'pen', 'book' ] 1 280
```

`map` changes every item, `filter` keeps some, and `reduce` boils the list down to one value, starting here from 0. None of them touches the original.

**Predict:** what does `[10, 9, 1].sort()` give? *(Answer: `[1, 10, 9]`. By default `sort` compares as text, and "10" comes before "9". Use `.sort((a, b) => a - b)`.)*

#### Change a web page

The browser turns HTML into a tree of objects called the **DOM**. Your code finds an object, changes it, and the page follows. Save this as `counter.html` and open it in a browser:

```html
<button id="like">Likes: 0</button>
<script>
  let likes = 0;
  const button = document.querySelector("#like");
  button.addEventListener("click", () => {
    likes += 1;
    button.textContent = `Likes: ${likes}`;
  });
</script>
```

`querySelector` finds the button by its id. `addEventListener` says "when this happens, run that function". Text in backticks may contain `${...}`, which is worked out and put in place.

> **Warning:** Put a visitor's text on the page with `textContent`, not `innerHTML`. With `innerHTML`, a visitor can type HTML that runs as code. That attack is called cross-site scripting.

#### Waiting without freezing

Fetching something over the internet takes time. JavaScript does not stop and wait. It gives you a **promise**: an object that will hold the result later. `await` pauses this one function until the promise is ready, while the page keeps working.

> **Real-life example:** A promise is the token you get at a food counter. You sit down and do other things, and the token is later swapped for food, or for "sorry, sold out".

```javascript
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function order(dish) {
  await wait(10);
  if (dish === "soup") throw new Error("sold out");
  return `${dish} is ready`;
}

console.log(await order("dosa"));
try {
  await order("soup");
} catch (error) {
  console.log("Sorry:", error.message);
}
```
```text
dosa is ready
Sorry: sold out
```

With a real address, use `fetch`. It fails only when there is no answer at all, so check `response.ok` too: a "404 not found" page still counts as an answer.

**Predict:** you forget `await` and write `console.log(order("dosa"))`. What is printed? *(Answer: `Promise { <pending> }`. You printed the token, not the food.)*

#### Split code into files

A file can share names with `export`, and another can take them with `import`. Files used this way are **modules**. In Node, name them `.mjs` or put `"type": "module"` in `package.json`.

```javascript
// money.mjs
export const rupees = (n) => `₹${n.toFixed(2)}`;

// shop.mjs
import { rupees } from "./money.mjs";
```

`npm init` starts a project, and `npm install name` adds a package that others wrote. Check who maintains a package before you add it: its code runs with your permissions.

**You are ready for level 3 when** you have finished the project further down and fixed a bug in it alone.

#### Theory recap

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

#### Closures

A function remembers the variables that were around it when it was made, even after the outer function has ended. The function and its memory together are a **closure**.

```javascript
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const a = makeCounter();
const b = makeCounter();
a();
console.log(a(), b());
```
```text
2 1
```

Each call to `makeCounter` creates a fresh `count`. Nobody outside can reach it except through the returned function, which makes it a simple way to keep data private. The same feature causes leaks: an event listener that is never removed keeps everything it remembers in memory.

#### The event loop

Your code runs on one thread, one piece at a time. Waiting work sits in queues. When the current piece is finished, the engine first empties the **microtask** queue (promises), and then takes one **task** (timers, clicks, network events).

```javascript
console.log("1");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("2");
```
```text
1
2
promise
timer
```

"0 milliseconds" means "as soon as the queue lets you", not "now". This has a practical result: a loop that calculates for two seconds freezes the whole page, because no click can be handled in between. Move such work to a **Web Worker** or cut it into pieces.

**Predict:** you `await` ten downloads one after another, each taking 1 second. How long is that, and how long with `Promise.all`? *(Answer: about 10 seconds against about 1. `await` in a loop waits for each before starting the next. `Promise.all` starts all of them first.)*

#### Objects behind objects

Every object has a hidden link to another object, its **prototype**. If a property is missing, JavaScript looks there, then in the prototype's prototype. `class` is a tidy way to set this up.

```javascript
class Account {
  #balance = 0;
  deposit(amount) {
    if (amount <= 0) throw new RangeError("must be positive");
    this.#balance += amount;
    return this;
  }
  get balance() { return this.#balance; }
}
const acc = new Account().deposit(50).deposit(25);
console.log(acc.balance, Object.hasOwn(acc, "deposit"));
```
```text
75 false
```

`deposit` is not stored on `acc`. It is found on the prototype, so a million accounts share one function. The `#` makes a field truly private.

`this` depends on how a function is **called**, not on where it is written. After `const d = acc.deposit`, calling `d(5)` fails, because nothing stands before the dot. Arrow functions have no `this` of their own and use the one around them.

#### Test it

```javascript
import test from "node:test";
import assert from "node:assert/strict";

test("adds up", () => {
  assert.equal([1, 2].reduce((a, b) => a + b, 0), 3);
});
```

Run `node --test`. Nothing needs installing. Test the edges first: empty list, one item, missing value, very large number.

#### Theory recap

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

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### How engines make it fast

A property lookup such as `point.x` looks as if it needs a search by name each time. Engines avoid that. Objects built in the same way share a **hidden class** (also called a shape) that says "x is stored first, y second". At each place in the code the engine remembers the last shape it saw, an **inline cache**. If the next object has the same shape, `point.x` becomes one check and one memory read.

Hot functions are then compiled to machine code that assumes the shapes and types stay as they were. When the assumption breaks, the engine **deoptimises**: it throws that machine code away and returns to the slow path. This explains two habits of fast code: set all fields in the constructor in the same order, and do not mix numbers and text in one array.

#### Why the odd corners can never be fixed

`typeof null` gives `"object"`, a mistake from the first version. A repair was discussed and dropped, because real pages depend on it. "Don't break the web" is the first rule of TC39, the committee that decides on changes. Proposals climb through numbered stages and need working implementations before they enter the standard. The history paper on the reading list shows how a language can be shaped more by what already exists than by what would be best.

#### Analysing programs that can do anything

Property names can be computed, objects can change at any time, and `eval` runs text as code. A tool that must be right about every possible run is forced to say "it could be anything" almost everywhere. So practical tools give up a guarantee. Some are **unsound** on purpose: they may miss a bug, in return for few false alarms. Choosing what to give up, and measuring what it costs, is a research field of its own.

#### Open questions to work on

- How much of a page's start-up time is parsing and compiling code that is never used?
- How often do shapes change in real programs, and which coding habits cause it?
- Can a package's permissions be limited without breaking the packages that depend on it?

**A master's-size project:** Write a small promise library that passes a public test suite (Promises/A+ has one), then explain the event loop with it. Before each test group, write down which queue you expect every callback to wait in.

#### Theory recap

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

## Project: a to-do app, step by step

You will build a to-do list that survives closing the browser. Put the thinking part in plain functions first and the page around it later: that makes it easy to test. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: describe a task.** What must you know about one task? Its text, whether it is done, and something that tells two equal texts apart.

<details><summary>Show step 1</summary>

```javascript
const task = { id: 1, text: "Buy milk", done: false };
console.log(task.text, task.done);
```
```text
Buy milk false
```

</details>

**Step 2: add and toggle without changing the old list.** Each function takes a list and returns a new one. The old list stays as it was, so undo becomes easy later. Which array method changes one item and keeps the rest?

<details><summary>Show step 2</summary>

```javascript
const add = (tasks, text) => {
  const clean = text.trim();
  if (!clean) return tasks;
  const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
  return [...tasks, { id, text: clean, done: false }];
};
const toggle = (tasks, id) => tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));

let tasks = add([], " Buy milk ");
tasks = add(tasks, "   ");
tasks = toggle(add(tasks, "Call Ravi"), 2);
console.log(tasks.map((t) => `${t.id} ${t.text} ${t.done}`));
```
```text
[ '1 Buy milk false', '2 Call Ravi true' ]
```

`...tasks` spreads the old items into the new list. `{ ...t, done: !t.done }` copies a task and changes one field. The text of only spaces was ignored.

</details>

**Step 3: draw the list.** Write `render()` that empties the list on the page and draws every task again. It is simpler than finding what changed, and quick enough for hundreds of tasks.

**Step 4: remember.** `localStorage` keeps text in the browser. Turn the list into text with `JSON.stringify` and back with `JSON.parse`. What should happen on the first visit, when nothing is stored?

**Step 5: the whole app.** Save it as `todo.html` and open it.

<details><summary>Show the whole app</summary>

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>To do</title>
<h1>To do</h1>
<form id="form">
  <label>New task <input id="text" autocomplete="off"></label>
  <button>Add</button>
</form>
<ul id="list"></ul>
<p id="left"></p>
<script>
  const add = (tasks, text) => {
    const clean = text.trim();
    if (!clean) return tasks;
    const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
    return [...tasks, { id, text: clean, done: false }];
  };
  const toggle = (tasks, id) => tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));

  const $ = (selector) => document.querySelector(selector);
  let tasks = JSON.parse(localStorage.getItem("tasks") ?? "[]");

  function update(next) {
    tasks = next;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    render();
  }

  function render() {
    $("#list").replaceChildren(...tasks.map((t) => {
      const item = document.createElement("li");
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = t.done;
      box.addEventListener("change", () => update(toggle(tasks, t.id)));
      label.append(box, " ", t.text);
      item.append(label);
      return item;
    }));
    $("#left").textContent = `${tasks.filter((t) => !t.done).length} left`;
  }

  $("#form").addEventListener("submit", (event) => {
    event.preventDefault();
    update(add(tasks, $("#text").value));
    $("#text").value = "";
  });
  render();
</script>
</html>
```

`??` means "use the right side if the left is null or undefined": that is the first visit. `event.preventDefault()` stops the browser from reloading the page when the form is sent.

</details>

**Step 6: make it yours.**

1. Beginner: add a "Clear finished" button with `filter`.
2. Confident: add All, Active and Done views, and three tests for `add` with `node --test`.
3. Advanced: add undo by keeping the earlier lists in an array.
4. Master's: draw 10,000 tasks. Measure redrawing everything against changing only what differs. Predict the ratio first.

## Test yourself

```tutor
# Values and names -> values-and-names
? What does `console.log("3" + 4)` show?
= 34
~ One side is text. What does `+` do with text?
! With text on either side, `+` joins.
? What does this print?
| let n = 2;
| const m = n * 10;
| n = 7;
| console.log(m);
= 20
~ When was `m` worked out? What was `n` then?
! `m` was calculated once. Changing `n` later does not touch it.
? `const a = [1]; a.push(2);` What happens?
* It works, and `a` has two items
- An error, because `a` is `const`
- `a` stays `[1]`
~ What exactly does `const` seal: the label or what it is stuck on?
! `const` stops you from giving the name a new value. The array itself may change.
# Choices -> choices
? What is `5 === "5"`?
= false
~ Are the two sides the same type?
! `===` never converts, and a number is not a text.
? Which of these counts as true in an `if`?
* `[]`
- `0`
- `""`
~ Only a short list of values counts as false. Is an empty array on it?
! Every object counts as true, even an empty one.
? What does `null ?? "none"` give?
= none
~ `??` looks for two special values on its left. Is `null` one of them?
! `??` uses the right side when the left is `null` or `undefined`.
# Lists and objects -> lists-and-objects
? `const f = ["a", "b"];` What is `f[2]`?
= undefined
~ Where does counting start, and is there anything at that position?
! Positions are 0 and 1. A missing item gives `undefined`, not an error.
? What does `[1, 2, 3].filter((n) => n > 1).length` give?
= 2
~ How many of the numbers pass the test?
! 2 and 3 pass, so the new list has two items.
? What does `[10, 9, 1].sort()` start with?
= 1
~ It compares as text. Which text comes first in a dictionary: "1", "10" or "9"?
! The result is `[1, 10, 9]`: text order, not number order.
# Functions and closures -> functions
? What does `((n) => { n * 2; })(4)` return?
= undefined
~ The body has curly brackets. Is there a `return`?
! With curly brackets an arrow function needs `return`.
? What does this print?
| const make = () => { let c = 0; return () => ++c; };
| const x = make(), y = make();
| x(); x();
| console.log(y());
= 1
~ How many separate `c` variables exist?
! Every call to `make` creates its own `c`, and `y` was called once.
? `const d = acc.deposit; d(5);` Why does it fail?
* `this` is lost, because nothing stands before the dot
- Methods cannot be stored in variables
- `d` is a copy that has no body
~ What decides the value of `this`: where a function is written or how it is called?
! `this` comes from the call. `acc.deposit(5)` has an object before the dot, `d(5)` does not.
# Waiting -> waiting-without-freezing
? What does `console.log(fetch("/data"))` show?
* A promise
- The data
- `undefined`
~ Does the program stop at that line until the network answers?
! You get the promise at once. `await` gives you what it delivers.
? `fetch` gets a "404 not found" answer. What happens?
* It succeeds, and `response.ok` is false
- It throws an error
- It returns `null`
~ Did the server answer at all?
! `fetch` fails only when there is no answer. Check `response.ok` yourself.
? Five independent 1-second requests. What takes about 1 second in total?
* `await Promise.all(requests)`
- `await` each one inside a loop
- Leaving out `await`
~ Which one starts all of them before waiting for any?
! `Promise.all` waits for requests that are already running side by side.
# The event loop -> the-event-loop
? What is printed last?
| setTimeout(() => console.log("A"), 0);
| Promise.resolve().then(() => console.log("B"));
| console.log("C");
= A
~ First the running code, then one of two queues. Which queue goes first?
! C, then promises (B), then timers (A).
? A loop calculates for 3 seconds. What happens to clicks in that time?
* They wait until the loop is done
- They are handled in between
- They are lost
~ How many threads run your page's code?
! One thread, one piece at a time. The clicks wait in a queue.
? Where should a long calculation go so that the page stays usable?
* A Web Worker
- An `async` function
- A promise
~ Which of these really runs on another thread?
! `async` and promises only organise waiting. A worker has its own thread.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [JavaScript: the first 20 years](https://doi.org/10.1145/3386327) (Wirfs-Brock and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Eloquent JavaScript* (Haverbeke, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
