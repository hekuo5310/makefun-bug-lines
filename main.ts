// Typed at 3 A.M. — self-incriminating bug-report subject line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Subject-line shape: the bug first, then the reporter's confession
// that all three missing things were typed into search at 3 a.m.
const entry =
  'Bug: app forgot my password, my dignity, and why I opened it — ' +
  'reporter may have typed all three into the search bar at 3 a.m.';

// Draft notes: the line is written as a ticket subject, so it opens
// with the bug label and keeps the confession in the same breath.
// Password, dignity and purpose escalate from practical to personal,
// and the 3 a.m. search bar explains how all three went missing
// without needing a second sentence.
// Gate cap for this bounty: 200 characters.
const cap = 200;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
