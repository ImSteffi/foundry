# Foundry

A factory that builds and maintains AI factories.

An **AI factory** is a set of agents, skills and rules that turns an input into a product through fixed steps:

```
intake -> plan -> build -> gates -> reviewers -> human decision -> log
```

Docs: [docs/index.html](docs/index.html) (factory registry, skills map, decision log, releases).

## Factories

Named by the type of work, not by project.

| Factory                      | Status  | Input                       | Product                                  | Reviewers                          | Human            |
|------------------------------|---------|-----------------------------|------------------------------------------|------------------------------------|------------------|
| Software Engineering Factory | in use  | GitHub issue                | pull request                             | code, security, UI, UX             | merge            |
| Science Factory              | in use  | problem with a measurable target | change kept or archived vs baseline + lesson | blind review on a fixed rubric | act on result    |
| Construction Factory         | planned | design question, building task | drawing, spec, materials list         | structure, energy, fire, inspector | buy / build      |

## What Foundry does

1. **Builds factories** - asks about a domain and outputs the agents, skills, gates and folder layout for a new factory.
2. **Maintains factories** - reads each factory's job logs, finds the weakest production line, proposes one change, tests old vs new on the same eval set, and shows the numbers.
3. **Shares improvements** - gates, reviewer patterns and the log format live in one library, so a fix in one factory becomes a proposal for the others.

## Rules

- Foundry never edits a running factory directly. It only sends tested proposals.
- A human approves every new factory and every change.
- Every factory logs every job and has an eval set from day one.
- Every maintenance run has a cost cap.

## Status

Early design. Built with Claude Code.

## License

MIT
