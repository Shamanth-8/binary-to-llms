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
