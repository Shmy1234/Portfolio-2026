import { projects, type Project } from "@/data/portfolio";
import { allProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

const CATEGORY_LABEL: Record<Project["category"], string> = {
  ai: "AI engineering",
  ml: "Machine learning",
  algorithms: "Algorithms",
  game: "Game",
};

export function ProjectsSection() {
  const earlier = projects.filter((project) => !allProjects.some((item) => item.id === project.id));

  return (
    <section id="projects" className="scroll-mt-nav border-t border-border/70">
      <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
        <h2 className="font-heading text-3xl md:text-4xl font-semibold text-primary">Projects</h2>
        <p className="text-base md:text-[17px] text-foreground/80 mt-4 max-w-2xl leading-relaxed">
          Things I built this year. Each project page has screenshots, the results with where each
          number comes from, and what the project does not do yet.
        </p>

        <ul id="builds" className="grid md:grid-cols-2 gap-x-12 mt-10 scroll-mt-nav">
          {allProjects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        {earlier.length > 0 && (
          <>
            <h3 className="font-heading text-2xl font-semibold text-primary mt-16">Earlier projects</h3>
            <ul className="grid md:grid-cols-2 gap-x-12 mt-6">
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
      <h4 className="font-heading text-lg font-semibold text-primary">{project.title}</h4>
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
