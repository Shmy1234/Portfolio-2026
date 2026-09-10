# Handoff template

Publish in a task/PR comment referencing an already-pushed code commit, or as a uniquely named context/handoffs/<task>-<run>.md file. A handoff file committed after the code should identify the code SHA it describes, not try to contain its own future SHA.

Task / role:
Requirements revision:
Run ID:
Assigned branch:
Base commit SHA:
Published code commit SHA:
PR / evidence references:
State: IN PROGRESS / READY FOR REVIEW / BLOCKED
Previous worker stopped: yes / no / not applicable

## Completed
What changed, paths touched, important decisions and deviations from the approved scope.

## Checks
Exact command, tested SHA, result PASSED / FAILED / NOT RUN, evidence location. Browser/device and screenshot paths for visual work. Model/export versions and actual asset files for asset work.

## Remaining
Unfinished acceptance criteria, limitations, missing tools, unresolved reviewer findings and any uncommitted/unpushed work.

## Next concrete action
One action with a file/function/command, not 'continue improving'.

## Integration notes
Dependencies, contracts affected, asset paths/node names, migrations (normally none), shared-file changes requested from Chat 1.

## Continuation rule
A new chat fetches the current task and latest handoff, verifies the branch head/working tree, checks the requirements revision, and ensures the previous worker is stopped before taking ownership. Resume unfinished work; do not restart the whole redesign or trust an old chat summary over the repository.
