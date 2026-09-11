import { Palette } from "lucide-react";
import { PaintCanvas } from "./PaintCanvas";

/** Stationary wrapper only. No motion, key, remount or drawing-engine changes. */
export function CreativeLabSection() {
  return (
    <section id="notebook" aria-labelledby="notebook-heading" tabIndex={-1} className="py-12 scroll-mt-nav relative" data-notebook-plane>
      <div className="container mx-auto px-4">
        <div className="painted-card oil-frame p-4 flex flex-col min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Palette className="w-5 h-5 text-paint-sienna" aria-hidden="true" />
            <h2 id="notebook-heading" className="font-heading text-2xl font-semibold text-primary">Creative Lab</h2>
            <p className="font-body text-sm text-muted-foreground">Your notebook. Draw, drop in an image, save what you make.</p>
          </div>
          <div className="min-w-0">
            <PaintCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
