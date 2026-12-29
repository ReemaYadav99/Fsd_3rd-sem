const assert = require('assert');
const { spawn } = require('child_process');
const path = require('path');

(async () => {
  const port = 3403;
  const proc = spawn('node', [path.join(__dirname, 'server.js')], {
    env: { ...process.env, PORT: String(port) },
  });
  await new Promise((r) => setTimeout(r, 400));
  try {
    const res = await fetch(`http://127.0.0.1:${port}/`);
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.headers.get('x-course'), 'FSD-Workshop-I-25VA351');
    const body = await res.text();
    assert.strictEqual(body, 'Hello World');
    console.log('PASS: Exp-03 HTTP server verified!');
  } finally {
    proc.kill();
  }
})();
