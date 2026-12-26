#!/usr/bin/env node
// Sanity-checks assets/js/data.js without a browser.
import { access, readFile } from 'node:fs/promises';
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
const isHttp = (u) => typeof u === 'string' && /^https?:\/\//.test(u) && URL.canParse(u);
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
  if (!Number.isFinite(e.stance) || e.stance < -100 || e.stance > 100) problems.push(`${tag}: bad stance`);
  if (e.previous) {
    const { stance, updated } = e.previous;
    if (!Number.isFinite(stance) || Math.abs(stance) > 100 || stance === e.stance)
      problems.push(`${tag}: invalid previous score`);
    if (!isoDay.test(updated) || updated >= e.updated) problems.push(`${tag}: bad previous review date`);
  }
  if (!TRENDS.has(e.trend)) problems.push(`${tag}: bad trend ${e.trend}`);
  if (!CONF.has(e.confidence)) problems.push(`${tag}: bad confidence ${e.confidence}`);
  if (e.image) {
    try { await access(new URL('../' + e.image, import.meta.url)); }
    catch { problems.push(`${tag}: missing local image ${e.image}`); }
  }
  if (!e.summary || e.summary.length < 40) problems.push(`${tag}: summary too short`);
  if (!Array.isArray(e.actions) || !e.actions.length) problems.push(`${tag}: no actions`);
  if (!Array.isArray(e.reasons) || !e.reasons.length) problems.push(`${tag}: no reasons`);
  if (!Array.isArray(e.sources) || !e.sources.length) problems.push(`${tag}: no sources`);

  (e.actions || []).forEach((a, i) => {
    if (!/^\d{4}(-\d{2}){0,2}$/.test(a.date || '')) problems.push(`${tag} action ${i}: bad date ${a.date}`);
    else if (a.date > e.updated) problems.push(`${tag} action ${i}: postdates the card review`);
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
    else if (s.date > e.updated) problems.push(`${tag} source ${i}: postdates the card review`);
  });
}

for (const { date, title, ids: profiles } of data.highlights || []) {
  if (!isoDay.test(date) || date > data.updated || !title || !profiles?.length)
    problems.push(`incomplete highlight: ${title}`);
  if (profiles && new Set(profiles).size !== profiles.length)
    problems.push(`repeated profile in highlight: ${title}`);
  for (const id of profiles || []) {
    if (!ids.has(id)) problems.push(`unknown highlight profile: ${id}`);
  }
  const lead = data.entities.find(e => e.id === profiles?.[0]);
  if (!lead?.actions.some(a => a.date === date))
    problems.push(`highlight has no matching action on ${date}: ${title}`);
}

const byKind = {};
for (const e of data.entities) byKind[e.kind] = (byKind[e.kind] || 0) + 1;
const dates = data.entities.map(e => e.updated).filter(Boolean).sort();
const newest = dates.at(-1);
if (newest && newest !== data.updated) problems.push(`dataset updated ${data.updated} should equal the newest card (${newest})`);
const urls = new Set(data.entities.flatMap(e => e.sources.map(s => s.url)));
const camps = { closed: 0, mixed: 0, open: 0 };
for (const e of data.entities) camps[e.stance <= -25 ? 'closed' : e.stance >= 25 ? 'open' : 'mixed']++;

console.log(`${data.entities.length} entries · ${urls.size} unique sources`);
console.log('kinds:', JSON.stringify(byKind));
console.log('camps:', JSON.stringify(camps));
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(' -', p);
  process.exit(1);
}
console.log('data ok');
