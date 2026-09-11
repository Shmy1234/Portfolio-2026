"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import {
  EFFECTS_STORAGE_KEY, parseEffectsPreference, shouldReduceEffects,
  type EffectsPreference,
} from "@/lib/atelier/effects";

export type { EffectsPreference } from "@/lib/atelier/effects";

interface EffectsContextValue {
  preference: EffectsPreference;
  setPreference: (preference: EffectsPreference) => void;
  systemReducedMotion: boolean;
  reduceEffects: boolean;
  hydrated: boolean;
}

const EffectsContext = createContext<EffectsContextValue | null>(null);

export function EffectsProvider({ children }: { children: ReactNode }) {
  // Conservative server/first-client snapshot: never animate before reading the OS.
  const [preference, setPreferenceState] = useState<EffectsPreference>("system");
  const [systemReducedMotion, setSystemReducedMotion] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateSystem = () => setSystemReducedMotion(media.matches);
    updateSystem();
    try {
      setPreferenceState(parseEffectsPreference(localStorage.getItem(EFFECTS_STORAGE_KEY)));
    } catch {
      // Storage is optional (private browsing, blocked cookies, embedded contexts).
    }
    setHydrated(true);
    const updateStorage = (event: StorageEvent) => {
      if (event.key === EFFECTS_STORAGE_KEY || event.key === null) {
        setPreferenceState(parseEffectsPreference(event.newValue));
      }
    };
    media.addEventListener("change", updateSystem);
    window.addEventListener("storage", updateStorage);
    return () => {
      media.removeEventListener("change", updateSystem);
      window.removeEventListener("storage", updateStorage);
    };
  }, []);

  const setPreference = useCallback((next: EffectsPreference) => {
    setPreferenceState(next);
    try {
      localStorage.setItem(EFFECTS_STORAGE_KEY, next);
    } catch {
      // The in-memory preference still works when persistence is unavailable.
    }
  }, []);

  const reduceEffects = shouldReduceEffects(preference, systemReducedMotion, hydrated);
  useEffect(() => {
    document.documentElement.dataset.effects = reduceEffects ? "reduced" : "full";
    return () => { document.documentElement.dataset.effects = "reduced"; };
  }, [reduceEffects]);

  const value = useMemo(() => ({
    preference, setPreference, systemReducedMotion, reduceEffects, hydrated,
  }), [preference, setPreference, systemReducedMotion, reduceEffects, hydrated]);

  return (
    <EffectsContext.Provider value={value}>
      <MotionConfig reducedMotion={reduceEffects ? "always" : "user"}>
        {children}
      </MotionConfig>
    </EffectsContext.Provider>
  );
}

export function useEffects(): EffectsContextValue {
  const value = useContext(EffectsContext);
  if (!value) throw new Error("useEffects must be used within EffectsProvider");
  return value;
}
