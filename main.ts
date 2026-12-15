// Bathroom mirror note: one line, warmth and wit. Node 22, stdlib only.
// Five candidates drafted; killed the guessable motifs: plain "you look
// great", brush-your-teeth reminders, the missing toothpaste cap, the
// toilet-seat complaint, and bad-hair-day jokes. Kept the version with a
// named partner, a precise clock time, the mirror as a second witness,
// and a self-deprecating identity reversal in the sign-off.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry = "Priya, you look 10/10 today; I know because the mirror asked me to stop hogging it at 6:40. - the 6/10 you married";
const n = [...entry].length;
if (n < 1 || n > 140) throw new Error('gate 1-140 chars, got ' + n);
if (entry.includes('\n')) throw new Error('must be one line');
if (!entry.trim()) throw new Error('must not be blank');
if (/[^\x00-\x7F]/.test(entry)) throw new Error('entry must be plain ASCII English');
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
const file = join(dir, 'entry.txt');
writeFileSync(file, entry + '\n', 'utf8');
if (readFileSync(file, 'utf8') !== entry + '\n') throw new Error('verify failed');
console.log('wrote ' + file + ': ' + n + ' chars');
