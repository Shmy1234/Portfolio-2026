import { experiences } from "@/data/portfolio";
import { eggForText } from "@/lib/easter-eggs";
import { Hotspot } from "@/components/eggs/Hotspot";
import { Reveal } from "@/components/motion/Reveal";
import {
  MarginNote,
  MetricRow,
  RichText,
  SectionHeader,
  StackChips,
} from "./primitives";

/**
 * Experience, newest first.
 *
 * A sticky meta rail holds the company while its contributions scroll past.
 * Each entry leads with the problem it existed to solve, because a list of
 * things you did reads as a chore list without one.
 */
export function Work() {
  return (
    <section id="work" className="scroll-mt-nav border-t border-border py-28">
      <div className="container">
        <SectionHeader
          index="01"
          title="Work"
          lede="Four roles across AI tooling, multi-tenant SaaS, product QA and operations automation."
        />

        <div className="space-y-32">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              id={experience.id}
              className="scroll-mt-nav grid gap-10 lg:grid-cols-[minmax(0,16rem)_1fr] lg:gap-16"
            >
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <h2 className="font-display text-4xl leading-none text-foreground">
                  {experience.company}
                </h2>
                <p className="mt-3 text-sm text-dim">{experience.role}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-dimmer">
                  {experience.period}
                  <br />
                  {experience.location}
                </p>
                {experience.note && <MarginNote>{experience.note}</MarginNote>}
              </Reveal>

              <div>
                <Reveal>
                  <p className="max-w-2xl text-xl leading-relaxed text-foreground">
                    <RichText>{experience.problem}</RichText>
                  </p>
                </Reveal>

                <Reveal className="mt-10 block">
                  <MetricRow metrics={experience.metrics} />
                </Reveal>

                <ul className="mt-10 space-y-5">
                  {experience.contributions.map((item) => {
                    const eggId = eggForText(item);
                    const line = (
                      <p className="max-w-2xl leading-relaxed text-dim">
                        <RichText>{item}</RichText>
                      </p>
                    );

                    return (
                      <li key={item} className="flex gap-5">
                        <span
                          aria-hidden="true"
                          className="mt-3 h-px w-6 shrink-0 bg-border"
                        />
                        {eggId ? <Hotspot eggId={eggId}>{line}</Hotspot> : line}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-10">
                  <StackChips stack={experience.stack} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
