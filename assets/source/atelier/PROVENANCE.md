# Atelier asset provenance — revision 2

All nine scenes are original procedural geometry authored for this portfolio. No downloaded models, stock photographs, employer screenshots, government seals, or existing artist’s artwork were used.

`paint_textures.py` authors seeded pigment textures, normal maps, a stylized Toronto skyline, graphite study and fictional document illustrations. System DejaVu fonts are rasterized into illustration textures; font files are not included in the repository. Actual website headings and résumé text remain selectable HTML/PDF text.

`build_models.py` authors the scenes in Blender 4.5.3 LTS, applies bevels, batches geometry by semantic parent, embeds image textures, exports named pivots and animation clips, packs editable `.blend` sources, and renders with Cycles CPU. These are real GLBs and editable Blender scenes, not a script presented as a finished model.

`finish_assets.py` converts real renders to lightweight WebP posters, adds the original paper/pigment treatment to project illustrations, fingerprints web assets and records exact sizes and hashes. Export bytes may differ with Blender/platform ordering; manifests describe the actual delivered exports, not a promised byte-identical build.

The reference supplied by Sahil is art direction only: a warm desk, laptop, books, palette, studio light and notebook. Generated artwork does not reproduce its incorrect employers, dates, metrics or contact values. Project scenes are concept illustrations, not product screenshots, a functioning game or a certified entrance.

Original project-created code and illustration assets are supplied to the repository owner for use and modification with this portfolio. No third-party model license obligations are introduced. Blender itself and its distribution are not committed. The source font license remains with the installed typeface distribution; only rendered pixels are present.

Public assets are content-addressed under `public/atelier/`; the plain manifest revalidates. `.blend` sources live outside `public/` and are never sent to site visitors. Browser verification is separate from Blender renders.
