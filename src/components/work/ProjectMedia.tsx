"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { WorkItem } from "@/lib/work";

export function ProjectMedia({
  item,
  sizes,
  play = true,
  priority = false,
}: {
  item: Pick<WorkItem, "title" | "cover" | "coverAlt" | "clip">;
  sizes: string;
  play?: boolean;
  priority?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (play && visible && !reduced.matches) {
        element.play().catch(() => undefined);
      } else {
        element.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, [play, item.clip]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-md bg-card">
      {item.clip ? (
        <video
          ref={video}
          src={item.clip}
          poster={item.cover ?? undefined}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${item.title} clip`}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <>
          {item.cover && (
            <Image
              src={item.cover}
              alt={item.coverAlt}
              fill
              sizes={sizes}
              priority={priority}
              draggable={false}
              className="object-cover object-top"
            />
          )}
          <span className="absolute bottom-2 left-2 rounded-sm bg-background px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-secondary">
            Clip coming
          </span>
        </>
      )}
    </div>
  );
}
