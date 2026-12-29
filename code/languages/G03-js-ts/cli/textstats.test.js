// textstats.test.js: run with  node --test cli/
const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync, spawnSync } = require("node:child_process");
const path = require("node:path");
const { words, counts, topWords, parseArgs, COMMON } = require("./textstats-lib.js");

test("words splits and lower-cases", () => {
  assert.deepEqual(words("Hello, World! it's 2026"), ["hello", "world", "it's", "2026"]);
  assert.deepEqual(words(""), []);
});

test("words keeps non-English letters", () => {
  assert.deepEqual(words("ನಮಸ್ಕಾರ café"), ["ನಮಸ್ಕಾರ", "café"]);
});

test("counts behaves like wc", () => {
  assert.deepEqual(counts("a b\nc\n"), { lines: 2, words: 3, chars: 6 });
  assert.deepEqual(counts(""), { lines: 0, words: 0, chars: 0 });
  assert.equal(counts("no newline").lines, 1);
});

test("topWords sorts by count then alphabetically", () => {
  assert.deepEqual(topWords("b a b c a b", 2), [["b", 3], ["a", 2]]);
  assert.deepEqual(topWords("z y x", 3), [["x", 1], ["y", 1], ["z", 1]]);
});

test("topWords can skip common words", () => {
  const top = topWords("the fox and the dog and the fox", 2, COMMON);
  assert.deepEqual(top, [["fox", 2], ["dog", 1]]);
});

test("parseArgs reads options and rejects bad ones", () => {
  assert.deepEqual(parseArgs(["f.txt", "--top", "3", "--json"]), {
    top: 3, file: "f.txt", json: true, skipCommon: false,
  });
  assert.throws(() => parseArgs(["--top", "zero"]), /whole number/);
  assert.throws(() => parseArgs(["--wat"]), /unknown option/);
});

test("the CLI runs end to end on sample.txt", () => {
  const script = path.join(__dirname, "textstats.js");
  const out = execFileSync("node", [script, path.join(__dirname, "sample.txt"), "--json", "--top", "2", "--skip-common"], { encoding: "utf8" });
  const result = JSON.parse(out);
  assert.equal(result.lines, 3);
  assert.deepEqual(result.top, { dog: 3, fox: 3 });
});

test("the CLI reads standard input and exits 2 on bad options", () => {
  const script = path.join(__dirname, "textstats.js");
  const ok = spawnSync("node", [script], { input: "one two two", encoding: "utf8" });
  assert.match(ok.stdout, /words: 3/);
  const bad = spawnSync("node", [script, "--nope"], { encoding: "utf8" });
  assert.equal(bad.status, 2);
});
