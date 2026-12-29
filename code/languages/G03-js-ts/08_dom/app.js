// app.js: open index.html in a browser. Uses the DOM: find, create, change, listen.
const form = document.querySelector("#form");
const input = document.querySelector("#task");
const list = document.querySelector("#list");
const count = document.querySelector("#count");

function updateCount() {
  const n = list.children.length;
  count.textContent = `${n} task${n === 1 ? "" : "s"}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser reloading the page
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement("li");
  li.textContent = text; // textContent, never innerHTML, for user input
  li.addEventListener("click", () => {
    li.remove();
    updateCount();
  });
  list.append(li);
  input.value = "";
  updateCount();
});
