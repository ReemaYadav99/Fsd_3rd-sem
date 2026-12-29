/**
 * Experiment 1 - Part 1: Custom EventEmitter
 * Triggers "greet" and "exit" events with data payloads.
 */
const EventEmitter = require('events');

class CustomGreeter extends EventEmitter {
  greet(name) {
    this.emit('greet', { name, timestamp: new Date().toLocaleTimeString() });
  }

  exit(name, reason = 'Session completed') {
    this.emit('exit', { name, reason, timestamp: new Date().toLocaleTimeString() });
  }
}

const greeter = new CustomGreeter();

// Register listeners
greeter.on('greet', ({ name, timestamp }) => {
  console.log(`[${timestamp}] Hello, ${name}! Welcome to FSD Workshop-I.`);
});

greeter.once('greet', ({ name }) => {
  console.log(`[ONCE] First greeting recorded for ${name}.`);
});

greeter.on('exit', ({ name, reason, timestamp }) => {
  console.log(`[${timestamp}] Goodbye, ${name}! Reason: ${reason}`);
});

// Trigger events
greeter.greet('Roshani');
greeter.greet('Student');
greeter.exit('Roshani', 'Completed Experiment 1');
