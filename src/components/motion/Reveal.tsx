"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Fades and lifts its children as they enter the viewport.
 *
 * Under reduced motion the element is simply visible from the start — the
 * content is never conditional on the animation having run.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  immediate = false,
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  /** Animate on mount instead of on scroll, for content above the fold. */
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(ref.current, {
        opacity: 0,
        y: 28,
        duration: 0.9,
        delay,
        ease: "power3.out",
        // Above-the-fold content would otherwise sit invisible waiting for a
        // scroll trigger that never fires.
        scrollTrigger: immediate
          ? undefined
          : { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref, dependencies: [immediate, delay] },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
