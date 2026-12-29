// 02_objects_arrays.js: objects, arrays, map/filter/reduce, destructuring
// Run: node 02_objects_arrays.js

const student = { name: "Asha", marks: 88, skills: ["Python", "SQL"] };
console.log(student.name, student["marks"]);
student.city = "Bangalore"; // add a property
delete student.skills; // remove one
console.log(student);

// Destructuring and the spread operator
const { name, marks } = student;
console.log(name, marks);
const updated = { ...student, marks: 91 }; // copy with one change
console.log(updated, "original still", student.marks);

const students = [
  { name: "Asha", marks: 88 },
  { name: "Ravi", marks: 74 },
  { name: "Meera", marks: 95 },
  { name: "Kiran", marks: 58 },
];

// map: transform each item, same length out
const names = students.map((s) => s.name);
// filter: keep the items where the function returns true
const passed = students.filter((s) => s.marks >= 60);
// reduce: fold the array into one value
const total = students.reduce((sum, s) => sum + s.marks, 0);
// find, some, every
const topper = students.find((s) => s.marks > 90);

console.log("names:", names);
console.log("passed:", passed.map((s) => s.name));
console.log("average:", total / students.length);
console.log("topper:", topper.name);
console.log("anyone failed?", students.some((s) => s.marks < 60));

// sort changes the array in place, so copy first. Compare numbers with a - b.
const ranked = [...students].sort((a, b) => b.marks - a.marks);
console.log("ranked:", ranked.map((s) => `${s.name}(${s.marks})`).join(" "));

// Chaining: names of students above average, upper case
const avg = total / students.length;
console.log(
  students
    .filter((s) => s.marks > avg)
    .map((s) => s.name.toUpperCase())
);

// Objects are passed by reference
const a = { x: 1 };
const b = a;
b.x = 99;
console.log("a.x is now", a.x);

// JSON is how JS objects travel over the network
const text = JSON.stringify(students[0]);
console.log("JSON:", text, "-> back:", JSON.parse(text).name);
