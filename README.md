# Foundry

Early design notes for a tool that sets up and maintains repeatable work pipelines: fixed steps from an input to a finished result, with checks and a person deciding at the end.

```
intake -> plan -> build -> gates -> reviewers -> human decision -> log
```

Docs: [docs/index.html](docs/index.html).

## Pipelines

| Pipeline | Status | Input | Result | Checked by | Person decides |
|---|---|---|---|---|---|
| Software | in use | GitHub issue | pull request | code, security, UI, UX reviewers | merge |
| Experiments | in use | problem with a measurable target | change kept or dropped, compared to a baseline | blind review on a fixed list | what to do with the result |
| Construction | planned | design question or building task | drawing, spec, materials list | structure, energy, fire, inspector | buy or build |

## What it should do

1. Set up a new pipeline for a kind of work: steps, checks and folder layout.
2. Read each pipeline's job logs, find the weakest step, propose one change, and compare old and new on the same test set.
3. Keep shared checks and the log format in one place, so a fix in one pipeline can be offered to the others.

## Rules

- It never changes a running pipeline directly, only sends tested proposals.
- A person approves every new pipeline and every change.
- Every pipeline logs every job and has a test set from the start.
- Every maintenance run has a cost cap.

## Status

Early design.

## License

MIT
