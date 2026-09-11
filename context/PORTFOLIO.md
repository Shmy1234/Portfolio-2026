> Historical revision 1. For the approved integrated implementation, use `REVISION_2.md`. New art, five employers, six projects, no public GPA and delivered assets supersede conflicting requirements below. Other worker branches are not modified.

# Portfolio context and content guardrails

Inspected baseline: main commit `1eed74dc51fdc1d575bce584c1fcc46f916173b0` (merge of PR #2, notebook slider-width jitter fix), 2026-09-10. Root tree: `2afbd1435b2cda50b98a0d2dd01d08aa1c2b397d`. Refresh live refs before beginning work. Leave the separate terminal-rebuild branch/PR alone.

## What exists
- Original baseline: Next.js App Router, React 18, TypeScript, Tailwind 3, shadcn/Radix components. Revision 2 uses patched Next 15.5.24 with the compatible React 19.2 / Fiber 9 / Drei 10 graph; see RESEARCH.md.
- package.json declares Next ^14.2.5, React Three Fiber ^8.18.0, drei ^9.122.0, three ^0.160.1 and framer-motion ^12.23.26. The lockfile determines resolved versions. This is not a request to migrate frameworks or blindly upgrade dependencies.
- src/app/page.tsx delegates to src/screens/Index.tsx. That screen composes the intro, navbar, about/notebook, experience, projects and contact.
- src/components/ScrollRevealIntro.tsx: existing fixed full-screen intro with scroll transforms and duplicated literal copy. Replace its visual treatment, not the application architecture.
- src/components/HeroSection.tsx is currently the ABOUT section (id=about), and also mounts the notebook. Chat 1 must extract the notebook wrapper before parallel edits.
- src/components/PaintCanvas.tsx uses useDrawingEngine, canvas/ColorPanel, ToolPalette, CanvasActions and lib/canvas. Preserve drawing, importing, undo/redo, export, keyboard behavior and accurate pointer coordinates.
- src/components/ExperienceSection.tsx and ProjectsSection.tsx render src/data/portfolio.ts.
- src/components/ContactSection.tsx previously simulated a submit with a delay and console.log. The scaffold replaces it with direct contact; do not restore the fake form.
- src/screens/Index.tsx previously mounted FallingLeaves, FallingRain or FallingSnow based on ThemeContext. The scaffold removes those imports and mounts. Existing unmounted components may remain until the coordinator checks all references before deleting them.
- src/index.css, tailwind.config.ts, src/app/providers.tsx, Navbar.tsx and ThemeContext are shared infrastructure. Single coordinator ownership.
- .next is tracked at baseline. Do not use its output as current source/test evidence. Coordinator may remove it from tracking in a separate reviewed cleanup without rewriting history.

## Identity: owner-supplied corrections to stale repo copy
Name: Sahil Regonda. Toronto, Ontario. U.S. and Canadian citizen. University of Toronto B.Sc.; Computer Science major, Mathematics and Statistics minors; expected May 2028; GPA 3.49/4.00; Dean's List twice.

The existing data and old mockup say 3.54 and CS and Mathematics. Chat 1 should apply the above owner-supplied corrections once in the canonical data and remove duplicated contradictory copy. Do not invent additional credentials or employment.

Email: sahil.regonda@mail.utoronto.ca
LinkedIn: https://www.linkedin.com/in/sahilregonda/
GitHub: https://github.com/Shmy1234

Keep contact values centralized in src/data/portfolio.ts. Do not infer a different email from generated image text.

## Preserve real work
Experience records: Applied Optimal Inc. — ClubConnect; Inclusifai; PashMotors — VINSecure; Ontario Inc. Preserve their actual baseline dates, roles, qualifiers and links unless a later explicit owner correction is available. Mockup names such as AccessiCentre, BoostEDU or QtrRate+ are NOT facts. Do not attribute team-wide outcomes solely to Sahil; preserve estimated versus measured distinctions.

Projects, in priority order:
- accessigo: AccessiGo (2025), TensorFlow/Keras CNN with ONNX serving, FastAPI and related product stack. Not a made-up multi-LLM system. Illustration: friendly entrance with clearly visible ramp and accessible doorway; not a certification of a real building.
- sec-document-copilot: SEC Document Copilot (2026), retrieval/citation workflow over filings. Illustration: research papers, magnifier and citation threads. No claim of SEC endorsement; no need for an official seal.
- trial-of-knight: Trial of the Knight (2023), Python/Pygame platformer.
- dungeon-runner: Dungeon Runner (2023), HTML/CSS/JavaScript dungeon crawler. Do not relabel it Python/Pygame.

Render all four projects; the generated three-card mockup is not authorization to drop a project. Preserve existing metrics and estimate qualifiers, but do not add new quantitative claims. Use short card summaries with optional accessible details rather than deleting useful evidence.
