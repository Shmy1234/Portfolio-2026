/**
 * Hotspots and the caption layer talk through here.
 *
 * A module-level emitter rather than context, so hotspots can be dropped into
 * server-rendered sections without turning them into client components.
 */

export interface EggSignal {
  id: string | null;
  /**
   * Set when the reveal came from keyboard focus, so the caption can anchor
   * to the element instead of the cursor, which may be nowhere near it.
   *
   * The element itself, not a measured rect: smooth scrolling means a rect
   * taken at focus time is stale by the next frame.
   */
  anchor?: HTMLElement;
}

type Listener = (signal: EggSignal) => void;

const listeners = new Set<Listener>();

export function onEgg(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function showEgg(id: string, anchor?: HTMLElement) {
  listeners.forEach((l) => l({ id, anchor }));
}

export function hideEgg() {
  listeners.forEach((l) => l({ id: null }));
}
