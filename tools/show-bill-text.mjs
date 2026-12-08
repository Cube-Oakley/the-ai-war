#!/usr/bin/env node
// Prints a bill's section headings and the sentences that bear on access, so a
// person can grade it for data/congress/bill-stance.json without reading the
// whole text. Run after `bash tools/fetch-bills-bulk.sh && bash tools/fetch-bills-text.sh`.
//
//   node tools/show-bill-text.mjs HR2385 S4441      # named bills
//   node tools/show-bill-text.mjs --top 20          # highest-cosponsored, ungraded
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const dir = path.join(root, 'bulk-data/bills-text');

const KEY = /(open[- ]?(sourc|weight)|publicly (available|released|accessible)|released? (to|for) the public|freely available|licen[sc]\w*|regist(er|ation|ry)|certif\w*|pre-?market|prior approval|pre-deployment approval|\btax|moratorium|prohibit\w*|preempt\w*|antitrust|interoperab\w*|safe harbor|small business|start-?up|hobbyist|grant\w*|10\^2[0-9]|flops?|covered model|parameters|computing resources|computational resources|\bfee\b|liabilit\w+|insurance|audit\w*|impact assessment)/i;
const ORDER = ['ih', 'is', 'eh', 'es', 'rh', 'rs', 'rfs', 'enr'];

const bills = (await readFile(path.join(root, 'data/congress/ai-bills.tsv'), 'utf8')).trim().split('\n').slice(1)
  .map((l) => { const [id, , , , title, , , , cosponsors] = l.split('\t'); return { id, title, cosponsors: +cosponsors }; });
let graded = new Set();
try {
  graded = new Set(Object.keys(JSON.parse(await readFile(path.join(root, 'data/congress/bill-stance.json'), 'utf8')).bills));
} catch {}

const args = process.argv.slice(2);
const wanted = args[0] === '--top'
  ? bills.filter((b) => !graded.has(b.id)).sort((a, b) => b.cosponsors - a.cosponsors).slice(0, +args[1] || 20).map((b) => b.id)
  : args;

const files = await readdir(dir);
const pick = (id) => {
  const lower = id.toLowerCase();
  const versions = new Map(files.filter((f) => f.startsWith(`BILLS-119${lower}`))
    .map((f) => [(f.match(/(ih|is|rh|rfs|eh|rs|es|enr)\.xml$/) || [])[1], f]));
  const ver = ORDER.find((k) => versions.has(k));
  return ver ? { ver, file: versions.get(ver) } : null;
};

for (const id of wanted) {
  const b = bills.find((x) => x.id === id) || { id, title: '', cosponsors: '' };
  const v = pick(id);
  console.log(`### ${id} [${b.cosponsors} co] ${b.title}`);
  if (!v) { console.log('(no text on disk)\n'); continue; }
  const xml = await readFile(path.join(dir, v.file), 'utf8');
  const heads = [...xml.matchAll(/<enum>([^<]*)<\/enum><header>([^<]*)<\/header>/g)].map((m) => m[2].trim());
  const text = xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const sents = [...new Set(text.split(/(?<=[.;])\s+/))];
  const key = sents.filter((s) => KEY.test(s) && s.length > 60 && s.length < 340).slice(0, 6);
  console.log(`version: ${v.ver}`);
  console.log(`headings: ${heads.slice(0, 12).join(' / ')}`);
  for (const s of key.length ? key : sents.slice(2, 5)) console.log(`  · ${s.trim().slice(0, 300)}`);
  console.log('');
}
