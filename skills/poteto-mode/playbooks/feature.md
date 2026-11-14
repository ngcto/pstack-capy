### Feature

Own the design, review, and proof of changed behavior. Delegate only where parallel work or independent expertise earns its cost.

1. Read `$how` over the affected subsystem and identify current contracts, entry points, consumers, and checks.
2. Name the data shape and organizing structure before implementation. Use `$architect` for consequential cross-boundary choices. Compare competing designs with `$arena` when the choice needs evidence rather than preference.
3. Record the throughput checkpoint with four dimensions. Blocking prerequisites run before fan-out. Independent streams own disjoint files. Shared mutable state is split before it is serialized. The smallest safe decomposition names why one worker or several is best. Keep a non-applicable dimension with a reason.
4. Implement within exact scope. A delegated brief includes the goal, paths, base, data shape, relevant role/skill paths, acceptance criteria, and publishing limits. Use explicit native placement and inherited models by default. Port a shared-primitive change to every actual consumer and check each one. Preserve unrelated edits and avoid speculative abstractions.
5. Verify the behavior on its matching surface. Run covering tests, drive changed interactions with native browser/computer tools or the repository's harness, and attach visual evidence. An inconclusive or wrong-surface run is not a pass.
6. Sequence small verifiable units, checking each before the next. If publishing is authorized, use ordered commits and true dependencies via built-in `$gh-stack` when available. Otherwise leave edits uncommitted.
7. Use `$interrogate` for a contested design and resolve concrete findings against the artifact.
8. Run Opening a PR only under publishing authority. Otherwise deliver the verified diff and open decisions.

Code-coupled work has one owner that may fan out internally after blocking prerequisites. Parent-level fan-out is for independent artifacts or slices. Rewrite the checkpoint at phase boundaries and include all later directives in replacement briefs.

**Reply:** what changed for the user, design choices and tradeoffs, proof, throughput checkpoint, and unresolved decisions.

