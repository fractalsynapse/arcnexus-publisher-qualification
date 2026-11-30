import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const counter = readFileSync('counter.txt', 'utf8').trim();
assert.match(counter, /^[0-9]+$/, 'The fixture counter must be a nonnegative integer');
if (existsSync('requirement.txt')) {
  assert(BigInt(counter) > 1n, 'The fixture requirement needs a counter greater than one');
}
if (existsSync('contributor-proof.txt')) {
  assert(readFileSync('contributor-proof.txt', 'utf8').trim(), 'The contributor marker must be nonempty');
}
console.log('Synthetic staging checks passed');
