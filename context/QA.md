# Verification and release gates — revision 2

## Current command map

Use `REVISION_2.md` and `STATE.md`; `FOUNDATION.md` is the earlier foundation snapshot, not the current content/dependency/asset inventory. `npm ci` installs the committed lockfile. `npm run verify` runs ESLint, TypeScript, six source guards, eight component/content/runtime tests, actual Blender/GLB/poster/PDF validation and a production build. Require `npm audit --audit-level=low` to pass without suppressions. The tested dependency family is Next 15.5.24 / React 19.2 / Fiber 9 / Drei 10.

For browser checks, install `python3 -m pip install -r scripts/requirements-browser.txt` and `python3 -m playwright install chromium`. Start the built app with `npm run start -- -p 3101`, then run `ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:browser` and `ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:interactive` separately. The second command runs both interactive.py and recovery.py and preserves failure from either suite. Motion assertions inspect actual geometry and wait for convergence rather than assuming a software GPU frame rate. Evidence stays in ignored `test-results/atelier/` and CI artifacts.

## Regression constraints

- Six projects and five roles render accurately, with original links preserved and no unsupported historical percentages promoted into measurements.
- Exactly one live PaintCanvas mounts. Fourteen protected blobs remain exact; the drawing hook allows only five nullable-reference annotations, with normalized original hash and identical emitted JavaScript verified.
- Size, opacity and tolerance tracks remain stationary across digit changes and pointer drags. Drawing coordinates, undo/redo, image import, export, keyboard shortcuts and user artwork survive resize, scrolling and effects changes.
- Contact has no submission fields or simulated success. Direct email, actual address, clipboard success/failure, LinkedIn and GitHub remain usable.
- No weather/particle layer mounts. Full content and real still images remain readable without JavaScript, WebGL, motion, storage or successful model requests.
- Real mesh actions have HTML equivalents. All six project models expose actual movable layers/rotation. A camera dragged with OrbitControls must return to its original position/zoom on Reset; a failed download must recover through Retry.

## Layout and accessibility matrix

Capture 1440, 1024, 768, 390 and 320 px layouts, loaded artwork, project/experience dialogs, simulated touch controls and 200% CSS enlargement. Check document/dialog overflow rather than hiding it with page-level clipping. Test keyboard, focus restoration, mobile Escape, skip link, native anchors and explicit controls. Respect live OS reduced-motion preference and persist manual reduction when storage is available.

Measure the rendered primary text/background pairs in all three palettes against 4.5:1. This is a bounded contrast check, not full WCAG certification. Test physical Safari/iOS when a real device is available; explicitly distinguish CI WebKit, emulation and physical-device evidence.

## Performance and caching

Core content and hero poster appear before optional 3D. Lazy-load artwork/models, share cached parsed resources across nine models, use one active WebGL surface and pause idle/offscreen/hidden-tab rendering. Reserve dimensions. Verify immutable headers only on fingerprinted assets, revalidation on manifest/PDF paths, zero-transfer warm model reloads and no automatic model requests under Save-Data or OS reduction.

Asset budgets are enforced by `npm run test:assets`: real byte counts, hashes, model structure, named nodes/clips, triangle/primitive counts and image dimensions. Aim for lab LCP <=2.5s, CLS <=0.1 and responsive interactions with recorded conditions. Those remain goals until measured; CI software-rendered frames are not field INP or real-device FPS.

## Release decision

Review the current head and PR merge candidate, not only isolated prior branches. Record actionable defects and retain failed-run history. Check final screenshots, result JSON, audit and logs. Require current-head source/build/browser gates, a conflict-free PR and no unresolved known review blockers before calling it ready to merge. A successful build alone is insufficient. The owner retains final design/merge approval; no automated main merge or production deployment is authorized.
