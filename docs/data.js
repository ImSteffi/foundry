/*
 * Foundry docs - single source of truth.
 * Every decision, research entry, factory and release is recorded here.
 * The pages (index, factories, research, decisions, releases) are rendered from
 * this object by app.js. No fetch, works over file:// and on GitHub Pages.
 */
window.FOUNDRY = {
  meta: {
    name: "Foundry",
    tagline: "A factory that builds and maintains AI factories.",
    repo: "https://github.com/ImSteffi/foundry",
    license: "MIT",
    updated: "2026-12-10"
  },

  intro: {
    paragraphs: [
      "An AI factory is a set of agents, skills and rules that turns an input into a product through fixed steps. The steps stay the same in every domain; only the filling changes: what counts as input, which gates check the work, which reviewers look at it, and what the human decides at the end.",
      "Foundry does three things. It builds new factories from a description of a domain. It maintains existing factories: it reads their job logs, finds the weakest production line, proposes one change, and tests old against new on the same eval set before a human approves. And it shares improvements: gates, reviewer patterns and the log format live in one common library, so a fix in one factory becomes a proposal for the others."
    ],
    rules: [
      "Foundry never edits a running factory directly. It only sends tested proposals.",
      "A human approves every new factory and every change.",
      "Every factory logs every job and has an eval set from day one.",
      "Every maintenance run has a cost cap."
    ]
  },

  // The standard production line shared by every factory.
  steps: [
    { id: "intake",    name: "Intake",         desc: "Read the request, decide if it is in scope, rate its risk." },
    { id: "plan",      name: "Plan",           desc: "Turn the request into a spec with testable acceptance criteria." },
    { id: "build",     name: "Build",          desc: "An agent produces the product exactly as planned." },
    { id: "gates",     name: "Gates",          desc: "Scripts check hard rules: tests, budgets, limits." },
    { id: "reviewers", name: "Reviewers",      desc: "Independent agents review through fixed lenses." },
    { id: "human",     name: "Human decision", desc: "A person approves, rejects or sends it back." },
    { id: "log",       name: "Log",            desc: "Every job is logged so the factory can be measured and improved." }
  ],

  // The registry. Factories are named by the type of work, not by project.
  factories: [
    {
      name: "Software Engineering Factory",
      status: "in use",
      input: "GitHub issue",
      product: "Pull request",
      flow: [
        "GitHub issue",
        "Intake: accept, ask for info or reject; rate risk",
        "Spec: acceptance criteria",
        "Builder: implements on its own branch, opens a draft PR",
        "Reviewers: code, security, UI, UX lenses",
        "Approver: merge or escalate to a human",
        "Pull request"
      ],
      gates: "Tests and CI on the job branch; every reviewer lens must pass",
      reviewers: ["code", "security", "UI", "UX"],
      human: "Merge, or decide on anything the approver escalates",
      internalName: null,
      credit: "Adapted from an open-source software factory by another author (GPL-3.0). Upstream: UPSTREAM_TBD. We study it as a baseline, keep what works and combine it with our own ideas.",
      note: "Foundry itself is built by this factory: specs go in as GitHub issues."
    },
    {
      name: "Science Factory",
      status: "in use",
      input: "A problem with a measurable target",
      product: "A tested change, kept or archived against the baseline, plus a lesson",
      flow: [
        "Problem: measurable target, checks, baseline, hypothesis queue",
        "Select: weakest axis first, then cheapest; no repeats of known failures",
        "Cost lock: paid work needs explicit permission",
        "Plan: change exactly one variable",
        "Build: only in the job's own folder",
        "Gate: the project's check script",
        "Blind review: reviewers score two unlabeled sets",
        "Decide vs BASELINE.json: keep, archive or error",
        "Lesson + 1 to 3 new hypotheses"
      ],
      gates: "Project check script; the job may not touch the baseline, the checks or older experiments",
      reviewers: ["blind reviewer(s) on a fixed rubric", "optional second opinion"],
      human: "Allow paid jobs; answer blocked plans; act on the result",
      internalName: "katsevabrik (experiment factory)",
      credit: "Own work.",
      note: "This is also the engine for Foundry's maintenance loop: old vs new on the same eval set."
    },
    {
      name: "Construction Factory",
      status: "planned",
      input: "A design question or building task",
      product: "Drawings, specs, materials lists; later a Revit/AutoCAD-like design application",
      flow: [
        "Design question or building task",
        "Role agents plan and build their part",
        "Gates: building code, budget, sizes",
        "Reviewers: structure, energy, fire safety, inspection",
        "Human decides: buy / build"
      ],
      gates: "Building code, budget, dimensions (planned)",
      reviewers: ["structural engineer", "energy", "fire safety", "inspector"],
      roles: [
        "architect", "structural engineer", "electrician", "energy", "plumbing",
        "fire safety", "inspector", "procurement", "site manager", "plot",
        "permits", "foreman"
      ],
      human: "Buy, build, or send back",
      internalName: null,
      credit: "Own work. A team of 12 role agents already exists in a private project.",
      note: "Goal: help build a design application and use it to design a real family home."
    }
  ],

  // Techniques, each tagged honestly as used or planned.
  techniques: [
    { id: "orchestration", name: "LLM orchestration" },
    { id: "multiagent",    name: "Multi-agent" },
    { id: "prompt",        name: "Prompt design" },
    { id: "evals",         name: "Evals" },
    { id: "ab",            name: "A/B vs baseline" },
    { id: "hitl",          name: "Human-in-the-loop" },
    { id: "cost",          name: "Cost control" },
    { id: "logging",       name: "Structured job logs" },
    { id: "rag",           name: "RAG" },
    { id: "semantic",      name: "Semantic search" }
  ],

  // For each factory step: which techniques it demonstrates and whether that is real today.
  skillsMap: [
    { step: "intake",    technique: "prompt",        status: "used",    where: "Software, Science", note: "Intake agent decides accept / needs info / reject from a fixed prompt." },
    { step: "intake",    technique: "orchestration", status: "used",    where: "Software, Science", note: "One orchestrator session spawns every agent and moves the job between states." },
    { step: "intake",    technique: "semantic",      status: "planned", where: "Foundry",           note: "Find similar past jobs and known failures before accepting a new one." },
    { step: "plan",      technique: "prompt",        status: "used",    where: "Software, Science", note: "Spec writer and planner turn a request into testable criteria or a one-variable plan." },
    { step: "plan",      technique: "rag",           status: "planned", where: "Foundry",           note: "Give the planner the relevant lessons and library patterns as context." },
    { step: "plan",      technique: "cost",          status: "used",    where: "Science",           note: "Cost lock: a paid job stops and waits for permission." },
    { step: "build",     technique: "multiagent",    status: "used",    where: "Software, Science", note: "Builder agents work in their own branch or folder, resumed per round." },
    { step: "gates",     technique: "evals",         status: "used",    where: "Software, Science", note: "Tests, CI and project check scripts decide pass or fail." },
    { step: "reviewers", technique: "multiagent",    status: "used",    where: "Software, Science", note: "Several reviewer agents, each with one lens, in parallel." },
    { step: "reviewers", technique: "ab",            status: "used",    where: "Science",           note: "Blind review of two unlabeled sets, then compare to the baseline." },
    { step: "reviewers", technique: "evals",         status: "planned", where: "Foundry",           note: "A fixed eval set per factory so reviewer quality itself can be measured." },
    { step: "human",     technique: "hitl",          status: "used",    where: "Software, Science", note: "Merge or escalate; allow paid jobs; answer blocked plans." },
    { step: "log",       technique: "logging",       status: "used",    where: "Software, Science", note: "Each step writes one file per job; finished jobs get log lines." },
    { step: "log",       technique: "logging",       status: "planned", where: "Foundry",           note: "One shared log format across all factories (build order step 1)." },
    { step: "log",       technique: "ab",            status: "planned", where: "Foundry",           note: "Maintenance: test old vs new factory on the same eval set." },
    { step: "log",       technique: "cost",          status: "planned", where: "Foundry",           note: "Every maintenance run has a hard cost cap." }
  ],

  origin: {
    date: "2026-12-10",
    paragraphs: [
      "The idea: an AI factory that builds AI factories. Not every factory has to write code, so there should be one top-level factory that can output a software factory, a construction factory or a science factory, and later add features to them, evaluate them and maintain them.",
      "It started as a CV showcase and was then reframed as just a cool project: build it because it is interesting and useful, and let the work speak for itself.",
      "The repository was created public on the same day with a README and an MIT license."
    ]
  },

  /*
   * Research entries. To add one, append one object to this list:
   *   id        short unique slug, used as the anchor on research.html (research.html#<id>)
   *   phase     optional phase number in the build plan
   *   date      "YYYY-MM-DD" when it was done or last updated; null while it has not started
   *   title     one line
   *   status    "done", "in progress", "next" or "planned" (sets the badge colour)
   *   summary   2 to 4 sentences: the question and the answer so far
   *   output    optional: the file or artifact it produces
   *   findings  optional list of short strings, one per finding
   *   links     optional list of { label: "...", href: "..." }; relative paths or full URLs
   * Dated entries are shown newest first; undated ones are listed after them as the roadmap, in phase order.
   */
  research: [
    {
      id: "skeleton", phase: 1, date: null, status: "next",
      title: "Study existing factories (software, science) and extract the shared skeleton",
      summary: "Compare the Software Engineering and Science factories step by step: steps, files per job, gates, reviewer pattern, human decision points and logs. Write down what they share and where they differ.",
      output: "DESIGN.md", findings: [], links: []
    },
    {
      id: "log-format", phase: 2, date: null, status: "planned",
      title: "Common job log format",
      summary: "One log format that every factory writes, so jobs can be compared across factories and over time.",
      output: "Log spec + adapters for both factories", findings: [], links: []
    },
    {
      id: "eval-sets", phase: 3, date: null, status: "planned",
      title: "Eval set per factory",
      summary: "A fixed set of jobs per factory that an old and a new version can both be run against.",
      output: "Eval sets that old and new versions can be run against", findings: [], links: []
    },
    {
      id: "maintenance-loop", phase: 4, date: null, status: "planned",
      title: "Maintenance loop: weakest line -> one change -> old vs new -> human",
      summary: "Read the job logs, find the weakest production line, propose one change, run old against new on the same eval set and hand the result to a human.",
      output: "First tested proposal", findings: [], links: []
    },
    {
      id: "new-factory", phase: 5, date: null, status: "planned",
      title: "Build a new factory from a domain description (Construction Factory)",
      summary: "Generate the agents, skills, gates and folder layout of a new factory from a description of its domain, starting with construction.",
      output: "Generated agents, skills, gates, folder layout", findings: [], links: []
    }
  ],

  decisions: [
    { date: "2026-12-10", decision: "Name the project Foundry.", why: "A foundry makes the tools that make things; short and clear." },
    { date: "2026-12-10", decision: "License: MIT.", why: "Simple and permissive for a public project." },
    { date: "2026-12-10", decision: "Factories are named by the type of work, not by project.", why: "A factory serves many projects; the name should say what it produces." },
    { date: "2026-12-10", decision: "Foundry both builds and maintains factories.", why: "Building once is easy; keeping a factory good over time is the real value." },
    { date: "2026-12-10", decision: "Foundry never edits a running factory directly; it only sends tested proposals that a human approves.", why: "Changes must be measurable and reversible, and a person stays in control." },
    { date: "2026-12-10", decision: "Every factory logs every job and has an eval set from day one.", why: "Without logs and evals there is nothing to measure, so no way to improve." },
    { date: "2026-12-10", decision: "Build order: log format -> eval sets -> maintenance features.", why: "Maintenance depends on evals, and evals depend on comparable logs." },
    { date: "2026-12-10", decision: "Specs go in as GitHub issues and the Software Engineering Factory builds Foundry.", why: "Dogfooding: Foundry is the first customer of a factory." },
    { date: "2026-12-10", decision: "Docs are plain HTML/CSS/JS in /docs with data.js as the single source.", why: "No build step, works by double-clicking, GitHub Pages can serve it as is." },
    { date: "2026-12-10", decision: "Science Factory keeps its internal name katsevabrik until a tested rename.", why: "Renaming a running factory is a change like any other: test it first." },
    { date: "2026-12-10", decision: "Split the docs into separate pages: intro, factories, research, decisions, releases.", why: "One long page was hard to scan; each page now has one job, still rendered from data.js." },
    { date: "2026-12-10", decision: "OPEN: license compatibility of MIT with the GPL-3.0 upstream of the Software Engineering Factory.", why: "Must be settled before any upstream-derived files enter this repo. Until then only our own descriptions are included.", open: true }
  ],

  // Releases, oldest first in this list; the page shows them newest first.
  releases: [
    { version: "v0.0.1", date: "2026-12-10", status: "released",   notes: "Repo created: README + MIT license" },
    { version: "v0.0.2", date: null,         status: "unreleased", notes: "Docs page, factory registry, CLAUDE.md" },
    { version: "v0.0.3", date: null,         status: "unreleased", notes: "Docs split into separate pages" }
  ]
};
