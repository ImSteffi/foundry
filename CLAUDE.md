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

## Docs page

`docs/` is plain HTML/CSS/JS with no build step; it must work by opening `docs/index.html` from disk. `docs/data.js` is the single source: update it with every decision, research phase, factory change and release. Never fetch data at runtime.

## Specs

Specs go in as GitHub issues. The Software Engineering Factory builds Foundry from them.

## Next step

Write `DESIGN.md`: the shared skeleton of the existing factories (Software Engineering, Science) - steps, files per job, gates, reviewer pattern, human decision points, logs - and where they differ. Then record it as research phase 1 done in `docs/data.js`.
