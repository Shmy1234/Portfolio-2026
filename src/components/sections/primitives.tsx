import type { ReactNode } from "react";
import type { ClaimLevel, Metric } from "@/data/portfolio";
import { eggForMetric } from "@/lib/easter-eggs";
import { Hotspot } from "@/components/eggs/Hotspot";

/**
 * Shared section furniture. Everything here is server-rendered; only the
 * easter-egg wrappers cross into the client.
 */

export function SectionHeader({
  index,
  title,
  lede,
}: {
  index: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="mb-16">
      <div className="rule-label mb-6">
        <span>{index}</span>
        <span>{title}</span>
      </div>
      {lede && (
        <p className="max-w-2xl font-display text-display-sm text-foreground">
          {lede}
        </p>
      )}
    </header>
  );
}

const claimClass: Record<ClaimLevel, string> = {
  verified: "",
  estimated: "claim-estimated",
  team: "claim-team",
};

/**
 * Metrics render their claim level rather than hiding it. An estimate that
 * looks like a measurement is the kind of thing that gets caught in an
 * interview.
 */
export function MetricRow({ metrics }: { metrics: Metric[] }) {
  if (metrics.length === 0) return null;

  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-7 border-y border-border py-7 sm:grid-cols-3 lg:grid-cols-4">
      {metrics.map((metric) => {
        const value = (
          <dd
            className={`font-display text-3xl leading-none text-foreground sm:text-4xl ${claimClass[metric.claim]}`}
          >
            {metric.value}
          </dd>
        );

        // A value-specific joke wins over the generic "it's an estimate" one.
        const eggId =
          eggForMetric(metric.value) ??
          (metric.claim === "estimated" ? "claim-estimated" : undefined);

        return (
          <div key={metric.label}>
            <dt className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dimmer">
              {metric.label}
            </dt>
            {eggId ? <Hotspot eggId={eggId}>{value}</Hotspot> : value}
          </div>
        );
      })}
    </dl>
  );
}

export function StackChips({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2">
      {stack.map((item) => (
        <li key={item} className="font-mono text-xs text-dimmer">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A first-person aside, set apart from the argument it comments on. */
export function MarginNote({ children }: { children: ReactNode }) {
  return (
    <aside className="mt-8 border-l border-border pl-5 font-display text-lg italic leading-relaxed text-dim">
      {children}
    </aside>
  );
}

/**
 * Renders `backticked` spans as inline code. The copy refers to real
 * identifiers and they read as typos when the backticks render literally.
 */
export function RichText({ children }: { children: string }) {
  const parts = children.split(/`([^`]+)`/g);

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <code
            key={index}
            className="font-mono text-[0.9em] text-foreground underline decoration-border underline-offset-4"
          >
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}
