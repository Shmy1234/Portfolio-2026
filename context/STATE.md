# Shared project state

Requirements revision: 1
Contracts: context/FOUNDATION.md (contract revision 1)
Integration/preparation branch: design/atelier-redesign-plan
Inspected main base: 1eed74dc51fdc1d575bce584c1fcc46f916173b0
Preparation source SHA: d9d0cbbc6b7cd43583810f120ccfcc636201f5e6
Coordinator: Chat 1 — A0 implementation/checkpoint in progress
Launch gate: NOT READY — candidate browser verification pending
Foundation SHA: NOT PUBLISHED

## Completed implementation, not yet an accepted gate
Visible hero/navigation and native anchors; one h1; canonical biography; notebook wrapper extraction with unchanged drawing/control blobs; effects provider and warm/night/cool token mappings; fixed pending asset registry and working static scene/motion/artwork exports. The exact candidate must pass its CI gate before workers launch. Local lint, typecheck, source/component tests and production build passed on the working tree. Local browser execution is blocked by administrator policy, not evidence of a website failure. Test-only CI provides the browser gate.

## Baseline evidence
PREP d9d0cbbc6b7cd43583810f120ccfcc636201f5e6 was checked by Actions run 34556879075. npm ci, 6 source tests, typecheck and production build PASSED. `npm run lint` FAILED at Next's interactive config prompt (the observational job uses continue-on-error; its green summary is not a passing lint result). Direct ESLint subsequently found two empty-interface errors; foundation uses equivalent type aliases and a working direct ESLint command. No rules disabled and no JS dependency upgrade.

The unchanged lockfile install reported 17 audit findings, including one critical. No vulnerability remediation or deployment approval is implied by foundation readiness. Security review is a separate release requirement.

## Task board
| Task | Owner | State | Dependency |
|---|---|---|---|
| A0: foundation | Chat 1 | IMPLEMENTED; VERIFYING | Strict candidate gate |
| Q0: read-only baseline | Chat 6 | ASSIGNED, NOT DISPATCHED | PREP SHA above |
| A1: assets | Chat 2 | WAITING | FOUNDATION_READY |
| A2: editorial | Chat 3 | WAITING | FOUNDATION_READY |
| A3: notebook styling | Chat 4 | WAITING | FOUNDATION_READY |
| A4: hero/runtime/motion | Chat 5 | WAITING | FOUNDATION_READY |
| Q1: candidate review | Chat 6 | WAITING | Exact accepted SHA |
| A5: integration | Chat 1 | WAITING | Reviewed worker handoffs |

No worker branches created yet. No main merge, deployment, automatic dispatch or background monitoring. Approved mockup, Blender exports, final project illustrations, Safari/iOS and final performance evidence remain unavailable or pending. The terminal-rebuild branch and tracked .next files are untouched. Chat 1 will publish a separate exact-code-SHA readiness/handoff commit after verification to avoid a self-referential commit hash.
