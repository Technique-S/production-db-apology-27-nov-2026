import { APOLOGY } from './apology.ts';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Gate: 1..200 code points of UTF-8 text on one line, not only whitespace.
// Writes the apology to $MAKEFUN_OUTPUT_DIR/entry.txt, then reads it back to prove the bytes landed.
function validate(text: string): void {
  const n = [...text].length; // count code points, not UTF-16 units
  if (n < 1 || n > 200) throw new Error(`apology length ${n} outside 1..200`);
  if (!text.trim()) throw new Error('apology is blank');
  if (text.startsWith(' ') || text.endsWith(' ')) throw new Error('leading or trailing space');
  if (/[\r\n\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(text)) throw new Error('control character or line break');
}

function main(): void {
  validate(APOLOGY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, 'entry.txt');
  writeFileSync(dest, APOLOGY, 'utf8');
  if (readFileSync(dest, 'utf8') !== APOLOGY) throw new Error('entry.txt did not read back unchanged');
  console.log(`wrote ${dest} (${[...APOLOGY].length} code points)`);
}

main();
