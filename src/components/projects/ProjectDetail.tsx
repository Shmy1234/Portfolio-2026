import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import canvasTexture from "@/assets/canvas-texture.jpg";
import { AREAS, STATUS_LABEL, type PortfolioProject } from "@/lib/projects";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="py-10 border-t border-border/70" aria-labelledby={id}>
      <h2 id={id} className="font-heading text-2xl md:text-[1.75rem] font-semibold text-primary">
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
      <div className="absolute inset-0 pointer-events-none bg-background/85" />

      <div className="relative z-10">
        <header className="border-b border-border/70 bg-background/95">
          <div className="mx-auto max-w-4xl px-5 h-14 flex items-center justify-between">
            <Link href="/" className="font-heading text-lg font-semibold text-primary hover:text-accent transition-colors">
              Sahil Regonda
            </Link>
            <Link href="/#projects" className="text-[15px] text-foreground/80 hover:text-accent transition-colors">
              All projects
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-5 pb-16">
          <div className="pt-14 pb-10">
            <p className="text-[15px] text-muted-foreground">
              {areaLabel} · {STATUS_LABEL[project.status]}
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-semibold text-primary mt-3">{project.title}</h1>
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

          {project.media.length > 0 && (
            <figure className="pb-10">
              <Image
                src={project.media[0]}
                alt={`${project.title} on a desktop screen`}
                width={1280}
                height={900}
                sizes="(max-width: 896px) 100vw, 856px"
                className="w-full h-auto rounded-md border border-border shadow-sm"
                priority
              />
              {project.media.length > 1 && (
                <div className="mt-4 grid gap-4 grid-cols-2 sm:grid-cols-3 items-start">
                  {project.media.slice(1).map((source) => (
                    <Image
                      key={source}
                      src={source}
                      alt={`${project.title} on a phone-sized screen`}
                      width={640}
                      height={900}
                      sizes="(max-width: 640px) 50vw, 280px"
                      className="w-full h-auto max-h-[560px] object-cover object-top rounded-md border border-border shadow-sm"
                    />
                  ))}
                </div>
              )}
              <figcaption className="mt-3 text-sm text-muted-foreground">Screenshots from the local demo.</figcaption>
            </figure>
          )}

          <Section id="problem-heading" title="The problem">
            <p className="text-base md:text-[17px] text-foreground/85 leading-relaxed max-w-2xl">{project.problem}</p>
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
                      <p className="text-lg font-semibold text-primary tabular-nums leading-snug">{result.value}</p>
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
        </main>
      </div>
    </div>
  );
}
