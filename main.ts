// Funniest One-Line Alarm Clock Review
// make.fun one-line entry (Node 22, standard library only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'One star: it wakes me up every morning like it has a personal ' +
  'grudge and a tiny, relentless drum.';

// Guard the one-line cap so a future edit cannot invalidate the entry.
if (entry.length > 160) throw new Error(`entry too long: ${entry.length}`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
