/**
 * Motion preferences and capability checks.
 *
 * All of these are read at mount rather than during render, because they
 * touch `window` and would break server rendering otherwise.
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True on devices with a real pointer. Touch gets no cursor and no hover. */
export function hasHover(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Cheap WebGL probe. The field mounts only if this passes, so a machine
 * without WebGL gets a flat ink page instead of a broken canvas.
 */
export function supportsWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
    );
  } catch {
    return false;
  }
}
