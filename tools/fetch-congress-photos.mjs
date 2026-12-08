#!/usr/bin/env node
// Downloads official member portraits once, into assets/img/congress/.
// Source: congress.gov member image endpoint (official portraits, public domain-ish).
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const dir = path.join(root, 'assets/img/congress');
await mkdir(dir, { recursive: true });
const { members } = JSON.parse(await readFile(path.join(root, 'data/congress/roster.json'), 'utf8'));
const queue = [...members];
let ok = 0, skipped = 0, failed = [];
const exists = async (p) => { try { await access(p); return true; } catch { return false; } };

async function worker() {
  while (queue.length) {
    const m = queue.shift();
    const out = path.join(dir, `${m.bioguide}.jpg`);
    if (await exists(out)) { skipped++; continue; }
    const url = `https://www.congress.gov/img/member/${m.bioguide.toLowerCase()}.jpg`;
    let done = false;
    for (let attempt = 0; attempt < 3 && !done; attempt++) {
      try {
        const res = await fetch(url, { headers: { 'User-Agent': 'TheAIWar/1.0 (static archive)' } });
        if (!res.ok) throw new Error(`${res.status} ${url}`);
        await writeFile(out, Buffer.from(await res.arrayBuffer()));
        ok++; done = true;
      } catch (e) {
        if (attempt === 2) failed.push(`${m.bioguide} ${m.name}: ${e.message}`);
        else await new Promise((r) => setTimeout(r, 2500));
      }
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log(`photos: ${ok} new, ${skipped} already present, ${failed.length} failed`);
if (failed.length) console.log(failed.join('\n'));
