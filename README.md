# The Unresolved — a casebook of the unexplained

A static, dependency-free website: 32 sourced case files (29 mysteries + 3 conspiracy-magnet places, with the Bermuda Triangle filed in both), an interactive dossier reader, a searchable “Closer Look” index of every file, public-opinion polls, investigator tools, and a local search guide.

## Run it

Open `index.html` in a modern browser, or serve the folder:

```
python3 -m http.server 8000
```

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | Page shell: hero, start-here guide, case archive, conspiracy shelf, dossier, opinion, tools, method, about, footer |
| `data.js`, `legends.js`, `research-cases.js` | The original 15 case records |
| `new-cases.js` | The 15 cases added in November 2026 (Somerton Man to the Nazca Lines), each with 6 exhibits, 3 theories, 5 slides and 2–4 sources |
| `case-index.js` | “A Closer Look”: the full-screen searchable index of all 32 files, with kind filters, sorting and a per-browser shortlist |
| `secret-places.js` | Area 51 and Denver Airport case files (appended to `CASES`) |
| `myths.js` | Myth Lab: twelve settled beliefs (astrology, full moon, palmistry, dowsing, Ouija), each with the claim, the test and the sources. Deliberately not part of `CASES` — these are answered, not open |
| `app.js` | Case cards, filters, dossier renderer, theory badges, polls |
| `enhancements-core.js` | `CASE_META` topics/aliases and `matchesFilters` |
| `enhancements.js` | "Ask the Casebook" offline guide |
| `tools.js` | Evidence board, claim checker, atlas map, notebook, quiz |
| `world-map.js` | Public-domain Natural Earth country outlines |
| `style.css`, `tools.css`, `enhancements.css` | All styling |

## Content model (important when editing)

Each case in `CASES` has: `id, no, short, title, cardTitle, region, year, kind, status, symbol, question, summary, facts, theories, timeline, slides, sources`.

- `facts` → the Evidence tab; each row is `[title, text, sourceURL]`.
- `theories` → `[title, text, label]`. **Any number is fine** — the tab counts itself.
- `timeline` → `[date, text]`, `slides` → `[label, heading, text]`.
- `sources` → `[org, description, URL]`.

Adding a case: append it to the end of `CASES` (never insert), give it the next `no`, add a `CASE_META` entry with `topic` (one of `disappearances | history | documents | natural | legends | secret`) and `aliases`, and add its `locations` row in `tools.js` (same index) if it should appear on the map. Add a `.art-<id>` background in `style.css` if you want custom card art.

## Method

Content is checked with the SIFT method (Stop, Investigate the source, Find better coverage, Trace to the original). Sources are ranked: official records → peer-reviewed research → reputable news/reference → careful summaries. See the "Method & sources" section of the site.

## Imagery policy

Only documented archival material is shown, each with a caption, credit and link to its source and rights page. Everything else on the page — including the per-case location plates — is drawn from data, not invented: the plates use each case's documented coordinates over public-domain Natural Earth coastlines.

## Notes

- All data is client-side; notes, progress, board and quiz-best live in `localStorage`.
- No build step, no frameworks, no trackers.
