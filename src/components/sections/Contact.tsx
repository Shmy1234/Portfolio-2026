import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Hotspot } from "@/components/eggs/Hotspot";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "./primitives";

const LINKS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: "in/sahilregonda", href: profile.linkedin },
  { label: "GitHub", value: "Shmy1234", href: profile.github },
  { label: "Résumé", value: "PDF", href: profile.resume, eggId: "resume" },
];

export function Contact() {
  return (
    <footer id="contact" className="scroll-mt-nav border-t border-border py-28">
      <div className="container">
        <SectionHeader index="04" title="Contact" />

        <Reveal>
          <p className="max-w-4xl font-display text-display-sm text-foreground">
            Looking for {profile.seeking}. If you&apos;re building something
            that has to actually work, I&apos;d like to hear about it.
          </p>
        </Reveal>

        <Reveal className="mt-20 block">
          <ul className="border-t border-border">
            {LINKS.map((link) => {
              const row = (
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-6 border-b border-border py-6 transition-colors hover:text-foreground"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-dimmer">
                    {link.label}
                  </span>
                  <span className="flex items-center gap-3 font-display text-2xl text-foreground sm:text-3xl">
                    {link.value}
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-dimmer transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
                  </span>
                </a>
              );

              return (
                <li key={link.label}>
                  {link.eggId ? (
                    <Hotspot eggId={link.eggId}>{row}</Hotspot>
                  ) : (
                    row
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <p className="mt-20 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dimmer">
          {profile.name} · {new Date().getFullYear()} · built with too many
          opinions about typography
        </p>
      </div>
    </footer>
  );
}
