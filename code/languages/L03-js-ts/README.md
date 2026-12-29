# Code for Language 3: JavaScript and TypeScript

Needs Node.js 20 or newer (tested with Node 22.24 and TypeScript 6.0.3). No `npm install` is needed for anything here.

## Concept files (run from this folder)

| File | Run | What it shows |
|---|---|---|
| `01_basics.js` | `node 01_basics.js` | types, `typeof`, `let`/`const`, `==` vs `===`, functions, arrow functions, truthy/falsy, `??` |
| `02_objects_arrays.js` | `node 02_objects_arrays.js` | objects, destructuring, spread, `map`/`filter`/`reduce`/`find`/`sort`, JSON |
| `03_closures_classes.js` | `node 03_closures_classes.js` | closures, prototypes, classes, private `#fields`, `extends` |
| `04_event_loop.js` | `node 04_event_loop.js` | the order of sync code, `nextTick`, microtasks, timers; how a busy loop blocks timers |
| `05_async.js` | `node 05_async.js` | callbacks, promises, `async`/`await`, `Promise.all`, file reading with `fs` |
| `06_modules/main.mjs` | `node 06_modules/main.mjs` | ES modules: `export`, `export default`, `import` |
| `07_http_server.js` | `node 07_http_server.js` | a web server with `node:http`; it calls itself on 127.0.0.1 and stops. Add `--serve` to keep it on port 3000 |
| `08_dom/index.html` | open in a browser | the DOM: `querySelector`, `createElement`, events |

Note for `04_event_loop.js`: lines 6 and 7 (`setTimeout 0` and `setImmediate`) can swap places from run to run when started from the main script. That is a known Node detail, not a bug.

## Build along 1: `cli/` text statistics tool

```bash
node cli/textstats.js cli/sample.txt --top 4 --skip-common
echo "to be or not to be" | node cli/textstats.js --top 2
node cli/textstats.js cli/sample.txt --json
node --test cli/textstats.test.js
```

## Build along 2: `ts/` typed grade book module

```bash
cd ts
tsc                                  # compiles src/*.ts to dist/*.js using tsconfig.json
node --test dist/*.test.js           # runs the compiled tests
rm -rf dist                          # clean up
```

`ts/types/node-test.d.ts` is a hand-written declaration file with just enough types for `node:test` and `node:assert/strict`, so no download is needed. In a real project run `npm install --save-dev @types/node`, set `"types": ["node"]` in `tsconfig.json` and delete the `types/` folder.

## What was tested here

- Every concept file ran under Node 22.24 with the outputs shown in the lesson. `08_dom/app.js` was syntax-checked with `node --check` only, because there is no browser in the test machine.
- `node --test cli/textstats.test.js`: 8 of 8 tests pass, including two that run the real CLI as a child process.
- `tsc` with `strict` and `noUncheckedIndexedAccess`: no errors. `node --test dist/*.test.js`: 6 of 6 pass.
- The same TypeScript tests also compiled and passed against the real `@types/node` package (installed in a temporary folder, not here).
