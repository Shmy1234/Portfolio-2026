"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildCorpus } from "@/lib/corpus";
import { clearHits, setHits, setStage } from "@/lib/field-state";
import { prepare, search, STAGES, type Outcome } from "@/lib/retrieval";
import { marker } from "@/lib/confidence";

/** Suggestions that all return real results, so the first try never fails. */
const EXAMPLES = [
  "reciprocal rank fusion",
  "row-level security",
  "ONNX model size",
  "time-zone drift",
];

/** Milliseconds each pipeline stage is held before the next one starts. */
const STAGE_MS = 130;

/**
 * The retrieval interface.
 *
 * The honesty here is deliberate and load-bearing. It says "keyword matching"
 * in the interface because that is what it is; there is no backend on this
 * page, and faking an embedding search would contradict the exact discipline
 * the projects below are about. What it does keep from the real system is the
 * part that matters: a query it cannot support returns nothing, and says so.
 */
export function CommandBar() {
  const { chunks, clusters } = useMemo(buildCorpus, []);
  const deps = useMemo(() => prepare(chunks, clusters), [chunks, clusters]);

  const [query, setQuery] = useState("");
  const [outcome, setOutcome] = useState<Outcome>({ kind: "empty" });
  const [stageIndex, setStageIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const run = useCallback(
    (raw: string) => {
      clearTimers();
      const result = search(raw, deps);

      if (result.kind === "empty") {
        setOutcome(result);
        setStageIndex(-1);
        setStage(null);
        clearHits();
        return;
      }

      // Walk the four stages the real backend emits before showing anything.
      // It is theatre, but it is honest theatre: these are the actual stage
      // names, in the actual order, and the work really does happen.
      STAGES.forEach((stage, i) => {
        timers.current.push(
          window.setTimeout(() => {
            setStageIndex(i);
            setStage(stage);
          }, i * STAGE_MS),
        );
      });

      timers.current.push(
        window.setTimeout(() => {
          setStageIndex(-1);
          setStage(null);
          setOutcome(result);
          setHits(result);
        }, STAGES.length * STAGE_MS),
      );
    },
    [deps],
  );

  useEffect(() => clearTimers, []);

  // "/" focuses the bar from anywhere, the way a search-first tool behaves.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "/" && document.activeElement !== inputRef.current) {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement === inputRef.current) {
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const reset = () => {
    clearTimers();
    setQuery("");
    setOutcome({ kind: "empty" });
    setStageIndex(-1);
    setStage(null);
    clearHits();
  };

  return (
    <section
      id="ask"
      aria-labelledby="ask-heading"
      className="scroll-mt-nav border-y border-border bg-background/70 backdrop-blur-sm"
    >
      <div className="container py-14">
        <h2 id="ask-heading" className="rule-label mb-6">
          <span>02</span>
          <span>Ask the corpus</span>
        </h2>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(query);
          }}
          className="flex items-center gap-3 border-b border-border pb-3"
          role="search"
        >
          <span aria-hidden="true" className="font-mono text-sm text-dimmer">
            ›
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (event.target.value.trim() === "") reset();
            }}
            placeholder="What do you want to know about this work?"
            aria-label="Search the corpus"
            className="w-full bg-transparent font-mono text-base text-foreground outline-none placeholder:text-dimmer"
            spellCheck={false}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={reset}
              className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dimmer hover:text-foreground"
            >
              clear
            </button>
          )}
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dimmer">
            Keyword matching over {chunks.length} chunks. Not embeddings —
            there is no backend here, and this page does not fake one.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => {
                setQuery(example);
                run(example);
              }}
              className="border border-border px-3 py-1.5 font-mono text-[0.7rem] text-dim transition-colors hover:border-foreground hover:text-foreground"
            >
              {example}
            </button>
          ))}
        </div>

        <Stages index={stageIndex} />
        <Results outcome={outcome} />
      </div>
    </section>
  );
}

function Stages({ index }: { index: number }) {
  if (index < 0) return null;
  return (
    <ol
      className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.16em]"
      aria-live="polite"
    >
      {STAGES.map((stage, i) => (
        <li
          key={stage}
          className={i <= index ? "text-foreground" : "text-dimmer opacity-40"}
        >
          {i < index ? "✓ " : i === index ? "· " : "  "}
          {stage}
        </li>
      ))}
    </ol>
  );
}

function Results({ outcome }: { outcome: Outcome }) {
  const { clusters } = useMemo(buildCorpus, []);
  const labels = useMemo(
    () => new Map(clusters.map((c) => [c.id, c.label])),
    [clusters],
  );

  if (outcome.kind === "empty") return null;

  if (outcome.kind === "no-evidence") {
    return (
      <div className="mt-8 border-l-2 border-foreground/30 pl-5" aria-live="polite">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dimmer">
          No evidence
        </p>
        <p className="mt-2 max-w-2xl font-display text-2xl italic leading-snug text-foreground">
          {outcome.reason}
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-dim">
          This is the behaviour, not a failure of it. The same rule runs in SEC
          Document Copilot below, and it is the rule the whole project was built
          around: an unsupported answer is worse than no answer.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8" aria-live="polite">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dimmer">
        {outcome.hits.length} passage{outcome.hits.length === 1 ? "" : "s"} ·
        fused across {outcome.clusters.length} source
        {outcome.clusters.length === 1 ? "" : "s"}
      </p>

      <ul className="mt-4 divide-y divide-border border-y border-border">
        {outcome.hits.map(({ chunk }) => {
          const tag = marker(chunk.claim);
          return (
            <li key={chunk.id} className="flex gap-5 py-4">
              <a
                href={`#${chunk.cluster}`}
                className="link-underline shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dimmer"
              >
                {labels.get(chunk.cluster) ?? chunk.cluster}
              </a>
              <p className="text-sm leading-relaxed text-dim">
                {chunk.text}
                {tag && (
                  <span className="ml-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-dimmer">
                    [{tag}]
                  </span>
                )}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-dimmer">
        Every passage above is lit in the field behind this page, with a line
        running back to it.
      </p>
    </div>
  );
}
