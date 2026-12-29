const assert = require('assert');
const { spawn } = require('child_process');
const path = require('path');

(async () => {
  const port = 3413;
  const proc = spawn('node', [path.join(__dirname, 'server.js')], {
    env: { ...process.env, PORT: String(port) },
  });
  await new Promise((r) => setTimeout(r, 400));
  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/`);
    assert.strictEqual(r1.status, 200);
    assert(r1.headers.get('content-type').includes('text/plain'));
    assert.strictEqual(r1.headers.get('x-assignment'), 'FSD-Assignment-03');

    const r2 = await fetch(`http://127.0.0.1:${port}/about`);
    assert.strictEqual(r2.status, 200);
    assert(r2.headers.get('content-type').includes('text/html'));

    const r3 = await fetch(`http://127.0.0.1:${port}/info`);
    assert.strictEqual(r3.status, 200);
    assert(r3.headers.get('content-type').includes('application/json'));
    const info = await r3.json();
    assert(info.server.nodeVersion);

    const r4 = await fetch(`http://127.0.0.1:${port}/invalid`);
    assert.strictEqual(r4.status, 404);

    console.log('PASS: Assignment-03 custom headers and status codes verified!');
  } finally {
    proc.kill();
  }
})();
