#!/usr/bin/env node
/*
 * Run the code on the language pages and compare it with the output the page shows.
 *
 *   npm run check:code                 every language
 *   npm run check:code -- python go    only these pages
 *
 * A code block is tested when the very next thing after it is a ```text block: that block is
 * the expected output. Short pieces without a main function are wrapped in one first.
 * SQL blocks on a page share one database, in order. A language whose tools are not installed
 * is reported as skipped, never as passed.
 */

import { execFile, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "content", "languages");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "b2l-code-"));
process.on("exit", () => fs.rmSync(TMP, { recursive: true, force: true }));

const has = (cmd, args = ["--version"]) => !spawnSync(cmd, args, { stdio: "ignore" }).error;
const run = (cmd, args, cwd, input = "") => new Promise((done) => {
  const p = execFile(cmd, args, { cwd, timeout: 60000, maxBuffer: 1 << 24 }, (e, out, errText) => done({ ok: !e, out, err: errText || (e && e.message) || "" }));
  p.stdin.on("error", () => {});
  p.stdin.end(input);
});
const chain = async (dir, ...steps) => {
  let r;
  for (const [cmd, ...args] of steps) { r = await run(cmd, args, dir); if (!r.ok) break; }
  return r;
};
const save = (dir, name, text) => fs.writeFileSync(path.join(dir, name), text);
const TSC = process.env.TSC || "tsc";

// Calling the C# compiler directly skips a project restore for every sample.
let csTools;
function csharpTools() {
  if (csTools) return csTools;
  const [, sdk, dir] = spawnSync("dotnet", ["--list-sdks"], { encoding: "utf8" }).stdout.trim().split("\n").at(-1).match(/^(\S+) \[(.+)\]$/);
  const packs = path.join(dir, "..", "packs", "Microsoft.NETCore.App.Ref");
  const version = fs.readdirSync(packs).filter((v) => v.split(".")[0] === sdk.split(".")[0]).at(-1);
  const tfm = `net${sdk.split(".").slice(0, 2).join(".")}`;
  const ref = path.join(packs, version, "ref", tfm);
  csTools = { csc: path.join(dir, sdk, "Roslyn", "bincore", "csc.dll"), tfm, version: `${sdk.split(".").slice(0, 2).join(".")}.0`, refs: fs.readdirSync(ref).filter((f) => f.endsWith(".dll")).map((f) => path.join(ref, f)) };
  return csTools;
}

const GO_PKGS = { bufio: "bufio", context: "context", errors: "errors", fmt: "fmt", os: "os", sort: "sort", strconv: "strconv", strings: "strings", sync: "sync", time: "time", slices: "slices", maps: "maps", atomic: "sync/atomic" };
const goWrap = (s) => /\bfunc main\(/.test(s) ? s
  : `package main\nimport (\n${Object.entries(GO_PKGS).filter(([k]) => new RegExp(`\\b${k}\\.[A-Z]`).test(s)).map(([, v]) => `"${v}"`).join("\n")}\n)\nfunc main() {\n${s}\n}\n`;

const RUN = {
  python: { need: ["python3"], go: (d, s) => (save(d, "a.py", s), run("python3", ["a.py"], d)) },
  javascript: { need: ["node"], go: (d, s) => (save(d, "a.mjs", s), run("node", ["a.mjs"], d)) },
  typescript: { need: [TSC, "node"], go: (d, s) => (save(d, "a.mts", s), chain(d, [TSC, "--ignoreConfig", "--strict", "--noUncheckedIndexedAccess", "--target", "es2023", "--module", "nodenext", "a.mts"], ["node", "a.mjs"])) },
  bash: { need: ["bash"], go: (d, s) => (save(d, "a.sh", s), run("bash", ["a.sh"], d)) },
  c: { need: ["gcc"], go: (d, s) => (save(d, "a.c", /\bmain\(/.test(s) ? s : `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\nint main(void) {\n${s}\nreturn 0;\n}\n`), chain(d, ["gcc", "-std=c17", "-Wall", "-Wextra", "-Werror", "-pthread", "a.c", "-o", "a"], ["./a"])) },
  cpp: { need: ["g++"], go: (d, s) => (save(d, "a.cpp", /\bmain\(/.test(s) ? s : `#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\nint main() {\n${s}\n}\n`), chain(d, ["g++", "-std=c++20", "-Wall", "-Wextra", "-Werror", "-pthread", "a.cpp", "-o", "a"], ["./a"])) },
  java: { need: ["java"], go: (d, s) => (save(d, "Main.java", /\bvoid main\(/.test(s) ? s : `import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\nclass Main { public static void main(String[] args) throws Exception {\n${s}\n} }\n`), run("java", ["-XX:TieredStopAtLevel=1", "Main.java"], d)) },
  go: { need: ["go"], args: ["version"], go: (d, s) => (save(d, "a.go", goWrap(s)), run("go", ["run", "a.go"], d)) },
  rust: { need: ["rustc"], go: (d, s) => (save(d, "a.rs", /\bfn main\(/.test(s) ? s : `fn main() {\n${s}\n}\n`), chain(d, ["rustc", "--edition", "2021", "-A", "warnings", "a.rs", "-o", "a"], ["./a"])) },
  csharp: { need: ["dotnet"], go: (d, s) => {
    const cs = csharpTools();
    save(d, "a.cs", s);
    save(d, "usings.cs", ["System", "System.IO", "System.Linq", "System.Collections.Generic", "System.Net.Http", "System.Threading", "System.Threading.Tasks"].map((n) => `global using global::${n};`).join("\n"));
    save(d, "a.runtimeconfig.json", JSON.stringify({ runtimeOptions: { tfm: cs.tfm, framework: { name: "Microsoft.NETCore.App", version: cs.version } } }));
    save(d, "a.rsp", ["-nologo", "-nullable:enable", "-warn:0", "-out:a.dll", ...cs.refs.map((r) => `-r:"${r}"`), "a.cs", "usings.cs"].join("\n"));
    return chain(d, ["dotnet", "exec", cs.csc, "-noconfig", "@a.rsp"], ["dotnet", "exec", "a.dll"]);
  } },
  php: { need: ["php"], go: (d, s) => (save(d, "a.php", /^\s*<\?php/.test(s) ? s : `<?php\n${s}`), run("php", ["a.php"], d)) },
  ruby: { need: ["ruby"], go: (d, s) => (save(d, "a.rb", s), run("ruby", ["a.rb"], d)) },
  sql: { need: ["sqlite3"], shared: true },
};
const ALIAS = { rb: "ruby", py: "python", js: "javascript", ts: "typescript", cs: "csharp", sh: "bash", "c++": "cpp" };

const tidy = (s) => s.replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").replace(/\n+$/, "");
const wanted = process.argv.slice(2);
const jobs = [], failures = [], skipped = [], counts = {};

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).sort()) {
  const page = file.replace(/\.md$/, "");
  if (wanted.length && !wanted.includes(page)) continue;
  const md = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const blocks = [...md.matchAll(/^```([a-z+]*)\n([\s\S]*?)^```$/gm)].map((m) => ({ lang: ALIAS[m[1]] || m[1], code: m[2], start: m.index, end: m.index + m[0].length, line: md.slice(0, m.index).split("\n").length }));
  const pairs = blocks.map((b, i) => ({ ...b, want: blocks[i + 1] && blocks[i + 1].lang === "text" && !md.slice(b.end, blocks[i + 1].start).trim() ? blocks[i + 1].code : null }));
  const missing = new Set();
  const can = (lang) => RUN[lang] && !RUN[lang].need.some((n) => !has(n, RUN[lang].args) && missing.add(n));
  // Examples followed by "What you should see" stand alone, with their own tables and output style.
  const sql = pairs.filter((b) => b.lang === "sql" && !/^\s*\*\*What you should see/.test(md.slice(b.end)));
  if (sql.some((b) => b.want !== null) && can("sql")) {
    jobs.push(async () => {
      const db = path.join(TMP, `${page}.db`);
      for (const b of sql) {
        const r = await run("sqlite3", ["-bail", "-header", "-column", db], TMP, b.code);
        report(page, b, r);
      }
    });
  }
  for (const b of pairs) {
    if (b.want === null || b.lang === "sql" || !RUN[b.lang]) continue;
    if (can(b.lang)) jobs.push(async () => {
      const d = fs.mkdtempSync(path.join(TMP, `${page}-`));
      report(page, b, await RUN[b.lang].go(d, b.code));
      fs.rmSync(d, { recursive: true, force: true });
    });
  }
  if (missing.size) skipped.push(`${page} (needs ${[...missing].join(", ")})`);
}

function report(page, b, r) {
  counts[page] = (counts[page] || 0) + 1;
  if (!r.ok) failures.push(`${page}.md:${b.line} did not run\n${r.err || r.out}`.slice(0, 1800));
  else if (b.want !== null && tidy(r.out) !== tidy(b.want)) failures.push(`${page}.md:${b.line} printed something else\n--- page\n${tidy(b.want)}\n--- real\n${tidy(r.out)}`);
}

// A few at a time: compilers are heavy, and this may run on a small computer.
const lanes = Math.max(1, Math.min(4, Math.floor(os.cpus().length / 2)));
await Promise.all(Array.from({ length: lanes }, async () => { while (jobs.length) await jobs.shift()(); }));

for (const f of failures) console.error(`FAIL ${f}\n`);
if (skipped.length) console.warn(`Not tested, tools missing: ${skipped.join("; ")}`);
console.log(`${Object.entries(counts).map(([k, n]) => `${k} ${n}`).join(", ") || "nothing to run"}: ${failures.length ? `${failures.length} failed` : "all as shown"}`);
process.exit(failures.length ? 1 : 0);
