/**
 * Experiment 1 - Part 2: Simulate DOM-like Event Handling in Node.js
 * Uses Node's built-in EventEmitter to mimic browser DOM events
 * such as click, input, submit, and keydown.
 */
const EventEmitter = require('events');

class DOMElement extends EventEmitter {
  constructor(tag, id) {
    super();
    this.tag = tag;
    this.id = id;
    this.value = '';
  }

  addEventListener(eventName, handler) {
    this.on(eventName, handler);
  }

  dispatchEvent(eventName, detail = {}) {
    const event = {
      type: eventName,
      target: { tag: this.tag, id: this.id, value: this.value },
      detail,
      timestamp: new Date().toISOString(),
    };
    this.emit(eventName, event);
  }
}

const nameInput = new DOMElement('input', 'username-input');
const submitButton = new DOMElement('button', 'submit-btn');
const form = new DOMElement('form', 'login-form');

nameInput.addEventListener('input', (e) => {
  console.log(`[INPUT] #${e.target.id} changed -> "${e.target.value}"`);
});

submitButton.addEventListener('click', (e) => {
  console.log(`[CLICK] #${e.target.id} clicked at ${e.timestamp}`);
  form.dispatchEvent('submit', { username: nameInput.value });
});

form.addEventListener('submit', (e) => {
  if (!e.detail.username.trim()) {
    console.log(`[SUBMIT] Validation failed on #${e.target.id}: username is required.`);
    return;
  }
  console.log(`[SUBMIT] Form #${e.target.id} submitted successfully for user "${e.detail.username}".`);
});

// Simulate user interactions
nameInput.value = 'Roshani';
nameInput.dispatchEvent('input');
submitButton.dispatchEvent('click');

// Simulate empty validation
nameInput.value = '   ';
nameInput.dispatchEvent('input');
submitButton.dispatchEvent('click');
