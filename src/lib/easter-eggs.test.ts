import { describe, expect, it } from "vitest";
import {
  easterEggs,
  eggForMetric,
  eggForProject,
  eggForText,
  eggIds,
  getEgg,
} from "./easter-eggs";
import { projects } from "@/data/portfolio";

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
  it("leaves no egg defined but unreachable", () => {
    // An egg nobody can trigger is dead copy. Every id must be produced by
    // one of the matchers or wired to a fixed hotspot.
    const reachable = new Set<string>([
      ...projects.map((p) => eggForProject(p.id)!),
      "claim-estimated",
      "gpa",
      "resume",
      "tests-222",
      "lines-changed",
      "drift",
    ]);

    for (const egg of easterEggs) {
      const viaText = eggIds.includes(egg.id) && reachable.has(egg.id);
      const viaMatcher = [
        "doordash",
        "langgraph",
        "rls",
        "timezone",
        "csv",
        "bash",
        "migration-035",
      ].includes(egg.id);
      expect(viaText || viaMatcher).toBe(true);
    }
  });
});
