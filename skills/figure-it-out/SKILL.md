---
name: figure-it-out
description: "Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away. Scales rigor to the task, runs a hypothesis loop, and logs decisions. Use for $figure-it-out or 'figure it out'."
---

Read [Capy runtime](../../docs/capy-runtime.md) before using tools. Invoke this skill as `$figure-it-out`.

# Figure it out

When the task matches no playbook, design one. The deliverable before any code is the workflow itself: a sequence of phases that scales rigor to the task, runs the scientific method, and leaves a decision trail a human can audit after stepping away.

## Start

Write a short phase checklist in the thread or a local task artifact. Begin by reading the applicable repository instructions and the relevant skills. Keep the plan concrete: Frame, Design, Run, Log, Verify. Do not assume a separate todo tool exists.

## Phase A: Frame

Ground the task before committing to an approach. Don't start the long run until you can state:

- The definition of done as a falsifiable predicate with a real observation that could disprove it.
- Scope, quantified: rough units and effort, plus the blockers grounding surfaced.
- The rigor level, biased high. One-way doors and high blast radius get more. Reversible low-stakes steps get less. Rigor is gates and artifacts, not "try harder".

Present the framing and tradeoffs before committing to a long run. Continue reversible work within the request without waiting for unnecessary approval, but put a checkpoint before a multi-hour commitment or a consequential action whose scope needs the user's decision.

## Phase B: Design the workflow

Decompose into atomic, independently landable units. Sequence the riskiest unknown first. Build scaffolding and verification before features.

- Build the verification harness before the work, with the baseline captured from the pre-change state, so the check reads as "old value vs new value".
- For one-way-door design decisions, compare concrete alternatives against a written rubric before implementation. Use the available `$architect` workflow when it fits, or prototype alternatives in isolation. Skip this for mechanical work whose shape is already concrete; don't rerun a design contest over a settled shape.
- Parallelize only across clean seams. Reading subagents use `machine: "shared"`; writing subagents use `machine: "fresh"` for pushed state or `machine: "device"` for isolated worktrees on this device when unpublished local state matters. Give each writer disjoint files or stack dependent work. A fresh machine does not inherit dirty changes, local secrets, or unpushed branches.
- Explicitly read `.pstack-capy/models.json` if it exists before delegating. Omit `model` to inherit by default. Apply a role override only with a current exposed ID in `{ model_id, reasoning_mode, modes }`; reasoning and mode support must match the selected model.
- Use `tools.subagent.create({ tasks, start: { machine: "shared" } })` for independent readers, or draft and `tools.subagent.start({ indices, machine: "fresh" })` for isolated writers. Pass the full contract, paths, baseline, expected artifact, and checks. Inspect `rejected` after starts. Use actual returned dotted paths with `message_agent` for follow-ups.
- Write the designed phase list down. That list is what the human reviews.

Then execute the design. Add its concrete steps between the Run and Verify entries. Apply the loop to every step and write a log row as it lands rather than reconstructing the trail at the end.

## Phase C: Run the loop

Each unit is an experiment. State the hypothesis, make the smallest change, measure against the predicate on the real artifact, and keep it only if it advances the task. Undo only your own failed experiment without disturbing unrelated work. Verify each unit before starting the next instead of batching all checks at the end.

- Inspect files with `tools.capy.read`, run checks with `tools.capy.bash`, and apply edits with `tools.apply.patch`. For long finite checks, use `execution: "background"` and register the operation with `wait`. Use `execution: "detached"` only for servers or watchers, not finite tests.
- Verify by inspecting the artifact, never a self-report. When something passes too easily, suspect the observation method before the system.
- Pair delegated work with independent judgment. Inspect the diff and rerun its important checks on the actual machine; a separate reading judge uses explicit `machine: "shared"` only if the artifact is on that machine. Transfer or inspect the remote artifact rather than judging a stale local copy.
- If a worker games a gate, harden the contract and redo the unit. If the gate is wrong, fix the gate as a separate change rather than routing around it.
- For a frontend interaction or layout, inspect the live page using `tools.capy.browser` after reading its schema. Read `computer-use` before desktop interaction. Confirm the post-action result and attach a screenshot in the report.
- A verdict is VERIFIED, NOT VERIFIED, or INCONCLUSIVE. Inconclusive is not a pass. Don't hide a negative.

## Phase D: Keep the audit trail

Keep a compact decision log with the unit, hypothesis, alternatives, action, exact check, observed result, verdict, and next decision. Include evidence paths or durable attachments, not secrets. Use a local `~/.capy/work/<run>/` artifact for scratch evidence. Put a decision trail in the repository only when it is part of the requested deliverable; commit or publish it only when explicitly authorized. Do not use Drive for scratch logs or silently turn lessons into repository or scope instructions.

The trail plus the diff lets the human return and audit the work without trusting a retrospective story. Update it while working.

## Phase E: Verify and hand back

Check the whole against the Phase A predicate on the real product, not just the harness. Encode recurring corrections as a gate, lint rule, check, or script where that is within the task; propose out-of-scope enforcement instead of expanding the change. Modify `AGENTS.md` or Drive scope instructions only on the user's explicit request for that scope.

**Reply:** the playbook you designed, the rigor level and why, the decision-trail artifact, what is verified against the predicate, and what is still open. Attach local evidence through the final message's `files` rather than giving an inaccessible path.
