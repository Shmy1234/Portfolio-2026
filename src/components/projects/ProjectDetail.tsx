import Link from "next/link";
import type { ReactNode } from "react";
import { ScreenshotGallery } from "@/components/projects/ScreenshotGallery";
import { AREAS, STATUS_LABEL, allProjects, type PortfolioProject } from "@/lib/projects";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="py-10 border-t border-border" aria-labelledby={id}>
      <h2 id={id} className="font-heading text-2xl md:text-[1.75rem] font-semibold text-foreground">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const linkClass =
  "font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent";

export function ProjectDetail({ project }: { project: PortfolioProject }) {
  const areaLabel = AREAS.find((area) => area.id === project.area)?.label ?? project.area;
  const { links } = project;
  const screenshots = project.media.map((src) => ({
    src,
    caption: project.captions[src.slice(src.lastIndexOf("/") + 1)] ?? `Screenshot from the ${project.title} demo.`,
  }));
  const next = allProjects[(allProjects.findIndex((item) => item.id === project.id) + 1) % allProjects.length];
  const extraLinks = [
    { href: links.demo, label: "Live demo" },
    { href: links.video, label: "Video" },
    { href: links.paper, label: "Paper" },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href));

  return (
    <div className="min-h-screen relative">
      <div>
        <header className="border-b border-border bg-background/90 backdrop-blur-sm">
          <div className="mx-auto max-w-[1200px] px-5 md:px-12 h-14 flex items-center justify-between">
            <Link href="/" className="inline-flex min-h-11 items-center font-heading text-lg font-semibold text-foreground hover:text-accent transition-colors">
              Sahil Regonda
            </Link>
            <Link href="/#projects" className="inline-flex min-h-11 items-center text-[15px] text-secondary hover:text-accent transition-colors">
              All projects
            </Link>
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1200px] px-5 md:px-12 pb-16"><div className="max-w-[56rem]">
          <div className="pt-14 pb-10">
            <p className="font-mono text-[13px] text-muted-foreground">
              {areaLabel} · {STATUS_LABEL[project.status]}
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mt-3">{project.title}</h1>
            <p className="text-xl text-foreground/90 mt-4 max-w-2xl leading-snug">{project.tagline}</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-base">
              <a href={links.repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Source on GitHub
              </a>
              {extraLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                </a>
              ))}
            </p>
          </div>

          {screenshots.length > 0 && (
            <Section id="screenshots-heading" title="Demo screenshots">
              <ScreenshotGallery screenshots={screenshots} />
            </Section>
          )}

          <Section id="problem-heading" title="The problem">
            <p className="text-base md:text-[17px] text-foreground/85 leading-relaxed max-w-2xl">{project.problem}</p>
          </Section>

          <Section id="architecture-heading" title="Architecture">
            <p className="max-w-2xl text-base leading-relaxed text-foreground/85 md:text-[17px]">{project.architecture}</p>
          </Section>

          <Section id="highlights-heading" title="How it works">
            <ul className="list-disc pl-5 space-y-2.5 max-w-2xl marker:text-accent/70">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="text-base text-foreground/85 leading-relaxed">
                  {highlight}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="results-heading" title="Results">
            {project.results.length === 0 ? (
              <p className="text-base text-muted-foreground">No results yet.</p>
            ) : (
              <>
                <p className="text-[15px] text-muted-foreground max-w-2xl">
                  Each number says whether it was measured, simulated, modeled or estimated, and links to the file it
                  comes from.
                </p>
                <ul className="mt-6">
                  {project.results.map((result) => (
                    <li
                      key={result.label}
                      className="grid gap-x-8 gap-y-1 sm:grid-cols-[12rem_1fr] py-4 border-t border-border/60"
                    >
                      <p className="text-lg font-semibold text-foreground tabular-nums leading-snug">{result.value}</p>
                      <div>
                        <p className="text-base text-foreground/85 leading-relaxed">{result.label}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          <span className="capitalize">{result.kind}</span>
                          {" · "}
                          <a
                            href={`${links.repo}/blob/main/${result.source}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-4 decoration-border hover:text-accent hover:decoration-accent break-words"
                          >
                            {result.source}
                          </a>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Section>

          <Section id="stack-heading" title="Stack">
            <p className="text-base text-foreground/85">{project.stack.join(", ")}</p>
          </Section>

          <Section id="status-heading" title="Status and limits">
            <p className="text-base md:text-[17px] text-foreground/85 leading-relaxed max-w-2xl">{project.statusNote}</p>
          </Section>

          <Section id="reproduction-heading" title="Run the demo">
            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-foreground/85">
              <p>{project.reproduction.prerequisites}</p>
              <pre className="whitespace-pre-wrap rounded-md border border-border bg-card p-4 text-sm text-card-foreground [overflow-wrap:anywhere]"><code>
                {project.reproduction.commands.join("\n")}
              </code></pre>
              <p>{project.reproduction.outcome}</p>
              <p>
                <a href={links.repo} target="_blank" rel="noopener noreferrer" className={linkClass}>Setup and verification in the project README</a>
              </p>
            </div>
          </Section>

          <nav className="py-10 border-t border-border" aria-label="Next project">
            <p className="font-mono text-[13px] text-muted-foreground">Next project</p>
            <Link href={`/${next.id}`} className="font-heading text-2xl md:text-3xl font-semibold text-foreground hover:text-accent transition-colors">
              {next.title}
            </Link>
            <p className="text-base text-secondary mt-2">{next.tagline}</p>
          </nav>
        </div></main>
      </div>
    </div>
  );
}
