import { portfolioMetadata } from "@/lib/metadata";
import { workItems } from "@/lib/work";
import { profile } from "@/data/portfolio";
import { SiteNav } from "@/components/site/SiteNav";
import { Identity } from "@/components/site/Identity";
import { EventHorizon } from "@/components/space/EventHorizon";
import { Starfield } from "@/components/space/Starfield";
import { OrbitWork } from "@/components/work/OrbitWork";
import { WorkList } from "@/components/work/WorkList";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AboutSection } from "@/components/about/AboutSection";
import { EarlierProjects } from "@/components/EarlierProjects";
import { ContactSection } from "@/components/ContactSection";

export const revalidate = 43200;

export const metadata = portfolioMetadata({
  path: "/",
  title: "Sahil Regonda, Software Engineer",
  description: "Software engineer and computer science student at the University of Toronto.",
  image: "home",
});

export default function Page() {
  const items = workItems();

  return (
    <>
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <section id="work" tabIndex={-1} aria-label="Selected work">
          <OrbitWork
            items={items}
            identity={<Identity />}
            stars={<Starfield className="h-full w-full" />}
            backArt={<EventHorizon id="orbit-back" layer="back" className="h-full w-full" />}
            frontArt={<EventHorizon id="orbit-front" layer="front" className="h-full w-full" />}
          />
          <div className="orbit-hide">
            <div className="relative h-[17rem] overflow-hidden sm:h-[26rem]" aria-hidden="true">
              <Starfield className="absolute inset-0 h-full w-full" />
              <EventHorizon
                id="still"
                still
                className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 sm:h-[60rem] sm:w-[60rem]"
              />
            </div>
            <WorkList items={items} />
          </div>
        </section>
        <ExperienceSection />
        <AboutSection />
        <EarlierProjects />
        <ContactSection />
      </main>
      <footer className="border-t border-border">
        <p className="px-5 py-8 font-mono text-[12px] text-secondary sm:px-8 lg:px-[clamp(2rem,4vw,3.5rem)]">
          {profile.name}, {profile.location}
        </p>
      </footer>
    </>
  );
}
