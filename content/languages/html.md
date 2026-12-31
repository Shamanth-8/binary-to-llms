---
name: "HTML"
year: 1993
by: "Tim Berners-Lee"
shelf: "Web, documents and formats"
typing: "markup, not programming"
runs: "read by a browser"
files: ".html"
books: [M10, T1]
order: 52
---

The skeleton of every web page.

## What it is

HTML labels each piece of a page: this is a heading, this is a paragraph, this is a link. The browser uses the labels to show the page, and screen readers use them to read it aloud. It describes content and does not calculate.

> **Real-life example:** The page you are reading right now is an HTML file.

## A first taste

```html
<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>My library</title></head>
  <body>
    <h1>My library</h1>
    <ul>
      <li><a href="binary.html">Binary</a></li>
      <li><a href="logic.html">Logic</a></li>
    </ul>
  </body>
</html>
```

To try it: open the file in any browser.

## Good at

- Every website
- See results at once in a browser
- Forgiving of mistakes

## Watch out for

- Needs CSS to look good
- Needs JavaScript to do much by itself

## Your path, from zero to master's level

This page is a complete course. You need no other page and no earlier knowledge, and nothing to install. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Make your first page

1. Open a plain text editor. On Windows that is Notepad. On a Mac, open TextEdit and choose Format, then Make Plain Text.
2. Type this and save it as `index.html`.

```html
<h1>My first page</h1>
<p>Hello, world.</p>
```

3. Double-click the file. Your browser opens it and shows a large heading and a line of text.
4. Change a word, save, and press reload (F5) in the browser. This loop, change and reload, is how pages are made.

#### Tags and elements

`<p>` is a **tag**. It says "a paragraph starts here", and `</p>` says "it ends here". The two tags and what is between them are an **element**. The browser does not show the tags. It uses them to understand the text.

> **Real-life example:** Think of sticky labels on moving boxes: "kitchen", "books", "fragile". The labels are not the things. They tell the movers what each box is, and so where it goes.

Elements can sit inside each other. Close the inner one first, like nested boxes:

```html
<p>This is <strong>very important</strong> to know.</p>
```

**Predict:** you press Enter five times in the middle of a paragraph. What does the page show? *(Answer: one space. HTML treats any run of spaces and line breaks as a single space. A new paragraph needs a new `<p>`.)*

#### The skeleton of every page

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Asha's bakery</title>
  </head>
  <body>
    <h1>Asha's bakery</h1>
    <p>Fresh bread every morning.</p>
  </body>
</html>
```

| Line | Why it is there |
|---|---|
| `<!doctype html>` | asks for modern behaviour; without it, browsers imitate the 1990s |
| `lang="en"` | tells screen readers which language to speak |
| `<head>` | facts about the page, not shown on it |
| `charset="utf-8"` | lets all alphabets show correctly |
| `viewport` | makes the page fit a phone |
| `<title>` | the name on the browser tab and in search results |
| `<body>` | everything you see |

Words such as `lang="en"` inside a tag are **attributes**: extra facts about that element.

#### Text, lists, links and pictures

```html
<h2>Our breads</h2>
<ul>
  <li>Naan</li>
  <li>Rye</li>
</ul>
<h2>How to order</h2>
<ol>
  <li>Choose a bread.</li>
  <li><a href="order.html">Fill in the form</a>.</li>
</ol>
<img src="shop.jpg" alt="A small shop with a blue door" width="600" height="400">
```

`<h1>` to `<h6>` are headings by importance, not by size. Do not skip levels: they are the table of contents for people who cannot see the page. `<ul>` is a list with dots, `<ol>` one with numbers.

`<a href="...">` is a link. `order.html` is a file in the same folder. An address that starts with `https://` goes to another site.

`alt` describes the picture for people who cannot see it, and shows when it fails to load. If a picture is only decoration, write `alt=""`. Giving width and height keeps the page from jumping while the picture loads.

**Predict:** the picture shows as a broken icon. What do you check first? *(Answer: the name and the folder. `Shop.JPG` and `shop.jpg` are different files on most web servers, although they may be the same on your computer.)*

**You are ready for level 2 when** you can write, without looking, a page with a heading, a list, a link and a picture.

### Level 2: Confident

#### Use elements for their meaning

You could build everything from `<div>`, an element that means nothing. It would look the same and work badly. Elements with a meaning give you things for free.

```html
<header>
  <nav aria-label="Main">
    <a href="index.html">Home</a>
    <a href="order.html">Order</a>
  </nav>
</header>
<main>
  <h1>Order bread</h1>
  <article>
    <h2>Today's special</h2>
    <p>Rye with walnuts.</p>
  </article>
</main>
<footer>Open from 7 to 12.</footer>
```

With `<main>` and `<nav>`, a screen reader user jumps straight to the content. A `<button>` can be reached with the Tab key and pressed with Enter or Space. A `<div>` that looks like a button can do none of that.

A simple rule: `<a>` **goes** somewhere, `<button>` **does** something.

**Predict:** you want large text, so you use `<h1>` for a slogan in the footer. What is wrong? *(Answer: the outline now claims that the slogan is the topic of the page. Size is the job of CSS.)*

#### Forms

A form collects answers and sends them to an address.

```html
<form action="/order" method="post">
  <p>
    <label for="name">Name</label>
    <input id="name" name="name" autocomplete="name" required>
  </p>
  <p>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" autocomplete="email" required>
  </p>
  <fieldset>
    <legend>Bread</legend>
    <label><input type="radio" name="bread" value="naan" checked> Naan</label>
    <label><input type="radio" name="bread" value="rye"> Rye</label>
  </fieldset>
  <button>Send order</button>
</form>
```

- Each field needs a `<label>`. `for` matches the field's `id`. A click on the label then enters the field, and a screen reader reads it aloud. A placeholder is not a label: it disappears when you type.
- `name` is the key under which the answer is sent. Without it, the answer is not sent at all.
- `type="email"` checks the format and shows a suitable keyboard on phones.
- Radio buttons with the same `name` belong together, and only one can be chosen.
- Use `method="get"` for searching and `"post"` for changing something.

> **Warning:** The browser's checks help honest visitors. Anybody can get around them. The server must check everything again.

#### Tables

Use a table for data with rows and columns, never for layout.

```html
<table>
  <caption>Prices in rupees</caption>
  <thead><tr><th scope="col">Bread</th><th scope="col">Small</th><th scope="col">Large</th></tr></thead>
  <tbody>
    <tr><th scope="row">Naan</th><td>20</td><td>35</td></tr>
    <tr><th scope="row">Rye</th><td>60</td><td>110</td></tr>
  </tbody>
</table>
```

`scope` tells a screen reader which heading belongs to a number, so it can say "Rye, Large, 110".

#### Check your work

The **validator** at validator.w3.org finds unclosed tags and wrong nesting. Browsers repair such mistakes silently, and each repair is a guess. In the browser, right-click and choose **Inspect** to see the page as the browser understood it.

### Level 3: Advanced

#### Accessible by design

Test with your own hands. Put the mouse away and use only Tab, Shift+Tab, Enter and Space. Can you reach everything, see where you are, and get out again? Then turn on a screen reader (NVDA on Windows, VoiceOver on a Mac) and close your eyes.

**ARIA** attributes add meaning where HTML has none. The first rule of ARIA is not to use it when an HTML element does the job. It changes only what is **announced**. `role="button"` on a `<div>` promises a button and gives no keyboard support.

HTML already has some interactive parts:

```html
<details>
  <summary>Do you deliver?</summary>
  <p>Yes, within 5 km.</p>
</details>

<button popovertarget="hours">Opening hours</button>
<div id="hours" popover>Every day from 7 to 12.</div>
```

Neither needs JavaScript. For a window that must be answered first, use `<dialog>` with its `showModal()` method, which keeps the keyboard focus inside for you.

#### What others see of your page

```html
<meta name="description" content="Fresh bread in Mysuru, baked every morning.">
<link rel="canonical" href="https://example.com/bakery">
<meta property="og:title" content="Asha's bakery">
<meta property="og:image" content="https://example.com/share.jpg">
```

The description may be shown under the title in search results. `canonical` names the main address when a page has several. The `og:` lines decide what appears when someone shares the link in a chat.

#### Loading fast

The browser reads from top to bottom. A plain `<script src>` in the head stops everything while it loads. `defer` lets reading go on and runs the script afterwards, in order.

```html
<script src="app.js" defer></script>
<img src="oven-800.jpg" srcset="oven-400.jpg 400w, oven-800.jpg 800w"
     sizes="(max-width: 600px) 100vw, 800px" alt="The oven" width="800" height="600" loading="lazy">
```

`srcset` offers several sizes, and the browser picks one that fits. `loading="lazy"` waits until the picture is nearly in view. Do **not** use it for the large picture at the top: that one should come first.

**Predict:** which is quicker for a picture at the top of the page, with or without `lazy`? *(Answer: without. With `lazy` the browser waits for the layout before it even asks for the file.)*

#### Your own elements

A name with a hyphen can become a **custom element**, whose behaviour is written in JavaScript:

```html
<price-tag rupees="60">Rs 60</price-tag>
<script>
  customElements.define("price-tag", class extends HTMLElement {
    connectedCallback() {
      const amount = Number(this.getAttribute("rupees"));
      this.textContent = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
    }
  });
</script>
```

The text inside is what people see until the script runs, or if it never does.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### A parser that never says no

Most languages reject a broken file. An HTML parser must accept **every** text, because the web is full of broken pages. For years each browser repaired them in its own way. The HTML standard solved it by describing the repairs exactly, as a state machine with a stack of open elements. So `<b><i>text</b></i>` gives the same tree in every browser, through a procedure whose official name is the "adoption agency algorithm".

This has an effect on security. A tool that cleans up visitors' HTML has to understand it exactly as the browser will. If the two differ in one corner, text that looked harmless becomes code. This is called **mutation XSS**, and it is why cleaning is moving into the browser itself.

#### Reading ahead

The parser stops at a blocking script, because the script may write new HTML. Browsers therefore run a second, simple scanner ahead of it, only to find files that will be needed. Hiding pictures and styles from this scanner, by adding them with JavaScript, is a common reason for slow pages. You can measure it on any site.

#### Who decides what HTML is?

The WHATWG, a group led by browser makers, keeps a **living standard** with no version numbers. A feature needs interest from more than one browser engine, and automatic tests shared by all. Almost nothing is ever removed: the first web page still works. The 1994 paper on the reading list lets you compare what the inventors planned (every reader would also be an editor) with what happened.

#### What accessibility research asks

Automatic checkers find only part of the problems. They see that `alt` is missing, but not that it is wrong. Large yearly scans of home pages find errors on most of them, year after year. The interesting question is no longer "what is right?" but "why does it not happen?" Is it the tools, the training, the law or the money?

#### Open questions to work on

- How often are pictures described wrongly rather than not at all, now that software writes descriptions?
- Which ARIA patterns do more harm than good in real use?
- How much of a typical page would work with no JavaScript?

**A master's-size project:** Check a hundred public pages for misuse of elements and show what it costs screen reader users. Choose the pages by a fixed rule, label a sample by hand, and watch at least three screen reader users do the same task on a good and a bad version. Ask for their consent and pay them.

## Project: a page for a small shop, step by step

You will build a complete page with no CSS and no JavaScript. It will look plain and work for everyone, on every device. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: write the outline.** Before any tag, list the headings on paper. Would somebody who hears only the headings understand the page?

<details><summary>Show step 1</summary>

```html
<h1>Asha's bakery</h1>
<h2>Our breads</h2>
<h2>Questions</h2>
<h2>Order</h2>
```

</details>

**Step 2: add the frame.** Which parts repeat on every page, and which part is the main content? What could a keyboard user skip?

**Step 3: add the content.** Prices are rows and columns. Questions with answers can fold. An order needs a name, a bread, an amount and a day. Which type fits each field?

**Step 4: the whole page.** Save it as `bakery.html`.

<details><summary>Show the whole page</summary>

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha's bakery: fresh bread in Mysuru</title>
  <meta name="description" content="Fresh bread in Mysuru, baked every morning. See prices and order for tomorrow.">
</head>
<body>
  <a href="#main">Skip to the content</a>
  <header>
    <nav aria-label="Main">
      <ul>
        <li><a href="#breads">Breads</a></li>
        <li><a href="#questions">Questions</a></li>
        <li><a href="#order">Order</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <h1>Asha's bakery</h1>
    <p>Fresh bread in Mysuru, <strong>every morning from 7 to 12</strong>.</p>

    <section aria-labelledby="breads">
      <h2 id="breads">Our breads</h2>
      <table>
        <caption>Prices in rupees</caption>
        <thead>
          <tr><th scope="col">Bread</th><th scope="col">Small</th><th scope="col">Large</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Naan</th><td>20</td><td>35</td></tr>
          <tr><th scope="row">Rye</th><td>60</td><td>110</td></tr>
        </tbody>
      </table>
    </section>

    <section aria-labelledby="questions">
      <h2 id="questions">Questions</h2>
      <details>
        <summary>Do you deliver?</summary>
        <p>Yes, within 5 km, for orders above 200 rupees.</p>
      </details>
      <details>
        <summary>Is there anything without nuts?</summary>
        <p>Our naan is made without nuts, in a kitchen that also uses nuts.</p>
      </details>
    </section>

    <section aria-labelledby="order">
      <h2 id="order">Order for tomorrow</h2>
      <form action="https://example.com/order" method="post">
        <p>
          <label for="name">Name</label>
          <input id="name" name="name" autocomplete="name" required>
        </p>
        <p>
          <label for="phone">Phone</label>
          <input id="phone" name="phone" type="tel" autocomplete="tel" required aria-describedby="phone-help">
          <small id="phone-help">We call only if something is sold out.</small>
        </p>
        <fieldset>
          <legend>Bread</legend>
          <label><input type="radio" name="bread" value="naan" checked> Naan</label>
          <label><input type="radio" name="bread" value="rye"> Rye</label>
        </fieldset>
        <p>
          <label for="amount">How many?</label>
          <input id="amount" name="amount" type="number" min="1" max="20" value="1" required>
        </p>
        <button>Send order</button>
      </form>
    </section>
  </main>

  <footer>
    <p>12 Market Road, Mysuru</p>
  </footer>
</body>
</html>
```

The first link lets keyboard users jump over the menu. The address in `action` is only an example: a real shop needs a server that receives the order.

</details>

**Step 5: test it like a visitor.** Go through the page with only the keyboard. Make the window as narrow as a phone. Send the form empty. Run the validator.

**Step 6: make it yours.**

1. Beginner: change it into a page for something you care about.
2. Confident: add a second page and link both ways.
3. Advanced: listen to the page with a screen reader, and note three things that surprised you.
4. Master's: ask three people to order rye by keyboard only. Write down where each one stops, and change one thing at a time.

## Test yourself

```tutor
# Tags -> tags-and-elements
? Which tag ends a paragraph?
= </p>
~ It is the opening tag with one more sign.
! The slash means "end".
? What do ten spaces between two words look like on the page?
* One space
- Ten spaces
- A new line
~ How does HTML treat runs of white space?
! They are merged into one.
? Which nesting is right?
* `<p><b>Hi</b></p>`
- `<p><b>Hi</p></b>`
- `<p><b>Hi</p>`
~ Think of boxes inside boxes.
! The element opened last closes first.
# Page skeleton -> the-skeleton-of-every-page
? Where does the text on the browser tab come from?
= <title> || title
~ It stands in the head.
! `<title>` is also used in search results.
? What does `lang="en"` change?
* How screen readers pronounce the page
- It translates the page
- The keyboard of the visitor
~ Who reads the page aloud?
! It names the language of the text.
? A page looks tiny on a phone. Which line is probably missing?
* The `viewport` line
- `<!doctype html>`
- `<title>`
~ Which line talks about width?
! Without it, phones pretend to be a wide screen and shrink the page.
# Links and pictures -> text-lists-links-and-pictures
? Which attribute describes a picture in words?
= alt
~ It is short for "alternative".
! `alt` is read aloud, and shown if the picture fails.
? What is the best `alt` for a purely decorative line?
* `alt=""`
- No `alt` at all
- `alt="decorative line"`
~ Should a screen reader say anything here?
! Empty means "skip it". With no `alt`, some readers say the file name.
? Why give a picture a width and height?
* The page does not jump while loading
- The file gets smaller
- Browsers refuse pictures without them
~ What does the browser know before the file arrives?
! It can keep the right space free.
# Meaning -> use-elements-for-their-meaning
? A click opens a menu on the same page. Which element?
= <button> || button
~ Does it go somewhere, or do something?
! It does something. `<a>` is for going to an address.
? What does a real button have that a styled `<div>` lacks?
* It works with the keyboard and is announced as a button
- It loads faster
- It can have a colour
~ Put the mouse away.
! Focus, keys and meaning are built in.
? How many `<main>` elements should be visible on a page?
= 1 || one
~ It marks **the** main content.
! One, so that people can jump to it.
# Forms -> forms
? A field's answer never arrives at the server. Which attribute is probably missing?
= name
~ Under which key would the answer be sent?
! Without `name` a field is not sent.
? What links `<label for="mail">` to its field?
* The field's `id="mail"`
- The field's `name="mail"`
- Its place in the page
~ Which attribute is unique on a page?
! `for` points at an `id`.
? The field has `required`. May the server skip its own check?
* No, anyone can get around the browser
- Yes
- Only for email
~ Who controls the browser?
! Checks in the browser are a comfort, not a protection.
# Deeper -> accessible-by-design
? What does `role="button"` add to a `<div>`?
* Only what is announced
- Keyboard support
- A click effect
~ What does ARIA change, and what not?
! It makes a promise. You must keep it with your own code.
? What does `defer` do to a script?
* It runs after the page is read
- It never runs
- It runs before everything else
~ To defer means to put off.
! Reading goes on, and the script runs afterwards, in order.
? Why does the standard describe how to repair broken HTML?
* So that all browsers build the same tree
- To punish mistakes
- To make files smaller
~ What happened when every browser guessed for itself?
! The same broken page looked different everywhere.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The World-Wide Web](https://doi.org/10.1145/179606.179671) (Berners-Lee and others, 1994). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [HTML guide](https://developer.mozilla.org/en-US/docs/Web/HTML) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.
3. [HTML standard](https://html.spec.whatwg.org/) (WHATWG). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
