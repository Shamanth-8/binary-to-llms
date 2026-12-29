---
name: "Front-end development"
floor: web-and-apps
languages: [html, css, javascript, typescript, elm]
books: [T1, M10]
order: 6
---

Everything you see and touch on a website.

## What it is

Front-end developers turn a design into a page that works on every screen size, loads quickly and can be used by everyone. HTML gives the structure, CSS the look and JavaScript the behaviour. Frameworks such as React help when a page has many moving parts.

> **Real-life example:** In a restaurant the front end is the dining room: the menu, the tables and the waiter.

## The main ideas

- **DOM:** the browser's live model of the page
- **Responsive design:** one page for all screen sizes
- **Component:** a reusable piece of interface
- **State:** what the page remembers right now

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. HTML and CSS
2. JavaScript on a plain page
3. Fetch data from an API
4. One framework
5. Put a site online

**Build this first:** A weather page that shows the forecast for a city you type in.

### Level 2: Confident

- Build layouts for phone and desktop
- Fetch data and handle the slow and failed cases
- Use one framework for a small app

### Level 3: Advanced

- Measure and improve loading speed
- Manage state in a large app
- Test pages in a real browser

### Level 4: Master's level

- How browser engines lay out and paint a page
- Rendering on the server and streaming
- Research on perceived speed and usability

**A master's-size project:** Take a slow public page, rebuild it, and measure the difference on a cheap phone with real people.

## Learn it, level by level

**1. Beginner.** The front end is everything you see and touch in a website or web app. Three languages build it: **HTML** for structure (headings, buttons, forms), **CSS** for looks (colour, layout), and **JavaScript** for behaviour (what happens on a click).

**2. Confident.** Learn the **DOM** (the page as a tree your code can change), **events**, forms, and responsive layout with Flexbox and Grid so pages work on phones. Then a framework such as React, which rebuilds the page from data whenever the data changes.

**3. Advanced.** Advanced work: state management, routing, performance (loading less, rendering faster), accessibility, testing, and security in the browser (never put user input into the page as raw HTML).

**4. Master's level.** Master's level: rendering engines and frameworks' internals, web performance research, and design systems used by large teams.

## See it in code

```python
import html

# Build a product list from data, the way a front-end framework renders a page.
products = [{"name": "Masala chai", "price": 40},
            {"name": "Filter coffee", "price": 35},
            {"name": "<script>alert('hi')</script>", "price": 1}]   # hostile input from a user

def render(items):
    rows = "\n".join(f'  <li>{html.escape(p["name"])} - Rs {p["price"]}</li>' for p in items)
    return f'<ul class="menu">\n{rows}\n</ul>'

print(render(products))
```

**What you should see:** An HTML list built from data. The hostile name is escaped into harmless text instead of running as a script: frameworks like React do this escaping for you.

```text
<ul class="menu">
  <li>Masala chai - Rs 40</li>
  <li>Filter coffee - Rs 35</li>
  <li>&lt;script&gt;alert(&#x27;hi&#x27;)&lt;/script&gt; - Rs 1</li>
</ul>
```

## Tools you will meet

- VS Code
- Browser developer tools
- React, Vue or Svelte
- Vite

## Where it can lead

- Front-end developer
- UI engineer
- Web designer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. *Architectural Styles and the Design of Network-based Software Architectures* (Fielding, first published 2000). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
2. [Response time in man-computer conversational transactions](https://doi.org/10.1145/1476589.1476628) (Miller, 1968). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. *High Performance Browser Networking* (Grigorik, first published 2013). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
