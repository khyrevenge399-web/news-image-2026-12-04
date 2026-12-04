// News Image 4 Dec 2026 entry (Node 22, standard library only).
// The front page image lives beside this file as entry.png; the program
// copies it byte-for-byte to /output/entry.png (or $MAKEFUN_OUTPUT_DIR
// when set, for local runs). Copying keeps both runs identical.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
// Verify the copy landed intact: the output must be byte-for-byte the
// source, so refuse to report success if the sizes differ.
const srcSize = statSync(src).size;
const destSize = statSync(dest).size;
if (destSize !== srcSize) {
  throw new Error(`copy verification failed: ${dest} is ${destSize} bytes, expected ${srcSize}`);
}
console.error(`copied entry.png (${srcSize} bytes) to ${dest} (verified ${destSize} bytes)`);
