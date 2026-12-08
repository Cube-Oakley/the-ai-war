(function () {
  'use strict';

  const DATA = window.CONGRESS;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKD');
  const byId = new Map(DATA.members.map((m) => [m.bioguide, m]));
  const state = { q: '', chamber: 'all', party: 'all', record: 'all', sort: 'record' };

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const fmtDate = (iso) => {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(iso || '');
    if (!m) return iso || '';
    const [, y, mo, d] = m;
    if (!mo) return y;
    const month = MONTHS[Number(mo) - 1] || mo;
    return d ? `${month} ${Number(d)}, ${y}` : `${month} ${y}`;
  };
  const fmtMoney = (n) => {
    if (!n) return '—';
    if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
    if (n >= 1e3) return `$${Math.round(n / 1e3)}k`;
    return `$${Math.round(n)}`;
  };
  const initials = (m) => `${(m.first || '')[0] || ''}${(m.last || '')[0] || ''}`.toUpperCase();
  const scoreLabel = (s) => s <= -75 ? 'closed by conviction' : s <= -25 ? 'leans closed' : s < 25 ? 'mixed / undecided' : s < 75 ? 'leans open' : 'open by conviction';
  const partyLetter = (p) => p === 'Democrat' ? 'D' : p === 'Republican' ? 'R' : p === 'Independent' ? 'I' : '?';
  const displayName = (m) => m.knownAs || m.name;
  const seat = (m) => m.chamber === 'Senate' ? `Senate · ${m.state}` : `House · ${m.state}${m.district ? '-' + m.district : ''}${m.delegate ? ' · delegate' : ''}`;

  function avatar(m, cls) {
    if (m.photo) return `<span class="${cls}"><img src="${esc(m.photo)}" alt="" loading="lazy" /></span>`;
    return `<span class="${cls}" aria-hidden="true">${esc(initials(m))}</span>`;
  }

  function renderStats() {
    const c = DATA.counts;
    $('#explore-stats').innerHTML = [
      `<span class="stat-pill"><b>${c.total}</b> members</span>`,
      `<span class="stat-pill"><b>${c.senate}</b> Senate · <b>${c.house}</b> House</span>`,
      `<span class="stat-pill"><b>${c.scored}</b> scored from evidence</span>`,
      `<span class="stat-pill"><b>${c.noRecord}</b> no public AI record</span>`,
      `<span class="stat-pill is-accent"><b>${c.withAnthropicMoney}</b> with Anthropic-linked money</span>`,
      `<span class="stat-pill is-accent"><b>${c.withOpenAIMoney}</b> with OpenAI-linked money</span>`,
      `<span class="stat-pill is-accent"><b>${c.withAiPacMoney}</b> with AI-policy PAC money</span>`,
      `<span class="stat-pill"><b>${c.withAiBillSponsored}</b> sponsored an AI bill</span>`,
      `<span class="stat-pill is-accent"><b>${c.withBillLeanClosed}</b> bills point closed · <b>${c.withBillLeanOpen}</b> open</span>`,
    ].join('');
  }

  function aiBillCard() {
    const b = DATA.aiBills;
    if (!b) return '';
    const short = (id) => `${esc(id)}`;
    const votes = (b.votes || []).map((v) => `<tr><td>${esc(v.date)}<br /><span class="snap-dim">${esc(v.bill)}</span></td><td>${v.yea}–${v.nay}<br /><span class="snap-dim">${esc(v.result)}</span></td></tr>`).join('');
    return `
        <div class="snap-card" id="snap-ai-bills">
          <h3>AI bills &amp; votes <span>119th Congress · CRS Bill Status</span></h3>
          <p class="snap-big">${Object.keys(b.bills).length}</p>
          <p class="snap-sub">AI measures introduced · ${b.house} House · ${b.senate} Senate</p>
          <dl class="snap-facts">
            <div><dt>Members sponsoring one</dt><dd>${DATA.counts.withAiBillSponsored}</dd></div>
            <div><dt>Members cosponsoring one</dt><dd>${DATA.counts.withAiBillCosponsored}</dd></div>
            <div><dt>Sponsor/cosponsor links</dt><dd>${b.cosponsorLinks}</dd></div>
            <div><dt>Recorded votes</dt><dd>${b.votes.length}</dd></div>
          </dl>
          <p class="snap-note">A measure counts as AI when one of its own titles or subjects says so; titles that only cover a portion of an omnibus are ignored. ${b.withVotes} have a floor roll call. The table also includes a committee markup the clerk's floor files do not carry:</p>
          <table class="snap-table"><thead><tr><th>Vote</th><th>Tally</th></tr></thead><tbody>${votes}</tbody></table>
          <p class="snap-note">Vote tallies are counted from each chamber's own roll-call file and checked against the totals it publishes. Sponsorship is not a position on open vs closed access — it says what a member is working on.</p>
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

  function filtered() {
    const q = norm(state.q.trim());
    let rows = DATA.members.filter((m) => {
      if (state.chamber !== 'all' && m.chamber !== state.chamber) return false;
      if (state.party !== 'all' && m.party !== state.party) return false;
      if (state.record === 'scored' && m.score === null) return false;
      if (state.record === 'none' && m.score !== null) return false;
      if (state.record === 'bill-lean' && !m.record?.lean) return false;
      if (!q) return true;
      const hay = norm([displayName(m), m.name, m.state, m.party, m.chamber, m.district, m.first, m.last].join(' '));
      return hay.includes(q);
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

  function rowHtml(m) {
    const score = m.score;
    const scoreCls = score === null ? 'is-none' : score < 0 ? 'closed' : score > 0 ? 'open' : 'mixed';
    const scoreInner = score === null
      ? `<span class="score-pill is-none">—</span><span class="score-label">no record yet</span>`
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
    return `<button class="member-row${score === null ? ' is-unscored' : ''}" type="button" data-id="${esc(m.bioguide)}" aria-label="${esc(m.name)}, ${esc(seat(m))}. ${score === null ? 'No public AI record yet.' : 'AI stance ' + score + ', ' + scoreLabel(score) + '.'} Open details.">
      <span class="m-person">${avatar(m, 'm-avatar')}<span><span class="m-name">${esc(displayName(m))}</span><span class="m-sub">${esc(seat(m))}${m.record && m.record.sponsored.length ? ` · ${m.record.sponsored.length} AI ${m.record.sponsored.length === 1 ? 'bill' : 'bills'} sponsored` : ''}</span></span></span>
      <span class="m-party"><span class="party-badge ${partyLetter(m.party)}">${partyLetter(m.party)}</span></span>
      <span class="m-money">${money}</span>
      <span class="m-score">${scoreInner}</span>
      <span class="m-arrow" aria-hidden="true">›</span>
    </button>`;
  }

  function render() {
    const rows = filtered();
    $('#member-list').innerHTML = rows.map(rowHtml).join('');
    $('#member-empty').hidden = rows.length !== 0;
    $('#result-count').innerHTML = `<b>${rows.length}</b> of ${DATA.members.length} members`;
    $('#member-clear').hidden = !state.q;
  }

  // Sponsored/cosponsored AI bills, how each one cuts on the access axis, and the
  // recorded votes on AI bills.
  function recordBlock(m) {
    const b = DATA.aiBills;
    const r = m.record;
    if (!b || !r) return '';
    const stances = b.stance || {};
    const billOf = (id) => b.bills[id] || { id, title: id };
    const chip = (id) => {
      const s = stances[id];
      if (!s || s.leaning === 'none') return '';
      return ` <span class="stance ${s.leaning}">${s.leaning} ${s.score > 0 ? '+' : ''}${s.score}</span>`;
    };
    const sponsored = r.sponsored.slice()
      .sort((a, b2) => String(billOf(b2.bill).introduced).localeCompare(String(billOf(a.bill).introduced)))
      .map((r2) => {
        const bill = billOf(r2.bill);
        const outcome = bill.latestAction && /passed|became law|agreed to/i.test(bill.latestAction) ? bill.latestAction : '';
        return `<li class="mp-action"><span class="mp-date">${esc(bill.introduced || r2.date)}</span><b>${esc(bill.id)}</b>${chip(bill.id)}<span>${esc(bill.title)}${outcome ? ` <span class="src">${esc(outcome)}</span>` : ''}</span></li>`;
      }).join('');
    const votes = r.votes
      .map((v) => ({ position: v.position, vote: b.votes.find((x) => x.key === v.key) }))
      .filter((x) => x.vote)
      .sort((a, b2) => String(b2.vote.date).localeCompare(String(a.vote.date)))
      .map(({ position, vote: v }) => {
        const bill = billOf(v.bill);
        return `<li class="mp-action"><span class="mp-date">${esc(v.date)}</span><b>${esc(bill.id)}</b>${chip(bill.id)}<span>${esc(v.question)} — voted <b>${esc(position)}</b>, ${v.yea}–${v.nay} (${esc(String(v.result).toLowerCase())})</span></li>`;
      }).join('');
    const count = r.cosponsored;
    const lean = r.lean;
    const leanLine = lean
      ? `<p class="mp-lean">Their graded bills point <b>${lean.score > 0 ? '+' : ''}${lean.score}</b> (${esc(scoreLabel(lean.score))}), from ${lean.bills.length} bill${lean.bills.length === 1 ? '' : 's'} they sponsored, cosponsored or voted on.</p>`
      : '';
    const lines = [
      sponsored ? `<ul class="mp-actions">${sponsored}</ul>` : `<p>No AI bill introduced in the 119th with ${esc(displayName(m))} as sponsor.</p>`,
      count ? `<p>${count} AI ${count === 1 ? 'measure' : 'measures'} cosponsored.</p>` : `<p>No AI measure cosponsored.</p>`,
      votes ? `<ul class="mp-actions">${votes}</ul>` : `<p>No recorded vote on an AI measure.</p>`,
    ].join('');
    return `<div class="mp-section"><h3>AI bills and votes</h3>${leanLine}${lines}<div class="src">${b.graded} of the ${Object.keys(b.bills).length} measures are graded on the access axis (${b.gradedClosed} closed, ${b.gradedOpen} open); the rest say nothing about who may run a model. Bills from the CRS Bill Status files (govinfo bulk, 6 Dec 2026). The H.R. 10152 line, when it appears, is the 16 September 2026 Energy and Commerce markup: a party-line committee vote, not a floor roll call, and not that member's score. Sponsorship is not a stance on open vs closed access.</div></div>`;
  }

  function panelHtml(m) {
    const f = m.funding;
    const score = m.score;
    const scoreCls = score === null ? 'is-none' : score < 0 ? 'closed' : score > 0 ? 'open' : 'mixed';
    const billLean = m.record?.lean;
    const scoreBlock = score === null
      ? `<div class="mp-score"><span class="score-pill is-none">—</span><div class="score-why"><b>Ungraded, not centrist.</b>${billLean ? `<br />Their AI bills point <b>${billLean.score > 0 ? '+' : ''}${billLean.score}</b> — ${esc(scoreLabel(billLean.score))}.` : ''}<br />No statement or vote has been graded yet. Money alone is not a position.</div></div>`
      : `<div class="mp-score"><span class="score-pill ${scoreCls}"><b>${score}</b></span><div class="score-why">${esc(scoreLabel(score))}${m.confidence ? ` · ${esc(m.confidence)} confidence` : ''}</div></div>`;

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
      m.officialUrl ? `<a href="${esc(m.officialUrl)}" target="_blank" rel="noopener">Official site</a>` : '',
      m.wikipedia ? `<a href="https://en.wikipedia.org/wiki/${encodeURIComponent(m.wikipedia)}" target="_blank" rel="noopener">Wikipedia</a>` : '',
      m.govtrack ? `<a href="https://www.govtrack.us/congress/members/${encodeURIComponent((m.wikipedia || m.name).replace(/ /g, '_'))}/${m.govtrack}" target="_blank" rel="noopener">GovTrack</a>` : '',
    ].filter(Boolean).join('');

    return `
      <div class="mp-head"><span class="eyebrow">Member dossier</span><button class="mp-close" id="mp-close" type="button" aria-label="Close">×</button></div>
      <div class="mp-identity">${avatar(m, 'mp-avatar')}<div><h2 class="mp-name" id="member-panel-title">${esc(displayName(m))}</h2><div class="mp-role">${esc(seat(m))} · ${esc(m.party)}</div></div></div>
      ${scoreBlock}
      ${m.summary ? `<div class="mp-section"><h3>Why this placement</h3><p>${esc(m.summary)}</p></div>` : ''}
      ${actions ? `<div class="mp-section"><h3>What they've done</h3><ul class="mp-actions">${actionHtml}</ul></div>` : ''}
      ${reasons ? `<div class="mp-section"><h3>Reasoning</h3>${reasons}</div>` : ''}
      ${recordBlock(m)}
      <div class="mp-section"><h3>Money</h3><div class="mp-funding">${fundingRows}<div class="src">FEC-derived, 2026 cycle through 29 Nov 2026. Employee gifts are people's own money, not company donations; PAC money is the committee's own money and is listed by PAC.</div></div></div>
      ${m.caution ? `<p class="mp-caution">${esc(m.caution)}</p>` : ''}
      ${m.lastChecked ? `<p class="fineprint">Position as of ${esc(fmtDate(m.lastChecked))}. That is the day this score was last judged, not the date of the newest action.</p>` : ''}
      ${score === null ? `<div class="mp-unscored"><b>Research queue.</b> This member has no public AI action in the dataset yet. Add a dated statement, bill, vote or filing to grade them. <div class="mp-links">${links}</div></div>` : `<div class="mp-links">${links}</div>`}
      <div class="mp-section"><h3>Funding source</h3><p class="fineprint">Employer gifts, AnthroPAC and AI-policy PAC money from the FEC <a href="https://www.fec.gov/data/browse-data/?tab=bulk-data" target="_blank" rel="noopener">2026-cycle bulk files</a> · roster from <a href="https://github.com/unitedstates/congress-legislators" target="_blank" rel="noopener">unitedstates/congress-legislators</a>.</p></div>
    `;
  }

  let lastFocused = null;
  function openPanel(id) {
    const m = byId.get(id);
    if (!m) return;
    lastFocused = document.activeElement;
    const panel = $('#member-panel');
    panel.innerHTML = panelHtml(m);
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    $('#member-scrim').hidden = false;
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', '#' + id);
    $('#mp-close').focus();
    $('#mp-close').addEventListener('click', closePanel);
  }

  function closePanel() {
    const panel = $('#member-panel');
    if (!panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    $('#member-scrim').hidden = true;
    document.body.style.overflow = '';
    history.replaceState(null, '', location.pathname + location.search);
    if (lastFocused) lastFocused.focus();
  }

  renderStats();
  renderMoneySnapshot();
  render();

  $('#member-list').addEventListener('click', (e) => {
    const row = e.target.closest('.member-row');
    if (row) openPanel(row.dataset.id);
  });

  const search = $('#member-search');
  let searchTimer;
  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = search.value; render(); }, 80);
  });
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { search.value = ''; state.q = ''; render(); search.blur(); }
  });
  $('#member-clear').addEventListener('click', () => { search.value = ''; state.q = ''; render(); search.focus(); });
  $('#chamber-filter').addEventListener('change', (e) => { state.chamber = e.target.value; render(); });
  $('#party-filter').addEventListener('change', (e) => { state.party = e.target.value; render(); });
  $('#record-filter').addEventListener('change', (e) => { state.record = e.target.value; render(); });
  $('#sort-filter').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('#member-scrim').addEventListener('click', closePanel);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });

  const hash = location.hash.slice(1);
  if (hash && byId.has(hash)) openPanel(hash);
})();
