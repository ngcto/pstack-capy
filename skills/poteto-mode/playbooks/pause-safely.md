### Pause safely

Use only on an explicit pause or a real interruption boundary. "Keep going" is not a pause request.

1. Finish the current atomic step if safe, then start no new work. Send live workers a zero-writes order and stop their subagent branches. Inspect active operations and cancel those that must not keep writing.
2. Preserve the tree without irreversible action. Leave uncommitted edits intact by default. Do not create a PR, push, discard changes, or make a WIP commit unless authorized. A pause is not permission to publish.
3. Write a resume note under `~/.capy/work/<run>/resume.md` with intent, scope, branch/worktree, changed paths, verified head or uncommitted state, active worker/operation IDs, decisions, evidence, risks, and the exact next step. Link the existing decision trail instead of duplicating it. This local path survives turns, not machine replacement.
4. Explain any durability boundary honestly. Before an authorized machine replacement, preserve needed work through authorized commit/push or file transfer; do not claim local scratch survives a discarded machine.
5. Close stale waits/subscriptions so a supposedly paused task cannot resume and write unexpectedly.

**Reply:** what is on disk, what remains uncommitted, stopped work, resume-note path, and the first safe action on resume.

