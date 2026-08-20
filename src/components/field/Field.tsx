"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { pointer, startPointerTracking } from "@/lib/pointer";
import { prefersReducedMotion } from "@/lib/motion";
import { fragmentShader, vertexShader } from "./shaders";

const SPACING = 26; // px between points
const RADIUS = 330; // px reach of the cursor light

function PointGrid({ dark }: { dark: boolean }) {
  const { size, viewport } = useThree();
  const reduced = useMemo(prefersReducedMotion, []);

  /**
   * Built imperatively rather than as JSX intrinsics.
   *
   * `<shaderMaterial>` relies on react-three-fiber's JSX namespace
   * augmentation, which does not resolve cleanly here; a real THREE.Points
   * rendered through `<primitive>` sidesteps that entirely and gives direct,
   * typed access to the uniforms every frame.
   */
  const points = useMemo(() => {
    const cols = Math.ceil(size.width / SPACING) + 2;
    const rows = Math.ceil(size.height / SPACING) + 2;
    const positions = new Float32Array(cols * rows * 3);

    let i = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        positions[i++] = (x - cols / 2) * SPACING;
        positions[i++] = (y - rows / 2) * SPACING;
        positions[i++] = 0;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uPointer: { value: new THREE.Vector2(0, 0) },
        uRadius: { value: RADIUS },
        uTime: { value: 0 },
        uFlare: { value: 0 },
        uActive: { value: 0 },
        uPixelRatio: { value: 1 },
        uColor: { value: new THREE.Color("#ffffff") },
        uBaseAlpha: { value: 0.10 },
      },
    });

    const object = new THREE.Points(geometry, material);
    object.frustumCulled = false;
    return object;
  }, [size.width, size.height]);

  // Geometry and material are ours, so disposing them is ours too.
  useEffect(() => {
    return () => {
      points.geometry.dispose();
      (points.material as THREE.ShaderMaterial).dispose();
    };
  }, [points]);

  const uniforms = (points.material as THREE.ShaderMaterial).uniforms;

  // Theme decides whether the field is light-on-dark or ink-on-paper.
  useEffect(() => {
    (uniforms.uColor.value as THREE.Color).set(dark ? "#ffffff" : "#0a0a0a");
    uniforms.uBaseAlpha.value = dark ? 0.10 : 0.13;
  }, [dark, uniforms]);

  useEffect(() => {
    uniforms.uPixelRatio.value = Math.min(viewport.dpr ?? 1, 2);
  }, [viewport.dpr, uniforms]);

  useFrame((_state, delta) => {
    // Clamp: a backgrounded tab returns one enormous delta on wake.
    const step = Math.min(delta, 0.05);

    if (!reduced) uniforms.uTime.value += step;

    // Ease toward the pointer so fast flicks do not snap the light across.
    const target = uniforms.uPointer.value as THREE.Vector2;
    target.x += (pointer.wx - target.x) * Math.min(1, step * 7);
    target.y += (pointer.wy - target.y) * Math.min(1, step * 7);

    uniforms.uActive.value +=
      ((pointer.active ? 1 : 0) - uniforms.uActive.value) * Math.min(1, step * 4);
    uniforms.uFlare.value +=
      (pointer.flare - uniforms.uFlare.value) * Math.min(1, step * 6);
  });

  return <primitive object={points} />;
}

/**
 * A soft radial wash that trails the cursor beneath the point grid.
 *
 * The points alone read as a smudge; the wash is what makes it read as a
 * light source. Kept in the DOM rather than the scene because a full-screen
 * gradient is essentially free for the compositor.
 */
function Glow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame = requestAnimationFrame(function tick() {
      node.style.opacity = pointer.active ? "1" : "0";
      node.style.transform = `translate3d(${pointer.x - 340}px, ${pointer.y - 340}px, 0)`;
      frame = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={ref}
      className="absolute left-0 top-0 h-[680px] w-[680px] opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(circle, hsl(var(--foreground) / 0.09) 0%, transparent 62%)",
      }}
    />
  );
}

/**
 * Fixed, full-viewport, and never interactive. It sits behind everything and
 * only ever adds atmosphere — no content depends on it rendering.
 */
export function Field() {
  const { resolvedTheme } = useTheme();

  // Eligibility (WebGL + a real pointer) is decided by FieldMount before this
  // module is even fetched.
  useEffect(() => startPointerTracking(), []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Glow />
      <Canvas
        orthographic
        camera={{ position: [0, 0, 100], zoom: 1, near: 0.1, far: 1000 }}
        dpr={[1, 2]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <PointGrid dark={resolvedTheme !== "light"} />
      </Canvas>
    </div>
  );
}
