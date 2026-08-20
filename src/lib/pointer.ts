/**
 * One pointer source for the whole page.
 *
 * The field shader, the cursor ring and the easter-egg layer all need the
 * same coordinates every frame. Four independent `pointermove` listeners
 * would mean four reads of the same value and four chances to disagree, so
 * everything reads from here instead.
 *
 * Values are written on the raw event and read inside rAF by consumers; no
 * React state is involved, because re-rendering on pointer move would be
 * catastrophic.
 */

export interface PointerState {
  /** Viewport pixels, origin top-left. */
  x: number;
  y: number;
  /** World units for the orthographic field: origin centre, y up. */
  wx: number;
  wy: number;
  /** 0 at rest, rises while a hotspot is hovered. Drives the background flare. */
  flare: number;
  /** False until the first real move, so nothing lights up at 0,0 on load. */
  active: boolean;
}

export const pointer: PointerState = {
  x: 0,
  y: 0,
  wx: 0,
  wy: 0,
  flare: 0,
  active: false,
};

/**
 * Viewport pixels to centre-origin world units, y flipped to point up.
 * Pure so it can be tested without a DOM.
 */
export function toWorld(
  x: number,
  y: number,
  width: number,
  height: number,
): { wx: number; wy: number } {
  return { wx: x - width / 2, wy: height / 2 - y };
}

let subscribers = 0;
let detach: (() => void) | null = null;

/**
 * Reference counted, because both the cursor and the field start tracking.
 * A plain boolean guard hands the second caller a no-op cleanup and lets the
 * first caller's unmount kill tracking for everyone.
 */
export function startPointerTracking(): () => void {
  if (typeof window === "undefined") return () => {};

  subscribers += 1;

  if (!detach) {
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const { wx, wy } = toWorld(
        event.clientX,
        event.clientY,
        window.innerWidth,
        window.innerHeight,
      );
      pointer.wx = wx;
      pointer.wy = wy;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    detach = () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    subscribers -= 1;
    if (subscribers <= 0) {
      subscribers = 0;
      detach?.();
      detach = null;
      pointer.active = false;
    }
  };
}

/** Hotspots call this on hover so the background flares under the caption. */
export function setFlare(value: number) {
  pointer.flare = value;
}
