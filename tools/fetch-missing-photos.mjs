#!/usr/bin/env node
// Fill portraits the congress.gov endpoint does not have, using Wikipedia page images.
import { readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const { members } = JSON.parse(await readFile(path.join(root, 'data/congress/roster.json'), 'utf8'));
const exists = async (p) => { try { await access(p); return true; } catch { return false; } };

const queue = [];
for (const m of members) {
  if (!(await exists(path.join(root, `assets/img/congress/${m.bioguide}.jpg`)))) queue.push(m);
}
let ok = 0, failed = [];
const UA = { 'User-Agent': 'TheAIWar/1.0 (static archive; portrait fetch)' };

async function getJson(url, attempt = 0) {
  const res = await fetch(url, { headers: UA });
  if (res.status === 429 && attempt < 8) {
    await new Promise((r) => setTimeout(r, 5000 + attempt * 3000));
    return getJson(url, attempt + 1);
  }
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function worker() {
  while (queue.length) {
    const m = queue.shift();
    try {
      const title = m.wikipedia || m.name;
      const api = 'https://en.wikipedia.org/w/api.php?' + new URLSearchParams({
        action: 'query', titles: title, prop: 'pageimages', pithumbsize: '260',
        redirects: '1', format: 'json', formatversion: '2',
      });
      const json = await getJson(api);
      const page = json?.query?.pages?.[0];
      const thumb = page?.thumbnail?.source;
      if (!thumb) { failed.push(`${m.bioguide} ${m.name}: no Wikipedia thumbnail`); continue; }
      const img = await fetch(thumb, { headers: UA });
      if (!img.ok) throw new Error(`${img.status} ${thumb}`);
      await writeFile(path.join(root, `assets/img/congress/${m.bioguide}.jpg`), Buffer.from(await img.arrayBuffer()));
      ok++;
    } catch (e) {
      failed.push(`${m.bioguide} ${m.name}: ${e.message}`);
    }
  }
}

console.log(`fetching ${queue.length} missing portraits`);
await Promise.all(Array.from({ length: 2 }, worker));
console.log(`photos: ${ok} new, ${failed.length} failed`);
if (failed.length) console.log(failed.join('\n'));
