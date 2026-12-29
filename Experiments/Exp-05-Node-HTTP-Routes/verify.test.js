const assert = require('assert');
const { spawn } = require('child_process');
const path = require('path');

(async () => {
  const port = 3405;
  const proc = spawn('node', [path.join(__dirname, 'server.js')], {
    env: { ...process.env, PORT: String(port) },
  });
  await new Promise((r) => setTimeout(r, 400));
  try {
    const getRes = await fetch(`http://127.0.0.1:${port}/items`);
    assert.strictEqual(getRes.status, 200);

    const postRes = await fetch(`http://127.0.0.1:${port}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Verify CRUD' }),
    });
    assert.strictEqual(postRes.status, 201);
    const created = await postRes.json();

    const putRes = await fetch(`http://127.0.0.1:${port}/items/${created.data.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: true }),
    });
    assert.strictEqual(putRes.status, 200);

    const delRes = await fetch(`http://127.0.0.1:${port}/items/${created.data.id}`, { method: 'DELETE' });
    assert.strictEqual(delRes.status, 200);

    console.log('PASS: Exp-05 CRUD routes verified!');
  } finally {
    proc.kill();
  }
})();
