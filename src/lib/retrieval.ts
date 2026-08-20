/**
 * Retrieval over the corpus.
 *
 * This is keyword matching. It is labelled as keyword matching everywhere it
 * surfaces in the UI, and it is not dressed up as a vector search, because a
 * site whose whole argument is "don't claim more than your evidence supports"
 * does not get to fake an embedding.
 *
 * What it does borrow from the real system is the shape: two rankings fused by
 * Reciprocal Rank Fusion, and a floor below which the honest answer is that
 * there is no evidence.
 */

import type { Chunk, Cluster } from "./corpus";
import { tokenize } from "./corpus";

export interface Scored {
  chunk: Chunk;
  score: number;
}

export type Outcome =
  | { kind: "results"; query: string; hits: Scored[]; clusters: string[] }
  | { kind: "no-evidence"; query: string; reason: string }
  | { kind: "empty" };

/** RRF's smoothing constant. 60 is the value the original paper settles on. */
const RRF_K = 60;

/**
 * Below this, the best hit is a coincidence rather than an answer. Tuned so a
 * single incidental token overlap cannot carry a result on its own.
 */
export const EVIDENCE_FLOOR = 0.018;

/**
 * The fraction of a query's meaningful tokens that must exist somewhere in the
 * corpus before an answer is allowed.
 *
 * This is the gate that matters, and it is the one a naive implementation
 * misses. "kubernetes service mesh istio" scores respectably on its best chunk
 * purely because the corpus says "service" a lot — but three of its four terms
 * are absent, so answering would mean dressing up one incidental word as
 * knowledge of a subject. Asking whether the *question* is covered, rather than
 * whether some chunk scored well, is the difference between retrieval and
 * wishful matching.
 */
export const COVERAGE_FLOOR = 0.5;

/** How many results a query is allowed to return. */
export const TOP_K = 8;

/* -------------------------------------------------------------------- idf */

/**
 * Inverse document frequency across the corpus. Without it "the" and
 * "PostgreSQL" would count the same, and every query would retrieve the
 * chunks that simply have the most words.
 */
export function buildIdf(chunks: readonly Chunk[]): Map<string, number> {
  const df = new Map<string, number>();
  for (const chunk of chunks) {
    for (const token of new Set(chunk.tokens)) {
      df.set(token, (df.get(token) ?? 0) + 1);
    }
  }
  const n = chunks.length;
  const idf = new Map<string, number>();
  for (const [token, count] of df) {
    idf.set(token, Math.log(1 + n / count));
  }
  return idf;
}

/* ------------------------------------------------------------- vocabulary */

/**
 * Every token the corpus knows. Built once, because coverage is checked on
 * every keystroke and rebuilding this per query would be the slow path.
 */
export function buildVocab(chunks: readonly Chunk[]): Set<string> {
  const vocab = new Set<string>();
  for (const chunk of chunks) for (const token of chunk.tokens) vocab.add(token);
  return vocab;
}

/**
 * Shortest prefix that may stand in for a whole-word match.
 *
 * Without a floor, any two-letter fragment matches any query word starting
 * with those letters: a chunk containing "re-tested" tokenizes to "re", which
 * then answers a search for "reciprocal" and drags an unrelated passage into
 * the results. Four characters is long enough that "postgres"/"postgresql"
 * and "test"/"testing" still pair up, and short enough that nothing useful is
 * lost.
 */
const MIN_PREFIX = 4;

/** True when one string is a prefix of the other and long enough to mean it. */
export function prefixMatches(a: string, b: string): boolean {
  const shorter = a.length <= b.length ? a : b;
  const longer = a.length <= b.length ? b : a;
  if (shorter.length < MIN_PREFIX) return false;
  return longer.startsWith(shorter);
}

/** True when the corpus contains this token, or something it prefixes. */
function isKnown(token: string, vocab: Set<string>): boolean {
  if (vocab.has(token)) return true;
  for (const known of vocab) {
    if (prefixMatches(known, token)) return true;
  }
  return false;
}

/** The share of a query's tokens the corpus can actually speak to. */
export function coverage(queryTokens: readonly string[], vocab: Set<string>): number {
  if (queryTokens.length === 0) return 0;
  const known = queryTokens.filter((t) => isKnown(t, vocab)).length;
  return known / queryTokens.length;
}

/* ----------------------------------------------------------------- ranking */

function overlapScore(
  queryTokens: readonly string[],
  target: readonly string[],
  idf: Map<string, number>,
): number {
  if (queryTokens.length === 0 || target.length === 0) return 0;
  const set = new Set(target);

  let matched = 0;
  for (const q of queryTokens) {
    if (set.has(q)) {
      matched += idf.get(q) ?? 1;
      continue;
    }
    // Prefix match, so "postgres" finds "postgresql" and "test" finds
    // "testing". Discounted, because a partial match is weaker evidence.
    const partial = target.find((t) => prefixMatches(t, q));
    if (partial) matched += (idf.get(partial) ?? 1) * 0.45;
  }

  // Normalised by query length so a long query isn't automatically a better
  // match, and dampened by target length so verbose chunks don't dominate.
  return matched / (queryTokens.length * Math.log(2 + target.length));
}

function rank(
  queryTokens: readonly string[],
  chunks: readonly Chunk[],
  idf: Map<string, number>,
  project: (chunk: Chunk) => readonly string[],
): Scored[] {
  return chunks
    .map((chunk) => ({ chunk, score: overlapScore(queryTokens, project(chunk), idf) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
}

/**
 * Reciprocal Rank Fusion. Two rankings disagree about what matters — the body
 * text favours detail, the cluster label favours the right company — and RRF
 * merges them without needing their scores to be on the same scale.
 */
export function fuse(rankings: readonly Scored[][]): Scored[] {
  const fused = new Map<string, { chunk: Chunk; score: number }>();

  for (const ranking of rankings) {
    ranking.forEach((entry, index) => {
      const contribution = 1 / (RRF_K + index + 1);
      const existing = fused.get(entry.chunk.id);
      if (existing) existing.score += contribution;
      else fused.set(entry.chunk.id, { chunk: entry.chunk, score: contribution });
    });
  }

  return [...fused.values()].sort((a, b) => b.score - a.score);
}

/* ----------------------------------------------------------------- search */

export interface SearchDeps {
  chunks: readonly Chunk[];
  clusters: readonly Cluster[];
  idf: Map<string, number>;
  vocab: Set<string>;
}

/** Assembles everything `search` needs. Call once, reuse for every query. */
export function prepare(chunks: readonly Chunk[], clusters: readonly Cluster[]): SearchDeps {
  return { chunks, clusters, idf: buildIdf(chunks), vocab: buildVocab(chunks) };
}

/**
 * Runs a query and returns either supported results or an explicit refusal.
 * There is no third branch: it never returns a weak guess with a hedge on it.
 */
export function search(query: string, deps: SearchDeps): Outcome {
  const trimmed = query.trim();
  if (!trimmed) return { kind: "empty" };

  const queryTokens = tokenize(trimmed);
  if (queryTokens.length === 0) {
    return {
      kind: "no-evidence",
      query: trimmed,
      reason: "That query is all stop words. Nothing to match against.",
    };
  }

  // Coverage first. This runs before any ranking because no amount of scoring
  // can rescue a question the corpus mostly doesn't contain.
  const covered = coverage(queryTokens, deps.vocab);
  if (covered < COVERAGE_FLOOR) {
    const missing = queryTokens.filter((t) => !isKnown(t, deps.vocab));
    return {
      kind: "no-evidence",
      query: trimmed,
      reason:
        missing.length === queryTokens.length
          ? "Nothing in the corpus covers that. Rather than guess, this returns nothing."
          : `The corpus has nothing on ${missing.slice(0, 3).join(", ")}. Answering from the rest would be dressing up an incidental word match as knowledge, so this returns nothing.`,
    };
  }

  const labels = new Map(deps.clusters.map((c) => [c.id, tokenize(`${c.label} ${c.sublabel}`)]));

  const byText = rank(queryTokens, deps.chunks, deps.idf, (c) => c.tokens);
  const byCluster = rank(
    queryTokens,
    deps.chunks,
    deps.idf,
    (c) => labels.get(c.cluster) ?? [],
  );

  if (byText.length === 0 && byCluster.length === 0) {
    return {
      kind: "no-evidence",
      query: trimmed,
      reason: "No chunk in the corpus contains that. Rather than guess, this returns nothing.",
    };
  }

  // The floor is applied to the strongest raw text score, not to the fused
  // rank — fusion always produces a number, so trusting it here would let any
  // query through.
  const best = byText[0]?.score ?? 0;
  if (best < EVIDENCE_FLOOR) {
    return {
      kind: "no-evidence",
      query: trimmed,
      reason: "The only matches are incidental word overlap. That is not evidence, so this returns nothing.",
    };
  }

  const hits = fuse([byText, byCluster]).slice(0, TOP_K);

  return {
    kind: "results",
    query: trimmed,
    hits,
    clusters: [...new Set(hits.map((h) => h.chunk.cluster))],
  };
}

/** The four stages the SEC backend actually emits, reused here verbatim. */
export const STAGES = ["routing", "searching", "analyzing", "validating"] as const;
export type Stage = (typeof STAGES)[number];
