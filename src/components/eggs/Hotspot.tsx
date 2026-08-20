"use client";

import type { ReactNode } from "react";
import { hideEgg, showEgg } from "@/lib/egg-bus";
import { setFlare } from "@/lib/pointer";

/**
 * Wraps a bit of content and arms it with an easter egg.
 *
 * Focus fires the same reveal as hover so the jokes are reachable by
 * keyboard. Nothing here gates the content itself — the wrapper is display:
 * contents, so it does not touch layout.
 */
export function Hotspot({
  eggId,
  children,
}: {
  eggId: string;
  children: ReactNode;
}) {
  const reveal = () => {
    showEgg(eggId);
    setFlare(1);
  };

  const clear = () => {
    hideEgg();
    setFlare(0);
  };

  return (
    <span
      className="contents"
      onPointerEnter={reveal}
      onPointerLeave={clear}
      onFocus={reveal}
      onBlur={clear}
    >
      {children}
    </span>
  );
}
