// 01_basics.js: values, types, let/const, functions and arrow functions
// Run: node 01_basics.js

// The 7 primitive types plus objects. typeof tells you which one you have.
const examples = [42, 3.14, "Bangalore", true, undefined, null, 10n, Symbol("id"), {}, [], function () {}];
for (const v of examples) {
  console.log(String(v).padEnd(12), typeof v);
}

// let can be reassigned, const cannot. Both are block scoped.
let count = 1;
count = count + 1;
const city = "Bangalore";
// city = "Mysuru";   // TypeError: Assignment to constant variable.
console.log("count:", count, "city:", city);

// == converts types before comparing, === does not. Always use ===.
console.log('5 == "5" ->', 5 == "5");
console.log('5 === "5" ->', 5 === "5");
console.log("0.1 + 0.2 =", 0.1 + 0.2); // every number is a 64-bit float

// Template literals
const name = "Sham";
console.log(`Hello, ${name}! 2 + 3 = ${2 + 3}`);

// Three ways to write a function
function add(a, b) {
  return a + b;
}
const multiply = function (a, b) {
  return a * b;
};
const square = (x) => x * x; // arrow function, implicit return
console.log(add(2, 3), multiply(4, 5), square(9));

// Default parameters and rest parameters
function greet(person = "friend", ...extras) {
  return `Hi ${person}` + (extras.length ? ` and ${extras.join(", ")}` : "");
}
console.log(greet());
console.log(greet("Asha", "Ravi", "Meera"));

// Truthy and falsy: these six are falsy, everything else is truthy
for (const v of [0, "", null, undefined, NaN, false]) {
  if (!v) console.log("falsy:", v);
}

// ?? gives a fallback only for null/undefined; || falls back for any falsy value
const marks = 0;
console.log("marks || 50 =", marks || 50, "| marks ?? 50 =", marks ?? 50);
