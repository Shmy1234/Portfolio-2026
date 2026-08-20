"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { buildCorpus, hash, pointsFor, seeded, type Chunk } from "@/lib/corpus";
import { field } from "@/lib/field-state";
import { heroProgress, scroll, smoothstep } from "@/lib/scroll";
import { sampleText, shuffleTriples } from "@/lib/sample-text";
import { profile } from "@/data/portfolio";
import { fragmentShader, vertexShader } from "./cloud.shader";
import {
  heroVisibleWidth,
  nameLift,
  nameSpacing,
  NAME_WIDTH_RATIO,
} from "./hero-frame";

/** Brightness per claim level. The confidence model, made visible. */
const BRIGHTNESS: Record<string, number> = {
  verified: 1.0,
  estimated: 0.62,
  team: 0.42,
  unproven: 0.22,
};

/** Bulk points that are not claims. Dim enough never to be mistaken for one. */
const AMBIENT_BRIGHTNESS = 0.12;

export interface CloudBudget {
  ambient: number;
  size: number;
}

interface Built {
  geometry: THREE.BufferGeometry;
  /** Maps a chunk id to the slice of the buffer that renders it. */
  ranges: Map<string, [number, number]>;
  count: number;
}

/**
 * One buffer for everything: content points scattered through their clusters,
 * plus ambient points filling the corridor between them. A single draw call,
 * which is what lets the count go this high without costing frames.
 */
function build(chunks: Chunk[], budget: CloudBudget): Built {
  const semanticCounts = chunks.map(pointsFor);
  const semanticTotal = semanticCounts.reduce((a, b) => a + b, 0);
  const count = semanticTotal + budget.ambient;

  const position = new Float32Array(count * 3);
  const name = new Float32Array(count * 3);
  const confidence = new Float32Array(count);
  const cluster = new Float32Array(count);
  const seed = new Float32Array(count);
  const hit = new Float32Array(count);
  const semantic = new Float32Array(count);
  const named = new Float32Array(count);

  const ranges = new Map<string, [number, number]>();
  const clusterIndex = new Map<string, number>();
  const { clusters } = buildCorpus();
  clusters.forEach((c, i) => clusterIndex.set(c.id, i));

  let i = 0;

  // Content points. Each chunk gets a small cloud of its own, jittered around
  // the position the corpus assigned it.
  chunks.forEach((chunk, ci) => {
    const n = semanticCounts[ci];
    const rand = seeded(hash(chunk.id) ^ 0x9e3779b9);
    const start = i;

    for (let k = 0; k < n; k++) {
      // Tight jitter — the chunk should read as one object, not as n objects.
      position[i * 3] = chunk.position[0] + (rand() - 0.5) * 3.4;
      position[i * 3 + 1] = chunk.position[1] + (rand() - 0.5) * 3.4;
      position[i * 3 + 2] = chunk.position[2] + (rand() - 0.5) * 3.4;

      confidence[i] = BRIGHTNESS[chunk.claim] ?? AMBIENT_BRIGHTNESS;
      cluster[i] = clusterIndex.get(chunk.cluster) ?? -1;
      seed[i] = rand();
      semantic[i] = 1;
      i++;
    }

    ranges.set(chunk.id, [start, i]);
  });

  // Ambient bulk. Spread through the whole corridor so the space between
  // clusters is not empty, because a corpus is mostly what you never retrieve.
  const depth = Math.min(...clusters.map((c) => c.center[2]));
  const rand = seeded(0x5f3759df);

  for (; i < count; i++) {
    const t = rand();
    const angle = rand() * Math.PI * 2;
    const radius = 20 + Math.cbrt(rand()) * 95;

    position[i * 3] = Math.cos(angle) * radius;
    position[i * 3 + 1] = Math.sin(angle) * radius * 0.7;
    position[i * 3 + 2] = t * (depth - 90) + 40;

    confidence[i] = AMBIENT_BRIGHTNESS;
    cluster[i] = -1;
    seed[i] = rand();
    semantic[i] = 0;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aName", new THREE.BufferAttribute(name, 3));
  geometry.setAttribute("aConfidence", new THREE.BufferAttribute(confidence, 1));
  geometry.setAttribute("aCluster", new THREE.BufferAttribute(cluster, 1));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  geometry.setAttribute("aHit", new THREE.BufferAttribute(hit, 1));
  geometry.setAttribute("aSemantic", new THREE.BufferAttribute(semantic, 1));
  geometry.setAttribute("aNamed", new THREE.BufferAttribute(named, 1));

  // The corridor is long; a bounding sphere computed from the buffer keeps
  // frustum culling from popping the whole cloud out of view near the ends.
  geometry.computeBoundingSphere();

  return { geometry, ranges, count };
}

/**
 * Writes the sampled letterforms into the name attribute.
 *
 * Points are assigned in buffer order against a shuffled sample, so the name
 * dissolves evenly instead of wiping across. Any point past the end of the
 * sample has no letterform and stays hidden until the morph brings it in.
 */
function applyName(
  geometry: THREE.BufferGeometry,
  count: number,
  worldWidth: number,
  spacing: number,
  lift: number,
) {
  const sampled = sampleText(profile.name.toUpperCase(), {
    // The display face the rest of the site is set in, so the hero is the
    // page's own typography rather than a generic particle font.
    fontFamily: `"Instrument Serif", Georgia, serif`,
    fontStyle: "italic",
    spacing,
    worldWidth,
  });

  if (sampled.length === 0) return;

  const shuffled = shuffleTriples(sampled, seeded(0x1b873593));
  const available = Math.floor(shuffled.length / 3);

  const name = geometry.getAttribute("aName") as THREE.BufferAttribute;
  const named = geometry.getAttribute("aNamed") as THREE.BufferAttribute;
  const nameArray = name.array as Float32Array;
  const namedArray = named.array as Float32Array;

  for (let i = 0; i < count; i++) {
    if (i < available) {
      nameArray[i * 3] = shuffled[i * 3];
      nameArray[i * 3 + 1] = shuffled[i * 3 + 1] + lift;
      // A little depth so the word has body under a perspective camera.
      nameArray[i * 3 + 2] = shuffled[i * 3 + 2] + (i % 7) * 0.18 - 0.6;
      namedArray[i] = 1;
    } else {
      namedArray[i] = 0;
    }
  }

  name.needsUpdate = true;
  named.needsUpdate = true;
}

export function PointCloud({ budget }: { budget: CloudBudget }) {
  const { chunks } = useMemo(buildCorpus, []);
  const { size } = useThree();
  const { resolvedTheme } = useTheme();

  const built = useMemo(() => build(chunks, budget), [chunks, budget]);
  const pointsRef = useRef<THREE.Points | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  /** Mirrors `field.hits` so the buffer is only rewritten when it changes. */
  const appliedHits = useRef<Set<string>>(new Set());

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: 0 },
          uSize: { value: budget.size },
          uPixelRatio: { value: 1 },
          uProvenOnly: { value: 0 },
          uActive: { value: -1 },
          uDrift: { value: 0 },
          uColor: { value: new THREE.Color("#ffffff") },
          uOpacity: { value: 1 },
        },
      }),
    [budget.size],
  );

  const points = useMemo(() => {
    const p = new THREE.Points(built.geometry, material);
    p.frustumCulled = false;
    return p;
  }, [built.geometry, material]);

  materialRef.current = material;
  pointsRef.current = points;

  // The name is sampled in the browser, and its width depends on the viewport,
  // so it is applied after mount rather than during the buffer build.
  //
  // Sampling waits on the webfont. Measure before Instrument Serif has loaded
  // and the letterforms come out as Georgia — close enough to look intentional
  // and wrong enough to be the site's own typography.
  useEffect(() => {
    let cancelled = false;

    // Measured against the hero's own camera distance and the camera's real
    // projection, so the name is sized for the frame it will actually be seen
    // in rather than for wherever the camera happens to be mid-ease.
    const aspect = size.width / size.height;
    const width = heroVisibleWidth(aspect) * NAME_WIDTH_RATIO;
    const spacing = nameSpacing({
      pointSize: budget.size,
      pixelRatio: Math.min(window.devicePixelRatio, 2),
      cssWidth: size.width,
      aspect,
    });
    const lift = nameLift(size.width);

    const apply = () => {
      if (cancelled) return;
      applyName(built.geometry, built.count, width, spacing, lift);
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(apply).catch(apply);
    } else {
      apply();
    }

    return () => {
      cancelled = true;
    };
  }, [built.geometry, built.count, budget.size, size.width, size.height]);

  // Additive blending on a light background turns the cloud into fog. Normal
  // blending is correct there; additive is correct on dark.
  useEffect(() => {
    const dark = resolvedTheme !== "light";
    material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    material.uniforms.uColor.value.set(dark ? "#ffffff" : "#0a0a0a");
    material.uniforms.uOpacity.value = dark ? 1 : 0.85;
    material.needsUpdate = true;
  }, [resolvedTheme, material]);

  useEffect(() => {
    material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
  }, [material, size]);

  useEffect(() => () => {
    built.geometry.dispose();
    material.dispose();
  }, [built.geometry, material]);

  const clusterIndex = useMemo(() => {
    const { clusters } = buildCorpus();
    return new Map(clusters.map((c, i) => [c.id, i]));
  }, []);

  useFrame((_, delta) => {
    const u = material.uniforms;
    u.uTime.value += delta;

    // The morph is driven by scroll rather than by time, so the name holds
    // until the visitor decides to move.
    field.morph = smoothstep(heroProgress(scroll.y, window.innerHeight));
    u.uMorph.value = field.morph;

    u.uProvenOnly.value = field.provenOnly ? 1 : 0;
    u.uActive.value = field.activeCluster
      ? clusterIndex.get(field.activeCluster) ?? -1
      : -1;

    // Damped, or the cloud snaps on every scroll tick.
    u.uDrift.value += (Math.abs(scroll.velocity) - u.uDrift.value) * 0.08;

    // Hit highlighting writes to the buffer, so it runs only when the result
    // set actually changed — not on every frame.
    if (field.hits !== appliedHits.current) {
      const attribute = built.geometry.getAttribute("aHit") as THREE.BufferAttribute;
      const array = attribute.array as Float32Array;
      array.fill(0);
      for (const id of field.hits) {
        const range = built.ranges.get(id);
        if (range) array.fill(1, range[0], range[1]);
      }
      attribute.needsUpdate = true;
      appliedHits.current = field.hits;
    }
  });

  return <primitive object={points} />;
}
