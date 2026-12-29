// grades.mjs: an ES module. Only what you export is visible outside.
export const PASS_MARK = 40;

export function grade(marks) {
  if (marks >= 90) return "O";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= PASS_MARK) return "D";
  return "F";
}

export default function average(list) {
  return list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0;
}
