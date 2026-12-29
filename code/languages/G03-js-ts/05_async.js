// 05_async.js: callbacks, promises and async/await, all reading files
// Run: node 05_async.js
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "l03-"));
const fileA = path.join(dir, "a.txt");
const fileB = path.join(dir, "b.txt");
fs.writeFileSync(fileA, "hello from a");
fs.writeFileSync(fileB, "hello from b");

// 1. Callback style (Node's original style): error first, then the result
fs.readFile(fileA, "utf8", (err, data) => {
  if (err) return console.error("callback error", err);
  console.log("callback:", data);

  // 2. Promise style with .then chains
  fsp
    .readFile(fileB, "utf8")
    .then((text) => {
      console.log("promise:", text);
      return fsp.readFile(path.join(dir, "missing.txt"), "utf8");
    })
    .catch((e) => console.log("promise caught:", e.code))
    .then(main);
});

// A promise you make yourself: wraps setTimeout
function sleep(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// 3. async/await: reads like normal code, still non-blocking
async function main() {
  const text = await fsp.readFile(fileA, "utf8");
  console.log("await:", text);

  try {
    await fsp.readFile(path.join(dir, "nope.txt"));
  } catch (e) {
    console.log("try/catch caught:", e.code);
  }

  // Sequential: about 300 ms
  let t = Date.now();
  await sleep(150);
  await sleep(150);
  console.log(`sequential took ~${Math.round((Date.now() - t) / 50) * 50} ms`);

  // Parallel with Promise.all: about 150 ms
  t = Date.now();
  const results = await Promise.all([sleep(150, "x"), sleep(150, "y")]);
  console.log(`parallel took ~${Math.round((Date.now() - t) / 50) * 50} ms`, results);

  fs.rmSync(dir, { recursive: true });
  console.log("cleaned up");
}
