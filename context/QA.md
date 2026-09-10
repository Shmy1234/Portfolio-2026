# Verification and release gates

## Current command map
At the inspected baseline, package scripts are npm run dev (next dev), npm run build (next build), npm run lint (next lint), npm run start (next start). There is no test script in the inspected package.json. After installing the lockfile, use the actual installed TypeScript for a type check (for example npx tsc --noEmit with no automatic package installation). Do not assume lint/build passes; inspect ESLint configuration compatibility and record failures. No unrelated dependency upgrades to silence errors.

`node --test scripts/check-atelier-baseline.test.mjs` is a lightweight source-level guard for the requested removals. It is NOT browser/E2E coverage or a full TypeScript/build check. The foundation should add real tests with one coordinated runner configuration.

## Baseline preservation
- All four project IDs and four experience entries still render with accurate data and working source/demo anchors.
- PR #2's slider-width stability must survive: size/opacity/tolerance tracks remain fixed when values change digits, and dragging does not move the track or neighboring controls.
- Draw, color pick, shapes, undo/redo, image import, clipboard/export and keyboard shortcuts; user art survives resize, scroll and decorative animation. Check outside-canvas shortcuts do not block ordinary page controls.
- Only one PaintCanvas mounted; no hidden duplicate renderer holding the same actions/listeners.
- No contact input fields, fake success toast, simulated send, network submission or console logging of visitor messages. Mailto, actual address, clipboard success/failure and external links are usable.
- No FallingLeaves/Rain/Snow mount, generic weather layer or particle replacement.

## Browser matrix
Capture actual screenshots at 1440x900, 1024x768, 768x1024 and 390x844; check narrow 320px without horizontal overflow. Compare to the approved mockup for art direction, not wrong generated text. Test 200% zoom, long labels and keyboard navigation. Test at least available desktop Chromium and a Safari/iOS target when available; report untested browsers.

## Accessibility
One h1; semantic sections/headings; visible focus; skip link; meaningful link text; decorative artwork hidden from assistive technology; useful alt text for informative images. Target WCAG AA text contrast; measure actual rendered combinations, not token values alone. Reduced motion and visible reduce-effects toggle remove parallax, scrub motion and loops while preserving content. Touch interactions cannot depend on hover. Model failure or unavailable WebGL must still leave a complete, usable portfolio. No animation requirement to read copy or reach contact.

## Runtime and performance: provisional targets
Core content and hero poster visible before optional 3D. Lazy-load below-fold artwork/models. Use one active hero WebGL context; no full-screen continuously repainted textures. Stop offscreen/hidden-tab render work and dispose obsolete resources. Reserve image/model aspect ratios to avoid layout shifts.

Aim for lab LCP <=2.5s, CLS <=0.1 and responsive interactions, with recorded device/throttling/commit and multiple runs. INP is primarily a field metric; do not report a Lighthouse interaction proxy as measured INP. These are goals, not current results. Render budgets in ASSETS.md likewise need measurement.

## Review protocol
Record base/head SHA, task revision, exact file/symbol and reproducible failure for each blocker. Distinguish defects, missing evidence and optional polish. Test the integrated commit even when individual branches pass. Do not invent a visual inspection from source code alone. A generated mockup is not evidence that the website renders correctly. A reviewer chat using the author's GitHub account does not count as a separate approving identity.

## Definition of done
Source checks, available lint/type/build tests and real browser checks pass or outstanding pre-existing failures are explicitly accepted by the owner; exported assets load in the target renderer; all content/fallback/reduced-motion paths verified; motion visibly matches the storyboard without notebook regressions; contact is honest; no leaked secrets/build outputs. Owner sees preview screenshots and approves the final PR before main is merged or a production deployment is initiated.
