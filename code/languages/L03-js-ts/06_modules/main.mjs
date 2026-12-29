// main.mjs: imports from grades.mjs. Run: node 06_modules/main.mjs
import average, { grade, PASS_MARK } from "./grades.mjs";

const marks = [88, 74, 95, 58, 33];
console.log("pass mark:", PASS_MARK);
console.log(marks.map((m) => `${m}:${grade(m)}`).join(" "));
console.log("average:", average(marks));
