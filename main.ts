import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'Can’t make the meeting. I’m stuck in the lift with the repairman. He just asked me if the help button works.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
