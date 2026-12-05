// Bitcoin Price Tomorrow: One Number, One Reason.
// Writes the single price call + one sentence of reasoning to /output/entry.txt.
// Deterministic: same text on every run. No network, no deletes, no relative
// writes outside a guarded fallback. Run: node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT =
  '$44,850 — the $41,334 liquidation low holds, forced sellers are exhausted, and short-covering lifts BTC back toward the $45,000 round number.';

// Gate guard: the sealed scorer only accepts 1–280 UTF-8 characters.
// Fail loudly here rather than shipping an invalid entry.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(
    `entry text is ${ENTRY_TEXT.length} characters, outside the 1–280 gate`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY_TEXT + '\n', {
  encoding: 'utf8',
});
