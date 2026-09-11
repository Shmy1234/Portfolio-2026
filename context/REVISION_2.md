# Approved integrated redesign — revision 2

Owner approval: implement the entire redesign in one delivery, choose remaining creative details, prioritize 3D interaction, performance and caching over exact mockup fidelity. Watercolor projects; acrylic experience/background art; comic-ink interface. Cursor, scroll and click interactions. No public GPA, weather particles or simulated contact form. Preserve the notebook/slider fix. Publish a PR to main; do not merge or deploy.

Implementation branch: `feat/atelier-interactive-v2`. Read main base: `6ae8a68ff393562e07e0f16336186d088de409b7`. The earlier six-worker branches were still at `ae62e90c...`; no open PR existed at initial inspection. This branch does not reset or write those branches. Revision 2 supersedes revision 1's pending-assets and four-employer/four-project requirements. No worker is auto-launched or background-monitored.

## Decisions delegated by the owner

Use a compact sculptural studio rather than a navigable room. Keep natural document scrolling, accessible HTML controls for every mesh action, bounded pointer tilt, demand-rendered WebGL and real static posters. Use the existing sunset avatar unchanged. The metaphor is not an assertion that Sahil is a professional painter. No purchased assets, no sound or forced camera journey. Software engineering with applied AI is the first-screen position.

Nine Blender scenes: hero desk, six project exhibits, acrylic easel, sketchbook. Hero meshes respond to laptop, lamp, paint and cover actions; project/experience clicks open a keyboard-accessible object-study dialog. Six project cards stay in the reading order. One active WebGL surface, deferred model loading, shared parsed-model cache, fingerprinted long-lived HTTP cache, optional Save-Data loading, reduced-effects and no-WebGL/error fallback.

## Content basis

The attached September 5 current-update sections, Claims and Evidence Guide, supplied SWE résumé and September 10 Seagulls record are the source. `src/data/portfolio.content.json` is the public, sanitized record used by page content and generated SWE/AI PDFs. Full employer internal audit details are intentionally not copied into public assets.

Five roles: Seagulls, Applied Optimal, Inclusifai, PashMotors, Ontario Inc. Seagulls is current; completion hardening is in progress. Applied 28 merged PRs are user-confirmed; 148 is authored test declarations, not a freshly passing suite. No historical unsupported percentage estimates. Ontario's official title is AI Engineering Intern; DoorDash was co-led.

Projects: SEC Document Copilot, AccessiGo, SkillSnapAI, Pathfinder Mastery, Trial of the Knight, Dungeon Runner. Original four links are retained. SkillSnap and Pathfinder repository READMEs supply implemented scope; unknown dates are omitted. AccessiGo is a team project for entrance/non-entrance classification, not accessibility certification. Artifact reduction is approximately 67%, 44.4 MB to 14.8 MB. Public SEC capabilities remain version-neutral; the separately described LangGraph/222-test version is not conflated with the inspected PydanticAI public source.

## Verification contract

`npm ci`; `npm run verify` (ESLint, TypeScript, six source guards, component/content tests, real asset validation, production build); `npm run test:browser`; `npm run test:interactive` (both interactive and recovery suites); `npm audit --audit-level=low`; `git diff --check`.

Fourteen original notebook/control blobs remain byte-for-byte exact. The drawing hook differs only in five nullable-reference type annotations required by React 19; tests compare its normalized original hash and identical emitted JavaScript. Revision 1's frozen content fixture was replaced by explicit revision 2 content assertions because the owner required factual updates and new entries. Browser tests cover five roles/six projects and delivered assets; drawing, slider, undo/redo, export, keyboard, storage and reduced-motion checks remain.

Before merge, inspect actual CI screenshots and per-check results for the integrated candidate. Software-rendered CI is not a physical Safari/iOS device test or a field performance study. Do not invent pass results, deployment URLs, 100% accessibility certification or permanent absence of all possible defects. PR #5 and its current-head evidence determine readiness.
