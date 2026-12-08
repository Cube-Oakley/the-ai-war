#!/usr/bin/env node
// Builds the employer-linked money files from the FEC 2026-cycle bulk extract: one
// pass per employer, all columns built the same way.
//
// Inputs (cached, all local):
//   data/congress/cache/itcont-<employer>-2026.txt   itemized individual receipts whose
//                                                    contributor employer matches the company
//   data/congress/cache/fec-2026-committees.tsv      committee -> candidate links
//   bulk-data/itpas2.txt                             committee transactions, for the company PAC
//   data/congress/roster.json                        bioguide -> FEC candidate ids
//
// A gift counts at the committee that received it. Joint fundraising funds are filed as their
// own committees, and this bulk file carries almost none of their disbursements, so a victory
// fund's money stays at the fund rather than being split across members on a guess.
//
// Outputs, per employer:
//   data/congress/funding-<id>-members.tsv     employee gifts that reached a sitting member
//   data/congress/funding-<id>-pac.tsv         the company PAC's contributions, if it has one
//   data/congress/funding-<id>.tsv             every recipient committee, most money first
//   data/congress/funding-<id>-summary.json    org-level totals and top donors
//
// One reported gift can appear several times in itcont: the conduit's filing, the campaign's
// filing of the earmark, and in-kind earmark lines. A gift is therefore donor + date + amount +
// beneficiary committee, which collapses those pass-through rows but keeps genuinely separate
// gifts to different committees.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const read = (p) => readFile(path.join(root, p), 'utf8');

const EMPLOYERS = [
  {
    id: 'openai',
    label: 'OpenAI',
    cache: 'data/congress/cache/itcont-openai-2026.txt',
    pac: null,
  },
  {
    id: 'anthropic',
    label: 'Anthropic',
    cache: 'data/congress/cache/itcont-anthropic-2026.txt',
    // Anthropic PBC's federal PAC. Its contributions are its own money, not employees' money.
    pac: { id: 'C00946111', label: 'AnthroPAC' },
  },
];

const CONDUIT = /ACTBLUE|WINRED|GIVEWISE|GIVE$|CONDUIT/i;
const isCommitteeId = (s) => /^C[0-9]{8}$/.test(String(s ?? ''));
const money = (n) => n.toFixed(2);
const isoDate = (mdy) => `${mdy.slice(4)}-${mdy.slice(0, 2)}-${mdy.slice(2, 4)}`;
const memoCommittees = (memo) => [...String(memo).matchAll(/C[0-9]{8}/g)].map((m) => m[0]);

const committees = new Map(); // committee id -> { name, candidateId, candidate }
for (const line of (await read('data/congress/cache/fec-2026-committees.tsv')).trim().split('\n').slice(1)) {
  const [id, name, candidateId, candidate] = line.split('\t');
  const entry = committees.get(id) || { name, candidateId: '', candidate: '' };
  if (candidateId) { entry.candidateId = candidateId; entry.candidate = candidate; }
  committees.set(id, entry);
}

const roster = JSON.parse(await read('data/congress/roster.json'));
const memberByFec = new Map();
for (const m of roster.members) for (const id of m.fec || []) memberByFec.set(id, m);

// A conduit reports the gift it passed on, naming the real recipient in the memo or OTHER_ID.
// The campaign reports the same gift with the conduit in OTHER_ID, so there the filer is the
// recipient. Reading OTHER_ID as the recipient whenever the memo says "earmarked" gets the
// campaign's own rows backwards, which is what silently parks conduit gifts on ActBlue.
function beneficiary(row) {
  const named = memoCommittees(row.memo);
  if (named.length) return named[0];
  const filer = committees.get(row.committeeId);
  if (isCommitteeId(row.otherId) && filer && CONDUIT.test(filer.name)) return row.otherId;
  return row.committeeId;
}

for (const employer of EMPLOYERS) {
  const rows = (await read(employer.cache)).trim().split('\n').map((line) => {
    const f = line.split('|');
    return {
      committeeId: f[0],
      donor: (f[7] || '').trim().toUpperCase(),
      date: f[13],            // MMDDYYYY
      amount: +f[14] || 0,
      otherId: f[15],
      memo: f[19] || '',
    };
  });

  const gifts = new Map();
  for (const row of rows) {
    const to = beneficiary(row);
    const key = [row.donor, row.date, row.amount.toFixed(2), to].join('|');
    const existing = gifts.get(key);
    if (existing) { existing.rows += 1; continue; }
    gifts.set(key, { donor: row.donor, date: row.date, amount: row.amount, committeeId: to, rows: 1 });
  }

  const perMember = new Map();
  const perCommittee = new Map();
  const donors = new Map();
  let giftTotal = 0;
  for (const g of gifts.values()) {
    giftTotal += g.amount;
    if (!donors.has(g.donor)) donors.set(g.donor, { donor: g.donor, amount: 0, gifts: 0 });
    const d = donors.get(g.donor);
    d.amount += g.amount; d.gifts += 1;

    const c = perCommittee.get(g.committeeId) || { ...committees.get(g.committeeId), id: g.committeeId, donors: new Set(), gifts: 0, amount: 0 };
    c.donors.add(g.donor); c.gifts += 1; c.amount += g.amount;
    perCommittee.set(g.committeeId, c);

    const member = memberByFec.get(c.candidateId);
    if (!member) continue;
    const p = perMember.get(member.bioguide) || { bioguide: member.bioguide, name: member.name, donors: new Set(), gifts: 0, amount: 0, committees: new Set() };
    p.donors.add(g.donor); p.gifts += 1; p.amount += g.amount; p.committees.add(g.committeeId);
    perMember.set(member.bioguide, p);
  }

  const members = [...perMember.values()].sort((a, b) => b.amount - a.amount);
  await writeFile(path.join(root, `data/congress/funding-${employer.id}-members.tsv`),
    ['bioguide\tname\tpeople\tcontributions\tamount_usd',
      ...members.map((p) => [p.bioguide, p.name.replace(/\t/g, ' '), p.donors.size, p.gifts, money(p.amount)].join('\t'))].join('\n') + '\n');

  const committeeRows = [...perCommittee.values()].sort((a, b) => b.amount - a.amount);
  await writeFile(path.join(root, `data/congress/funding-${employer.id}.tsv`),
    ['committee_id\tcommittee\tpeople\tcontributions\tamount_usd\tcandidate\tmember',
      ...committeeRows.map((c) => [c.id, String(c.name ?? '?').replace(/\t/g, ' '), c.donors.size, c.gifts, money(c.amount), c.candidate || '', memberByFec.get(c.candidateId)?.bioguide || ''].join('\t'))].join('\n') + '\n');

  // The company's own PAC: 24K contributions to candidate committees, keyed by candidate id.
  let pac = null;
  if (employer.pac) {
    const per = new Map();
    let pacTotal = 0;
    for (const line of (await read('bulk-data/itpas2.txt')).split('\n')) {
      if (!line) continue;
      const f = line.split('|');
      if (f[0] !== employer.pac.id || f[5] !== '24K') continue;
      pacTotal += +f[14] || 0;
      const member = memberByFec.get(f[16]);
      if (!member) continue;
      const e = per.get(member.bioguide) || { bioguide: member.bioguide, name: member.name, contributions: 0, amount: 0 };
      e.contributions += 1; e.amount += +f[14] || 0;
      per.set(member.bioguide, e);
    }
    const lines = [...per.values()].sort((a, b) => b.amount - a.amount);
    await writeFile(path.join(root, `data/congress/funding-${employer.id}-pac.tsv`),
      ['bioguide\tname\tcontributions\tamount_usd',
        ...lines.map((p) => [p.bioguide, p.name.replace(/\t/g, ' '), p.contributions, money(p.amount)].join('\t'))].join('\n') + '\n');
    pac = { label: employer.pac.label, id: employer.pac.id, contributions: lines.reduce((n, p) => n + p.contributions, 0), amount: +money(lines.reduce((n, p) => n + p.amount, 0)), total: +money(pacTotal), members: lines.length };
  }

  const dates = rows.map((r) => isoDate(r.date)).sort();
  const attributed = members.reduce((n, p) => n + p.amount, 0);
  const summary = {
    employer: employer.label,
    checked: '2026-12-05',
    cycle: { from: dates[0], to: dates[dates.length - 1] },
    rawRows: rows.length,
    gifts: gifts.size,
    donors: donors.size,
    committees: committeeRows.length,
    total: +money(giftTotal),
    attributed: { members: members.length, gifts: members.reduce((n, p) => n + p.gifts, 0), amount: +money(attributed) },
    topDonors: [...donors.values()].sort((a, b) => b.amount - a.amount).slice(0, 3).map((d) => ({ donor: d.donor, amount: +money(d.amount), gifts: d.gifts })),
    pac,
    source: 'https://www.fec.gov/data/browse-data/?tab=bulk-data',
  };
  await writeFile(path.join(root, `data/congress/funding-${employer.id}-summary.json`), JSON.stringify(summary, null, 2) + '\n');

  console.log({ employer: employer.label, members: members.length, attributed: summary.attributed.amount, total: summary.total, donors: summary.donors, pac: pac && `${pac.label} $${pac.amount} to ${pac.members} members` });
}
