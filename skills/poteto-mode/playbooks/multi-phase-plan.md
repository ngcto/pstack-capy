### Multi-phase or multi-PR plan

Own the plan, not implementation. A plan is a checklist whose boxes name evidence an owner can produce and a person can audit.

1. For one or two obvious files, explain why a separate plan is unnecessary and stop.
2. Resolve empirical forks with Prototype before writing. Ask only for product or preference calls an experiment cannot settle.
3. Use scoped readers when exploration spans subsystems. Create native subagents with explicit shared placement for local read-only work and inherited models by default. Return file pointers, contracts, test commands, and entry points, not source dumps.
4. Write the plan file at the requested path, or `~/.capy/work/<run>/docs/plan.md`. Open with what changes, the PR ids in landing order, and the dependency graph: which PRs are independent and branch from trunk, which wait for which, and the files each may touch. Then one section per PR. One PR is one independently verifiable change. Name Autopilot-full only when the run has explicit merge authority; otherwise use Autopilot-stack.
5. Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Each live box drives the real surface with a concrete scenario and a pass predicate. The perf box names the metric, the probe, the trunk baseline measured first, and the number that fails. A PR that changes an interaction waits for the person's review before merge.
6. Apply `$technical-writing` and `$unslop`. Keep the body a how-to and any appendix explanation or reference.
7. Hand back the plan path, the PR ids with their dependencies and the review-gated set, and what stays unproven. Do not implement until the person's explicit go.

**Reply:** the plan path, the dependency graph, the review-gated set, and what stays unproven.
