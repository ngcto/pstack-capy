### Autonomous run

Own the exit predicate and keep working until it is met or genuinely blocked.

1. State a checkable predicate before starting, such as the repro passing, tests green, a measured target reached, or an explicitly authorized queue merged. Preserve every user gate.
2. Choose native wakeups. Child completions and enabled PR callbacks resume their owner automatically; end the turn for those. Use a supported subscription for an external event and `functions.wait` for an external operation or a real one-off future check. Run long commands in background with an explicit timeout and wait on their operation IDs. Do not create a second polling loop.
3. Each iteration makes the smallest evidence-led change, then verifies before the next. Keep only changes that advance the predicate. Remove failed experimental edits without touching unrelated user work. Commit only with authorization.
4. Address reversible discoveries within scope. Isolate unrelated fixes and report them. Ask only for access, irreversible actions outside the grant, or product/preference decisions an experiment cannot settle. Continued-work authority does not grant merging, deployment, publishing, data deletion, or shared instruction changes.
5. Record each iteration with `$show-me-your-work`: hypothesis, change, evidence, whether the predicate moved, and next action. Keep the trail durable under `~/.capy/work/<run>/` or the requested repository path.
6. Stop when the predicate is met. On a plateau, test the shared premise and change approach. Report a genuine dead end rather than spinning or weakening the predicate. Cancel redundant external watches at completion.

**Reply:** predicate, iterations, accepted and discarded changes, final evidence, and any precise blocker.

