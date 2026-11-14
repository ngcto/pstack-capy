---
name: arena
description: "Use $arena to produce parallel candidates for one task, pick a base, and graft the strongest parts into one coherent artifact."
---

# Arena

Read the [Capy runtime contract](../../docs/capy-runtime.md). Track Frame, Fan out, Cross-judge, Pick, Graft, and Verify in a short plan before launching anything.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. Explicitly read `.pstack-capy/models.json` at the project root when it exists; it is runtime data, not automatically injected instructions. Use `roles["arena-runners"]` under the runtime contract: an array sets the seat count, and each null entry inherits. A missing setting defaults to two inherited seats. Omit `model` to inherit by default. Use an override only for a requested model split or a clearly suitable cheaper or stronger model. Validate every override against the current session's exposed IDs and supported reasoning levels. Its shape is `{model_id, reasoning_mode, modes: {fast}}`, with optional fields omitted when unused. Never invent aliases or replace a refused model silently: use a permitted alternative consistent with the user's intent, or report the missing seat. Default to two independent candidates, adding more for genuinely different design directions; an explicitly requested single seat is allowed. The same model can run multiple seats when the work needs independent generation rather than model diversity.
4. Choose placement by writes. Use `machine: "fresh"` for isolated writers starting from pushed code, or `machine: "device"` for sibling worktrees when this thread is on a device and candidates need local branches or tools. Use `machine: "shared"` for analysis-only candidates that must see the current uncommitted tree; have them return designs in their reports. Shared-machine artifact writers must have disjoint output directories under `~/.capy/work/arena-<run>/candidate-<n>/` and must not edit project files or run git mutations. Fresh machines do not see uncommitted grounding files: include relevant content in the brief or transfer it. Keep candidate state separate until synthesis.

## Phase B: Fan out

Draft all candidates with `tools.subagent.create({tasks: [{title, prompt}, ...]})`. Each brief contains the same task, accessible grounding, its owned output path, verification requirements, and a request for a short rationale naming alternatives considered and rejected. Include the [poteto role brief](../../docs/roles/poteto-agent.md) when that execution discipline is needed; put its relevant instructions into the prompt rather than assuming the child can access a local file.

Start drafts with `tools.subagent.start({indices: [...], machine: "fresh"})`, substituting the placement chosen above. Group starts by placement and model; pass a model object only when selected in Phase A. Alternatively use `tools.subagent.create` with an explicit `start: {machine: "fresh"}`. Inspect every `rejected` entry. Completion reports wake the parent automatically; finish useful independent reading and then end the turn rather than polling or using `functions.wait` for children.

Address corrections with `message_agent({to: "2", state: "working", text: "..."})` using the actual returned dotted path; `"2.1"` addresses that worker's child from the parent's perspective. Candidates report with `message_agent` and no `to`, using `state: "final"` for completion or `"needs_you"` with an exact `ask` for a blocker. Ordinary assistant prose does not deliver their result to the parent.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

After all candidates finish writing, select an independent judge from the explicitly loaded `roles["arena-cross-judge-pool"]` when configured. This is an ordered candidate pool for one judge, not a fan-out count; null means inheritance. Prefer a different currently exposed model family when the user requested diversity or the judgment clearly benefits from a stronger model; compare actual provider/family IDs, not invented aliases. Otherwise omit `model` and use an independent inherited-model judge, disclosing the lack of model diversity. If an expressly required cross-family judge cannot run, report that limitation and pick the base yourself rather than claiming that check happened.

Create the judge with `tools.subagent.create` and an explicit `start: {machine: "shared"}`. Its prompt prohibits edits and git mutations. Supply the rubric and stable candidate artifacts by neutral path label, transferring remote outputs first or including their full text. The judge scores each criterion and recommends a base with rationale. It can run in parallel with your reading in Phase D, never while candidates are still writing.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and use the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its candidate, what was rejected and why, any convergence or dropouts, and the verification result. Review the final diff yourself. Leave edits uncommitted unless the user authorized shipping; only then use `tools.pr.create`. An arena is not permission to publish or merge.
