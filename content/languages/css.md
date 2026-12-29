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

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Change colours and fonts
2. Space things with margin and padding
3. Style by class
4. Look at the box model in the browser

**Build this first:** Style your HTML page so it looks good on a phone.

### Level 2: Confident

- Flexbox and grid
- Fit phones and desktops
- Variables

### Level 3: Advanced

- Cascade layers and container queries
- Smooth animation
- Styles for a large site

### Level 4: Master's level

- Layout algorithms
- Browser rendering
- Design systems research

**A master's-size project:** Write a tiny layout engine for one part of CSS and compare its output with a browser.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Fast and parallel webpage layout](https://doi.org/10.1145/1772690.1772763) (Meyerovich and others, 2010). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [CSS guide](https://developer.mozilla.org/en-US/docs/Web/CSS) (MDN). Official or free guide. Read its contents page first, then keep it open while you work.
3. *CSS Secrets* (Verou, first published 2015). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
