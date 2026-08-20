"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { onEgg } from "@/lib/egg-bus";
import { pointer } from "@/lib/pointer";
import { getEgg } from "@/lib/easter-eggs";
import { hasHover } from "@/lib/motion";

/**
 * Prints the hovered hotspot's caption next to the cursor.
 *
 * Never interactive and never in the accessibility tree: the captions are a
 * reward for poking around, not information anyone needs. Everything the
 * captions joke about is already readable in the page itself.
 */
export function EggLayer() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [caption, setCaption] = useState<string | null>(null);
  const [pointerDevice, setPointerDevice] = useState(false);

  useEffect(() => setPointerDevice(hasHover()), []);

  useEffect(() => {
    return onEgg(({ id }) => {
      setCaption(id ? (getEgg(id)?.caption ?? null) : null);
    });
  }, []);

  // Follow the cursor on the same rAF as everything else.
  useEffect(() => {
    if (!pointerDevice) return;

    const node = boxRef.current;
    if (!node) return;

    const xTo = gsap.quickTo(node, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.35, ease: "power3" });

    let frame = 0;
    const tick = () => {
      xTo(pointer.x + 20);
      yTo(pointer.y + 22);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [pointerDevice]);

  useEffect(() => {
    const node = boxRef.current;
    if (!node) return;
    gsap.to(node, {
      autoAlpha: caption ? 1 : 0,
      duration: 0.22,
      ease: "power2.out",
    });
  }, [caption]);

  if (!pointerDevice) return null;

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 max-w-xs opacity-0"
    >
      {/* Always the inverse of the page, so it reads in either theme. */}
      <span className="inline-block bg-foreground px-2.5 py-1.5 font-mono text-xs leading-snug text-background">
        {caption}
      </span>
    </div>
  );
}
