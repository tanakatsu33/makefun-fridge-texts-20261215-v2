import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const setup = "It's 3am. You've opened me 4 times since midnight and taken nothing";
const kicker = ' — either commit to the leftover lasagna or stop window-shopping me like a dating app.';
const entry = setup + kicker;

if (!entry.trim()) throw new Error('Entry must not be blank');
if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(entry)) throw new Error('Entry must be a single line');
if ([...entry].length > 160) throw new Error('Entry must be at most 160 characters');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
// Preserve the exact message bytes: UTF-8, with no trailing newline.
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
