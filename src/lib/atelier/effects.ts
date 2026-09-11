export type EffectsPreference = "system" | "reduced";
export const EFFECTS_STORAGE_KEY = "atelier:effects:v1";

export function parseEffectsPreference(value: string | null): EffectsPreference {
  return value === "reduced" ? "reduced" : "system";
}

/** The visitor cannot accidentally override their OS accessibility preference. */
export function shouldReduceEffects(
  preference: EffectsPreference,
  systemReducedMotion: boolean,
  hydrated = true,
): boolean {
  return !hydrated || systemReducedMotion || preference === "reduced";
}
