#!/usr/bin/env node
// Sanity-checks assets/js/data.js without a browser.
import { readFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';

const src = await readFile(new URL('../assets/js/data.js', import.meta.url), 'utf8');
const ctx = createContext({ window: {} });
runInContext(src, ctx);
const data = ctx.window.AI_WAR;

const problems = [];
const ids = new Set();
const KINDS = new Set(['company', 'person', 'politician', 'org', 'media']);
const TRENDS = new Set(['open', 'closed', 'steady']);
const CONF = new Set(['strong', 'moderate', 'thin']);
const isHttp = (u) => typeof u === 'string' && /^https?:\/\//.test(u);
const isoDay = /^\d{4}-\d{2}-\d{2}$/;

if (!data || !Array.isArray(data.entities)) problems.push('no entities array');
if (!isoDay.test(data.updated || '')) problems.push(`bad dataset updated date ${data.updated}`);

for (const e of data.entities) {
  const tag = e.id || '(no id)';
  if (!e.id || ids.has(e.id)) problems.push(`${tag}: missing/duplicate id`);
  ids.add(e.id);
  if (!isoDay.test(e.updated || '')) problems.push(`${tag}: missing/bad updated date (set the day you judged this card)`);
  else if (data.updated && e.updated > data.updated) problems.push(`${tag}: updated ${e.updated} is after the dataset date ${data.updated}`);
  if (!KINDS.has(e.kind)) problems.push(`${tag}: bad kind ${e.kind}`);
  if (typeof e.stance !== 'number' || e.stance < -100 || e.stance > 100) problems.push(`${tag}: bad stance`);
  if (!TRENDS.has(e.trend)) problems.push(`${tag}: bad trend ${e.trend}`);
  if (!CONF.has(e.confidence)) problems.push(`${tag}: bad confidence ${e.confidence}`);
  if (!e.summary || e.summary.length < 40) problems.push(`${tag}: summary too short`);
  if (!Array.isArray(e.actions) || !e.actions.length) problems.push(`${tag}: no actions`);
  if (!Array.isArray(e.reasons) || !e.reasons.length) problems.push(`${tag}: no reasons`);
  if (!Array.isArray(e.sources) || !e.sources.length) problems.push(`${tag}: no sources`);

  (e.actions || []).forEach((a, i) => {
    if (!/^\d{4}(-\d{2}){0,2}$/.test(a.date || '')) problems.push(`${tag} action ${i}: bad date ${a.date}`);
    if (!a.title || !a.detail) problems.push(`${tag} action ${i}: missing text`);
    if (!Array.isArray(a.src) || !a.src.length) problems.push(`${tag} action ${i}: no source refs`);
    (a.src || []).forEach((s) => {
      if (!Number.isInteger(s) || s < 0 || s >= e.sources.length) problems.push(`${tag} action ${i}: bad src ${s}`);
    });
  });

  (e.sources || []).forEach((s, i) => {
    if (!isHttp(s.url)) problems.push(`${tag} source ${i}: bad url ${s.url}`);
    if (!s.title || !s.publisher) problems.push(`${tag} source ${i}: missing title/publisher`);
    if (s.date && !/^\d{4}(-\d{2}){0,2}$/.test(s.date)) problems.push(`${tag} source ${i}: bad date ${s.date}`);
  });
}

const byKind = {};
for (const e of data.entities) byKind[e.kind] = (byKind[e.kind] || 0) + 1;
const dates = data.entities.map(e => e.updated).filter(Boolean).sort();
const newest = dates.at(-1);
if (newest && newest !== data.updated) problems.push(`dataset updated ${data.updated} should equal the newest card (${newest})`);
const urls = new Set(data.entities.flatMap(e => e.sources.map(s => s.url)));
const camps = { closed: 0, mixed: 0, open: 0 };
for (const e of data.entities) camps[e.stance < 0 ? 'closed' : e.stance > 0 ? 'open' : 'mixed']++;

console.log(`${data.entities.length} entries · ${urls.size} unique sources`);
console.log('kinds:', JSON.stringify(byKind));
console.log('camps:', JSON.stringify(camps));
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(' -', p);
  process.exit(1);
}
console.log('data ok');
