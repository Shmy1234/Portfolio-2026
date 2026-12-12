import { projects } from "@/data/portfolio";
import { allProjects } from "@/lib/projects";

const linkClass =
  "inline-flex min-h-11 items-center gap-1 text-[15px] font-medium text-accent underline decoration-border underline-offset-[6px] hover:decoration-accent";

export function EarlierProjects() {
  const earlier = projects.filter((project) => !allProjects.some((current) => current.id === project.id));

  return (
    <section id="earlier" tabIndex={-1} aria-labelledby="earlier-heading" className="border-t border-border">
      <div className="px-5 py-16 sm:px-8 lg:px-[clamp(2rem,4vw,3.5rem)] lg:py-24">
        <h2 id="earlier-heading" className="font-heading text-[2rem] text-foreground lg:text-[2.5rem]">
          Earlier projects
        </h2>
        <ul className="mt-8 max-w-[72rem]">
          {earlier.map((project) => (
            <li key={project.id} className="grid gap-x-10 gap-y-1 border-t border-border py-6 md:grid-cols-[12rem_1fr]">
              <p className="font-mono text-[13px] text-secondary md:pt-1.5">{project.year}</p>
              <div>
                <h3 className="font-heading text-[1.375rem] text-foreground">{project.title}</h3>
                <p className="mt-1 max-w-[44rem] text-[15px] leading-relaxed text-foreground">{project.blurb}</p>
                <p className="mt-1 font-mono text-[12px] text-secondary">{project.tags.join(", ")}</p>
                <div className="mt-1 flex flex-wrap gap-x-6">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Live site <span aria-hidden="true">↗</span>
                      <span className="sr-only">for {project.title}</span>
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Source <span aria-hidden="true">↗</span>
                      <span className="sr-only">for {project.title}</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
