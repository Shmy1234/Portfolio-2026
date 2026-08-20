import { ArrowUpRight } from "lucide-react";
import { earlierProjects, projects } from "@/data/portfolio";
import { eggForText } from "@/lib/easter-eggs";
import { Hotspot } from "@/components/eggs/Hotspot";
import { Reveal } from "@/components/motion/Reveal";
import { DemoPanel } from "@/components/demo/DemoPanel";
import {
  MarginNote,
  MetricRow,
  RichText,
  SectionHeader,
  StackChips,
} from "./primitives";

/**
 * The two flagship projects, at full case-study length.
 *
 * Each one carries an inline panel that replays a recorded run, so the work
 * gets demonstrated rather than only described. Section ids double as the
 * anchors linked from the header.
 */
export function Projects() {
  return (
    <section id="projects" className="scroll-mt-nav border-t border-border py-28">
      <div className="container">
        <SectionHeader
          index="02"
          title="Projects"
          lede="Two systems owned end to end — model, retrieval, API, clients and tests."
        />

        <div className="space-y-40">
          {projects.map((project) => (
            <article key={project.id} id={project.id} className="scroll-mt-nav">
              <Reveal>
                <h2 className="font-display text-display-md text-foreground">
                  {project.title}
                </h2>
                <p className="mt-5 max-w-2xl text-xl leading-snug text-dim">
                  {project.tagline}
                </p>
              </Reveal>

              <Reveal className="mt-14 block">
                <MetricRow metrics={project.metrics} />
              </Reveal>

              <div className="mt-16 grid gap-16 lg:grid-cols-2">
                <div>
                  <Reveal>
                    <h3 className="rule-label mb-5">
                      <span>The problem</span>
                    </h3>
                    <p className="leading-relaxed text-dim">
                      <RichText>{project.problem}</RichText>
                    </p>
                  </Reveal>

                  <Reveal className="mt-12 block">
                    <h3 className="rule-label mb-5">
                      <span>The result</span>
                    </h3>
                    <Hotspot eggId="refusal">
                      <p className="leading-relaxed text-foreground">
                        <RichText>{project.result}</RichText>
                      </p>
                    </Hotspot>
                    {project.note && <MarginNote>{project.note}</MarginNote>}
                  </Reveal>
                </div>

                <div>
                  <Reveal>
                    <h3 className="rule-label mb-5">
                      <span>What I built</span>
                    </h3>
                    <ul className="space-y-5">
                      {project.build.map((item) => {
                        const eggId = eggForText(item);
                        const line = (
                          <p className="leading-relaxed text-dim">
                            <RichText>{item}</RichText>
                          </p>
                        );

                        return (
                          <li key={item} className="flex gap-5">
                            <span
                              aria-hidden="true"
                              className="mt-3 h-px w-6 shrink-0 bg-border"
                            />
                            {eggId ? (
                              <Hotspot eggId={eggId}>{line}</Hotspot>
                            ) : (
                              line
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </Reveal>
                </div>
              </div>

              <Reveal className="mt-16 block">
                <DemoPanel slug={project.id} />
              </Reveal>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                <StackChips stack={project.stack} />
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5 font-mono text-sm text-foreground"
                  >
                    source
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Earlier, smaller things. Present, not competing for attention. */}
        <div className="mt-40 border-t border-border pt-12">
          <div className="rule-label mb-8">
            <span>also</span>
            <span>Earlier</span>
          </div>
          <ul className="grid gap-10 sm:grid-cols-2">
            {earlierProjects.map((game) => (
              <li key={game.id}>
                <h3 className="font-display text-2xl text-foreground">
                  {game.title}
                </h3>
                <p className="mt-3 leading-relaxed text-dim">{game.blurb}</p>
                <div className="mt-5 flex flex-wrap items-center gap-6">
                  <StackChips stack={game.stack} />
                  <a
                    href={game.liveUrl ?? game.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline font-mono text-xs text-foreground"
                  >
                    {game.liveUrl ? "play it" : "source"}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
