"use client";

import { awards, profile, skills } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { setActiveCluster } from "@/lib/field-state";
import { SectionLabel } from "./primitives";

export function About() {
  return (
    <section id="about" className="scroll-mt-nav py-28">
      <div className="container">
        <SectionLabel index="05">Toolkit</SectionLabel>

        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div
            onMouseEnter={() => setActiveCluster("identity")}
            onMouseLeave={() => setActiveCluster(null)}
          >
            <Reveal>
              <p className="font-display text-2xl italic leading-snug text-foreground">
                {profile.tagline}
              </p>
              <p className="mt-6 text-sm leading-relaxed text-dim">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 space-y-4 border-t border-border pt-8">
                <Fact label="Programme">{profile.degree}</Fact>
                <Fact label="Institution">{profile.university}</Fact>
                <Fact label="GPA">
                  {profile.gpa} · {profile.honours}
                </Fact>
                <Fact label="Graduating">{profile.graduation}</Fact>
                <Fact label="Based">
                  {profile.location} · {profile.citizenship}
                </Fact>
                <Fact label="Seeking">{profile.seeking}</Fact>
              </dl>
            </Reveal>

            <Reveal delay={0.15}>
              <h3 className="mt-12 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dimmer">
                Awards
              </h3>
              <ul className="mt-5 space-y-4">
                {awards.map((award) => (
                  <li key={award.title}>
                    <p className="text-sm text-foreground">{award.title}</p>
                    <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dimmer">
                      {award.issuer}
                      {award.detail && ` · ${award.detail}`}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div
            onMouseEnter={() => setActiveCluster("toolkit")}
            onMouseLeave={() => setActiveCluster(null)}
          >
            <dl className="space-y-10">
              {skills.map((group, i) => (
                <Reveal key={group.category} delay={i * 0.05}>
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dimmer">
                    {group.category}
                  </dt>
                  <dd className="mt-4 flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-4">
                    {group.items.map((item) => (
                      <span key={item} className="text-sm text-dim">
                        {item}
                      </span>
                    ))}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-6">
      <dt className="w-28 shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dimmer">
        {label}
      </dt>
      <dd className="text-sm text-dim">{children}</dd>
    </div>
  );
}
