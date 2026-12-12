# Sahil Regonda

## Who I Am & Engineering Positioning

**Software engineer. Systems thinker. Builder from engine to browser.**

I study Computer Science at the University of Toronto and work as an AI Engineer Intern at Seagulls Labs. I build software that makes its behavior inspectable: grounded AI workflows, transactional backends, reproducible simulators, and interactive tools that expose the evidence behind a result.

**[Explore my live interactive work → sahilregonda.com](https://sahilregonda.com)**

[GitHub · Shmy1234](https://github.com/Shmy1234) · [LinkedIn](https://www.linkedin.com/in/sahilrr/) · [Email](mailto:sahil.regonda@mail.utoronto.ca)

Toronto, ON · U.S. and Canadian citizen · Seeking software and AI internships in 2027

## What I Build & Core Technical Capabilities

My work connects implementation, evaluation and product design. I care about the algorithm, the failure modes, and whether someone can understand the result through the interface.

| Capability | What I bring |
|---|---|
| **Systems & Performance Engineering** | C and C++ foundations, C++20 simulation, Rust data engines, and Go tooling. I work with event scheduling, memory budgets, temporal indexing, selective reads and replayable traces, making performance assumptions explicit. |
| **Applied AI & LLM Systems** | Python, FastAPI, LangGraph, LangChain and pgvector. Hybrid retrieval, source grounding, quote and numeric validation, evaluation workflows, and bounded agentic tool routing. I design systems that can withhold an answer when evidence is missing. |
| **Distributed & Transactional Backend Infrastructure** | PostgreSQL transactions, tenant isolation and row-level security; durable local operation logs, hybrid logical clocks and idempotent offline sync. I explore fault tolerance through invariant checks, seeded fault injection and minimized replayable failures. |
| **ML Research & Simulation** | NumPy, SciPy, scikit-learn, PyTorch and TensorFlow. Controlled synthetic experiments for observation-policy shift, active learning and hypothesis selection; deterministic simulators, held-out evaluation, calibration and paired uncertainty estimates. |
| **Hardware Architecture & Verification** | Python cycle-accurate modeling of systolic-array accelerators, integer reference comparisons, memory-traffic accounting, design-space exploration and held-out cost-model checks. SystemVerilog RTL and hardware verification integration are planned extensions; the current evidence is simulator-based. |
| **Full-Stack Product Engineering** | TypeScript, JavaScript, React, Next.js, Node.js and Flutter. APIs and interfaces built together, with accessible interaction patterns, responsive layouts, keyboard controls and visual tools for inspecting state, conflicts and research results. |

Explore implementations, interactive walkthroughs, reproduction steps and scope notes at **[sahilregonda.com](https://sahilregonda.com)**.

## Background & Experience

**University of Toronto — B.Sc. Computer Science**
Minors in Mathematics and Statistics · Expected graduation: **May 2028**

My internships span AI orchestration, database correctness and full-stack product delivery:

| Role | Dates | Engineering focus |
|---|---|---|
| **AI Engineer Intern · Seagulls Labs** | Aug 2026–Present | LangGraph memory and tool routing; Next.js fetch scoping; transactional workout saves in TypeScript and PostgreSQL, covered by 73 unit tests. |
| **Software Engineer Intern · Applied Optimal Inc.** | Jul–Aug 2026 | FastAPI endpoints and Flutter screens; server-side age checks and tenant isolation; resilient CSV roster imports; 148 automated tests for permissions, migrations, imports and API contracts. |
| **Software Engineer Intern · Inclusifai** | Feb–Mar 2026 | Embedded Jitsi video calls in React; Google and Outlook calendar sync with OAuth 2.0; PostgreSQL date-storage fixes. |
| **Software Engineer Intern · PashMotors** | Nov–Dec 2025 | Email verification debugging across JavaScript, Node.js and four email providers; camera lifecycle fixes tested with Jest and Playwright. |

I hold the **AWS Cloud Practitioner** certificate. My regional science research earned **1st place in 2022** and **3rd place in 2023** at the **Youreka Research Awards**.

Profile, education, experience and contact details are maintained in [the portfolio data](src/data/portfolio.ts); technical scope and limitations are documented in [the site content](content/projects/).

## Engineering Principles & How I Work

- **Specify the behavior before optimizing it.** Start with contracts, invariants, architecture boundaries and failure cases. Keep draft requirements and unfinished acceptance work visible.
- **Make experiments replayable.** Use deterministic seeds, explicit configurations, shared fixtures and paired comparisons. Include reproduction commands and uncertainty so another engineer can challenge the conclusion.
- **Label evidence honestly.** Distinguish `measured` execution from `simulated` outcomes, `modeled` costs and `estimated` quantities. Keep workload and environment assumptions attached to performance claims.
- **Automate verification.** Use CI, type checks and tests to check contracts and regressions. Treat a passing fixture as evidence for that fixture, and document the checks still missing.
- **Own the whole path.** Connect the core engine to storage, API contracts, evaluation artifacts and browser interactions. Build interfaces that let someone inspect state and understand why a system made a decision.

## Local Development

This site uses **Next.js, React, TypeScript, Tailwind CSS and shadcn/ui**. Use **Node.js 22+** from the repository root:

```sh
npm ci
npm run dev
```

To verify the production site:

```sh
npm run build
npm run start -- --port 3100
```

In a second terminal:

```sh
npm run test:content
```

The suite checks content metadata, provenance labels, local media, rendered routes, share metadata and the unknown-route 404 response. It uses `http://127.0.0.1:3100` by default; set `PORTFOLIO_URL` to check another running deployment.
