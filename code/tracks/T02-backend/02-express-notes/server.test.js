// Tests using Node's built-in test runner and fetch. Run:  npm test
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const os = require("os");
const path = require("path");

process.env.NOTES_FILE = path.join(os.tmpdir(), `notes-test-${Date.now()}.json`);
const app = require("./server");

let server;
let base;

before(async () => {
  server = app.listen(0); // port 0 = any free port
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const send = (method, url, body) =>
  fetch(base + url, {
    method,
    headers: { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });

test("create, read, update, delete", async () => {
  let r = await send("POST", "/notes", { title: "Buy milk", body: "2 litres" });
  assert.strictEqual(r.status, 201);
  const note = await r.json();

  r = await send("GET", "/notes");
  assert.strictEqual((await r.json()).length, 1);

  r = await send("PUT", `/notes/${note.id}`, { title: "Buy curd" });
  assert.strictEqual((await r.json()).title, "Buy curd");

  r = await send("DELETE", `/notes/${note.id}`);
  assert.strictEqual(r.status, 204);

  r = await send("GET", `/notes/${note.id}`);
  assert.strictEqual(r.status, 404);
});

test("rejects an empty title", async () => {
  const r = await send("POST", "/notes", { title: "" });
  assert.strictEqual(r.status, 422);
});
