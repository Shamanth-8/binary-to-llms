// textstats-lib.js: the pure logic of the CLI, kept separate so it is easy to test.

/** Split text into lower-case words. Letters (with their combining marks, needed for Kannada or Hindi), digits and apostrophes count. */
function words(text) {
  return text.toLowerCase().match(/[\p{L}\p{M}\p{N}']+/gu) ?? [];
}

/** Count lines, words and characters, like the Unix `wc` command. */
function counts(text) {
  const lines = text === "" ? 0 : text.split("\n").length - (text.endsWith("\n") ? 1 : 0);
  return { lines, words: words(text).length, chars: [...text].length };
}

/** Return the n most frequent words as [word, count] pairs, ties broken alphabetically. */
function topWords(text, n = 5, stopwords = new Set()) {
  const freq = new Map();
  for (const w of words(text)) {
    if (stopwords.has(w)) continue;
    freq.set(w, (freq.get(w) ?? 0) + 1);
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n);
}

/** Parse command-line arguments into an options object. Throws on bad input. */
function parseArgs(argv) {
  const opts = { top: 5, file: null, json: false, skipCommon: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--top" || a === "-n") {
      const n = Number(argv[++i]);
      if (!Number.isInteger(n) || n < 1) throw new Error("--top needs a whole number of 1 or more");
      opts.top = n;
    } else if (a === "--json") opts.json = true;
    else if (a === "--skip-common") opts.skipCommon = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (a.startsWith("-")) throw new Error(`unknown option ${a}`);
    else opts.file = a;
  }
  return opts;
}

const COMMON = new Set(["the", "a", "an", "and", "or", "of", "to", "in", "is", "it", "on", "for"]);

module.exports = { words, counts, topWords, parseArgs, COMMON };
