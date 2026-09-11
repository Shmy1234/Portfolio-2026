> Historical revision 1. For the approved integrated implementation, use `REVISION_2.md`. New art, five employers, six projects, no public GPA and delivered assets supersede conflicting requirements below. Other worker branches are not modified.

# Implementation and parallel-chat plan

Revision 1 — owner direction: watercolor studio, coordinated cartoony project art, Blender models, varied but cohesive mixed media, meaningful scroll/section animation, no weather particles, no nonworking contact form.

## Delivery phases
PREP (this branch): root/context instructions and task plan; replace simulated contact submission with real links; stop mounting weather effects; add starter Blender generator and static regression guards. Full UI redesign remains queued.

FOUNDATION (Chat 1): establish a buildable shared base, not just another plan. Inspect existing behavior and dependencies, keep unrelated changes, correct canonical biography, map tokens into existing theme, create a simple shared effects preference, keep nav/anchors accessible, and extract the notebook wrapper from HeroSection into CreativeLabSection without changing its engine. Keep exactly one notebook mounted. New composition: ScrollRevealIntro as the hero, HeroSection as about, Experience, Projects, CreativeLab, Contact. Install any agreed test tools once. Publish shared interfaces, source-of-truth asset paths, static fallbacks and working component stubs before other workers import them. Do not import absent GLBs or components. Run baseline checks; log pre-existing failures separately. Publish FOUNDATION_READY plus exact commit and requirements revision.

PARALLEL BUILD (Chats 2–5): independent branches/worktrees starting from that exact foundation commit. Chat 6 reviews completed commits while other workers continue. Worker branches do not directly update the integration branch. Feature branches must remain buildable with a pending-asset fallback.

INTEGRATION (Chat 1): stop making overlapping shared-file changes; combine reviewed checkpoints into the integration branch one at a time. Suggested order: assets, editorial/gallery, notebook, runtime/motion; runtime is last because it wires final assets and effects. Reconcile actual node names/paths and test after each combination. Pause a worker before integrating its active branch. Only integrate specific published SHAs, not an unspecified moving latest head.

POLISH (owners fix assigned issues; Chat 6 rechecks): desktop and mobile visual comparisons; reduced motion, keyboard and drawing regressions; model and image loading failures; performance and content accuracy. Final PR to main for owner approval. No automatic deployment/merge.

## Six chats and exclusive path ownership
| Chat | Role | Writes after FOUNDATION_READY |
|---|---|---|
| 1 | Creative director, foundation, integrator | src/screens/Index.tsx; src/app/*; src/index.css; src/components/Navbar.tsx; src/contexts/*; src/data/portfolio.ts; tailwind/config/package/lock/test configuration; shared contracts; root AGENTS and shared context docs |
| 2 | Blender + illustration artist | scripts/blender/*; assets/source/atelier/*; public/models/atelier/*; public/art/atelier/*; public/art/projects/*; its asset manifest and task-specific handoff |
| 3 | Editorial/gallery frontend | HeroSection.tsx (about ONLY); ExperienceSection.tsx; ProjectsSection.tsx; ContactSection.tsx; new components/atelier/editorial/* and their scoped styles |
| 4 | Creative Lab/notebook | CreativeLabSection.tsx AFTER extraction; PaintCanvas.tsx; components/canvas/*; hooks/useDrawingEngine.ts and lib/canvas/* only when justified; new scoped lab styles |
| 5 | Hero + motion + 3D runtime | ScrollRevealIntro.tsx; components/atelier/scene/*; components/atelier/motion/*; hooks/atelier/*; scoped runtime styles |
| 6 | Independent QA | tests/atelier/* after test contract; context/reviews/<unique-run>.md; no production code or shared config |

No one except Chat 1 edits global CSS, portfolio facts, package files or page composition. No one except Chat 2 edits exported assets. File scope includes unique handoffs but not the shared STATE.md. If an assigned file is missing, create it only where this plan explicitly calls for it or ask Chat 1 to establish the contract.

## Safe branch names
Integration/preparation: design/atelier-redesign-plan
After the gate: atelier/assets; atelier/editorial; atelier/notebook; atelier/motion; atelier/qa.

These worker branches are PLANNED, not pre-created. Chat 1 creates or confirms each at the exact foundation SHA. Never reuse another active worker's branch. If a name already exists with different work, reconcile it rather than overwrite it. Each local writer uses its own checkout, dev-server port and build output. Reserve example ports 3102–3105 per worker rather than sharing a server.

## Launch order
Wave 0: Chat 1 foundation + Chat 6 read-only baseline review in parallel. No other production writers yet.
Wave 1: after the gate, start Chats 2, 3, 4 and 5 concurrently. Chat 2 can finish assets later; Chat 5 uses a fallback/stub and the fixed asset contract meanwhile. Chat 3 uses artwork placeholders until the reviewed asset commit is available. Chat 6 can review each completed SHA immediately.
Wave 2: Chat 1 integrates published checkpoints; Chat 6 tests the combined result. Worker chats return only for scoped fixes.

For lower resource use, run Chats 2+3+5 first, then Chat 4 once one finishes. Same contracts, less concurrency. There is no requirement that every chat remain active at once.

## Shared contracts the foundation must publish
- Section anchors: intro/home target, about, experience, projects, notebook, contact; exactly one element for each target and one h1.
- Theme tokens and scoped style rules; reduced-effects state/provider with stable import path.
- Existing component signatures stay compatible unless the coordinator commits the refactor.
- Asset manifest shape and safe handling when an asset is not delivered; public URLs/node names agreed with ASSETS.md.
- Shared motion wrapper signatures and working baseline exports. Workers may use local implementations until a shared export exists.
- Notebook has exactly one mount, unchanged engine contract and a nontransformed active drawing plane.
- Test runner commands and baseline status. Document tests unavailable in the environment.

## Requirements changes
Owner changes go to Chat 1, who increments the requirements revision and identifies affected tasks. Each affected worker rereads and acknowledges at its next checkpoint. A new message in another chat is not an automatic broadcast.

## Sources for execution behavior
Worktree chats: https://learn.chatgpt.com/docs/environments/git-worktrees
Repository instructions: https://learn.chatgpt.com/docs/agent-configuration/agents-md
Ordinary chats with GitHub access can follow the same assignments, but require explicit turn/handoff dispatch and may lack terminal, browser or Blender. Check actual tools; do not claim persistent background orchestration from a Markdown file.
