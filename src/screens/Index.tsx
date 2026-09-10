"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { ScrollRevealIntro } from "@/components/ScrollRevealIntro";
import canvasTexture from "@/assets/canvas-texture.jpg";
import { useRef } from "react";

const Index = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Preserve the existing navigation behavior until the foundation refactor.
  const navbarOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const navbarY = useTransform(scrollYProgress, [0, 0.1], [-100, 0]);
  const backgroundStyle = {
    backgroundImage: `url(${canvasTexture.src})`,
    backgroundSize: "cover",
    backgroundAttachment: "fixed",
    backgroundPosition: "center",
  };

  return (
    <motion.div
      ref={containerRef}
      className="min-h-screen relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={backgroundStyle} />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-background/70" />

      {/* Art-directed section motion replaces the removed weather overlays. */}
      <ScrollRevealIntro />

      <motion.div
        style={{ opacity: navbarOpacity, y: navbarY }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <Navbar />
      </motion.div>

      <div className="relative z-10">
        <main>
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </main>
      </div>
    </motion.div>
  );
};

export default Index;
