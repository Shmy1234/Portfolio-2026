"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { onEgg } from "@/lib/egg-bus";
import { pointer } from "@/lib/pointer";
import { getEgg } from "@/lib/easter-eggs";
import { hasHover } from "@/lib/motion";

interface Shown {
  caption: string;
  /** Present when the reveal came from keyboard focus. */
  anchor?: { x: number; y: number };
}

/**
 * Prints the hovered hotspot's caption beside the cursor.
 *
 * Never interactive and never in the accessibility tree: the captions are a
 * reward for poking around, not information anyone needs. Everything they
 * joke about is already readable in the page itself.
 */
export function EggLayer() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<Shown | null>(null);
  const [pointerDevice, setPointerDevice] = useState(false);

  // Kept separately from `shown` so the box still has text to display while
  // it fades out; clearing both at once made the fade a no-op.
  const [visible, setVisible] = useState<Shown | null>(null);

  useEffect(() => setPointerDevice(hasHover()), []);

  useEffect(() => {
    return onEgg(({ id, rect }) => {
      if (!id) return setShown(null);
      const egg = getEgg(id);
      if (!egg) return setShown(null);
      setShown({
        caption: egg.caption,
        anchor: rect
          ? { x: rect.left, y: rect.bottom + 10 }
          : undefined,
      });
    });
  }, []);

  useEffect(() => {
    if (shown) setVisible(shown);
  }, [shown]);

  // Follow the cursor, unless a focus reveal pinned us to an element.
  useEffect(() => {
    if (!pointerDevice) return;
    const node = boxRef.current;
    if (!node) return;

    const xTo = gsap.quickTo(node, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.35, ease: "power3" });

    let frame = requestAnimationFrame(function tick() {
      const anchor = shown?.anchor;
      if (anchor) {
        xTo(anchor.x);
        yTo(anchor.y);
      } else if (pointer.active) {
        xTo(pointer.x + 20);
        yTo(pointer.y + 22);
      }
      frame = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(frame);
  }, [pointerDevice, shown]);

  useEffect(() => {
    const node = boxRef.current;
    if (!node) return;

    gsap.to(node, {
      autoAlpha: shown ? 1 : 0,
      duration: 0.22,
      ease: "power2.out",
      // Hold the text until the fade finishes, then drop it.
      onComplete: () => {
        if (!shown) setVisible(null);
      },
    });
  }, [shown]);

  if (!pointerDevice) return null;

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 max-w-xs opacity-0"
    >
      {/* Always the inverse of the page, so it reads in either theme. */}
      <span className="inline-block bg-foreground px-2.5 py-1.5 font-mono text-xs leading-snug text-background">
        {visible?.caption}
      </span>
    </div>
  );
}
