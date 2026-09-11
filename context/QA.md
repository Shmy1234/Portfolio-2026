# Verification and release gates

## Current command map (integrated contract revision 2)
See `FOUNDATION.md` for exact commands and `STATE.md` for the accepted code SHA.
`npm ci` installs the committed, security-remediated JS lockfile. `npm run verify` runs direct ESLint, actual TypeScript, the six PREP source guards, Node component/content tests, actual Blender/GLB/poster/PDF asset validation, and a production build. Individual commands: `npm run lint`, `npm run typecheck`, `npm run test:source`, `npm test`, `npm run build`.

Browser setup: `python3 -m pip install -r scripts/requirements-browser.txt` and `python3 -m playwright install chromium`. Start the built app with `npm run start -- -p 3101`, then in a separate terminal run `ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:browser`. Also run `ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:interactive` for the delivered 3D exhibits, cache, mesh actions, touch controls and failure paths. Checks/screenshots are generated under ignored `test-results/atelier/`. Revision 2 is one integrated delivery; the earlier worker branches are not being modified.

Baseline PREP run 34556879075: install/source/type/build passed; old `next lint` failed at an interactive config prompt. Foundation resolves the config mismatch and two existing type-only ESLint errors without disabling rules. Tests that transpile TS do not replace the separate typecheck/build gates. Revision 2 remediates the dependency graph on a patched React-18-compatible Next version and requires `npm audit --audit-level=low` to pass. Report actual audit results at the reviewed SHA; never suppress a finding to turn a run green.

## Baseline preservation
- All six project IDs and five experience entries render with accurate data and working source/demo anchors. The original four project links remain; Seagulls, SkillSnapAI and Pathfinder Mastery are added. Updated source evidence supersedes stale percentages.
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
Core content and hero poster visible before optional 3D. Lazy-load below-fold artwork/models. Use one active WebGL context shared in time between the hero and focused exhibit; no full-screen continuously repainted textures. Stop offscreen/hidden-tab render work. Reuse immutable parsed models/materials through a bounded nine-model cache; dispose renderer instances on unmount without invalidating shared cached resources. Reserve image/model aspect ratios to avoid layout shifts.

Aim for lab LCP <=2.5s, CLS <=0.1 and responsive interactions, with recorded device/throttling/commit and multiple runs. INP is primarily a field metric; do not report a Lighthouse interaction proxy as measured INP. These are goals, not current results. Render budgets in ASSETS.md likewise need measurement.

## Review protocol
Record base/head SHA, task revision, exact file/symbol and reproducible failure for each blocker. Distinguish defects, missing evidence and optional polish. Test the integrated commit even when individual branches pass. Do not invent a visual inspection from source code alone. A generated mockup is not evidence that the website renders correctly. A reviewer chat using the author's GitHub account does not count as a separate approving identity.

## Definition of done
Source checks, available lint/type/build tests and real browser checks pass; exported assets load in the target renderer; all content/fallback/reduced-motion paths verified; motion visibly matches the storyboard without notebook regressions; contact is honest; no leaked secrets/build outputs. Owner sees preview screenshots and approves the final PR before main is merged or a production deployment is initiated.
