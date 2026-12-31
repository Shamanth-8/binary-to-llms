---
name: "CSS"
year: 1996
by: "Håkon Wium Lie and Bert Bos"
shelf: "Web, documents and formats"
typing: "style rules"
runs: "read by a browser"
files: ".css"
books: [T1]
order: 53
---

The clothes on the skeleton: colour, spacing, layout and movement.

## What it is

A CSS file is a list of rules. Each rule picks some parts of the page and says how they should look. When rules disagree, the cascade decides which one wins. Modern CSS handles layout for every screen size and even 3D animation.

> **Real-life example:** The same shopping page fits your phone and your laptop because of CSS.

## A first taste

```css
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 1rem;
}
.book:hover {
  transform: translateY(-6px);
  transition: transform 0.2s;
}
```

To try it: link it from an HTML page.

## Good at

- Layout and design
- Animation without code
- Works in every browser

## Watch out for

- Rules can clash in surprising ways
- Large sites need discipline

## Your path, from zero to master's level

This page is a complete course. You need no earlier knowledge: the little HTML that you need is explained here. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### See your first style

A web page has two parts. HTML says **what** things are: `<h1>` a heading, `<p>` a paragraph. CSS says **how** they look.

1. In any plain text editor, make a file called `page.html` with this text:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Practice</title>
<style>
  h1 { color: darkred; }
  .note { background: khaki; }
</style>
<h1>My page</h1>
<p>An ordinary paragraph.</p>
<p class="note">A paragraph with the class "note".</p>
</html>
```

2. Double-click it. The heading is dark red, and only the last paragraph has a yellow background.
3. Change a colour, save, and reload the page (F5).

For larger sites, put the rules in a file `style.css` and write `<link rel="stylesheet" href="style.css">` instead of the `<style>` part.

#### Rules

```css
.note {
  color: darkgreen;
  background: #fff8dc;
}
```

This is one **rule**. `.note` is the **selector**: which elements it applies to. In the curly brackets are **declarations**, each with a property, a colon, a value and a semicolon.

> **Real-life example:** A school dress code. "All students: blue shirt. Prefects: also a badge. Asha: a red cap today." Some rules are for everyone, some for a group, and some for one person. When two disagree, the more specific one wins.

| Selector | Picks |
|---|---|
| `p` | every paragraph |
| `.note` | everything with `class="note"` |
| `#top` | the one element with `id="top"` |
| `nav a` | links somewhere inside `nav` |
| `a:hover` | a link while the mouse is over it |
| `li:first-child` | the first item of a list |

`#fff8dc` is a colour in number form: two digits each for red, green and blue.

**Predict:** you misspell one property, `colr: red;`. What happens? *(Answer: nothing at all, and no message. The browser skips that line and goes on. Look in the browser: right-click, choose Inspect, and the bad line is crossed out.)*

#### Every element is a box

This picture explains most layout puzzles. From inside to outside: **content**, **padding** (space inside the border), **border**, **margin** (space outside).

```css
* { box-sizing: border-box; }

.card {
  width: 300px;
  padding: 20px;
  border: 1px solid gray;
  margin: 16px;
}
```

Without the first line, `width` means only the content. The box above would then be 300 + 20 + 20 + 1 + 1 = 342 pixels wide. With `border-box` it is 300, as you would expect. Put that line at the top of every project.

**Predict:** two paragraphs lie one above the other, each with `margin: 16px`. How much space is between them? *(Answer: 16, not 32. Vertical margins of neighbours overlap, and the larger one counts. This is called margin collapse. It does not happen in flex and grid.)*

#### Sizes and text

| Unit | Means | Good for |
|---|---|---|
| `px` | a fixed step | borders |
| `rem` | the page's basic text size, usually 16px | text and spacing |
| `em` | this element's text size | spacing that grows with the text |
| `%` | a part of the parent | widths |
| `vw`, `vh` | a hundredth of the window | full-screen parts |
| `ch` | about one digit wide | line length |

```css
body {
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  max-width: 65ch;
  margin: 0 auto;
  padding: 1rem;
}
```

With `rem`, your page respects people who set larger text in their browser. Lines of about 65 letters are comfortable to read. `margin: 0 auto` centres the box: the space left over is shared between left and right.

**You are ready for level 2 when** you can write, without looking, a centred card with a border, inner space and a coloured heading.

### Level 2: Confident

#### Which rule wins?

Several rules may set the same property. The browser decides in this order:

1. `!important` beats everything normal. Avoid it: the only answer to it is another one.
2. Cascade layers, if you use them (level 3).
3. The more **specific** selector: an id beats any number of classes, and a class beats any number of element names.
4. If still equal, the later rule.

```css
p { color: black; }
.note { color: green; }
#top { color: blue; }
```

Some properties, mostly those about text, are **inherited** by the elements inside. Any rule aimed at an element itself, however weak, beats an inherited value.

**Predict:** `<p class="note" id="top">` with the rules above. Which colour? And if you move the `p` rule to the end? *(Answer: blue both times. Order matters only between selectors of equal weight.)*

#### Flexbox: things in a line

```css
.bar {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}
.bar .search { flex: 1; }
```

`display: flex` on the parent puts its children in a row. `gap` is the space between them. `align-items` lines them up across the row. `flex: 1` says "take the space left over", and `flex-wrap` lets them move to a new line.

`justify-content` works **along** the row, `align-items` **across** it. With `flex-direction: column` the two swap directions.

#### Grid: rows and columns

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: 1rem;
}
.page {
  display: grid;
  grid-template: "head head" auto
                 "side main" 1fr / 14rem 1fr;
}
.page > header { grid-area: head; }
```

`1fr` is one share of the free space. The gallery line reads: "as many columns as fit, each at least 12rem wide, sharing the rest equally". It adapts to every screen on its own. The second example draws the page as a map.

Use flexbox when the content decides the sizes, and grid when the layout does.

**Predict:** the window is 40rem wide, and the gap is 1rem. How many gallery columns fit? *(Answer: three. Three times 12 plus two gaps is 38. A fourth would need 51.)*

#### Fit every screen

Start with the phone, the simple case, and add for wider screens:

```css
.page { display: block; }

@media (min-width: 50rem) {
  .page { display: grid; grid-template-columns: 14rem 1fr; }
}
img { max-width: 100%; height: auto; }
```

The page also needs `<meta name="viewport" content="width=device-width, initial-scale=1">` in its HTML. Do not design for named devices. Make the window narrower until it looks bad, and put the change there.

#### Variables

```css
:root { --paper: #fffdf7; --ink: #222; --accent: #8a3b12; }

@media (prefers-color-scheme: dark) {
  :root { --paper: #1b1a17; --ink: #eee; --accent: #ffb27a; }
}
body { background: var(--paper); color: var(--ink); }
a { color: var(--accent); }
```

A name that starts with `--` holds a value that `var()` fetches. Change it in one place, and the whole site follows. That is how dark mode takes four lines.

### Level 3: Advanced

#### Keep a large site under control

Fights over specificity make large style sheets painful. **Cascade layers** let you say which group wins, whatever the selectors are:

```css
@layer reset, base, parts, helpers;

@layer base { #content a { color: blue; } }
@layer parts { .button { color: white; } }
```

A link with the class `button` inside `#content` is white. `parts` comes later in the first line, so it wins, although an id is more specific. Rules outside all layers beat those inside.

`:where(...)` picks elements without adding any weight, and rules can be **nested**: `.card { & h2 { ... } }`.

#### Ask the container, not the window

A card may stand in a wide column or a narrow one on the same screen. A **container query** looks at the space the card really has:

```css
.slot { container-type: inline-size; }

@container (min-width: 30rem) {
  .card { display: flex; }
}
```

With `:has()`, an element can react to what it contains: `form:has(:invalid) button { opacity: 0.5; }`.

#### Smooth movement

To draw a frame, the browser goes through steps: **style** (which rules apply), **layout** (where things are), **paint** (the pixels) and **composite** (stacking the layers). For smooth movement it has about 16 milliseconds, or 8 on a fast screen.

Changing `width` or `top` starts again at layout. `transform` and `opacity` usually need only the last step, on the graphics chip. So move things with `transform`.

```css
.card { transition: transform 0.2s ease-out; }
.card:hover { transform: translateY(-4px); }

@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}
```

The last part respects people who get dizzy or sick from movement.

**Predict:** you put `will-change: transform` on every element "to make it faster". What happens? *(Answer: usually it gets slower. Each such element may get its own layer in graphics memory, and there can be too many.)*

#### Check it

Text needs a contrast of at least 4.5 to 1 against its background, and the browser's inspector shows the number. Never remove the focus outline without a better one: `:focus-visible { outline: 3px solid var(--accent); }`. Zoom to 200 percent, and try the page in another language, where words are longer.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### Layout as an algorithm

You write constraints, and the browser solves them. In simple block layout, widths flow **down** the tree (a child asks its parent) and heights flow **up** (a parent asks its children). So one walk down and one up is enough. Trouble starts when both directions meet: a percentage height inside a parent whose height depends on its content is a circle, and the standard has to say how it is broken.

Flexbox and grid first ask how small and how large each item could be, and then share out the space. In a careless engine each level of nesting asks twice, and the time doubles with each level. Engines cache such answers. Rebuilding this effect with a toy engine teaches a great deal.

#### Matching from right to left

For `nav ul li a`, engines start at the `a` and walk up to its parents, because most elements fail at the first test. With each change they also need to know which elements **might** be affected. That is why `:has()` was thought to be too slow for years. It became possible by keeping summaries of what lies below each element and by limiting how far a change is followed.

#### Doing it in parallel

Meyerovich and Bodík (2010, on the reading list) asked whether laying out a page can be spread over several cores. They wrote parts of CSS as an **attribute grammar**: values at the nodes of a tree, with rules for which depends on which. From that, a tool can work out which parts may run side by side. Servo, a browser engine in Rust, was built around such ideas, and its parallel style system has been part of Firefox since 2017. Layout is harder, because floats let one box influence later ones.

#### Can we prove something about a style sheet?

CSS has no loops or recursion, so many questions can be answered exactly. Can this rule ever match? Do two texts overlap at **some** window width? Researchers have written parts of the standard in logic and let a solver search for a size at which the layout breaks. The gap between the part covered and the CSS people really write is still wide.

#### Open questions to work on

- Which part of the styles on real sites is never used, and can a tool prove it?
- Do utility classes or named parts lead to fewer mistakes over years? How would you test it fairly?
- Can a layout be repaired automatically for longer languages or larger text?

**A master's-size project:** Write a tiny layout engine for one part of CSS and compare its output with a browser. Choose blocks and margins, or one line of flexbox. Generate a thousand random small pages, compare every box with `getBoundingClientRect()`, and explain each kind of difference from the standard's text.

## Project: a recipe page that fits every screen, step by step

You will style a recipe, from plain text to a finished page with a dark mode. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: the text comes first.** Start with this file, `recipe.html`. The page must make sense with no style at all.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lemon rice</title>
  <link rel="stylesheet" href="recipe.css">
</head>
<body>
  <main class="recipe">
    <header>
      <h1>Lemon rice</h1>
      <p class="facts"><span>20 minutes</span> <span>2 people</span> <span>Easy</span></p>
    </header>
    <section class="needs">
      <h2>You need</h2>
      <ul>
        <li>2 cups of cooked rice</li>
        <li>1 lemon</li>
        <li>1 teaspoon of mustard seeds</li>
        <li>A few curry leaves</li>
      </ul>
    </section>
    <section class="steps">
      <h2>What to do</h2>
      <ol>
        <li>Heat the oil and add the mustard seeds.</li>
        <li>When they pop, add the curry leaves.</li>
        <li>Stir in the rice and the juice of the lemon.</li>
      </ol>
    </section>
  </main>
</body>
</html>
```

**Step 2: make it readable.** Set the text size, line height, width and colours. Which values will you need again later? Make them variables.

<details><summary>Show step 2</summary>

```css
:root { --paper: #fffdf7; --ink: #26221c; --accent: #8a5a00; --line: #e4dac4; }
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font: 1.05rem/1.6 system-ui, sans-serif;
}
.recipe { max-width: 60rem; margin: 0 auto; padding: 1.5rem; }
h1 { font-size: clamp(2rem, 6vw, 3.5rem); line-height: 1.1; }
```

`clamp` gives a smallest size, a wish that depends on the window, and a largest size.

</details>

**Step 3: the small facts in a row.** They should sit side by side and wrap on a narrow phone. Flexbox or grid?

<details><summary>Show step 3</summary>

```css
.facts { display: flex; flex-wrap: wrap; gap: 0.5rem; padding: 0; }
.facts span { padding: 0.2rem 0.8rem; border: 1px solid var(--line); border-radius: 99px; }
```

Flexbox: the length of each word decides its size.

</details>

**Step 4: two columns when there is room.** On a wide screen the ingredients stand at the left and stay in view while you scroll.

**Step 5: the whole style sheet.** Save it as `recipe.css`.

<details><summary>Show the whole style sheet</summary>

```css
:root {
  --paper: #fffdf7;
  --ink: #26221c;
  --accent: #8a5a00;
  --line: #e4dac4;
}
@media (prefers-color-scheme: dark) {
  :root { --paper: #1c1a16; --ink: #f1ead9; --accent: #ffcf70; --line: #463f31; }
}

* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font: 1.05rem/1.6 system-ui, sans-serif;
}
.recipe { max-width: 60rem; margin: 0 auto; padding: 1.5rem; }

h1 { margin: 0; font-size: clamp(2rem, 6vw, 3.5rem); line-height: 1.1; }
h2 { margin: 0 0 0.5rem; color: var(--accent); }

.facts { display: flex; flex-wrap: wrap; gap: 0.5rem; padding: 0; }
.facts span { padding: 0.2rem 0.8rem; border: 1px solid var(--line); border-radius: 99px; }

.needs { padding: 1rem 1.25rem; border: 1px solid var(--line); border-radius: 0.75rem; }
.needs ul { margin: 0; padding-left: 1.2rem; }

.steps { margin-top: 2rem; }
.steps ol { padding: 0; list-style: none; counter-reset: step; }
.steps li { counter-increment: step; display: flex; gap: 1rem; margin-bottom: 1.2rem; }
.steps li::before {
  content: counter(step);
  flex: none;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--accent);
  color: var(--paper);
  font-weight: 700;
}

@media (min-width: 48rem) {
  .recipe { display: grid; grid-template-columns: 18rem 1fr; gap: 2rem 3rem; align-items: start; }
  .recipe > header { grid-column: 1 / -1; }
  .needs { position: sticky; top: 1.5rem; }
  .steps { margin-top: 0; }
}

@media print {
  body { background: white; color: black; }
  .needs { position: static; }
}
```

The numbers are drawn with a **counter**, so they stay right when you add a step. `::before` makes a small extra box that is not in the HTML.

</details>

**Step 6: make it yours.**

1. Beginner: choose your own colours, and check their contrast.
2. Confident: add a photo that keeps its shape (`aspect-ratio`, `object-fit: cover`).
3. Advanced: make a page with twenty recipe cards that react to their own width with a container query.
4. Master's: find the narrowest window at which nothing overflows. Then write a small script that finds it by itself for any page.

## Test yourself

```tutor
# Rules and selectors -> rules
? Which selector picks elements with `class="note"`?
= .note
~ One sign stands for classes and another for ids.
! A dot means class, `#` means id.
? You write `colr: red;`. What does the browser do?
* It skips that line
- It stops reading the file
- It shows an error on the page
~ What would the web look like if every mistake stopped the page?
! Unknown lines are ignored, so new features never break old browsers.
? What does `nav a` pick?
* Links anywhere inside `nav`
- `nav` and all links
- Links right after `nav`
~ What does a space between two selectors mean?
! A space means "somewhere inside". A comma would mean "and also".
# Boxes -> every-element-is-a-box
? `width: 200px; padding: 10px;` with `border-box`. How wide is the box, in px?
= 200 || 200px
~ What does `width` include now?
! With `border-box`, padding and border are inside the width.
? The same box without `border-box`, and no border. How wide, in px?
= 220 || 220px
~ Now `width` is only the content. What comes on top, and on how many sides?
! 200 plus 10 left and 10 right.
? Two blocks lie one above the other: the first has `margin-bottom: 30px`, the second `margin-top: 20px`. How many px are between them?
= 30 || 30px
~ Do they add up?
! Vertical margins collapse, and the larger one counts.
# Which rule wins -> which-rule-wins
? `#top` and `.a.b.c` set the same colour. Which wins?
* `#top`
- `.a.b.c`
- The later one
~ How many classes equal one id?
! No number of classes beats an id.
? `.a { color: red }` and later `.b { color: blue }`, on `class="b a"`. Which colour?
= blue
~ Are they equally specific? Does the order in the HTML count?
! Equal weight, so the later **rule** wins. The order in the class attribute does not matter.
? The body has a colour with an id selector. A paragraph has `p { color: black }`. What colour is the paragraph?
= black
~ Is the first colour aimed at the paragraph or only inherited?
! A direct rule beats every inherited value.
# Flexbox and grid -> flexbox-things-in-a-line
? In a flex row, which property lines items up across the row, from top to bottom?
= align-items
~ `justify-content` works along the row. Which one is for the other direction?
! `align-items: center` centres them vertically in a row.
? `grid-template-columns: 1fr 3fr` in 400px without a gap. How wide is the first column, in px?
= 100 || 100px
~ How many shares are there in total?
! Four shares of 100px.
? `repeat(auto-fill, minmax(10rem, 1fr))`, gap 0, width 35rem. How many columns?
= 3 || three
~ How often does the smallest width fit?
! Three times 10 fits in 35, four times does not.
# Every screen -> fit-every-screen
? Which unit follows the text size a visitor chose in the browser?
= rem
~ The "r" stands for "root".
! `1rem` is the basic text size of the page.
? A layout changes at 48rem. How should you find such a number?
* Where the content starts to look bad
- From a list of phones
- Always use the same three numbers
~ How many different devices are there?
! Let the content decide, not the devices.
? The card must react to its own column. Which feature fits?
* A container query
- A media query
- `:hover`
~ Which one measures the space of the card and not of the window?
! `@container` asks the container.
# Movement and engines -> smooth-movement
? Which property is cheapest to animate?
* `transform`
- `width`
- `top`
~ Which one does not start again at layout?
! `transform` usually needs only the last step.
? Which media query respects people who get sick from movement?
= prefers-reduced-motion || prefers-reduced-motion: reduce || @media (prefers-reduced-motion: reduce)
~ It says what these people prefer.
! With `reduce`, switch off or shorten the movement.
? Why do engines match selectors from right to left?
* Most elements fail at the first test
- CSS is read backwards
- It gives a different result
~ Which part of `nav ul li a` rules out the most elements at once?
! Starting with the element itself ends most checks early.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Fast and parallel webpage layout](https://doi.org/10.1145/1772690.1772763) (Meyerovich and others, 2010). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [CSS guide](https://developer.mozilla.org/en-US/docs/Web/CSS) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.
3. *CSS Secrets* (Verou, first published 2015). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
