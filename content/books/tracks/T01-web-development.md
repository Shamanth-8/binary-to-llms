# Track T1: Web development (front end to full stack)

**For:** anyone who knows a little Python or HTML and wants to build real websites and web apps, from a single page to a full-stack app · **Before this:** [Lesson 10](../main-path/10-the-internet-and-the-web.md), [Lesson 13](../main-path/13-how-modern-software-is-built.md), and ideally [Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md) · **Time:** about 8 to 12 weeks at 1 to 2 hours a day to reach "can build and deploy a full-stack app"

## What you'll be able to build

- A responsive portfolio page with plain HTML and CSS that looks good on a phone and a laptop
- A to-do app in plain JavaScript that remembers your tasks after a refresh
- A full-stack notes app: a web page that talks to your own JSON API on a Node.js server
- A clear picture of where React, TypeScript and Next.js fit, so you know what to learn next
- A habit of reviewing AI-generated front-end code instead of pasting it blind

---

## 1. How this field got here

Web development has changed shape about every five years. Each change solved a pain from the step before.

| Year | What happened | Why it mattered |
|---|---|---|
| 1991 | Tim Berners-Lee puts the first website online at CERN | Pages were plain HTML documents with links. No styling, no scripts |
| 1993 | Mosaic browser; CGI lets a server run a program to build a page | The first "dynamic" pages: a form could send data to a Perl or C script |
| 1995 | JavaScript (Netscape) and PHP | JavaScript ran small scripts in the browser. PHP let you mix code into HTML on the server |
| 1996 | CSS | Style moved out of HTML, so one file could theme a whole site |
| Late 1990s | LAMP (Linux, Apache, MySQL, PHP) | The cheap, standard way to run a website. WordPress later grew from it |
| 2004 to 2005 | Gmail and Google Maps; the term **AJAX** (2005) | Pages could fetch data in the background and update without a full reload |
| 2006 | jQuery | Smoothed over differences between browsers. For years, "knowing JavaScript" meant knowing jQuery |
| 2008 | Google Chrome and its fast V8 JavaScript engine | JavaScript became fast enough for big apps |
| 2009 | Node.js | JavaScript on the server. One language for both sides |
| 2010 to 2014 | AngularJS (2010), Bootstrap (2011), TypeScript (2012), React (2013), Vue (2014) | **Single-page apps (SPAs)**: the browser loads one page, then JavaScript draws every screen |
| 2014 | HTML5 becomes a W3C Recommendation | Video, audio, canvas and local storage built into the browser, no plugins |
| 2016 onward | Next.js and other "meta-frameworks" | Back to rendering on the server for speed and search engines, but with React components |
| 2020s | Vite, Tailwind CSS, serverless hosting on platforms like Vercel and Netlify | Fast tooling and deploys in a minute from a Git push |

Notice the swing: first the server built every page (CGI, PHP), then the browser built every screen (SPAs), and now frameworks mix both. When someone says "server-side rendering" or "hydration", this swing is what they mean.

## 2. How AI changed it

Web development is the area AI coding tools are best at, because there is a huge amount of public HTML, CSS and JavaScript to learn from.

- **Copilots (2021 onward).** GitHub Copilot and similar tools autocomplete components, CSS and fetch calls. Boring code got much faster to write (see [Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md)).
- **Generated UIs.** Tools like v0, Bolt and Lovable turn a sentence or a screenshot into a working React page. Multimodal models ([Lesson 21](../main-path/21-multimodal-models.md)) can read a design image and write the layout.
- **Coding agents.** Claude Code, Cursor agents and others can add a feature across front end and back end, run the dev server and fix their own errors.
- **AI features inside apps.** A modern web app often calls an LLM API for search, summaries or a chat box. Streaming a model's answer into a page is now a normal front-end task.

What still needs you:

- **Judging the result.** Does it work on a small phone screen? With a slow network? With a screen reader?
- **Security.** Generated code often puts API keys in front-end files, trusts user input, or uses `innerHTML` with user text. A browser shows everything you ship to anyone who opens developer tools.
- **Architecture.** Where data lives, what happens when two users edit at once, how the app is deployed. AI tools follow your lead here, so you need to lead.
- **Debugging.** When the generated app breaks in a way the model can't see, you need to read the browser console, the network tab and the server logs yourself.

## 3. The stack today

| Layer | Popular choices | What a fresher should pick first |
|---|---|---|
| Structure and style | HTML, CSS, Tailwind CSS, Sass | **Plain HTML and CSS** first (Flexbox and Grid), then Tailwind |
| Language | JavaScript, TypeScript | **JavaScript**, then **TypeScript** within a month or two |
| UI framework | React, Vue, Angular, Svelte | **React**: by far the most job posts in India and the most AI training data |
| Meta-framework | Next.js, Remix, Nuxt, SvelteKit | **Next.js** once React feels comfortable |
| Build tool | Vite, webpack | **Vite** (fast, simple) |
| Back end | Node.js with Express, Python with FastAPI or Django | **Express** to stay in one language, or **FastAPI** since you know Python ([Track 2](T02-backend-and-apis.md)) |
| Database | PostgreSQL, MongoDB, SQLite, Firebase, Supabase | **PostgreSQL** (you already know SQL from [Lesson 11](../main-path/11-data-databases-and-sql.md)) |
| Hosting | Vercel, Netlify, Render, Railway, cloud VMs | **Vercel or Netlify** for the front end, **Render or Railway** for a small back end |

**Our direct recommendation:** HTML and CSS, then JavaScript, then React with Vite, then TypeScript, then Next.js with PostgreSQL. This "React plus TypeScript plus Node or Python" combination covers most fresher web job descriptions.

## 4. Roadmap

**Stage 1: The page (1 to 2 weeks).** Semantic HTML (`header`, `main`, `section`, `article`), forms, links, images with `alt` text. CSS box model, Flexbox, Grid, media queries, CSS variables. Build project 1 below.

**Stage 2: JavaScript in the browser (2 to 3 weeks).** Variables, functions, arrays and objects, `map` and `filter`, the DOM (`querySelector`, `createElement`, events), `localStorage`, `fetch`, `async` and `await`, promises, JSON. Browser developer tools: Console, Elements, Network. Build project 2.

**Stage 3: Talk to a server (1 to 2 weeks).** HTTP methods and status codes ([Lesson 10](../main-path/10-the-internet-and-the-web.md)), REST APIs, Node.js and npm, Express, CORS, environment variables. Build project 3.

**Stage 4: React (2 to 3 weeks).** Components, props, state with `useState`, effects with `useEffect`, lists and keys, forms, React Router. Rebuild project 2 in React with Vite.

**Stage 5: Professional habits (ongoing).** TypeScript, Git branches and pull requests, ESLint and Prettier, testing (Vitest, Playwright), accessibility basics, performance (Lighthouse).

**Stage 6: Full stack and deploy (2 weeks).** Next.js, a PostgreSQL database, sign-in (with a library or a service, not hand-rolled), deploy with a custom domain, an `.env` file that is never committed.

---

## 5. Build along (a): a portfolio page with HTML and CSS

Every web developer needs one, and it teaches layout. No JavaScript at all.

**Files:** `code/tracks/T01-web/01-portfolio/` (`index.html`, `style.css`). Open `index.html` in a browser.

`01-portfolio/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your Name · Developer</title>
  <meta name="description" content="Portfolio of Your Name, AI/ML student and developer.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="site-header">
    <a class="logo" href="#top">YN</a>
    <nav>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero">
      <h1>Hi, I'm <span class="accent">Your Name</span>.</h1>
      <p>Final-year AI/ML student in Bangalore. I build web apps and ML tools.</p>
      <a class="button" href="#projects">See my work</a>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <div class="cards">
        <article class="card">
          <h3>Notes app</h3>
          <p>Full-stack notes app with a REST API and a plain JavaScript front end.</p>
          <p class="tags">JavaScript · Express · REST</p>
          <a href="https://github.com/your-username">Code on GitHub</a>
        </article>
        <article class="card">
          <h3>To-do app</h3>
          <p>Tasks that survive a page refresh, saved in the browser with localStorage.</p>
          <p class="tags">HTML · CSS · JavaScript</p>
          <a href="https://github.com/your-username">Code on GitHub</a>
        </article>
      </div>
    </section>

    <section id="skills">
      <h2>Skills</h2>
      <ul class="skills">
        <li>Python</li><li>SQL</li><li>JavaScript</li>
        <li>HTML and CSS</li><li>Git</li><li>FastAPI</li>
      </ul>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <p>Email: <a href="mailto:you@example.com">you@example.com</a></p>
      <p>GitHub: <a href="https://github.com/your-username">github.com/your-username</a></p>
    </section>
  </main>

  <footer>Built by hand with HTML and CSS.</footer>
</body>
</html>
```

`01-portfolio/style.css`

```css
/* CSS variables: change the theme in one place */
:root {
  --bg: #0f172a;
  --card: #1e293b;
  --text: #e2e8f0;
  --muted: #94a3b8;
  --accent: #38bdf8;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

a { color: var(--accent); }

.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  background: var(--bg);
}
.site-header nav a { margin-left: 1.5rem; text-decoration: none; color: var(--text); }
.logo { font-weight: 700; text-decoration: none; }

main { max-width: 960px; margin: 0 auto; padding: 0 1.5rem; }
section { padding: 3rem 0; }

.hero h1 { font-size: clamp(2rem, 6vw, 3.5rem); margin-bottom: 0.5rem; }
.hero p { color: var(--muted); font-size: 1.2rem; }
.accent { color: var(--accent); }

.button {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.7rem 1.4rem;
  border-radius: 8px;
  background: var(--accent);
  color: var(--bg);
  text-decoration: none;
  font-weight: 600;
}

/* CSS Grid: as many 250px-wide cards per row as fit the screen */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}
.card { background: var(--card); padding: 1.5rem; border-radius: 12px; }
.card h3 { margin-top: 0; }
.tags { color: var(--muted); font-size: 0.9rem; }

/* Flexbox: skill "chips" that wrap onto new lines */
.skills { display: flex; flex-wrap: wrap; gap: 0.6rem; list-style: none; padding: 0; }
.skills li { background: var(--card); padding: 0.4rem 0.9rem; border-radius: 999px; }

footer { text-align: center; color: var(--muted); padding: 2rem; }

/* Phones: stack the header */
@media (max-width: 600px) {
  .site-header { flex-direction: column; gap: 0.5rem; }
  .site-header nav a { margin: 0 0.6rem; }
}
```

**What to notice:**

- **Semantic tags** (`header`, `nav`, `main`, `section`, `article`, `footer`) tell browsers, screen readers and search engines what each part is.
- The `viewport` meta tag is what makes the page fit a phone screen. Delete it and look at the page on your phone to see why it matters.
- `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` gives you a responsive card grid with zero media queries.
- **CSS variables** in `:root` let you change the whole colour theme by editing five lines.

**Try next:** replace the placeholder text with your real projects, add a dark/light toggle, then deploy it free on GitHub Pages, Netlify or Vercel.

## 6. Build along (b): a to-do app in plain JavaScript

This is the classic first app because it has everything: input, state, rendering, events and saving.

**Files:** `code/tracks/T01-web/02-todo/` (`index.html`, `app.js`, and a small `style.css` you can read in the folder).

`02-todo/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>To-do</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app">
    <h1>To-do</h1>
    <form id="new-task">
      <input id="task-input" placeholder="What needs doing?" autocomplete="off" required>
      <button type="submit">Add</button>
    </form>
    <div class="filters">
      <button data-filter="all" class="active">All</button>
      <button data-filter="active">Active</button>
      <button data-filter="done">Done</button>
    </div>
    <ul id="task-list"></ul>
    <p id="counter"></p>
  </main>
  <script src="app.js"></script>
</body>
</html>
```

`02-todo/app.js`

```javascript
// A to-do app in plain JavaScript. Tasks are saved in localStorage,
// so they survive a page refresh (but live only in this browser).
const STORAGE_KEY = "todo-tasks";

// 1. State: one array is the single source of truth
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let filter = "all";

const form = document.getElementById("new-task");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// 2. Render: draw the page from the state, every time it changes
function render() {
  list.innerHTML = "";
  const visible = tasks.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );

  for (const task of visible) {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const label = document.createElement("span");
    label.textContent = task.text; // textContent, not innerHTML: blocks injected HTML

    const del = document.createElement("button");
    del.textContent = "×";
    del.setAttribute("aria-label", "Delete task");
    del.addEventListener("click", () => deleteTask(task.id));

    li.append(checkbox, label, del);
    list.append(li);
  }

  const left = tasks.filter((t) => !t.done).length;
  counter.textContent = `${left} task${left === 1 ? "" : "s"} left`;
}

// 3. Actions: change the state, save, re-render
function addTask(text) {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2); // unique enough
  tasks.push({ id, text, done: false });
  save();
  render();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save();
  render();
}

// 4. Events
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser reloading the page
  const text = input.value.trim();
  if (text) addTask(text);
  input.value = "";
  input.focus();
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    render();
  });
});

render();
```

**What to notice:**

- **State, render, actions.** The `tasks` array is the only truth. Every action changes the array, saves it and calls `render()` to redraw the list from scratch. This is exactly the idea React automates, so learning it by hand makes React click later.
- `localStorage` only stores strings, so we save with `JSON.stringify` and load with `JSON.parse`.
- `event.preventDefault()` stops the form from reloading the page (the browser's default since the 1990s).
- `label.textContent = task.text` instead of `innerHTML`. If someone types `<img src=x onerror=alert(1)>`, it shows as text instead of running. This is your first defence against **cross-site scripting (XSS)**.

**Try next:** edit a task on double-click, add a "clear done" button, then rebuild the same app in React with `npm create vite@latest` and compare.

## 7. Build along (c): a full-stack notes app

Now the data lives on a server, so any browser sees the same notes. One small Express server does two jobs: it serves the web page from `public/`, and it answers JSON requests under `/api`.

**Files:** `code/tracks/T01-web/03-notes-fullstack/`. Run with `npm install` then `npm start`, and open `http://localhost:3000`.

`03-notes-fullstack/package.json`

```json
{
  "name": "notes-fullstack",
  "version": "1.0.0",
  "private": true,
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}
```

`03-notes-fullstack/server.js`

```javascript
// Full-stack notes: one Express server serves the web page AND a small JSON API.
// Run:  npm install  then  npm start  and open http://localhost:3000
const express = require("express");
const fs = require("fs");
const path = require("path");

const DATA_FILE = process.env.NOTES_FILE || path.join(__dirname, "notes.json");

const load = () =>
  fs.existsSync(DATA_FILE) ? JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) : [];
const save = (notes) => fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // the front end

// The API: everything under /api returns JSON, never HTML
app.get("/api/notes", (req, res) => res.json(load()));

app.post("/api/notes", (req, res) => {
  const text = String(req.body?.text ?? "").trim();
  if (!text || text.length > 500) {
    return res.status(400).json({ error: "Note must be 1 to 500 characters" });
  }
  const notes = load();
  const id = Math.max(0, ...notes.map((n) => n.id)) + 1;
  const note = { id, text, created: new Date().toISOString() };
  notes.unshift(note); // newest first
  save(notes);
  res.status(201).json(note);
});

app.delete("/api/notes/:id", (req, res) => {
  const notes = load();
  const kept = notes.filter((n) => n.id !== Number(req.params.id));
  if (kept.length === notes.length) return res.status(404).json({ error: "Not found" });
  save(kept);
  res.status(204).end();
});

module.exports = app;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Open http://localhost:${port}`));
}
```

`03-notes-fullstack/public/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 560px; margin: 3rem auto; padding: 0 1rem; }
    form { display: flex; gap: 0.5rem; }
    textarea { flex: 1; padding: 0.6rem; font: inherit; min-height: 3rem; }
    button { padding: 0.6rem 1rem; cursor: pointer; }
    .note { border: 1px solid #ddd; border-radius: 8px; padding: 0.8rem; margin: 0.8rem 0;
            display: flex; justify-content: space-between; gap: 1rem; white-space: pre-wrap; }
    .note small { color: #888; display: block; margin-top: 0.3rem; }
    #status { color: #b91c1c; min-height: 1.2rem; }
  </style>
</head>
<body>
  <h1>Notes</h1>
  <form id="note-form">
    <textarea id="note-text" placeholder="Write a note..." required></textarea>
    <button type="submit">Save</button>
  </form>
  <p id="status"></p>
  <div id="notes"></div>
  <script src="app.js"></script>
</body>
</html>
```

`03-notes-fullstack/public/app.js`

```javascript
// Front end: talks to the API with fetch() and redraws the list.
const form = document.getElementById("note-form");
const textBox = document.getElementById("note-text");
const notesDiv = document.getElementById("notes");
const statusLine = document.getElementById("status");

async function api(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

function showNotes(notes) {
  notesDiv.innerHTML = "";
  if (notes.length === 0) notesDiv.textContent = "No notes yet.";
  for (const note of notes) {
    const div = document.createElement("div");
    div.className = "note";

    const text = document.createElement("div");
    text.textContent = note.text; // safe: user text is never parsed as HTML
    const when = document.createElement("small");
    when.textContent = new Date(note.created).toLocaleString();
    text.append(when);

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.addEventListener("click", () => removeNote(note.id));

    div.append(text, del);
    notesDiv.append(div);
  }
}

async function refresh() {
  try {
    showNotes(await api("GET", "/api/notes"));
    statusLine.textContent = "";
  } catch (e) {
    statusLine.textContent = e.message;
  }
}

async function removeNote(id) {
  try {
    await api("DELETE", `/api/notes/${id}`);
    refresh();
  } catch (e) {
    statusLine.textContent = e.message;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await api("POST", "/api/notes", { text: textBox.value });
    textBox.value = "";
    refresh();
  } catch (e) {
    statusLine.textContent = e.message;
  }
});

refresh();
```

**What to notice:**

- **The request cycle.** Click Save, and the browser sends `POST /api/notes` with JSON. The server checks the text, saves it, and replies `201 Created` with the new note. The page then calls `GET /api/notes` and redraws. Open the browser's Network tab and watch this happen.
- **Validate on the server.** The `required` attribute in the HTML is only a convenience. Anyone can send a request with `curl` and skip your page entirely, so the server checks length again and replies `400` for bad input.
- **Errors reach the user.** The `api()` helper turns a failed response into a readable message in the status line, instead of failing silently.
- **A JSON file is not a database.** If two requests write at the same moment, one can be lost. That's fine for learning. For real use, swap in SQLite or PostgreSQL ([Track 2](T02-backend-and-apis.md) shows how).

**Try next:** add editing, add a search box that filters notes, move the API to the FastAPI version from Track 2 (you'll meet **CORS** when the page and API run on different ports), then deploy it.

---

## 8. Working with AI tools in this field

**Prompts that get good front-end code:**

- Give the stack and limits up front: "Plain HTML, CSS and vanilla JavaScript, no frameworks, no CDN links, must work when opened as a file."
- Describe behaviour, not just looks: "When the list is empty show 'No notes yet'. On a network error show the message in a red line under the form."
- Ask for accessibility: "Use semantic HTML, labels for every input, and make it keyboard-usable."
- For a design, attach a screenshot and say which parts matter: "Match the layout and spacing; colours can differ."
- Ask for small steps: "First only the HTML structure. I'll ask for CSS after."

**Reviewing generated code:**

- Run it and open the browser console. Red errors are the first thing to fix.
- Resize to phone width (developer tools, device toolbar).
- Search the code for `innerHTML`, `eval`, `dangerouslySetInnerHTML` and `document.write`, and check each one is safe.
- Check every package it added to `package.json`. Is it real, well known and needed? Fake or look-alike package names are a known attack.
- Read the diff before you commit, as in [Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md).

**Security pitfalls AI tools often create:**

- **Secrets in front-end code.** An API key in a React file or a `NEXT_PUBLIC_` variable is visible to every visitor. Keys belong on the server.
- **Trusting the client.** Prices, roles or "isAdmin" flags sent from the browser can be edited by anyone. The server must decide.
- **XSS.** User text inserted as HTML.
- **Wide-open CORS** (`*`) left in production.
- **Outdated packages.** Run `npm audit` and keep dependencies current.

For a deeper look at how attackers think about web apps, see [Track 8](T08-ethical-hacking-and-cybersecurity.md).

## 9. Jobs and next steps

**Role names freshers apply for in India:** Frontend Developer, React Developer, Web Developer, Full Stack Developer (often "MERN Stack Developer"), UI Developer, Software Engineer or SDE-1 (web), Associate Software Engineer, and web development internships. Service companies, product companies and startups all hire for these, with startups leaning towards React, Next.js and Node.

**What your portfolio should show:**

- Two or three deployed projects with a live link, not just code. At least one full-stack app with a real database and sign-in.
- Clean GitHub repos: a README with a screenshot, how to run it, the stack, and which parts were AI-assisted and what you checked.
- Responsive design and basic accessibility (try your site with only the keyboard).
- One project with an AI feature that you built carefully, such as a chat box over your own notes using the RAG ideas from [Lesson 19](../main-path/19-rag-embeddings-and-vector-databases.md), with the API key kept on the server.
- Commits over weeks, not one giant commit, so reviewers can see how you work.

**Next steps:** rebuild project 2 in React and TypeScript, rebuild project 3 with Next.js and PostgreSQL, then go deeper on the server side with [Track 2](T02-backend-and-apis.md) or take your web skills to phones with [Track 3](T03-mobile-apps.md).

---

## Key terms

- **HTML / CSS / JavaScript**: structure, style and behaviour of a page
- **Semantic HTML**: tags that describe meaning (`nav`, `article`) rather than only looks
- **Responsive design**: one page that adapts to any screen size, using media queries, Flexbox and Grid
- **DOM**: the browser's live tree of the page that JavaScript can change
- **localStorage**: small key-value storage inside the browser, kept between visits
- **AJAX / fetch**: getting data from a server in the background without reloading the page
- **SPA**: single-page app, where JavaScript draws every screen after one page load
- **Framework / meta-framework**: React for building UIs; Next.js for routing, server rendering and deploy on top of React
- **XSS**: cross-site scripting, when user input runs as code in other users' browsers
- **CORS**: browser rules on which other sites a page's JavaScript may call

## Check yourself

1. In the to-do app, why do we redraw the whole list in `render()` instead of adding one `<li>` at a time, and what library does this idea lead to?
2. The notes form has `required` on the textarea. Why does the server still check the text length?
3. What could go wrong if `showNotes()` used `div.innerHTML = note.text`? Give an example input.
4. An AI tool generated a React app with `const API_KEY = "sk-..."` at the top of `App.jsx`. What is the problem, and where should the key go instead?

**Back to:** [README](../../reference/contents.md)
