# Primary-source implementation research

Inspected September 11, 2026. These references inform implementation; they do not substitute for project test results.

- React Three Fiber, `docs/advanced/scaling-performance.mdx` in `pmndrs/react-three-fiber`: on-demand rendering with `frameloop="demand"`, explicit invalidation during interpolation, `useLoader` caching and reusable geometry/materials. Implemented in ModelStage/StudioViewer; immutable cached resources are not mutated by multiple exhibit instances.
  https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx
- Motion scroll progress and reduced motion: use the installed `framer-motion` package, bounded section progress and MotionValues instead of per-pointer/per-scroll React state. The system preference wins; drawing ancestors stay stationary.
  https://motion.dev/docs/react-use-scroll
  https://motion.dev/docs/react-use-reduced-motion
- MDN Cache-Control: only fingerprinted artwork receives `public, max-age=31536000, immutable`. Manifest and résumé paths revalidate; no service worker captures the whole site or stale personal content.
  https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
- Blender 4.5.3 official Linux distribution and published SHA-256: downloaded and checksum-verified in the isolated workbench; actual executable used to author/export/render assets. Image texture / Principled / normal-map materials survive GLB export; no compositor-only effects are claimed as browser materials.
  https://download.blender.org/release/Blender4.5/
- Next 15.5.24 official package declares React 18 peer compatibility. The existing Next 14 dependency graph produced 17 audit findings. Security remediation keeps React 18/R3F 8 and moves to the patched compatible Next series, updates PostCSS and uses ESLint 9 for native flat-config compatibility. No lint rules are disabled for the change.
  https://github.com/vercel/next.js/blob/v15.5.24/packages/next/package.json
- SkillSnapAI README: React/TypeScript interface, Puter feedback/auth/storage, PDF previews and saved analyses. ATS feedback is not an independently validated hiring prediction.
  https://github.com/Shmy1234/SkillSnapAI
- Pathfinder Mastery README: Java Swing plus React/TypeScript browser implementation, BFS/DFS/Dijkstra/A* and ordered waypoints.
  https://github.com/Shmy1234/Pathfinder-Mastery
- SEC public main and exposed fix branch dependency manifests still contain PydanticAI. The separate uploaded LangGraph narrative is preserved as a different version, not asserted as public-source implementation.
  https://github.com/Shmy1234/SEC-Document-Copilot/blob/fe88b782ac52c8fe4edaf4eb15145f47514a57c4/backend/pyproject.toml
