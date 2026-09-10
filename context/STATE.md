# Shared project state

Requirements revision: 1
Integration/preparation branch: design/atelier-redesign-plan
Inspected main base: 1eed74dc51fdc1d575bce584c1fcc46f916173b0
Coordinator: Chat 1 (not started)
Launch gate: NOT READY — foundation work still required
Foundation SHA: NOT PUBLISHED

## Preparation scope
This scaffold's code changes replace the simulated contact form with direct contact links and remove weather-effect imports/mounting from the main screen. It adds context files, a Blender starter generator and source-level guards. Confirm the actual preparation commit/PR and validation report when starting; do not infer build or runtime results from this document.

## Task board
| Task | Owner | State | Dependency |
|---|---|---|---|
| A0: foundation, contracts, content corrections | Chat 1 | READY TO START | Read scaffold + current repo |
| Q0: read-only baseline review | Chat 6 | READY TO START | Same inspected SHA as Chat 1 |
| A1: final Blender assets + four illustrations | Chat 2 | WAITING | FOUNDATION_READY |
| A2: about, experience, projects, contact polish | Chat 3 | WAITING | FOUNDATION_READY |
| A3: functional Creative Lab redesign | Chat 4 | WAITING | FOUNDATION_READY + wrapper extraction |
| A4: hero, motion, 3D runtime | Chat 5 | WAITING | FOUNDATION_READY; final assets can arrive later |
| Q1: checkpoint/integration QA | Chat 6 | WAITING | Published candidate SHA |
| A5: integration and release proposal | Chat 1 | WAITING | Reviewed worker checkpoints |

## Known limitations at preparation
- Full UI/3D redesign is not implemented.
- Blender generator is source, not proof of generated .blend/.glb files; runtime execution and export validation required.
- Approved full-resolution mockup is in the conversation, not embedded in the repository.
- Biography corrections are documented, not yet applied to src/data/portfolio.ts.
- No worker branches, task claims, background watcher or automatic agent dispatch are established by these files.
- No main merge or production deployment is authorized by this plan.

Chat 1 alone updates this board. Worker progress belongs in unique handoff files or PR comments. Branch-local copies can become stale: fetch the canonical integration branch/PR before claiming a new assignment. Labels/status prose do not create locks.
