---
name: interrogate
description: "Use for \"interrogate\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test this code\", \"find blind spots\", or \"tear this apart\". Adversaries try to break a change or design, and only findings proven by a run survive."
---

Read [Capy runtime](../../docs/capy-runtime.md) before using tools. Invoke this skill as `$interrogate`.

# Interrogate

Adversaries try to break a change or a design. A finding survives only when a run proves it. Report the findings. Do not apply fixes.

## Frame

The scope is what the user names. Otherwise it is the branch diff from its merge base with the actual base branch, through staged, unstaged, and relevant untracked files. Use `tools.capy.bash` to inspect status and diffs without changing the working tree. Restate the intent in plain words using `$in-your-own-words`, grounded in the user's message, commits, and PR description. Ask only when the intent cannot be grounded.

## Fan out

Explicitly read `.pstack-capy/models.json` if present and inspect `roles["interrogate-reviewers"]`. A panel is an array whose length sets the reviewer count, with each JSON `null` entry counting as one inherited reviewer. An absent role uses the default roster. By default create two adversaries that inherit the parent model and pursue distinct failure angles. If the user requests multiple models, or configured reviewer roles clearly fit different current models, use only IDs exposed in this run. Put overrides in model objects with separate `reasoning_mode` and `modes`; do not append settings to IDs or guess fallbacks after a refusal. Respect a deliberately configured one-reviewer roster, and report a reduced roster when access or capacity prevents the planned coverage.

Give each adversary the exact same scope, intent, and evidence contract, with its angle in addition. Each needs its own writable checkout because tests and repros can write files. Use `tools.subagent.create` followed by `tools.subagent.start({ indices, machine: "device" })` for isolated sibling worktrees on this device when local unpublished branches matter. Use `machine: "fresh"` for independent cloud checkouts of pushed state. A fresh machine does not contain uncommitted work or unpushed branches. Do not use a shared machine for competing repro writers.

Capture the scoped staged and unstaged diff as a patch and inventory the relevant untracked files without including secrets or unrelated edits. Give every adversary the same snapshot: apply the patch inside each isolated checkout and copy only the required untracked inputs. Use `tools.transfer.files` for cross-machine copies after reading its schema; same-machine copies can use bash. Compare the resulting scoped diff and inputs with the parent's snapshot before any test. If a machine cannot reconstruct the target, report that adversary as a dropout rather than reviewing an older tree.

Pass this brief:

> Break this change. Prove each finding with a run against the real code, such as a failing test, a repro script, or command output that shows the wrong behavior. For a design or plan, run a prototype or probe the current tree. Keep repros in your own worktree. Report each finding with a title, the exact command, the output it printed, and the output the intent requires. Leave out anything you did not run. That covers style, naming, structure, and risks that need a future change to matter. No findings is a valid result. Do not apply fixes, commit, push, or modify external state. Deliver your report to the parent with `message_agent({ state: "final", text: findings })`.

Start independent adversaries together, inspect `rejected`, and collect all final reports. Address follow-ups to returned dotted paths using `message_agent({ to: "1", state: "working", text: question })`. When model overrides differ, draft together and start each model group separately with explicit machine placement.

## Verify

Rerun each claimed command against the identical scoped snapshot in an isolated checkout. Read the actual command output and necessary repro files on the adversary's machine; a summary is not proof. Keep a finding only when the failure reproduces and breaks the stated intent. An infrastructure error is not a product finding. Drop unsupported claims and merge findings that share a root cause.

Use `tools.capy.bash` for tests and probes, with `execution: "background"` plus an operation wait for long checks. For UI claims, inspect `tools.capy.browser`'s schema and observe the actual page; read `computer-use` before desktop interaction. Capture evidence after the action and attach it when relevant. Do not start fixes or external consequential actions as part of an adversarial probe.

Keep every verified failure, not one adversary's whole list. This workflow has no candidate winner, cross-judging round, or grafting phase.

## Output

- **Intent**: the restatement.
- **Findings**: for each verified finding, the command, its output, how it breaks the intent, and the adversaries that found it. Say "no verified findings" when none survive.
- **Dropped**: for each adversary, the count of dropped findings and why, plus any dropout or untested scope.
