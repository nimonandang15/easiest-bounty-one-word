// Entry for make.fun's "The Easiest Bounty in the World" (Node 22,
// standard library only). The entry is exactly one word, and the whole
// contest is choosing that one word well. This program writes it to
// /output/entry.txt, where the gate and the judge read it.
//
// The word: "cleave" — a word that means its own opposite. To cleave is to
// split apart, and to cleave is to hold fast. One word, two directions: a
// cut and an embrace in the same breath. It needs no explanation, it is not
// a word anyone reaches for first, and it carries a whole story — every
// cleaving is both a leaving and a staying.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const WORD = 'cleave';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, and the entry must be exactly one word. Refuse
// loudly here if the word ever stops meeting it.
if (
  WORD.length < 1 ||
  WORD.length > 280 ||
  WORD.trim().length === 0 ||
  /\s/.test(WORD) ||
  /[^A-Za-z]/.test(WORD)
) {
  console.error('entry word fails the gate (one plain word, 1-280 chars)');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), `${WORD}\n`, 'utf8');
