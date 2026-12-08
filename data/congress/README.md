# Congress staging data

This folder is the working dataset behind `politicians.html`. The homepage stays curated; this list is exhaustive.

Current snapshot: **539 members** — 100 senators, 439 representatives (433 voting members plus 6 non-voting delegates). The 119th Congress is still seated; two House seats are vacant.

## Files

| File | What it is |
|---|---|
| `roster.json` | Normalised member roster from `unitedstates/congress-legislators`, fetched 2026-12-05. One object per member with bioguide, GovTrack, OpenSecrets, FEC ids, chamber, state, district, party, official site and Senate class. |
| `funding-anthropic-members.tsv` | Per-member Anthropic employee gifts for the 2026 cycle: bioguide, people giving, gifts, amount. Matched through the recipient candidate committee. |
| `funding-anthropic-pac.tsv` | AnthroPAC's own contributions to each member's committee (FEC id C00946111), the committee's money rather than employees' money. |
| `funding-anthropic.tsv` | Recipient committees for the Anthropic gifts, most money first, with the FEC candidate and member each committee belongs to. |
| `funding-anthropic-summary.json` | Org-level totals for Anthropic: donors, gifts, committees, total, the slice that reached members, top donors, AnthroPAC totals. |
| `funding-openai-members.tsv` | Per-member OpenAI-linked money for the 2026 cycle: bioguide, people giving, gifts, amount. Matched through the recipient candidate committee. |
| `funding-openai.tsv` | Recipient committees for the same money, with the FEC candidate the committee belongs to and the sitting member (if any). This is what the money snapshot and the per-member panel read. |
| `funding-openai-summary.json` | Org-level totals from that build: donors, gifts, committees, total, attributed-to-members slice, top donors. |
| `funding-ai-pacs.tsv` | Per-member AI-policy PAC money, built by `node tools/build-ai-pac-funding.mjs` from FEC committee transactions: contributions that reached the campaign, and outside spending that named the candidate, listed PAC by PAC. |
| `funding-ai-pacs-summary.json` | Per-PAC totals behind that file, plus the curated list (id, name, what it is). |
| `ai-bills.tsv` | One row per AI measure of the 119th Congress: id, title, policy area, sponsor, cosponsor count, votes, latest action, and the title text that made it count as AI. |
| `ai-bill-people.tsv` | Sponsor and cosponsor rows for those measures: bill, bioguide, role, date. |
| `ai-votes.tsv` | Recorded floor votes taken on an AI measure: chamber, date, roll number, question, result and the Yea/Nay/Present/Not-voting tally counted from the roll-call file. Rebuilt by `tools/build-ai-bills.mjs`. |
| `ai-vote-positions.tsv` | How each member voted on those floor roll calls. |
| `ai-votes-committee.tsv` | Committee markups the clerk's floor files do not carry. Same columns as `ai-votes.tsv`. `build-congress.mjs` merges this in; `build-ai-bills.mjs` does not touch it. |
| `ai-vote-positions-committee.tsv` | How each member voted on those markups. |
| `ai-bills-summary.json` | Totals behind those four files. |
| `bill-stance.json` | Hand-graded leaning of each AI bill on the access axis, with the reason and a quote from the bill text. The file to grow next. |
| `cache/votes/*.xml` | The House Clerk and Senate roll-call files, fetched once and kept so the vote build runs offline. |
| `cache/itcont-openai-2026.txt` | Every itemized individual receipt in the FEC 2026-cycle bulk file whose contributor employer matches OpenAI (`OPENAI`, `OPENAI GROUP PBC`, `OPENAI OPCO, LLC`, …). The pipe-delimited `itcont.txt` lines, unfiltered beyond that. |
| `cache/fec-2026-committees.tsv` | Committee → FEC candidate links (from the bulk `cm`/`ccl`/`cn` files) for every committee named in the extract, so the money build runs offline. |

`bulk-data/` at the project root holds the downloaded FEC zips and the extracted `cm.txt`, `ccl.txt`, `cn.txt` and `itpas2.txt` (2.7 GB, git-ignored). `bash tools/fetch-fec-bulk.sh` refetches anything missing, extracts it and rebuilds the OpenAI employer extract and the committee lookup.
| `evidence.json` | Per-member evidence dossiers, keyed by bioguide. **This is the file to grow.** |
| `../assets/js/congress-data.js` | Generated output for the page. Do not hand-edit; run `node tools/build-congress.mjs`. |

## Evidence schema

```json
{
  "M001199": {
    "score": -34,
    "status": "scored",
    "confidence": "moderate",
    "trend": "closed",
    "summary": "Why this placement, in one paragraph.",
    "actions": [
      { "date": "2026-12-01", "title": "…", "detail": "…", "src": [0] }
    ],
    "sources": [
      { "title": "…", "publisher": "…", "date": "2026-12-01", "url": "https://…" }
    ],
    "reasons": ["…"],
    "caution": "A caveat, if the evidence is indirect.",
    "tags": ["china-hawk"],
    "dimensions": { "access": -34 },
    "lastChecked": "2026-12-05"
  }
}
```

`lastChecked` is the day that member's score and writeup were last judged. The dossier shows it as "Position as of". Set it when you edit the entry, and leave it alone on members you did not reopen. Action dates stay the day the event happened. Bump the file's top-level `updated` if yours is newer; `build-congress.mjs` copies that onto the page.

`status` is one of:

- `scored` — there is a dated public action and a defensible placement.
- `undecided` — the member has mixed or contradictory evidence; score near 0.
- `no-record` — the member has no public AI signal yet. Omit the entry entirely; the build treats absence as ungraded.

`dimensions.access` is the open↔closed score used on the page. There is **one axis only**: “stop advancing” counts as closed when it keeps the frontier private, gated or unreleased. A lab that pauses shipping does not publish its weights, so slowing public access and keeping the model closed are scored as the same move. Do not add a second restriction/advancement axis.

## How a member gets scored

1. Find a dated action: a floor/committee statement, a first-party post, a sponsored or cosponsored AI bill, a recorded vote, a campaign filing, a signed letter.
2. Add each action with its own `src` index into `sources`.
3. Set `score` from the access axis: negative = closed/controlled, positive = open/distributed, near 0 = genuinely mixed.
4. Add a `caution` when the evidence is about China export controls or data centres rather than weights.
5. Keep it one axis. If someone wants to slow frontier development, treat that as closed **only when** the action leaves access narrower; a pause paired with an open release is still mixed, not automatically closed.
6. Run `node tools/build-congress.mjs` and check the page at desktop and mobile widths.

Funding is context, not a verdict. Employee gifts are individuals' own money; AnthroPAC is the committee's money. Keep them separate in the UI and in the reasoning.

### How OpenAI money is attributed

One gift is reported several times in FEC data: the conduit's filing (ActBlue/WinRed), the campaign's own filing of the earmark, and in-kind earmark lines. `tools/build-employer-money.mjs` therefore counts a gift once per **donor + date + amount + beneficiary committee**, then maps the beneficiary through `cache/fec-2026-committees.tsv` to a candidate, and the candidate through the roster's FEC id to a member.

- A gift to a committee that belongs to a sitting member is attributed to them.
- A gift to a joint fundraising fund stays at the fund: only 18 of the 1,344 joint-fundraising committees have any disbursement rows in this bulk file, and the ones checked sent most of their money through ActBlue, so a split would be a guess.
- A gift to a super PAC, joint fund, conduit or a non-seated candidate committee stays in `funding-openai.tsv` and out of the per-member table.
- ActBlue receipts that name no beneficiary cannot be attributed at all; they stay on the ActBlue line.
- To rebuild: extract the rows again and run the tool. The full input is `indiv26.zip` (2.7 GB → 7.3 GB `itcont.txt`) from the [FEC bulk data page](https://www.fec.gov/data/browse-data/?tab=bulk-data), filtered on employer, plus `cm26.zip`, `ccl26.zip`, `cn26.zip` for the committee links.

### Which PACs count as AI money

`tools/build-ai-pac-funding.mjs` holds a short curated list, each with a note, because committee names lie: the Appraisal Institute's “AI PAC” and Alignment Health are not AI.

| PAC | What it is |
|---|---|
| Americans for Responsible Innovation PAC (C00893883) | PAC of the ARI AI-policy lobby; the largest giver to sitting members in this cycle |
| Responsible Innovation PAC (C00873356) | same treasurer as ARI PAC |
| Humanity Above Artificial Intelligence PAC (C00946855) | anti-advancement PAC |
| Guardrails Alliance (C00949487) | pro-safeguards super PAC; spends as electioneering and independent expenditures, not contributions |
| Leading the Future (C00916114) | pro-AI industry super PAC (Brockman, Andreessen) |
| Public First Action (C30003586) | 501(c)(4) funded by Anthropic; cannot give to candidates |
| Torch.AI PAC (C00785741) | PAC of the AI data company |

### Why this differs from the Anthropic network project

`kevinnbass/anthropic-political-money-and-network` is the source the Anthropic column used before this build, and its per-member figures are larger: roughly $6.4M–$7.1M of employees' money against $2.44M here. The gap is a definition, not an error. That project credits a member with gifts to their joint fundraising funds at face value — a $212,999 gift to Ossoff Victory Fund counts as $212,999 for Ossoff. This dataset counts only money that reached the member's own committee; victory-fund gifts stay at the fund (they show in `funding-anthropic.tsv`). Their cut-off is 17 Nov 2026, this one 29 Nov; they net some refunds differently. Both are reproducible from FEC filings; they answer slightly different questions.

Two kinds of money are kept apart: `24K` contributions reached the campaign, while `24A`/`24E` are outside spending that named the member without giving them anything. Anthropic's own PAC is not in this list — it has its own line, so nothing is counted twice.

### Which bills count as AI, and how the votes are counted

`tools/build-ai-bills.mjs` reads the CRS Bill Status files for the 119th Congress from govinfo (`bulk-data/bills-119/`, ~20,000 measures, 85 MB of zips; `bash tools/fetch-bills-bulk.sh`).

- A measure counts as AI when one of its **own titles** or its **CRS subjects** mentions artificial intelligence, machine learning, deepfakes, chatbots, algorithmic or automated decision-making, model/neural-network language, or the word “AI”. **Titles that only cover a portion of an omnibus are ignored** — otherwise the NDAA matches on one of its forty sub-titles. That yields 312 measures: 188 House, 124 Senate, including concurrent and simple resolutions.
- Titles are matched, subjects rarely carry the tag: CRS files most AI bills under “Advanced technology and technological innovations”, so a subject-only filter would find almost nothing.
- Sponsorship and cosponsorship are read from the same file; sponsors who have since left the chamber stay in `ai-bill-people.tsv` but are not counted as sitting members. A member's count says what they are working on, **not** where they stand on open vs closed access; it goes in the dossier as evidence, not into the score.
- Votes come from the `recordedVotes` block of each measure, which names the roll call. The House Clerk and Senate files are cached in `cache/votes/`, and the parsed per-member count is **checked against the tally each chamber publishes** in the same file, so a parsing slip shows up as a warning rather than a wrong number.
- Only 3 AI measures have had a recorded floor vote in the 119th (HR 1770, HR 5764, S 146 — all under suspension of the rules, all passed). Everything else is pending or went through by voice vote, which is why most dossiers show no vote.
- One committee markup is kept by hand in `ai-votes-committee.tsv`: Energy and Commerce roll call 6 on 16 September 2026, ordering H.R. 10152 reported, 26 yeas, 21 nays, 7 not voting. It was a party line (the committee roster is the [Clerk's list of 2 November 2026](https://clerk.house.gov/committee_info/scsoal.pdf); the tally sheet is [CRPT-119-IF00-Vote006-20260916](https://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote006-20260916.pdf)). The "Joyce" yea is John Joyce of Pennsylvania (J000302), the member on the committee, not David Joyce of Ohio. A yea or a nay moves a member's bill-lean number only when they already have enough other graded bills to cross the weight threshold. It is not a score, and it is not evidence that each Republican is Evans-level open or each Democrat is closed.
- Rebuild: `node tools/build-ai-bills.mjs && node tools/build-congress.mjs`.

## Grading a bill on the access axis

A member's sponsorship only means something if the bill itself cuts one way. `data/congress/bill-stance.json` holds a hand-written leaning per bill, with a quote, and `node tools/check-stance.mjs` proves every quote is really in that bill's text file.

The rubric is the same one axis, applied to what the bill does to `who may run, modify and release a model`:

- **closed** — the bill adds a gate or a fixed cost to releasing weights or deploying a model: licensing, registration, pre-deployment approval, audits or impact assessments, liability, a compute or token tax, a moratorium on compute, a procurement bar on certain models. The test for "bad" here is whether the cost falls as a fixed overhead a large lab can absorb and a small one cannot.
- **open** — the bill lowers the cost of entry or widens access: public research compute and data, open-licensing requirements, exemption of open-source models from a rule, small-developer safe harbours and carve-outs, grants and prizes that come with compute access, antitrust and interoperability duties.
- **mixed** — the bill cuts both ways, or its direction depends on how it is implemented (a federal liability framework, repealing the national AI policy framework and leaving state rules standing).
- **none** — the bill is about AI but says nothing about who controls access: elections and deepfake labelling, workforce and education, data centres and energy, agency procurement, studies. A bill that only tightens chip export rules is tagged `export` and stays out of the bill lean, because the bill text itself is not a weight licence.

Two rules that keep the grades honest:

- A bill that only *funds talent* (scholarships, K-12 literacy, apprenticeships) is `none`, not open. It widens who can learn the field, not who may build or release a model. Only compute, data, weights and licensing count.
- Data-centre siting and Medicare/VA programme rules are tagged, not scored, unless they actually bar a model from being used.
- Chip export controls are not automatically a closed score, and they are not automatically irrelevant. They count on a member's score when they starve the labs that currently ship the leading open weights, or when the member uses the chip issue to go after the people and companies the open camp is organised around. A generic China speech with no such action stays ungraded.

A member's lean is the weighted average of the graded bills in front of them — sponsoring counts 1, cosponsoring 0.45, a recorded vote 0.6 in the direction of the vote — and only bills that move the axis carry weight. It needs a total weight of at least 1, so one cosponsorship never makes a score. It is **evidence, not the member's score**: the score in `evidence.json` still needs a dated action and a judgement, and a bill lean of +5 from a gate bill and a compute-access bill is honestly "mixed".

Coverage so far: **131 of 312 measures graded** (25 closed, 8 open, 7 mixed, 91 neutral), chosen by cosponsor count so the highest-reach bills went first. That gives 66 members a bill-based lean (52 closed, 13 open) on top of the curated scores. The extra leans are people who already had a graded bill and then voted on the H.R. 10152 markup; a party-line yea or nay by itself is still under the weight that displays a lean. To continue: `node tools/show-bill-text.mjs --top 20` prints the next ungraded bills with their headings and access-relevant sentences, `node tools/show-bill-text.mjs HR2385` prints one bill, and `node tools/check-stance.mjs` checks the file afterwards.

## Research queue

The page currently shows:

- **8 scored members** (the Congress entries already curated on the homepage).
- **165 members with Anthropic-linked money** — $2,442,063 of employee gifts reached their committees, plus $195,750 from AnthroPAC; $16.3M in all itemized gifts from 313 donors went to 441 committees, most of it to PACs, conduits and victory funds rather than to a member.
- **58 members with OpenAI-linked money** — employee gifts only, $178,069 reaching sitting members, out of $26.6M across 110 donors and 176 committees, of which $25.0M is Greg Brockman's two super-PAC cheques.
- **111 members with AI-policy PAC money** — $273,500 in contributions to their committees from ARI PAC, Responsible Innovation PAC and Humanity Above AI PAC; $315,884 of AI outside spending named candidates instead of giving to them.
- **312 AI measures in the 119th Congress**, 158 members sponsoring one, 381 cosponsoring one, 1,436 sponsor/cosponsor links, and 3 recorded floor votes with 1,295 member positions.
- **131 of those measures graded on access** (25 closed, 8 open, 7 mixed, 91 neutral), giving **66 members a bill-based lean** (52 closed, 13 open) — a second, weaker signal next to the curated scores. H.R. 10152 is the new open grade.
- **531 members with no graded AI record yet** — the bill and vote data above is evidence they are working on AI, not a stance.

Next data to add, in order of usefulness:

1. OpenAI's own PAC, super-PAC and 501(c)(4) money — check whether the company has a committee this cycle; none appears in the 29 Nov 2026 committee master.
2. Public First Action's sponsored super PACs, so the Anthropic side's election spending shows per member instead of only as outside spending.
3. Public statements and press releases, especially on open weights, export controls, data centres, and pre-release testing — the thing that can actually move a score in either direction.
4. Amendments and committee votes on AI measures: floor roll calls are rare, but amendments and markups carry positions the Bill Status record only partly captures.
5. A first pass of scores for the members with clear committee roles (Judiciary, Commerce, Armed Services, Foreign Affairs, China Select, Banking).

One-axis rule: a “pause” or “stop AI” position is evidence for the closed end when it keeps the frontier private or gated. The score follows what happens to access, not the slogan.

Photos: 538 of 539 members have a local portrait (congress.gov where available, Wikipedia fallback otherwise). James Gallagher has no free thumbnail and falls back to initials.
