/**
 * Text to point positions.
 *
 * The hero name is not a mesh and not a texture. It is the same point buffer
 * the corpus uses, temporarily arranged into letterforms — which is why the
 * morph has no hand-off seam. Render the text once to an offscreen canvas,
 * read which pixels the glyphs covered, and hand those back as world targets.
 */

export interface SampleOptions {
  /**
   * Font family stack only — no size, no style.
   *
   * Size and style are composed here, because `ctx.font` takes a single CSS
   * shorthand and silently ignores an invalid one, falling back to
   * `10px sans-serif`. A family string that already contains a size produces
   * exactly that failure, and it fails quietly: you get a rendered name, just
   * a tiny illegible one blown up to fill the space.
   */
  fontFamily: string;
  /** Prepended to the shorthand. `italic`, `bold`, or both. */
  fontStyle?: string;
  /**
   * Distance between sampled points, in world units.
   *
   * Specified in world space rather than in source pixels because the same
   * pixel step produces wildly different densities depending on how wide the
   * name ends up: on a phone the letterforms span a third of the world width
   * they do on a desktop, and a fixed pixel step packs the identical point
   * count into that smaller area until the glyphs fill in solid.
   */
  spacing: number;
  /** Width the sampled result should span in world units. */
  worldWidth: number;
  /** Alpha above which a pixel counts as covered. */
  threshold?: number;
}

/**
 * Returns [x, y, z] triples centred on the origin, y up.
 *
 * Empty when there is no canvas — server rendering, or a browser that refuses
 * a 2D context. Callers fall back to the corpus positions, so the site still
 * works, it just doesn't spell anything on the way in.
 */
export function sampleText(text: string, options: SampleOptions): Float32Array {
  const { fontFamily, fontStyle = "", spacing, worldWidth, threshold = 128 } = options;

  if (typeof document === "undefined") return new Float32Array(0);

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return new Float32Array(0);

  const fontSize = 200;
  const shorthand = `${fontStyle} ${fontSize}px ${fontFamily}`.trim();

  // Measure at a fixed size first, then size the canvas to fit. Measuring
  // against a canvas that hasn't been sized yet gives the default 300×150 and
  // clips long names.
  ctx.font = shorthand;

  // An invalid shorthand is a no-op on `ctx.font`, leaving the default 10px
  // face in place and producing a name too small to read once it is scaled up
  // to fill the hero. Catch it here rather than shipping quiet garbage.
  if (!ctx.font.includes(`${fontSize}px`)) {
    throw new Error(`sampleText: canvas rejected the font shorthand "${shorthand}"`);
  }

  const metrics = ctx.measureText(text);
  const width = Math.ceil(metrics.width) + 40;
  const height = Math.ceil(fontSize * 1.5);

  canvas.width = width;
  canvas.height = height;

  // Resizing the canvas resets the context, so the font has to be set again.
  ctx.font = shorthand;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText(text, width / 2, height / 2);

  const { data } = ctx.getImageData(0, 0, width, height);
  const points: number[] = [];

  // Convert the world-space spacing into a source-pixel step now that the
  // canvas has been measured, so density stays constant at any rendered size.
  const step = Math.max(1, Math.round((spacing * width) / worldWidth));

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      // Alpha channel of the pixel at (x, y).
      if (data[(y * width + x) * 4 + 3] > threshold) {
        points.push(x, y);
      }
    }
  }

  const scale = worldWidth / width;
  const out = new Float32Array((points.length / 2) * 3);

  for (let i = 0, o = 0; i < points.length; i += 2) {
    out[o++] = (points[i] - width / 2) * scale;
    // Canvas y grows downward; world y grows up.
    out[o++] = (height / 2 - points[i + 1]) * scale;
    out[o++] = 0;
  }

  return out;
}

/**
 * Fisher-Yates over the triples, seeded so the assignment of points to glyph
 * pixels is stable. Without the shuffle the buffer fills the name left to
 * right, and the morph reads as a wipe instead of a dissolve.
 */
export function shuffleTriples(source: Float32Array, random: () => number): Float32Array {
  const count = Math.floor(source.length / 3);
  const out = new Float32Array(source);

  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    for (let k = 0; k < 3; k++) {
      const a = i * 3 + k;
      const b = j * 3 + k;
      const tmp = out[a];
      out[a] = out[b];
      out[b] = tmp;
    }
  }

  return out;
}
