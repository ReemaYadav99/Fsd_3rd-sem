const assert = require('assert');
const { execFileSync } = require('child_process');
const path = require('path');

const out = execFileSync('node', [path.join(__dirname, 'fs_crud.js')], { encoding: 'utf8' });
assert(out.includes('[CREATE]'), 'CREATE missing');
assert(out.includes('[READ]'), 'READ missing');
assert(out.includes('[UPDATE]'), 'UPDATE missing');
assert(out.includes('[RENAME]'), 'RENAME missing');
assert(out.includes('[DELETE]'), 'DELETE missing');
assert(out.includes('All fs CRUD operations completed successfully!'), 'final message missing');

const cbOut = execFileSync('node', [path.join(__dirname, 'fs_crud_callback.js')], { encoding: 'utf8' });
assert(cbOut.includes('[DELETE] File removed.'), 'callback CRUD did not complete');

console.log('PASS: Exp-02 async and callback CRUD verified!');
