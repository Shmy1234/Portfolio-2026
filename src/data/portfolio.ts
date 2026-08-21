export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  /** One-line hook shown under the title. */
  blurb: string;
  description: string;
  github?: string;
  liveUrl?: string;
  year: string;
  category: "ai" | "ml" | "game";
  tags: string[];
  metrics?: ProjectMetric[];
  highlights?: string[];
  priority: number;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string;
  duration: string;
  /** One sentence of impact, shown above the bullets. */
  headline: string;
  description: string[];
  /** Context that belongs to the team, not to me. Rendered as a footnote. */
  teamNote?: string;
  skills?: string[];
  subRoles?: {
    title: string;
    startDate: string;
    endDate: string;
    duration: string;
  }[];
}

export interface Award {
  id: string;
  title: string;
  type: 'award' | 'certificate';
  issuer?: string;
  date?: string;
  description?: string;
}

export const profile = {
  name: "Sahil Regonda",
  location: "Toronto, Ontario",
  citizenship: "USA & Canada",
  university: "University of Toronto",
  degree: "B.S. Computer Science and Mathematics",
  deansList: "Dean's List (2x)",
  gpa: "3.54",
  graduation: "Expected May 2028",
  email: "sahil.regonda@mail.utoronto.ca",
  linkedin: "https://www.linkedin.com/in/sahilregonda/",
  github: "https://github.com/Shmy1234",
  tagline: "Software engineer working on full-stack products and the machine learning inside them.",
  intro:
    "CS and Mathematics at the University of Toronto, 3.54 GPA, two-time Dean's List, graduating May 2028. Four engineering internships so far, across multi-tenant SaaS, product quality, and operations automation. On my own time I train and deploy models end to end: a CNN that scores building accessibility from a photo in under two seconds, and a retrieval system over SEC filings that cites its sources or reports that it has none.",
  about: [
    "Most of my work sits between product code and model code, and I'm comfortable on either side of that line.",
    "The parts I tend to own are the ones that get skipped. Converting a trained model into something small enough to actually deploy, then proving the conversion didn't change its output. Making a permission rule agree across the client, the API, the JWT claims, and the database policy instead of just the first one. Writing the regression test from the production failure that caused it.",
    "What interests me is how a system behaves when it's wrong. That shaped the SEC research assistant, which returns a no-evidence response rather than an unsupported answer, and the roster work at ClubConnect, where a demographic field had to stay readable as a derived age without ever exposing the raw value.",
  ],
  availability: "Open to software engineering, AI engineering, and machine learning roles.",
  skillCategories: [
    {
      category: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "C", "SQL", "HTML/CSS"],
    },
    {
      category: "Frameworks & Libraries",
      items: ["React", "React Native", "Next.js", "Flutter", "FastAPI", "Node.js", "Express.js", "TensorFlow", "ONNX", "Pydantic"],
    },
    {
      category: "Databases, APIs & Platforms",
      items: ["PostgreSQL", "Supabase", "pgvector", "Redis", "OpenAI API", "Google Calendar API", "Microsoft Outlook API", "Jitsi"],
    },
    {
      category: "Developer & Testing Tools",
      items: ["Git", "GitHub", "GitHub Actions", "Docker", "Linux", "Jest", "Pytest", "Playwright", "Jira", "VS Code", "Cursor"],
    },
  ],
};

export const projects: Project[] = [
  {
    id: "accessigo",
    title: "AccessiGo",
    blurb: "Photograph a building entrance, get an accessibility verdict in under two seconds.",
    description:
      "A campus map shows where a building is, not which door you can get through. AccessiGo classifies an entrance photo as accessible, uncertain, or not a usable entrance, and saves the result to the user's account for the next trip. The uncertain band is deliberate: ambiguous doors go to human review rather than a guess.\n\nThe model is a Keras CNN trained on 256\u00d7256 entrance images and evaluated on precision and recall, not accuracy alone. TensorFlow was too large for the target serverless environment, so the trained model exports to ONNX and serves through ONNX Runtime behind a parity check that rejects the artifact if predictions drift past 0.00001. Measured drift came in at 5.96e-08. Migrating the backend from Flask to FastAPI preserved the existing upload contract, so the already-released React Native client kept working without a coordinated deploy.",
    github: "https://github.com/AccessiGo/AccessiGo",
    year: "2025",
    category: "ml",
    tags: ["Python", "TensorFlow", "ONNX", "FastAPI", "React", "React Native", "PostgreSQL", "Supabase"],
    metrics: [
      { value: "98%", label: "classification accuracy" },
      { value: "under 2s", label: "scoring time" },
      { value: "68%", label: "smaller model (44 to 14.1 MB)" },
      { value: "230", label: "automated tests" },
    ],
    highlights: [
      "Trained and evaluated the CNN, then validated TensorFlow against ONNX output before accepting the production artifact",
      "Kept the inference service stateless and credential-free, so it never holds a Supabase key or database URL",
      "Isolated each user's records with PostgreSQL row-level security, per-user storage paths, and short-lived signed URLs",
      "Covered the workflow with 230 tests across Pytest, Vitest, Testing Library, and Playwright, including keyboard and reduced-motion behavior",
    ],
    priority: 1,
  },
  {
    id: "sec-document-copilot",
    title: "SEC Document Copilot",
    blurb: "A filings research assistant that cites its sources or tells you it has none.",
    description:
      "Financial research punishes confident guesses, so this is built to refuse rather than guess. Ask a question in natural language across 25 official 10-K filings from Apple, Microsoft, NVIDIA, Amazon, and Alphabet, and every claim returns tied to a passage you can open and read.\n\nCitations work as a validation contract rather than decoration. The model can only cite evidence registered for that specific question. The validator maps each identifier back to its canonical passage, checks the quoted support and any financial values, allows one correction attempt, then returns a no-evidence response if the answer still can't be supported.\n\nRetrieval pairs pgvector semantic search with PostgreSQL full-text search through Reciprocal Rank Fusion, so paraphrased questions and exact accounting terms both find their target. SEC tables were the hard part, since a generic HTML converter makes a filing readable while destroying the link between a number and its row label, unit, and period. A deterministic lxml extractor keeps that structure intact and indexes every financial row as its own retrieval chunk.",
    github: "https://github.com/Shmy1234/SEC-Document-Copilot",
    year: "2026",
    category: "ai",
    tags: ["Python", "FastAPI", "Pydantic", "LangGraph", "LangChain", "PostgreSQL", "pgvector", "OpenAI API", "React", "TypeScript"],
    metrics: [
      { value: "25", label: "official 10-K filings" },
      { value: "4", label: "cost-aware routing lanes" },
      { value: "222", label: "passing backend tests" },
    ],
    highlights: [
      "Ingested filings from SEC EDGAR with manifests, SHA-256 hashes, and versioned artifacts, so every answer traces back to a primary source",
      "Routed requests across four lanes so a greeting never costs a deep agent loop, with deep research bounded to six model calls, eight tool calls, and one grounding retry",
      "Added a conservative factual gate that escalates anything mentioning a company, filing, figure, or date into a retrieval route, so speed optimizations can't bypass the evidence requirement",
      "Kept privileged credentials server-side behind Supabase JWT verification, with row-level security on user tables and backend-only access to LangGraph checkpoints",
    ],
    priority: 2,
  },
  {
    id: "trial-of-knight",
    title: "Trial of the Knight",
    blurb: "A 2D platformer in Python and Pygame.",
    description:
      "A knight moves through shifting magic terrain, traps, and room puzzles. Written without an engine, so the game loop, collision handling, and sprite state machines are all hand-rolled.",
    github: "https://github.com/Shmy1234/Trial-of-The-Knight-2",
    year: "2023",
    category: "game",
    tags: ["Python", "Pygame"],
    priority: 3,
  },
  {
    id: "dungeon-runner",
    title: "Dungeon Runner",
    blurb: "A dungeon crawler running on plain HTML, CSS, and JavaScript.",
    description:
      "Procedural mazes and puzzles with no framework and no build step. Rendering, input handling, and level state are written directly against the DOM and canvas.",
    github: "https://github.com/Shmy1234/Runner-Dungeon-2",
    liveUrl: "https://runner-dungeon-2.vercel.app/web/",
    year: "2023",
    category: "game",
    tags: ["JavaScript", "HTML", "CSS"],
    priority: 4,
  },
];

export const experiences: Experience[] = [
  {
    id: "applied-optimal",
    title: "Software Engineer Intern, AI-Driven SaaS",
    company: "Applied Optimal Inc. — ClubConnect",
    location: "Remote",
    startDate: "Jul 2026",
    endDate: "Present",
    duration: "2 mos",
    headline:
      "Shipped membership, roster, and permission features on a paid multi-tenant club management platform during its launch month.",
    description: [
      "Shipped 10+ customer-facing production features across 13 SIPs and 28 authored pull requests, spanning the Flutter client, FastAPI services, and Supabase PostgreSQL schema.",
      "Moved age calculation and filtering out of the client and into PostgreSQL RPCs, reducing roster API latency by an estimated 30%.",
      "Reduced cross-tenant data exposure risk across four backend domains with RLS policies, RBAC rules, PostgreSQL constraints, and Docker plus GitHub Actions CI/CD.",
      "Made date of birth readable as a derived age without exposing the raw field, enforcing that rule consistently across RLS policies, RBAC checks, JWT claims, and the Flutter UI.",
      "Wrote 148 test declarations against backend suites carrying 300+ Pytest unit and integration checks, and reviewed 40 pull requests across 25 SIPs, re-checking each reported fix against the original defect rather than the description of it.",
      "Traced a failed Supabase reset to two migrations sharing a version number, renumbered the collision, and rebased four stacked branches without dropping newer permission behavior.",
      "Built two internal LangChain and LangGraph tools for PR review and daily project tracking. Both produce findings and suggested checks; approval stayed manual.",
    ],
    teamNote:
      "The team moved the product from pre-launch to 100+ users during this period.",
    skills: ["Flutter", "Dart", "FastAPI", "Python", "Supabase", "PostgreSQL", "RLS/RBAC", "LangGraph", "LangChain", "Docker", "GitHub Actions", "Pytest", "Jira"],
  },
  {
    id: "inclusifai",
    title: "Software Engineer Intern",
    company: "Inclusifai",
    location: "Toronto, Ontario",
    startDate: "Jan 2026",
    endDate: "Mar 2026",
    duration: "3 mos",
    headline:
      "Rebuilt the funding tracker from a static list into something founders could run a week from.",
    description: [
      "Embedded Jitsi calls directly inside funding opportunity cards with join and copy-link actions, wiring meeting-end events so the frame collapses on its own and returns the user to the tracker.",
      "Fixed a parsing bug that rendered stored deadlines a day early, then migrated task due dates from DATE to TIMESTAMP so a meeting could carry an actual time.",
      "Replaced inconsistent native date inputs with a shared calendar component, verified across Chrome, Safari, and Edge on macOS, iOS, iPadOS, and Android.",
      "Cut meeting setup time by an estimated 80% by bringing calls into the funding-tracker workflow itself.",
      "Automated an estimated 90% of calendar-entry workflows through OAuth 2.0 with the Google Calendar and Microsoft Outlook REST APIs, removing repetitive manual input.",
      "Raised integration reliability to an estimated 95% and cut missed-deadline risk by an estimated 40% with cron reminders, resilient error handling, and Jest end-to-end coverage.",
      "Reviewed the Aria chatbot's LangChain agentic RAG pipeline, covering retrieval, routing, grounding, and permissions, to inform how surrounding features integrated with it. Architecture review, not implementation.",
    ],
    skills: ["TypeScript", "React", "Node.js", "Express.js", "PostgreSQL", "Jitsi", "OAuth 2.0", "Google Calendar API", "Microsoft Outlook API", "Supabase", "Jest"],
  },
  {
    id: "pash-motors",
    title: "Software Engineer Intern",
    company: "PashMotors — VINSecure",
    location: "Remote",
    startDate: "Oct 2025",
    endDate: "Dec 2025",
    duration: "3 mos",
    headline:
      "Tested a vehicle theft prevention platform against the paths customers actually take, then helped fix what broke.",
    description: [
      "Built a 25-combination compatibility matrix, five device and OS environments across five browsers, and audited every major page, auth flow, camera path, and core service against it.",
      "Found account verification emails arriving on Gmail within seconds while silently failing on Yahoo, Outlook, and Proton Mail, a defect that blocked signup before users reached the product at all.",
      "Documented 50+ defects with environment, reproduction steps, expected versus observed behavior, user impact, and verification criteria.",
      "Improved JavaScript rendering and responsive CSS for an estimated 20% refresh performance gain. The platform's PageSpeed score later moved from 56 to 85.",
      "Tested the Python and TensorFlow VIN extraction pipeline across 20+ capture scenarios, separating camera and image quality failures from genuine inference failures. Pipeline hardening, not model ownership.",
      "Reduced issue turnaround by an estimated 30% by making defects reproducible and re-testing fixes instead of trusting a closed ticket.",
    ],
    skills: ["JavaScript", "Node.js", "Express.js", "HTML", "CSS", "Python", "TensorFlow", "Jest", "PageSpeed", "QA", "SCRUM"],
  },
  {
    id: "ontario-inc",
    title: "AI Automation Engineer",
    company: "Ontario Inc.",
    location: "Windsor, Ontario",
    startDate: "Sep 2024",
    endDate: "Feb 2025",
    duration: "6 mos",
    headline: "Replaced the repeated manual checks that kept five convenience stores running.",
    description: [
      "Automated an estimated 80% of recurring paperwork and order survey workflows across 5+ stores using TypeScript, FastAPI, PostgreSQL, and scheduled pipelines.",
      "Reduced inventory and schedule review time by an estimated 60% with low-stock and shift-change monitoring built over persisted store data.",
      "Co-led a DoorDash API integration, connecting delivery order data to a PERN and Prisma application and the in-store tablet workflow.",
      "Kept manager review in front of every ordering and staffing action. LangChain and LangGraph handled the workflow steps, not the decisions.",
      "Moved environment setup, cron jobs, and diagnostics into Bash scripts so operational knowledge stopped living in one person's memory.",
      "Covered business-critical paths with Jest, Pytest, and Playwright, building regression tests from real production failures.",
    ],
    skills: ["TypeScript", "React", "Node.js", "Express.js", "FastAPI", "Flask", "PostgreSQL", "Prisma", "SQLAlchemy", "LangChain", "LangGraph", "Bash", "Linux", "Jest", "Pytest", "Playwright"],
  },
];

export const awards: Award[] = [
  {
    id: "aws-cloud",
    title: "AWS Cloud Practitioner",
    type: "certificate",
    issuer: "Amazon Web Services",
  },
  {
    id: "youreka-award",
    title: "Youreka Research Awards",
    type: "award",
    issuer: "Youreka Canada",
    description: "1st Place (2022) & 3rd Place (2023) Regional Science Research",
  },
];

export const chatbotKnowledge = {
  summary: `Sahil Regonda is a software engineer studying Computer Science and Mathematics at the University of Toronto, with a 3.54 GPA, two-time Dean's List recognition, and graduation expected May 2028. He holds dual USA and Canada citizenship and is based in Toronto. His work sits between product code and model code: full-stack features on multi-tenant SaaS, plus training and deploying models end to end.`,

  skills: `Sahil's technical skills:
- Languages: Python, TypeScript, JavaScript, Java, C++, C, SQL, HTML/CSS
- Frameworks and libraries: React, React Native, Next.js, Flutter, FastAPI, Node.js, Express.js, TensorFlow, ONNX, Pydantic
- Databases, APIs and platforms: PostgreSQL, Supabase, pgvector, Redis, OpenAI API, Google Calendar API, Microsoft Outlook API, Jitsi
- Developer and testing tools: Git, GitHub, GitHub Actions, Docker, Linux, Jest, Pytest, Playwright, Jira, VS Code, Cursor`,

  projects: `Sahil's projects:
1. AccessiGo - Classifies a building entrance photo as accessible, uncertain, or not a usable entrance in under two seconds at 98% accuracy. The uncertain band routes ambiguous doors to human review. He trained the Keras CNN, exported it to ONNX to fit a serverless environment (44 MB down to 14.1 MB, a 68% reduction) behind a parity check that rejects the artifact if predictions drift past 0.00001, and migrated the backend from Flask to FastAPI while preserving the upload contract so the released React Native client kept working. 230 automated tests.
2. SEC Document Copilot - A research assistant over 25 official 10-K filings from Apple, Microsoft, NVIDIA, Amazon, and Alphabet. Citations are a validation contract: the model may only cite evidence registered for that question, and unsupported answers return an explicit no-evidence response instead. Retrieval pairs pgvector semantic search with PostgreSQL full-text search through Reciprocal Rank Fusion, and a deterministic lxml extractor keeps SEC table figures attached to their row labels, units, and periods. A four-lane LangGraph router bounds cost. 222 passing backend tests.
3. Trial of the Knight - A 2D platformer in Python and Pygame, written without an engine.
4. Dungeon Runner - A browser dungeon crawler in plain HTML, CSS, and JavaScript, no framework and no build step.`,

  experience: `Sahil's professional experience:
- Software Engineer Intern, AI-Driven SaaS at Applied Optimal Inc. (ClubConnect), Jul 2026 to present. Shipped 10+ customer-facing production features across 13 SIPs and 28 authored pull requests on Flutter, FastAPI, and Supabase PostgreSQL. Reduced roster API latency an estimated 30% by moving age calculation into PostgreSQL RPCs. Reduced cross-tenant data exposure risk across four backend domains with RLS, RBAC, PostgreSQL constraints, and Docker plus GitHub Actions CI/CD. Wrote 148 test declarations against suites carrying 300+ Pytest checks and reviewed 40 pull requests. Built two internal LangChain and LangGraph tools for PR review and project tracking, with approval kept manual. The team moved the product from pre-launch to 100+ users during this period.
- Software Engineer Intern, Inclusifai, Jan-Mar 2026. Embedded Jitsi calls inside funding opportunity cards, cutting meeting setup time an estimated 80%. Automated an estimated 90% of calendar-entry workflows with OAuth 2.0 and the Google Calendar and Microsoft Outlook REST APIs. Raised integration reliability to an estimated 95% and cut missed-deadline risk an estimated 40% with cron reminders and Jest end-to-end coverage. Fixed a parsing bug that rendered deadlines a day early and migrated task due dates from DATE to TIMESTAMP. Reviewed the Aria chatbot's LangChain agentic RAG pipeline as architecture review, not implementation.
- Software Engineer Intern, PashMotors (VINSecure), Oct-Dec 2025. Built a 25-combination browser and device compatibility matrix, documented 50+ defects, found verification emails silently failing on Yahoo, Outlook, and Proton Mail, and improved refresh performance an estimated 20%. Improved VIN recognition an estimated 10% across 20+ capture scenarios and cut issue turnaround an estimated 30%. Pipeline hardening, not model ownership.
- AI Automation Engineer, Ontario Inc., Sep 2024-Feb 2025. Automated an estimated 80% of recurring paperwork across 5+ convenience stores, reduced inventory and schedule review time an estimated 60%, and co-led a DoorDash API integration. Kept manager review in front of every ordering and staffing action.`,

  contact: `You can reach Sahil at:
- Email: sahil.regonda@mail.utoronto.ca
- LinkedIn: linkedin.com/in/sahilregonda
- GitHub: github.com/Shmy1234
He is open to software engineering, AI engineering, and machine learning roles.`,

  education: `Sahil is pursuing a B.S. in Computer Science and Mathematics at the University of Toronto, graduating May 2028, with a 3.54 GPA and two-time Dean's List recognition. Relevant coursework includes Data Structures and Algorithms, Object-Oriented Programming, Software Engineering, Computer Architecture, Databases, Artificial Intelligence, Machine Learning, and Deep Learning.`,
};

export const suggestedPrompts = [
  "Summarize Sahil's background",
  "What has he shipped?",
  "Tell me about his AI and ML work",
  "What's his strongest project for an AI role?",
  "How can I contact Sahil?",
];
