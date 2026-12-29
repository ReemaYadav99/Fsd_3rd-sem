const assert = require('assert');
const { execFileSync } = require('child_process');
const path = require('path');

const emitterOut = execFileSync('node', [path.join(__dirname, '01_custom_event_emitter.js')], { encoding: 'utf8' });
assert(emitterOut.includes('Hello, Roshani!'), 'greet event should fire for Roshani');
assert(emitterOut.includes('[ONCE] First greeting recorded'), 'once listener should fire once');
assert(emitterOut.includes('Goodbye, Roshani!'), 'exit event should fire');

const domOut = execFileSync('node', [path.join(__dirname, '02_dom_event_simulation.js')], { encoding: 'utf8' });
assert(domOut.includes('[INPUT]'), 'input event should fire');
assert(domOut.includes('[CLICK]'), 'click event should fire');
assert(domOut.includes('Validation failed'), 'empty username validation should trigger');

const loopOut = execFileSync('node', [path.join(__dirname, '03_event_loop_visualizer.js')], { encoding: 'utf8' });
assert(loopOut.indexOf('1. [SYNC]') < loopOut.indexOf('2. [SYNC]'), 'sync order mismatch');
assert(loopOut.indexOf('2. [SYNC]') < loopOut.indexOf('3. [NEXT_TICK]'), 'nextTick should follow sync');
assert(loopOut.indexOf('3. [NEXT_TICK]') < loopOut.indexOf('4. [PROMISE]'), 'promise should follow nextTick');
assert(loopOut.indexOf('8. [I/O -> CHECK]') < loopOut.indexOf('9. [I/O -> TIMER]'), 'setImmediate should beat setTimeout inside I/O');

console.log('PASS: Exp-01 all 3 scripts verified!');
