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

This page is a complete course. It starts from zero: you do not need to know JavaScript first, because everything used here is explained. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer.

### Level 1: Beginner

#### Run your first program

TypeScript is JavaScript plus notes about what kind of data goes where. A checker reads the notes, warns you about mistakes, and removes them. What is left is JavaScript, which runs in browsers and in Node.js.

1. To try it with nothing installed, open the **Playground** on typescriptlang.org.
2. To work on your computer, install Node.js from nodejs.org. Make a folder, open a terminal in it, and type `npm init -y`, then `npm install --save-dev typescript tsx`.
3. Save the line below as `hello.ts` and type `npx tsx hello.ts`.

```typescript
console.log("Hello");
```
```text
Hello
```

`console.log` shows something on the screen. The quotes say "this is text".

> **Warning:** `tsx` only removes the types and runs the code. It does not check them. Your editor checks while you type, and `npx tsc --noEmit --strict hello.ts` checks everything. Use both.

#### Values, names and types

A **variable** is a name for a value. `const` makes a name that keeps its value, and `let` one that may change. After a colon you can write the **type**: what kind of value belongs there.

> **Real-life example:** A type is the label on a bin: glass, paper, food. The label does no work itself. It stops you from throwing a banana into the glass bin, before the truck arrives.

```typescript
const title: string = "Binary";
let pages: number = 40;
const inStock = true;
pages = pages + 5;
console.log(title, pages, inStock);
```
```text
Binary 45 true
```

`string` is text, `number` is any number and `boolean` is `true` or `false`. `inStock` has no note, yet TypeScript knows it is a boolean from the value. This is **inference**. Write types on what goes into a function, and let inference do most of the rest.

**Predict:** what happens at `pages = "many"`? *(Answer: the checker says "Type 'string' is not assignable to type 'number'". You see it in the editor, before the program ever runs.)*

#### Choices and loops

`if` runs lines only when a test is true. `for ... of` walks through a list.

```typescript
const marks: number[] = [35, 72, 95];
for (const m of marks) {
  if (m >= 90) {
    console.log(m, "excellent");
  } else if (m >= 50) {
    console.log(m, "pass");
  } else {
    console.log(m, "try again");
  }
}
```
```text
35 try again
72 pass
95 excellent
```

`number[]` means "a list of numbers". Compare with `===` (same) and `!==` (different). One `=` stores, three compare.

**Predict:** swap the first two tests so that `m >= 50` comes first. What is printed for 95? *(Answer: "pass". The first true test wins and the rest are skipped.)*

#### Functions

A **function** is a named set of instructions. Say what goes in and what comes out.

```typescript
function withTax(price: number, rate = 0.18): number {
  return price * (1 + rate);
}
const shout = (text: string) => text.toUpperCase() + "!";

console.log(withTax(100), shout("hi"));
```
```text
118 HI!
```

`: number` after the brackets is the type of the answer. The second form is an arrow function, a short way to write small functions. `rate = 0.18` is a default, so its type is inferred.

Now `withTax("100")` is an error in your editor. In plain JavaScript the same mistake runs, and can give a wrong number without a word.

#### Objects

An **object** keeps several values under names. `type` gives that shape a name of its own.

```typescript
type Book = {
  title: string;
  pages: number;
  author?: string;
};

const book: Book = { title: "Logic", pages: 60 };
console.log(book.title, book.author ?? "unknown author");
```
```text
Logic unknown author
```

The question mark means "may be missing". TypeScript then makes you deal with the missing case: `book.author.length` is an error until you check. `??` means "or this, if missing".

**Predict:** you write `book.titel`. When do you find out? *(Answer: at once, in the editor: "Property 'titel' does not exist". In JavaScript you would get `undefined` while the program runs, perhaps in front of a customer.)*

#### Reading an error message

Long messages are nested: the first line is the summary and the last line is the exact spot. Read the first and the last.

| Message | What it means |
|---|---|
| `Type 'X' is not assignable to type 'Y'` | you put an X where a Y belongs |
| `Object is possibly 'undefined'` | check for the missing case first |
| `Property 'x' does not exist on type 'Y'` | misspelt, or the type is too narrow |
| `Parameter 'x' implicitly has an 'any' type` | write a type after the name |

**You are ready for level 2 when** you can write, without looking, a typed function that takes a list of books and returns the total pages.

#### Theory recap

TypeScript is JavaScript with **types**: labels that say what kind of value a variable holds. The compiler checks them before the code runs, so many bugs are caught while you type.

### Level 2: Confident

#### Either this or that

A **union** says that a value is one of several things. Inside an `if`, TypeScript works out which one it must be. That is called **narrowing**.

```typescript
function show(id: string | number): string {
  if (typeof id === "number") {
    return id.toFixed(1);
  }
  return id.toUpperCase();
}
console.log(show(7), show("ab"));
```
```text
7.0 AB
```

Before the `if`, `id.toFixed` is an error, because `id` might be text. After the `return`, only text is left.

#### Make wrong states impossible

Give each case a fixed label, and put on it only what belongs to it. This is the most useful pattern in the language.

```typescript
type Order =
  | { state: "waiting" }
  | { state: "shipped"; tracking: string }
  | { state: "cancelled"; reason: string };

function describe(o: Order): string {
  switch (o.state) {
    case "waiting": return "Packing your order";
    case "shipped": return `On its way: ${o.tracking}`;
    case "cancelled": return `Cancelled: ${o.reason}`;
    default: {
      const missed: never = o;
      return missed;
    }
  }
}
console.log(describe({ state: "shipped", tracking: "IN42" }));
```
```text
On its way: IN42
```

A waiting order with a tracking number cannot even be written down. `never` is the type with no values. If you later add a state and forget it here, `o` is no longer `never` and the checker points at this line.

**Predict:** why not use one type with `tracking?` and `reason?`? *(Answer: it would allow nonsense, such as a cancelled order with a tracking number, and every use would need extra checks.)*

#### Data from outside

Types vanish before the program runs. So they cannot check what a server sends. `as Book` is a promise you make to the checker, not a test. Take outside data as `unknown` and look at it.

```typescript
type Book = { title: string; pages: number };

function isBook(x: unknown): x is Book {
  return typeof x === "object" && x !== null
    && "title" in x && typeof x.title === "string"
    && "pages" in x && typeof x.pages === "number";
}

const data: unknown = JSON.parse('{"title":"Binary","pages":"forty"}');
console.log(isBook(data) ? data.pages + 1 : "not a book");
```
```text
not a book
```

`x is Book` tells the checker what a `true` answer proves. `any` is the opposite of `unknown`: it switches checking off for everything it touches. Avoid it.

#### Turn on strict mode

Run `npx tsc --init` to create `tsconfig.json`, and make sure it contains `"strict": true`. Without it, `null` and `undefined` slip through everywhere. Add `"noUncheckedIndexedAccess": true` as well: then `list[0]` may be `undefined`, which is the truth for an empty list.

**You are ready for level 3 when** you have finished the project further down with no `any` in it.

#### Theory recap

Learn basic types, interfaces and type aliases for objects, union types (`string | number`), optional fields, and generics for reusable functions. Turn on `strict` mode from day one.

#### Another program to read

```typescript
type Payment =
  | { kind: "upi"; vpa: string; amount: number }
  | { kind: "card"; last4: string; amount: number }
  | { kind: "cash"; amount: number };

function describe(p: Payment): string {
  switch (p.kind) {                       // TypeScript knows which fields exist in each branch
    case "upi":  return `UPI to ${p.vpa}: Rs ${p.amount}`;
    case "card": return `Card ending ${p.last4}: Rs ${p.amount}`;
    case "cash": return `Cash: Rs ${p.amount}`;
  }
}

const payments: Payment[] = [
  { kind: "upi", vpa: "asha@bank", amount: 250 },
  { kind: "card", last4: "4242", amount: 1200 },
  { kind: "cash", amount: 80 },
];
payments.forEach(p => console.log(describe(p)));
const total: number = payments.reduce((sum, p) => sum + p.amount, 0);
console.log(`total Rs ${total}`);
```

**What you should see:** Each payment is described correctly. If you wrote `p.vpa` in the card branch, TypeScript would refuse to compile, catching the bug before it runs.

```text
UPI to asha@bank: Rs 250
Card ending 4242: Rs 1200
Cash: Rs 80
total Rs 1530
```

### Level 3: Advanced

#### Generics

A **generic** function works for many types and keeps track of which one it got. `T` is a blank that is filled in at each call.

```typescript
function groupBy<T, K extends string>(items: T[], key: (item: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>();
  for (const item of items) {
    const k = key(item);
    groups.set(k, [...(groups.get(k) ?? []), item]);
  }
  return groups;
}
const g = groupBy([3, 8, 5], (n) => (n % 2 ? "odd" : "even"));
console.log(g.get("odd"), g.get("even"));
```
```text
[ 3, 5 ] [ 8 ]
```

Here `T` became `number` and `K` became `"odd" | "even"`. So `g.get("od")` is an error: the typing mistake is caught. `extends string` limits what may fill the blank.

A useful test: if a type parameter appears only once in the signature, you do not need it.

#### Types made from types

Types can be calculated. A **mapped type** walks over the fields of another type. A **conditional type** chooses with a question mark.

```typescript
type User = { id: number; name: string };

type Changes<T> = { [K in keyof T]?: T[K] };
type Item<T> = T extends (infer E)[] ? E : T;

function update(user: User, changes: Changes<User>): User {
  return { ...user, ...changes };
}
const first: Item<string[]> = "only text fits here";
console.log(update({ id: 1, name: "Asha" }, { name: "Asha R" }), first.length);
```
```text
{ id: 1, name: 'Asha R' } 19
```

`keyof T` is the union of the field names. `infer E` says "find what stands here and call it E". `Changes` already exists in the language as `Partial`, together with `Pick`, `Omit`, `Record` and `ReturnType`. Look there before you write your own.

#### Types that fit by shape

TypeScript compares shapes, not names. If an object has the needed fields, it fits, whatever it is called. This is **structural typing**, and it can be too generous: a customer id and an order id are both numbers and fit each other. The usual trick is a **brand**, a field that exists only in the type:

```typescript
type UserId = number & { readonly __brand: "UserId" };
const userId = (n: number) => n as UserId;

const greet = (id: UserId) => `user ${id}`;
console.log(greet(userId(7)));
```
```text
user 7
```

`greet(7)` is now an error.

#### Move an old project over

Do it in small steps. Allow both languages with `allowJs`, rename one file at a time starting with those that depend on nothing, and turn on strict checks file by file. Packages without types often have them in `@types/name`.

#### Theory recap

Advanced TypeScript: discriminated unions for safe state handling, utility types (`Partial`, `Pick`, `Record`), type narrowing, typing React components and APIs, and configuring builds.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### The checker is allowed to be wrong

A type system is **sound** if a program that passes can never have a type error while running. TypeScript is unsound on purpose. Here is a program that passes every check and still fails:

```typescript
const cats: { meow: string }[] = [{ meow: "miau" }];
const things: object[] = cats;
things.push({});
console.log(cats[1]!.meow);
```
```text
undefined
```

The type promised a string. The hole is in line 2: a list you can write to should not be treated as a list of something wider. Forbidding it would reject a great deal of ordinary JavaScript. The designers chose usefulness and speed over a guarantee, and say so in their goals. The paper "Understanding TypeScript" splits the language into a sound core and the extra rules that break soundness, so you can see exactly what each convenience costs.

#### Gradual typing

Mixing typed and untyped code is called **gradual typing**. The type `any` is not "every value". It is "do not ask", and it fits both ways. In a sound gradual language, checks run at every border between typed and untyped code, so that errors are blamed on the right side. Those checks can cost a lot of time, and measuring that cost, then reducing it, is an active line of research. TypeScript avoids it by removing the types completely: nothing is slower, and nothing is enforced.

#### A programming language inside the types

Conditional types can call themselves, so the type level can calculate anything a computer can. The checker therefore needs a depth limit, or it might never finish. Try it: write a type that adds two numbers by joining tuples and reading `length`. Then ask whether it should ever be in real code.

#### Open questions to work on

- Which bugs in real projects would types have caught, and which kinds never?
- Where do `any` and `as` gather in a project, and do bugs gather there too?
- What would it cost to check the types only at the borders of a program?

**A master's-size project:** Take bugs from an open-source JavaScript project and count how many types would have caught. Decide the rules first: how much effort a person may put into the types, and who judges. Two people should label the same bugs, and you report how often they agree.

#### Theory recap

The type system's design (structural typing, conditional and mapped types), type-level programming and compiler internals.

## Project: a typed shopping cart, step by step

You will build the heart of a shop: a cart with prices, discount codes and clear errors. The types will do half of the work. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: the shapes.** A product has a name and a price. A line in the cart has a product and a quantity. Keep money in whole paise or cents, because decimals pick up tiny errors.

<details><summary>Show step 1</summary>

```typescript
type Product = { id: string; name: string; paise: number };
type Line = { product: Product; qty: number };
const pen: Product = { id: "p1", name: "Pen", paise: 1050 };
const line: Line = { product: pen, qty: 2 };
console.log(line.product.paise * line.qty);
```
```text
2100
```

</details>

**Step 2: discounts.** There are two kinds: a percentage, and an amount off when the cart is large enough. How do you make sure that nobody creates a percentage discount with a minimum amount?

<details><summary>Show step 2</summary>

```typescript
type Discount =
  | { kind: "percent"; percent: number }
  | { kind: "amount"; paise: number; minimum: number };

function reduction(d: Discount, subtotal: number): number {
  switch (d.kind) {
    case "percent": return Math.round(subtotal * d.percent / 100);
    case "amount": return subtotal >= d.minimum ? Math.min(d.paise, subtotal) : 0;
  }
}
console.log(reduction({ kind: "percent", percent: 10 }, 2100));
```
```text
210
```

A union with a label for each kind. There is no `default`, and the checker still knows that every case is covered.

</details>

**Step 3: results instead of surprises.** Looking up a code can fail. Return a value that says so, and the caller is forced to look.

<details><summary>Show step 3</summary>

```typescript
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function find(codes: Record<string, number>, code: string): Result<number> {
  const value = codes[code.toUpperCase()];
  return value === undefined ? { ok: false, error: `No such code: ${code}` } : { ok: true, value };
}
const r = find({ SAVE10: 10 }, "save5");
console.log(r.ok ? r.value : r.error);
```
```text
No such code: save5
```

`r.value` cannot be read before `r.ok` is checked.

</details>

**Step 4: put it together.**

<details><summary>Show the whole program</summary>

```typescript
type Product = { id: string; name: string; paise: number };
type Line = { product: Product; qty: number };
type Discount =
  | { kind: "percent"; percent: number }
  | { kind: "amount"; paise: number; minimum: number };
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const CODES: Record<string, Discount> = {
  SAVE10: { kind: "percent", percent: 10 },
  FLAT50: { kind: "amount", paise: 5000, minimum: 20000 },
};

const rupees = (paise: number) => `Rs ${(paise / 100).toFixed(2)}`;

function add(cart: readonly Line[], product: Product, qty: number): Result<Line[]> {
  if (!Number.isInteger(qty) || qty < 1) return { ok: false, error: `Bad quantity: ${qty}` };
  const found = cart.find((l) => l.product.id === product.id);
  return {
    ok: true,
    value: found
      ? cart.map((l) => (l === found ? { ...l, qty: l.qty + qty } : l))
      : [...cart, { product, qty }],
  };
}

function reduction(d: Discount, subtotal: number): number {
  switch (d.kind) {
    case "percent": return Math.round(subtotal * d.percent / 100);
    case "amount": return subtotal >= d.minimum ? Math.min(d.paise, subtotal) : 0;
  }
}

function total(cart: readonly Line[], code?: string): Result<number> {
  const subtotal = cart.reduce((sum, l) => sum + l.product.paise * l.qty, 0);
  if (code === undefined) return { ok: true, value: subtotal };
  const discount = CODES[code.toUpperCase()];
  if (!discount) return { ok: false, error: `No such code: ${code}` };
  return { ok: true, value: subtotal - reduction(discount, subtotal) };
}

const pen: Product = { id: "p1", name: "Pen", paise: 1050 };
const book: Product = { id: "b1", name: "Book", paise: 25000 };
let cart: Line[] = [];
for (const [product, qty] of [[pen, 2], [book, 1], [pen, 1], [book, 0]] as const) {
  const r = add(cart, product, qty);
  if (r.ok) cart = r.value;
  else console.log("Problem:", r.error);
}
for (const l of cart) console.log(l.qty, l.product.name, rupees(l.product.paise * l.qty));
for (const code of [undefined, "save10", "flat50", "free"]) {
  const r = total(cart, code);
  console.log(code ?? "no code", "->", r.ok ? rupees(r.value) : r.error);
}
```
```text
Problem: Bad quantity: 0
3 Pen Rs 31.50
1 Book Rs 250.00
no code -> Rs 281.50
save10 -> Rs 253.35
flat50 -> Rs 231.50
free -> No such code: free
```

`readonly Line[]` promises that the function will not change the cart it was given.

</details>

**Step 5: make it yours.**

1. Beginner: add `remove(cart, id)`.
2. Confident: add a "buy 2, get 1 free" discount. Let the checker's errors lead you to every place that must change.
3. Advanced: load `CODES` from a JSON file as `unknown` and check it before use.
4. Master's: state three rules, such as "a total is never negative", and test them with thousands of random carts.

## Test yourself

```tutor
# Values and types -> values-names-and-types
? `let n = 5;` Which type does `n` get?
= number
~ There is no note. What can the checker see on the right?
! The type is inferred from the value.
? `let n = 5; n = "six";` When do you see the problem?
* While typing, before the program runs
- When the line runs
- Never
~ What does the checker do, and when does it do it?
! The checker compares `string` with `number` without running anything.
? What is left of the types when the program runs?
* Nothing
- Everything
- Only types of functions
~ What language does Node or the browser actually run?
! The notes are removed. What runs is plain JavaScript.
# Functions and objects -> objects
? What does the `?` in `author?: string` mean?
* The field may be missing
- The field may have any type
- The field is private
~ Does it change the kind of value, or whether there is one?
! Optional: the type becomes `string | undefined`.
? `list` is `string[]`. Which type is `list.length`?
= number
~ It answers "how many?".
! The length is a count.
? What does `undefined ?? "x"` give?
= x
~ When does `??` use its right side?
! It uses the right side if the left is `null` or `undefined`.
# Unions and narrowing -> either-this-or-that
? `id: string | number`. Why is `id.toUpperCase()` an error?
* `id` might be a number
- `toUpperCase` does not exist
- Unions cannot be used
~ Does every member of the union have this method?
! Only what all members share is allowed until you narrow it.
? After `if (typeof id === "string") return;` which type is left?
| function f(id: string | number) {
|   if (typeof id === "string") return;
|   id;
| }
= number
~ Cross out what has already left the function.
! Text has returned, so only `number` remains.
? What does assigning to `const missed: never = o` check?
* That every case was handled
- That `o` is not null
- That `o` is a constant
~ Which values does the type `never` have? When does `o` fit it?
! `o` fits `never` only if no case is left. A forgotten case gives an error.
# Outside data -> data-from-outside
? What does `JSON.parse(text) as Book` check while running?
* Nothing
- The names of the fields
- The names and types of the fields
~ Is `as` a test or a promise?
! `as` only silences the checker. Wrong data goes straight through.
? Which type forces you to look before you use a value?
= unknown
~ Two types accept everything. One turns checking off, the other demands proof.
! `unknown` accepts everything and allows nothing until you narrow it.
? What does the return type `x is Book` add to a plain `boolean`?
* The checker narrows `x` when the answer is true
- It checks `x` by itself
- It converts `x` to a Book
~ What does the caller know after `if (isBook(x))`?
! It links the answer to the type. The test inside must still be correct.
# Generics -> generics
? `function first<T>(xs: T[]): T | undefined`. What is `T` in `first(["a"])`?
= string
~ What are the items of that list?
! `T` is filled in from the argument.
? Which signature does not need its type parameter?
* `function log<T>(x: T): void`
- `function same<T>(x: T): T`
- `function pair<T>(a: T, b: T): T[]`
~ Count how often `T` appears in each.
! A parameter that appears once connects nothing. `unknown` would do.
? `type P = Partial<{ a: number }>`. Which value does not fit?
* `{ a: "1" }`
- `{}`
- `{ a: 1 }`
~ `Partial` changes one thing about each field. Is it the type?
! Fields become optional, but their types stay.
# Soundness -> the-checker-is-allowed-to-be-wrong
? What does it mean that a type system is unsound?
* A checked program can still have a type error while running
- It reports errors that do not exist
- It has bugs
~ Which direction fails: missed problems or false alarms?
! Sound means "passes" implies "no type errors". TypeScript gives that up on purpose.
? Why does TypeScript allow a `Cat[]` to be used as `object[]`?
* Forbidding it would reject much ordinary JavaScript
- It is a mistake that will be fixed
- It is always safe
~ What was the language made to describe?
! It is a trade: usefulness on existing code instead of a guarantee.
? Two ids are both `number`. What stops you from mixing them up?
* A brand on the type
- Two type aliases for `number`
- `const`
~ Types fit by shape here. What makes two shapes differ?
! An alias is only another name. A brand adds a field to the type, so the shapes differ.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Understanding TypeScript](https://doi.org/10.1007/978-3-662-44202-9_11) (Bierman and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) (Microsoft). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
