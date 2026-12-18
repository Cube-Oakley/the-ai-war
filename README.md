# The AI War

A static, self-contained map of the AI power fight: who wants the weights kept closed, and who wants them released. The plain-language case for why that fight matters, the models that drafted the cards (DeepSeek V4.1 Flash, run locally, and Grok 4.7), and the scoring rubric are in [`why.html`](why.html).

Double-click `index.html` (or open it in a browser). It works straight from `file://`: no build, no server, no CDN, no database — just local files. A local server is optional and only useful for development.

![The AI War](assets/img/nvidia.jpg)

## What it is

One axis, five lanes:

- **Labs & companies** — who ships the models and sets the terms of access
- **People** — founders and researchers who moved the line
- **Politicians** — the people with the subpoena or the pen
- **Organizations** — advocacy, standards, movements and PACs
- **Media** — who the coverage builds up, and who it tries to take down

It stays one axis for a reason: “stop advancing” AI is scored as closed when it leaves the frontier private, gated or unreleased. Labs usually do not stop building; they stop shipping publicly, and public access narrows. Slowing the release and keeping the model closed are the same move here.

Each circle is an entry. Click it for:

- the current position score (−100 closed → +100 open) and trend
- dated actions with a short description of what happened
- the reasoning behind the placement
- every source used, linked

The chart is weighted towards **current behaviour** (roughly the last 12 months), not old reputation. A 2025 open-weight side release does not cancel a 2026 gated frontier.

## Contents

```
index.html                  the curated homepage
why.html                    plain-language explanation of why open versus closed matters
contribute.html             how to send a correction or a sourced addition
politicians.html            the Congress deep dive (all 539 members)
assets/css/style.css        homepage styles
assets/css/explore.css      deep-dive styles
assets/js/data.js           ← the curated dataset (edit this)
assets/js/congress-data.js  generated Congress dataset
assets/js/app.js            homepage rendering, search, filters, panel
assets/js/explore.js        Congress table, filters, detail panel
assets/img/                 local avatars, logos and member portraits
assets/img/congress/        official congressional portraits
data/congress/              roster, funding and per-member evidence (see its README)
bulk-data/                  downloaded FEC and Bill Status bulk files (git-ignored, ~3 GB)
tools/fetch-avatars.mjs     one-off Wikipedia thumbnail fetcher
tools/fetch-congress-photos.mjs  official portrait fetcher
tools/fetch-missing-photos.mjs  fills gaps left by the portrait fetcher
tools/build-congress.mjs    builds congress-data.js
tools/build-employer-money.mjs  builds the per-member employee gift and company PAC files
tools/build-ai-pac-funding.mjs  builds the per-member AI-policy PAC money files
tools/build-ai-bills.mjs    builds the AI bill, sponsorship and roll-call vote files
tools/fetch-bills-bulk.sh   fetches the CRS Bill Status bulk files for the 119th Congress
tools/fetch-bills-text.sh   pulls the text of those bills out of the govinfo BILLS bulk
tools/show-bill-text.mjs    prints a bill's headings and access-relevant sentences, for grading
tools/check-stance.mjs      checks bill-stance.json against the bill text
tools/build-fec-committees.mjs  builds the committee → candidate lookup from the bulk files
tools/fetch-fec-bulk.sh     fetches the FEC 2026-cycle bulk files into bulk-data/
tools/validate-data.mjs     checks ids, scores, dates, source refs and URLs
```

## Data schema

`assets/js/data.js` exports `window.AI_WAR`:

```js
{
  id: "openai",
  name: "OpenAI",
  short: "OpenAI",            // label under the circle
  kind: "company",            // company | person | politician | org | media
  role: "GPT frontier; 'Open' in name only",
  stance: -58,                // -100 … +100
  trend: "closed",            // open | closed | steady
  confidence: "strong",       // strong | moderate | thin
  updated: "2026-12-05",      // the day this score and writeup were last judged
  image: "assets/img/openai.jpg",  // or null → monogram
  summary: "…",
  actions: [
    { date: "2026-08-10", title: "…", detail: "…", src: [0] }
  ],
  reasons: ["…"],
  sources: [
    { title: "…", publisher: "…", date: "2026-08-12", url: "https://…" }
  ],
  tags: ["closed-frontier"],
  caution: "optional caveat shown on the card"
}
```

`src` indexes are zero-based references into that entry's `sources` array, so an action can cite two or three receipts.

`updated` on an entry is the day you judged that card. It is not the date of the newest action. The dataset's own `updated` (the "evidence as of" line in the header) must equal the newest card. The validator rejects a card dated after the header, and a header that lags the newest card. When you edit a card, set its `updated` to that day and leave every other card's date alone.

To add someone: copy an entry, give it a unique `id`, set `kind`, `stance`, `updated`, actions and sources, then run `node tools/validate-data.mjs` to catch broken dates, scores or `src` indexes. To add an avatar, drop a square image in `assets/img/` and point `image` at it; missing files fall back to a generated monogram. Congress dossiers live in `data/congress/evidence.json` (`lastChecked` is the same kind of date) and need `node tools/build-congress.mjs` afterwards. The generated `assets/js/congress-data.js` is what the page loads.

## The Congress deep dive

`politicians.html` lists every sitting member of the 119th Congress, including the six non-voting delegates. It is a staging and research surface, not a second editorial chart: members with no public AI record are shown as **ungraded**, not as centrists. Funding covers Anthropic-linked money per member (employee gifts and AnthroPAC), OpenAI-linked employee gifts per member, and AI-policy PAC money — contributions to each member's committee and outside spending that named them. All of it is derived from the FEC 2026-cycle bulk files and matched through the recipient candidate committee; money paid to super PACs, joint funds, conduits and committees without a candidate stays at committee level.

Alongside the money, every member carries their AI record: the 312 AI measures of the 119th Congress pulled from the CRS Bill Status bulk files, whether they sponsored or cosponsored one, and how they voted on the three that have had a recorded floor vote, plus the 16 September 2026 Energy and Commerce markup of H.R. 10152. Each bill is then read and graded on the same one axis — a bill that adds a gate or a fixed compliance cost to releasing a model scores closed, one that widens access to compute, data or weights scores open — so a member's sponsored and cosponsored bills add up to a bill lean (sponsoring counts fully, cosponsoring 0.45, a vote 0.6). 131 bills are graded so far, giving 66 members a lean; it is evidence in the dossier, not the member's score, which still needs a dated action and a judgement. Statements and press releases are the next layer; the file-by-file schema is in `data/congress/README.md`.

## Deploying to GitHub Pages

This is the host the site is built for. GitHub Pages serves static files from the repo. It has no database, no server-side code, and no place to hide an API. The site already fits that:

- `index.html` and `politicians.html` load CSS and JS with relative paths. The data is a plain script (`assets/js/data.js`, `assets/js/congress-data.js`), not something the page `fetch`es. It works from `file://` and from a Pages URL.
- Images are local copies. Nothing on the page depends on a CDN or a live third-party host. Source links are ordinary outbound links the reader's browser follows.
- The publishable tree, with `bulk-data/` left out, is about 23 MB. The largest file is the generated Congress script, well under GitHub's 100 MB file limit. `bulk-data/` is the multi-gigabyte FEC and bill download, it is gitignored, and it must stay that way. Pages would not want it, and the site does not read it at runtime.
- An empty `.nojekyll` file tells Pages to serve the files as they are.

The public site is [https://cube-oakley.github.io/the-ai-war/](https://cube-oakley.github.io/the-ai-war/). The repository is [Cube-Oakley/the-ai-war](https://github.com/Cube-Oakley/the-ai-war). Pages does not add a link back to the repository, so the site's Contribute page does.

A contributor's path is a pull request that edits `assets/js/data.js` (and `data/congress/evidence.json` when a member of Congress changes), runs the validator, and commits the regenerated `congress-data.js` if the Congress file changed. There is no build step for the homepage. An Issue is enough when the correction is a link and a sentence.

Pages bandwidth is GitHub's. A post that spreads is their CDN's problem, not an upload from the machine that holds the repo. GitHub documents a soft bandwidth allowance (historically 100 GB a month) and can throttle a site that treats Pages like a file host, but a chart of this size — a few hundred kilobytes of script, then portraits only as someone scrolls — is the kind of site Pages is for.

Hosting it at home through a Cloudflare tunnel does the opposite. Every visitor's HTML, script and portrait comes out of the home upload. The Congress page can lazy-load hundreds of portraits. A post that actually gets read would saturate a residential uplink and the site would stall. The tunnel is the option that falls over. Pages is the one that does not.

`bulk-data/` stays gitignored. It is not part of the published site.

## Image credits

Portraits and logos are local copies of Wikimedia Commons / Wikipedia thumbnails, fetched once with `node tools/fetch-avatars.mjs`. Logos are trademarks of their owners. The in-page **Image credits** dialog links back to Commons. No image is hotlinked at runtime.

## Caveats

Scores are editorial judgments from the cited record, not measurements. Reasonable people will disagree by 10–20 points. “Open weights” is not the same as “open source”. A few sources are paywalled or may change; each carries the date it was checked. The newest card is dated **17 December 2026**. Cards that were not reopened still carry the day they were last judged.
