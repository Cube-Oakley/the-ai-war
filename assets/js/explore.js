(function () {
  'use strict';

  const DATA = window.CONGRESS;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  const byId = new Map(DATA.members.map((m) => [m.bioguide, m]));
  const state = { q: '', chamber: 'all', party: 'all', record: 'all', sort: 'record' };
  const measures = Object.values(DATA.aiBills.bills);
  const votesByKey = new Map(DATA.aiBills.votes.map(v => [v.key, v]));
  const search = $('#member-search');
  const initialBill = new URLSearchParams(location.search).get('bill');
  if (measures.some(bill => bill.id === initialBill)) search.value = state.q = initialBill;

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const fmtDate = (iso) => {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(iso || '');
    if (!m) return iso || '';
    const [, y, mo, d] = m;
    if (!mo) return y;
    const month = MONTHS[Number(mo) - 1] || mo;
    return d ? `${month} ${Number(d)}, ${y}` : `${month} ${y}`;
  };
  const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 });
  const fmtMoney = n => n ? dollars.format(n) : '—';
  const initials = (m) => `${(m.first || '')[0] || ''}${(m.last || '')[0] || ''}`.toUpperCase();
  const scoreLabel = (s) => s <= -75 ? 'closed by conviction' : s <= -25 ? 'leans closed' : s < 25 ? 'mixed' : s < 75 ? 'leans open' : 'open by conviction';
  const scoreClass = (s) => s === null ? 'is-none' : s <= -25 ? 'closed' : s >= 25 ? 'open' : 'mixed';
  const partyLetter = (p) => p === 'Democrat' ? 'D' : p === 'Republican' ? 'R' : p === 'Independent' ? 'I' : '?';
  const displayName = (m) => m.knownAs || m.name;
  const seat = (m) => m.chamber === 'Senate' ? `Senate · ${m.state}` : `House · ${m.state}${m.district ? '-' + m.district : ''}${m.delegate ? ' · delegate' : ''}`;

  function avatar(m, cls) {
    if (m.photo) return `<span class="${cls}"><img src="${esc(m.photo)}" alt="" loading="lazy" /></span>`;
    return `<span class="${cls}" aria-hidden="true">${esc(initials(m))}</span>`;
  }

  function renderStats() {
    const c = DATA.counts;
    $('#senate-count').textContent = c.senate;
    $('#house-count').textContent = c.house;
    $('#explore-stats').innerHTML = [
      `<span class="stat-pill"><b>${c.total}</b> members</span>`,
      `<span class="stat-pill"><b>${c.senate}</b> Senate · <b>${c.house}</b> House</span>`,
      `<span class="stat-pill"><b>${c.scored}</b> scored from evidence</span>`,
      `<span class="stat-pill"><b>${c.ungraded}</b> ungraded</span>`,
      `<span class="stat-pill is-accent"><b>${c.withAnthropicMoney}</b> with Anthropic-linked money</span>`,
      `<span class="stat-pill is-accent"><b>${c.withOpenAIMoney}</b> with OpenAI-linked money</span>`,
      `<span class="stat-pill is-accent"><b>${c.withAiPacMoney}</b> with AI-policy PAC money</span>`,
      `<span class="stat-pill"><b>${c.withAiBillSponsored}</b> sponsored an AI bill</span>`,
      `<span class="stat-pill is-accent"><b>${c.withBillLean}</b> with a bill score</span>`,
    ].join('');
  }

  function voteLink(v) {
    const committee = v.key === 'house-ec-2026-6';
    const url = committee
      ? 'https://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote006-20260916.pdf'
      : /^house-\d{4}-\d+$/.test(v.key)
        ? `https://clerk.house.gov/Votes/${v.date.slice(0, 4)}${v.roll}` : '';
    const label = `${committee ? 'Committee' : esc(v.chamber)} roll call ${esc(v.roll)}`;
    return url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : label;
  }

  function aiBillCard() {
    const b = DATA.aiBills;
    const c = DATA.counts;
    if (!b) return '';
    const votes = b.votes.map(v => `<tr><td><a href="?bill=${esc(v.bill)}#members">${esc(v.bill)}</a> · ${fmtDate(v.date)}<br />${voteLink(v)}</td>
      <td>${v.yea}–${v.nay}<br /><span class="snap-dim">${v.notVoting} did not vote</span></td></tr>`).join('');
    return `
        <div class="snap-card" id="snap-ai-bills">
          <h3>AI bills &amp; votes <span>119th Congress · CRS Bill Status</span></h3>
          <p class="snap-big">${Object.keys(b.bills).length}</p>
          <p class="snap-sub">AI measures introduced · ${b.house} House · ${b.senate} Senate</p>
          <dl class="snap-facts">
            <div><dt>Members sponsoring one</dt><dd>${DATA.counts.withAiBillSponsored}</dd></div>
            <div><dt>Members cosponsoring one</dt><dd>${DATA.counts.withAiBillCosponsored}</dd></div>
            <div><dt>Cosponsorships</dt><dd>${b.cosponsorLinks}</dd></div>
            <div><dt>Bills reviewed for access</dt><dd>${b.graded}</dd></div>
            <div><dt>Floor votes</dt><dd>${b.withVotes}</dd></div>
          </dl>
          <p class="snap-note">We used CRS titles and subjects, plus a review of section 6 of S. 6088 on AI models. The table includes floor votes and the Energy and Commerce Committee vote on H.R. 10152.</p>
          <table class="snap-table"><thead><tr><th>Vote</th><th>Tally</th></tr></thead><tbody>${votes}</tbody></table>
          <p class="snap-note">Bill scores across members fall into three bands. ${c.withBillLeanClosed} lean closed, ${c.withBillLeanMixed} are mixed and ${c.withBillLeanOpen} lean open. Updated ${fmtDate(b.generated)}.</p>
        </div>`;
  }

  function renderMoneySnapshot() {
    const c = DATA.counts;
    const a = DATA.anthropic;
    const o = DATA.openai;
    const p = DATA.aiPacs;
    if (!o || !a) return;
    const top = o.top.map((r) => `<tr><td>${esc(r.committee)}</td><td>${fmtMoney(r.amount)}</td></tr>`).join('');
    const pacRows = (p?.pacs || []).filter((r) => r.given > 0 || r.outside > 0)
      .sort((a, b) => b.given - a.given || b.outside - a.outside)
      .map((r) => `<tr><td>${esc(r.name)}</td><td>${r.given ? fmtMoney(r.given) : '—'}</td><td>${r.outside ? fmtMoney(r.outside) : '—'}</td></tr>`).join('');
    $('#money-snapshot-body').innerHTML = `
      <div class="snap-grid">
        <div class="snap-card">
          <h3>Anthropic <span>FEC 2026 cycle · bulk file 29 Nov</span></h3>
          <p class="snap-big">${c.withAnthropicMoney} <span>members</span></p>
          <p class="snap-sub">with employee gifts or AnthroPAC money</p>
          <dl class="snap-facts">
            <div><dt>Employees' gifts reaching members</dt><dd>${fmtMoney(c.anthropicEmployeesTotal)}</dd></div>
            <div><dt>AnthroPAC to members</dt><dd>${fmtMoney(c.anthropicPacTotal)}</dd></div>
            <div><dt>All itemized gifts, ${a.donors} donors</dt><dd>${fmtMoney(a.total)}</dd></div>
          </dl>
          <p class="snap-note">Employee gifts are people's own money, not company donations. AnthroPAC is the committee's money; the two are kept separate. A gift to a victory fund stays at the fund: this bulk file carries almost none of the funds' own disbursements.</p>
        </div>
        <div class="snap-card">
          <h3>OpenAI <span>FEC 2026 cycle · bulk file 29 Nov</span></h3>
          <p class="snap-big">${o.attributed.members} <span>members</span></p>
          <p class="snap-sub">received gifts from people who list OpenAI as their employer</p>
          <dl class="snap-facts">
            <div><dt>Reached sitting members</dt><dd>${fmtMoney(o.attributed.amount)}</dd></div>
            <div><dt>All itemized gifts, ${o.donors} donors</dt><dd>${fmtMoney(o.total)}</dd></div>
            <div><dt>Recipient committees</dt><dd>${o.committees}</dd></div>
            <div><dt>Receipts dated</dt><dd>${esc(o.cycle.from)} → ${esc(o.cycle.to)}</dd></div>
          </dl>
          <p class="snap-note">${fmtMoney(o.topDonors[0].amount)} of that is one person, ${esc(o.topDonors[0].donor)}, split between two super PACs. Top recipient committees:</p>
          <table class="snap-table"><thead><tr><th>Committee</th><th>Amount</th></tr></thead><tbody>${top}</tbody></table>
          <p class="snap-note">Employee money, not OpenAI company money. Gifts routed through ActBlue with no named beneficiary stay unattributed.</p>
        </div>
        ${aiBillCard()}
        <div class="snap-card">
          <h3>AI-policy PACs <span>FEC 2026 cycle · bulk file 29 Nov</span></h3>
          <p class="snap-big">${c.withAiPacMoney} <span>members</span></p>
          <p class="snap-sub">took contributions from PACs whose money is about AI policy</p>
          <dl class="snap-facts">
            <div><dt>Contributions to members' committees</dt><dd>${fmtMoney(c.aiPacTotal)}</dd></div>
            <div><dt>Outside spending naming a candidate</dt><dd>${fmtMoney(p?.totalOutside || 0)}</dd></div>
          </dl>
          <p class="snap-note">Industry employee gifts and PAC money are different evidence: a PAC gives in the name of a cause. Largest by dollars in this file:</p>
          <table class="snap-table"><thead><tr><th>Committee</th><th>Given</th><th>Outside</th></tr></thead><tbody>${pacRows}</tbody></table>
          <p class="snap-note">Leading the Future and Public First Action show no contributions here — one files its spending as independent expenditures elsewhere, the other is a 501(c)(4) that cannot give to candidates.</p>
        </div>
      </div>
      <p class="fineprint">Sources: employer gifts and company PAC money from the FEC 2026-cycle
        <a href="${esc(o.source)}" target="_blank" rel="noopener">bulk files</a> (individual receipts and committee transactions, 29 Nov 2026 file), matched by candidate committee; checked ${esc(o.checked)}.
        Money is context, not a verdict.</p>`;
  }

  function voteLabel(position) {
    return position === 'Not Voting' ? 'Did not vote' : position;
  }

  // Match bill numbers exactly. A search for S. 608 should not match S. 6088.
  function billMatches(q) {
    const matches = new Map();
    if (!q) return matches;
    const number = q.replace(/[.\s]/g, '').toUpperCase();
    const ids = new Set(measures.filter(bill => bill.id === number ||
      (q.length >= 3 && norm(bill.title).includes(q))).map(bill => bill.id));
    if (!ids.size) return matches;
    for (const { bioguide, record } of DATA.members) {
      const hits = [];
      const add = (id, label) => {
        if (ids.has(id)) hits.push(`${id} · ${label}`);
      };
      for (const { bill } of record.sponsored) add(bill, 'Sponsor');
      for (const { bill } of record.cosponsorships) add(bill, 'Cosponsor');
      for (const { key, position } of record.votes) add(votesByKey.get(key).bill, voteLabel(position));
      if (hits.length) matches.set(bioguide, hits.slice(0, 2).join(' / ') + (hits.length > 2 ? ' …' : ''));
    }
    return matches;
  }

  function filtered(matches) {
    const q = norm(state.q.trim());
    let rows = DATA.members.filter((m) => {
      if (state.chamber !== 'all' && m.chamber !== state.chamber) return false;
      if (state.party !== 'all' && m.party !== state.party) return false;
      if (state.record === 'scored' && m.score === null) return false;
      if (state.record === 'none' && m.score !== null) return false;
      if (state.record === 'bill-lean' && !m.record?.lean) return false;
      if (!q) return true;
      const hay = norm([displayName(m), m.name, seat(m), m.party, m.first, m.last].join(' '));
      return hay.includes(q) || matches.has(m.bioguide);
    });
    const byName = (a, b) => a.last.localeCompare(b.last) || a.first.localeCompare(b.first);
    if (state.sort === 'name') rows.sort(byName);
    else if (state.sort === 'stance') rows.sort((a, b) => (a.score ?? 999) - (b.score ?? 999) || byName(a, b));
    else if (state.sort === 'money') rows.sort((a, b) => (b.funding.anthropicEmployees + b.funding.anthropicPac) - (a.funding.anthropicEmployees + a.funding.anthropicPac) || byName(a, b));
    else if (state.sort === 'openai-money') rows.sort((a, b) => b.funding.openaiEmployees - a.funding.openaiEmployees || byName(a, b));
    else if (state.sort === 'bill-lean') rows.sort((a, b) => (a.record?.lean?.score ?? 999) - (b.record?.lean?.score ?? 999) || byName(a, b));
    else rows.sort((a, b) => {
      if ((a.score === null) !== (b.score === null)) return a.score === null ? 1 : -1;
      if (a.score !== null && b.score !== null && a.score !== b.score) return a.score - b.score;
      return byName(a, b);
    });
    return rows;
  }

  function rowHtml(m, match) {
    const score = m.score;
    const showAverage = state.sort === 'bill-lean' || state.record === 'bill-lean';
    const billScore = m.record.lean?.score;
    const average = showAverage && billScore != null
      ? `Bill score ${billScore > 0 ? '+' : ''}${billScore}` : '';
    const extra = [match, average].filter(Boolean).join(' · ');
    const scoreCls = scoreClass(score);
    const scoreInner = score === null
      ? `<span class="score-pill is-none">—</span><span class="score-label">ungraded</span>`
      : `<span class="score-pill ${scoreCls}"><b>${score}</b></span><span class="score-label">${scoreLabel(score)}</span>`;
    const f = m.funding;
    const people = (n) => `${n} ${n === 1 ? 'person' : 'people'}`;
    const anthropicBits = [
      f.anthropicEmployees > 0 ? `<span class="employee"><b>${fmtMoney(f.anthropicEmployees)}</b> · ${people(f.anthropicPeople)}</span>` : '',
      f.anthropicPac > 0 ? `<span class="pac">PAC ${fmtMoney(f.anthropicPac)}</span>` : '',
    ].filter(Boolean).join(' ');
    const openaiBits = f.openaiEmployees > 0
      ? `<span class="money-line"><span class="ml-src">OpenAI</span><span class="employee"><b>${fmtMoney(f.openaiEmployees)}</b> · ${people(f.openaiPeople)}</span></span>`
      : '';
    const money = anthropicBits || openaiBits
      ? `${anthropicBits ? `<span class="money-line"><span class="ml-src">Anthropic</span>${anthropicBits}</span>` : ''}${openaiBits}`
      : `<span class="none">—</span>`;
    return `<button class="member-row${score === null ? ' is-unscored' : ''}" type="button" data-id="${esc(m.bioguide)}" aria-label="${esc(m.name)}, ${esc(seat(m))}. ${esc(extra)} ${score === null ? 'Personal score pending.' : 'AI stance ' + score + ', ' + scoreLabel(score) + '.'} Open details.">
      <span class="m-person">${avatar(m, 'm-avatar')}<span><span class="m-name">${esc(displayName(m))}</span>
        <span class="m-sub">${esc(seat(m))}${m.record.sponsored.length ? ` · ${m.record.sponsored.length} AI ${m.record.sponsored.length === 1 ? 'bill' : 'bills'} sponsored` : ''}</span>
        ${extra ? `<span class="m-sub m-bill">${esc(extra)}</span>` : ''}
      </span></span>
      <span class="m-party"><span class="party-badge ${partyLetter(m.party)}">${partyLetter(m.party)}</span></span>
      <span class="m-money">${money}</span>
      <span class="m-score">${scoreInner}</span>
      <span class="m-arrow" aria-hidden="true">›</span>
    </button>`;
  }

  function render() {
    const matches = billMatches(norm(state.q.trim()));
    const rows = filtered(matches);
    $('#member-list').innerHTML = rows.map(m => rowHtml(m, matches.get(m.bioguide))).join('');
    $('#member-empty').hidden = rows.length !== 0;
    $('#result-count').innerHTML = `<b>${rows.length}</b> of ${DATA.members.length} members`;
    $('#member-clear').hidden = !state.q;
  }


  // Bill scores are separate from the personal assessment at the top of the panel.
  const billTypes = {
    HR: 'house-bill', S: 'senate-bill', HRES: 'house-resolution', SRES: 'senate-resolution',
    HJRES: 'house-joint-resolution', SJRES: 'senate-joint-resolution',
    HCONRES: 'house-concurrent-resolution', SCONRES: 'senate-concurrent-resolution',
  };
  function recordBlock(m) {
    const b = DATA.aiBills;
    const r = m.record;
    if (!b || !r) return '';
    function billLine(id, date, role, note = '') {
      const bill = b.bills[id];
      const grade = b.stance[id];
      const url = `https://www.congress.gov/bill/119th-congress/${billTypes[bill.type]}/${bill.number}`;
      const badge = grade && grade.leaning !== 'none'
        ? `<span class="stance ${esc(grade.leaning)}">${esc(grade.leaning)} ${grade.score > 0 ? '+' : ''}${grade.score}</span>`
        : '';
      const why = grade?.why ? `<details class="bill-why"><summary>Why this bill scored ${grade.score > 0 ? '+' : ''}${grade.score}</summary>
        <p>${esc(grade.why)}</p><a href="?bill=${esc(id)}#members">See all member records for ${esc(id)}</a></details>` : '';
      return `<li class="mp-action">
        <span class="mp-date">${esc(role)} · ${fmtDate(date)}</span>
        <b><a href="${esc(url)}" target="_blank" rel="noopener">${esc(id)}</a>${badge}</b>
        <span>${esc(bill.title)}</span>${note}${why}
      </li>`;
    }
    const recentFirst = (a, b) => b.date.localeCompare(a.date);
    const sponsored = r.sponsored.slice().sort(recentFirst).map(({ bill, date }) => {
      const outcome = b.bills[bill].latestAction;
      return billLine(bill, date, 'Sponsored', outcome ? `<span class="src">${esc(outcome)}</span>` : '');
    }).join('');
    const cosponsored = r.cosponsorships.slice().sort(recentFirst).map(({ bill, date }) =>
      billLine(bill, date, 'Cosponsored')).join('');
    const votes = r.votes.map(({ key, position }) => ({
      ...votesByKey.get(key), position,
    })).sort(recentFirst).map(v => {
      const position = voteLabel(v.position);
      const label = v.key === 'house-ec-2026-6' ? 'Committee vote' : 'Floor vote';
      return billLine(v.bill, v.date, label, `<span class="vote-result">${esc(position)} · ${esc(v.result)} ${v.yea}–${v.nay}</span>
        <span class="src">${esc(v.question)} · ${voteLink(v)}</span>`);
    }).join('');
    const lean = r.lean;
    const count = new Set(lean?.bills.map(item => item.bill)).size;
    const leanLine = lean
      ? `<p class="mp-lean">Bill score <b>${lean.score > 0 ? '+' : ''}${lean.score}</b> (${scoreLabel(lean.score)}) from ${count} graded ${count === 1 ? 'measure' : 'measures'}. It reflects sponsorships, cosponsorships and recorded votes.</p>`
      : '';
    return `<div class="mp-section mp-record"><h3>AI bills and votes</h3>${leanLine}
      ${sponsored ? `<ul class="mp-actions">${sponsored}</ul>` : '<p>No sponsored AI measures in this collection.</p>'}
      ${cosponsored ? `<details class="cosponsored"><summary>${r.cosponsored} cosponsored ${r.cosponsored === 1 ? 'measure' : 'measures'}</summary><ul class="mp-actions">${cosponsored}</ul></details>` : '<p>No cosponsored measures in this collection.</p>'}
      ${votes ? `<ul class="mp-actions">${votes}</ul>` : '<p>No individual roll call on file for these measures.</p>'}
      <p class="fineprint">We reviewed ${b.graded} of ${Object.keys(b.bills).length} measures for their effect on access.
        <a href="${esc(b.source)}" target="_blank" rel="noopener">CRS Bill Status</a> updated ${fmtDate(b.generated)}.
        A bill score alone cannot establish a personal position.</p>
    </div>`;
  }

  function panelHtml(m) {
    const f = m.funding;
    const score = m.score;
    const scoreCls = scoreClass(score);
    const billLean = m.record?.lean;
    const scoreBlock = score === null
      ? `<div class="mp-score"><span class="score-pill is-none">—</span><div class="score-why"><b>Personal score pending</b>${billLean ? `<br />Bill score <b>${billLean.score > 0 ? '+' : ''}${billLean.score}</b> — ${esc(scoreLabel(billLean.score))}.` : ''}<br />A personal assessment needs its own review of dated evidence.</div></div>`
      : `<div class="mp-score"><span class="score-pill ${scoreCls}"><b>${score}</b></span>
          <div class="score-why">${esc(scoreLabel(score))}${m.confidence ? ` · ${esc(m.confidence)} confidence` : ''}
            ${m.previous ? `<br />Previous score <b>${m.previous.stance > 0 ? '+' : ''}${m.previous.stance}</b> on ${fmtDate(m.previous.updated)}` : ''}
          </div></div>`;

    const actions = (m.actions || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const actionHtml = actions.map((a) => {
      const src = (a.src || []).map((i) => m.sources[i]).filter(Boolean)
        .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.publisher || s.title)}</a>`).join(', ');
      return `<li class="mp-action"><span class="mp-date">${esc(a.date)}</span><b>${esc(a.title)}</b><span>${esc(a.detail)}${src ? ` <span class="src">${src}</span>` : ''}</span></li>`;
    }).join('');
    const reasons = (m.reasons || []).map((r) => `<p>· ${esc(r)}</p>`).join('');

    const fundingRows = [
      `<div><span>Anthropic employees (own money)</span><b>${fmtMoney(f.anthropicEmployees)}</b></div>`,
      `<div><span>Employees giving</span><b>${f.anthropicPeople || '—'}</b></div>`,
      `<div><span>AnthroPAC to the campaign</span><b>${fmtMoney(f.anthropicPac)}</b></div>`,
      `<div><span>OpenAI employees (own money)</span><b>${fmtMoney(f.openaiEmployees)}</b></div>`,
      `<div><span>Employees giving</span><b>${f.openaiPeople || '—'}</b></div>`,
      ...(f.aiPacPacs || []).map((r) => `<div><span>${esc(r.pac)}</span><b>${fmtMoney(r.amount)}</b></div>`),
      ...((f.aiPacOutside || []).length ? [`<div><span>Outside spending naming them</span><b>${fmtMoney(f.aiPacOutsideAmount)}</b></div>`] : []),
    ].join('');

    const links = [
      m.profileId ? `<a href="index.html#${esc(m.profileId)}">View on the chart</a>` : '',
      m.officialUrl ? `<a href="${esc(m.officialUrl)}" target="_blank" rel="noopener">Official site</a>` : '',
      m.wikipedia ? `<a href="https://en.wikipedia.org/wiki/${encodeURIComponent(m.wikipedia)}" target="_blank" rel="noopener">Wikipedia</a>` : '',
      m.govtrack ? `<a href="https://www.govtrack.us/congress/members/${encodeURIComponent((m.wikipedia || m.name).replace(/ /g, '_'))}/${m.govtrack}" target="_blank" rel="noopener">GovTrack</a>` : '',
    ].filter(Boolean).join('');

    return `
      <div class="mp-head"><span class="eyebrow">Member dossier</span><button class="mp-close" id="mp-close" type="button" aria-label="Close">×</button></div>
      <div class="mp-identity">${avatar(m, 'mp-avatar')}<div><h2 class="mp-name" id="member-panel-title">${esc(displayName(m))}</h2><div class="mp-role">${esc(seat(m))} · ${esc(m.party)}</div></div></div>
      ${scoreBlock}
      ${m.summary ? `<div class="mp-section"><h3>Why this placement</h3><p>${esc(m.summary)}</p></div>` : ''}
      ${actions.length ? `<div class="mp-section"><h3>What they've done</h3><ul class="mp-actions">${actionHtml}</ul></div>` : ''}
      ${reasons ? `<div class="mp-section"><h3>Reasoning</h3>${reasons}</div>` : ''}
      ${recordBlock(m)}
      <div class="mp-section"><h3>Money</h3><div class="mp-funding">${fundingRows}<div class="src">FEC-derived, 2026 cycle through 29 Nov 2026. Employee gifts are people's own money, not company donations; PAC money is the committee's own money and is listed by PAC.</div></div></div>
      ${m.caution ? `<p class="mp-caution">${esc(m.caution)}</p>` : ''}
      ${m.lastChecked ? `<p class="fineprint">Position as of ${esc(fmtDate(m.lastChecked))}. That is the day this score was last judged, not the date of the newest action.</p>` : ''}
      <div class="mp-links">${links}</div>
      <div class="mp-section"><h3>Funding source</h3><p class="fineprint">Employer gifts, AnthroPAC and AI-policy PAC money from the FEC <a href="https://www.fec.gov/data/browse-data/?tab=bulk-data" target="_blank" rel="noopener">2026-cycle bulk files</a> · roster from <a href="https://github.com/unitedstates/congress-legislators" target="_blank" rel="noopener">unitedstates/congress-legislators</a>.</p></div>
    `;
  }

  let lastFocused = null;
  function openPanel(id) {
    const m = byId.get(id);
    if (!m) return;
    const panel = $('#member-panel');
    if (!panel.classList.contains('is-open')) lastFocused = document.activeElement;
    panel.innerHTML = panelHtml(m);
    panel.inert = false;
    panel.scrollTop = 0;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    $('#member-scrim').hidden = false;
    $('.explore-bar').inert = true;
    $('main').inert = true;
    document.body.style.overflow = 'hidden';
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    $('#mp-close').focus({ preventScroll: true });
    $('#mp-close').addEventListener('click', closePanel);
  }

  function closePanel() {
    const panel = $('#member-panel');
    if (!panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    panel.inert = true;
    $('#member-scrim').hidden = true;
    $('.explore-bar').inert = false;
    $('main').inert = false;
    document.body.style.overflow = '';
    if (byId.has(location.hash.slice(1))) history.replaceState(null, '', location.pathname + location.search);
    lastFocused?.focus({ preventScroll: true });
    panel.setAttribute('aria-hidden', 'true');
  }

  renderStats();
  renderMoneySnapshot();
  render();

  $('#member-list').addEventListener('click', (e) => {
    const row = e.target.closest('.member-row');
    if (row) openPanel(row.dataset.id);
  });

  let searchTimer;
  function updateSearch() {
    state.q = search.value;
    const url = new URL(location.href);
    const id = state.q.replace(/[.\s]/g, '').toUpperCase();
    if (measures.some(bill => bill.id === id)) url.searchParams.set('bill', id);
    else url.searchParams.delete('bill');
    if (url.href !== location.href) history.replaceState(null, '', url);
    render();
  }
  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(updateSearch, 80);
  });
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { search.value = ''; updateSearch(); search.blur(); }
  });
  $('#member-clear').addEventListener('click', () => { search.value = ''; updateSearch(); search.focus(); });
  // A link to the current measure can change only the hash, leaving an open
  // dossier on top of the results. Handle all in-page bill links consistently.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="?bill="]');
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clearTimeout(searchTimer);
    closePanel();
    for (const key of ['chamber', 'party', 'record']) {
      state[key] = 'all';
      $(`#${key}-filter`).value = 'all';
    }
    search.value = new URL(link.href).searchParams.get('bill');
    updateSearch();
    $('#members').scrollIntoView({ block: 'start' });
    search.focus({ preventScroll: true });
  });
  $('#chamber-filter').addEventListener('change', (e) => { state.chamber = e.target.value; render(); });
  $('#party-filter').addEventListener('change', (e) => { state.party = e.target.value; render(); });
  $('#record-filter').addEventListener('change', (e) => { state.record = e.target.value; render(); });
  $('#sort-filter').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('#member-scrim').addEventListener('click', closePanel);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });

  function followMemberLink() {
    const id = location.hash.slice(1);
    if (byId.has(id)) openPanel(id);
    else closePanel();
  }
  window.addEventListener('hashchange', followMemberLink);
  followMemberLink();
})();
