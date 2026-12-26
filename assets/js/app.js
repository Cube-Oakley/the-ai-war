/* ============================================================
   THE AI WAR — UI
   Vanilla JS, no dependencies, no network calls.
   ============================================================ */
(() => {
  'use strict';

  const DATA = window.AI_WAR;
  if (!DATA) return;

  const politicianView = new URLSearchParams(location.search).get('view') === 'politicians';
  const entries = DATA.entities.filter(e => !politicianView || e.kind === 'politician');
  const byId = new Map(entries.map(e => [e.id, e]));
  const memberCount = window.CONGRESS?.members.length;

  const LANES = [
    { kind: 'company',    kicker: '01 / capital', title: 'Labs & companies',   note: 'Who builds the models and sets the terms of access.' },
    { kind: 'person',     kicker: '02 / builders', title: 'People',            note: 'Founders and researchers who moved the line.' },
    { kind: 'politician', kicker: '03 / power',    title: 'Politicians',       note: 'The people with the subpoena or the pen.' },
    { kind: 'org',        kicker: '04 / pressure', title: 'Organizations',     note: 'Advocacy, standards, movements and PACs.' },
    { kind: 'media',      kicker: '05 / narrative', title: 'Media',            note: 'Who the coverage builds up, and who it tries to take down.' },
  ];

  const KIND_LABEL = {
    company: 'Company', person: 'Person', politician: 'Politician', org: 'Organization', media: 'Media',
  };

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const esc = (value) => String(value ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

  const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 });
  const fmtMoney = n => n ? dollars.format(n) : '—';

  const memberByProfile = new Map((window.CONGRESS?.members || [])
    .filter(m => m.profileId).map(m => [m.profileId, m]));
  const fundingHTML = (entity) => {
    const member = memberByProfile.get(entity.id);
    if (!member?.funding) return '';
    const f = member.funding;
    const rows = [
      ['Anthropic employees (own money)', fmtMoney(f.anthropicEmployees)],
      ['Employees giving', f.anthropicPeople || '—'],
      ['AnthroPAC to the campaign', fmtMoney(f.anthropicPac)],
      ['OpenAI employees (own money)', fmtMoney(f.openaiEmployees)],
      ['Employees giving', f.openaiPeople || '—'],
      ...(f.aiPacPacs || []).map((r) => [r.pac, fmtMoney(r.amount)]),
      ...((f.aiPacOutside || []).length ? [['Outside spending naming them', fmtMoney(f.aiPacOutsideAmount)]] : []),
    ];
    return `
      <h3 class="p-section-title">Money</h3>
      <div class="p-funding">
        ${rows.map(([label, value]) => `<div class="p-fund-row"><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')}
        <p class="p-funding-note">FEC-derived, 2026 cycle through 29 Nov 2026. Employee gifts are people's own money, not company donations. PAC money is the committee's own money. Recorded as context. It is not the score. <a href="politicians.html#${esc(member.bioguide)}">Full Congress dossier</a>.</p>
      </div>`;
  };

  const fmtDate = (iso) => {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(iso || '');
    if (!m) return esc(iso);
    const [, y, mo, d] = m;
    if (!mo) return y;
    const month = MONTHS[Number(mo) - 1] || mo;
    return d ? `${month} ${Number(d)}, ${y}` : `${month} ${y}`;
  };

  const campOf = (s) => s <= -25 ? 'closed' : s >= 25 ? 'open' : 'mixed';

  const stanceLabel = (s) => {
    if (s <= -75) return 'Deep closed';
    if (s <= -25) return 'Closed-leaning';
    if (s < 25)  return 'Mixed';
    if (s < 75)  return 'Open-leaning';
    return 'Deep open';
  };

  const campColor = (s) => {
    let hue;
    if (s <= 0) {
      const t = (s + 100) / 100;          // 0 → 352, 1 → 40
      hue = -8 + 48 * t;                 // red to amber across the 360° boundary
    } else {
      const t = s / 100;                  // 0 → 40, 1 → 152
      hue = 40 + (152 - 40) * t;
    }
    return `hsl(${hue.toFixed(1)} 82% 62%)`;
  };

  const trendGlyph = (t) => t === 'open' ? '↗' : t === 'closed' ? '↘' : '→';
  const signed = n => n > 0 ? '+' + n : String(n);

  const uniqueSources = new Set();
  entries.forEach(e => e.sources.forEach(s => uniqueSources.add(s.url)));

  const initials = (entity) => entity.mono || entity.name.split(/\s+/).slice(0, 2).map(w => w[0]).join('');

  function renderNews() {
    const news = $('#latest');
    const items = (DATA.highlights || []).map(({ date, title, ids }) => {
      const lead = DATA.entities.find(e => e.id === ids[0]);
      const action = lead?.actions.find(a => a.date === date);
      return {
        date, title, profiles: ids.map(id => byId.get(id)).filter(Boolean),
        source: action && lead.sources[action.src[0]],
      };
    }).filter(item => item.profiles.length).sort((a, b) => b.date.localeCompare(a.date));
    if (!items.length) return;
    const start = items.at(-1).date;
    const end = items[0].date;
    const range = start === end ? fmtDate(end)
      : start.slice(0, 7) === end.slice(0, 7)
        ? fmtDate(start).replace(',', '–' + Number(end.slice(8)) + ',')
        : `${fmtDate(start)} – ${fmtDate(end)}`;
    $('#news-dates').textContent = `${range} · ${items.length} ${items.length === 1 ? 'story' : 'stories'}`;
    $('#news-list').innerHTML = items.map(({ date, title, profiles, source }) => `
      <li>
        <time datetime="${esc(date)}">${fmtDate(date).split(',')[0]}</time>
        <div>
          <p>${esc(title)}</p>
          <div class="news-links">${profiles.map(e =>
            `<button type="button" data-id="${esc(e.id)}" aria-label="See evidence for ${esc(e.name)}, score ${signed(e.stance)}">
              ${esc(e.name)} <span style="color:${campColor(e.stance)}">${signed(e.stance)}</span></button>`
          ).join('')}
            ${source ? `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer" aria-label="Read ${esc(source.title)} at ${esc(source.publisher)}">${esc(source.publisher)} ↗</a>` : ''}
          </div>
        </div>
      </li>`).join('');
    news.addEventListener('click', event => {
      const button = event.target.closest('button[data-id]');
      if (button) openPanel(button.dataset.id);
    });
    news.hidden = false;
  }

  /* ---------- render chart ---------- */

  const chart = $('#chart');
  const nodeById = new Map();
  const laneByKind = new Map();

  function renderChart() {
    chart.innerHTML = '';

    LANES.forEach((lane, laneIndex) => {
      if (politicianView && lane.kind !== 'politician') return;
      const items = entries.filter(e => e.kind === lane.kind).sort((a, b) => a.stance - b.stance);
      if (!items.length) return;

      const section = document.createElement('section');
      section.className = 'lane';
      section.dataset.kind = lane.kind;
      section.style.setProperty('--lane-c', laneColor(lane.kind));

      const note = lane.kind !== 'politician' ? lane.note
        : politicianView
          ? 'Every politician with a score, including the ones who are not household names.'
          : 'Featured names by default. Search and filters include all scored politicians.';
      const alternate = politicianView
        ? '<a class="lane-all" href="index.html">← Full chart</a>'
        : '<a class="lane-all" href="politicians-scored.html">Every scored politician →</a>';
      const links = lane.kind !== 'politician' ? '' : `<div class="lane-links">${alternate}
        <a class="lane-all" href="politicians.html">All ${memberCount || 'Congress'} members →</a></div>`;

      section.innerHTML = `
        <div class="lane-sticky">
          <header class="lane-head">
            <span class="lane-kicker">${esc(lane.kicker)}</span>
            <h2 class="lane-title">${esc(lane.title)}</h2>
            <span class="lane-count" data-total="${items.length}">${items.length}</span>
            <p class="lane-note">${esc(note)}</p>
            ${links}
          </header>
        </div>
        <div class="lane-field" role="group" aria-label="${esc(lane.title)} on the closed–open axis"></div>`;

      const field = $('.lane-field', section);
      items.forEach((entity, i) => {
        const node = document.createElement('button');
        node.type = 'button';
        node.className = 'node';
        node.dataset.id = entity.id;
        node.dataset.stance = String(entity.stance);
        node.style.setProperty('--c', campColor(entity.stance));
        node.style.setProperty('--delay', `${Math.min(i * 26 + laneIndex * 40, 900)}ms`);
        const judged = entity.updated || DATA.updated;
        node.setAttribute('aria-label', `${entity.name}, ${stanceLabel(entity.stance)} (${entity.stance}). Position as of ${fmtDate(judged)}. Open details.`);
        node.title = `${entity.name} — ${entity.role} · position as of ${fmtDate(judged)}`;

        const face = entity.image
          ? `<img src="${esc(entity.image)}" alt="" loading="lazy" decoding="async" data-mono="${esc(initials(entity))}">`
          : `<span class="mono">${esc(initials(entity))}</span>`;
        const faceClass = entity.kind === 'company' || entity.kind === 'org' || entity.kind === 'media' ? 'node-face is-logo' : 'node-face';

        node.innerHTML = `
          <span class="${faceClass}">${face}</span>
          ${entity.trend && entity.trend !== 'steady'
            ? `<span class="node-trend" aria-hidden="true">${trendGlyph(entity.trend)}</span>` : ''}
          <span class="node-score" aria-hidden="true">${entity.stance > 0 ? '+' : ''}${entity.stance} · ${stanceLabel(entity.stance)}</span>
          <span class="node-name">${esc(entity.short || entity.name)}</span>`;

        const img = $('img', node);
        if (img) {
          img.addEventListener('error', () => {
            img.replaceWith(Object.assign(document.createElement('span'), {
              className: 'mono', textContent: img.dataset.mono || '?',
            }));
          }, { once: true });
        }

        node.addEventListener('click', () => openPanel(entity.id));
        field.appendChild(node);
        nodeById.set(entity.id, node);
      });

      chart.appendChild(section);
      laneByKind.set(lane.kind, { section, field, items });
    });
  }

  function laneColor(kind) {
    return { company: '#7aa2ff', person: '#f0b24a', politician: '#b78cff', org: '#8fa2bb', media: '#ff8f6b' }[kind] || '#9aa2b5';
  }

  /* ---------- shelf-packing layout ---------- */

  function layoutAll() {
    const small = window.matchMedia('(max-width: 780px)').matches;
    const nodeSize = small ? 60 : 68;
    const rootStyle = getComputedStyle(document.documentElement);
    const rowH = parseFloat(rootStyle.getPropertyValue('--row-h')) || (nodeSize + 50);

    laneByKind.forEach(({ field, items }) => {
      const width = field.clientWidth;
      if (!width) return;
      const gap = nodeSize + 14;
      const rows = [];

      // items are already sorted ascending by stance, so a greedy shelf is stable
      items.forEach((entity) => {
        const node = nodeById.get(entity.id);
        if (!node || node.classList.contains('is-out')) {
          if (node) {
            node.style.left = '';
            node.style.top = '';
          }
          return;
        }
        const px = nodeSize / 2 + ((entity.stance + 100) / 200) * (width - nodeSize);
        let row = rows.findIndex(last => px - last >= gap);
        if (row === -1) { rows.push(px); row = rows.length - 1; }
        else rows[row] = px;

        node.style.left = `${(px / width) * 100}%`;
        node.style.top = `${row * rowH + 4}px`;
      });

      field.style.height = `${Math.max(rows.length * rowH, rowH) + 16}px`;
    });
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutAll, 140);
  });

  /* ---------- search + filters ---------- */

  const state = { query: '', kind: 'all', camp: null };
  const searchInput = $('#search');
  const clearBtn = $('#search-clear');
  const status = $('#filter-status');
  const emptyState = $('#empty-state');
  const hitsEl = $('#search-hits');
  let shownEntities = [];

  const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b(h\.?r|s)\.?\s*(\d+)\b/g, (_, prefix, number) => prefix.replace('.', '') + number);

  function queryHits(entity, q) {
    if (!q) return { name: true, text: true };
    const terms = q.split(/\s+/).filter(Boolean);
    const nameHay = norm([
      entity.name, entity.short, entity.role, ...(entity.tags || []),
    ].join(' '));
    const textHay = norm([
      nameHay, entity.summary,
      ...(entity.reasons || []),
      ...entity.actions.map(a => `${a.title} ${a.detail}`),
    ].join(' '));
    return {
      name: terms.every(term => nameHay.includes(term)),
      text: terms.every(term => textHay.includes(term)),
    };
  }

  function applyFilters() {
    const q = norm(state.query.trim());
    let visible = 0;
    const total = entries.length;
    const filtering = !!q || state.kind !== 'all' || !!state.camp;
    const eligible = (e) => (state.kind === 'all' || e.kind === state.kind) &&
      (!state.camp || campOf(e.stance) === state.camp);
    $$('.chip[data-kind], .chip[data-camp]').forEach(chip => {
      chip.setAttribute('aria-pressed', String(chip.classList.contains('is-on')));
    });

    // Name/tag matches win. Only when nothing matches by name do we fall back
    // to matches found in summaries and action text.
    const nameMode = !!q && entries.some(e => eligible(e) && queryHits(e, q).name);

    const matches = [];
    entries.forEach((entity) => {
      const node = nodeById.get(entity.id);

      const hit = queryHits(entity, q);
      const textOk = !q || (nameMode ? hit.name : hit.text);
      const tucked = !politicianView && entity.kind === 'politician' && entity.featured === false;
      const show = eligible(entity) && textOk && (!tucked || filtering);

      node.classList.toggle('is-out', !show);
      node.setAttribute('aria-hidden', show ? 'false' : 'true');
      node.tabIndex = show ? 0 : -1;
      if (show) {
        visible++;
        matches.push(entity);
      }
    });

    matches.sort((a, b) => a.stance - b.stance);
    shownEntities = matches;

    laneByKind.forEach(({ section, items }) => {
      const count = $('.lane-count', section);
      const shown = items.filter(e => {
        const n = nodeById.get(e.id);
        return n && !n.classList.contains('is-out');
      }).length;
      section.classList.toggle('is-collapsed', filtering && shown === 0);
      const tuckedOnly = !filtering && shown !== items.length
        && items.every(e => e.kind !== 'politician' || e.featured !== false || nodeById.get(e.id)?.classList.contains('is-out'));
      count.innerHTML = (shown === items.length || tuckedOnly) ? `${shown}` : `<b>${shown}</b> / ${items.length}`;
    });

    status.innerHTML = q
      ? `<b>${visible}</b> of ${total} entries match “${esc(state.query.trim())}”. The rest are hidden.${!nameMode && visible ? ' Includes mentions in the writeups.' : ''}`
      : filtering
        ? `<b>${visible}</b> of ${total} entries shown. The rest are hidden.`
        : '';

    if (!filtering || visible === 0) {
      hitsEl.hidden = true;
      hitsEl.innerHTML = '';
    } else {
      hitsEl.hidden = false;
      hitsEl.innerHTML = matches.map((e) => {
        const sign = e.stance > 0 ? '+' : '';
        return `<button type="button" class="hit" data-id="${esc(e.id)}" style="--c:${campColor(e.stance)}">
          <span class="hit-score">${sign}${e.stance}</span>
          <span class="hit-name">${esc(e.short || e.name)}</span>
          <span class="hit-meta">${esc(KIND_LABEL[e.kind] || e.kind)}</span>
        </button>`;
      }).join('');
    }

    emptyState.hidden = visible !== 0;
    clearBtn.hidden = !state.query;
    layoutAll();
  }

  hitsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.hit');
    if (!btn) return;
    openPanel(btn.dataset.id);
  });

  let searchTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchInput.value;
      applyFilters();
    }, 90);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      state.query = '';
      applyFilters();
      searchInput.blur();
    }
    if (e.key === 'Enter') {
      state.query = searchInput.value;
      clearTimeout(searchTimer);
      applyFilters();
      if (shownEntities[0]) openPanel(shownEntities[0].id);
    }
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    searchInput.focus();
    applyFilters();
  });

  $$('.chip[data-kind]').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('.chip[data-kind]').forEach(c => c.classList.toggle('is-on', c === chip));
      state.kind = chip.dataset.kind;
      applyFilters();
    });
  });

  $$('.chip[data-camp]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const already = chip.classList.contains('is-on');
      $$('.chip[data-camp]').forEach(c => c.classList.remove('is-on'));
      if (already) { state.camp = null; }
      else { chip.classList.add('is-on'); state.camp = chip.dataset.camp; }
      applyFilters();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (panel.classList.contains('is-open')) {
      if (e.key === 'Escape') closePanel();
      return;
    }
    if ($('dialog[open]')) return;
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  /* ---------- detail panel ---------- */

  const panel = $('#panel');
  const panelInner = $('#panel-inner');
  const scrim = $('#scrim');
  let lastFocused = null;
  let returnHash = '';

  function panelHTML(entity) {
    const s = entity.stance;
    const markerPct = ((s + 100) / 200) * 100;
    const actions = [...entity.actions].sort((a, b) => b.date.localeCompare(a.date));
    const newest = actions[0]?.date;

    const avatar = entity.image
      ? `<img src="${esc(entity.image)}" alt="" data-mono="${esc(initials(entity))}">`
      : `<span class="mono">${esc(initials(entity))}</span>`;

    const actionHTML = actions.map((a) => {
      const links = (a.src || []).map((idx) => {
        const src = entity.sources[idx];
        if (!src) return '';
        return `<a class="src-link" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14 21 3M21 3h-7M21 3v7M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>
          ${esc(src.publisher)}</a>`;
      }).join('');
      return `<li class="action">
        <span class="action-date">${fmtDate(a.date)}</span>
        <p class="action-title">${esc(a.title)}</p>
        <p class="action-detail">${esc(a.detail)}</p>
        ${links ? `<div class="action-links">${links}</div>` : ''}
      </li>`;
    }).join('');

    return `
      <button class="icon-btn panel-close" id="panel-close" type="button" aria-label="Close details">&times;</button>
      <div class="p-hero" style="--c:${campColor(s)}">
        <div class="p-avatar ${entity.kind === 'company' || entity.kind === 'org' || entity.kind === 'media' ? 'is-logo' : ''}">${avatar}</div>
        <div class="p-id">
          <span class="p-kind">${esc(KIND_LABEL[entity.kind] || entity.kind)}</span>
          <h2 class="p-name" id="panel-name">${esc(entity.name)}</h2>
          <p class="p-role">${esc(entity.role)}</p>
        </div>
      </div>

      <div class="p-stance" style="--c:${campColor(s)}">
        <div class="p-stance-head">
          <span class="p-stance-label">${esc(stanceLabel(s))}</span>
          <span class="p-stance-score">${signed(s)} / 100</span>
        </div>
        <div class="p-meter" role="img" aria-label="Stance ${s} on a −100 to +100 scale">
          <span class="p-meter-marker" style="left:${markerPct}%"></span>
        </div>
        <div class="p-meter-scale"><span>−100 closed</span><span>0</span><span>+100 open</span></div>
      </div>

      <div class="p-facts">
        <span class="p-fact">Trend <b>${trendGlyph(entity.trend)} ${esc(entity.trend)}</b></span>
        <span class="p-fact">Evidence <b>${esc(entity.confidence)}</b></span>
        ${newest ? `<span class="p-fact">Latest action <b>${fmtDate(newest)}</b></span>` : ''}
        <span class="p-fact">Position <b>${fmtDate(entity.updated || DATA.updated)}</b></span>
        ${entity.previous ? `<span class="p-fact">Previous score <b>${signed(entity.previous.stance)}</b> on ${fmtDate(entity.previous.updated)}</span>` : ''}
        <span class="p-fact">Sources <b>${entity.sources.length}</b></span>
      </div>

      <p class="p-lede">${esc(entity.summary)}</p>

      <h3 class="p-section-title">What they've done</h3>
      <ol class="timeline">${actionHTML}</ol>

      <h3 class="p-section-title">Why this placement</h3>
      <ol class="reasons">${entity.reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ol>

      ${fundingHTML(entity)}

      ${entity.caution ? `<p class="p-caution"><strong>Note.</strong> ${esc(entity.caution)}</p>` : ''}

      <h3 class="p-section-title">Sources</h3>
      <ul class="source-list">
        ${entity.sources.map((src) => `<li>
          <a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.title)}</a>
          <span class="source-meta">${esc(src.publisher)}${src.date ? ` · ${fmtDate(src.date)}` : ''}</span>
        </li>`).join('')}
      </ul>

      <div class="p-tags">${(entity.tags || []).map(t => `<span class="p-tag">#${esc(t)}</span>`).join('')}</div>
      <p class="source-meta" style="margin-top:22px">Position as of ${fmtDate(entity.updated || DATA.updated)}. That is the day this score and writeup were last judged, not the date of the newest action. Editorial judgment from the cited record.</p>`;
  }

  function openPanel(id) {
    const entity = DATA.entities.find(e => e.id === id);
    if (!entity) return;
    if (!panel.classList.contains('is-open')) {
      lastFocused = document.activeElement;
      returnHash = location.hash === '#latest' ? '#latest' : '';
    }
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    panelInner.innerHTML = panelHTML(entity);
    panel.inert = false;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    panel.setAttribute('aria-labelledby', 'panel-name');
    scrim.hidden = false;
    document.body.classList.add('is-locked');
    $('#topbar').inert = true;
    $('#top').inert = true;
    $('.site-footer').inert = true;
    panel.scrollTop = 0;

    panelInner.querySelector('img')?.addEventListener('error', (e) => {
      const img = e.currentTarget;
      img.replaceWith(Object.assign(document.createElement('span'), {
        className: 'mono', textContent: img.dataset.mono || '?',
      }));
    });

    $('#panel-close', panelInner).addEventListener('click', closePanel);
    $('#panel-close', panelInner).focus({ preventScroll: true });
  }

  function closePanel() {
    if (!panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    panel.inert = true;
    scrim.hidden = true;
    if (DATA.entities.some(e => '#' + e.id === location.hash)) {
      history.replaceState(null, '', location.pathname + location.search + returnHash);
    }
    document.body.classList.remove('is-locked');
    $('#topbar').inert = false;
    $('#top').inert = false;
    $('.site-footer').inert = false;
    lastFocused?.focus?.({ preventScroll: true });
    panel.setAttribute('aria-hidden', 'true');
  }

  panel.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = [...panel.querySelectorAll('a[href], button:not([disabled])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  scrim.addEventListener('click', closePanel);

  /* ---------- dialogs ---------- */

  const methodDialog = $('#method');
  const creditsDialog = $('#credits');

  const openDialog = (dialog) => {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  const closeDialog = (dialog) => {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  $('#method-btn').addEventListener('click', () => openDialog(methodDialog));
  $('#method-btn-2').addEventListener('click', () => openDialog(methodDialog));
  methodDialog.addEventListener('close', () => {
    if (location.hash === '#method') history.replaceState(null, '', location.pathname + location.search);
  });
  $('#credits-btn').addEventListener('click', () => openDialog(creditsDialog));
  $$('[data-close-sheet]').forEach(btn => btn.addEventListener('click', () => {
    closeDialog($(`#${btn.dataset.closeSheet}`));
  }));

  [methodDialog, creditsDialog].forEach(dialog => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeDialog(dialog); // click outside the content
    });
  });

  const creditsList = $('#credits-list');
  creditsList.innerHTML = DATA.entities
    .filter(e => e.image && !e.image.startsWith('assets/img/congress/') && !document.getElementById('credit-' + e.id))
    .map(e => `<li>${esc(e.name)} — <a href="https://commons.wikimedia.org/wiki/Special:Search?search=${encodeURIComponent(e.name)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></li>`)
    .join('');

  /* ---------- stats ---------- */

  $('#stat-count').textContent = entries.length;
  $('#stat-sources').textContent = uniqueSources.size;
  $('#stat-date').textContent = fmtDate(entries.map(e => e.updated).sort().at(-1));
  if (memberCount) $$('[data-congress-count]').forEach(el => { el.textContent = memberCount; });

  if (politicianView) {
    $('.chip-group[aria-label="Entry type"]').remove();
    document.title = 'Politicians — The AI War';
    $('#intro-kicker').textContent = 'Every scored politician';
    $('#intro-title').innerHTML = 'The rest of the names<br><em>with a pen.</em>';
    $('#intro-lede').innerHTML = 'The front page keeps the people a general reader already knows. This page is every politician with a score, including the senators at the Huang hearing and the members who wrote a bill without becoming a household name. Same axis, same sources. <a href="index.html">Back to the full chart</a>.';
  }

  renderNews();
  renderChart();
  applyFilters();

  function followLink() {
    const id = location.hash.slice(1);
    if (DATA.entities.some(e => e.id === id)) {
      openPanel(id);
      return;
    }
    closePanel();
    if (id === 'latest') $('#latest').open = true;
    if (id === 'method' && !methodDialog.open) openDialog(methodDialog);
  }
  window.addEventListener('hashchange', followLink);
  followLink();
})();
