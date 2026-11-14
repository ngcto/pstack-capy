---
name: swarm
description: "Use $swarm for parallel coverage, races, gauntlets, or exploration, then return one evidence-backed report."
---

# Swarm

Read the [Capy runtime contract](../../docs/capy-runtime.md).

## Start

Track one entry per phase in a short plan before launching anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape. Partition into slices, race N workers on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before spawning.
3. Explicitly load `.pstack-capy/models.json` at the project root when present and inspect `roles["swarm-workers"]` according to `$setup-pstack-capy`'s current schema. A missing or null value inherits. Keep a requested coverage partition or race count explicit rather than silently truncating it to a model list. It is runtime data, not automatically loaded instructions. Omit `model` to inherit by default. For an explicitly requested model race, name each arm up front and validate it against currently exposed IDs and reasoning levels. Use `{model_id, reasoning_mode, modes: {fast}}`, omitting unused optional fields. A refused seat is a reported gap unless a permitted replacement preserves the race's purpose; never silently substitute or invent a model alias.
4. Give each worker its own writable output when it writes. When workers verify or measure commits, each brief names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The worker records both in its result.

## Phase B: Fan out

Draft workers with `tools.subagent.create({tasks: [{title, prompt}, ...]})`, then launch with `tools.subagent.start({indices: [...], machine: "shared"})` for audits that only read the current tree. Prohibit project edits and git mutations in those briefs. Use `machine: "fresh"` for independent code writers starting from pushed code; use `machine: "device"` on a device thread for isolated sibling worktrees that need local branches or tools. Give writers disjoint slices, or stack dependent work instead of racing edits. Shared scratch artifact writers may write only their own directories under `~/.capy/work/swarm-<run>/`.

Group starts by placement and model, or combine drafting and launching with an explicit `start: {machine: "fresh"}`. When a worker needs a particular branch, set `repos: [{repo: "owner/repo", branch: "branch-name"}]` on its draft or start. A fresh machine sees pushed code, not the parent's dirty tree. Include or transfer required local context. Inspect `rejected` after every start; a draft that never started is not coverage.

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. When useful, include the relevant instructions from the [poteto role brief](../../docs/roles/poteto-agent.md) directly in the prompt. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A worker that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first. Workers report with `message_agent` and no `to`; the parent follows up using dotted paths such as `to: "2"` or `"2.1"`. Completion and blocker callbacks arrive automatically. Do not use `functions.wait` or timers to poll children; finish independent work and end the turn.

If a worker drops out, proceed with N-1 and note it.

## Phase C: Aggregate

Read the terminal results. Drop a result that does not record the SHAs and method its brief names, and respawn that worker once. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw worker dumps.

## Phase D: Report

Return one consolidated report with a result table, issue one-liners, gaps or dropouts, and the race rule when used. Inspect writers' diffs and verification evidence before accepting them. Leave work uncommitted unless the user authorized shipping; use `tools.pr.create` only for an authorized PR, and never merge without an explicit grant.
