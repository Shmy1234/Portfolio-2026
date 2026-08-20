/**
 * Single source of truth for the site.
 *
 * Every section in `src/components/sections` reads from here, as do the
 * easter-egg matchers. Nothing renders content that isn't in this file, so
 * the page and the copy can't drift apart.
 *
 * Metrics carry a `claim` tag. The portfolio documentation this content was
 * written from is careful about not letting claims outrun their evidence, and
 * the UI honours that: `estimated` renders with an "est." marker, `team`
 * renders as a team outcome rather than a personal one.
 */

export type ClaimLevel = "verified" | "estimated" | "team";

export interface Metric {
  label: string;
  value: string;
  claim: ClaimLevel;
}

export interface Experience {
  /** slug — used by `open <slug>` and as the section anchor id */
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  /** One line, used where the full problem statement won't fit. */
  summary: string;
  problem: string;
  contributions: string[];
  metrics: Metric[];
  stack: string[];
  /** Aside printed in the page margin, in first person. */
  note?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  build: string[];
  result: string;
  metrics: Metric[];
  stack: string[];
  github?: string;
  liveUrl?: string;
  note?: string;
}

export interface EarlierProject {
  id: string;
  title: string;
  blurb: string;
  stack: string[];
  github: string;
  liveUrl?: string;
}

export interface Award {
  title: string;
  issuer: string;
  detail?: string;
}

export const profile = {
  name: "Sahil Regonda",
  handle: "sahil",
  location: "Toronto, ON",
  citizenship: "U.S. & Canadian Citizen",
  university: "University of Toronto",
  degree: "B.S. Computer Science and Mathematics",
  gpa: "3.54",
  honours: "Dean's List (2×)",
  graduation: "Expected May 2028",
  email: "sahil.regonda@mail.utoronto.ca",
  linkedin: "https://www.linkedin.com/in/sahilregonda/",
  github: "https://github.com/Shmy1234",
  resume: "/resume.pdf",
  tagline: "I build AI systems that refuse to make things up.",
  intro:
    "CS and Math at the University of Toronto. Most of what I do is the unglamorous half of machine learning: retrieval, grounding, migrations, tests. That half decides whether a model is a demo or a product.",
  seeking: "SWE / AI engineering internships",
};

export const skills = [
  {
    category: "Languages",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Dart",
      "Java",
      "C++",
      "C",
      "SQL",
      "HTML/CSS",
    ],
  },
  {
    category: "AI & ML",
    items: [
      "LangChain",
      "LangGraph",
      "RAG",
      "pgvector",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "ONNX Runtime",
      "OpenAI API",
    ],
  },
  {
    category: "Frameworks",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Flutter",
      "FastAPI",
      "Flask",
      "Node.js",
      "Express.js",
    ],
  },
  {
    category: "Data & Infrastructure",
    items: [
      "PostgreSQL",
      "Supabase",
      "Redis",
      "SQLAlchemy",
      "Prisma",
      "Alembic",
      "Docker",
      "GitHub Actions",
      "Linux",
      "Bash",
    ],
  },
  {
    category: "Testing & Tools",
    items: [
      "Pytest",
      "Jest",
      "Vitest",
      "Playwright",
      "Git",
      "Jira",
      "Cursor",
      "Claude Code",
      "Codex",
    ],
  },
];


export const experiences: Experience[] = [
  {
    id: "applied-optimal",
    role: "AI-Driven Software Engineer Intern",
    company: "Applied Optimal Inc.",
    location: "ClubConnect",
    period: "Jul 2026 – Present",
    summary:
      "Shipping and reviewing production features on a multi-tenant club management SaaS through its launch.",
    problem:
      "ClubConnect is a paid club and recreation management SaaS. It was moving out of pre-launch into real adoption, and half-integrated requirements were landing faster than anyone could make them safe. In a multi-tenant product that matters more than usual. An unfinished permission or a colliding migration doesn't ruin one user's afternoon, it blocks every club at once.",
    contributions: [
      "Rebuilt roster import and export around one canonical CSV contract. Bad rows report their own errors instead of failing the whole file, duplicate emails get caught, and exports are protected against spreadsheet formula injection.",
      "Made age calculation server-authoritative, derived from date of birth against membership and activity dates. Raw demographics never have to leave the database for a staff member to filter by age.",
      "Moved filtering and age math into Supabase RPCs, which took roster API latency down by an estimated 30%.",
      "Checked multi-tenancy the whole way down before approving anything. Flutter capability checks, FastAPI permissions, JWT claims, and PostgreSQL row-level security all had to agree.",
      "Tracked a failed Supabase reset to two migrations both claiming version 035, renumbered the collision, verified a clean reset.",
      "Reviewed 40 teammate PRs against their Jira tickets. Separated real release blockers from suggestions, and re-checked the actual fix instead of trusting the description of it.",
      "Built two private LangChain/LangGraph tools, one for PR review and one for daily tracking. Neither can approve or merge anything. They surface evidence and suggest commands; I make the call.",
    ],
    metrics: [
      { label: "SIPs completed", value: "13", claim: "verified" },
      { label: "PRs authored", value: "28", claim: "verified" },
      { label: "PRs reviewed", value: "40", claim: "verified" },
      { label: "Tests authored", value: "148", claim: "verified" },
      { label: "Lines changed", value: "14,382", claim: "verified" },
      { label: "Roster API latency", value: "−30%", claim: "estimated" },
      { label: "Users at launch", value: "100+", claim: "team" },
    ],
    stack: [
      "Flutter",
      "FastAPI",
      "Python",
      "Supabase",
      "PostgreSQL",
      "Stripe",
      "Docker",
      "GitHub Actions",
      "LangChain",
      "LangGraph",
      "Jira",
    ],
    note: "The Git history is the honest record here. 89 commits, 14,382 lines, and a lot of it was tests.",
  },
  {
    id: "inclusifai",
    role: "Software Engineer Intern",
    company: "Inclusifai",
    location: "Toronto, ON",
    period: "Jan 2026 – Mar 2026",
    summary:
      "Turned a static funding list into a workspace founders could actually run their week from.",
    problem:
      "Founders using the platform kept leaving it. One tool to track funding opportunities, another to schedule the call, a third to remember the deadline. The Funding Tracker was a list you read, not a place you worked.",
    contributions: [
      "Reactivated the Funding Tracker and put Jitsi meetings inside the opportunity cards themselves, with join and copy-link actions.",
      "Wired Jitsi lifecycle events (`onReadyToClose`, `videoConferenceLeft`) to a meeting-end callback, so a card collapses itself when the call ends and puts you back in the tracker.",
      "Fixed a time-zone parsing bug that displayed stored dates a day early. The database had been right the entire time. The UI was lying.",
      "Migrated `tasks.due_date` from `DATE` to `TIMESTAMP`, because reminders and calendar entries need an hour and a minute, not just a day.",
      "Replaced inconsistent native date inputs with one shared calendar, then cleaned up dropdown opacity, content clipping, and a Passport progress bar that flashed zero on every reload.",
      "Wrote integration tests and real API error handling across the meeting and synchronization paths.",
      "Read the Aria chatbot's LangChain agentic RAG architecture closely enough to explain its retrieval, routing, and grounding. That was analysis, not implementation, and I don't claim otherwise.",
    ],
    metrics: [
      { label: "Meeting setup time", value: "−80%", claim: "estimated" },
      { label: "Missed-deadline risk", value: "−40%", claim: "estimated" },
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
      "Jitsi SDK",
      "OAuth 2.0",
      "Jest",
    ],
    note: "Verified across 3 browsers and 4 operating systems, mostly because the native date controls behaved differently in every single one.",
  },
  {
    id: "pashmotors",
    role: "Software Engineer Intern",
    company: "PashMotors",
    location: "VINSecure",
    period: "Oct 2025 – Dec 2025",
    summary:
      "Found and helped kill the defects blocking sign-up on a vehicle theft prevention platform.",
    problem:
      "VINSecure asks people to hand over their vehicle information and then trust it. A security product that feels flaky doesn't get that trust. The defects were sitting directly on the paths a customer had to walk: register, verify, scan a VIN.",
    contributions: [
      "Built a 25-combination test matrix, five device and OS environments across five browsers, and put every major page and auth flow through all of it.",
      "Found that email verification worked fine on Gmail and failed silently on Yahoo, Outlook, and Proton Mail. That single defect could kill a large share of sign-ups before anyone reached the product.",
      "Tested the TensorFlow VIN pipeline across typed entries, uploads, and live camera capture, isolating whether a given failure belonged to the camera, the inference step, or the frontend.",
      "Caught camera sessions that stayed live after the capture UI closed in Chrome and Edge, plus mobile camera views that didn't fit Android or iOS screens.",
      "Shipped responsive HTML/CSS and JavaScript rendering fixes, then re-tested to confirm the original defect stayed dead.",
      "Wrote every defect up with environment, repro steps, expected versus observed, user impact, and how to verify the fix. A screenshot is not a bug report.",
    ],
    metrics: [
      { label: "Device/browser combos", value: "25", claim: "verified" },
      { label: "Defects documented", value: "50+", claim: "estimated" },
      { label: "Refresh performance", value: "+20%", claim: "estimated" },
      { label: "VIN recognition", value: "+10%", claim: "estimated" },
    ],
    stack: [
      "JavaScript",
      "Node.js",
      "Express",
      "Python",
      "TensorFlow",
      "HTML/CSS",
      "Jest",
      "PageSpeed",
    ],
    note: "50+ defects sounds like a lot until you try five browsers on five machines. Then it sounds low.",
  },
  {
    id: "ontario-inc",
    role: "AI Automation Engineer",
    company: "Ontario Inc.",
    location: "Windsor, ON",
    period: "Sep 2024 – Feb 2025",
    summary:
      "Replaced repeated manual checks across 5+ convenience stores with software and bounded AI workflows.",
    problem:
      "Five convenience stores ran on small, time-sensitive decisions. Is food running low. Did the order get submitted. Did someone's shift change. Did that delivery request actually come through. All of it lived in paperwork and one employee's memory.",
    contributions: [
      "Built recurring paperwork and order-survey workflows on TypeScript, FastAPI, and PostgreSQL, with scheduled processing and manager review kept at the points where a wrong call would cost something.",
      "Added low-stock and shift-change monitoring so managers could see what changed without comparing every schedule by hand.",
      "Co-led a DoorDash API integration with one other developer, connecting delivery-order data into a PERN/Prisma app and the store tablet workflow.",
      "Used LangChain and LangGraph for bounded AI workflows. Collect the store data, run the analysis, hold the state, produce a manager-facing summary. A person signs off before anything operational happens.",
      "Turned repeated terminal procedures into Bash scripts for setup, service startup, recurring jobs, and diagnostics, so operations stopped being an oral tradition.",
      "Covered the critical paths with Jest, Pytest, and Playwright, including regression tests written from real production failures.",
    ],
    metrics: [
      { label: "Stores supported", value: "5+", claim: "verified" },
      { label: "Paperwork automated", value: "80%", claim: "estimated" },
      { label: "Review time", value: "−60%", claim: "estimated" },
    ],
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "FastAPI",
      "Flask",
      "SQLAlchemy",
      "LangChain",
      "LangGraph",
      "PyTorch",
      "TensorFlow",
      "Bash",
      "Linux",
      "Playwright",
    ],
    note: "Not on my resume, which only has room for three roles. It's here because the LangGraph work and the DoorDash integration are worth talking about.",
  },
];

export const projects: Project[] = [
  {
    id: "sec-copilot",
    title: "SEC Document Copilot",
    tagline: "Grounded RAG over 25 SEC filings that would rather say nothing than guess.",
    problem:
      "Researching a company means opening long filings one at a time, hunting for a disclosure that's worded differently in every one, digging values out of tables where the number, the currency symbol, and the year sit in three separate HTML cells, then saving the source behind every conclusion. A chatbot makes all of that faster. It also makes it far more dangerous, because a confident financial answer the filing doesn't support is worse than no answer.",
    build: [
      "Built the whole thing. React workspace, FastAPI backend, SEC EDGAR ingestion, retrieval, orchestration, auth, persistence, tests.",
      "Wrote a deterministic `lxml` extraction pipeline that keeps table titles, units, period headers, row labels, and source locators intact. A table too ambiguous to parse honestly gets rejected instead of guessed at. Every financial row becomes its own retrieval chunk, still linked back to its full table.",
      "Ran pgvector semantic search and PostgreSQL full-text search under the same metadata filters, fused them with Reciprocal Rank Fusion, then pulled in neighbouring passages for context.",
      "Built a four-lane LangGraph router: instant, direct, quick RAG, deep RAG. A greeting doesn't cost an embedding. A comparative question still gets a tool loop. Deep research is capped at six model calls, eight tool calls, one grounding retry.",
      "Made citations a contract rather than decoration. Retrieved passages are registered as the only citable evidence, generated citations map back to canonical passages, quoted support and financial values get verified, and anything unsupported is rejected. One correction attempt, then an explicit no-evidence response.",
      "Kept every credential server-side. Supabase JWT verification, row-level security, backend-only checkpoint tables. The browser never sees a service key or a database URL.",
    ],
    result:
      "An analyst asks a question in plain language and gets one of two things. An answer with the filing passages sitting right behind it, or a clear statement that the evidence isn't there. The entire design fell out of one rule: an unsupported financial answer is worse than no answer.",
    metrics: [
      { label: "10-K filings", value: "25", claim: "verified" },
      { label: "Companies × years", value: "5 × 5", claim: "verified" },
      { label: "Backend tests", value: "222", claim: "verified" },
      { label: "Routing lanes", value: "4", claim: "verified" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "PostgreSQL",
      "pgvector",
      "OpenAI API",
      "React",
      "TypeScript",
      "Supabase",
      "SQLAlchemy",
      "Alembic",
    ],
    note: "The panel below replays a real session. The last thing it does is refuse to answer a question.",
  },
  {
    id: "accessigo",
    title: "AccessiGo",
    tagline: "A door photo becomes an accessibility answer in under two seconds.",
    problem:
      "A campus map shows you where a building is, not how to get into it. Accessible entrances are often around the far side, behind a ramp you can't see from the path, or simply not where the pin says. Choosing wrong isn't an inconvenience if you use a wheelchair. It's a flight of stairs, a lap around the building, or a locked door.",
    build: [
      "Trained a TensorFlow/Keras CNN on 256×256 RGB images to tell accessible entrances apart from service doors and fire exits. Evaluated on precision and recall, not accuracy alone.",
      "Exported to ONNX and served it through ONNX Runtime, because TensorFlow was far too heavy for the target serverless environment. Prediction parity gets validated before any artifact ships.",
      "Migrated the backend from Flask/WSGI to FastAPI/ASGI without touching the upload contract, so the already-released mobile client never needed a coordinated release.",
      "Built a React web client and an Expo/React Native mobile client against one shared scoring service. No duplicated inference logic anywhere.",
      "Kept the scoring service stateless and credential-free. It never receives a Supabase key. Ownership is enforced by row-level security and per-user storage paths, and photos are served through short-lived signed URLs.",
      "Made the result a traffic light on purpose. Yellow means the model isn't sure and a person should look at it.",
    ],
    result:
      "One ML product owned end to end: the workflow, the model, the optimization, the migration, both clients, the security model. Built for students, staff, and visitors with mobility disabilities on the University of Windsor campus.",
    metrics: [
      { label: "Classification accuracy", value: "98%", claim: "verified" },
      { label: "Time to result", value: "< 2s", claim: "verified" },
      { label: "Model size", value: "44MB → 14.1MB", claim: "verified" },
      { label: "Conversion drift", value: "5.96e-08", claim: "verified" },
      { label: "Automated tests", value: "230", claim: "verified" },
    ],
    stack: [
      "Python",
      "TensorFlow",
      "Keras",
      "ONNX Runtime",
      "FastAPI",
      "React",
      "TypeScript",
      "React Native",
      "Expo",
      "PostgreSQL",
      "Supabase",
      "Pytest",
      "Vitest",
      "Playwright",
    ],
    github: "https://github.com/AccessiGo/AccessiGo",
    note: "The panel below scores three doors. The interesting one is the third, the one it isn't sure about.",
  },
];

/** Older, smaller things. Kept because they're fun, not because they're the point. */
export const earlierProjects: EarlierProject[] = [
  {
    id: "trial-of-the-knight",
    title: "Trial of the Knight",
    blurb:
      "A 2D platformer. One knight, some magic terrain, a lot of traps I thought were fair at the time.",
    stack: ["Python", "Pygame"],
    github: "https://github.com/Shmy1234/Trial-of-The-Knight-2",
  },
  {
    id: "dungeon-runner",
    title: "Dungeon Runner",
    blurb: "A runner and dungeon crawler with mazes I drew by hand before I knew about level editors.",
    stack: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/Shmy1234/Runner-Dungeon-2",
    liveUrl: "https://runner-dungeon-2.vercel.app/web/",
  },
];

export const awards: Award[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
  },
  {
    title: "Youreka Research Awards",
    issuer: "Youreka Canada",
    detail: "1st place 2022, 3rd place 2023, regional science research",
  },
  {
    title: "Dean's List",
    issuer: "University of Toronto",
    detail: "twice",
  },
];
