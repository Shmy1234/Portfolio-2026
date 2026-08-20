"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { field, subscribe } from "@/lib/field-state";

/**
 * The hero.
 *
 * The name is drawn by the point cloud, not by this component — but the `h1`
 * is still here, and still real. Search engines and screen readers get it
 * either way; it is only visually hidden while the particles are carrying it,
 * and it becomes visible the moment the canvas doesn't mount. The site never
 * depends on WebGL to introduce itself.
 */
export function Hero() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const sync = () => setLive(field.live);
    sync();
    return subscribe(sync);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32">
      <div className="container">
        <h1
          className={
            live
              ? "sr-only"
              : "font-display text-[clamp(3rem,11vw,9rem)] italic leading-[0.9] text-foreground"
          }
        >
          {profile.name}
        </h1>

        {/* Holds the vertical space the particle name occupies, so the copy
            below sits where it would if the name were DOM text. */}
        {live && <div aria-hidden="true" className="h-[clamp(9rem,26vh,17rem)]" />}

        <div className="mt-8 flex flex-col gap-8 border-t border-border pt-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.15}>
            <p className="max-w-xl font-display text-2xl italic leading-snug text-foreground sm:text-3xl">
              {profile.tagline}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-dim">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="font-mono text-xs uppercase leading-relaxed tracking-[0.16em] text-dimmer">
              {profile.degree}
              <br />
              {profile.university} · {profile.graduation}
              <br />
              {profile.location} · {profile.citizenship}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.45}>
          <p className="mt-10 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-dimmer">
            {live
              ? "Scroll to dissolve the name into the corpus behind it"
              : "Seeking " + profile.seeking}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
