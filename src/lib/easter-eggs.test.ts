import { describe, expect, it } from "vitest";
import {
  easterEggs,
  eggForMetric,
  eggForProject,
  eggForText,
  eggIds,
  getEgg,
} from "./easter-eggs";
import { experiences, projects } from "@/data/portfolio";

describe("easter egg registry", () => {
  it("has no duplicate ids", () => {
    expect(new Set(eggIds).size).toBe(eggIds.length);
  });

  it("gives every egg a non-empty caption", () => {
    for (const egg of easterEggs) {
      expect(egg.caption.trim().length).toBeGreaterThan(0);
    }
  });

  it("resolves an egg by id", () => {
    expect(getEgg("tests-222")?.caption).toBe("green means don't touch it");
  });

  it("returns undefined for an unknown id", () => {
    expect(getEgg("not-a-real-egg")).toBeUndefined();
  });

  it("keeps captions short enough to read in a hover", () => {
    for (const egg of easterEggs) {
      expect(egg.caption.length).toBeLessThanOrEqual(80);
    }
  });

  it("ships enough of them to be worth finding", () => {
    expect(easterEggs.length).toBeGreaterThanOrEqual(12);
  });
});

describe("eggForText", () => {
  it("matches a contribution to its joke", () => {
    expect(eggForText("Co-led a DoorDash API integration")).toBe("doordash");
    expect(eggForText("two migrations both claiming version 035")).toBe(
      "migration-035",
    );
  });

  it("prefers the more specific rule when two could match", () => {
    // Mentions both a migration version and CSV; the version rule is first.
    expect(eggForText("version 035 broke the CSV import")).toBe("migration-035");
  });

  it("returns undefined when nothing matches", () => {
    expect(eggForText("Wrote some perfectly ordinary code.")).toBeUndefined();
  });

  it("only returns ids that exist in the registry", () => {
    const samples = [
      "Co-led a DoorDash API integration",
      "row-level security all had to agree",
      "fixed a time-zone parsing bug",
      "one canonical CSV contract",
      "turned procedures into Bash scripts",
      "LangGraph router",
      "worse than no answer",
      "version 035",
    ];
    for (const sample of samples) {
      const id = eggForText(sample);
      expect(id).toBeDefined();
      expect(getEgg(id!)).toBeDefined();
    }
  });
});

describe("eggForMetric", () => {
  it("arms the metrics worth joking about", () => {
    expect(eggForMetric("222")).toBe("tests-222");
    expect(eggForMetric("14,382")).toBe("lines-changed");
    expect(eggForMetric("5.96e-08")).toBe("drift");
  });

  it("leaves ordinary metrics alone", () => {
    expect(eggForMetric("13")).toBeUndefined();
  });

  it("only returns ids that exist in the registry", () => {
    for (const value of ["222", "14,382", "5.96e-08"]) {
      expect(getEgg(eggForMetric(value)!)).toBeDefined();
    }
  });
});

describe("eggForProject", () => {
  it("gives each project its own joke", () => {
    expect(eggForProject("sec-copilot")).toBe("refusal");
    expect(eggForProject("accessigo")).toBe("uncertain-door");
  });

  it("covers every project, with no two sharing a joke", () => {
    const ids = projects.map((p) => eggForProject(p.id));
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("only returns ids that exist in the registry", () => {
    for (const project of projects) {
      expect(getEgg(eggForProject(project.id)!)).toBeDefined();
    }
  });
});

describe("registry coverage", () => {
  /**
   * Every id the site can actually produce, derived by running the real
   * matchers over the real copy. The previous version of this test compared
   * eggIds against itself, which was true by construction and would have
   * stayed green if a matcher rule were deleted.
   */
  const reachable = new Set<string>();

  for (const experience of experiences) {
    for (const line of [experience.problem, ...experience.contributions]) {
      const id = eggForText(line);
      if (id) reachable.add(id);
    }
    for (const metric of experience.metrics) {
      const id = eggForMetric(metric.value);
      if (id) reachable.add(id);
      if (metric.claim === "estimated") reachable.add("claim-estimated");
    }
  }

  for (const project of projects) {
    for (const line of [project.problem, project.result, ...project.build]) {
      const id = eggForText(line);
      if (id) reachable.add(id);
    }
    for (const metric of project.metrics) {
      const id = eggForMetric(metric.value);
      if (id) reachable.add(id);
      if (metric.claim === "estimated") reachable.add("claim-estimated");
    }
    const projectEgg = eggForProject(project.id);
    if (projectEgg) reachable.add(projectEgg);
  }

  // Armed directly in the markup rather than matched from copy.
  const FIXED = ["gpa", "resume"];
  FIXED.forEach((id) => reachable.add(id));

  it("leaves no egg defined but unreachable", () => {
    const orphans = easterEggs
      .map((egg) => egg.id)
      .filter((id) => !reachable.has(id));
    expect(orphans).toEqual([]);
  });

  it("produces no id that is missing from the registry", () => {
    for (const id of reachable) {
      expect(getEgg(id)).toBeDefined();
    }
  });

  it("actually exercises the text matcher", () => {
    // Guards the guard: if the copy stopped matching any rule, the coverage
    // test above would pass vacuously.
    expect(reachable.has("doordash")).toBe(true);
    expect(reachable.has("migration-035")).toBe(true);
  });
});
