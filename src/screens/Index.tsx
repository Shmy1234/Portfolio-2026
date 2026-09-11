"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CreativeLabSection } from "@/components/CreativeLabSection";
import { ContactSection } from "@/components/ContactSection";
import { ScrollRevealIntro } from "@/components/ScrollRevealIntro";

import { ExhibitProvider } from "@/components/atelier/editorial/ExhibitProvider";

const Index = () => (
  <ExhibitProvider>
  <div className="atelier-page">
    <a href="#main-content" className="atelier-skip-link">Skip to main content</a>
    <Navbar />
    {/* Keep the reading/drawing plane stationary. Decorate sections, not main. */}
    <main id="main-content" tabIndex={-1} className="atelier-main">
      <ScrollRevealIntro />
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
      <CreativeLabSection />
      <ContactSection />
    </main>
  </div>
  </ExhibitProvider>
);

export default Index;
