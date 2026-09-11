# Rules for the context folder

Root AGENTS.md applies. These documents are the durable design and handoff context, not executable orchestration.

Chat 1 alone edits shared scope, decisions, contracts, the launch gate and STATE.md. Other workers propose changes in their PR/handoff; they may add a uniquely named file under context/handoffs/<task>-<run>.md. The reviewer may add uniquely named reports under context/reviews/.

Keep observed implementation separate from planned work. Record the exact inspected commit. Mark unavailable tools/tests/assets as unavailable or NOT RUN. Never mark a task complete merely because its prompt was written. User requirements take precedence over decorative text in generated mockups. Do not place secrets, connector tokens, private chat transcripts or unsupported biography in this folder.
