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
  category: "ai" | "ml" | "algorithms" | "game";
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
  location: "Toronto, ON",
  citizenship: "U.S. and Canadian citizen",
  university: "University of Toronto",
  degree: "B.Sc. Computer Science, minors in Mathematics and Statistics",
  graduation: "May 2028",
  email: "sahil.regonda@mail.utoronto.ca",
  linkedin: "https://www.linkedin.com/in/sahilrr/",
  github: "https://github.com/Shmy1234",
  tagline: "Software engineer · University of Toronto",
  intro:
    "I'm a CS student at U of T (May 2028) and an AI engineer intern at Seagulls Labs. Before that I interned at Applied Optimal, Inclusifai and PashMotors.",
  about: [] as string[],
  availability: "Looking for software and AI internships in 2027.",
  skillCategories: [
    { category: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++", "SQL"] },
    { category: "Frameworks and data", items: ["FastAPI", "React", "Next.js", "Node.js", "Flutter", "PostgreSQL"] },
    { category: "AI and tools", items: ["LangChain", "LangGraph", "PyTorch", "TensorFlow", "pgvector", "Git", "Bash", "Linux"] },
  ],
};

export const projects: Project[] = [
  {
    id: "sec-document-copilot",
    title: "SEC Document Copilot",
    blurb: "Answers questions about SEC filings and shows the source for every number.",
    description:
      "A research tool over 25 annual filings from Apple, Microsoft, NVIDIA, Amazon and Alphabet. If it can't find evidence for an answer, it says so instead of guessing.",
    github: "https://github.com/Shmy1234/SEC-Document-Copilot",
    year: "2026",
    category: "ai",
    tags: ["React", "FastAPI", "PostgreSQL", "pgvector", "LangGraph"],
    metrics: [{ value: "25", label: "filings indexed" }],
    highlights: [
      "Combined pgvector and Postgres full-text search with Reciprocal Rank Fusion and metadata filters",
      "Kept fiscal periods, units and source locations attached to every extracted number",
      "Added citation and value checks, plus JWT auth and row-level security on saved research",
    ],
    priority: 1,
  },
  {
    id: "accessigo",
    title: "AccessiGo",
    blurb: "Tells building entrances from other doors in a photo, on web and mobile.",
    description:
      "I led a team of 4 building an image classifier for entrances, with React and React Native clients on one FastAPI backend.",
    github: "https://github.com/AccessiGo/AccessiGo",
    year: "2026",
    category: "ml",
    tags: ["Python", "TensorFlow", "ONNX", "FastAPI", "React Native", "Supabase"],
    metrics: [{ value: "67%", label: "smaller model" }],
    highlights: [
      "Cut the model from 44.4 MB to 14.8 MB with an ONNX export, checked for matching output",
      "Moved inference from Flask to FastAPI with reusable sessions and in-memory preprocessing",
      "Stored user photos in private Supabase storage",
    ],
    priority: 2,
  },
  {
    id: "skillsnap-ai",
    title: "SkillSnapAI",
    blurb: "Compares a resume with a job post and gives feedback on the match.",
    description: "Upload a PDF resume and a job description to get feedback on keywords, tone and ATS fit. Users can review or delete past analyses.",
    github: "https://github.com/Shmy1234/SkillSnapAI",
    liveUrl: "https://skill-snap-ai-theta.vercel.app/",
    year: "2025",
    category: "ai",
    tags: ["React", "TypeScript", "Remix", "Tailwind CSS"],
    priority: 3,
  },
  {
    id: "pathfinder-mastery",
    title: "Pathfinder Mastery",
    blurb: "BFS, DFS, Dijkstra and A* on the same grid.",
    description: "A pathfinding visualizer with waypoints, undo and restart. I first built it in Java Swing and later ported it to React.",
    github: "https://github.com/Shmy1234/Pathfinder-Mastery",
    liveUrl: "https://pathfinder-mastery.vercel.app/",
    year: "2026",
    category: "algorithms",
    tags: ["React", "TypeScript", "Java"],
    priority: 4,
  },
  {
    id: "trial-of-knight",
    title: "Trial of the Knight",
    blurb: "A 2D platformer written without a game engine.",
    description: "Game loop, collisions and sprite states written by hand in Python and Pygame.",
    github: "https://github.com/Shmy1234/Trial-of-The-Knight-2",
    year: "2023",
    category: "game",
    tags: ["Python", "Pygame"],
    priority: 5,
  },
  {
    id: "dungeon-runner",
    title: "Dungeon Runner",
    blurb: "A browser dungeon crawler in plain JavaScript.",
    description: "Procedural mazes and puzzles with no framework and no build step.",
    github: "https://github.com/Shmy1234/Runner-Dungeon-2",
    year: "2023",
    category: "game",
    tags: ["JavaScript", "HTML", "CSS"],
    priority: 6,
  },
];

export const experiences: Experience[] = [
  {
    id: "seagulls-labs",
    title: "AI Engineer Intern",
    company: "Seagulls Labs",
    location: "Remote",
    startDate: "Aug 2026",
    endDate: "Present",
    headline: "Working on OpenStage, a social fitness app.",
    description: [
      "Cut up to 12 initial requests in local traces by scoping Next.js fetches and deferring history data.",
      "Built LangGraph memory and tool routing that keeps chat context separate from short-lived tool state.",
      "Building transactional workout saves in TypeScript and PostgreSQL, covered by 73 unit tests.",
    ],
    skills: ["TypeScript", "Next.js", "LangGraph", "PostgreSQL", "Supabase"],
  },
  {
    id: "applied-optimal",
    title: "Software Engineer Intern",
    company: "Applied Optimal Inc.",
    location: "Remote",
    startDate: "Jul 2026",
    endDate: "Aug 2026",
    headline: "Built roster, membership and permission features for ClubConnect.",
    description: [
      "Built FastAPI endpoints and Flutter screens for an app that launched to 100+ users.",
      "Moved age checks to the server and protected tenant data with row-level security.",
      "Rebuilt CSV roster import so one bad row no longer fails the whole upload.",
      "Wrote 148 automated tests for permissions, migrations, imports and API contracts.",
    ],
    skills: ["FastAPI", "Flutter", "PostgreSQL", "Supabase", "Pytest"],
  },
  {
    id: "inclusifai",
    title: "Software Engineer Intern",
    company: "Inclusifai",
    location: "Toronto, ON",
    startDate: "Feb 2026",
    endDate: "Mar 2026",
    headline: "Added video calls and calendar sync to a startup funding platform.",
    description: [
      "Embedded Jitsi calls in React funding cards on a platform used by 10+ startups.",
      "Added Google and Outlook calendar sync over OAuth 2.0 with scheduled reminders.",
      "Fixed deadlines showing a day off by migrating PostgreSQL date storage.",
    ],
    skills: ["React", "TypeScript", "PostgreSQL", "OAuth 2.0", "Jest"],
  },
  {
    id: "pash-motors",
    title: "Software Engineer Intern",
    company: "PashMotors",
    location: "Remote",
    startDate: "Nov 2025",
    endDate: "Dec 2025",
    headline: "Fixed verification and camera bugs in a vehicle verification app.",
    description: [
      "Traced email verification failures across JavaScript, Node.js and four email providers.",
      "Fixed a camera that kept capturing after its screen closed, tested with Jest and Playwright.",
    ],
    skills: ["JavaScript", "Node.js", "Jest", "Playwright"],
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
  summary: "Sahil Regonda is a software engineer and CS student at the University of Toronto (May 2028), currently an AI engineer intern at Seagulls Labs.",
  skills: "Python, TypeScript, JavaScript, Java, C, C++, SQL. FastAPI, React, Next.js, Node.js, Flutter, PostgreSQL. LangChain, LangGraph, PyTorch, TensorFlow, pgvector.",
  projects: "SEC Document Copilot, AccessiGo, SkillSnapAI, Pathfinder Mastery, Trial of the Knight, Dungeon Runner.",
  experience: "Seagulls Labs (AI Engineer Intern, Aug 2026 to present), Applied Optimal (Jul to Aug 2026), Inclusifai (Feb to Mar 2026), PashMotors (Nov to Dec 2025).",
  contact: "sahil.regonda@mail.utoronto.ca, linkedin.com/in/sahilrr, github.com/Shmy1234",
  education: "B.Sc. Computer Science at the University of Toronto, minors in Mathematics and Statistics, graduating May 2028.",
};

export const suggestedPrompts = [
  "Summarize Sahil's background",
  "What has he shipped?",
  "Tell me about his AI and ML work",
  "What's his strongest project for an AI role?",
  "How can I contact Sahil?",
];
