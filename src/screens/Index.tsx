import { SiteHeader } from "@/components/SiteHeader";
import { FieldMount } from "@/components/field/FieldMount";
import { Cursor } from "@/components/cursor/Cursor";
import { EggLayer } from "@/components/eggs/EggLayer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

/**
 * Four layers: the field behind, the content above it, the egg captions over
 * that, and the cursor on top. Only the field and the cursor need a pointer;
 * the content reads identically without one.
 */
const Index = () => (
  <SmoothScroll>
    <div id="top" className="relative min-h-screen">
      <FieldMount />
      <SiteHeader />

      <main>
        <Hero />
        <Work />
        <Projects />
        <About />
      </main>

      <Contact />

      <EggLayer />
      <Cursor />
    </div>
  </SmoothScroll>
);

export default Index;
