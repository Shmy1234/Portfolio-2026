import { SiteHeader } from "@/components/SiteHeader";
import { FieldMount } from "@/components/field/FieldMount";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CommandBar } from "@/components/hud/CommandBar";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

/**
 * Two layers.
 *
 * The corpus renders behind, in WebGL, and is purely navigation and
 * atmosphere. Everything a person actually needs to read is real HTML above
 * it — so the page survives a machine with no WebGL, a visitor who prefers
 * reduced motion, and Ctrl-F.
 */
const Index = () => (
  <SmoothScroll>
    <div id="top" className="relative min-h-screen">
      <FieldMount />
      <SiteHeader />

      <main>
        <Hero />
        <CommandBar />
        <Work />
        <Projects />
        <About />
      </main>

      <Contact />
    </div>
  </SmoothScroll>
);

export default Index;
