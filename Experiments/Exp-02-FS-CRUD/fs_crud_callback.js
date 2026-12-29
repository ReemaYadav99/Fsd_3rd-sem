/**
 * Experiment 2 (Alternative): Callback-based CRUD using Node.js `fs` module
 */
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'callback_demo.txt');

fs.writeFile(file, 'Callback CREATE demo\n', 'utf8', (err) => {
  if (err) throw err;
  console.log('[CREATE] File written using callback.');

  fs.appendFile(file, 'Callback UPDATE (append)\n', 'utf8', (err) => {
    if (err) throw err;
    console.log('[UPDATE] Content appended.');

    fs.readFile(file, 'utf8', (err, data) => {
      if (err) throw err;
      console.log('[READ]\n' + data);

      fs.unlink(file, (err) => {
        if (err) throw err;
        console.log('[DELETE] File removed.');
      });
    });
  });
});
