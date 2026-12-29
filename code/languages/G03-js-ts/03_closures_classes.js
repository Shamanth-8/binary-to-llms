// 03_closures_classes.js: closures, prototypes and classes
// Run: node 03_closures_classes.js

// A closure: the inner function remembers variables from where it was made
function makeCounter() {
  let count = 0; // private: nothing outside can touch it
  return () => {
    count += 1;
    return count;
  };
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1(), c1(), c1(), "| c2:", c2());

// Closures in loops: let makes a fresh variable each time round
const fns = [];
for (let i = 0; i < 3; i++) fns.push(() => i);
console.log("let in loop:", fns.map((f) => f()));

// Prototypes: every object has a hidden link to another object
const animal = {
  speak() {
    return `${this.name} makes a sound`;
  },
};
const dog = Object.create(animal); // dog's prototype is animal
dog.name = "Bruno";
console.log(dog.speak()); // found on the prototype, not on dog
console.log("own property speak?", Object.hasOwn(dog, "speak"));
console.log("prototype is animal?", Object.getPrototypeOf(dog) === animal);

// Classes (ES2015) are nicer syntax over the same prototype system
class Account {
  #balance = 0; // # makes a truly private field

  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    if (amount <= 0) throw new Error("amount must be positive");
    this.#balance += amount;
    return this;
  }
  get balance() {
    return this.#balance;
  }
  toString() {
    return `${this.owner}: Rs ${this.#balance}`;
  }
}

class SavingsAccount extends Account {
  constructor(owner, rate) {
    super(owner);
    this.rate = rate;
  }
  addInterest() {
    return this.deposit(this.balance * this.rate);
  }
}

const acc = new SavingsAccount("Sham", 0.05);
acc.deposit(1000).addInterest();
console.log(String(acc));
console.log("typeof Account:", typeof Account); // classes are functions underneath
console.log(
  "method lives on prototype:",
  Object.getPrototypeOf(acc) === SavingsAccount.prototype
);
try {
  acc.deposit(-5);
} catch (err) {
  console.log("caught:", err.message);
}
