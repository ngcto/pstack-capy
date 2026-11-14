### Refactoring

Change structure while preserving behavior. A missing feature or real defect is separate work; do not hide it inside cleanup.

1. Read `$how` and pin the current contract with a characterization test, snapshot, equivalence harness, or replay before moving structure. Typecheck and lint are not a behavioral pin.
2. Name the missing domain structure. Prefer a shape that deletes branches or impossible states. Leave already clear local code alone.
3. State the target types, module layout, and call graph. Apply Foundational Thinking and Redesign from First Principles. Use `$architect` when a consequential boundary change needs design exploration.
4. Subtract first. Delete dead code, collapse one-caller wrappers, remove redundant validation, and eliminate orphan references. Keep only changes needed to reach the named shape.
5. Move in small behavior-preserving units, holding the pin green. Update every consumer of a changed internal API and remove the superseded API in the same wave. Check strings, prose, back-references, and meaning-sensitive terms during renames. A mechanical delegate receives exact paths/names, the contract, native placement, and an inherited model by default.
6. Prove equivalence on the real artifact with old/new output comparison, recorded replay, or same-surface smoke scenarios. Report any unavailable or inconclusive lane honestly.
7. Judge whether the change lowers reader load. If the extra layers cost more than they clarify, do not keep them.
8. With publishing authority, sequence ordered subtraction/reshape/follow-up commits and use Opening a PR. Otherwise leave scoped edits uncommitted.

Large cross-cutting work uses `$figure-it-out` for a bespoke run.

**Reply:** changed structure, pinned contract, equivalence proof, reduced reader load, and what was kept or discarded. No new behavior.

