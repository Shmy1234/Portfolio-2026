"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Metric } from "@/data/portfolio";
import { isProven, marker } from "@/lib/confidence";
import { field, subscribe } from "@/lib/field-state";

/** Tracks the header's "proven only" control. */
function useProvenOnly(): boolean {
  const [proven, setProven] = useState(false);
  useEffect(() => {
    const sync = () => setProven(field.provenOnly);
    sync();
    return subscribe(sync);
  }, []);
  return proven;
}

/** Numbered section rule. Keeps every section's opening identical. */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <h2 className="rule-label mb-10">
      <span>{index}</span>
      <span>{children}</span>
    </h2>
  );
}

/**
 * A measured value and its label.
 *
 * The claim marker is not decoration. An estimate that renders identically to
 * a measurement is a small lie told at scale, so `estimated` and `team` carry
 * a visible tag and `verified` — the only one that needs no qualification —
 * carries none.
 */
export function MetricValue({
  metric,
  dimmed = false,
}: {
  metric: Metric;
  dimmed?: boolean;
}) {
  const tag = marker(metric.claim);
  return (
    <div
      className={`transition-opacity duration-500 ${dimmed ? "opacity-25" : "opacity-100"}`}
    >
      <dt className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-dimmer">
        {metric.label}
      </dt>
      <dd
        className={`mt-1 font-display text-3xl leading-none text-foreground claim-${metric.claim}`}
        title={
          tag
            ? metric.claim === "team"
              ? "A real outcome that other people also caused"
              : "An honest approximation, never audited"
            : "Measured, with an artifact behind it"
        }
      >
        {metric.value}
      </dd>
    </div>
  );
}

/**
 * Metrics, honouring the header's "proven only" control.
 *
 * The field dims its unverified points when that is on; the page has to agree,
 * or the control is only a lighting effect. Unverified claims are dimmed
 * rather than removed — the honest statement is "this is not measured", not a
 * quietly shorter list that looks like a stronger record.
 */
export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  const provenOnly = useProvenOnly();
  const hidden = provenOnly ? metrics.filter((m) => !isProven(m.claim)).length : 0;

  return (
    <div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
        {metrics.map((metric) => (
          <MetricValue
            key={metric.label}
            metric={metric}
            dimmed={provenOnly && !isProven(metric.claim)}
          />
        ))}
      </dl>

      {hidden > 0 && (
        <p className="mt-5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-dimmer">
          {hidden} of {metrics.length} dimmed — not independently verifiable
        </p>
      )}
    </div>
  );
}

export function StackList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2">
      {stack.map((item) => (
        <li
          key={item}
          className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-dimmer"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** First-person aside, set apart from the record it comments on. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="border-l border-border pl-5 font-display text-lg italic leading-snug text-dim">
      {children}
    </p>
  );
}
