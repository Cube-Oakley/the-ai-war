#!/usr/bin/env node
// Checks data/congress/bill-stance.json against the bills it claims to describe:
// the id is a real AI measure, the leaning is one of the four, the score sits on
// the access axis, and the quote really appears in that bill's text — so a
// graded bill cannot drift away from the file it was read from.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const stance = JSON.parse(await readFile(path.join(root, 'data/congress/bill-stance.json'), 'utf8'));
const bills = new Map((await readFile(path.join(root, 'data/congress/ai-bills.tsv'), 'utf8')).trim().split('\n').slice(1)
  .map((l) => { const [id, , , , title] = l.split('\t'); return [id, title]; }));

const dir = path.join(root, 'bulk-data/bills-text');
let files = [];
try { files = await readdir(dir); } catch {}
const norm = (s) => s.toLowerCase().replace(/[‘’“”]/g, "'").replace(/\s+/g, ' ').replace(/['"–—]/g, '-').trim();

const problems = [];
let checked = 0;
for (const [id, entry] of Object.entries(stance.bills)) {
  if (!bills.has(id)) problems.push(`${id}: not an AI measure in ai-bills.tsv`);
  if (!['closed', 'open', 'mixed', 'none'].includes(entry.leaning)) problems.push(`${id}: bad leaning "${entry.leaning}"`);
  if (!Number.isInteger(entry.score) || entry.score < -100 || entry.score > 100) problems.push(`${id}: score ${entry.score}`);
  if (entry.leaning === 'closed' && entry.score >= 0) problems.push(`${id}: closed but score ${entry.score}`);
  if (entry.leaning === 'open' && entry.score <= 0) problems.push(`${id}: open but score ${entry.score}`);
  if (!entry.why) problems.push(`${id}: no reason given`);
  if (entry.quote) {
    // A numeric prefix is ambiguous (e.g. S14 and S146). Require the
    // version suffix to start immediately after this measure's number.
    const prefix = `BILLS-119${id.toLowerCase()}`;
    const matches = files.filter(f => f.startsWith(prefix) && /^[a-z]/.test(f.slice(prefix.length)));
    if (!matches.length) { problems.push(`${id}: no text on disk to check the quote against`); continue; }
    let found = false;
    for (const f of matches) {
      if (norm(await readFile(path.join(dir, f), 'utf8').then((s) => s.replace(/<[^>]+>/g, ' '))).includes(norm(entry.quote))) { found = true; break; }
    }
    if (!found) problems.push(`${id}: quote not found in the bill text — "${entry.quote.slice(0, 60)}…"`);
    checked += 1;
  }
}
console.log(`${Object.keys(stance.bills).length} graded bills · ${checked} quotes checked against the text files`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('stance ok');
