/**
 * The hero framing maths.
 *
 * The camera rig and the name sampler both have to agree about the hero: the
 * rig puts the camera there, and the sampler sizes and places the letterforms
 * to suit what it sees from there. Deriving any of it from the live `viewport`
 * instead looks correct and isn't — the camera is still easing into position
 * on the first frames, so the name gets measured against a distance it is
 * about to leave.
 */

/** World units from the camera to the plane the name is drawn on. */
export const HERO_DISTANCE = 108;

/** The camera's height at the hero waypoint. */
export const HERO_CAMERA_Y = 4;

/** Vertical field of view. Must match the `<Canvas camera>` prop. */
export const HERO_FOV = 62;

/** Share of the visible width the name spans, leaving a margin at both ends. */
export const NAME_WIDTH_RATIO = 0.72;

/** Below this CSS width the hero is laid out for a phone. */
export const NARROW_WIDTH = 900;

/**
 * Visible extent in world units at the hero distance.
 *
 * Height depends only on the field of view; width brings in the aspect ratio.
 */
export function heroVisibleHeight(): number {
  return 2 * HERO_DISTANCE * Math.tan((HERO_FOV * Math.PI) / 360);
}

export function heroVisibleWidth(aspect: number): number {
  return heroVisibleHeight() * aspect;
}

/**
 * Where the name sits vertically, as a fraction of the viewport from the top.
 *
 * A phone gets it higher. The hero's copy wraps to far more lines on a narrow
 * screen, which pushes the rule it hangs from up the page — leave the name at
 * its desktop height and the two collide.
 */
export function nameScreenFraction(cssWidth: number): number {
  return cssWidth < NARROW_WIDTH ? 0.22 : 0.36;
}

/**
 * World-space Y that puts the name at that screen fraction.
 *
 * Only holds while the camera looks straight down its own axis. Aim it at the
 * name instead and the name lands dead centre by definition, which is exactly
 * where the hero's rule is.
 */
export function nameLift(cssWidth: number): number {
  const fraction = nameScreenFraction(cssWidth);
  return HERO_CAMERA_Y + (0.5 - fraction) * heroVisibleHeight();
}

/**
 * Spacing between sampled name points, in world units.
 *
 * Fixed spacing does not survive a change of screen: a phone renders the name
 * across a third of the world width at twice the pixel density, so points that
 * read as points on a desktop overlap into solid letterforms. Deriving the
 * spacing from the rendered point size keeps the same visual texture at any
 * size — this is the ratio of gap to dot, and it is what the eye actually
 * reads.
 */
export function nameSpacing(options: {
  pointSize: number;
  pixelRatio: number;
  cssWidth: number;
  aspect: number;
}): number {
  const { pointSize, pixelRatio, cssWidth, aspect } = options;

  // Must mirror the perspective sizing in the vertex shader.
  const pointPixels = pointSize * (140 / HERO_DISTANCE) * pixelRatio;
  const pixelsPerWorldUnit = (cssWidth * pixelRatio) / heroVisibleWidth(aspect);

  // Tuned by eye on desktop, then held constant everywhere else.
  const GAP_TO_DOT = 0.45;
  return (GAP_TO_DOT * pointPixels) / pixelsPerWorldUnit;
}
