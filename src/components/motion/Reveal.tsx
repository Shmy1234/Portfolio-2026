"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Fades a block up as it enters the viewport, once.
 *
 * An IntersectionObserver rather than a scroll library: the field already owns
 * every frame this page has to spare, and a reveal that costs nothing until it
 * fires is the right trade. Under reduced motion the content is simply there.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  /** Seconds. Stagger siblings by hand rather than by index maths. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        // Once shown, stop watching — nothing re-hides on the way back up.
        observer.disconnect();
      },
      // Fires a little before the block reaches the fold, so the motion has
      // finished by the time it is properly in view.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`${className} ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
