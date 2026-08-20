/**
 * Hotspots and the caption layer talk through here.
 *
 * A module-level emitter rather than context, so hotspots can be dropped into
 * server-rendered sections without turning them into client components.
 */

export interface EggSignal {
  id: string | null;
  /**
   * Set when the reveal came from keyboard focus. The caption anchors to the
   * element instead of the cursor, which may be nowhere near it.
   */
  rect?: DOMRect;
}

type Listener = (signal: EggSignal) => void;

const listeners = new Set<Listener>();

export function onEgg(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function showEgg(id: string, rect?: DOMRect) {
  listeners.forEach((l) => l({ id, rect }));
}

export function hideEgg() {
  listeners.forEach((l) => l({ id: null }));
}
