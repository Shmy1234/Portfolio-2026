"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { pointer, startPointerTracking } from "@/lib/pointer";
import { hasHover } from "@/lib/motion";

const INTERACTIVE = "a, button, [data-magnetic], input, summary";

/**
 * A ring that trails the pointer and swells over anything clickable.
 *
 * The native cursor stays visible. Hiding it is a common flourish and a
 * common accessibility failure — if this ring ever fails to render, you
 * should still be able to see where you are pointing.
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => setEnabled(hasHover()), []);

  useEffect(() => {
    if (!enabled) return;
    return startPointerTracking();
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const node = ringRef.current;
    if (!node) return;

    const xTo = gsap.quickTo(node, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.5, ease: "power3" });

    // Parked at 0,0 until the pointer moves, otherwise the ring renders in
    // the top-left corner on load.
    let revealed = false;
    gsap.set(node, { autoAlpha: 0 });

    let frame = requestAnimationFrame(function tick() {
      if (pointer.active) {
        if (!revealed) {
          revealed = true;
          gsap.set(node, { x: pointer.x, y: pointer.y });
          gsap.to(node, { autoAlpha: 1, duration: 0.3 });
        }
        xTo(pointer.x);
        yTo(pointer.y);
      }
      frame = requestAnimationFrame(tick);
    });

    const grow = () => gsap.to(node, { scale: 2.4, duration: 0.3 });
    const shrink = () => gsap.to(node, { scale: 1, duration: 0.3 });

    const over = (event: Event) => {
      if ((event.target as Element)?.closest?.(INTERACTIVE)) grow();
    };
    const out = (event: Event) => {
      if ((event.target as Element)?.closest?.(INTERACTIVE)) shrink();
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 -ml-3 -mt-3 h-6 w-6 rounded-full border border-ink-line mix-blend-difference"
    />
  );
}
