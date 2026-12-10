import onboard from "../../content/projects/onboard.json";
import forkcache from "../../content/projects/forkcache.json";
import axiom from "../../content/projects/axiom.json";
import dropqueue from "../../content/projects/dropqueue.json";
import fleetsim from "../../content/projects/fleetsim.json";
import vitalshift from "../../content/projects/vitalshift.json";
import breakpoint from "../../content/projects/breakpoint.json";
import rota from "../../content/projects/rota.json";
import sensorlake from "../../content/projects/sensorlake.json";
import cataloglift from "../../content/projects/cataloglift.json";
import chronos from "../../content/projects/chronos.json";
import chipforge from "../../content/projects/chipforge.json";
import secDocumentCopilot from "../../content/projects/sec-document-copilot.json";

export type Area = "ai-ml" | "systems" | "product" | "hardware";
export type ResultKind = "measured" | "simulated" | "modeled" | "estimated";
export type ProjectStatus = "planned" | "in-progress" | "base-version" | "working-app";

export interface ProjectResult {
  label: string;
  value: string;
  kind: ResultKind;
  source: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  tagline: string;
  area: Area;
  accent: string;
  stack: string[];
  problem: string;
  highlights: string[];
  results: ProjectResult[];
  links: {
    repo: string;
    demo: string | null;
    video: string | null;
    paper: string | null;
  };
  media: string[];
  status: ProjectStatus;
  statusNote: string;
}

export const AREAS: { id: Area; label: string }[] = [
  { id: "ai-ml", label: "AI / ML" },
  { id: "systems", label: "Systems" },
  { id: "product", label: "Product" },
  { id: "hardware", label: "Hardware" },
];

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  planned: "Planned",
  "in-progress": "In progress",
  "base-version": "Base version",
  "working-app": "Working app",
};

export const FEATURED_IDS = ["onboard", "forkcache", "axiom", "dropqueue"];

export const allProjects = [
  onboard,
  forkcache,
  axiom,
  dropqueue,
  fleetsim,
  vitalshift,
  breakpoint,
  rota,
  sensorlake,
  cataloglift,
  chronos,
  chipforge,
  secDocumentCopilot,
] as PortfolioProject[];

export function getProject(id: string): PortfolioProject | undefined {
  return allProjects.find((project) => project.id === id);
}

export const featuredProjects: PortfolioProject[] = FEATURED_IDS.map(
  (id) => getProject(id) as PortfolioProject,
);

export function projectsByArea(area: Area): PortfolioProject[] {
  return allProjects.filter((project) => project.area === area);
}
