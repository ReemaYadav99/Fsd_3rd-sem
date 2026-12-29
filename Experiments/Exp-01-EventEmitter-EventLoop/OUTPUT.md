# Expected Output — Experiment 1

## `01_custom_event_emitter.js`
```text
[HH:MM:SS] Hello, Roshani! Welcome to FSD Workshop-I.
[ONCE] First greeting recorded for Roshani.
[HH:MM:SS] Hello, Student! Welcome to FSD Workshop-I.
[HH:MM:SS] Goodbye, Roshani! Reason: Completed Experiment 1
```

## `02_dom_event_simulation.js`
```text
[INPUT] #username-input changed -> "Roshani"
[CLICK] #submit-btn clicked at <ISO-timestamp>
[SUBMIT] Form #login-form submitted successfully for user "Roshani".
[INPUT] #username-input changed -> "   "
[CLICK] #submit-btn clicked at <ISO-timestamp>
[SUBMIT] Validation failed on #login-form: username is required.
```

## `03_event_loop_visualizer.js`
```text
1. [SYNC] Script start
2. [SYNC] Script end
3. [NEXT_TICK] process.nextTick() callback
4. [PROMISE] Promise.resolve().then() microtask
5. [TIMER] setTimeout(0ms) callback
6. [CHECK] setImmediate() callback
--- Inside I/O (fs.readFile) callback ---
7. [I/O -> NEXT_TICK] process.nextTick() inside I/O
8. [I/O -> CHECK] setImmediate() inside I/O (runs before timer)
9. [I/O -> TIMER] setTimeout(0ms) inside I/O
```
