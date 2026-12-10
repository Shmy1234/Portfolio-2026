import Link from "next/link";
import type { CSSProperties } from "react";
import { KindBadge, StatusBadge } from "@/components/projects/Badges";
import type { PortfolioProject } from "@/lib/projects";

interface ProjectCardProps {
  project: PortfolioProject;
  variant?: "featured" | "compact";
}

export function ProjectCard({ project, variant = "compact" }: ProjectCardProps) {
  const featured = variant === "featured";
  const Heading = featured ? "h3" : "h4";
  const topResult = project.results[0];

  return (
    <article
      className="dx-card h-full"
      style={{ "--dx-accent": project.accent } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-3">
        <Heading className={featured ? "text-xl font-semibold" : "text-base font-semibold"}>
          <Link href={`/${project.id}`} className="dx-link no-underline hover:underline">
            {project.title}
          </Link>
        </Heading>
        <StatusBadge status={project.status} />
      </div>

      <p className="text-sm dx-muted">{project.tagline}</p>

      {featured && topResult && (
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="dx-num text-lg font-semibold">{topResult.value}</span>
          <KindBadge kind={topResult.kind} />
        </div>
      )}

      {featured && (
        <ul className="flex flex-wrap gap-1.5 mt-auto" aria-label="Stack">
          {project.stack.map((item) => (
            <li key={item} className="dx-chip">
              {item}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
