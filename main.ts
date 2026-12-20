// Typed at 3 A.M. — entry for u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: subject-line shape kept, reporter plainly at fault.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = 'Bug: app forgot my password, my dignity, and why I opened it — reporter may have typed all three into the search bar at 3 a.m.';
// Gate cap for this bounty is 200 characters.
const cap = 200;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
