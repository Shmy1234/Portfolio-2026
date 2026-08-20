import Image from "next/image";
import { awards, profile, skills } from "@/data/portfolio";
import profileImage from "@/assets/profile.png";
import { Hotspot } from "@/components/eggs/Hotspot";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "./primitives";

export function About() {
  return (
    <section id="about" className="scroll-mt-nav border-t border-border py-28">
      <div className="container">
        <SectionHeader index="03" title="About" />

        <div className="grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
          <Reveal>
            <div className="mb-10 flex items-center gap-5">
              <Image
                src={profileImage}
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 grayscale"
                placeholder="blur"
              />
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-dimmer">
                {profile.name}
                <br />
                {profile.location}
              </p>
            </div>

            <p className="max-w-xl font-display text-3xl leading-tight text-foreground">
              {profile.intro}
            </p>

            <dl className="mt-14 space-y-4 font-mono text-sm">
              {[
                ["Education", `${profile.degree}, ${profile.university}`],
                ["Graduating", profile.graduation],
                ["Citizenship", profile.citizenship],
                ["Looking for", profile.seeking],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-wrap gap-x-6">
                  <dt className="w-28 shrink-0 text-dimmer">{label}</dt>
                  <dd className="text-foreground">{value}</dd>
                </div>
              ))}
              <div className="flex flex-wrap gap-x-6">
                <dt className="w-28 shrink-0 text-dimmer">GPA</dt>
                <Hotspot eggId="gpa">
                  <dd className="text-foreground">
                    {profile.gpa} / 4.00 · {profile.honours}
                  </dd>
                </Hotspot>
              </div>
            </dl>

            <ul className="mt-14 space-y-2 border-t border-border pt-8">
              {awards.map((award) => (
                <li key={award.title} className="text-sm text-dim">
                  <span className="text-foreground">{award.title}</span>
                  {" · "}
                  {award.issuer}
                  {award.detail && `, ${award.detail}`}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-10">
              {skills.map((group) => (
                <div key={group.category}>
                  <h3 className="rule-label mb-4">
                    <span>{group.category}</span>
                  </h3>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="font-mono text-sm text-dim">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
