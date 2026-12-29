#!/usr/bin/env node
// textstats.js: a small command-line tool. Counts lines, words, characters and top words.
// Usage: node cli/textstats.js [file] [--top N] [--skip-common] [--json]
//        cat file | node cli/textstats.js
const fs = require("node:fs");
const { counts, topWords, parseArgs, COMMON } = require("./textstats-lib.js");

const HELP = `textstats: count lines, words and top words
usage: textstats [file] [--top N] [--skip-common] [--json]
reads standard input when no file is given`;

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`error: ${err.message}\n\n${HELP}`);
    process.exit(2); // exit code 2 is the usual signal for "you used me wrong"
  }
  if (opts.help) return console.log(HELP);

  let text;
  try {
    text = opts.file ? fs.readFileSync(opts.file, "utf8") : await readStdin();
  } catch (err) {
    console.error(`error: cannot read ${opts.file}: ${err.code}`);
    process.exit(1);
  }

  const c = counts(text);
  const top = topWords(text, opts.top, opts.skipCommon ? COMMON : new Set());

  if (opts.json) {
    console.log(JSON.stringify({ ...c, top: Object.fromEntries(top) }, null, 2));
    return;
  }
  console.log(`lines: ${c.lines}  words: ${c.words}  chars: ${c.chars}`);
  console.log(`top ${top.length} words:`);
  for (const [word, n] of top) console.log(`  ${word.padEnd(15)} ${String(n).padStart(4)} ${"#".repeat(n)}`);
}

main();
