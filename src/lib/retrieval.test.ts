import { describe, expect, it } from "vitest";
import { buildCorpus } from "./corpus";
import {
  buildIdf,
  buildVocab,
  coverage,
  COVERAGE_FLOOR,
  EVIDENCE_FLOOR,
  fuse,
  prefixMatches,
  prepare,
  search,
} from "./retrieval";

const { chunks, clusters } = buildCorpus();
const deps = prepare(chunks, clusters);

function run(query: string) {
  return search(query, deps);
}

describe("buildIdf", () => {
  it("scores a rare token above a common one", () => {
    const idf = buildIdf(chunks);
    const rare = idf.get("pgvector");
    const common = idf.get("built");
    expect(rare).toBeDefined();
    expect(common).toBeDefined();
    expect(rare!).toBeGreaterThan(common!);
  });
});

describe("search", () => {
  it("returns empty for a blank query rather than every chunk", () => {
    expect(run("").kind).toBe("empty");
    expect(run("   ").kind).toBe("empty");
  });

  it("refuses a query made entirely of stop words", () => {
    const result = run("the and of");
    expect(result.kind).toBe("no-evidence");
  });

  it("finds the RAG project by its distinguishing terms", () => {
    const result = run("pgvector reciprocal rank fusion");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    expect(result.clusters).toContain("sec-copilot");
  });

  it("finds the ML project by its model work", () => {
    const result = run("ONNX model size");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    expect(result.clusters).toContain("accessigo");
  });

  it("routes a company name to that company's cluster", () => {
    const result = run("Inclusifai Jitsi meetings");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    expect(result.clusters).toContain("inclusifai");
  });

  it("matches a prefix so 'postgres' still finds PostgreSQL", () => {
    const result = run("postgres");
    expect(result.kind).toBe("results");
  });

  it("returns no evidence for a subject the corpus does not cover", () => {
    // Three of these four terms are absent. Only "service" is present, and it
    // is present everywhere — exactly the incidental match that must not be
    // allowed to pass as an answer.
    const result = run("kubernetes service mesh istio");
    expect(result.kind).toBe("no-evidence");
    if (result.kind !== "no-evidence") return;
    expect(result.reason).toMatch(/kubernetes/);
  });

  it("returns no evidence rather than a weak guess", () => {
    // Nonsense tokens have no support anywhere in the corpus.
    const result = run("zzzz qqqq wwww");
    expect(result.kind).toBe("no-evidence");
  });

  it("caps results so a broad query cannot dump the corpus", () => {
    const result = run("built tests API database");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    expect(result.hits.length).toBeLessThanOrEqual(8);
  });

  it("ranks hits in descending score order", () => {
    const result = run("row-level security multi-tenant");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    const scores = result.hits.map((h) => h.score);
    expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  });

  it("never returns a hit whose chunk is missing from the corpus", () => {
    const result = run("LangGraph routing lanes");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    const ids = new Set(chunks.map((c) => c.id));
    for (const hit of result.hits) expect(ids.has(hit.chunk.id)).toBe(true);
  });
});

describe("the evidence floor", () => {
  it("is low enough to admit a genuine single-term query", () => {
    expect(run("TensorFlow").kind).toBe("results");
    expect(run("Flutter").kind).toBe("results");
  });

  it("is a positive threshold rather than an accept-everything zero", () => {
    expect(EVIDENCE_FLOOR).toBeGreaterThan(0);
  });
});

describe("prefixMatches", () => {
  it("pairs a stem with its inflection", () => {
    expect(prefixMatches("postgres", "postgresql")).toBe(true);
    expect(prefixMatches("testing", "test")).toBe(true);
  });

  it("refuses a fragment too short to mean anything", () => {
    // "re-tested" tokenizes to "re", which must not answer "reciprocal".
    expect(prefixMatches("re", "reciprocal")).toBe(false);
    expect(prefixMatches("api", "apiary")).toBe(false);
  });

  it("refuses strings that merely share a few letters", () => {
    expect(prefixMatches("testing", "tensor")).toBe(false);
  });

  it("is symmetric", () => {
    expect(prefixMatches("postgresql", "postgres")).toBe(
      prefixMatches("postgres", "postgresql"),
    );
  });
});

describe("result quality", () => {
  it("does not drag in unrelated passages via short prefixes", () => {
    const result = run("reciprocal rank fusion");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    // Every hit for a query this specific should come from the project that
    // actually implements it.
    expect(result.clusters).toEqual(["sec-copilot"]);
  });

  it("ranks the owning project first for a query about its work", () => {
    // Other clusters legitimately match here — Applied Optimal did CSV export
    // work, and ONNX Runtime is listed in the toolkit — so the assertion is
    // about ranking, not exclusivity.
    const result = run("ONNX export prediction parity");
    expect(result.kind).toBe("results");
    if (result.kind !== "results") return;
    expect(result.clusters[0]).toBe("accessigo");
  });
});

describe("coverage", () => {
  const vocab = buildVocab(chunks);

  it("is total for a query the corpus fully contains", () => {
    expect(coverage(["pgvector", "langgraph"], vocab)).toBe(1);
  });

  it("is zero for a query with nothing behind it", () => {
    expect(coverage(["zzzz", "qqqq"], vocab)).toBe(0);
  });

  it("reports the fraction supported for a mixed query", () => {
    // "service" is in the corpus, "istio" is not.
    expect(coverage(["service", "istio"], vocab)).toBe(0.5);
  });

  it("counts a prefix as supported", () => {
    expect(coverage(["postgres"], vocab)).toBe(1);
  });

  it("requires a majority of the query to be covered", () => {
    expect(COVERAGE_FLOOR).toBeGreaterThanOrEqual(0.5);
    expect(COVERAGE_FLOOR).toBeLessThanOrEqual(1);
  });

  it("gates search on coverage before any ranking runs", () => {
    // One supported term out of four cannot buy an answer, even though that
    // term appears in plenty of chunks and would rank them well.
    const result = run("kubernetes service mesh istio");
    expect(result.kind).toBe("no-evidence");
  });

  it("builds a vocabulary from every chunk", () => {
    expect(vocab.size).toBeGreaterThan(400);
    expect(vocab.has("pgvector")).toBe(true);
  });
});

describe("fuse", () => {
  const pick = (n: number) => chunks.slice(0, n).map((chunk) => ({ chunk, score: 1 }));

  it("rewards a chunk that both rankings agree on", () => {
    const a = pick(3);
    const b = [a[2], a[0], a[1]];
    const fused = fuse([a, b]);
    // The chunk ranked first by one and second by the other beats a chunk
    // ranked last by both.
    expect(fused[0].chunk.id).toBe(a[0].chunk.id);
  });

  it("deduplicates across rankings", () => {
    const a = pick(4);
    const fused = fuse([a, a]);
    expect(fused.length).toBe(4);
  });

  it("returns an empty list for empty input", () => {
    expect(fuse([])).toEqual([]);
    expect(fuse([[], []])).toEqual([]);
  });
});
