const assert = require('assert');
const { spawn } = require('child_process');
const path = require('path');

async function wait(port) {
  for (let i = 0; i < 30; i++) {
    try { await fetch(`http://127.0.0.1:${port}/`); return; } catch { await new Promise((r) => setTimeout(r, 200)); }
  }
  throw new Error('Server did not start');
}

(async () => {
  const port = 4414;
  const proc = spawn('node', [path.join(__dirname, 'server.js')], {
    cwd: __dirname,
    env: { ...process.env, PORT: String(port) },
  });
  try {
    await wait(port);
    const gql = async (query) => (await fetch(`http://127.0.0.1:${port}/graphql`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    })).json();

    const search = await gql('{ searchTrains(source: "Delhi", destination: "Kolkata") { id availableSeats } }');
    assert.strictEqual(search.data.searchTrains.length, 2);

    const book = await gql('mutation { bookTicket(input: { trainId: "T1", passengerName: "Verify", passengerAge: 22, seatClass: AC_2 }) { pnr train { availableSeats } } }');
    const pnr = book.data.bookTicket.pnr;
    assert.strictEqual(book.data.bookTicket.train.availableSeats, 2);

    const noSeat = await gql('mutation { bookTicket(input: { trainId: "T3", passengerName: "Verify", passengerAge: 22, seatClass: SLEEPER }) { pnr } }');
    assert(noSeat.errors[0].message.includes('No seats available'));

    const cancel = await gql(`mutation { cancelTicket(pnr: "${pnr}") { status train { availableSeats } } }`);
    assert.strictEqual(cancel.data.cancelTicket.train.availableSeats, 3);

    console.log('PASS: Assignment-04 GraphQL API verified!');
  } finally {
    proc.kill();
  }
})();
