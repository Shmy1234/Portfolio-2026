"use client";

import { useEffect, useState } from "react";
import { experiences } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { field, setActiveCluster, subscribe } from "@/lib/field-state";
import { MetricGrid, Note, SectionLabel, StackList } from "./primitives";

/**
 * The four roles, as case studies.
 *
 * Each one carries the id of its cluster in the field, so hovering a case
 * study lifts the matching region of the corpus and arriving at that region
 * marks the case study as current. The page and the space agree about where
 * you are.
 */
export function Work() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setActive(field.activeCluster);
    sync();
    return subscribe(sync);
  }, []);

  return (
    <section id="work" className="scroll-mt-nav py-28">
      <div className="container">
        <SectionLabel index="03">Work</SectionLabel>

        <div className="space-y-32">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              id={experience.id}
              className="scroll-mt-nav"
              onMouseEnter={() => setActiveCluster(experience.id)}
              onMouseLeave={() => setActiveCluster(null)}
            >
              <Reveal>
                <header className="flex flex-col gap-2 border-b border-border pb-6 lg:flex-row lg:items-baseline lg:justify-between">
                  <div>
                    <h3 className="font-display text-4xl leading-none text-foreground sm:text-5xl">
                      {experience.company}
                    </h3>
                    <p className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-dim">
                      {experience.role} · {experience.location}
                    </p>
                  </div>
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-dimmer">
                    {experience.period}
                    {active === experience.id && (
                      <span className="ml-3 text-foreground">· in view</span>
                    )}
                  </p>
                </header>
              </Reveal>

              <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr]">
                <div>
                  <Reveal delay={0.05}>
                    <p className="text-base leading-relaxed text-dim">
                      {experience.problem}
                    </p>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <h4 className="mt-10 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dimmer">
                      What I did
                    </h4>
                    <ul className="mt-5 space-y-4">
                      {experience.contributions.map((contribution) => (
                        <li
                          key={contribution}
                          className="flex gap-4 text-sm leading-relaxed text-dim"
                        >
                          <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-border" />
                          <span>{contribution}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>

                <div className="space-y-10">
                  <Reveal delay={0.15}>
                    <MetricGrid metrics={experience.metrics} />
                  </Reveal>

                  <Reveal delay={0.2}>
                    <StackList stack={experience.stack} />
                  </Reveal>

                  {experience.note && (
                    <Reveal delay={0.25}>
                      <Note>{experience.note}</Note>
                    </Reveal>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
