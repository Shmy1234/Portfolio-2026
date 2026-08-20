/**
 * The corpus.
 *
 * Everything the page claims, flattened into chunks and given a position in a
 * 3D embedding space. The field renders it, the command bar searches it, and
 * both read the same array — so the cloud you fly through and the results you
 * get back cannot describe different portfolios.
 *
 * Positions are derived, never authored. A seeded hash of the chunk id drives
 * the scatter, which makes layout deterministic: the same corpus on the server
 * and the client, and the same sky on every reload.
 */

import type { Confidence } from "./confidence";
import {
  awards,
  earlierProjects,
  experiences,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

export type ChunkKind =
  | "identity"
  | "summary"
  | "contribution"
  | "metric"
  | "stack"
  | "award";

export interface Chunk {
  id: string;
  /** Cluster this chunk belongs to. Matches a `Cluster.id`. */
  cluster: string;
  kind: ChunkKind;
  /** The searchable, displayable text. */
  text: string;
  claim: Confidence;
  /** Lowercased tokens, precomputed once because retrieval runs on keystroke. */
  tokens: string[];
  position: [number, number, number];
}

export interface Cluster {
  id: string;
  label: string;
  sublabel: string;
  kind: "experience" | "project" | "meta";
  center: [number, number, number];
  radius: number;
}

/* ---------------------------------------------------------------- hashing */

/** FNV-1a. Small, fast, and good enough to decorrelate ids. */
export function hash(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Mulberry32. Deterministic PRNG so a chunk always lands in the same place. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* -------------------------------------------------------------- tokenizing */

const STOP = new Set([
  "the", "a", "an", "and", "or", "but", "of", "to", "in", "on", "at", "for",
  "with", "by", "from", "is", "was", "are", "were", "be", "been", "it", "its",
  "that", "this", "as", "not", "no", "so", "if", "then", "than", "into", "out",
  "up", "down", "over", "under", "one", "two", "every", "any", "all", "i",
]);

/** Lowercase, split on non-alphanumerics, drop stop words and single chars. */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

/* ----------------------------------------------------------- cluster layout */

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
/** How far off the Z axis the cluster centres orbit. */
const ORBIT = 34;
/** Depth between consecutive clusters. The camera flies down this corridor. */
const DEPTH_STEP = 62;

interface ClusterSeed {
  id: string;
  label: string;
  sublabel: string;
  kind: Cluster["kind"];
}

/**
 * Clusters spiral down the negative Z corridor rather than sitting on a plane,
 * so the camera travels *through* the corpus instead of past it.
 */
function layout(seeds: ClusterSeed[]): Cluster[] {
  return seeds.map((seed, i) => {
    const angle = i * GOLDEN_ANGLE;
    // The orbit widens slightly with depth so later clusters don't stack up
    // behind earlier ones from the camera's point of view.
    const orbit = ORBIT * (1 + i * 0.06);
    return {
      ...seed,
      center: [
        Math.cos(angle) * orbit,
        Math.sin(angle) * orbit * 0.55,
        -i * DEPTH_STEP,
      ] as [number, number, number],
      radius: 26,
    };
  });
}

/* -------------------------------------------------------------- collection */

interface RawChunk {
  id: string;
  cluster: string;
  kind: ChunkKind;
  text: string;
  claim: Confidence;
}

function collect(): { clusters: Cluster[]; raw: RawChunk[] } {
  const seeds: ClusterSeed[] = [
    { id: "identity", label: profile.name, sublabel: profile.seeking, kind: "meta" },
    ...experiences.map((e) => ({
      id: e.id,
      label: e.company,
      sublabel: e.period,
      kind: "experience" as const,
    })),
    ...projects.map((p) => ({
      id: p.id,
      label: p.title,
      sublabel: "Project",
      kind: "project" as const,
    })),
    { id: "toolkit", label: "Toolkit", sublabel: "Languages & systems", kind: "meta" },
    { id: "earlier", label: "Earlier", sublabel: "Games, mostly", kind: "meta" },
  ];

  const raw: RawChunk[] = [];
  const push = (c: RawChunk) => raw.push(c);

  // Identity.
  push({ id: "identity-tagline", cluster: "identity", kind: "identity", text: profile.tagline, claim: "verified" });
  push({ id: "identity-intro", cluster: "identity", kind: "identity", text: profile.intro, claim: "verified" });
  push({ id: "identity-degree", cluster: "identity", kind: "identity", text: `${profile.degree}, ${profile.university}, GPA ${profile.gpa}`, claim: "verified" });
  push({ id: "identity-location", cluster: "identity", kind: "identity", text: `${profile.location}. ${profile.citizenship}.`, claim: "verified" });
  awards.forEach((a, i) =>
    push({
      id: `award-${i}`,
      cluster: "identity",
      kind: "award",
      text: [a.title, a.issuer, a.detail].filter(Boolean).join(" — "),
      claim: "verified",
    }),
  );

  // Experience.
  for (const e of experiences) {
    push({ id: `${e.id}-role`, cluster: e.id, kind: "summary", text: `${e.role} at ${e.company}, ${e.period}. ${e.summary}`, claim: "verified" });
    push({ id: `${e.id}-problem`, cluster: e.id, kind: "summary", text: e.problem, claim: "verified" });
    e.contributions.forEach((c, i) =>
      push({ id: `${e.id}-c${i}`, cluster: e.id, kind: "contribution", text: c, claim: "verified" }),
    );
    e.metrics.forEach((m, i) =>
      push({ id: `${e.id}-m${i}`, cluster: e.id, kind: "metric", text: `${m.label}: ${m.value}`, claim: m.claim }),
    );
    e.stack.forEach((s, i) =>
      push({ id: `${e.id}-s${i}`, cluster: e.id, kind: "stack", text: s, claim: "verified" }),
    );
  }

  // Projects.
  for (const p of projects) {
    push({ id: `${p.id}-tagline`, cluster: p.id, kind: "summary", text: `${p.title}. ${p.tagline}`, claim: "verified" });
    push({ id: `${p.id}-problem`, cluster: p.id, kind: "summary", text: p.problem, claim: "verified" });
    push({ id: `${p.id}-result`, cluster: p.id, kind: "summary", text: p.result, claim: "verified" });
    p.build.forEach((b, i) =>
      push({ id: `${p.id}-b${i}`, cluster: p.id, kind: "contribution", text: b, claim: "verified" }),
    );
    p.metrics.forEach((m, i) =>
      push({ id: `${p.id}-m${i}`, cluster: p.id, kind: "metric", text: `${m.label}: ${m.value}`, claim: m.claim }),
    );
    p.stack.forEach((s, i) =>
      push({ id: `${p.id}-s${i}`, cluster: p.id, kind: "stack", text: s, claim: "verified" }),
    );
  }

  // Toolkit.
  for (const group of skills) {
    group.items.forEach((item, i) =>
      push({
        id: `skill-${group.category}-${i}`.replace(/\s+/g, "-"),
        cluster: "toolkit",
        kind: "stack",
        text: `${item} — ${group.category}`,
        claim: "verified",
      }),
    );
  }

  // Earlier work.
  for (const p of earlierProjects) {
    push({ id: `${p.id}-blurb`, cluster: "earlier", kind: "summary", text: `${p.title}. ${p.blurb}`, claim: "verified" });
    p.stack.forEach((s, i) =>
      push({ id: `${p.id}-s${i}`, cluster: "earlier", kind: "stack", text: s, claim: "verified" }),
    );
  }

  return { clusters: layout(seeds), raw };
}

/* ------------------------------------------------------------- positioning */

/**
 * Scatter inside the cluster sphere, biased outward so centres don't clot.
 * The cube root maps a uniform random onto a uniform *volume* distribution.
 */
function scatter(seed: string, center: readonly [number, number, number], radius: number) {
  const rand = seeded(hash(seed));
  const theta = rand() * Math.PI * 2;
  const phi = Math.acos(2 * rand() - 1);
  const r = radius * (0.35 + 0.65 * Math.cbrt(rand()));
  return [
    center[0] + r * Math.sin(phi) * Math.cos(theta),
    center[1] + r * Math.sin(phi) * Math.sin(theta),
    center[2] + r * Math.cos(phi),
  ] as [number, number, number];
}

let cache: { chunks: Chunk[]; clusters: Cluster[] } | null = null;

/** Built once and memoised — the derivation is pure, so recomputing is waste. */
export function buildCorpus(): { chunks: Chunk[]; clusters: Cluster[] } {
  if (cache) return cache;

  const { clusters, raw } = collect();
  const byId = new Map(clusters.map((c) => [c.id, c]));

  const chunks: Chunk[] = raw.map((r) => {
    const cluster = byId.get(r.cluster);
    if (!cluster) throw new Error(`chunk ${r.id} references unknown cluster ${r.cluster}`);
    return {
      ...r,
      tokens: tokenize(r.text),
      position: scatter(r.id, cluster.center, cluster.radius),
    };
  });

  cache = { chunks, clusters };
  return cache;
}

/**
 * How many rendered points a chunk is worth. Longer claims carry more mass,
 * so the cloud's density is a picture of where the substance actually is.
 */
export function pointsFor(chunk: Chunk): number {
  return Math.max(3, Math.min(34, Math.round(chunk.text.length / 7)));
}

/** Total depth of the corridor, used to place the camera curve's far end. */
export function corpusDepth(clusters: Cluster[]): number {
  return Math.min(...clusters.map((c) => c.center[2]));
}
