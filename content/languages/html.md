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

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Write a heading and a paragraph
2. Add a link and a picture
3. Make a list
4. Open the page in a browser

**Build this first:** A page about yourself with a photo, a list and three links.

### Level 2: Confident

- Use elements for their meaning
- Build a form
- Check the page with a validator

### Level 3: Advanced

- Accessible forms and tables
- Metadata for search and sharing
- Custom elements

### Level 4: Master's level

- How browsers parse pages
- Web standards process
- Accessibility research

**A master's-size project:** Check a hundred public pages for misuse of elements and show what it costs screen reader users.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The World-Wide Web](https://doi.org/10.1145/179606.179671) (Berners-Lee and others, 1994). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [HTML guide](https://developer.mozilla.org/en-US/docs/Web/HTML) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.
3. [HTML standard](https://html.spec.whatwg.org/) (WHATWG). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
