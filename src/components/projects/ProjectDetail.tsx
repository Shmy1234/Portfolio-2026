import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import canvasTexture from "@/assets/canvas-texture.jpg";
import { AREAS, STATUS_LABEL, type PortfolioProject, type ResultKind } from "@/lib/projects";

const KIND_STYLE: Record<ResultKind, string> = {
  measured: "bg-paint-teal/15 text-paint-teal",
  simulated: "bg-primary/10 text-primary",
  modeled: "bg-paint-gold/20 text-accent",
  estimated: "bg-paint-gold/20 text-accent",
};

function Panel({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="painted-card oil-frame p-6 mt-8" aria-labelledby={id}>
      <h2 id={id} className="font-heading text-2xl font-semibold text-primary section-heading mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ProjectDetail({ project }: { project: PortfolioProject }) {
  const areaLabel = AREAS.find((area) => area.id === project.area)?.label ?? project.area;
  const { links } = project;
  const extraLinks = [
    { href: links.demo, label: "Live demo" },
    { href: links.video, label: "Video" },
    { href: links.paper, label: "Paper" },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href));

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${canvasTexture.src})`,
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 pointer-events-none bg-background/70" />

      <main className="relative z-10 container mx-auto px-4 max-w-4xl py-12">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-paint-sienna transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to projects
        </Link>

        <header className="painted-card oil-frame p-6 md:p-8 mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-paint-teal/15 text-paint-teal font-medium">
              {areaLabel}
            </span>
            <span className="text-xs text-muted-foreground">{STATUS_LABEL[project.status]}</span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary mt-3">{project.title}</h1>
          <p className="font-body text-lg text-accent italic mt-3 max-w-2xl">{project.tagline}</p>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <a
              href={links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              View Source Code
            </a>
            {extraLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-paint-teal hover:text-paint-sienna transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                {link.label}
              </a>
            ))}
          </div>
        </header>

        {project.media.length > 0 && (
          <Panel id="screenshots-heading" title="Screenshots">
            <figure>
              <Image
                src={project.media[0]}
                alt={`${project.title} on a desktop screen`}
                width={1280}
                height={900}
                sizes="(max-width: 896px) 100vw, 816px"
                className="w-full h-auto rounded-sm border border-border"
                priority
              />
              <figcaption className="mt-2 text-sm text-muted-foreground">Captured from the local demo.</figcaption>
            </figure>
            {project.media.length > 1 && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 items-start">
                {project.media.slice(1).map((source) => (
                  <Image
                    key={source}
                    src={source}
                    alt={`Another view of ${project.title}`}
                    width={640}
                    height={900}
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="w-full h-auto rounded-sm border border-border"
                  />
                ))}
              </div>
            )}
          </Panel>
        )}

        <Panel id="problem-heading" title="The problem">
          <p className="font-body text-foreground/80 max-w-3xl">{project.problem}</p>
        </Panel>

        <Panel id="highlights-heading" title="How it works">
          <ul className="space-y-2.5 max-w-3xl">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="font-body text-foreground/80 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-paint-sienna mt-[9px] shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel id="results-heading" title="Results">
          {project.results.length === 0 ? (
            <p className="font-body text-muted-foreground">No results yet.</p>
          ) : (
            <>
              <p className="font-body text-sm text-muted-foreground mb-4">
                Each number is labeled measured, simulated, modeled or estimated, and links to the file it comes from.
              </p>
              <div
                className="overflow-x-auto"
                role="region"
                aria-label={`${project.title} results, scroll horizontally on small screens`}
                tabIndex={0}
              >
                <table className="w-full min-w-[640px] text-sm border-collapse">
                  <caption className="sr-only">Results for {project.title}</caption>
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th scope="col" className="py-2 pr-4 text-xs uppercase tracking-wide font-medium text-muted-foreground">Result</th>
                      <th scope="col" className="py-2 pr-4 text-xs uppercase tracking-wide font-medium text-muted-foreground">Value</th>
                      <th scope="col" className="py-2 pr-4 text-xs uppercase tracking-wide font-medium text-muted-foreground">Type</th>
                      <th scope="col" className="py-2 text-xs uppercase tracking-wide font-medium text-muted-foreground">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.results.map((result) => (
                      <tr key={result.label} className="border-b border-border/60 align-top">
                        <td className="py-3 pr-4 font-body text-foreground/80">{result.label}</td>
                        <td className="py-3 pr-4 font-heading font-bold text-primary whitespace-nowrap">{result.value}</td>
                        <td className="py-3 pr-4">
                          <span className={`text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full font-medium ${KIND_STYLE[result.kind]}`}>
                            {result.kind}
                          </span>
                        </td>
                        <td className="py-3">
                          <a
                            href={`${links.repo}/blob/main/${result.source}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:text-paint-sienna underline underline-offset-2 break-words"
                          >
                            {result.source}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </Panel>

        <Panel id="stack-heading" title="Stack">
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <li key={item} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel id="status-heading" title="Status and limits">
          <p className="font-body text-foreground/80 max-w-3xl">{project.statusNote}</p>
        </Panel>
      </main>
    </div>
  );
}
