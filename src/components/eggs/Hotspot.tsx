"use client";

import type { ElementType, ReactNode } from "react";
import { hideEgg, showEgg } from "@/lib/egg-bus";
import { setFlare } from "@/lib/pointer";

/**
 * Arms an element with an easter egg.
 *
 * It renders *as* the element rather than wrapping one, because a wrapper
 * span between `<dl><div>` and `<dd>` is invalid HTML and severs the
 * term/description association that screen readers rely on. Pass `as` to get
 * the right tag for the context.
 *
 * `eggId` is optional so callers can render the same element armed or not
 * without branching on the markup.
 */
export function Hotspot({
  eggId,
  as,
  className,
  children,
  ...rest
}: {
  eggId?: string;
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** Forwarded to the rendered element, e.g. `href` on an anchor. */
  [key: string]: unknown;
}) {
  const Tag = as ?? "span";

  if (!eggId) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const clear = () => {
    hideEgg();
    setFlare(0);
  };

  return (
    <Tag
      className={className}
      data-egg={eggId}
      {...rest}
      onPointerEnter={() => {
        showEgg(eggId);
        setFlare(1);
      }}
      onPointerLeave={clear}
      // Keyboard reveal only fires where the child is actually focusable
      // (links, buttons). Non-focusable copy simply never triggers, which is
      // fine: the jokes are decoration and the page reads without them.
      onFocus={(event: React.FocusEvent<HTMLElement>) => {
        showEgg(eggId, event.currentTarget.getBoundingClientRect());
        setFlare(1);
      }}
      onBlur={clear}
    >
      {children}
    </Tag>
  );
}
