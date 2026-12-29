// The same notes API as the FastAPI version, written with Node.js and Express.
// Data is kept in a JSON file so there is nothing native to compile.
// Run:  npm install  then  npm start   (http://localhost:3000/notes)
const express = require("express");
const fs = require("fs");

const DB_FILE = process.env.NOTES_FILE || "notes.json";

function load() {
  if (!fs.existsSync(DB_FILE)) return { nextId: 1, notes: [] };
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function save(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Express does not validate input for you, so we do it by hand.
function validate(body) {
  const { title, body: text = "" } = body || {};
  if (typeof title !== "string" || title.trim().length < 1 || title.length > 100) {
    return { error: "title must be 1 to 100 characters" };
  }
  if (typeof text !== "string" || text.length > 5000) {
    return { error: "body must be a string up to 5000 characters" };
  }
  return { title: title.trim(), body: text };
}

const app = express();
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/notes", (req, res) => {
  const { notes } = load();
  res.json([...notes].reverse()); // newest first, like the FastAPI version
});

app.get("/notes/:id", (req, res) => {
  const note = load().notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ detail: "Note not found" });
  res.json(note);
});

app.post("/notes", (req, res) => {
  const input = validate(req.body);
  if (input.error) return res.status(422).json({ detail: input.error });
  const data = load();
  const note = {
    id: data.nextId++,
    title: input.title,
    body: input.body,
    created_at: new Date().toISOString(),
  };
  data.notes.push(note);
  save(data);
  res.status(201).json(note);
});

app.put("/notes/:id", (req, res) => {
  const input = validate(req.body);
  if (input.error) return res.status(422).json({ detail: input.error });
  const data = load();
  const note = data.notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ detail: "Note not found" });
  note.title = input.title;
  note.body = input.body;
  save(data);
  res.json(note);
});

app.delete("/notes/:id", (req, res) => {
  const data = load();
  const before = data.notes.length;
  data.notes = data.notes.filter((n) => n.id !== Number(req.params.id));
  if (data.notes.length === before) {
    return res.status(404).json({ detail: "Note not found" });
  }
  save(data);
  res.status(204).end();
});

module.exports = app;

// Only start listening when run directly (not when the tests import it).
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Notes API on http://localhost:${port}`));
}
