import { describe, expect, it } from "vitest";
import { pointer, startPointerTracking, toWorld } from "./pointer";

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

describe("startPointerTracking", () => {
  it("keeps tracking alive until the last subscriber releases", () => {
    // Both the cursor and the field subscribe. If the first one to unmount
    // tore the listeners down, the other would silently stop updating.
    const releaseA = startPointerTracking();
    const releaseB = startPointerTracking();

    releaseA();
    window.dispatchEvent(
      new PointerEvent("pointermove", { clientX: 120, clientY: 80 }),
    );
    expect(pointer.x).toBe(120);
    expect(pointer.y).toBe(80);

    releaseB();
    window.dispatchEvent(
      new PointerEvent("pointermove", { clientX: 999, clientY: 999 }),
    );
    expect(pointer.x).toBe(120);
  });

  it("ignores a double release rather than under-counting", () => {
    const releaseA = startPointerTracking();
    const releaseB = startPointerTracking();
    releaseA();
    releaseA(); // repeated cleanup must not drop B's subscription

    window.dispatchEvent(
      new PointerEvent("pointermove", { clientX: 42, clientY: 24 }),
    );
    expect(pointer.x).toBe(42);
    releaseB();
  });
});
