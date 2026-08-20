"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Display headline whose lines rise into place on scroll.
 *
 * SplitText used to be a paid Club GreenSock plugin; Webflow made the whole
 * GSAP toolset free in May 2025, so it ships in the public package now.
 *
 * The text is real text in the DOM before and after the split, so screen
 * readers and crawlers are unaffected.
 */
export function SplitHeading({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node || prefersReducedMotion()) return;

      const split = new SplitText(node, {
        type: "lines",
        linesClass: "split-line",
      });

      gsap.from(split.lines, {
        yPercent: 110,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: { trigger: node, start: "top 85%", once: true },
      });

      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <h1 ref={ref} className={className}>
      {children}
    </h1>
  );
}
