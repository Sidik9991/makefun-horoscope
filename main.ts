// Funniest One-Line Programmer Horoscope — entry writer.
//
// The whole entry is one line: a star-sign forecast that lands on a
// standup ritual every developer recognises. The program's only job is
// to put that line, byte for byte, where the sealed scorer reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Venus enters your standup: you will say 'no blockers' while blocked on the same ticket since Tuesday.";

// The sealed gate accepts 1-159 characters. Our line is written to fit
// (101 chars), but the guard below keeps the program valid even if the
// line is ever reworded: it trims to the gate limit instead of failing,
// because a valid short line always beats a rejected one.
const MAX_CHARS = 159;
const line = ENTRY.length > MAX_CHARS ? ENTRY.slice(0, MAX_CHARS) : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
