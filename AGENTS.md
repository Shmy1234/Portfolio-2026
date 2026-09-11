# Current authorization: integrated revision 2

Read `context/REVISION_2.md` first. It supersedes revision 1's worker dispatch, four-entry content lock and pending asset status for `feat/atelier-interactive-v2`. The owner authorized full integrated implementation and a PR to main, not an automatic merge/deployment. Preserve the guarded notebook runtime and control hashes (14 exact blobs; five nullable-ref type annotations in the remaining hook with identical emitted JavaScript). Other worker branches remain untouched. PR #5 and its current-head checks are the delivery/merge gate.

# Sahil's Atelier: repository instructions

Read `context/README.md`, `context/PORTFOLIO.md`, `context/REVISION_2.md`, `context/QA.md` and `context/STATE.md` before editing. Earlier DESIGN/PLAN/FOUNDATION/CHAT_PROMPTS documents preserve revision 1 history; current revision 2 requirements take precedence. This is a redesign of the existing Next.js portfolio, not a new application.

## Non-negotiables
- Preserve the warm painter's-studio aesthetic: cream paper, navy type, terracotta/ochre/teal accents, watercolor projects, acrylic experience artwork and comic-ink interfaces.
- Keep purposeful cursor, scroll and click interactions and actual Blender assets. Do not reintroduce falling leaves, snow, rain, floating particles, generic confetti, neon dashboards, or scroll hijacking.
- No contact form, fake delivery confirmation, invented backend, or console logging of visitor messages. Keep direct email, LinkedIn, GitHub and honest copy-email feedback.
- The mockup is visual reference ONLY. Do not copy its incorrect companies, dates, academic score, email, or project technologies. Use the sanitized canonical `src/data/portfolio.content.json` and the documented owner corrections.
- Preserve all six projects, all five experience entries, working links, and the functional notebook. The merged notebook slider-width fix is a regression constraint.
- Readable HTML, keyboard navigation, reduced-motion behavior, responsive layouts and real static fallbacks must remain usable without optional 3D. No fake loading interlude or mandatory animation before content.

## Collaboration and safety
- Use isolated working directories and one writer per branch/task. Do not reset, force-push or overwrite another writer's work.
- Bind changes, handoffs and review evidence to exact commit SHAs. Recheck the live branch before publishing.
- Never push to main, merge into main, deploy production, change secrets/permissions, buy assets or rewrite history without explicit authorization.
- Continue bounded, reproducible review/fix/retest cycles; do not hide failing checks or weaken expected behavior to obtain a green run.
- Do not self-approve a PR as an independent reviewer under the author's account. The owner retains the merge decision.

## Evidence
Use `context/reviews/` and PR #5 for meaningful checkpoints. Report PASSED, FAILED and NOT RUN separately. A script is not an exported model; a mockup is not implemented UI; parsed TypeScript is not a passing production build. Only actual browser screenshots are browser evidence. Do not substitute a successful prior run for the current head.

Do not commit build outputs, node_modules, .next caches, generated test-results, credentials or source font files. Tracked .next was removed in the integrated delivery; do not reintroduce it. Normal verification CI must remain read-only and must not contain automatic merges or production deployment steps.
