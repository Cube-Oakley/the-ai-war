#!/usr/bin/env node
// Sanity-checks assets/js/data.js without a browser.
import { access, readFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';

const src = await readFile(new URL('../assets/js/data.js', import.meta.url), 'utf8');
const ctx = createContext({ window: {} });
runInContext(src, ctx);
const data = ctx.window.AI_WAR;

const problems = [];
const profiles = new Map();
const KINDS = new Set(['company', 'person', 'politician', 'org', 'media']);
const TRENDS = new Set(['open', 'closed', 'steady']);
const CONF = new Set(['strong', 'moderate', 'thin']);
const isHttp = (u) => typeof u === 'string' && /^https?:\/\//.test(u) && URL.canParse(u);
const isScore = value => Number.isFinite(value) && Math.abs(value) <= 100;
const isDay = date => {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const time = Date.parse(date);
  return Number.isFinite(time) && new Date(time).toISOString().startsWith(date);
};
const isDate = date => typeof date === 'string' &&
  (/^\d{4}(-(0[1-9]|1[0-2]))?$/.test(date) || isDay(date));
const list = value => Array.isArray(value) ? value : [];
const isSource = (e, i) => Number.isInteger(i) && i >= 0 && i < list(e.sources).length;

for (const key of ['entities', 'highlights', 'scoreChanges']) {
  if (!Array.isArray(data?.[key]) || !data[key].length) {
    console.error(`missing or empty ${key} array`);
    process.exit(1);
  }
}
if (!isDay(data.updated)) problems.push(`bad dataset updated date ${data.updated}`);

for (const e of data.entities) {
  const tag = e.id || '(no id)';
  if (!e.id || profiles.has(e.id)) problems.push(`${tag}: missing/duplicate id`);
  profiles.set(e.id, e);
  if (!isDay(e.updated)) problems.push(`${tag}: missing/bad updated date (set the day you judged this card)`);
  else if (data.updated && e.updated > data.updated) problems.push(`${tag}: updated ${e.updated} is after the dataset date ${data.updated}`);
  if (!KINDS.has(e.kind)) problems.push(`${tag}: bad kind ${e.kind}`);
  if (!isScore(e.stance)) problems.push(`${tag}: bad stance`);
  if (e.previous) {
    const { stance, updated } = e.previous;
    if (!isScore(stance) || stance === e.stance)
      problems.push(`${tag}: invalid previous score`);
    if (!isDay(updated) || updated >= e.updated) problems.push(`${tag}: bad previous review date`);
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

  list(e.actions).forEach((a, i) => {
    if (!isDate(a.date)) problems.push(`${tag} action ${i}: bad date ${a.date}`);
    else if (a.date > e.updated) problems.push(`${tag} action ${i}: postdates the card review`);
    if (!a.title || !a.detail) problems.push(`${tag} action ${i}: missing text`);
    if (!Array.isArray(a.src) || !a.src.length) problems.push(`${tag} action ${i}: no source refs`);
    list(a.src).forEach((s) => {
      if (!isSource(e, s)) problems.push(`${tag} action ${i}: bad src ${s}`);
    });
  });

  list(e.sources).forEach((s, i) => {
    if (!isHttp(s.url)) problems.push(`${tag} source ${i}: bad url ${s.url}`);
    if (!s.title || !s.publisher) problems.push(`${tag} source ${i}: missing title/publisher`);
    if (s.date && !isDate(s.date)) problems.push(`${tag} source ${i}: bad date ${s.date}`);
    else if (s.date > e.updated) problems.push(`${tag} source ${i}: postdates the card review`);
  });
}

const featuredActions = new Set();
for (const { date, title, ids, src } of data.highlights) {
  if (!isDay(date) || date > data.updated || !title || !Array.isArray(ids) || !ids.length) {
    problems.push(`incomplete highlight: ${title}`);
    continue;
  }
  if (new Set(ids).size !== ids.length)
    problems.push(`repeated profile in highlight: ${title}`);
  for (const id of ids) {
    if (!profiles.has(id)) problems.push(`unknown highlight profile: ${id}`);
  }
  const lead = profiles.get(ids[0]);
  if (!lead) continue;
  const matches = list(lead.actions).filter(a => a.date === date && (src === undefined || list(a.src).includes(src)));
  if (matches.length !== 1)
    problems.push(`highlight must identify one action on ${date} (check src): ${title}`);
  else if (featuredActions.has(matches[0])) problems.push(`repeated headline action: ${title}`);
  else featuredActions.add(matches[0]);
}

const latestChange = new Map();
for (const change of [...data.scoreChanges].sort((a, b) => String(a.date).localeCompare(b.date))) {
  const { id, date, from, to, note, src } = change;
  const tag = `${id} score change on ${date}`;
  const e = profiles.get(id);
  if (!e) {
    problems.push(`${tag}: unknown profile`);
    continue;
  }
  if (!isDay(date) || date > e.updated) problems.push(`${tag}: bad review date`);
  if (!isScore(from) || !isScore(to) || from === to) problems.push(`${tag}: invalid scores`);
  if (typeof note !== 'string' || !note.trim()) problems.push(`${tag}: missing explanation`);
  if (!isSource(e, src) || e.sources[src].date > date) problems.push(`${tag}: missing or later source`);
  const prior = latestChange.get(id);
  if (prior?.date === date) problems.push(`${tag}: duplicate review`);
  if (prior && prior.to !== from) problems.push(`${tag}: expected prior score ${prior.to}`);
  latestChange.set(id, change);
}
for (const e of data.entities) {
  const last = latestChange.get(e.id);
  if (last && last.to !== e.stance) problems.push(`${e.id}: score history disagrees with current score`);
  if (e.previous && (!last || last.from !== e.previous.stance || last.date <= e.previous.updated))
    problems.push(`${e.id}: previous score or date disagrees with score history`);
  if (last && last.date === e.updated && !e.previous)
    problems.push(`${e.id}: missing previous score for latest review`);
}

const byKind = {};
for (const e of data.entities) byKind[e.kind] = (byKind[e.kind] || 0) + 1;
const dates = data.entities.map(e => e.updated).filter(Boolean).sort();
const newest = dates.at(-1);
if (newest && newest !== data.updated) problems.push(`dataset updated ${data.updated} should equal the newest card (${newest})`);
const urls = new Set(data.entities.flatMap(e => list(e.sources).map(s => s.url)));
const camps = { closed: 0, mixed: 0, open: 0 };
for (const e of data.entities) camps[e.stance <= -25 ? 'closed' : e.stance >= 25 ? 'open' : 'mixed']++;

console.log(`${data.entities.length} entries · ${urls.size} unique sources`);
console.log(`${data.highlights.length} headlines · ${data.scoreChanges.length} score changes · ${data.entities.flatMap(e => e.actions).length} actions`);
console.log('kinds:', JSON.stringify(byKind));
console.log('camps:', JSON.stringify(camps));
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(' -', p);
  process.exit(1);
}
console.log('data ok');
