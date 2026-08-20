import { profile } from "@/data/portfolio";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The name at full display size, the claim under it, and nothing else. The
 * field behind it does the rest of the talking.
 */
export function Hero() {
  return (
    <section className="flex min-h-[100svh] flex-col justify-end pb-16 pt-28">
      <div className="container">
        <SplitHeading className="font-display text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.9] text-foreground">
          {profile.name}
        </SplitHeading>

        <div className="mt-8 flex flex-col gap-8 border-t border-border pt-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal immediate delay={0.5}>
            <p className="max-w-xl font-display text-2xl italic leading-snug text-dim sm:text-3xl">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal immediate delay={0.65}>
            <p className="font-mono text-xs uppercase leading-relaxed tracking-[0.16em] text-dimmer">
              {profile.degree}
              <br />
              {profile.university} · {profile.graduation}
              <br />
              {profile.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
