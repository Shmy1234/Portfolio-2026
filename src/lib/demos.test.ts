import { describe, expect, it } from "vitest";
import { bar, demoSlugs, demos, getDemo } from "./demos";
import { projects } from "@/data/portfolio";

describe("demo registry", () => {
  it("has a demo for every flagship project", () => {
    for (const project of projects) {
      expect(demoSlugs).toContain(project.id);
    }
  });

  it("resolves a demo by slug, case-insensitively", () => {
    expect(getDemo("sec-copilot")?.slug).toBe("sec-copilot");
    expect(getDemo("  AccessiGo ")?.slug).toBe("accessigo");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getDemo("nope")).toBeUndefined();
  });

  it("gives every step a non-negative delay and at least one line", () => {
    for (const demo of demos) {
      expect(demo.steps.length).toBeGreaterThan(0);
      for (const step of demo.steps) {
        expect(step.delayMs).toBeGreaterThanOrEqual(0);
        expect(step.lines.length).toBeGreaterThan(0);
      }
    }
  });

  it("opens every demo by disclosing that it is a recording", () => {
    for (const demo of demos) {
      const first = demo.steps[0].lines[0];
      expect(first).toMatchObject({ kind: "text" });
      expect((first as { text: string }).text).toContain("recorded session");
    }
  });

  it("keeps each demo under about 15 seconds", () => {
    for (const demo of demos) {
      const total = demo.steps.reduce((sum, step) => sum + step.delayMs, 0);
      expect(total).toBeLessThan(15_000);
    }
  });

  it("ends the SEC demo on a refusal, which is the whole point", () => {
    const lines = getDemo("sec-copilot")!.steps.flatMap((s) => s.lines);
    const refusal = lines.find(
      (l) => "text" in l && l.text.includes("no evidence"),
    );
    expect(refusal).toBeDefined();
    expect(refusal).toMatchObject({ tone: "error" });
  });

  it("routes AccessiGo's uncertain door to a human", () => {
    const lines = getDemo("accessigo")!.steps.flatMap((s) => s.lines);
    const uncertain = lines.filter((l) => "tone" in l && l.tone === "warn");
    expect(uncertain.length).toBeGreaterThan(0);
    expect(
      uncertain.some((l) => "text" in l && l.text.includes("human review")),
    ).toBe(true);
  });
});

describe("bar", () => {
  it("fills proportionally", () => {
    expect(bar(0, 20)).toBe("░".repeat(20));
    expect(bar(1, 20)).toBe("█".repeat(20));
    expect(bar(0.5, 20)).toBe("█".repeat(10) + "░".repeat(10));
  });

  it("always returns the requested width", () => {
    for (const score of [0, 0.11, 0.58, 0.94, 1]) {
      expect(bar(score, 20)).toHaveLength(20);
    }
  });

  it("clamps out-of-range scores", () => {
    expect(bar(-3, 10)).toBe("░".repeat(10));
    expect(bar(9, 10)).toBe("█".repeat(10));
  });
});
