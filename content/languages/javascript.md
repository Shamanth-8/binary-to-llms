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
