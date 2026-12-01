import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Can't make the 10am. I waved back at someone who wasn't waving at me, panicked, and got in their car. We're almost at the airport.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
