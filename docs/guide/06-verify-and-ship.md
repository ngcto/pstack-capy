# Verify and deliver

State the finish condition before building. “The test suite passes” is too weak when the goal is “a saved filter survives refresh and changes results correctly.” Verify the latter through the actual surface and use tests to guard the code path.

`$create-verification-skill` builds a project-specific, repeatable proof path. `$maintain-verification-skill` keeps its feature map, controls, and assertions aligned with the app. Use persisted fixtures, clear preconditions, and a result someone else can reproduce.

For a performance claim, read `$benchmark-checklist` before trusting the number. Identify the limiting resource, hold inputs steady, separate setup from the measured region, and rule out work accidentally omitted by the change.

For a safety property, use `$create-formal-verification-skill` to choose a bounded model and a real checker. `$maintain-formal-verification-skill` tracks the model's assumptions and drift. `$statechart` makes checked behavior visible: a TLA+ model with the shortest path to each rule break, or a Lean 4 proof with its lemma graph, proof tree, gaps, and unproven steps. A bounded proof is precise about its scope and does not claim production coverage it cannot establish.

Open a PR only when asked. Use Capy's PR creation tool with the correct repository, base, title, and evidence. For meaningful UI changes, attach a screenshot or recording to the user-facing result and publish public-safe evidence for the PR through Capy's asset tool.

Babysit drives a PR to merge-ready by checking the current head, CI, conflicts, comments, and Capy findings. Review feedback against the code; fix real issues and explain non-issues. A comment thread should not remain open after a disposition was made.

Shipping independently verifies the intended head and dependency chain before an authorized merge. A playbook name does not grant merge permission. Stop at a pending check, unresolved finding, conflict, changed head, or missing authorization. Never land a child whose dependency has not safely landed.
