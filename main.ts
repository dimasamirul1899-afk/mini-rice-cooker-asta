import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I've cooked for every date you've brought home. Funny how my two-cup setting still counts as optimism.";
if (entry.length < 1 || entry.length > 140 || /[\r\n]/.test(entry)) {
  throw new Error('Entry must be one line of 1–140 characters.');
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
