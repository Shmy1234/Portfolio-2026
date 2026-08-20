import { describe, expect, it } from "vitest";
import { toWorld } from "./pointer";

describe("toWorld", () => {
  const W = 1000;
  const H = 600;

  it("maps the viewport centre to the origin", () => {
    expect(toWorld(500, 300, W, H)).toEqual({ wx: 0, wy: 0 });
  });

  it("puts the top-left corner up and to the left", () => {
    expect(toWorld(0, 0, W, H)).toEqual({ wx: -500, wy: 300 });
  });

  it("puts the bottom-right corner down and to the right", () => {
    expect(toWorld(W, H, W, H)).toEqual({ wx: 500, wy: -300 });
  });

  it("flips y so the field's up is up", () => {
    const above = toWorld(500, 100, W, H);
    const below = toWorld(500, 500, W, H);
    expect(above.wy).toBeGreaterThan(below.wy);
  });
});
