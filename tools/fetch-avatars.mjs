#!/usr/bin/env node
// One-off asset fetcher: pulls portrait/logo thumbnails from Wikipedia into assets/img/.
// The site itself never calls out to the network; it only ever references these local files.
// Re-run with: node tools/fetch-avatars.mjs
import { mkdir, writeFile, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets', 'img');
const UA = 'TheAIWar/1.0 (static research project; contact: local)';

// slug -> Wikipedia page title (or null for hand-made fallbacks)
export const SUBJECTS = {
  'sam-altman': 'Sam Altman',
  'dario-amodei': 'Dario Amodei',
  'ilya-sutskever': 'Ilya Sutskever',
  'jensen-huang': 'Jensen Huang',
  'mark-zuckerberg': 'Mark Zuckerberg',
  'sundar-pichai': 'Sundar Pichai',
  'elon-musk': 'Elon Musk',
  'yann-lecun': 'Yann LeCun',
  'timnit-gebru': 'Timnit Gebru',
  'marc-andreessen': 'Marc Andreessen',
  'donald-trump': 'Donald Trump',
  'jd-vance': 'JD Vance',
  'thomas-massie': 'Thomas Massie',
  'ro-khanna': 'Ro Khanna',
  'gavin-newsom': 'Gavin Newsom',
  'david-sacks': 'David Sacks',
  'eliezer-yudkowsky': 'Eliezer Yudkowsky',

  'anthropic': 'Anthropic',
  'openai': 'OpenAI',
  'microsoft': 'Microsoft',
  'google-deepmind': 'Google DeepMind',
  'meta': 'Meta Platforms',
  'nvidia': 'Nvidia',
  'amazon': 'Amazon (company)',
  'mistral': 'Mistral AI',
  'deepseek': 'DeepSeek',
  'alibaba': 'Alibaba Group',
  'moonshot': 'Moonshot AI',
  'zhipu': 'Zhipu AI',
  'hugging-face': 'Hugging Face',
  'xai': 'xAI (company)',

  'cais': 'Center for AI Safety',
  'miri': 'Machine Intelligence Research Institute',
  'pauseai': 'PauseAI',
  'fli': 'Future of Life Institute',
  'ainow': 'AI Now Institute',
  'eff': 'Electronic Frontier Foundation',
  'mozilla': 'Mozilla',
  'osi': 'Open Source Initiative',
  'eleutherai': 'EleutherAI',
  'ycombinator': 'Y Combinator',
};

async function api(params) {
  const url = 'https://en.wikipedia.org/w/api.php?' + new URLSearchParams({
    format: 'json', formatversion: '2', ...params,
  });
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429) {
      await new Promise(r => setTimeout(r, 4000 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return res.json();
  }
  throw new Error('429 rate limited');
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const manifest = {};
  const missing = [];

  for (const [slug, title] of Object.entries(SUBJECTS)) {
    if (!title) { missing.push(slug); continue; }
    try { await access(join(OUT, `${slug}.jpg`)); console.log('exists  ', slug); continue; } catch {}
    try {
      const data = await api({
        action: 'query', titles: title, prop: 'pageimages', pithumbsize: '360', redirects: '1',
      });
      const page = data.query?.pages?.[0];
      const src = page?.thumbnail?.source;
      if (!src) { missing.push(`${slug} (${title}: no page image)`); continue; }

      const file = `${slug}.jpg`;
      const img = await fetch(src, { headers: { 'User-Agent': UA } });
      if (!img.ok) throw new Error(`image ${img.status}`);
      await writeFile(join(OUT, file), Buffer.from(await img.arrayBuffer()));
      manifest[slug] = {
        file: `assets/img/${file}`,
        title: page.title,
        page: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replaceAll(' ', '_'))}`,
        credit: 'Wikimedia Commons / Wikipedia',
      };
      console.log('ok      ', slug, '←', page.title);
      await new Promise(r => setTimeout(r, 1500));
    } catch (err) {
      missing.push(`${slug} (${title}: ${err.message})`);
    }
  }

  await writeFile(join(OUT, 'credits.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log('\nmissing:', missing.length ? '\n  ' + missing.join('\n  ') : 'none');
}

if (import.meta.url === `file://${process.argv[1]}`) main();
