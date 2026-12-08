#!/usr/bin/env node
// Builds the AI-advocacy PAC money files from the FEC 2026-cycle bulk extract.
//
// Inputs (cached, all local):
//   bulk-data/itpas2.txt                          itemized committee transactions (Schedule B / PAS2)
//   bulk-data/cm.txt                              committee master, for names
//   data/congress/cache/fec-2026-committees.tsv   committee -> candidate links
//   data/congress/roster.json                     bioguide -> FEC candidate ids
//
// Outputs:
//   data/congress/funding-ai-pacs.tsv             per sitting member
//   data/congress/funding-ai-pacs-summary.json    per-committee totals
//
// Two kinds of money are kept apart on purpose:
//   24K  contribution to the candidate's committee  -> reached the campaign
//   24A  independent expenditure, 24E electioneering -> outside spending that named them
// Anthropic's own PAC is excluded here; it is tracked on its own line already.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const read = (p) => readFile(path.join(root, p), 'utf8');

// Curated: committees whose money exists because of AI policy. Names come from cm.txt.
// COMMITTEE NAME (FEC id) — what it is. Checked 2026-12-05.
const PAC = [
  { id: 'C00893883', label: 'ARI PAC', note: 'Americans for Responsible Innovation, the AI-policy group' },
  { id: 'C00873356', label: 'Responsible Innovation PAC', note: 'same treasurer as ARI PAC' },
  { id: 'C00946855', label: 'Humanity Above AI PAC', note: 'anti-AI-advancement PAC' },
  { id: 'C00949487', label: 'Guardrails Alliance', note: 'pro-safeguards super PAC, spends on ads and electioneering' },
  { id: 'C00916114', label: 'Leading the Future', note: 'pro-AI industry super PAC (Brockman, Andreessen)' },
  { id: 'C30003586', label: 'Public First Action', note: "501(c)(4) funded by Anthropic; cannot give to candidates" },
  { id: 'C00785741', label: 'Torch.AI PAC', note: 'PAC of the AI data company Torch.AI' },
];
const pacById = new Map(PAC.map((p) => [p.id, p]));

const committeeName = new Map();
for (const line of (await read('bulk-data/cm.txt')).split('\n')) {
  if (!line) continue;
  const id = line.slice(0, line.indexOf('|'));
  committeeName.set(id, line.split('|')[1]);
}

const roster = JSON.parse(await read('data/congress/roster.json'));
const memberByFec = new Map();
for (const m of roster.members) for (const id of m.fec || []) memberByFec.set(id, m);

const OUTSIDE = { '24A': 'independent expenditure', '24E': 'electioneering communication' };
const perMember = new Map();
const perPac = new Map();
for (const p of PAC) perPac.set(p.id, { ...p, name: committeeName.get(p.id) || p.label, contributions: 0, given: 0, outside: 0, outsideKind: '', members: new Set() });

for (const line of (await read('bulk-data/itpas2.txt')).split('\n')) {
  if (!line) continue;
  const f = line.split('|');
  const pac = pacById.get(f[0]);
  if (!pac) continue;
  const amount = +f[14] || 0;
  const isContribution = f[5] === '24K';
  const kind = OUTSIDE[f[5]];
  if (!isContribution && !kind) continue;
  const member = memberByFec.get(f[16]);
  const tally = perPac.get(pac.id);
  if (isContribution) { tally.contributions += 1; tally.given += amount; } else { tally.outside += amount; tally.outsideKind = kind; }
  if (!member) continue;
  tally.members.add(member.bioguide);

  const entry = perMember.get(member.bioguide) || { bioguide: member.bioguide, name: member.name, contributions: 0, given: 0, outside: 0, lines: [] };
  if (isContribution) { entry.contributions += 1; entry.given += amount; } else entry.outside += amount;
  entry.lines.push({ pac: pac.label, amount, kind: isContribution ? 'contribution' : 'outside' });
  perMember.set(member.bioguide, entry);
}

const money = (n) => n.toFixed(2);
const fold = (lines, kind) => lines.filter((l) => l.kind === kind)
  .reduce((acc, l) => {
    const hit = acc.find((a) => a.pac === l.pac && a.kind === l.kind);
    if (hit) hit.amount += l.amount;
    else acc.push({ ...l });
    return acc;
  }, [])
  .sort((a, b) => b.amount - a.amount)
  .map((a) => [a.pac, a.kind, money(a.amount)].join('|')).join(';');

const members = [...perMember.values()].sort((a, b) => (b.given + b.outside) - (a.given + a.outside));
const header = 'bioguide\tname\tcontributions\tamount_usd\tpacs\toutside_usd\toutside';
await writeFile(path.join(root, 'data/congress/funding-ai-pacs.tsv'),
  [header, ...members.map((m) => [m.bioguide, m.name.replace(/\t/g, ' '), m.contributions, money(m.given),
    fold(m.lines, 'contribution'), money(m.outside), fold(m.lines, 'outside')].join('\t'))].join('\n') + '\n');

const pacs = [...perPac.values()].map((p) => ({
  id: p.id, name: p.name, label: p.label, note: p.note,
  contributions: p.contributions,
  given: +money(p.given),
  outside: +money(p.outside),
  outsideKind: p.outsideKind,
  members: p.members.size,
}));
const summary = {
  checked: '2026-12-05',
  totalGiven: +money(pacs.reduce((n, p) => n + p.given, 0)),
  totalOutside: +money(pacs.reduce((n, p) => n + p.outside, 0)),
  membersGiven: members.filter((m) => m.given > 0).length,
  membersOutside: members.filter((m) => m.outside > 0).length,
  pacs,
};
await writeFile(path.join(root, 'data/congress/funding-ai-pacs-summary.json'), JSON.stringify(summary, null, 2) + '\n');

console.log({ totalGiven: summary.totalGiven, totalOutside: summary.totalOutside, membersGiven: summary.membersGiven, membersOutside: summary.membersOutside });
console.table(pacs.map((p) => ({ id: p.id, label: p.label.slice(0, 28), given: p.given, outside: p.outside, kind: p.outsideKind.slice(0, 22), members: p.members })));
