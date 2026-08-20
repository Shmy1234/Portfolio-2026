"use client";

import { earlierProjects, projects } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { DemoPanel } from "@/components/demo/DemoPanel";
import { setActiveCluster } from "@/lib/field-state";
import { MetricGrid, Note, SectionLabel, StackList } from "./primitives";

/**
 * The two flagship projects, each with its recorded run.
 *
 * The demo panels are replays, not live calls, and they say so in their first
 * line. A page whose argument is "don't claim more than your evidence
 * supports" cannot quietly stage a fake backend to look impressive.
 */
export function Projects() {
  return (
    <section id="projects" className="scroll-mt-nav py-28">
      <div className="container">
        <SectionLabel index="04">Projects</SectionLabel>

        <div className="space-y-36">
          {projects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className="scroll-mt-nav"
              onMouseEnter={() => setActiveCluster(project.id)}
              onMouseLeave={() => setActiveCluster(null)}
            >
              <Reveal>
                <header className="border-b border-border pb-6">
                  <h3 className="font-display text-4xl leading-none text-foreground sm:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-2xl font-display text-xl italic leading-snug text-dim">
                    {project.tagline}
                  </p>
                </header>
              </Reveal>

              <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr]">
                <div>
                  <Reveal delay={0.05}>
                    <p className="text-base leading-relaxed text-dim">
                      {project.problem}
                    </p>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <h4 className="mt-10 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dimmer">
                      How it was built
                    </h4>
                    <ul className="mt-5 space-y-4">
                      {project.build.map((step) => (
                        <li
                          key={step}
                          className="flex gap-4 text-sm leading-relaxed text-dim"
                        >
                          <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-border" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={0.15}>
                    <h4 className="mt-10 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dimmer">
                      Result
                    </h4>
                    <p className="mt-4 text-base leading-relaxed text-foreground">
                      {project.result}
                    </p>
                  </Reveal>
                </div>

                <div className="space-y-10">
                  <Reveal delay={0.15}>
                    <MetricGrid metrics={project.metrics} />
                  </Reveal>

                  <Reveal delay={0.2}>
                    <StackList stack={project.stack} />
                  </Reveal>

                  {(project.github || project.liveUrl) && (
                    <Reveal delay={0.22}>
                      <ul className="flex gap-6">
                        {project.github && (
                          <li>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="link-underline font-mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground"
                            >
                              Source ↗
                            </a>
                          </li>
                        )}
                        {project.liveUrl && (
                          <li>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="link-underline font-mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground"
                            >
                              Live ↗
                            </a>
                          </li>
                        )}
                      </ul>
                    </Reveal>
                  )}

                  {project.note && (
                    <Reveal delay={0.25}>
                      <Note>{project.note}</Note>
                    </Reveal>
                  )}
                </div>
              </div>

              <Reveal delay={0.1}>
                <div className="mt-14">
                  <DemoPanel slug={project.id} />
                </div>
              </Reveal>
            </article>
          ))}
        </div>

        <div id="earlier" className="scroll-mt-nav mt-36">
          <Reveal>
            <h3 className="rule-label mb-8">
              <span>Earlier</span>
            </h3>
          </Reveal>

          <ul className="grid gap-10 sm:grid-cols-2">
            {earlierProjects.map((project, i) => (
              <Reveal as="li" key={project.id} delay={i * 0.05}>
                <h4 className="font-display text-2xl text-foreground">
                  {project.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-dim">
                  {project.blurb}
                </p>
                <div className="mt-4">
                  <StackList stack={project.stack} />
                </div>
                <ul className="mt-4 flex gap-6">
                  <li>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline font-mono text-[0.7rem] uppercase tracking-[0.16em] text-foreground"
                    >
                      Source ↗
                    </a>
                  </li>
                  {project.liveUrl && (
                    <li>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline font-mono text-[0.7rem] uppercase tracking-[0.16em] text-foreground"
                      >
                        Play ↗
                      </a>
                    </li>
                  )}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
