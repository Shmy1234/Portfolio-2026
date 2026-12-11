"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { profile } from "@/data/portfolio";
import canvasTexture from "@/assets/canvas-texture.jpg";

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-x-clip">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${canvasTexture.src})`,
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 pointer-events-none bg-background/85" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <footer className="border-t border-border/70">
          <p className="mx-auto max-w-4xl px-5 py-8 text-sm text-muted-foreground">
            {profile.name}, {profile.location}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
