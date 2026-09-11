# Sahil Regonda — an interactive engineer’s atelier

Next.js, React, TypeScript, React Three Fiber, Three.js and Framer Motion. Watercolor project exhibits, acrylic experience studies and a comic-ink interface surround an unchanged working drawing notebook.

## Run and verify

Use Node.js 22 and the committed lockfile.

```sh
npm ci
npm run dev
# Source, types, preserved notebook hashes, content, actual asset checks and production build:
npm run verify
npm audit --audit-level=low
```

Browser checks need a built, running production server:

```sh
python3 -m pip install -r scripts/requirements-browser.txt
python3 -m playwright install chromium
npm run start -- -p 3101
# In another terminal:
ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:browser
ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:interactive
```

The read-only `Atelier integrated review` workflow records the exact candidate, dependency audit, test results and real browser screenshots. A passing suite is not a claim of field performance or physical Safari/iOS certification.

## Content and interaction

`src/data/portfolio.content.json` holds the sanitized public profile, five roles and six projects. Both downloadable résumés are generated from that record and explicitly scoped editorial bullets. No public GPA, simulated contact submission or weather overlays. Email and external links are ordinary HTML.

The studio supports mouse hits and equivalent keyboard buttons. Project and experience buttons open focus-managed exhibits with actual model layers and bounded rotation. Reduced-motion and Save-Data preferences prevent automatic model loading; static artwork and primary content remain available without WebGL. Only one 3D surface is active. The real drawing canvas is never transformed or replaced by a mesh.

## Editable assets and reproducible exports

Nine packed `.blend` sources live under `assets/source/atelier/scenes/`. Their original raster artwork and provenance are alongside them. Published GLBs and WebP posters have content-hashed filenames under `public/atelier/`; the runtime registry is generated, not hand-maintained.

With Blender 4.5.3 available on PATH:

```sh
python3 -m pip install -r scripts/atelier/requirements-assets.txt
python3 scripts/atelier/paint_textures.py --root "$PWD"
blender --background --factory-startup --python scripts/atelier/build_models.py -- --root "$PWD" --samples 24 --overwrite
python3 scripts/atelier/finish_assets.py
python3 scripts/atelier/build_resume.py
npm run test:assets
```

Only fingerprinted files get a one-year immutable HTTP cache. The asset manifest and résumé URLs revalidate; there is no service worker caching stale personal content. `.next`, dependency folders, intermediate renders and review evidence are not tracked.

Read `AGENTS.md`, `context/REVISION_2.md`, `context/QA.md` and `context/STATE.md` before changing the integration contract. The older preparation validation report remains explicitly historical. Do not merge or deploy without owner authorization.
