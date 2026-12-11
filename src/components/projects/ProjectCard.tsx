import Link from "next/link";
import { AREAS, STATUS_LABEL, type PortfolioProject } from "@/lib/projects";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const areaLabel = AREAS.find((area) => area.id === project.area)?.label ?? project.area;

  return (
    <article className="py-7 border-t border-border/60 h-full flex flex-col">
      <h3 className="font-heading text-xl md:text-[1.375rem] font-semibold text-foreground leading-snug">
        <Link href={`/${project.id}`} className="hover:text-accent transition-colors">
          {project.title}
        </Link>
      </h3>
      <p className="text-sm text-muted-foreground mt-1">
        {areaLabel} · {STATUS_LABEL[project.status]}
      </p>
      <p className="text-base text-foreground/85 leading-relaxed mt-3">{project.tagline}</p>
      <p className="text-sm text-muted-foreground mt-3">{project.stack.join(", ")}</p>
      <p className="flex flex-wrap gap-x-5 gap-y-1 pt-4 text-[15px] mt-auto">
        <Link
          href={`/${project.id}`}
          className="font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent"
        >
          Screenshots and results
        </Link>
        <a
          href={project.links.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground/75 underline underline-offset-4 decoration-border hover:text-accent hover:decoration-accent"
        >
          Source on GitHub
        </a>
      </p>
    </article>
  );
}
