
/**
 * Scripted replays of the two flagship projects.
 *
 * These are recordings, not live calls. This page has no backend, and a
 * portfolio whose whole argument is "don't claim more than your evidence
 * supports" cannot quietly fake a live query. Every demo says so in its
 * first line.
 *
 * Scripts are plain data so the panel owns all the timing and the content
 * stays testable.
 */

export type Tone = "default" | "muted" | "accent" | "warn" | "error";

export type OutputLine =
  | { kind: "text"; text: string; tone?: Tone }
  | { kind: "blank" };

const text = (t: string, tone?: Tone): OutputLine => ({ kind: "text", text: t, tone });
const blank = (): OutputLine => ({ kind: "blank" });

export interface DemoStep {
  /** Wait this long after the previous step before printing. */
  delayMs: number;
  lines: OutputLine[];
}

export interface Demo {
  slug: string;
  title: string;
  steps: DemoStep[];
}

const DISCLAIMER = text(
  "replaying a recorded session · this page has no backend",
  "muted",
);

/** Renders a 0–1 score as a 20-cell meter. */
export function bar(score: number, width = 20): string {
  const filled = Math.round(Math.min(Math.max(score, 0), 1) * width);
  return "█".repeat(filled) + "░".repeat(width - filled);
}

const secCopilot: Demo = {
  slug: "sec-copilot",
  title: "SEC Document Copilot",
  steps: [
    { delayMs: 0, lines: [DISCLAIMER, blank()] },
    {
      delayMs: 400,
      lines: [text("? NVIDIA R&D spend, FY2023 vs FY2024", "accent")],
    },
    {
      delayMs: 750,
      lines: [
        text("· routing.......... deep_rag  (comparative · 2 periods)", "muted"),
      ],
    },
    {
      delayMs: 650,
      lines: [
        text("· searching........ pgvector 24 hits · tsvector 18 hits", "muted"),
      ],
    },
    { delayMs: 500, lines: [text("· fusing........... RRF → 12 passages", "muted")] },
    {
      delayMs: 550,
      lines: [
        text("· evidence......... registered 8 as citable  [ev:1 … ev:8]", "muted"),
      ],
    },
    { delayMs: 800, lines: [text("· generating....... structured response", "muted")] },
    {
      delayMs: 700,
      lines: [
        text("· validating....... 4 citations → 4 mapped · values match", "muted"),
      ],
    },
    { delayMs: 450, lines: [text("✓ answered in 2.9s", "accent"), blank()] },
    {
      delayMs: 350,
      lines: [
        text("NVIDIA R&D rose from $7.34B (FY2023) to $8.68B (FY2024), up 18.3%."),
        text("  [ev:3]  NVDA 10-K FY2024 · Item 8 · Statements of Income", "muted"),
        text("  [ev:7]  NVDA 10-K FY2023 · Item 8 · Statements of Income", "muted"),
      ],
    },
    {
      delayMs: 1600,
      lines: [blank(), text("now ask it something the filings can't support:", "muted")],
    },
    {
      delayMs: 700,
      lines: [text("? will NVIDIA stock go up next quarter", "accent")],
    },
    { delayMs: 750, lines: [text("· routing.......... deep_rag", "muted")] },
    {
      delayMs: 600,
      lines: [text("· searching........ 0 passages above threshold", "muted")],
    },
    {
      delayMs: 600,
      lines: [
        text("· grounding........ insufficient · 1 retry · still insufficient", "muted"),
      ],
    },
    { delayMs: 450, lines: [text("✗ no evidence", "error")] },
    {
      delayMs: 350,
      lines: [
        text("I can't answer that from the filings. They hold historical"),
        text("disclosures, not forward-looking price predictions."),
      ],
    },
    {
      delayMs: 900,
      lines: [
        blank(),
        text("That refusal is the feature, not a failure.", "muted"),
      ],
    },
  ],
};

const accessigo: Demo = {
  slug: "accessigo",
  title: "AccessiGo",
  steps: [
    { delayMs: 0, lines: [DISCLAIMER, blank()] },
    {
      delayMs: 400,
      lines: [text("· loading model.... entrance-cnn.onnx  14.1 MB", "muted")],
    },
    {
      delayMs: 650,
      lines: [text("· runtime.......... ONNX Runtime · session reused", "muted")],
    },
    { delayMs: 500, lines: [blank(), text("door 1   west_entrance.jpg", "accent")] },
    {
      delayMs: 450,
      lines: [text("· preprocess....... 2048×1536 → 256×256 · normalized", "muted")],
    },
    {
      delayMs: 700,
      lines: [
        text(`  0.94  ${bar(0.94)}  ACCESSIBLE`, "accent"),
        text("  scored in 1.4s", "muted"),
      ],
    },
    { delayMs: 1000, lines: [blank(), text("door 2   service_rear.jpg", "accent")] },
    {
      delayMs: 600,
      lines: [text(`  0.11  ${bar(0.11)}  NOT AN ENTRANCE`, "error")],
    },
    {
      delayMs: 1000,
      lines: [blank(), text("door 3   side_ramp_partial.jpg", "accent")],
    },
    {
      delayMs: 600,
      lines: [
        text(`  0.58  ${bar(0.58)}  UNCERTAIN`, "warn"),
        text("  → routed to human review", "warn"),
      ],
    },
    {
      delayMs: 900,
      lines: [
        blank(),
        text("The yellow band is deliberate. A model that is 58% sure", "muted"),
        text("should say so instead of picking.", "muted"),
      ],
    },
  ],
};

export const demos: Demo[] = [secCopilot, accessigo];

export function getDemo(slug: string): Demo | undefined {
  return demos.find((demo) => demo.slug === slug.trim().toLowerCase());
}

export const demoSlugs = demos.map((demo) => demo.slug);
