// Late Again: The One-Line Excuse-Off — make.fun program/v1 entry (Node 22, standard library only).
// Writes one line — a one-line excuse for being late —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = 'My alarm clock filed for overtime, my bus took the scenic route, and my shoes staged a protest — I arrived fashionably late.';

// The gate accepts 1-140 characters and exactly one sentence;
// fail loudly instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
