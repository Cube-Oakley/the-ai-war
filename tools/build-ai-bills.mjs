// Build the AI-record layer: AI bills of the 119th Congress (sponsors and
// cosponsors) and the recorded votes on them, per member.
//
// Input: govinfo bulk Bill Status XML in bulk-data/bills-119/<type>/*.xml
//   (bash tools/fetch-bills-bulk.sh downloads and unpacks it)
// Roll-call files are cached in data/congress/cache/votes/ and fetched once.
//
// Writes, in data/congress/:
//   ai-bills.tsv           one row per AI measure
//   ai-bill-people.tsv     sponsor / cosponsor rows (bioguide + date)
//   ai-votes.tsv           one row per recorded vote on an AI measure
//   ai-vote-positions.tsv  one row per member per vote
//   ai-bills-summary.json  counts for the page

import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const BILLS_DIR = path.join(ROOT, 'bulk-data/bills-119');
const CACHE = path.join(ROOT, 'data/congress/cache/votes');
const OUT = path.join(ROOT, 'data/congress');

// A measure counts as AI when one of its own titles or subjects says so.
// Titles that only cover a portion of an omnibus are ignored for the test,
// otherwise the NDAA matches on one of its forty sub-titles.
const AI_RE = /artificial intelligence|machine learning|deep ?fake|generative ai|large language|chatbot|algorithmic|automated decision|\bai\b|neural network|frontier model/i;

// A reviewed provision can be central to model access even when CRS has
// assigned only a trade title and no AI subject. Record the reason in the TSV.
const reviewedText = new Map([
  ['S6088', 'Section 6, Blocking Large-Scale Adversarial Distillation (closed-source AI models)'],
]);

const block = (s, tag) => {
  const i = s.indexOf(`<${tag}>`);
  if (i < 0) return '';
  const j = s.indexOf(`</${tag}>`, i);
  return j < 0 ? '' : s.slice(i + tag.length + 2, j);
};

const tag = (s, name) => {
  const m = s.match(new RegExp(`<${name}>([^<]*)</${name}>`));
  return m ? m[1].trim() : '';
};

const items = (s) => [...s.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);

const titlesOf = (s) =>
  items(block(s, 'titles'))
    .map((it) => ({ type: tag(it, 'titleType'), title: tag(it, 'title') }))
    .filter((t) => t.title && !/portion/i.test(t.type));

const displayTitle = (titles) =>
  (titles.find((t) => t.type === 'Display Title') ||
    titles.find((t) => /as Introduced/i.test(t.type)) ||
    titles[0] || { title: '' }).title;

const cleanTitle = (t) => t.replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/,$/, '').trim();

async function parseBill(file) {
  // Companion bills have their own <latestAction>, sometimes before the
  // current bill's. Their actions should never be attributed to this bill.
  const s = (await readFile(file, 'utf8')).replace(/<relatedBills>[\s\S]*?<\/relatedBills>/g, '');
  const cut = s.indexOf('<actions>');
  const head = s.slice(0, cut > 0 ? cut : 3000);
  const number = tag(head, 'number');
  const type = tag(head, 'type');
  if (!number || !type) return null;

  const titles = titlesOf(s);
  const subjects = items(block(s, 'subjects')).map((it) => tag(it, 'name'));
  const matched = titles.map((t) => t.title).find((t) => AI_RE.test(t)) || reviewedText.get(`${type}${number}`);
  const subjectMatch = subjects.find((t) => AI_RE.test(t));
  if (!matched && !subjectMatch) return null;

  const sponsors = items(block(s, 'sponsors'));
  const sponsor = sponsors.length ? tag(sponsors[0], 'bioguideId') : '';
  const cosponsors = items(block(s, 'cosponsors'))
    .filter((it) => !tag(it, 'sponsorshipWithdrawnDate'))
    .map((it) => ({ bioguide: tag(it, 'bioguideId'), date: tag(it, 'sponsorshipDate') }))
    .filter((c) => c.bioguide);

  // The chamber and Library of Congress often report the same roll call.
  // Read every action, retaining each distinct vote once.
  const votes = new Map();
  for (const [, vote] of block(s, 'actions').matchAll(/<recordedVote>([\s\S]*?)<\/recordedVote>/g)) {
    const chamber = tag(vote, 'chamber');
    const roll = tag(vote, 'rollNumber');
    const date = tag(vote, 'date').slice(0, 10);
    const url = tag(vote, 'url');
    if (roll && url) votes.set(`${chamber}-${date.slice(0, 4)}-${roll}`, { chamber, roll, date, url });
  }

  return {
    id: `${type}${number}`,
    type,
    number,
    chamber: tag(head, 'originChamber'),
    title: cleanTitle(displayTitle(titles)),
    policyArea: tag(block(s, 'policyArea'), 'name'),
    introduced: tag(head, 'introducedDate'),
    latestAction: cleanTitle(tag(block(s, 'latestAction'), 'text')),
    sponsor,
    cosponsors,
    votes: [...votes.values()],
    matched: cleanTitle(subjectMatch || matched),
  };
}

// ---- roll calls ---------------------------------------------------------

const POSITION = (v) => {
  const x = v.trim().toLowerCase();
  if (x === 'yea' || x === 'aye') return 'Yea';
  if (x === 'nay' || x === 'no') return 'Nay';
  if (/present/.test(x)) return 'Present';
  if (/not voting/.test(x)) return 'Not Voting';
  return v.trim();
};

// The chamber's own totals are the check that our per-member counts are right.
function checkTally(label, positions, expected) {
  const count = (p) => positions.filter((x) => x.position === p).length;
  const got = { Yea: count('Yea'), Nay: count('Nay'), Present: count('Present'), 'Not Voting': count('Not Voting') };
  for (const [k, v] of Object.entries(expected)) {
    if (v !== undefined && got[k] !== v) console.error(`${label}: ${k} parsed ${got[k]}, chamber says ${v}`);
  }
}

function parseHouseVote(xml) {
  const totals = [...xml.matchAll(/<totals-by-party>([\s\S]*?)<\/totals-by-party>/g)]
    .reduce((acc, m) => {
      acc.Yea += +(tag(m[1], 'yea-total') || 0);
      acc.Nay += +(tag(m[1], 'nay-total') || 0);
      acc.Present += +(tag(m[1], 'present-total') || 0);
      acc['Not Voting'] += +(tag(m[1], 'not-voting-total') || 0);
      return acc;
    }, { Yea: 0, Nay: 0, Present: 0, 'Not Voting': 0 });
  const meta = block(xml, 'vote-metadata');
  const positions = [...xml.matchAll(/<recorded-vote>([\s\S]*?)<\/recorded-vote>/g)].map((m) => ({
    bioguide: (m[1].match(/<legislator name-id="([A-Z]\d{6})"/) || [])[1] || '',
    position: POSITION((m[1].match(/<vote>([^<]*)<\/vote>/) || [])[1] || ''),
  })).filter((p) => p.bioguide);
  checkTally(`house ${tag(meta, 'rollcall-num')}`, positions, totals);
  return {
    chamber: 'House',
    roll: tag(meta, 'rollcall-num'),
    date: tag(meta, 'action-date'),
    question: cleanTitle(tag(meta, 'vote-question')),
    result: tag(meta, 'vote-result'),
    positions,
  };
}

function parseSenateVote(xml, rosterIndex) {
  const positions = [...xml.matchAll(/<member>([\s\S]*?)<\/member>/g)].map((m) => {
    const last = tag(m[1], 'last_name').toLowerCase();
    const state = tag(m[1], 'state').toUpperCase();
    const first = tag(m[1], 'first_name').toLowerCase();
    const hit = rosterIndex.get(`${last}|${state}`) || [];
    // Fall back to the state's only senator when two share a surname.
    const member = hit.find((r) => r.first.toLowerCase().startsWith(first.slice(0, 2))) || hit[0];
    return { bioguide: member ? member.bioguide : '', position: POSITION(tag(m[1], 'vote_cast')) };
  }).filter((p) => p.bioguide);
  checkTally(`senate ${tag(xml, 'vote_number')}`, positions, {
    Yea: tag(xml, 'yeas') ? +tag(xml, 'yeas') : undefined,
    Nay: tag(xml, 'nays') ? +tag(xml, 'nays') : undefined,
  });
  return {
    chamber: 'Senate',
    roll: tag(xml, 'vote_number'),
    date: tag(xml, 'vote_date'),
    question: cleanTitle(tag(xml, 'vote_question_text')),
    result: tag(xml, 'vote_result'),
    positions,
  };
}

async function fetchCached(url, file) {
  if (existsSync(file)) return readFile(file, 'utf8');
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  const text = await res.text();
  await writeFile(file, text);
  return text;
}

// ---- main ---------------------------------------------------------------

const roster = JSON.parse(await readFile(path.join(OUT, 'roster.json'), 'utf8')).members;
const rosterIndex = new Map();
for (const m of roster) {
  const key = `${m.last.toLowerCase()}|${m.state}`;
  rosterIndex.set(key, [...(rosterIndex.get(key) || []), m]);
}

const bills = [];
for (const type of await readdir(BILLS_DIR)) {
  for (const file of await readdir(path.join(BILLS_DIR, type))) {
    if (!file.endsWith('.xml')) continue;
    const bill = await parseBill(path.join(BILLS_DIR, type, file));
    if (bill) bills.push(bill);
  }
}
bills.sort((a, b) => a.id.localeCompare(b.id));

await mkdir(CACHE, { recursive: true });

const voteRows = [];
const positionRows = [];
const voteCount = new Map();
for (const bill of bills) {
  for (const v of bill.votes) {
    const key = `${v.chamber.toLowerCase()}-${v.date.slice(0, 4)}-${v.roll}`;
    const file = path.join(CACHE, `${key}.xml`);
    let parsed;
    try {
      const xml = await fetchCached(v.url, file);
      parsed = v.chamber === 'House' ? parseHouseVote(xml) : parseSenateVote(xml, rosterIndex);
    } catch (err) {
      console.error(`vote ${key}: ${err.message}`);
      continue;
    }
    const tally = (p) => parsed.positions.filter((x) => x.position === p).length;
    voteRows.push({
      key,
      bill: bill.id,
      chamber: parsed.chamber,
      date: v.date,
      roll: v.roll,
      question: parsed.question,
      result: parsed.result,
      yea: tally('Yea'),
      nay: tally('Nay'),
      present: tally('Present'),
      notVoting: tally('Not Voting'),
    });
    voteCount.set(bill.id, (voteCount.get(bill.id) || 0) + 1);
    for (const p of parsed.positions) positionRows.push({ key, bill: bill.id, ...p });
  }
}

const tsv = (rows, cols) =>
  [cols.join('\t'), ...rows.map((r) => cols.map((c) => String(r[c] ?? '')).join('\t'))].join('\n') + '\n';

const peopleRows = [];
for (const bill of bills) {
  if (bill.sponsor) peopleRows.push({ bill: bill.id, bioguide: bill.sponsor, role: 'sponsor', date: bill.introduced });
  for (const c of bill.cosponsors) peopleRows.push({ bill: bill.id, bioguide: c.bioguide, role: 'cosponsor', date: c.date });
}

await writeFile(path.join(OUT, 'ai-bills.tsv'), tsv(bills.map((b) => ({
  id: b.id, type: b.type, number: b.number, chamber: b.chamber, title: b.title,
  policy_area: b.policyArea, introduced: b.introduced, sponsor: b.sponsor,
  cosponsors: b.cosponsors.length, votes: voteCount.get(b.id) || 0,
  latest_action: b.latestAction, matched: b.matched,
})), ['id', 'type', 'number', 'chamber', 'title', 'policy_area', 'introduced', 'sponsor', 'cosponsors', 'votes', 'latest_action', 'matched']));

await writeFile(path.join(OUT, 'ai-bill-people.tsv'), tsv(peopleRows, ['bill', 'bioguide', 'role', 'date']));
await writeFile(path.join(OUT, 'ai-votes.tsv'), tsv(voteRows, ['key', 'bill', 'chamber', 'date', 'roll', 'question', 'result', 'yea', 'nay', 'present', 'notVoting']));
await writeFile(path.join(OUT, 'ai-vote-positions.tsv'), tsv(positionRows, ['key', 'bill', 'bioguide', 'position']));

// Sponsors who have since left the chamber stay in ai-bill-people.tsv but are
// not counted as sitting members on the page.
const seated = new Set(roster.map((m) => m.bioguide));
const membersWithSponsor = new Set(peopleRows.filter((r) => r.role === 'sponsor' && seated.has(r.bioguide)).map((r) => r.bioguide));
const membersWithCosponsor = new Set(peopleRows.filter((r) => r.role === 'cosponsor' && seated.has(r.bioguide)).map((r) => r.bioguide));
const offRoster = new Set(peopleRows.map((r) => r.bioguide).filter((b) => !seated.has(b)));
const summary = {
  generated: new Date().toISOString().slice(0, 10),
  bills: bills.length,
  house: bills.filter((b) => b.chamber === 'House').length,
  senate: bills.filter((b) => b.chamber === 'Senate').length,
  withVotes: voteCount.size,
  votes: voteRows.length,
  votePositions: positionRows.length,
  cosponsorLinks: peopleRows.filter((r) => r.role === 'cosponsor').length,
  membersSponsoring: membersWithSponsor.size,
  membersCosponsoring: membersWithCosponsor.size,
  formerMembers: offRoster.size,
};
await writeFile(path.join(OUT, 'ai-bills-summary.json'), JSON.stringify(summary, null, 2) + '\n');

console.log(summary);
console.log(`${voteRows.length} votes, ${positionRows.length} positions`);
