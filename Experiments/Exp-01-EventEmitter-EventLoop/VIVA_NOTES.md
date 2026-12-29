# Viva Notes — Experiment 1

1. **What is `EventEmitter`?** A core class in Node.js `events` module implementing the Observer pattern via `.on()`, `.once()`, and `.emit()`.
2. **Difference between `.on()` and `.once()`?** `.on()` fires on every emission; `.once()` fires only on the first emission and auto-unsubscribes.
3. **Why does `process.nextTick()` run before `Promise.then()`?** Node drains the `nextTick` queue immediately after the current operation, before the Promise microtask queue.
4. **Inside an I/O callback, which runs first: `setTimeout(fn, 0)` or `setImmediate(fn)`?** `setImmediate()` always runs first because the Event Loop moves from **Poll → Check** before looping back to **Timers**.
