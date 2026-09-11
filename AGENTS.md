# Current authorization: integrated revision 2

Read `context/REVISION_2.md` first. It supersedes revision 1’s worker dispatch, four-entry content lock and pending asset status for `feat/atelier-interactive-v2`. The owner authorized full integrated implementation and a PR to main, not an automatic merge/deployment. Preserve notebook engine/control hashes. Other worker branches remain untouched.

# Sahil's Atelier: repository instructions

Read `context/README.md`, `context/PORTFOLIO.md`, `context/DESIGN.md`, `context/PLAN.md`, and your role in `context/CHAT_PROMPTS.md` before editing. Read `context/STATE.md` and the current task/PR again at each checkpoint. This is a redesign of the existing Next.js portfolio, not a new application.

## Non-negotiables
- Preserve the approved warm painter's-studio aesthetic: cream paper, navy type, terracotta/ochre/teal accents, tactile objects and consistent cartoony watercolor project illustrations.
- Add purposeful section-specific motion and Blender assets. Do not reintroduce falling leaves, snow, rain, floating particles, generic confetti, neon dashboards, or scroll hijacking.
- No contact form, fake delivery confirmation, invented backend, or console logging of visitor messages. Keep direct email, LinkedIn, GitHub and honest copy-email feedback.
- The mockup is visual reference ONLY. Do not copy its incorrect companies, dates, GPA, email, or project technologies. Use `context/PORTFOLIO.md` and the existing data, with the documented owner corrections.
- Preserve every real project, all four experience entries, working links, and the functional notebook. The merged notebook slider-width fix is a regression constraint.
- Readable HTML, keyboard navigation, reduced-motion behavior, responsive layouts and static fallbacks come before optional 3D. No fake loading interlude or mandatory animation before content.

## Collaboration
- One writer per task/branch and separate worktrees or clones for simultaneous local writers. Ordinary chats must explicitly fetch files; these instructions are not a scheduler or an atomic lock.
- Chat 1 owns shared files, contracts, dependencies, task state and integration. Follow the exact path ownership table in `context/PLAN.md`. Ask for a scope change before touching another worker's paths.
- Never push to main, force-push, merge into main, deploy, change secrets or permissions, buy assets, or rewrite history without explicit authorization. Worker PRs target the integration branch.
- Do not overwrite newer work. Bind each assignment, handoff and review to exact commit SHAs. Stop an old worker before its task is reassigned.
- Two review/fix rounds per checkpoint by default, then escalate concrete blockers rather than loop indefinitely.

## Evidence and handoffs
Use `context/HANDOFF.md`. Commit and publish meaningful checkpoints before stopping. Report PASSED, FAILED and NOT RUN separately. A script is not an exported model; a mockup is not implemented UI; parsed TypeScript is not a passing production build; a generated screenshot is not browser verification. Never invent renders, deployment URLs or test results.

Do not edit or commit build outputs, node_modules, .next caches or credentials. Existing tracked .next cleanup is a separate coordinator task; do not silently mix it into feature work.
