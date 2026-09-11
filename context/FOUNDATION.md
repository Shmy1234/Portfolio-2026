> Historical revision 1. For the approved integrated implementation, use `REVISION_2.md`. New art, five employers, six projects, no public GPA and delivered assets supersede conflicting requirements below. Other worker branches are not modified.

# Implemented foundation contracts

Requirements revision: 1. Contract revision: 1. Coordinator: Chat 1.
Read live `context/STATE.md` on `design/atelier-redesign-plan` for the launch gate and exact accepted code SHA. This file does not independently open the gate.

## Composition and ownership
`src/screens/Index.tsx` mounts, in order: `ScrollRevealIntro`, `HeroSection` (ABOUT only), `ExperienceSection`, `ProjectsSection`, `CreativeLabSection`, `ContactSection`. Navbar is immediately usable; no scroll gate. `#intro` is the home anchor (there is no second `#home`). Remaining IDs: `about`, `experience`, `projects`, `notebook`, `contact`. `main-content` is the skip-link target. Only the intro owns an h1. Do not change these IDs or add duplicate mounts.

Section components retain no-required-prop signatures. `ScrollRevealIntroProps.onScrollComplete?: () => void` remains compatible and currently runs only on the explicit Explore link; it is not a loading callback or reading gate. The existing notebook is extracted, not replaced. All four employers/projects and their dates, metrics and qualifiers remain unchanged. Biography and chatbot identity/contact copy derive from `src/data/portfolio.ts`.

## Theme and effects
Shared stylesheet: `src/styles/atelier-foundation.css`, imported after existing `src/index.css` in the root layout. Both files are coordinator-owned. No package or font migration. `--atelier-paper`, `--atelier-raised`, `--atelier-navy`, `--atelier-terracotta`, `--atelier-ochre`, `--atelier-teal`, `--atelier-sage` are HSL triplets for the approved immutable pigment palette. Existing semantic Tailwind tokens map to appropriate readable surfaces/ink. Text teal is intentionally darker than the decorative pigment in light palettes. Existing autumn/night/winter state IDs are retained; visible labels are Warm paper / Evening ink / Cool paper, never weather effects.

Other tokens: `--atelier-nav-height`, `--atelier-space-section`, `--atelier-reading-width`, `--atelier-duration`, `--atelier-ease`. Workers use scoped CSS/modules and these tokens, not new global resets.

Import `EffectsProvider`, `useEffects` from `@/contexts/EffectsContext`. Provider is already installed. `useEffects()` returns `preference`, `setPreference`, `reduceEffects`, `systemReducedMotion`, `hydrated`. Preference is `system | reduced`; storage key `atelier:effects:v1`. OS reduction always wins. SSR and first hydration are conservatively reduced. Manual choice persists when storage is allowed; blocked storage still supports an in-memory choice. Media-query and storage listeners are cleaned up. `html[data-effects]` and Framer MotionConfig follow the same effective state. Never force an override of the OS or use local storage during render.

Use existing `framer-motion`, not `motion/react` or a new scheduler. No particle/weather layer. Root/main and the notebook drawing plane stay untransformed.

## Working motion/scene exports
`@/components/atelier/motion` exports `AtelierReveal`, `InkReveal`, `WatercolorReveal`, `PaperLift`. Each accepts `HTMLAttributes<HTMLDivElement>` plus `disabled?: boolean`, renders children immediately, and has no animation dependency for content visibility. These are working static stubs, not finished choreography. Chat 5 may enhance them without breaking signatures. Keep one stable component type; never key/remount content on preferences or scroll.

`@/components/atelier/scene/AtelierScene` accepts `{ className?: string }` and currently renders a static designed fallback. Chat 5 owns enhancement, load errors, visibility lifecycle and optional WebGL; no model request occurs in FOUNDATION.

`@/components/atelier/shared/AtelierArtwork` is coordinator-owned. Props: `asset: AtelierImageAsset`, optional `className`, `priority`, `decorative`. It reserves dimensions, renders a DOM paper placeholder while pending, requests only ready images and returns to its placeholder on error. It does not invent exported assets. Worker sections can consume it now.

## Asset registry and delivery
`@/lib/atelier/assets` exports `ATELIER_ASSET_PATHS`, `atelierAssets`, `canLoadAsset`, and types `AtelierImageAsset`, `AtelierModelAsset`, `AtelierDeliveryManifest`. Status is `pending | ready`. All assets are pending at foundation. A pending URL is a contract, NOT permission to fetch it.

Frozen public paths:
- Hero model `/models/atelier/atelier-desk.glb` and poster `/art/atelier/atelier-desk-poster.webp`.
- Project art `/art/projects/accessigo.webp`, `/art/projects/sec-document-copilot.webp`, `/art/projects/trial-of-knight.webp`, `/art/projects/dungeon-runner.webp` (all 16:10).
- Artist delivery manifest `/art/atelier/manifest.json` (not present until delivered).

Chat 2 owns those actual files and the delivery manifest; Chat 1 owns the runtime registry and marks reviewed assets ready during integration. Workers do not import or preload missing GLBs. Manifest schema v1 requires requirements revision, exporter version, file paths, byte counts, SHA-256, creator/license/source; add real dimensions, triangles/materials/textures, nodes, bounds and rotation for applicable assets. Editable `.blend` lives in `assets/source/atelier/`, never public.

`@/lib/atelier/contracts` exports revision constants, `ATELIER_SECTIONS`, `AtelierSectionId`, `ATELIER_MODEL_NODES`, `ATELIER_MODEL_SPACE`. Required root `AtelierRoot`; optional `LaptopLidPivot`, `BrushSweepPivot`, `Palette`, `WaterJar`, `SketchbookHinge`. glTF Y-up, floor y=0, centered footprint, target width4. Do not claim node/export verification until a real model is delivered.

## Notebook invariant
Exactly one `PaintCanvas` mounts in `CreativeLabSection`. Existing PaintCanvas, slider, ColorPanel, ToolPalette, CanvasActions, drawing hook and canvas library blobs are frozen by `scripts/fixtures/notebook-baseline.json` against PREP `d9d0cbbc6b7cd43583810f120ccfcc636201f5e6` (which includes PR #2).

The wrapper has no transforms even when idle. Chat 4 may decorate siblings, never rotate/scale the active drawing plane or its ancestors on draw/focus/slider drag. Do not remount on scroll, clear on resize, add sample user art automatically, or silently rewrite the engine. A reproduced engine defect needs a regression test and explicit coordinator approval before updating the hash fixture. Keep keyboard inputs and slider tracks stable.

## Executable test contract
Use Node22 with the existing package-lock:

```sh
npm ci
npm run lint
npm run typecheck
npm run test:source
npm test
npm run build
# All five checks above, including the production build:
npm run verify
```

`lint` uses installed ESLint's existing flat config directly. `next lint` at PREP exits1 at a configuration prompt; it is not the lint gate. No lint rules were disabled. Two pre-existing empty-interface errors are corrected with equivalent type aliases. `build` alone does not stand in for lint. Test-only TS transpilation uses the installed TypeScript; `typecheck` and `build` remain separate real gates. Node source/component tests live under `tests/atelier/*.test.mjs`; Chat 6 owns new tests there after acceptance.

Browser checks (not part of `verify`, require a running production server):

```sh
python3 -m pip install -r scripts/requirements-browser.txt
python3 -m playwright install chromium
npm run start -- -p 3101
# Separate terminal in the same isolated checkout:
ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:browser
```

`CHROMIUM_PATH` optionally selects an installed Chromium. Python Playwright is pinned in its own test requirements; no JavaScript dependency or lockfile changed. Browser tests live in `tests/atelier/browser.py`, evidence in ignored `test-results/atelier/`. CI installs browser OS dependencies, runs a clean build and all checks against the exact candidate; it has read-only repository permissions and no deployment step. Local browser policies may prevent execution; report NOT RUN rather than changing administrator policies.

Tracked `.next` is untouched in Git. CI removes it only in its disposable checkout before building. Do not commit fresh output, dependency directories, screenshots, caches or credentials. Review performance, security and final artwork separately from this foundation gate.

## Dispatch
Follow PLAN.md's exact ownership. Worker branches are created only after acceptance and point to the code SHA, not a later readiness-document commit. Before starting, read live integration STATE and verify the accepted SHA is your branch base. Chats 2–5 stay separate; Chat 6 reviews PREP read-only and the exact accepted candidate. No chat was auto-launched or monitored by these files. Chat 1 pauses section implementation after publishing the handoff.
