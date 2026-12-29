// gradebook.ts: a small typed module. Compile with `npx tsc` (or `tsc`).

/** A union of string literals: only these six values are allowed. */
export type Grade = "O" | "A" | "B" | "C" | "D" | "F";

/** An interface describes the shape of an object. */
export interface Student {
  readonly id: number;
  name: string;
  marks: number;
  email?: string; // optional property
}

/** A discriminated union: check `ok` and TypeScript knows which half you have. */
export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function grade(marks: number): Grade {
  if (marks >= 90) return "O";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= 40) return "D";
  return "F";
}

/**
 * Turn untrusted input (for example parsed JSON) into a Student.
 * `unknown` forces us to check before we use it. Each check narrows the type.
 */
export function parseStudent(input: unknown): Result<Student> {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "not an object" };
  }
  const obj = input as Record<string, unknown>;
  const { id, name, marks, email } = obj;
  if (typeof id !== "number" || !Number.isInteger(id)) return { ok: false, error: "id must be an integer" };
  if (typeof name !== "string" || name.trim() === "") return { ok: false, error: "name must be a non-empty string" };
  if (typeof marks !== "number" || marks < 0 || marks > 100) return { ok: false, error: "marks must be 0 to 100" };
  if (email !== undefined && typeof email !== "string") return { ok: false, error: "email must be a string" };
  const student: Student = { id, name: name.trim(), marks };
  if (email !== undefined) student.email = email;
  return { ok: true, value: student };
}

/** A generic function: works for any item type T and any key type K. */
export function groupBy<T, K extends string>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of items) {
    const key = keyOf(item);
    (groups[key] ??= []).push(item);
  }
  return groups;
}

/** A generic class that keeps items in insertion order and looks them up by id. */
export class Registry<T extends { readonly id: number }> {
  private items = new Map<number, T>();

  add(item: T): void {
    if (this.items.has(item.id)) throw new Error(`duplicate id ${item.id}`);
    this.items.set(item.id, item);
  }
  get(id: number): T | undefined {
    return this.items.get(id);
  }
  all(): T[] {
    return [...this.items.values()];
  }
  get size(): number {
    return this.items.size;
  }
}

export interface Summary {
  count: number;
  average: number;
  top: Student | null;
  byGrade: Partial<Record<Grade, string[]>>;
}

export function summarise(students: readonly Student[]): Summary {
  if (students.length === 0) return { count: 0, average: 0, top: null, byGrade: {} };
  const total = students.reduce((sum, s) => sum + s.marks, 0);
  const top = students.reduce((best, s) => (s.marks > best.marks ? s : best));
  const groups = groupBy(students, (s) => grade(s.marks));
  const byGrade: Partial<Record<Grade, string[]>> = {};
  for (const [g, list] of Object.entries(groups) as [Grade, Student[]][]) {
    byGrade[g] = list.map((s) => s.name);
  }
  return { count: students.length, average: Math.round((total / students.length) * 100) / 100, top, byGrade };
}
