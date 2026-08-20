/**
 * State shared between the DOM and the canvas.
 *
 * The field reads these every frame. Routing them through React state would
 * re-render the tree sixty times a second for values that only the GPU cares
 * about, so they live in a plain mutable object instead — the same trick
 * `pointer.ts` uses, for the same reason.
 *
 * Anything the DOM also needs to *display* goes through `subscribe`, which
 * fires on change rather than on frame.
 */

import type { Outcome, Stage } from "./retrieval";

export interface FieldState {
  /** 0 = name, 1 = corpus. Driven by scroll through the first viewport. */
  morph: number;
  /** Overall scroll progress, 0 at the top and 1 at the bottom. */
  progress: number;
  /** Cluster the camera is nearest, or the one being hovered. */
  activeCluster: string | null;
  /** Chunk ids the last query retrieved. The field lights these. */
  hits: Set<string>;
  /** Only `verified` claims render when true. */
  provenOnly: boolean;
  /** Where the retrieval animation currently is, or null when idle. */
  stage: Stage | null;
  /** True once the canvas has actually mounted and drawn. */
  live: boolean;
}

export const field: FieldState = {
  morph: 0,
  progress: 0,
  activeCluster: null,
  hits: new Set(),
  provenOnly: false,
  stage: null,
  live: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();

/** Subscribe to changes that the DOM needs to re-render for. */
export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Notify subscribers. Call after a discrete change, never inside a frame. */
export function commit() {
  for (const listener of listeners) listener();
}

/* --------------------------------------------------------------- mutators */

export function setHits(outcome: Outcome) {
  field.hits = outcome.kind === "results"
    ? new Set(outcome.hits.map((h) => h.chunk.id))
    : new Set();
  commit();
}

export function clearHits() {
  if (field.hits.size === 0) return;
  field.hits = new Set();
  commit();
}

export function setActiveCluster(id: string | null) {
  if (field.activeCluster === id) return;
  field.activeCluster = id;
  commit();
}

export function setStage(stage: Stage | null) {
  if (field.stage === stage) return;
  field.stage = stage;
  commit();
}

export function setProvenOnly(value: boolean) {
  if (field.provenOnly === value) return;
  field.provenOnly = value;
  commit();
}

export function setLive(value: boolean) {
  if (field.live === value) return;
  field.live = value;
  commit();
}
