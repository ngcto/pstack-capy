### Worktree and simulator cleanup

Audit disk first. Classification is advice, never deletion authority.

1. Record `df -h /` and run `scripts/worktree-audit.sh [-b <base-ref>] [repo-path]`. The script reads paths from `git worktree list`, checks size, age, dirty state, merge ancestry, remote state, and PR state. Pass the actual PR base when it differs from the remote default. A best-effort fetch can be stale; inspect warnings.
2. Establish the active/pinned set with the user and native thread metadata. Read named histories with `tools.thread.get`; read related children through native subagent tools. A sibling repro or verifier worktree can be in use even if its path never appears in the sidebar. The script cannot infer complete Capy usage from local files.
3. Optionally point `CAPY_TRANSCRIPT_DIR` at a directory of intentionally materialized, task-scoped transcripts. This adds a recent-activity hint, not a complete usage verdict. A missing match is not evidence that a tree is abandoned. Parallel transcript readers must stay within the named task.
4. Show the exact deletion candidates, branch/PR evidence, tracked diff, untracked files, and held-back reasons. Untracked files are not automatically disposable scratch. Get explicit approval for deletion and any irreversible loss. Hold dirty, active, pinned, ambiguous, and open-PR trees.
5. Remove only the confirmed paths with `git worktree remove <path>`. Avoid `--force` unless the user explicitly authorized the shown loss. If ignored build artifacts prevent removal, inspect and ask before deleting the remainder. Prune metadata afterward, re-list worktrees, and record `df -h /`.
6. For simulator cleanup, inspect state first. On a machine with Xcode, list runtimes/devices; propose unavailable devices, test clones, and unused old runtimes separately. Commands such as `xcrun simctl delete unavailable` or runtime deletion operate only on the confirmed set. Ask before clearing DerivedData, device support, or package caches that may contain needed state.

**Reply:** before/after disk space, approved paths removed, evidence for each, and held-back paths with their active thread or uncommitted-work reason.

