/* Searchable history. Uses the same local dataset as the chart. */
(() => {
  'use strict';

  const data = window.AI_WAR;
  const { headlines, fmtDate, norm, esc, campColor, signed, initials } = window.AI_WAR_UI;
  const byId = new Map(data.entities.map(e => [e.id, e]));
  const $ = selector => document.querySelector(selector);
  const tabs = [...document.querySelectorAll('[data-view]')];
  const query = $('#query');
  const year = $('#year');
  const kind = $('#kind');
  const clear = $('#clear-history-filters');
  const profileFilter = $('#profile-filter');
  const records = $('#records');
  const monthName = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const period = date => date.length === 4 ? date : monthName.format(new Date(date.slice(0, 7) + '-01T00:00:00Z'));

  const views = {
    news: {
      label: 'headline',
      key: 'Event dates · Current scores',
      items: headlines(data)
    },
    scores: {
      label: 'score change',
      key: 'Review dates · Scores before and after each review',
      items: data.scoreChanges.map(change => {
        const profile = byId.get(change.id);
        return { ...change, profiles: [profile], source: profile.sources[change.src] };
      })
    },
    actions: {
      label: 'action',
      key: 'One entry per profile action · Current scores',
      items: data.entities.flatMap(profile => profile.actions.map(action => ({
        ...action, profiles: [profile], source: profile.sources[action.src[0]],
        extraSources: action.src.slice(1).map(i => profile.sources[i])
      })))
    }
  };

  const years = new Set();
  for (const { items } of Object.values(views)) {
    items.sort((a, b) => b.date.localeCompare(a.date));
    for (const item of items) {
      years.add(item.date.slice(0, 4));
      item.search = norm([
        item.date, fmtDate(item.date), item.title, item.note, item.detail,
        ...[item.source, ...(item.extraSources || [])].flatMap(s => [s.title, s.publisher]),
        ...item.profiles.flatMap(p => [p.name, p.short, p.id])
      ].join(' '));
    }
  }
  for (const y of [...years].sort().reverse()) year.add(new Option(y, y));

  const params = new URLSearchParams(location.search);
  let view = Object.hasOwn(views, params.get('view')) ? params.get('view') : 'news';
  let profile = byId.get(params.get('profile'));
  if (profile) {
    profileFilter.textContent = profile.name + ' ×';
    profileFilter.setAttribute('aria-label', 'Remove filter for ' + profile.name);
  }
  query.value = params.get('q') || '';
  for (const field of [year, kind]) {
    const value = params.get(field.id);
    if ([...field.options].some(option => option.value === value)) field.value = value;
  }

  function profileLink(profile, score = true) {
    const avatar = profile.image
      ? `<img class="archive-face ${['company', 'org', 'media'].includes(profile.kind) ? 'is-logo' : ''}" loading="lazy" alt="" src="${esc(profile.image)}">`
      : `<span aria-hidden="true" class="archive-face">${esc(initials(profile))}</span>`;
    return `<a class="record-profile" href="index.html#${esc(profile.id)}">${avatar}
      <span>${esc(profile.name)}</span>${score ? `<b style="color:${campColor(profile.stance)}">${signed(profile.stance)}</b>` : ''}</a>`;
  }

  function sourceLink(source, text = source.publisher) {
    const label = esc(source.title + ' · ' + source.publisher);
    return `<a class="record-source" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer"
      title="${label}" aria-label="${label}">${esc(text)} ↗</a>`;
  }

  function row(item) {
    const { date, profiles, source } = item;
    const day = date.length === 10 ? fmtDate(date).split(',')[0] : fmtDate(date);
    let body;
    if (view === 'scores') {
      const { from, to } = item;
      const delta = to - from;
      body = `<div class="record-review">
          ${profileLink(profiles[0], false)}
          <span class="record-scores">${signed(from)} → ${signed(to)}
            <b class="${delta > 0 ? 'gain' : 'loss'}">${signed(delta)} pts</b>
          </span>${sourceLink(source)}
        </div>
        <p class="record-note">${esc(item.note)}</p>`;
    } else {
      const title = view === 'news' ? `<p>${esc(item.title)}</p>` :
        `<details><summary>${esc(item.title)}</summary>
          <p class="record-note">${esc(item.detail)}</p>
          ${item.extraSources.map(extra => sourceLink(extra, extra.label)).join(' ')}
        </details>`;
      body = `${title}
        <div class="record-links">${profiles.map(p => profileLink(p)).join('')}${sourceLink(source)}</div>`;
    }
    return `<li><time datetime="${esc(date)}">${day}</time><div>${body}</div></li>`;
  }

  function render() {
    const { items, label, key } = views[view];
    const terms = norm(query.value.trim()).split(/\s+/).filter(Boolean);
    const match = item =>
      item.date.startsWith(year.value) &&
      (!profile || item.profiles.includes(profile)) &&
      (!kind.value || item.profiles.some(p => p.kind === kind.value)) &&
      terms.every(term => item.search.includes(term));
    const matches = items.filter(match);
    for (const tab of tabs) {
      const active = tab.dataset.view === view;
      tab.setAttribute('aria-pressed', String(active));
      tab.querySelector('span').textContent = active ? matches.length : views[tab.dataset.view].items.filter(match).length;
    }
    const first = period(items.at(-1).date);
    const last = period(items[0].date);
    $('#coverage').textContent = first === last ? first : first + ' – ' + last;
    profileFilter.hidden = !profile;
    clear.hidden = !query.value && !year.value && !kind.value;
    $('#result-count').textContent = `${matches.length} ${label}${matches.length === 1 ? '' : 's'}`;
    $('#view-key').textContent = key;
    $('#no-results').hidden = matches.length !== 0;

    // Keep records dated only to a month or year at their original precision.
    const groups = new Map();
    for (const item of matches) {
      const month = item.date.slice(0, 7);
      if (!groups.has(month)) groups.set(month, []);
      groups.get(month).push(item);
    }
    records.innerHTML = [...groups].map(([month, entries]) =>
      `<section class="record-month"><h2>${period(month)}</h2>
        <ol>${entries.map(row).join('')}</ol></section>`
    ).join('');
  }

  function update() {
    const next = new URL(location.href);
    next.search = '';
    next.hash = '';
    if (view !== 'news') next.searchParams.set('view', view);
    if (profile) next.searchParams.set('profile', profile.id);
    if (kind.value) next.searchParams.set('kind', kind.value);
    if (year.value) next.searchParams.set('year', year.value);
    if (query.value.trim()) next.searchParams.set('q', query.value.trim());
    history.replaceState(null, '', next);
    render();
    // When the controls are pinned, the first match may be far above the viewport.
    const gap = $('.archive-summary').getBoundingClientRect().top - $('.archive-tools').getBoundingClientRect().bottom;
    if (gap < 0) window.scrollBy({ top: gap - 16, behavior: 'instant' });
  }

  for (const tab of tabs) tab.addEventListener('click', () => {
    view = tab.dataset.view;
    update();
  });
  query.addEventListener('input', update);
  year.addEventListener('change', update);
  kind.addEventListener('change', update);
  profileFilter.addEventListener('click', () => {
    profile = null;
    query.focus({ preventScroll: true });
    update();
  });
  clear.addEventListener('click', () => {
    profile = null;
    query.value = year.value = kind.value = '';
    query.focus({ preventScroll: true });
    update();
  });
  render();
})();
