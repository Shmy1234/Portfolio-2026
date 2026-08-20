/**
 * Hotspots and the caption layer talk through here.
 *
 * A module-level emitter rather than context, so `<Hotspot>` can be dropped
 * inside server-rendered sections without turning them into client
 * components wholesale.
 */

export interface EggSignal {
  id: string | null;
}

type Listener = (signal: EggSignal) => void;

const listeners = new Set<Listener>();

export function onEgg(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function showEgg(id: string) {
  listeners.forEach((l) => l({ id }));
}

export function hideEgg() {
  listeners.forEach((l) => l({ id: null }));
}
