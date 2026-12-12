"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import type { WorkItem } from "@/lib/work";
import { ProjectMedia } from "@/components/work/ProjectMedia";

const SPACING = 40;
const DRAG_PER_STATION = 200;
const ORBIT_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function wrap(value: number, count: number) {
  const half = count / 2;
  return ((((value + half) % count) + count) % count) - half;
}

function mod(value: number, count: number) {
  return ((value % count) + count) % count;
}

function placement(offset: number) {
  const theta = ((90 - offset * SPACING) * Math.PI) / 180;
  const depth = Math.sin(theta);
  const near = Math.pow((depth + 1) / 2, 4);
  const distance = Math.abs(offset);
  const fade = distance <= 2.5 ? 1 : Math.max(0, 1 - (distance - 2.5));
  return {
    c: Math.cos(theta),
    d: depth,
    s: 0.38 + 0.62 * near,
    turn: -Math.cos(theta) * 34,
    opacity: (0.4 + 0.6 * ((depth + 1) / 2)) * fade,
    z: depth >= 0 ? 110 + Math.round(depth * 100) : 10 + Math.round((depth + 1) * 30),
    visible: fade > 0.02,
  };
}

function tileStyle(offset: number): CSSProperties {
  const p = placement(offset);
  return {
    ["--c" as string]: p.c.toFixed(4),
    ["--d" as string]: p.d.toFixed(4),
    ["--s" as string]: p.s.toFixed(4),
    ["--turn" as string]: p.turn.toFixed(2),
    opacity: Number(p.opacity.toFixed(3)),
    zIndex: p.z,
    visibility: p.visible ? "visible" : "hidden",
  };
}

function applyTile(element: HTMLElement, offset: number) {
  const p = placement(offset);
  element.style.setProperty("--c", p.c.toFixed(4));
  element.style.setProperty("--d", p.d.toFixed(4));
  element.style.setProperty("--s", p.s.toFixed(4));
  element.style.setProperty("--turn", p.turn.toFixed(2));
  element.style.opacity = p.opacity.toFixed(3);
  element.style.zIndex = String(p.z);
  element.style.visibility = p.visible ? "visible" : "hidden";
}

const pad = (value: number) => String(value).padStart(2, "0");

export function OrbitWork({
  items,
  identity,
  backArt,
  frontArt,
  stars,
}: {
  items: WorkItem[];
  identity: ReactNode;
  backArt: ReactNode;
  frontArt: ReactNode;
  stars: ReactNode;
}) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [announce, setAnnounce] = useState("");
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLLIElement | null)[]>([]);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const display = useRef(0);
  const target = useRef(0);
  const frame = useRef(0);
  const last = useRef(0);
  const idle = useRef<number | undefined>(undefined);
  const drag = useRef<{ id: number; x: number; start: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const activeRef = useRef(0);

  const render = useCallback(() => {
    tiles.current.forEach((tile, index) => {
      if (tile) applyTile(tile, wrap(index - display.current, count));
    });
  }, [count]);

  const tick = useCallback(
    (time: number) => {
      const dt = last.current ? Math.min(0.05, (time - last.current) / 1000) : 1 / 60;
      last.current = time;
      const delta = wrap(target.current - display.current, count);
      if (Math.abs(delta) < 0.0008) {
        display.current = target.current;
        render();
        frame.current = 0;
        last.current = 0;
        return;
      }
      display.current += delta * (1 - Math.exp(-dt / 0.12));
      render();
      frame.current = requestAnimationFrame(tick);
    },
    [count, render],
  );

  const setTarget = useCallback(
    (value: number, settled: boolean) => {
      target.current = value;
      const index = mod(Math.round(value), count);
      activeRef.current = index;
      setActive(index);
      if (!frame.current) frame.current = requestAnimationFrame(tick);
      window.clearTimeout(idle.current);
      if (!settled) {
        idle.current = window.setTimeout(() => setTarget(Math.round(target.current), true), 140);
      }
    },
    [count, tick],
  );

  const geometry = useCallback(() => {
    const trackEl = track.current;
    const stageEl = stage.current;
    if (!trackEl || !stageEl) return null;
    const trackRect = trackEl.getBoundingClientRect();
    const stageRect = stageEl.getBoundingClientRect();
    const range = trackRect.height - stageRect.height;
    const pinnedTop = parseFloat(getComputedStyle(stageEl).top) || 0;
    return { trackRect, stageRect, range, pinnedTop };
  }, []);

  const progress = useCallback(() => {
    const g = geometry();
    if (!g || g.range <= 0) return 0;
    const ratio = Math.min(1, Math.max(0, (g.stageRect.top - g.trackRect.top) / g.range));
    return ratio * (count - 1);
  }, [count, geometry]);

  const scrollToProgress = useCallback(
    (value: number) => {
      const g = geometry();
      if (!g || g.range <= 0) return;
      const clamped = Math.min(count - 1, Math.max(0, value));
      const top = window.scrollY + g.trackRect.top - g.pinnedTop + (clamped / (count - 1)) * g.range;
      window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
    },
    [count, geometry],
  );

  const goTo = useCallback(
    (index: number, focus = false) => {
      const next = mod(index, count);
      scrollToProgress(next);
      setTarget(next, true);
      setAnnounce(`Project ${next + 1} of ${count}: ${items[next].title}`);
      if (focus) links.current[next]?.focus({ preventScroll: true });
    },
    [count, items, scrollToProgress, setTarget],
  );

  useEffect(() => {
    const media = window.matchMedia(ORBIT_QUERY);
    const stageEl = stage.current;
    const onScroll = () => {
      if (!media.matches || drag.current?.moved) return;
      const value = progress();
      if (Math.abs(value - target.current) > 0.0005) setTarget(value, false);
    };
    const onMedia = () => {
      if (media.matches) onScroll();
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (!media.matches || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (document.activeElement && document.activeElement !== document.body) return;
      const rect = track.current?.getBoundingClientRect();
      if (!rect || rect.top > window.innerHeight / 2 || rect.bottom < window.innerHeight / 2) return;
      event.preventDefault();
      goTo(activeRef.current + (event.key === "ArrowRight" ? 1 : -1));
    };
    const observer = new IntersectionObserver(([entry]) => {
      stageEl?.classList.toggle("horizon-paused", !entry.isIntersecting);
    });
    if (stageEl) observer.observe(stageEl);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onMedia);
    onMedia();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMedia);
      observer.disconnect();
      cancelAnimationFrame(frame.current);
      window.clearTimeout(idle.current);
    };
  }, [goTo, progress, setTarget]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const fromTile = links.current.includes(event.target as HTMLAnchorElement);
    const steps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (event.key in steps) {
      event.preventDefault();
      goTo(activeRef.current + steps[event.key], fromTile);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      goTo(event.key === "Home" ? 0 : count - 1, fromTile);
    }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, start: progress(), moved: false };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(dx) < 6) return;
      state.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    const value = Math.min(count - 1, Math.max(0, state.start - dx / DRAG_PER_STATION));
    scrollToProgress(value);
    setTarget(value, false);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (state.moved) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      setDragging(false);
      const settled = Math.round(target.current);
      scrollToProgress(settled);
      setTarget(settled, true);
      setAnnounce(`Project ${settled + 1} of ${count}: ${items[settled].title}`);
    }
  };

  const current = items[active];

  return (
    <div
      ref={track}
      className="orbit-track"
      style={{ ["--orbit-steps" as string]: count - 1 }}
      onKeyDown={onKeyDown}
    >
      <div ref={stage} className="orbit-stage relative">
        <div className="orbit-only absolute inset-0" aria-hidden="true">
          {stars}
        </div>

        <div
          className="orbit-only orbit-field absolute inset-0 z-0 select-none"
          data-dragging={dragging}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(event) => {
            if (suppressClick.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          <div className="orbit-horizon" style={{ zIndex: 50 }}>
            {backArt}
          </div>
          <div className="orbit-horizon" style={{ zIndex: 100 }}>
            {frontArt}
          </div>
          <ul aria-label="Projects in orbit">
            {items.map((item, index) => (
              <li
                key={item.id}
                ref={(element) => {
                  tiles.current[index] = element;
                }}
                className="orbit-tile"
                style={tileStyle(wrap(index, count))}
              >
                <a
                  ref={(element) => {
                    links.current[index] = element;
                  }}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  tabIndex={index === active ? 0 : -1}
                  aria-label={`${item.title}, ${item.live ? "live site" : "source on GitHub"}, opens in a new tab`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={(event) => {
                    if (index !== activeRef.current) {
                      event.preventDefault();
                      goTo(index, true);
                    }
                  }}
                  className={`block h-full w-full rounded-md outline-offset-4 transition-[box-shadow] duration-150 ${
                    index === active
                      ? "cursor-pointer shadow-[0_0_0_1px_hsl(var(--border))] hover:shadow-[0_0_0_1px_hsl(var(--accent))]"
                      : "cursor-pointer"
                  }`}
                >
                  <ProjectMedia
                    item={item}
                    sizes="(min-width: 1024px) 480px, 100vw"
                    play={index === active}
                    priority={index < 2 || index === count - 1}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="orbit-only orbit-scrim pointer-events-none absolute inset-y-0 left-0 z-[5]" aria-hidden="true" />

        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between gap-10 px-5 pb-10 pt-12 sm:px-8 lg:w-[26rem] lg:gap-6 lg:px-0 lg:pb-6 lg:pl-[clamp(2rem,4vw,3.5rem)] lg:pt-[clamp(1.25rem,4vh,3rem)] xl:w-[27.5rem]">
          <div className="pointer-events-auto">{identity}</div>

          <div className="orbit-only pointer-events-auto">
            <div key={current.id} className="readout-swap">
              <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-secondary">
                <span className="text-foreground">{pad(active + 1)}</span> / {pad(count)}
                <span className="mx-2 text-border">|</span>
                {current.area}
              </p>
              <h3 className="mt-2 font-heading text-[2.25rem] leading-none text-foreground">{current.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground">{current.tagline}</p>
              <dl className="mt-4 grid grid-cols-[4.5rem_1fr] gap-y-1 font-mono text-[12px] text-secondary">
                <dt>Stack</dt>
                <dd className="text-foreground">{current.stack.join(", ")}</dd>
                <dt>Status</dt>
                <dd className="text-foreground">{current.status}</dd>
              </dl>
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-[15px] font-medium text-accent-foreground hover:bg-foreground"
              >
                {current.live ? "Visit live site" : "View source on GitHub"}
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <ol className="mt-5 flex items-end gap-[3px]" aria-label="Choose a project">
              {items.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    tabIndex={index === active ? 0 : -1}
                    aria-label={item.title}
                    aria-current={index === active ? "true" : undefined}
                    onClick={() => goTo(index)}
                    className="group grid h-8 w-[18px] place-items-end justify-center"
                  >
                    <span
                      className={`block w-[2px] transition-[height,background-color] duration-150 ${
                        index === active ? "h-6 bg-accent" : "h-3 bg-secondary group-hover:bg-foreground"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-2 font-mono text-[12px] text-secondary">
              Scroll or drag to turn. Arrow keys step one project.
            </p>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
      </div>
    </div>
  );
}
