// Saving It For The Map — entry for u-kiencx-phone-at-1-the-funniest-excuse-a2e7f02a.
// One percent left, and zero regrets about the cat-photo marathon.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I'm at 1% because I spent the other 99% showing you the same photo of your cat, and honestly, I'd do it again.";

// Check the one-line limit first, so a bad edit fails loudly.
const cap = 140;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
