// gradebook.test.ts: compiled by tsc to dist/gradebook.test.js, then run with node --test.
import test from "node:test";
import assert from "node:assert/strict";
import { grade, parseStudent, groupBy, Registry, summarise, type Student } from "./gradebook.js";

const asha: Student = { id: 1, name: "Asha", marks: 88 };
const ravi: Student = { id: 2, name: "Ravi", marks: 74 };
const meera: Student = { id: 3, name: "Meera", marks: 95 };

test("grade boundaries", () => {
  assert.equal(grade(90), "O");
  assert.equal(grade(89), "A");
  assert.equal(grade(40), "D");
  assert.equal(grade(39), "F");
});

test("parseStudent accepts good input and trims the name", () => {
  const r = parseStudent(JSON.parse('{"id": 7, "name": "  Kiran ", "marks": 58}'));
  assert.ok(r.ok);
  // inside this block TypeScript knows r is the { ok: true; value: Student } half
  if (r.ok) assert.equal(r.value.name, "Kiran");
});

test("parseStudent rejects bad input with a reason", () => {
  const cases: [unknown, string][] = [
    [null, "not an object"],
    [{ id: 1.5, name: "x", marks: 1 }, "id must be an integer"],
    [{ id: 1, name: "", marks: 1 }, "name must be a non-empty string"],
    [{ id: 1, name: "x", marks: 101 }, "marks must be 0 to 100"],
    [{ id: 1, name: "x", marks: 1, email: 5 }, "email must be a string"],
  ];
  for (const [input, error] of cases) {
    const r = parseStudent(input);
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.error, error);
  }
});

test("groupBy is generic", () => {
  const byLength = groupBy(["go", "rust", "js", "java"], (w) => (w.length > 2 ? "long" : "short"));
  assert.deepEqual(byLength, { short: ["go", "js"], long: ["rust", "java"] });
});

test("Registry stores by id and refuses duplicates", () => {
  const reg = new Registry<Student>();
  reg.add(asha);
  reg.add(ravi);
  assert.equal(reg.size, 2);
  assert.equal(reg.get(2)?.name, "Ravi");
  assert.equal(reg.get(99), undefined);
  assert.throws(() => reg.add(asha), /duplicate id 1/);
});

test("summarise", () => {
  const s = summarise([asha, ravi, meera]);
  assert.equal(s.count, 3);
  assert.equal(s.average, 85.67);
  assert.equal(s.top?.name, "Meera");
  assert.deepEqual(s.byGrade, { A: ["Asha"], B: ["Ravi"], O: ["Meera"] });
  assert.deepEqual(summarise([]), { count: 0, average: 0, top: null, byGrade: {} });
});
