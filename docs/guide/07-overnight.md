# Run unattended work

An unattended run needs a concrete completion predicate, a bounded scope, available access, a verification path, and clear delivery permissions. Name the decisions the agent may make and the operations that must wait. A broad instruction to keep working does not authorize a merge, production deployment, or data deletion.

```text
$poteto-mode Work through the parser defects in this list. Reproduce each one,
fix the cause, and run the parser tests. Keep a decision trail. Open separate
PRs for independent fixes. Do not merge them.
```

The autonomous-run playbook loops over hypotheses, implementation, and evidence until the predicate holds or only a person can unblock it. `$show-me-your-work` records what changed, why, and what happened. Failed experiments belong in that record when they explain later choices.

Use an autopilot queue when the night contains several independent deliverables. Use an orchestration plan for a standing program with dependencies, ownership, and repeated verification gates. Ordinary fan-out belongs in subagents. A Captain is appropriate for a person-requested crew that spans multiple threads.

Register external operations and one-off follow-ups with a durable wait. Enabled platform callbacks resume their owner automatically. A recurring job belongs in **Automations** with an explicit trigger, run identity, and permission boundary. Test a new automation before enabling it; keep it disabled unless the person asked for it to run.

In the morning, audit the result rather than just the final sentence: inspect the decision trail, actual diffs, evidence, open PRs, and any blocked items. Use `$ketchup` for a current-state brief and `$recall` to reconstruct the larger context. Pause safely before handing work to another thread or machine.
