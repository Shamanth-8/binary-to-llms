# Track 1 code: Web development

Code for [Track 1: Web development](../../../content/books/tracks/T01-web-development.md). Each folder is one build-along project.

| Folder | What it is | Needs |
|---|---|---|
| `01-portfolio/` | A static, responsive portfolio page (HTML + CSS only) | A browser |
| `02-todo/` | A to-do app in plain JavaScript that saves to `localStorage` | A browser |
| `03-notes-fullstack/` | An Express server that serves a web page and a JSON API for notes | Node.js 18 or newer |

## How to run

### 01-portfolio and 02-todo

Open `index.html` in your browser (double-click it). That's it.

For live reload while you edit, use the VS Code "Live Server" extension, or run a tiny local server:

```bash
cd 02-todo
python3 -m http.server 8080     # then open http://localhost:8080
```

### 03-notes-fullstack

```bash
cd 03-notes-fullstack
npm install          # downloads Express into node_modules/ (do not commit it)
npm start            # then open http://localhost:3000
```

Notes are saved in `notes.json` next to `server.js`. Delete that file to start fresh.

Try the API on its own:

```bash
curl http://localhost:3000/api/notes
curl -X POST http://localhost:3000/api/notes -H "Content-Type: application/json" -d '{"text":"hello"}'
```

## How this code was checked

- `node --check` on every `.js` file.
- `02-todo/app.js` was driven in a simulated browser (jsdom): add, toggle, filter, delete, and a check that typed HTML is shown as text, not run.
- `03-notes-fullstack` was started with Express 5 and tested with `curl` (page, API create, bad input gives 400, delete gives 204) and its front end was driven in jsdom against the live server.

Add a `.gitignore` with `node_modules/` and `notes.json` before you push this to GitHub.
