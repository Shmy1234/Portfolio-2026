"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/motion";
import { setScroll } from "@/lib/scroll";

/**
 * Smooth scrolling, and the single source of scroll progress.
 *
 * The camera rig reads `scroll.progress` every frame, so this has to publish
 * it whether or not Lenis is running. Under reduced motion Lenis is skipped
 * entirely and a plain listener keeps the field in sync — the page still
 * works, it just scrolls the way the operating system intended.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const limit = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    if (prefersReducedMotion()) {
      let last = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        setScroll(y, limit(), y - last);
        last = y;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      // Long and heavy. The camera is travelling a corridor, and a snappy
      // scroll makes that read as a jump cut rather than as flight.
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ({ scroll: y, velocity }: { scroll: number; velocity: number }) => {
      setScroll(y, limit(), velocity);
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Anchor links have to go through Lenis, or the browser's native jump
    // fights the smooth scroll and the camera lands somewhere else.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement)?.closest?.("a[href^='#']");
      const href = anchor?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -96 });
    };

    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
