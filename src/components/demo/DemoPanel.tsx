"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { getDemo, type OutputLine } from "@/lib/demos";
import { prefersReducedMotion } from "@/lib/motion";

const toneClass: Record<string, string> = {
  default: "text-paper",
  muted: "text-paper/40",
  accent: "text-paper",
  warn: "text-paper/70",
  error: "text-paper/70",
};

/**
 * Plays a project's recorded run inline, inside the case study.
 *
 * Starts when it scrolls into view, once, and can be replayed by hand.
 * Under reduced motion the whole transcript appears at once: the content is
 * the point, the pacing is decoration.
 *
 * The full transcript is always laid out and lines only fade in, so the
 * panel's height never changes. Growing it mid-play would shift every
 * ScrollTrigger below it and fire those reveals against stale positions.
 */
export function DemoPanel({ slug }: { slug: string }) {
  const demo = getDemo(slug);
  const [revealed, setRevealed] = useState(0);
  const [done, setDone] = useState(false);
  const timers = useRef<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const allLines = useMemo(
    () => demo?.steps.flatMap((step) => step.lines) ?? [],
    [demo],
  );

  const play = useCallback(() => {
    if (!demo) return;
    clearTimers();
    setDone(false);

    if (prefersReducedMotion()) {
      setRevealed(allLines.length);
      setDone(true);
      return;
    }

    setRevealed(0);
    let elapsed = 0;
    let count = 0;

    for (const step of demo.steps) {
      elapsed += step.delayMs;
      count += step.lines.length;
      const upTo = count;
      timers.current.push(
        window.setTimeout(() => setRevealed(upTo), elapsed),
      );
    }

    timers.current.push(window.setTimeout(() => setDone(true), elapsed + 100));
  }, [allLines.length, clearTimers, demo]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          play();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [play]);

  if (!demo) return null;

  return (
    <div ref={containerRef} className="border border-ink-line bg-ink">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/40">
          {demo.title} · recorded run
        </span>
        <button
          type="button"
          onClick={play}
          className="flex items-center gap-1.5 font-mono text-[0.7rem] text-paper/50 transition-colors hover:text-paper"
        >
          <RotateCcw className="h-3 w-3" />
          replay
        </button>
      </div>

      <div className="px-4 py-4 font-mono text-[0.78rem] leading-relaxed sm:text-[0.8rem]">
        {allLines.map((line, index) =>
          line.kind === "blank" ? (
            <div key={index} className="h-3" />
          ) : (
            <div
              key={index}
              className={`whitespace-pre-wrap transition-opacity duration-200 ${
                index < revealed ? "opacity-100" : "opacity-0"
              } ${toneClass[line.tone ?? "default"]}`}
            >
              {line.text || " "}
            </div>
          ),
        )}
        {/* Always rendered, only hidden: unmounting it shrank the panel and
            shifted every ScrollTrigger below. */}
        <span
          className={`inline-block h-[1.05em] w-[0.5em] translate-y-[0.15em] bg-paper/70 [animation:blink_1.1s_steps(1)_infinite] ${
            done ? "invisible" : ""
          }`}
        />
      </div>
    </div>
  );
}
