// 04_event_loop.js: predict the order before you run it!
// Run: node 04_event_loop.js

console.log("1 sync: start");

setTimeout(() => console.log("6 macrotask: setTimeout 0"), 0);

setImmediate(() => console.log("7 macrotask: setImmediate (Node only)"));

Promise.resolve().then(() => console.log("4 microtask: promise.then"));

queueMicrotask(() => console.log("5 microtask: queueMicrotask"));

process.nextTick(() => console.log("3 nextTick (Node runs these before promises)"));

console.log("2 sync: end");

// Part 2, a moment later: a blocking loop freezes everything, timers included
setTimeout(() => {
  const t0 = Date.now();
  setTimeout(() => console.log(`9 a 10 ms timer actually fired after ${Date.now() - t0} ms`), 10);
  console.log("8 busy for 200 ms...");
  while (Date.now() - t0 < 200) {
    /* the event loop cannot run anything else while this loop spins */
  }
}, 50);
