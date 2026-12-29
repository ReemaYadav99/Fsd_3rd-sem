/**
 * Experiment 1 - Part 3: Visualize the Node.js Event Loop
 * Demonstrates execution order across:
 *   1. Synchronous Call Stack
 *   2. process.nextTick queue (highest priority microtask)
 *   3. Promise microtask queue
 *   4. setTimeout (Timers phase)
 *   5. setImmediate (Check phase)
 */
const fs = require('fs');

console.log('1. [SYNC] Script start');

setTimeout(() => {
  console.log('5. [TIMER] setTimeout(0ms) callback');
}, 0);

setImmediate(() => {
  console.log('6. [CHECK] setImmediate() callback');
});

Promise.resolve().then(() => {
  console.log('4. [PROMISE] Promise.resolve().then() microtask');
});

process.nextTick(() => {
  console.log('3. [NEXT_TICK] process.nextTick() callback');
});

// Inside an I/O cycle, setImmediate ALWAYS runs before setTimeout(0)
fs.readFile(__filename, () => {
  console.log('--- Inside I/O (fs.readFile) callback ---');
  setTimeout(() => {
    console.log('9. [I/O -> TIMER] setTimeout(0ms) inside I/O');
  }, 0);
  setImmediate(() => {
    console.log('8. [I/O -> CHECK] setImmediate() inside I/O (runs before timer)');
  });
  process.nextTick(() => {
    console.log('7. [I/O -> NEXT_TICK] process.nextTick() inside I/O');
  });
});

console.log('2. [SYNC] Script end');
