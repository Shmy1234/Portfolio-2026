# The Retrieval Engine — design

Portfolio rebuild. The visual layer burns; the content model and the
confidence model survive.

## The idea

The site is an embedding space. Every claim in `portfolio.ts` becomes a point
in a 3D corpus. Clusters are entities — four roles, two flagship projects,
the earlier work, the awards. Navigation is retrieval rather than scrolling.

One rule drives the whole design, and it is the same rule SEC Document Copilot
was built on: **an unsupported answer is worse than no answer.** The site
applies that rule to itself.

## What makes it his

A point's brightness *is* its confidence level.

| Level | Brightness | Meaning |
|---|---|---|
| `verified` | 1.00 | Measured, artifact behind it |
| `estimated` | 0.62 | Honest approximation, never audited |
| `team` | 0.42 | Real outcome, other people also caused it |
| `unproven` | 0.22 | Asserted, nothing to point at |
| ambient | 0.12 | Corpus bulk, not a claim |

`lib/confidence.ts` already encodes these rules and is already tested against
real content. Rendering them makes the honesty visible from across the room.
Toggling "proven only" physically dims most of the sky.

## Geometry

One `THREE.Points`, one draw call.

- **Semantic points** (~4k): derived from content. A chunk's point count scales
  with its text length, so mass is meaning. Retrievable, confidence-lit.
- **Ambient points** (~38k desktop, ~7k mobile): the unretrieved bulk of a
  corpus. Dim, drifting, non-interactive. Honest to the metaphor.

Clusters sit on a golden-angle spiral down the −Z corridor so the camera can
fly through rather than past. Chunks scatter around their centroid via a seeded
hash of the chunk id — deterministic, so server and client agree and reloads
are stable.

## Hero morph

Points spell **SAHIL REGONDA** at load, sampled by rendering the text to an
offscreen canvas, reading pixel coverage, and mapping filled pixels to targets.
First scroll lerps every point from its name target to its corpus target
through a noise field. Same buffer throughout — no second particle system, no
hand-off seam.

Points beyond the sampled name count start invisible and fade in as the morph
completes.

## Camera

Lenis drives a 0→1 scroll progress. A CatmullRom curve threaded through the
cluster centroids carries the camera; each cluster is a waypoint. Arriving at
a cluster resolves its case study in the DOM layer above.

Locked on mobile and under `prefers-reduced-motion` — the field becomes ambient
backdrop and the page scrolls like a document.

## Retrieval

Hovering a cluster runs the real pipeline as animation, using the four stage
names from the SEC backend: `routing` → `searching` → `analyzing` → `validating`.

The command bar scores a typed query against the corpus using **keyword overlap,
labelled in the UI as keyword matching and not as embeddings**. A site arguing
"don't outrun your evidence" cannot fake a vector search. Below threshold it
returns the no-evidence response instead of guessing.

Scoring: token overlap weighted by inverse document frequency, fused across the
text field and the cluster label by Reciprocal Rank Fusion — the same fusion the
real project uses, at a scale where it is honest to implement directly.

## Content layer

All readable content is semantic HTML above the canvas. The 3D is navigation and
atmosphere; nothing a recruiter needs is trapped in WebGL. Ctrl-F works.

| Condition | Result |
|---|---|
| No WebGL, or `prefers-reduced-motion` | No canvas. Static editorial page. |
| Touch / mobile | Reduced points, ambient field, document scroll. |
| Desktop | Full flythrough and retrieval. |

The `h1` is present for SEO and screen readers at all times; it is visually
hidden only while the particle name is carrying it, and becomes visible whenever
the canvas does not mount.

## Files

Burned: `components/{field,sections,motion,eggs,cursor}`.

Kept: `data/portfolio.ts`, `lib/{confidence,demos,pointer,motion,easter-eggs}.ts`
and their tests, the monochrome design system in `index.css`, the type scale.

New:

```
lib/corpus.ts        chunk derivation, deterministic positioning
lib/retrieval.ts     scoring, top-k, RRF, no-evidence threshold
lib/scroll.ts        scroll progress source
lib/sample-text.ts   text → point targets
lib/field-state.ts   shared canvas/DOM state, no React re-renders
components/field/    Canvas, PointCloud, shaders, CameraRig, RetrievalLines
components/hud/      CommandBar, StageIndicator
components/sections/ rebuilt DOM content layer
```

## Testing

Vitest is configured. Unit tests cover pure logic only:

- corpus positioning is deterministic and stable across calls
- every chunk lands inside its cluster's radius
- retrieval ranks exact matches above partial ones
- the no-evidence threshold fires on a query with no support
- confidence rules still hold against real content

Shaders and camera work are verified by running the app, not by assertion.
