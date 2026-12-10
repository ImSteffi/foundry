# Foundry - working in this repo

Foundry is a factory that builds and maintains AI factories. An AI factory = agents + skills + rules that turn an input into a product through fixed steps: intake -> plan -> build -> gates -> reviewers -> human decision -> log. See README.md.

## Rules

- Foundry never edits a running factory directly. It only produces tested proposals.
- A human approves every new factory and every change.
- Every factory logs every job and has an eval set from day one.
- Every maintenance run has a cost cap.
- Factories are named by the type of work (Software Engineering, Science, Construction), never by project.
- Public repo: no client names, emails or private paths. Local paths go in CLAUDE.local.md (gitignored).
- Do not copy text or code from the GPL-3.0 upstream of the Software Engineering Factory until license compatibility is decided. Describe it in your own words.
- Plain hyphens only, no long dashes.
- No commit or push without an explicit request.

## Build order

1. Common job log format
2. Eval sets per factory
3. Maintenance features (weakest line -> one change -> old vs new on the same eval set -> human approves)

## Docs site

`docs/` is plain HTML/CSS/JS with no build step, no CDN and no web fonts; it must work by opening any page from disk and on GitHub Pages (relative links only). Never fetch data at runtime.

Pages, all sharing the same top nav (current page marked with `aria-current="page"`), footer, `style.css` and `app.js`:

- `index.html` - introduction only: title, subtitle, link buttons, "what it is", the standard production line diagram, a short list of the factories.
- `factories.html` - factory registry cards + skills map with technique filter.
- `research.html` - research entries; dated ones newest first, undated ones after them as the roadmap.
- `decisions.html` - origin, ground rules, decision log.
- `releases.html` - releases, newest first.

`docs/data.js` (`window.FOUNDRY`) is the single source of content: update it with every decision, research entry, factory change and release. `app.js` fills whichever `data-slot` containers exist on the current page. A new page = copy an existing HTML file, add it to the nav on every page, add its slots to `app.js`.

To add a research entry: append one object to `research` in `data.js` with `id`, `phase` (optional), `date` (`YYYY-MM-DD`, or `null` if not started), `title`, `status` (`done`, `in progress`, `next`, `planned`), `summary`, and optional `output`, `findings` (list of strings) and `links` (list of `{ label, href }`). The field comment above the list in `data.js` is the reference. No HTML change is needed.

## Specs

Specs go in as GitHub issues. The Software Engineering Factory builds Foundry from them.

## Next step

Write `DESIGN.md`: the shared skeleton of the existing factories (Software Engineering, Science) - steps, files per job, gates, reviewer pattern, human decision points, logs - and where they differ. Then mark research entry `skeleton` (phase 1) as done in `docs/data.js` with a date, summary and findings.
