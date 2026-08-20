import { describe, expect, it } from "vitest";
import {
  buildCorpus,
  hash,
  pointsFor,
  seeded,
  tokenize,
} from "./corpus";

describe("hashing", () => {
  it("is stable for the same input", () => {
    expect(hash("applied-optimal-c0")).toBe(hash("applied-optimal-c0"));
  });

  it("separates similar ids", () => {
    expect(hash("sec-copilot-b0")).not.toBe(hash("sec-copilot-b1"));
  });
});

describe("seeded", () => {
  it("replays the same sequence from the same seed", () => {
    const a = seeded(1234);
    const b = seeded(1234);
    const first = [a(), a(), a()];
    const second = [b(), b(), b()];
    expect(first).toEqual(second);
  });

  it("stays inside the unit interval", () => {
    const rand = seeded(99);
    for (let i = 0; i < 500; i++) {
      const value = rand();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe("tokenize", () => {
  it("drops stop words and single characters", () => {
    expect(tokenize("I built a RAG system for the team")).toEqual([
      "built",
      "rag",
      "system",
      "team",
    ]);
  });

  it("keeps version-ish and symbol-bearing tokens", () => {
    expect(tokenize("C++ and OAuth 2.0")).toEqual(["c++", "oauth", "2.0"]);
  });

  it("returns nothing for a query made only of stop words", () => {
    expect(tokenize("the and of it")).toEqual([]);
  });
});

describe("buildCorpus", () => {
  const { chunks, clusters } = buildCorpus();

  it("returns the identical memoised object", () => {
    expect(buildCorpus().chunks).toBe(chunks);
  });

  it("produces a corpus worth searching", () => {
    expect(chunks.length).toBeGreaterThan(120);
    expect(clusters.length).toBeGreaterThan(6);
  });

  it("gives every chunk a unique id", () => {
    const ids = new Set(chunks.map((c) => c.id));
    expect(ids.size).toBe(chunks.length);
  });

  it("resolves every chunk to a real cluster", () => {
    const ids = new Set(clusters.map((c) => c.id));
    for (const chunk of chunks) expect(ids.has(chunk.cluster)).toBe(true);
  });

  it("places every chunk inside its cluster's radius", () => {
    const byId = new Map(clusters.map((c) => [c.id, c]));
    for (const chunk of chunks) {
      const cluster = byId.get(chunk.cluster)!;
      const dx = chunk.position[0] - cluster.center[0];
      const dy = chunk.position[1] - cluster.center[1];
      const dz = chunk.position[2] - cluster.center[2];
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
      expect(distance).toBeLessThanOrEqual(cluster.radius + 1e-9);
    }
  });

  it("gives every chunk tokens to match against", () => {
    for (const chunk of chunks) expect(chunk.tokens.length).toBeGreaterThan(0);
  });

  it("carries the claim level through from the source data", () => {
    const estimated = chunks.filter((c) => c.claim === "estimated");
    const team = chunks.filter((c) => c.claim === "team");
    // The content has estimates and one team outcome; if those stop arriving,
    // the field would render every claim as if it were measured.
    expect(estimated.length).toBeGreaterThan(0);
    expect(team.length).toBeGreaterThan(0);
  });

  it("separates clusters in depth so the camera has a corridor to fly", () => {
    const depths = clusters.map((c) => c.center[2]);
    expect(new Set(depths).size).toBe(clusters.length);
  });
});

describe("pointsFor", () => {
  const { chunks } = buildCorpus();

  it("stays within the render budget", () => {
    for (const chunk of chunks) {
      const points = pointsFor(chunk);
      expect(points).toBeGreaterThanOrEqual(3);
      expect(points).toBeLessThanOrEqual(34);
    }
  });

  it("gives a long claim more mass than a short one", () => {
    const short = chunks.find((c) => c.text.length < 20)!;
    const long = chunks.find((c) => c.text.length > 200)!;
    expect(pointsFor(long)).toBeGreaterThan(pointsFor(short));
  });
});
