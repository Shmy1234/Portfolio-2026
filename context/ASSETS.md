> Historical revision 1. For the approved integrated implementation, use `REVISION_2.md`. New art, five employers, six projects, no public GPA and delivered assets supersede conflicting requirements below. Other worker branches are not modified.

# Blender and illustration production brief

## Status and pipeline
The initial scaffold includes scripts/blender/build_atelier.py, a reproducible STARTER/BLOCKOUT scene generator, not finished watercolor assets. It needs a Blender executable to produce real .blend and .glb files. Do not list output files as present before running it. Final models, optimized textures, posters and four project artworks are Chat 2's deliverables.

Use Blender for authored geometry and source scenes; export optimized glTF binary (.glb) for the existing React Three Fiber runtime. Preserve editable .blend sources outside public/, preferably assets/source/atelier/. Put published web assets under public/models/atelier/ and public/art/atelier/. Do not place .blend files in the browser bundle.

The full approved mockup is provided in the conversation, not committed in the scaffold. Attach it to the asset chat for accurate art matching.

## Models: prioritize one excellent hero over many heavy scenes
P0 — atelier-desk: a small worn-wood desktop, slightly asymmetric books, a laptop with real lid pivot, ceramic water jar, brushes, palette knife, artist palette and thick rounded paint daubs. Cream/navy/terracotta/ochre/teal palette, warm soft left light, painterly texture; not a realistic electronics product render. Optional small Toronto skyline on an easel behind it, kept subordinate to the website name.
P1 — sketchbook: closed/open cover, visible cotton-paper stack, spiral binding and hinge. Runtime decoration only; the real drawing surface remains HTML/canvas, not a texture painted into a moving 3D mesh.
P1 — correspondence: folded paper corner, ceramic or wax-like SR seal and small envelope; direct links remain ordinary HTML.
P2 — project dioramas: shallow relief entrance with ramp, paper research desk, miniature knight/platform, and dungeon arch. Prefer flattened watercolor posters for cards; do not instantiate four independent WebGL canvases.

## Proposed runtime contract; freeze in Chat 1
Primary GLB: /models/atelier/atelier-desk.glb
Poster: /art/atelier/atelier-desk-poster.webp
Root: AtelierRoot. Optional nodes: LaptopLidPivot, BrushSweepPivot, Palette, WaterJar, SketchbookHinge. Export object names exactly; check them in the actual exported file. Public coordinate contract: glTF Y-up, floor at y=0, centered footprint, target width about 4 units. Blender is Z-up; verify export orientation and scale rather than assuming a match. Rotations and bounds must be written into the manifest by the asset worker.

The starter emits atelier-starter.blend and atelier-starter.glb and is NOT the final public runtime filename. Do not change a production loader to use a nonexistent final GLB. Chat 5 builds against the documented contract with a static fallback until Chat 2 supplies a reviewed asset commit.

Suggested optional animations: SketchToPaint (mostly runtime/material reveal), LidSettle, SketchbookOpen. Avoid relying on Blender-only procedural shaders, compositor/Freestyle outlines or simulation caches to survive GLB export. Bake or recreate the relevant visual effect for the browser, then compare the exported result in the target renderer. Confirm exporter capabilities in the installed Blender version.

## Texture/material approach
Use restrained hand-painted/illustrated color textures, matte roughness and selectively baked normal detail for acrylic ridges. Reuse a small atlas where useful. Do not copy a named living artist's exact style; describe the materials and technique. Do not use unlicensed downloaded models. Record creator/source/license, generated versus authored status, dimensions and optimization commands.

## Four matching cartoony watercolor illustrations
Use consistent 16:10 crops, off-white paper, warm side light, muted palette, thin imperfect navy outlines, visible watercolor blooms, soft edge pooling and simplified storybook proportions. No baked titles, dates, logos, fake metrics or tiny text. Keep important silhouettes inside a shared safe crop. Match saturation and paper grain before polishing individual images.
1. accessigo.webp — approachable university entrance, clear gently sloping ramp, welcoming door and subtle painted route. Concept illustration, not an evaluated real entrance.
2. sec-document-copilot.webp — friendly research desk, papers, magnifier, modest charts and citation ribbons; no official seal or fabricated readable filing.
3. trial-of-knight.webp — whimsical small knight on floating stone platforms in the same watercolor treatment.
4. dungeon-runner.webp — dungeon arch, friendly stylized adventurer, tiny green slime and warm torch, rendered as watercolor rather than pixel-art screenshot.

If image-generation tools are available, generate the set from one shared art-direction prompt and compare side by side. Otherwise author a coordinated illustration set or report the missing capability; do not silently substitute random stock photos. This role is asset production: return assets and a handoff, not only a discussion of possible assets.

## Provisional budgets, to measure rather than promise
Hero GLB target <=2 MB transferred after chosen optimization; total active scene target <=60k triangles and <=50 draw calls; 1k textures by default, 2k only where justified; hero poster <=200 KB, thumbnail <=150 KB. These are project targets, not current measurements. Use a single active hero canvas; card art is normally 2D. Do not lower quality blindly to hit arbitrary counts; discuss measured tradeoffs with the coordinator.

## Required handoff
Editable source, reproducible script, actual exported GLB, optimized poster and thumbnails; manifest listing files, actual byte counts, triangulated geometry counts, material/texture counts, named nodes, bounds, exporter version, license/provenance and remaining polish. Open the GLB in the target renderer; .blend beauty renders alone do not validate browser materials. Never claim source .blend or final models exist when only a Python generator was written.
