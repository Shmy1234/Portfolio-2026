# The Confidence Portfolio — Design

**Date:** 2026-08-20
**Status:** approved, building
**Supersedes:** the monochrome WebGL design

## Context

Fourth visual direction. The first three — oil paint, terminal, monochrome WebGL — were all rejected, and they failed the same way: each was a *look* applied to a document. Swap the look and nothing underneath changes, which is exactly why they read as generated. Award-winning work "picks one hard idea and executes it cleanly rather than stacking effects."

The hard idea here came out of Sahil's own material rather than a moodboard. Across every project he builds systems that know what they don't know: SEC Document Copilot returns *no evidence* rather than guess, AccessiGo routes a 0.58 score to human review instead of picking, and his own documentation separates verified numbers from estimates instead of rounding up.

**So the site argues that.** Every claim renders at its real confidence, and a single control strips the page down to only what can be proven. It is a portfolio that refuses to overstate, which is both a design and a hiring argument.

A generated site can imitate a palette. It cannot hold a position.

## The integrity constraint

This concept is only worth building if it is true. A confidence display that flatters is worse than no confidence display, because it fails at the one thing it claims to do.

Therefore:

1. **No claim appears without a real confidence level and real evidence.** Where evidence does not exist, the site says so rather than omitting the row.
2. **The grounding-benchmark project is not on the site.** It was chosen as a companion project but has not been built. Showing it would break rule 1 on the front page.
3. **The counter is computed from the data**, never authored. It cannot drift from what the page actually contains.

## The mechanic

**Four confidence levels.** `verified` is measured and traceable. `estimated` is an honest approximation, usually resume-derived. `team` is a real outcome that others also caused. `unproven` covers anything asserted with no artifact behind it.

**Confidence is visual, not a footnote.** Verified claims sit at full contrast in ink. Estimated claims render unstable — lower contrast, dashed rule beneath, marked `est.` Team outcomes are drawn as shared. The reader can see the epistemic status before reading the number.

**One control: "only what's proven."** Flipping it guts the page honestly. The 80% automation, the 30% latency reduction, the 50+ defects all strike through and recede, leaving 222 tests, 25 filings, 98% accuracy, 44MB→14.1MB, 14,382 lines. Staggered, so you watch it happen.

**Every claim carries its own evidence.** Hover or focus a metric and it names its source — "backend suite at the end of the LangGraph migration", "local git history, non-merge commits, backup branches excluded", "estimated from the resume summary; not independently measured."

**A ledger in the header.** *"31 of 47 claims on this page are independently verifiable."* Computed at render from the same data the page draws from.

## Visual direction

An **audited document**, set well. Not a dashboard and not a moodboard.

- **Ground:** warm paper, light by default. Deliberately opposite the last build, and correct for a document.
- **Colour is functional only.** Ink for verified, ochre for estimated, slate for team. No decorative colour anywhere. Every hue on the page means something, which is the only kind of colour a site like this can justify.
- **Type:** Newsreader for prose at generous size; JetBrains Mono for data, labels and evidence. Prose reads, data is inspected.
- **Structure:** visible hairlines, a wide evidence margin, numbered claims. The furniture of a report.
- **Motion:** one moment only — the toggle. GSAP staggers the strike-through. Everything else is still.

No WebGL. `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier` and `lenis` are removed. GSAP stays for the one animation that carries meaning.

## What survives

- All content and the corrected facts (email, GPA 3.54, May 2028).
- `public/resume.pdf`.
- The demo panels. A recorded run of the system is *evidence*, which is precisely on-concept: SEC Copilot refusing on camera is the site's thesis demonstrated rather than asserted.
- The `claim` tags already on every metric — they become load-bearing instead of ornamental.

## Architecture

`src/lib/confidence.ts` is pure and holds the whole model: the levels, the ledger count, the filter. It has no React in it, so the rules that matter are unit-testable and cannot quietly drift.

```ts
type Confidence = "verified" | "estimated" | "team" | "unproven";
countClaims(metrics): { total: number; verifiable: number }
isVisibleUnder(level, provenOnly): boolean
```

`ConfidenceProvider` holds one boolean. `<Claim>` renders a metric at its level and owns the evidence reveal. `<ProofToggle>` and `<Ledger>` read the same context. Sections stay server components; only these three cross into the client.

Metrics gain a required `evidence` field, so a new claim cannot be added without stating where it came from — the type system enforces the concept.

## Testing

`confidence.test.ts`, against the real data:

- Every metric in `portfolio.ts` has non-empty evidence. This is the rule the whole design rests on, so it is a test rather than a habit.
- The ledger count matches a hand count of verified metrics.
- `provenOnly` hides exactly the estimated, team and unproven claims and nothing else.
- No metric carries a confidence level outside the four.

Demo tests carry over unchanged.

## Verification

`next build`, `eslint`, `vitest` all clean. By hand: the toggle strips and restores correctly, every metric reveals evidence on hover and on keyboard focus, the ledger matches reality, light and dark both read, mobile has no horizontal overflow, and all content is present in the server-rendered HTML with nothing hidden behind JavaScript.
