# Foundry

A factory that builds and maintains AI factories.

An **AI factory** is a set of agents, skills and rules that turns an input into a product through fixed steps:

```
intake -> plan -> build -> gates -> reviewers -> human decision -> log
```

Only the filling changes per domain:

| Part      | Software factory   | Construction factory           | Research factory     |
|-----------|--------------------|--------------------------------|----------------------|
| Input     | GitHub issue       | design question, building task | question             |
| Product   | pull request       | drawing, spec, materials list  | cited report         |
| Gates     | tests, CI          | building code, budget, sizes   | sources checked      |
| Reviewers | code, security, UX | structure, cost, electrics     | fact-check, bias     |
| Human     | merge              | buy / build                    | act on it            |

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
