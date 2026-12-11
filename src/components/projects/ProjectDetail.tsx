import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { KindBadge, StatusBadge } from "@/components/projects/Badges";
import { AREAS, type PortfolioProject } from "@/lib/projects";

export function ProjectDetail({ project }: { project: PortfolioProject }) {
  const areaLabel = AREAS.find((area) => area.id === project.area)?.label ?? project.area;
  const { links } = project;

  return (
    <main
      className="dx min-h-screen"
      style={{ "--dx-accent": project.accent } as CSSProperties}
    >
      <div className="container mx-auto px-4 max-w-4xl py-10">
        <Link href="/#builds" className="dx-link text-sm">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All projects
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="dx-eyebrow">{areaLabel}</span>
            <StatusBadge status={project.status} />
          </div>
          <h1 className="text-4xl font-semibold mt-3">{project.title}</h1>
          <p className="text-lg dx-muted mt-3 max-w-2xl">{project.tagline}</p>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <a href={links.repo} target="_blank" rel="noopener noreferrer" className="dx-button">
              <Github className="w-4 h-4" aria-hidden="true" />
              Source on GitHub
            </a>
            {links.demo && (
              <a href={links.demo} target="_blank" rel="noopener noreferrer" className="dx-link">
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Live demo
              </a>
            )}
            {links.video && (
              <a href={links.video} target="_blank" rel="noopener noreferrer" className="dx-link">
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Video
              </a>
            )}
            {links.paper && (
              <a href={links.paper} target="_blank" rel="noopener noreferrer" className="dx-link">
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Paper
              </a>
            )}
          </div>
        </header>

        {project.media.length > 0 && (
          <section className="mt-10" aria-labelledby="screenshots-heading">
            <h2 id="screenshots-heading" className="dx-eyebrow mb-3">Inside the project</h2>
            <figure>
              <Image
                src={project.media[0]}
                alt={`${project.title} desktop application screenshot`}
                width={1280}
                height={900}
                sizes="(max-width: 896px) 100vw, 864px"
                className="w-full h-auto rounded-lg border border-[var(--dx-border)]"
                priority
              />
              <figcaption className="mt-2 text-sm dx-muted">
                Captured from the local demo. The results below explain its evidence and limits.
              </figcaption>
            </figure>
            {project.media.length > 1 && (
              <details className="mt-4">
                <summary className="dx-link cursor-pointer">More application views</summary>
                <div className="mt-3 grid gap-4 sm:grid-cols-2 items-start">
                  {project.media.slice(1).map((source) => (
                    <Image
                      key={source}
                      src={source}
                      alt={`${project.title} additional application view`}
                      width={640}
                      height={900}
                      sizes="(max-width: 640px) 100vw, 416px"
                      className="w-full h-auto rounded-lg border border-[var(--dx-border)]"
                    />
                  ))}
                </div>
              </details>
            )}
          </section>
        )}

        <section className="mt-12" aria-labelledby="problem-heading">
          <h2 id="problem-heading" className="dx-eyebrow">Problem</h2>
          <p className="mt-3 max-w-3xl">{project.problem}</p>
        </section>

        <section className="mt-10" aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className="dx-eyebrow">Highlights</h2>
          <ul className="mt-3 space-y-3 max-w-3xl list-disc pl-5">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="results-heading">
          <h2 id="results-heading" className="dx-eyebrow">Results</h2>
          {project.results.length === 0 ? (
            <p className="mt-3 dx-muted">No results reported yet.</p>
          ) : (
            <div
              className="mt-3 overflow-x-auto rounded-lg border border-[var(--dx-border)] bg-[var(--dx-surface)]"
              role="region"
              aria-label={`${project.title} results, scroll horizontally on small screens`}
              tabIndex={0}
            >
              <table className="dx-table min-w-[640px]">
                <caption className="sr-only">Results for {project.title}</caption>
                <thead>
                  <tr>
                    <th scope="col">Result</th>
                    <th scope="col">Value</th>
                    <th scope="col">Kind</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {project.results.map((result) => (
                    <tr key={result.label}>
                      <td>{result.label}</td>
                      <td className="dx-num whitespace-nowrap">{result.value}</td>
                      <td>
                        <KindBadge kind={result.kind} />
                      </td>
                      <td className="dx-mono">
                        <a
                          href={`${links.repo}/blob/main/${result.source}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="dx-link break-all"
                        >
                          {result.source}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mt-10" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="dx-eyebrow">Stack</h2>
          <ul className="flex flex-wrap gap-2 mt-3">
            {project.stack.map((item) => (
              <li key={item} className="dx-chip">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="status-heading">
          <h2 id="status-heading" className="dx-eyebrow">Status and limits</h2>
          <p className="mt-3 max-w-3xl dx-muted">{project.statusNote}</p>
        </section>
      </div>
    </main>
  );
}
