import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = `Can't make the 3pm. I put "fluent Portuguese" on my CV in 2014 and the Lisbon office just walked in. I'm in the ceiling. Say I died.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
