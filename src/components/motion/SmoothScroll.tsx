"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis driven by the GSAP ticker rather than its own rAF.
 *
 * Two independent animation loops drift apart, which shows up as
 * ScrollTrigger firing a frame late. `autoRaf: false` plus `gsap.ticker.add`
 * is the documented pairing and keeps everything on one clock.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    // Captured now: by cleanup time the ref may point somewhere else.
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;

    const update = (time: number) => lenis.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    // Web fonts swap in after first paint and reflow the page. Trigger
    // positions computed before that are wrong, sometimes by hundreds of
    // pixels, which shows up as reveals firing late or not at all.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(update);
      lenis.off("scroll", onScroll);
    };
  }, []);

  // Reduced motion gets ordinary native scrolling, not a slower smooth one.
  if (typeof window !== "undefined" && prefersReducedMotion()) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{ autoRaf: false, duration: 1.1, smoothWheel: true }}
      ref={lenisRef}
    >
      {children}
    </ReactLenis>
  );
}
