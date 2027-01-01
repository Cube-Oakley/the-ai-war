# The AI War

A static, self-contained map of the AI power fight: who wants the weights kept closed, and who wants them released. The plain-language case for why that fight matters, the tools used to research and draft the cards (DeepSeek V4.1 Flash, Grok 4.7 and Codex), and the scoring rubric are in [`why.html`](why.html).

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

The homepage [What changed](index.html#latest) roundup shows the 12 newest headlines and any others from the same day as the twelfth. [Full history](changes.html) keeps earlier headlines, [score changes](changes.html?view=scores) and [all dated actions](changes.html?view=actions). You can search the archive, filter by year or profile type and share the resulting URL.

Opening a profile gives you a shareable URL such as `index.html#tom-cotton`. The [politician chart](index.html?view=politicians) includes every scored official. Search and filters on the homepage also include officials omitted from its initial view.

## Contents

```
index.html                  the curated homepage
changes.html                the searchable news, scores and actions archive
why.html                    plain-language explanation of why open versus closed matters
contribute.html             how to send a correction or a sourced addition
politicians.html            the Congress deep dive (all 538 seated members)
assets/css/style.css        homepage styles
assets/css/changes.css      archive styles
assets/css/explore.css      deep-dive styles
assets/js/data.js           ← the curated dataset (edit this)
assets/js/congress-data.js  generated Congress dataset
assets/js/shared.js         chart and archive formatting and headline sources
assets/js/app.js            homepage rendering, search, filters, panel
assets/js/changes.js        archive views, filters and shareable URLs
assets/js/explore.js        Congress table, filters, detail panel
assets/img/                 local avatars, logos and member portraits
assets/img/congress/        congressional portraits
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
tools/validate-data.mjs     checks IDs, scores, dates, sources, headlines and score history
```

## Data schema

`assets/js/data.js` defines `window.AI_WAR`. Each item in its `entities` array has this shape.

```js
{
  id: "openai",
  name: "OpenAI",
  short: "OpenAI",            // label under the circle
  kind: "company",            // company | person | politician | org | media
  role: "GPT models, ChatGPT and the gpt-oss releases",
  stance: -65,                // -100 … +100
  trend: "closed",            // open | closed | steady
  confidence: "strong",       // strong | moderate | thin
  updated: "2026-12-26",      // the day this score and writeup were last judged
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

`src` indexes are zero-based references into that entry's `sources` array. An optional `label` on a source distinguishes links to the same publisher in a single action, such as “Weight files” and “Licence”.

The entry's `updated` value is its review date. The action date records when the event happened. Keep year-only or month-only dates when a source gives no finer detail. Leave older reviews dated as they were. The dataset's own `updated` must equal the most recent review.

### Keeping history across updates

Headlines and actions use event dates. Earlier headlines were reconstructed from the dated evidence on the cards, going back to March 2023. The score log starts with changes visible in the December 2026 revisions of `assets/js/data.js` in Git. Dates on those entries reflect when the site changed a score. Initial placements and unchanged reviews have no score change.

1. Keep older actions and sources. Add sources at the end of each card's `sources` array so that saved references stay valid. New actions appear automatically in the archive.
2. Add a news item to `highlights` with a full `date`, `title` and profile `ids`, leaving earlier items in place. The first profile supplies the source from its action on that date. Specify `src` to choose a particular source. When several actions share the day, use a source that identifies exactly one of them.
3. When a score moves, copy the prior `updated` and `stance` into the card's `previous` object. The Congress build also carries this comparison into the relevant dossier. Add a record to `scoreChanges` with the new review date, the profile ID, both scores, a source index and a short explanation. Preserve every earlier record even when replacing `previous`.

```js
// highlights
{ date: "2026-12-28", title: "Ant Group publishes LLaDA3.0-Live weights for a local speech model", ids: ["ant-group"], src: 5 }

// scoreChanges
{ date: "2026-12-31", id: "ant-group", from: 82, to: 85, src: 8, note: "The MIT licence lets developers run and modify LLaDA3.0-Air-Preview independently." }
```

Run `node tools/validate-data.mjs` and open the [profile's history](changes.html?view=scores&profile=ant-group) to verify the result.

### Adding a profile

To add an entry, give it a unique `id`, set the fields above and run `node tools/validate-data.mjs`. For a local avatar, add the file under `assets/img/`, set `image` and include the source and licence in the image credits in `index.html`. Leave `image` null to show initials.

For sitting members of Congress, keep the profile and the Bioguide record in `data/congress/evidence.json` in sync. Use `lastChecked` for the dossier's review date. Run `node tools/build-congress.mjs` to regenerate `assets/js/congress-data.js`. See the [Congress data notes](data/congress/README.md) for rebuilding the underlying measures and checking bill text.

## The Congress deep dive

As of 29 December 2026, [the explorer](politicians.html) covers 538 sitting members of the 119th Congress, including six non-voting delegates. The 71 reviewed members have personal scores. The other 467 are marked **ungraded**. A member can have a bill record without a personal score.

The explorer tracks 352 measures, four House floor votes and the Energy and Commerce markup of H.R. 10152. Search by title or number, or link straight to [a bill’s member records](politicians.html?bill=HR11301#members). The 145 reviewed measures support a separate bill average for 171 members. Only measures with a nonzero score count. Sponsorship carries weight 1, active cosponsorship 0.45 and a recorded yea or nay 0.6. A member needs a total weight of at least 1 to show an average.

Funding data covers 2026-cycle FEC filings through 29 November 2026. The explorer separates employees’ personal gifts, AnthroPAC, AI-policy PAC contributions and independent spending. Money is background information. It never determines a score.

## Deploying to GitHub Pages

This is the host the site is built for. GitHub Pages serves static files from the repo. It has no database, no server-side code, and no place to hide an API. The site already fits that:

- All pages load CSS and JS with relative paths. The data lives in plain scripts (`assets/js/data.js`, `assets/js/congress-data.js`). It works from `file://` and from a Pages URL.
- Images are local copies. Nothing on the page depends on a CDN or a live third-party host. Source links are ordinary outbound links the reader's browser follows.
- The publishable tree, with `bulk-data/` left out, is about 26 MB. The largest file is the generated Congress script, well under GitHub's 100 MB file limit. `bulk-data/` is the multi-gigabyte FEC and bill download, it is gitignored, and it must stay that way. Pages would not want it, and the site does not read it at runtime.
- An empty `.nojekyll` file tells Pages to serve the files as they are.

The public site is [https://cube-oakley.github.io/the-ai-war/](https://cube-oakley.github.io/the-ai-war/). The repository is [Cube-Oakley/the-ai-war](https://github.com/Cube-Oakley/the-ai-war). Pages does not add a link back to the repository, so the site's Contribute page does.

A contributor's path is a pull request that edits `assets/js/data.js` (and `data/congress/evidence.json` when a member of Congress changes), runs the validator, and commits the regenerated `congress-data.js` if the Congress file changed. There is no build step for the homepage. An Issue is enough when the correction is a link and a sentence.

Pages bandwidth is GitHub's. A post that spreads is their CDN's problem, not an upload from the machine that holds the repo. GitHub documents a soft bandwidth allowance (historically 100 GB a month) and can throttle a site that treats Pages like a file host, but a chart of this size — about 1.5 MB of scripts before compression, then portraits as someone scrolls — is the kind of site Pages is for.

Hosting it at home through a Cloudflare tunnel does the opposite. Every visitor's HTML, script and portrait comes out of the home upload. The Congress page can lazy-load hundreds of portraits. A post that actually gets read would saturate a residential uplink and the site would stall. The tunnel is the option that falls over. Pages is the one that does not.

`bulk-data/` stays gitignored. It is not part of the published site.

## Image credits

Portraits and logos are local copies from Wikimedia Commons, Wikipedia, congressional records and publishers’ Hugging Face profiles. Logos are trademarks of their owners. The in-page **Image credits** dialog links to the sources. No image is hotlinked at runtime.

## Caveats

Scores are editorial judgments from the cited record. Reasonable people will disagree by 10–20 points. “Open weights” and “open source” have different meanings. A few sources are paywalled or may change. The newest card is dated **31 December 2026**. Cards that were not reopened still carry the day they were last judged.
