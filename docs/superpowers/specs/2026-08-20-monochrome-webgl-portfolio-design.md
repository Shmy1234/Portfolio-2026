# Monochrome WebGL Portfolio — Design

**Date:** 2026-08-20
**Status:** implemented
**Supersedes:** the terminal design (`terminal-rebuild` branch, current `HEAD`)

## Context

This is the third visual direction for Sahil's portfolio. The first was a Van Gogh oil-paint theme with seasonal weather particles; it was outdated. The second was a terminal-first site; it shipped, worked, and was rejected on sight.

Both failures share a cause: the direction was chosen from written descriptions. Words like "editorial" and "terminal-native" are cheap and mean different things to different people, and I let them stand in for a look. This time the direction came from the user with concrete references — [Lenis](https://github.com/darkroomengineering/lenis), [GSAP](https://github.com/greensock/GSAP), [Vanta](https://github.com/tengbao/vanta), and [react-bits](https://github.com/DavidHDev/react-bits) — plus a specific mechanic: **everything black and white, and the cursor lights up the background and reveals software-engineering easter eggs.**

**Goal:** a site that reads as designed and built by a person who cares, where the interaction itself is the craft on display. Not a template, not a toy.

## What burns, what survives

**Burns** — the entire terminal design:
`src/components/terminal/*`, `src/lib/terminal/commands.ts`, `complete.ts`, `types.ts`, `bus.ts`, their tests, `SiteHeader.tsx`, and the current section components' visual layer. The phosphor-green accent dies with it.

**Survives** — everything expensive and correct:
- `src/data/portfolio.ts` — the content, the corrected facts (email, GPA 3.54, May 2028), the `claim` tags, the margin notes.
- `public/resume.pdf`. The favicon's *geometry* survives but its color does not — the chevron is currently phosphor green, which contradicts "no hue anywhere". It gets regenerated white-on-black from the existing script.
- The demo *scripts* in `src/lib/terminal/demos.ts` — the content moves to `src/lib/demos.ts`, the terminal chrome around it does not.
- The case-study information architecture: problem → what I built → result, with claim-tagged metrics.

## Visual system

**Palette.** Pure monochrome. `--ink` (near-black `#0A0A0A`), `--paper` (`#FAFAFA`), and a gray ramp between. No hue anywhere. Light and dark both ship; dark is default because the cursor-light mechanic only reads on a dark ground.

**Type.** A large editorial serif against mono is uncommon in developer portfolios and carries the black-and-white look without extra color:
- Display: **Instrument Serif** — huge, high-contrast, italic available.
- Body/UI: **Inter**.
- Data, labels, easter eggs: **JetBrains Mono**.

Loaded through `next/font/google` so they self-host and don't flash. The pairing is one constant in `src/lib/fonts.ts`; swapping it is a one-line change.

## Layer architecture

Back to front:

| Layer | What it is | Owns |
|---|---|---|
| **Field** | Fixed full-viewport `<Canvas>` (react-three-fiber), `z-0`, `pointer-events-none` | The 3D point grid and its lighting |
| **Content** | Normal DOM, `z-10` | All text, always at full contrast |
| **Eggs** | Portal'd overlay, `z-20`, `pointer-events-none` | Easter-egg captions near the cursor |
| **Cursor** | Portal'd ring, `z-30`, `pointer-events-none` | The custom cursor and its magnet state |

Each layer reads pointer position from **one** shared source (`usePointer`, a store holding normalized `x/y` updated on `pointermove` via rAF). Four independent listeners would be four layout thrashes per frame.

## The cursor-light mechanic

The core of the design, and the part worth getting right.

The Field renders a grid of points in a custom `ShaderMaterial`. A `uPointer` uniform carries the cursor in normalized device coordinates; `uLightRadius` and `uLightStrength` control the falloff. In the fragment shader each point's brightness is a function of its distance from `uPointer` — near black at rest, rising to white inside the radius. Points also displace slightly toward the cursor in the vertex shader, so the field has depth rather than reading as a 2D gradient.

That is why this is **not** Vanta. Vanta wraps three.js and offers camera drift on mouse move; it cannot light a field from an arbitrary point because the effects are prebuilt. Same three.js cost either way, so the custom shader is strictly better here. Vanta's `NET` and `TOPOLOGY` remain the visual reference.

Hovering a registered easter-egg hotspot raises `uLightStrength` briefly — the background *flares* — which is the "lights up" behaviour the user asked for, driven by the same uniform rather than a second system.

## Easter-egg subsystem

`src/lib/easter-eggs.ts` is plain data, keyed by a hotspot id, so it is unit-testable and the components stay dumb:

```ts
interface EasterEgg { id: string; caption: string; }
```

A `<Hotspot eggId="...">` wrapper registers hover/focus and asks the Eggs layer to show the caption near the cursor. Captions are monospace text in the dark. No images, per the chosen intensity.

Content drawn from current developer culture rather than generic listicles — 2026's material is the AI-slop backlash. "Vibe coding" was Collins' 2025 word of the year, "slop" was Merriam-Webster's, and developers began listing **"Vibe Code Cleanup Specialist"** on LinkedIn.

| Trigger | Caption |
|---|---|
| `222 tests` | green means don't touch it |
| any **est.** metric | source: trust me bro |
| `14,382 lines` | 99 little bugs in the code |
| LangGraph / LangChain chip | vibe code cleanup specialist |
| DoorDash contribution | it works on my machine (and the AI said it'd work everywhere else) |
| `5.96e-08` drift | nobody has ever checked this number. you just did |
| Ontario Inc Bash line | the script is 400 lines and 380 of them are `set -euo pipefail` |
| Migration 035 collision | two people, one version number, zero communication |
| `0.58` uncertain door | the model said "maybe" and meant it |
| Résumé link | yes, the dates are real |

The table is a sample; twelve to fifteen ship. They are discoverable, never announced.

## Motion subsystem

Lenis drives scroll, synced to the GSAP ticker rather than running its own rAF — the documented pairing, and it keeps everything on one clock:

```jsx
<ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
// gsap.ticker.add((time) => lenisRef.current?.lenis?.raf(time * 1000))
// gsap.ticker.lagSmoothing(0)
```

ScrollTrigger drives section reveals. SplitText animates display headlines per character. Both are free: Webflow acquired GreenSock and made **all** GSAP plugins free for commercial use in May 2025. React integration uses the `useGSAP` hook from `@gsap/react`, which handles cleanup on unmount.

react-bits is **not** a dependency — it is copy-in source in the shadcn mould. The specific effects worth porting (magnetic hover, click spark, image trail) get pulled into `src/components/motion/` and adapted to the monochrome palette.

## Demos, re-homed

The scripted playback survives; the shell does not. `src/lib/demos.ts` keeps the step data unchanged. `<DemoPanel>` is an inline black panel inside each case study that plays the sequence on scroll-into-view, with a replay control.

Both demos keep their point. SEC Copilot still ends on **✗ no evidence**; AccessiGo still routes the 0.58 door to human review. Both still open with `replaying a recorded session · this page has no backend`, because the page still has no backend.

## Constraints

These are requirements, not nice-to-haves.

1. **Content is never gated behind hover.** The cursor light reveals background and jokes only. Body text sits at full contrast at rest. A recruiter who never moves the mouse reads everything; so does a screen reader. Violating this is the one way to land worse than the terminal.
2. **`prefers-reduced-motion`** disables Lenis smoothing, converts ScrollTrigger reveals to instant, and freezes the Field to a static frame. Easter eggs still reveal on hover — that is interaction, not motion.
3. **Touch has no hover.** Below the `hover: hover` media query the custom cursor and Field pointer-tracking do not mount. Easter eggs become tap-to-reveal on their hotspots. The site must be complete without a single egg firing.
4. **No WebGL, no problem.** If context creation fails, the Field renders nothing and the page keeps its flat `--ink` ground. Detection happens before mount; no error boundary theatre.
5. **Field is `pointer-events: none`** and never intercepts clicks, selection, or scrolling.
6. **Keyboard reaches everything.** Hotspots are focusable where they wrap interactive content; focus fires the same reveal as hover.

## Performance budget

three.js is roughly 150 KB gzipped and was deliberately removed in the previous build. Adding it back is a real cost, accepted because the 3D layer *is* the design.

- One `<Canvas>` for the whole page, mounted once, never remounted.
- One `BufferGeometry` of points; no per-frame allocation.
- `dpr={[1, 2]}` capped; `frameloop="demand"` is **not** used (the field animates continuously), but the rAF pauses via `IntersectionObserver` when the canvas is off-screen and on `visibilitychange`.
- Target: 60fps desktop, no jank on scroll. If the field costs more than ~4ms/frame, point count drops before anything else.

## File layout

```
src/lib/fonts.ts              display/body/mono constants
src/lib/pointer.ts            shared normalized pointer store
src/lib/easter-eggs.ts        egg data, keyed by hotspot id
src/lib/demos.ts              demo scripts (moved from lib/terminal)

src/components/field/Field.tsx        r3f canvas + shader material
src/components/field/pointGrid.glsl.ts vertex/fragment source
src/components/cursor/Cursor.tsx      custom cursor + magnet
src/components/eggs/EggLayer.tsx      caption overlay
src/components/eggs/Hotspot.tsx       registers a trigger
src/components/motion/SmoothScroll.tsx Lenis + GSAP ticker sync
src/components/motion/Reveal.tsx      ScrollTrigger wrapper
src/components/motion/SplitHeading.tsx SplitText display headline
src/components/demo/DemoPanel.tsx     inline replay panel

src/components/sections/*             rebuilt against the new system
```

## Dependencies

| Package | Why | Cost |
|---|---|---|
| `three`, `@react-three/fiber` | the Field | ~150 KB gz |
| `lenis` | scroll feel | ~7 KB gz |
| `gsap`, `@gsap/react` | ScrollTrigger, SplitText | ~50 KB gz |

Removed: `framer-motion`, since GSAP takes over motion entirely. Net bundle change is roughly +160 KB gz.

## Testing

Vitest continues, retargeted:

- `easter-eggs.test.ts` — ids unique, no empty captions, every id referenced by a `Hotspot` exists in the registry (guards against a typo silently disabling an egg).
- `demos.test.ts` — survives the move intact: slugs match project ids, every step has a sane delay, the SEC demo ends on a refusal, AccessiGo routes 0.58 to human review, `bar()` clamps.
- `pointer.test.ts` — normalization maps viewport corners to the expected NDC range.

Terminal command tests are deleted with the terminal.

Shader and canvas behaviour is verified by hand in a browser; unit-testing WebGL output would cost far more than it returns.

## Verification

- `npm run build` clean, `npm run lint` clean, `npm test` green.
- By hand: cursor light tracks and flares on hotspots; every egg fires; scroll feel is smooth without hijacking; demos play on scroll-into-view and replay.
- **Reduced motion on** — field frozen, no smoothing, content intact.
- **Mobile 390px** — no cursor layer, no horizontal overflow, eggs tap to reveal.
- **WebGL disabled** — page still reads correctly on flat ink.
- Keyboard-only pass reaches every link, hotspot, and replay control.
- Lighthouse on the built site; note the performance delta from three.js honestly rather than hiding it.

## Risks

- **three.js cost** is real and accepted. If Lighthouse performance lands below ~70 on mobile the Field should not mount below the `hover: hover` breakpoint at all.
- **Memes age.** The AI-slop jokes are current in 2026 and will date. They live in one data file for exactly that reason.
- **A monochrome site lives or dies on typography and spacing.** With no color to lean on, the type scale and rhythm have to carry the whole thing.


---

## Deviations from this spec, as built

Recorded here rather than quietly absorbed.

1. **Easter eggs are desktop-only.** The spec promised tap-to-reveal on touch.
   Built, that meant tapping body copy to summon a joke, which fights scrolling
   and fires by accident. Constraint 3 already required the site to be complete
   without a single egg firing, so touch simply gets no eggs. Nothing is lost
   but decoration.

2. **The field is lazy-mounted**, which the spec did not call for. `three` is
   ~150 KB gzipped and the field already refuses to run without WebGL and a
   fine pointer, so there was no reason to ship a 3D engine to a phone.
   `next/dynamic` behind the capability check took first load from 364 KB to
   154 KB.

3. **No `IntersectionObserver` pause on the canvas.** The spec asked for one.
   The canvas is `fixed inset-0`, so it is never off-screen, and browsers
   already stop `requestAnimationFrame` on a hidden tab. The observer would
   have been dead code.

4. **The demo panel lays out its full transcript from the start** and fades
   lines in, rather than appending them. Appending grew the panel ~190 px
   mid-play, which moved every `ScrollTrigger` below it and fired those
   reveals against stale positions. A side effect is that the transcript is
   now server-rendered, so it reads without JavaScript.

5. **`Hotspot` renders *as* its element** rather than wrapping one. A wrapper
   `<span>` between `<dl><div>` and `<dd>` is invalid HTML and breaks the
   term/description association for screen readers.

## Verified

`next build` clean, `eslint` clean, 34 tests green. Checked by hand in a
browser: cursor light tracks and flares, every egg fires with its own caption,
Lenis scroll and `ScrollTrigger` reveals fire, both demo panels play and hold a
stable 577 px height throughout, light and dark both read, mobile at 390 px has
navigation and no horizontal overflow. All page content is present in the
server-rendered HTML with no hidden inline styles, so nothing is gated behind
JavaScript, animation, or hover.
