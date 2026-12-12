import { useEffect, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { AREAS, allProjects, type Area } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

const CATEGORY_LABEL: Record<Project["category"], string> = {
  ai: "AI engineering",
  ml: "Machine learning",
  algorithms: "Algorithms",
  game: "Game",
};

export function ProjectsSection() {
  const earlier = projects.filter((project) => !allProjects.some((item) => item.id === project.id));
  const [area, setArea] = useState<Area | "all">("all");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("area");
    if (requested && AREAS.some((option) => option.id === requested)) setArea(requested as Area);
  }, []);

  const choose = (next: Area | "all") => {
    setArea(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("area");
    else url.searchParams.set("area", next);
    window.history.replaceState(null, "", url);
  };

  const shown = area === "all" ? allProjects : allProjects.filter((project) => project.area === area);

  return (
    <section id="projects" tabIndex={-1} className="scroll-mt-nav border-t border-border/70">
      <div className="mx-auto max-w-[1200px] px-5 md:px-12 py-16 md:py-24">
        <h2 className="font-heading text-3xl md:text-[2.5rem] font-semibold text-foreground">All projects</h2>
        <p className="text-base md:text-[17px] text-secondary mt-4 max-w-[44rem] leading-relaxed">
          All thirteen projects from this year. Each page has screenshots, results with their source and what the
          project does not do yet.
        </p>

        <div id="builds" className="scroll-mt-nav mt-10">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by area">
            {[{ id: "all" as const, label: "All" }, ...AREAS].map((option) => {
              const count =
                option.id === "all" ? allProjects.length : allProjects.filter((p) => p.area === option.id).length;
              const active = area === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(option.id)}
                  className={`rounded-full border px-4 py-1.5 text-[15px] transition-colors ${
                    active
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border text-secondary hover:border-accent hover:text-foreground"
                  }`}
                >
                  {option.label} <span className="font-mono text-[13px] opacity-80">{count}</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} of {allProjects.length} projects
          </p>

          {shown.length === 0 ? (
            <p className="mt-8 text-secondary">No projects in this area yet.</p>
          ) : (
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 mt-6">
              {shown.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {earlier.length > 0 && (
          <>
            <h3 className="font-heading text-2xl font-semibold text-foreground mt-16">Earlier projects</h3>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 mt-6">
              {earlier.map((project) => (
                <li key={project.id}>
                  <EarlierProject project={project} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

function EarlierProject({ project }: { project: Project }) {
  return (
    <article className="py-6 border-t border-border/60">
      <h4 className="font-heading text-lg font-semibold text-foreground">{project.title}</h4>
      <p className="text-sm text-muted-foreground mt-1">
        {CATEGORY_LABEL[project.category]} · {project.year}
      </p>
      <p className="text-base text-foreground/85 leading-relaxed mt-2">{project.blurb}</p>

      <details className="mt-3 group">
        <summary className="cursor-pointer text-[15px] text-foreground/70 hover:text-accent marker:text-accent/60">
          More about it
        </summary>
        <div className="mt-3 space-y-3">
          {project.description.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-[15px] text-foreground/80 leading-relaxed">
              {paragraph}
            </p>
          ))}
          {project.highlights && project.highlights.length > 0 && (
            <ul className="list-disc pl-5 space-y-1.5 marker:text-accent/70">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="text-[15px] text-foreground/80 leading-relaxed">
                  {highlight}
                </li>
              ))}
            </ul>
          )}
          <p className="text-sm text-muted-foreground">{project.tags.join(", ")}</p>
        </div>
      </details>

      <p className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-[15px]">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent"
          >
            Source on GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground/75 underline underline-offset-4 decoration-border hover:text-accent hover:decoration-accent"
          >
            Live demo
          </a>
        )}
      </p>
    </article>
  );
}
