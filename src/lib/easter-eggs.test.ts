import { describe, expect, it } from "vitest";
import {
  easterEggs,
  eggForMetric,
  eggForText,
  eggIds,
  getEgg,
} from "./easter-eggs";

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
