# Experiment 1: EventEmitter, DOM-like Events & Event Loop

## Objective
1. Create a custom `EventEmitter` that triggers `"greet"` and `"exit"` events.
2. Simulate DOM-like event handling in Node.js using the built-in `events` module.
3. Visualize the Node.js event loop using `setTimeout`, `setImmediate`, and `process.nextTick`.

## How to Run
```bash
node 01_custom_event_emitter.js
node 02_dom_event_simulation.js
node 03_event_loop_visualizer.js
```

## Key Concepts
- `events.EventEmitter` with `.on()`, `.once()`, and `.emit()`.
- Event loop execution priority: **Sync Stack → `process.nextTick` → Promises → Timers (`setTimeout`) → Check (`setImmediate`)**.
- Inside an I/O callback, `setImmediate` deterministically executes before `setTimeout(..., 0)`.
