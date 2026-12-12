import path from "node:path";
import { AREAS, STATUS_LABEL, allProjects, type PortfolioProject } from "@/lib/projects";

export interface WorkItem {
  id: string;
  title: string;
  tagline: string;
  area: string;
  status: string;
  stack: string[];
  href: string;
  live: boolean;
  repo: string;
  cover: string | null;
  coverAlt: string;
  clip: string | null;
}

export const featuredOrder = ["sensorlake", "forkcache", "onboard", "chronos"];

export function projectHref(project: Pick<PortfolioProject, "links">): string {
  return project.links.demo ?? project.links.repo;
}

function coverOf(project: PortfolioProject): string | null {
  return project.media.find((image) => !/mobile/.test(image)) ?? project.media[0] ?? null;
}

function toWorkItem(project: PortfolioProject): WorkItem {
  const cover = coverOf(project);
  return {
    id: project.id,
    title: project.title,
    tagline: project.tagline,
    area: AREAS.find((area) => area.id === project.area)?.label ?? project.area,
    status: STATUS_LABEL[project.status],
    stack: project.stack,
    href: projectHref(project),
    live: project.links.demo !== null,
    repo: project.links.repo,
    cover,
    coverAlt: cover ? project.captions[path.basename(cover)] ?? `${project.title} screenshot` : "",
    clip: project.clip,
  };
}

export function workItems(): WorkItem[] {
  const featured = featuredOrder
    .map((id) => allProjects.find((project) => project.id === id))
    .filter((project): project is PortfolioProject => Boolean(project));
  const rest = allProjects.filter((project) => !featuredOrder.includes(project.id));
  return [...featured, ...rest].map(toWorkItem);
}
