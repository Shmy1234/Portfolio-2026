/**
 * Scroll progress, read once per frame by the camera rig.
 *
 * Lenis owns the actual scrolling; this only records where it got to. Kept
 * separate from the Lenis instance so the field can read progress without
 * holding a reference to the smooth-scroll library, and so tests can drive it
 * directly.
 */

export const scroll = {
  /** 0 at the top of the document, 1 at the bottom. */
  progress: 0,
  /** Current scroll offset in pixels. */
  y: 0,
  /** Signed pixels per frame. Feeds the field's drift, so it has direction. */
  velocity: 0,
};

/**
 * Progress through the first viewport, which is what the hero morph runs on.
 * Clamped, because the morph must finish and stay finished.
 */
export function heroProgress(y: number, viewportHeight: number): number {
  if (viewportHeight <= 0) return 0;
  // The name holds for the first tenth, then dissolves over the next 70%.
  const raw = (y / viewportHeight - 0.1) / 0.7;
  return Math.min(1, Math.max(0, raw));
}

/** Smoothstep. Used to ease the morph so it doesn't start and stop abruptly. */
export function smoothstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

export function setScroll(y: number, limit: number, velocity: number) {
  scroll.y = y;
  scroll.progress = limit > 0 ? Math.min(1, Math.max(0, y / limit)) : 0;
  scroll.velocity = velocity;
}
