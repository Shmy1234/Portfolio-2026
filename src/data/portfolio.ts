export interface Project {
  id: string;
  title: string;
  description: string;
  github: string;
  liveUrl?: string;
  tags: string[];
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
  description: string[];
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
  gpa: "3.87",
  graduation: "Expected May 2027",
  email: "sahilregonda@mail.utoronto.ca",
  linkedin: "https://www.linkedin.com/in/sahilregonda/",
  github: "https://github.com/Shmy1234",
  tagline: "Building digital experiences with code & creativity",
  intro: "I'm Sahil, and I have over a year of programming experience working with various online, brick-and-mortar, and non-profit companies in Python, Java, JavaScript/TypeScript, and more.",
  skillCategories: [
    {
      category: "Web Development",
      items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "Node.js", "Express.js", "React.js", "Next.js"]
    },
    {
      category: "Java & Backend",
      items: ["Java", "Hibernate", "SQL", "Spring", "Spring Boot"]
    },
    {
      category: "DevOps & Cloud",
      items: ["Linux", "AWS", "Version Control (Git)", "CI/CD (GitHub Actions)", "IaC (Terraform)", "Containerization (Docker)", "Orchestration (Kubernetes)"]
    },
    {
      category: "Core Skills",
      items: ["Design Patterns", "Machine Learning", "Deep Learning", "System Design", "Data Structures & Algorithms"]
    }
  ],
};

export const projects: Project[] = [
  // === Web Applications ===
  {
    id: "accessigo",
    title: "AccessiGo",
    description: "Web app highlighting accessible building entrances on University of Windsor campus map; focuses on outdoor accessibility with plans for indoor navigation.",
    github: "https://github.com/AccessiGo/AccessiGo",
    tags: ["React", "Next.js", "Flask", "TensorFlow"],
    highlights: [
      "Custom ML data pipeline (1000+ images)",
      "Secure authorization system",
      "Campus accessibility mapping",
    ],
    priority: 1,
  },
  // === Algorithms and Design Patterns ===
  {
    id: "pathfinder-mastery",
    title: "Pathfinder Mastery",
    description: "Developed an education web platform that implemented A*, BFS, DFS, and Dijkstra's algorithms with Javascript, using React to build a responsive web application.",
    github: "https://github.com/Shmy1234/Pathfinder-Mastery",
    liveUrl: "https://pathfinder-mastery.vercel.app/",
    tags: ["JavaScript", "React", "Algorithms"],
    priority: 2,
  },
  // === Games ===
  {
    id: "trial-of-knight",
    title: "Trial of the Knight",
    description: "Python 2D platformer where you guide a lone knight through obstacles and magic terrain, dodging traps, solving puzzles, and proving your worth.",
    github: "https://github.com/Shmy1234/Trial-of-The-Knight-2",
    tags: ["Python", "Pygame"],
    priority: 3,
  },
  {
    id: "dungeon-runner",
    title: "Dungeon Runner",
    description: "2D runner/dungeon crawler with various mazes and puzzles developed with HTML, CSS, and JavaScript.",
    github: "https://github.com/Shmy1234/Runner-Dungeon-2",
    liveUrl: "https://runner-dungeon-2.vercel.app/web/",
    tags: ["React", "HTML", "CSS", "JavaScript"],
    priority: 4,
  },
];

export const experiences: Experience[] = [
  {
    id: "skillcity",
    title: "Web Development Intern",
    company: "SkillCity Institution",
    location: "Remote",
    startDate: "Jan 2026",
    endDate: "Mar 2026",
    duration: "3 mos",
    description: [
      "In charge of the migration of the WordPress website to a responsive React and Typescript web platform with server-side components and Framer Motion animations.",
    ],
    skills: ["React", "TypeScript", "Framer Motion", "WordPress"],
  },
  {
    id: "pash-motors",
    title: "Software Development Intern",
    company: "PashMotors",
    location: "Remote",
    startDate: "Oct 2025",
    endDate: "Dec 2025",
    duration: "3 mos",
    description: [
      "Reviewed and debugged the VINSecure platform's API, created in HTML, CSS, JavaScript, NodeJS, and NextJS, to improve the performance of the web platform by 20% on Google PageSpeed Insights test.",
      "Extensively collaborated with my employer to implement an agile SCRUM workflow to review criticisms on my design docs to ensure my architecture/design changes matched the company standard.",
    ],
    skills: ["HTML", "CSS", "JavaScript", "Node.js", "Next.js", "SCRUM"],
  },
  {
    id: "ontario-inc",
    title: "Software Engineer Intern",
    company: "Ontario Inc",
    location: "Windsor, Ontario",
    startDate: "Jul 2024",
    endDate: "Feb 2025",
    duration: "8 mos",
    description: [
      "Led a team to build a CRUD application advertising the delivery app release, built with JavaScript, NodeJS, and NextJS server-side rendering components, implementing JWT Authorization.",
      "The RESTful API was unit-tested with Jest, and Git and GitHub were leveraged for CI/CD deployment of the web platform on AWS.",
    ],
    skills: ["JavaScript", "Node.js", "Next.js", "JWT", "Jest", "AWS", "CI/CD"],
  },
  {
    id: "youreka",
    title: "Web and Marketing Director",
    company: "Youreka",
    location: "Canada",
    startDate: "May 2022",
    endDate: "Present",
    duration: "Ongoing",
    description: [
      "Collaborated with a team of analysts to implement an agile SCRUM workflow to gather, track, and analyze user data to create marketing campaigns for 820+ users for optimizing SEO and social media retention.",
    ],
    skills: ["Marketing", "SEO", "SCRUM", "Data Analysis", "Social Media"],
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
  summary: `Sahil Regonda is a Computer Science and Mathematics student at the University of Toronto with a 3.87 GPA. He has dual USA & Canada citizenship and is based in Toronto, Ontario. His goal is to always challenge himself and explore opportunities. He's skilled in Java, Python, Web Development, and has experience with frameworks like React, Next.js, and Spring Boot.`,
  
  skills: `Sahil's technical skills include:
- Languages: Java (JavaFX, Spring Boot), Python, TypeScript, JavaScript
- Frontend: React, Next.js, Tailwind CSS, HTML/CSS
- Backend: Node.js, Express.js, Spring Boot
- Tools: Git, Docker, Kubernetes, Postman, Jenkins
- Design: Figma, Canva`,

  projects: `Sahil's notable projects include:
1. Trial of the Knight - Python 2D platformer with combat and puzzles
2. Pathfinder Mastery - Algorithm visualization with A*, BFS, DFS, Dijkstra
3. AccessiGo - Campus accessibility web app
4. Dungeon Runner - 2D runner/dungeon crawler game`,

  experience: `Sahil's professional experience:
- Web Development Intern at SkillCity Institution
- Software Development Intern at PashMotors
- Software Engineer Intern at Ontario Inc
- Web and Marketing Director at Youreka`,

  contact: `You can reach Sahil at:
- Email: sahilregonda@mail.utoronto.ca
- LinkedIn: linkedin.com/in/sahilregonda
- GitHub: github.com/Shmy1234`,

  education: `Sahil is pursuing a B.S. in Computer Science and Mathematics at the University of Toronto, expected graduation May 2027, with a GPA of 3.87 and Dean's List recognition.`,
};

export const suggestedPrompts = [
  "Summarize Sahil's background",
  "What are his best projects for an internship?",
  "How can I contact Sahil?",
  "What programming languages does he know?",
  "Tell me about his work experience",
];
