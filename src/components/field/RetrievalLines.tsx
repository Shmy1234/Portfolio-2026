"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { buildCorpus } from "@/lib/corpus";
import { field } from "@/lib/field-state";

/** No query can retrieve more than this, so the buffer is sized once. */
const MAX_LINES = 8;

/**
 * Draws the connection between a query and the passages that answered it.
 *
 * This is the part that makes the retrieval claim checkable rather than
 * decorative: every result on screen has a line running back to the point in
 * the corpus it came from. A citation you can see the origin of.
 */
export function RetrievalLines() {
  const { camera } = useThree();
  const { resolvedTheme } = useTheme();
  const { chunks } = useMemo(buildCorpus, []);

  const byId = useMemo(() => new Map(chunks.map((c) => [c.id, c])), [chunks]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    // Two endpoints per line.
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX_LINES * 6), 3));
    // Progress along the line, so the shader can run a pulse down it.
    g.setAttribute("aEnd", new THREE.BufferAttribute(new Float32Array(MAX_LINES * 2), 1));
    g.setDrawRange(0, 0);
    return g;
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color("#ffffff") },
          uReveal: { value: 0 },
        },
        vertexShader: /* glsl */ `
          attribute float aEnd;
          varying float vEnd;
          void main() {
            vEnd = aEnd;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform vec3 uColor;
          uniform float uReveal;
          varying float vEnd;
          void main() {
            // The line draws itself from the query end outward.
            if (vEnd > uReveal) discard;
            // A pulse travelling toward the source, so direction is legible.
            float pulse = 0.5 + 0.5 * sin(vEnd * 9.0 - uTime * 3.4);
            float fade = mix(0.5, 0.06, vEnd);
            gl_FragColor = vec4(uColor, fade * (0.35 + pulse * 0.65));
          }
        `,
      }),
    [],
  );

  const lines = useMemo(() => {
    const l = new THREE.LineSegments(geometry, material);
    l.frustumCulled = false;
    return l;
  }, [geometry, material]);

  useEffect(() => {
    const dark = resolvedTheme !== "light";
    material.uniforms.uColor.value.set(dark ? "#ffffff" : "#111111");
    material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    material.needsUpdate = true;
  }, [resolvedTheme, material]);

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  const applied = useRef<Set<string> | null>(null);
  const origin = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    material.uniforms.uTime.value += delta;

    const hits = field.hits;

    if (hits !== applied.current) {
      const position = geometry.getAttribute("position") as THREE.BufferAttribute;
      const end = geometry.getAttribute("aEnd") as THREE.BufferAttribute;
      const positions = position.array as Float32Array;
      const ends = end.array as Float32Array;

      // The query "sits" a little in front of the camera. Lines fan out from
      // there to each retrieved chunk, wherever it lives in the corridor.
      origin.current.set(0, 0, -18).applyMatrix4(camera.matrixWorld);

      let n = 0;
      for (const id of hits) {
        if (n >= MAX_LINES) break;
        const chunk = byId.get(id);
        if (!chunk) continue;

        positions[n * 6] = origin.current.x;
        positions[n * 6 + 1] = origin.current.y;
        positions[n * 6 + 2] = origin.current.z;
        positions[n * 6 + 3] = chunk.position[0];
        positions[n * 6 + 4] = chunk.position[1];
        positions[n * 6 + 5] = chunk.position[2];

        ends[n * 2] = 0;
        ends[n * 2 + 1] = 1;
        n++;
      }

      position.needsUpdate = true;
      end.needsUpdate = true;
      geometry.setDrawRange(0, n * 2);
      material.uniforms.uReveal.value = 0;
      applied.current = hits;
    }

    // Reveal on arrival, retract on clear, both eased by the same constant.
    const target = hits.size > 0 ? 1 : 0;
    const u = material.uniforms.uReveal;
    u.value += (target - u.value) * (1 - Math.pow(0.02, delta));
  });

  return <primitive object={lines} />;
}
