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
