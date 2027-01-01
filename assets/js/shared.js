/* Shared formatting and headline sources for the chart and the archive. */
(() => {
  'use strict';

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const esc = (value) => String(value ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

  const fmtDate = (iso) => {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(iso || '');
    if (!m) return esc(iso);
    const [, y, mo, d] = m;
    if (!mo) return y;
    const month = MONTHS[Number(mo) - 1] || mo;
    return d ? `${month} ${Number(d)}, ${y}` : `${month} ${y}`;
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

  const signed = n => n > 0 ? '+' + n : String(n);

  const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b(h\.?r|s)\.?\s*(\d+)\b/g, (_, prefix, number) => prefix.replace('.', '') + number);

  const initials = (entity) => entity.mono || entity.name.split(/\s+/).slice(0, 2).map(w => w[0]).join('');

  function headlines(data, kind) {
    const profiles = new Map(data.entities.map(e => [e.id, e]));
    return data.highlights.map(({ date, title, ids, src }) => {
      const lead = profiles.get(ids[0]);
      const action = lead.actions.find(a => a.date === date && (src == null || a.src.includes(src)));
      return {
        date, title,
        profiles: ids.map(id => profiles.get(id)).filter(e => !kind || e.kind === kind),
        source: lead.sources[src ?? action.src[0]]
      };
    }).filter(item => item.profiles.length).sort((a, b) => b.date.localeCompare(a.date));
  }

  window.AI_WAR_UI = { esc, fmtDate, norm, signed, campColor, initials, headlines };
})();
