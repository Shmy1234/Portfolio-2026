"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { hasHover, prefersReducedMotion } from "@/lib/motion";
import { setLive } from "@/lib/field-state";
import { startPointerTracking } from "@/lib/pointer";
import { CameraRig } from "./CameraRig";
import { PointCloud, type CloudBudget } from "./PointCloud";
import { RetrievalLines } from "./RetrievalLines";

/**
 * Point budgets.
 *
 * A phone gets a fifth of the desktop count and a larger base size, so the
 * cloud still reads as a cloud rather than as sparse dust. These are the two
 * numbers to change first if the frame rate ever needs buying back.
 */
const DESKTOP: CloudBudget = { ambient: 38000, size: 2.1 };
const MOBILE: CloudBudget = { ambient: 7000, size: 2.4 };

export function Field() {
  const [ready, setReady] = useState(false);
  const [locked, setLocked] = useState(true);

  useEffect(() => {
    // Read once, at mount. These touch `window` and would break SSR if read
    // during render.
    setLocked(prefersReducedMotion() || !hasHover());
    setReady(true);
    setLive(true);
    return startPointerTracking();
  }, []);

  const budget = useMemo(
    () => (typeof window !== "undefined" && window.innerWidth < 900 ? MOBILE : DESKTOP),
    [],
  );

  if (!ready) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
      data-field="live"
    >
      <Canvas
        camera={{ fov: 62, near: 0.1, far: 900, position: [0, 0, 96] }}
        dpr={[1, 2]}
        gl={{
          antialias: false,
          alpha: true,
          // The cloud is thousands of transparent sprites; a depth buffer buys
          // nothing and a stencil buffer buys less.
          stencil: false,
          depth: false,
          powerPreference: "high-performance",
        }}
        // Nothing here needs to redraw when nothing is moving, but the drift
        // never stops, so the default continuous loop is correct.
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <PointCloud budget={budget} />
        <RetrievalLines />
        <CameraRig locked={locked} />
      </Canvas>
    </div>
  );
}
