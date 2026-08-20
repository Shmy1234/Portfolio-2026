"use client";

import { useMemo } from "react";
import { experiences, profile, projects } from "@/data/portfolio";
import { countClaims, ledgerSentence } from "@/lib/confidence";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The close, and the ledger.
 *
 * The ledger sentence is computed from the same metrics the page renders, so
 * the headline number cannot drift from the claims above it. If a metric is
 * downgraded from measured to estimated, this count moves on its own.
 */
export function Contact() {
  const ledger = useMemo(() => {
    const metrics = [
      ...experiences.flatMap((e) => e.metrics),
      ...projects.flatMap((p) => p.metrics),
    ];
    return countClaims(metrics);
  }, []);

  return (
    <footer id="contact" className="scroll-mt-nav border-t border-border py-28">
      <div className="container">
        <Reveal>
          <p className="max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] italic leading-[1.05] text-foreground">
            Looking for {profile.seeking}.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <ContactLink label="Email" href={`mailto:${profile.email}`}>
              {profile.email}
            </ContactLink>
            <ContactLink label="GitHub" href={profile.github} external>
              @Shmy1234
            </ContactLink>
            <ContactLink label="LinkedIn" href={profile.linkedin} external>
              sahilregonda
            </ContactLink>
            <ContactLink label="Résumé" href={profile.resume} external>
              PDF
            </ContactLink>
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-20 border-t border-border pt-8">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dimmer">
              The ledger
            </p>
            <p className="mt-3 max-w-2xl font-display text-xl italic leading-snug text-foreground">
              {ledgerSentence(ledger)}.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-dim">
              The rest are marked. An estimate carries{" "}
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em]">
                est.
              </span>{" "}
              and an outcome other people also caused carries{" "}
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em]">
                team
              </span>
              . Counted from the same data the page renders, so this number
              cannot quietly disagree with the claims above it.
            </p>
          </div>
        </Reveal>

        <p className="mt-16 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-dimmer">
          {profile.name} · {new Date().getFullYear()} · Built with Next.js,
          Three.js, and a corpus of {ledger.total} claims
        </p>
      </div>
    </footer>
  );
}

function ContactLink({
  label,
  href,
  children,
  external,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <li>
      <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-dimmer">
        {label}
      </p>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="link-underline mt-2 inline-block text-base text-foreground"
      >
        {children}
        {external && " ↗"}
      </a>
    </li>
  );
}
