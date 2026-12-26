#!/usr/bin/env node
// Builds assets/js/congress-data.js from the local roster + FEC-derived funding,
// merging the curated entries already in assets/js/data.js where they exist.
import { readFile, writeFile, access } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKD')
  .replace(/[^a-z0-9]+/g, ' ').trim();
const key = (name) => { const t = norm(name).split(' '); return t.length ? `${t[0]} ${t[t.length - 1]}` : ''; };

const roster = JSON.parse(await readFile(path.join(root, 'data/congress/roster.json'), 'utf8'));
let evidence = { members: {} };
try { evidence = JSON.parse(await readFile(path.join(root, 'data/congress/evidence.json'), 'utf8')); } catch {}
const tsv = async (name) => (await readFile(path.join(root, name), 'utf8')).trim().split('\n').slice(1).map((line) => line.split('\t'));
const anthropicEmployees = new Map((await tsv('data/congress/funding-anthropic-members.tsv'))
  .map(([bioguide, , people, contributions, amount]) => [bioguide, { employees: +amount || 0, people: +people || 0, contributions: +contributions || 0 }]));
const anthropicPac = new Map((await tsv('data/congress/funding-anthropic-pac.tsv'))
  .map(([bioguide, , contributions, amount]) => [bioguide, { pac: +amount || 0, contributions: +contributions || 0 }]));
const anthropicSummary = JSON.parse(await readFile(path.join(root, 'data/congress/funding-anthropic-summary.json'), 'utf8'));
const openaiTop = (await readFile(path.join(root, 'data/congress/funding-openai.tsv'), 'utf8')).trim().split('\n').slice(1)
  .map((line) => { const [id, committee, people, contributions, amount, candidate] = line.split('\t'); return { id, committee, candidate: candidate || '', people: +people || 0, contributions: +contributions || 0, amount: +amount || 0 }; });
let openaiMembers = [];
try {
  openaiMembers = (await readFile(path.join(root, 'data/congress/funding-openai-members.tsv'), 'utf8')).trim().split('\n').slice(1)
    .map((line) => { const [bioguide, , people, contributions, amount] = line.split('\t'); return { bioguide, employees: +amount || 0, people: +people || 0, contributions: +contributions || 0 }; });
} catch {}
const openaiFunding = new Map(openaiMembers.map((f) => [f.bioguide, f]));
const openaiSummary = JSON.parse(await readFile(path.join(root, 'data/congress/funding-openai-summary.json'), 'utf8'));
const aiPacRows = (await readFile(path.join(root, 'data/congress/funding-ai-pacs.tsv'), 'utf8')).trim().split('\n').slice(1)
  .map((line) => {
    const [bioguide, , contributions, amount, pacs, outsideAmount, outside] = line.split('\t');
    const lines = (s) => (s || '').split(';').filter(Boolean).map((part) => { const [pac, kind, amt] = part.split('|'); return { pac, kind, amount: +amt || 0 }; });
    return { bioguide, contributions: +contributions || 0, amount: +amount || 0, pacs: lines(pacs), outsideAmount: +outsideAmount || 0, outside: lines(outside) };
  });
const aiPacFunding = new Map(aiPacRows.map((r) => [r.bioguide, r]));
const aiPacSummary = JSON.parse(await readFile(path.join(root, 'data/congress/funding-ai-pacs-summary.json'), 'utf8'));

// AI bills of the 119th: one row per measure, sponsor/cosponsor rows, and the
// recorded votes on them (tools/build-ai-bills.mjs).
const aiBillRows = await tsv('data/congress/ai-bills.tsv');
const aiBills = new Map(aiBillRows.map(([id, type, number, chamber, title, policyArea, introduced, sponsor, cosponsors, votes, latestAction]) => [id, {
  id, type, number, chamber, title: title.length > 160 ? `${title.slice(0, 157)}…` : title,
  policyArea, introduced, sponsor, cosponsors: +cosponsors || 0, votes: +votes || 0, latestAction,
}]));
// Curated leaning of each AI bill on the access axis (data/congress/bill-stance.json,
// hand-written from the bill text; see data/congress/README.md for the rubric).
const stance = JSON.parse(await readFile(path.join(root, 'data/congress/bill-stance.json'), 'utf8'));
const stanceOf = (id) => stance.bills[id] ? { leaning: stance.bills[id].leaning, score: stance.bills[id].score, why: stance.bills[id].why } : null;
const sponsoredBy = new Map();
const cosponsoredBy = new Map();
for (const [bill, bioguide, role, date] of await tsv('data/congress/ai-bill-people.tsv')) {
  const map = role === 'sponsor' ? sponsoredBy : cosponsoredBy;
  map.set(bioguide, [...(map.get(bioguide) || []), { bill, date }]);
}
const tsvOptional = async (name) => { try { return await tsv(name); } catch { return []; } };
// Floor roll calls live in ai-votes.tsv (rebuilt by build-ai-bills.mjs). Committee
// markups that the clerk's floor files do not carry are kept beside them so a
// bill rebuild does not drop the markup.
const aiVoteRows = [
  ...await tsv('data/congress/ai-votes.tsv'),
  ...await tsvOptional('data/congress/ai-votes-committee.tsv'),
];
const aiVotes = new Map(aiVoteRows.map(([key, bill, chamber, date, roll, question, result, yea, nay, present, notVoting]) =>
  [key, { key, bill, chamber, date, roll, question, result, yea: +yea || 0, nay: +nay || 0, present: +present || 0, notVoting: +notVoting || 0 }]));
const votedBy = new Map();
for (const [key, , bioguide, position] of [
  ...await tsv('data/congress/ai-vote-positions.tsv'),
  ...await tsvOptional('data/congress/ai-vote-positions-committee.tsv'),
]) {
  votedBy.set(bioguide, [...(votedBy.get(bioguide) || []), { key, position }]);
}

const ctx = createContext({ window: {} });
runInContext(await readFile(path.join(root, 'assets/js/data.js'), 'utf8'), ctx);
const curated = ctx.window.AI_WAR.entities.filter((e) => e.kind === 'politician');
const curatedByKey = new Map(curated.map((e) => [key(e.name), e]));
// Some cards use a familiar name rather than the roster's first and last name.
// Resolve these once so both pages use the same member and campaign records.
const aliases = new Map([
  ['S000033', 'bernie-sanders'], ['S000148', 'chuck-schumer'],
  ['B001292', 'don-beyer'], ['C001088', 'chris-coons'],
  ['D000530', 'chris-deluzio'], ['G000586', 'chuy-garcia'],
  ['M000312', 'jim-mcgovern'], ['M001226', 'rob-menendez'], ['R000579', 'pat-ryan'],
]);
const curatedById = new Map(curated.map(e => [e.id, e]));
const used = new Set();
const members = [];
for (const m of roster.members) {
  const c = curatedById.get(aliases.get(m.bioguide)) || curatedByKey.get(key(m.name));
  const ev = evidence.members[m.bioguide];
  if (c) {
    if (used.has(c.id)) throw new Error(`Multiple seats linked to ${c.id}. Check the Bioguide aliases.`);
    if (ev?.status === 'scored' && (ev.score !== c.stance || ev.lastChecked !== c.updated)) {
      throw new Error(`${c.id} and ${m.bioguide} have different scores or review dates.`);
    }
    used.add(c.id);
  }
  const f = anthropicEmployees.get(m.bioguide) || { employees: 0, people: 0, contributions: 0 };
  const pac = anthropicPac.get(m.bioguide) || { pac: 0, contributions: 0 };
  const oa = openaiFunding.get(m.bioguide) || { employees: 0, people: 0, contributions: 0 };
  const ap = aiPacFunding.get(m.bioguide) || { contributions: 0, amount: 0, pacs: [], outsideAmount: 0, outside: [] };
  const sponsored = sponsoredBy.get(m.bioguide) || [];
  const cosponsored = cosponsoredBy.get(m.bioguide) || [];
  const votes = votedBy.get(m.bioguide) || [];
  // Where the member's own bill record points, weighted by how close they were to the
  // bill: sponsoring counts fully, cosponsoring 0.45, a recorded vote 0.6. Only graded
  // bills that actually move the access axis carry weight.
  const leanBills = [];
  const add = (bill, role, weight) => {
    const st = stanceOf(bill);
    if (st && st.score !== 0) leanBills.push({ bill, role, score: st.score, weight, leaning: st.leaning });
  };
  for (const s of sponsored) add(s.bill, 'sponsor', 1);
  for (const bill of cosponsored) add(bill.bill, 'cosponsor', 0.45);
  for (const v of votes) {
    const st = stanceOf(v.key && aiVotes.get(v.key) ? aiVotes.get(v.key).bill : '');
    if (!st || st.score === 0) continue;
    const dir = v.position === 'Yea' ? 1 : v.position === 'Nay' ? -1 : 0;
    if (dir) leanBills.push({ bill: aiVotes.get(v.key).bill, role: 'vote', score: st.score * dir, weight: 0.6, leaning: dir > 0 ? st.leaning : (st.leaning === 'closed' ? 'open' : 'closed') });
  }
  const leanWeight = leanBills.reduce((n, b) => n + b.weight, 0);
  const lean = leanWeight >= 1
    ? { score: Math.round(leanBills.reduce((n, b) => n + b.score * b.weight, 0) / leanWeight), weight: Math.round(leanWeight * 100) / 100, bills: leanBills }
    : null;
  let hasPhoto = false;
  try { await access(path.join(root, `assets/img/congress/${m.bioguide}.jpg`)); hasPhoto = true; } catch {}
  members.push({
    ...m,
    profileId: c?.id ?? null,
    knownAs: c && c.name !== m.name ? c.name : null,
    previous: c?.previous,
    photo: hasPhoto ? `assets/img/congress/${m.bioguide}.jpg` : null,
    score: ev ? ev.score : c ? c.stance : null,
    status: ev ? ev.status : c ? 'scored' : 'unresearched',
    confidence: ev?.confidence ?? c?.confidence ?? null,
    trend: ev?.trend ?? c?.trend ?? null,
    summary: ev?.summary ?? c?.summary ?? null,
    caution: ev?.caution ?? c?.caution ?? null,
    reasons: ev?.reasons ?? c?.reasons ?? [],
    lastChecked: ev?.lastChecked ?? c?.updated ?? null,
    actions: ev?.actions ?? c?.actions ?? [],
    sources: ev?.sources ?? c?.sources ?? [],
    tags: ev?.tags ?? c?.tags ?? [],
    dimensions: ev?.dimensions ?? (c ? { access: c.stance } : null),
    funding: {
      anthropicEmployees: f.employees, anthropicPeople: f.people, anthropicPac: pac.pac,
      openaiEmployees: oa.employees, openaiPeople: oa.people, openaiContributions: oa.contributions,
      aiPacAmount: ap.amount, aiPacContributions: ap.contributions, aiPacPacs: ap.pacs,
      aiPacOutsideAmount: ap.outsideAmount, aiPacOutside: ap.outside,
    },
    record: { sponsored, cosponsored: cosponsored.length, cosponsorships: cosponsored, votes, lean },
  });
}
const featured = curated.filter((e) => !used.has(e.id)).map((e) => ({
  id: e.id, name: e.name, role: e.role, kind: e.kind,
  score: e.stance, status: 'scored', confidence: e.confidence, trend: e.trend,
  summary: e.summary, caution: e.caution, actions: e.actions, sources: e.sources, tags: e.tags,
  image: e.image, scope: 'featured',
}));

const counts = {
  total: members.length,
  senate: members.filter((m) => m.chamber === 'Senate').length,
  house: members.filter((m) => m.chamber === 'House').length,
  delegates: members.filter((m) => m.delegate).length,
  scored: members.filter((m) => m.score !== null).length,
  withAnthropicMoney: members.filter((m) => m.funding.anthropicEmployees > 0 || m.funding.anthropicPac > 0).length,
  anthropicEmployeesTotal: Math.round(members.reduce((n, m) => n + m.funding.anthropicEmployees, 0) * 100) / 100,
  anthropicPacTotal: members.reduce((n, m) => n + m.funding.anthropicPac, 0),
  withOpenAIMoney: members.filter((m) => m.funding.openaiEmployees > 0).length,
  openaiEmployeesTotal: members.reduce((n, m) => n + m.funding.openaiEmployees, 0),
  withAiPacMoney: members.filter((m) => m.funding.aiPacAmount > 0).length,
  aiPacTotal: members.reduce((n, m) => n + m.funding.aiPacAmount, 0),
  ungraded: members.filter((m) => m.score === null).length,
  withAiBillSponsored: members.filter((m) => m.record.sponsored.length > 0).length,
  withAiBillCosponsored: members.filter((m) => m.record.cosponsored > 0).length,
  withBillLean: members.filter((m) => m.record.lean).length,
  withBillLeanClosed: members.filter((m) => m.record.lean?.score <= -25).length,
  withBillLeanMixed: members.filter((m) => Math.abs(m.record.lean?.score) < 25).length,
  withBillLeanOpen: members.filter((m) => m.record.lean?.score >= 25).length,
};

const data = {
  updated: evidence.updated || '2026-12-07',
  sources: {
    roster: 'https://github.com/unitedstates/congress-legislators',
    funding: anthropicSummary.source,
    openai: openaiSummary.source,
  },
  counts,
  anthropic: {
    checked: anthropicSummary.checked,
    cycle: anthropicSummary.cycle,
    donors: anthropicSummary.donors,
    gifts: anthropicSummary.gifts,
    total: anthropicSummary.total,
    committees: anthropicSummary.committees,
    attributed: anthropicSummary.attributed,
    topDonors: anthropicSummary.topDonors,
    pac: anthropicSummary.pac,
  },
  openai: {
    checked: openaiSummary.checked,
    cycle: openaiSummary.cycle,
    donors: openaiSummary.donors,
    gifts: openaiSummary.gifts,
    total: openaiSummary.total,
    committees: openaiSummary.committees,
    attributed: openaiSummary.attributed,
    topDonors: openaiSummary.topDonors,
    source: openaiSummary.source,
    top: openaiTop.slice(0, 8),
  },
  aiPacs: aiPacSummary,
  aiBills: {
    ...JSON.parse(await readFile(path.join(root, 'data/congress/ai-bills-summary.json'), 'utf8')),
    graded: Object.keys(stance.bills).length,
    gradedClosed: Object.values(stance.bills).filter((b) => b.leaning === 'closed').length,
    gradedOpen: Object.values(stance.bills).filter((b) => b.leaning === 'open').length,
    stance: stance.bills,
    rubric: stance.rubric,
    source: 'https://www.govinfo.gov/bulkdata/BILLSTATUS',
    bills: Object.fromEntries(aiBills),
    votes: [...aiVotes.values()].sort((a, b) => b.date.localeCompare(a.date)),
  },
  featured,
  members,
};
const out = `/* generated by tools/build-congress.mjs — do not hand-edit */\nwindow.CONGRESS = ${JSON.stringify(data)};\n`;
await writeFile(path.join(root, 'assets/js/congress-data.js'), out);
console.log(counts);
