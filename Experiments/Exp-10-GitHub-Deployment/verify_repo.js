/**
 * Verifies repository hygiene for Experiment 10:
 * Ensures .gitignore and README.md exist and no .env file is tracked by Git.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..', '..');

const checks = [
  ['.gitignore exists', fs.existsSync(path.join(root, '.gitignore'))],
  ['README.md exists', fs.existsSync(path.join(root, 'README.md'))],
];

const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split(/\r?\n/);
const leakedEnv = tracked.filter((f) => /(^|\/)\.env$/.test(f));
const leakedModules = tracked.filter((f) => f.includes('node_modules/'));

checks.push(['No .env tracked', leakedEnv.length === 0]);
checks.push(['No node_modules tracked', leakedModules.length === 0]);

let failed = false;
for (const [label, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${label}`);
  if (!ok) failed = true;
}

process.exitCode = failed ? 1 : 0;
