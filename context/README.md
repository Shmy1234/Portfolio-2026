# Current implementation: revision 2

Start with `REVISION_2.md`, `RESEARCH.md` and the latest `STATE.md`. The earlier foundation documents below are historical context, not a launch gate for the integrated owner-approved delivery.

# Sahil's Atelier — start here

Purpose: turn the existing portfolio into a cohesive interactive mixed-media artist's studio, using the approved watercolor desk mockup as art direction rather than as factual copy.

## Reading map
1. PORTFOLIO.md — repository map, existing behavior and accurate content rules.
2. DESIGN.md — material, illustration, typography and composition system.
3. PLAN.md — tasks, ownership, dependency gates and integration order.
4. MOTION.md — precise scene/scroll choreography and reduced-motion equivalents.
5. ASSETS.md — Blender model briefs, export contract and artwork requirements.
6. CHAT_PROMPTS.md — six ready-to-use role prompts, continuation and integration prompts.
7. QA.md — verification matrix, provisional performance budgets and release gates.
8. FOUNDATION.md — implemented interfaces, asset/effects contracts and executable tests.
9. STATE.md / HANDOFF.md — current status and durable progress format.

Root AGENTS.md is intentionally at the repository root so compatible coding agents discover the global instructions. context/AGENTS.md additionally governs edits to this folder. A regular chat should explicitly retrieve both the root guide and referenced files.

## Reference image
The owner approved `watercolor_desk_portfolio_showcase.png` from this conversation: warm paper, desk/laptop/books/palette, layered about note, experience cards, matching watercolor project thumbnails, real sketchbook and direct contact.

The full-resolution mockup is not embedded in this repository by the scaffold. Attach it to the design/asset chats or have Chat 1 commit an optimized copy at context/references/approved-watercolor-mockup.webp using an environment with binary upload support. Never invent a path to an asset that has not been committed. Workers lacking the image can start from DESIGN.md, but must not claim visual comparison against an unseen reference.

## Execution
Start Chat 1 (foundation) and Chat 6 (read-only baseline QA). After Chat 1 publishes FOUNDATION_READY with an exact SHA, start Chats 2–5 in separate branches/workspaces at that SHA. Return completed branch/commit/PR references to Chat 1 and Chat 6. See PLAN.md for the order.

This initial scaffold removes the fake contact form and stops mounting weather particles. The larger visual rebuild and final Blender exports remain implementation tasks. Do not mistake this preparation branch for the finished redesign.
