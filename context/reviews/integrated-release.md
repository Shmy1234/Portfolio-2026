# Integrated release review — PR #5

Requirements: revision 2. Base: `6ae8a68ff393562e07e0f16336186d088de409b7`. Review target: current `feat/atelier-interactive-v2` head and its PR merge candidate. This is an implementation self-review with executable evidence, not an independent approving GitHub identity. No main merge or production deployment is performed.

## Findings, repairs and regression contracts

| Finding | Repair | Required proof |
| --- | --- | --- |
| Original Next App Router/React/Fiber mismatch prevented real model rendering | Coherent React 19.2, Fiber 9, Drei 10 and patched Next 15.5.24 lockfile; nullable-ref/calendar adapter fixes | Clean install, type/build, actual rendered triangles and mesh actions, no unexpected page errors |
| Decorative geometry and notebook action row overflowed narrow viewports | Bound decorative SVG/pseudo geometry; wrap existing action controls without changing their runtime | 1440, 1024, 768, 390 and 320 px checks; unchanged notebook coordinates and slider width |
| CSS enlargement stranded desktop grids/navigation in narrow reading space | Local inline-size container queries for hero, sections and header; no clipping of readable content | 200% CSS-zoom screenshot and document overflow assertion; this is not a claim of physical browser-zoom testing |
| Reset changed model state but did not restore an orbit-dragged camera | Refit original undeformed bounds and recreate only the orbit controller on explicit Reset; retain cached model resources | Real mouse drag, camera-position/zoom comparison, final layer and root-turn tolerances, focus restoration |
| Fixed sleeps assumed an unrealistically stable software-GPU frame rate | Poll actual geometry convergence within a bounded timeout; retain strict expected angle/position | Each of six project scenes reaches the requested angle and has genuinely separated layers; Reset returns actual transforms |
| Failure fallback had not been followed through to successful retry | Additional isolated request-abort/recovery browser scenario | The poster remains visible, failed cache entry is cleared, retry renders actual geometry and restores controls |
| Temporary assembly workflows and tracked build output remained | Remove all transport/workbench/publisher files and tracked `.next`; normal review permissions are read-only | Final file/diff review; no build caches, credentials, or write-enabled assembly workflow |

The 753c2155 candidate already passed all 14 core and 16 interactive scenarios in run 34572866088; retry passed as well. Its reset regression failed while using a fixed delay; the final regression removes that timing assumption without relaxing the expected pose. The final version requires measured convergence and then compares camera position, zoom, turn and layers. Do not report the earlier failing aggregate run as successful; consult the final current-head run linked on PR #5.

## Verification matrix

Run `npm ci`, `npm audit --audit-level=low`, `npm run verify`, then `npm run test:browser` and `npm run test:interactive` against a started production server. `verify` includes lint, type checking, six source guards, eight component/content/runtime checks, actual asset validation and the production build. The interactive command executes both suites even when the first fails and returns nonzero if either fails.

Browser coverage includes:
- One h1, all anchors, five roles/six projects, no public GPA, readable SSR/no-JavaScript content and no simulated contact form.
- Mobile menu, Escape, skip link, native anchors, explicit links and focus restoration.
- Slider digit changes/drags, drawing coordinates, undo/redo, keyboard shortcuts, resize/scroll persistence, PNG export and one unchanged canvas identity.
- All three palettes' tested primary text pairs, OS reduced-motion precedence, saved preferences and blocked storage.
- Actual Blender hero rendering, raycast mesh actions, equivalent HTML controls, idle/offscreen frame counts and one active WebGL surface.
- All six project models, real layer motion and rotation; all five experience details and shared easel; separate decorative sketchbook preserving the drawing app.
- Reused parsed models, immutable fingerprinted asset headers, zero-transfer warm model reload, revalidated manifest/PDF paths and Save-Data behavior.
- Five responsive widths, simulated touch controls, CSS enlargement, failed downloads, unavailable WebGL, context loss, successful retry and full camera reset.

Actual result files: `results.json` (14 core scenarios), `interactive-results.json` (16 interactive scenarios), `recovery-results.json` (2 recovery scenarios), `audit.json`, `candidate-sha.txt`, and production-server logs. Successful artifacts also contain actual browser screenshots for the hero, six project dialogs, experience dialog, notebook, palettes, mobile layouts, enlargement and failure/recovery states.

## Assets and content review

Nine web GLBs, nine packed editable Blender scenes and nine fingerprinted posters are included. Asset validation checks file hashes/byte counts, dimensions, actual GLB structure, named nodes/animation clips, the geometry/transfer budgets and real PDF headers. Hero transfer is 1,914,724 bytes, with 23,360 triangles and 58 exported primitives. Source `.blend` files are not browser downloads. No downloaded model, source font file or invented asset URL was added.

The supplied current résumé/document updates remain the public-content basis. Seagulls completed entry-recovery production-code work is distinguished from its ongoing completion audit. Applied's 148 count means authored test declarations, not a newly passing employer test suite. AccessiGo is a team entrance classifier with a documented ~67% artifact reduction, not accessibility certification or a substantiated 98% accuracy benchmark. SEC public-source capabilities remain separate from the newer user-described LangGraph version. Employer reports and internal unresolved security details are not copied into public assets. Both generated résumé PDFs were separately rendered and visually checked as readable, single-page documents without GPA or clipping.

## Evidence boundaries

The passing automated matrix is a merge gate, not a claim of universal defect absence or WCAG certification. Tested palette pairs are not a complete accessibility audit. CI Chromium uses software-rendered WebGL and simulated touch; physical Safari/iOS and field Core Web Vitals are not established. Real-user LCP/INP, external-service uptime and production deployment remain outside this PR's observed results. The owner retains the final design/merge decision. PR #5 contains the final exact-head status and evidence links; earlier failed runs are retained as review history.
