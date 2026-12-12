"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FeaturedWork } from "@/components/FeaturedWork";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { profile } from "@/data/portfolio";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <div>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <FeaturedWork />
          <ExperienceSection />
          <ProjectsSection />
          <AboutSection />
          <ContactSection />
        </main>
        <footer className="border-t border-border">
          <p className="mx-auto max-w-[1200px] px-5 md:px-12 py-8 text-sm text-muted-foreground">
            {profile.name}, {profile.location}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
