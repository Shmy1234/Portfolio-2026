import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { AtelierScene } from "@/components/atelier/scene/AtelierScene";

export interface ScrollRevealIntroProps {
  /** Compatibility hook for the explicit Explore link; never a loading gate. */
  onScrollComplete?: () => void;
}

/** Visible-first foundation. Chat 5 owns the signature choreography, not this gate. */
export function ScrollRevealIntro({ onScrollComplete }: ScrollRevealIntroProps) {
  return (
    <section id="intro" aria-labelledby="intro-heading" tabIndex={-1} className="atelier-intro scroll-mt-nav">
      <div className="container mx-auto px-4 atelier-intro-grid">
        <div className="atelier-intro-copy">
          <p className="atelier-kicker">The Engineer’s Atelier</p>
          <h1 id="intro-heading" className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-primary">{profile.name}</h1>
          <p className="font-body text-lg leading-relaxed text-foreground max-w-xl">{profile.tagline}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="atelier-button atelier-button-primary">View Projects <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href={`mailto:${profile.email}`} className="atelier-button"><Mail className="w-4 h-4" aria-hidden="true" /> Email Sahil</a>
          </div>
          <a href="#about" onClick={onScrollComplete} className="inline-flex items-center gap-2 text-sm text-foreground underline underline-offset-4">
            Explore the studio <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <AtelierScene />
      </div>
    </section>
  );
}
