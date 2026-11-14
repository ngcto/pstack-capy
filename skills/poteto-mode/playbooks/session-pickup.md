### Session pickup

Recover the resume point from evidence without redoing completed work.

1. Read the named prior thread with `tools.thread.get`. Start with metadata and recent messages, then request transcript pages and follow `beforeCursor` until the relevant decisions are covered. Use search or materialization for a long history. Read another thread without messaging its agent unless coordination was requested. Inspect a named subagent through `tools.subagent.get`.
2. Reconstruct operational state from the trail, branch, worktree, diff against base, current PR metadata, active operations, workers, and user gates. A prior report is useful context, not proof that current disk state or authorization is unchanged.
3. Separate completed evidence from pending work. Reuse checks whose artifact and head still match; do not reflexively rerun an expensive reproduction. Verify inherited claims that affect the next action against current artifacts and the original goal.
4. Name the resume point, ownership, and first unresolved gate. Route remaining work to the appropriate playbook. Preserve a worker that holds uncommitted state or a running process; give a replacement the consolidated brief if replacement is actually needed.
5. Continue only within the user's current authority. Recovering an old merge or publishing discussion does not invent permission for new work.

**Reply:** prior stopping point, inherited evidence, anything necessarily rechecked, current resume point, and result or blocker.

