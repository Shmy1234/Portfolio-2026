"use client";

import type { HTMLAttributes } from "react";
import { useEffects } from "@/contexts/EffectsContext";

export interface AtelierMotionProps extends HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

/** Buildable, visible-first stubs. Chat 5 enhances these without changing exports. */
export function AtelierReveal({ children, disabled = false, ...props }: AtelierMotionProps) {
  const { reduceEffects } = useEffects();
  return <div {...props} data-atelier-motion={reduceEffects || disabled ? "static" : "ready"}>{children}</div>;
}
export function InkReveal(props: AtelierMotionProps) { return <AtelierReveal {...props} />; }
export function WatercolorReveal(props: AtelierMotionProps) { return <AtelierReveal {...props} />; }
export function PaperLift(props: AtelierMotionProps) { return <AtelierReveal {...props} />; }
