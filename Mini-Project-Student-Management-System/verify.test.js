const assert = require('assert');
const { spawn } = require('child_process');
const path = require('path');

async function wait(port) {
  for (let i = 0; i < 40; i++) {
    try { await fetch(`http://127.0.0.1:${port}/api/health`); return; } catch { await new Promise((r) => setTimeout(r, 200)); }
  }
  throw new Error('SMS server did not start');
}

(async () => {
  const port = 5555;
  const proc = spawn('node', [path.join(__dirname, 'server.js')], {
    cwd: __dirname,
    env: { ...process.env, PORT: String(port), MONGO_URI: '' },
  });
  try {
    await wait(port);
    const base = `http://127.0.0.1:${port}`;

    // Health & stats
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.strictEqual(health.status, 'ok');

    const stats = await (await fetch(`${base}/api/students/stats`)).json();
    assert(stats.byCourse && stats.byStatus, 'stats breakdown missing');

    // Sorting & pagination
    const listRes = await (await fetch(`${base}/api/students?sortBy=name&order=asc&page=1&limit=2`)).json();
    assert.strictEqual(listRes.data.length, 2);
    assert(listRes.pagination && listRes.pagination.totalPages >= 1);

    // Single GET
    const firstId = listRes.data[0]._id;
    const single = await fetch(`${base}/api/students/${firstId}`);
    assert.strictEqual(single.status, 200);

    // Create / Duplicate / Update / Delete
    const createRes = await fetch(`${base}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rollNo: '25CS888', name: 'Test Automated', email: 'auto888@campus.edu',
        course: 'B.Tech CSE', year: 2, age: 20, status: 'Active',
      }),
    });
    assert.strictEqual(createRes.status, 201);
    const createdId = (await createRes.json()).data._id;

    const dupRes = await fetch(`${base}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rollNo: '25CS887', name: 'Dup Auto', email: 'auto888@campus.edu',
        course: 'B.Tech CSE', year: 2, age: 20, status: 'Active',
      }),
    });
    assert.strictEqual(dupRes.status, 400);

    const updRes = await fetch(`${base}/api/students/${createdId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Graduated' }),
    });
    assert.strictEqual(updRes.status, 200);

    const delRes = await fetch(`${base}/api/students/${createdId}`, { method: 'DELETE' });
    assert.strictEqual(delRes.status, 200);

    // Unknown API route returns JSON 404
    const nfRes = await fetch(`${base}/api/does-not-exist`);
    assert.strictEqual(nfRes.status, 404);

    console.log('PASS: CampusFlow SMS full E2E API test suite passed!');
  } finally {
    proc.kill();
  }
})();
