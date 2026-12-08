#!/usr/bin/env node
// Turns the FEC bulk committee files into the small lookup the money builds read.
// Inputs:  bulk-data/cm.txt (committee names), ccl.txt (committee -> candidate), cn.txt (candidate names)
//          data/congress/cache/itcont-openai-2026.txt    which committees the OpenAI extract touches
//          bulk-data/itpas2.txt                          which committees the PAC build touches
// Output:  data/congress/cache/fec-2026-committees.tsv
//          committee_id, committee, candidate_id, candidate
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const read = (p) => readFile(path.join(root, p), 'utf8');

const names = new Map();
for (const line of (await read('bulk-data/cm.txt')).split('\n')) {
  if (!line) continue;
  const f = line.split('|');
  names.set(f[0], f[1]);
}
const candToCmtes = new Map();
for (const line of (await read('bulk-data/ccl.txt')).split('\n')) {
  if (!line) continue;
  const f = line.split('|'); // CAND_ID | CAND_ELECTION_YR | FEC_ELECTION_YR | CMTE_ID | ...
  if (!candToCmtes.has(f[3])) candToCmtes.set(f[3], []);
  candToCmtes.get(f[3]).push(f[0]);
}
const candLabel = new Map();
for (const line of (await read('bulk-data/cn.txt')).split('\n')) {
  if (!line) continue;
  const f = line.split('|');
  candLabel.set(f[0], [f[1], f[2], f[4], f[5], f[6]].join(' / '));
}

const used = new Set();
for (const line of (await read('data/congress/cache/itcont-openai-2026.txt')).trim().split('\n')) {
  const f = line.split('|');
  used.add(f[0]);
  if (f[15]) used.add(f[15]);
  for (const m of String(f[19] || '').match(/C[0-9]{8}/g) || []) used.add(m);
}
for (const line of (await read('bulk-data/itpas2.txt')).split('\n')) {
  if (!line) continue;
  const f = line.split('|');
  used.add(f[0]);
  if (/^C[0-9]{8}$/.test(f[15] || '')) used.add(f[15]);
}

const rows = [['committee_id', 'committee', 'candidate_id', 'candidate'].join('\t')];
for (const id of [...used].sort()) {
  const name = String(names.get(id) ?? '?').replace(/\t/g, ' ');
  const cands = candToCmtes.get(id) || [];
  if (!cands.length) rows.push([id, name, '', ''].join('\t'));
  for (const cand of cands) rows.push([id, name, cand, (candLabel.get(cand) || '').replace(/\t/g, ' ')].join('\t'));
}
await writeFile(path.join(root, 'data/congress/cache/fec-2026-committees.tsv'), rows.join('\n') + '\n');
console.log({ committees: used.size, rows: rows.length - 1 });
