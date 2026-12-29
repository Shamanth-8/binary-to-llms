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
