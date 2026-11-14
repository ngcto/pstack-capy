### Autopilot-stack

Run Autopilot-full through verified handoff. This playbook never merges.

1. Read `autopilot-full.md` and explicitly replace its landing phase with operator handoff. Every owner brief repeats this no-merge boundary. Stop once each intended head is verified, review-clean, and green, or report the exact outstanding gate.
2. Stack only true dependencies. Use built-in `$gh-stack` when available. A child starts from its parent's branch; the root starts from trunk. Fresh machines need a pushed parent branch. Device worktrees can consume local state as supported by their start schema.
3. Restack through the branch owners when a lower PR changes. An unchanged patch-id may retain behavioral evidence only under Shipping's base-dependency rule; new heads still need current checks and affected review.
4. Hand the operator links, dependency order, intended SHAs, verdicts, and proof. After handoff, no new pushes without authorization.

**Reply:** each PR and parent, current head, independent verdict, remaining gates, and the explicit operator-owned landing boundary.

