---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation."
---

Read [Capy runtime](../../docs/capy-runtime.md) before using tools. Invoke this skill as `$how`.

# How

Explore the codebase to answer "how does X work?" questions. Produce architectural explanations at the level of a senior engineer onboarding onto a subsystem, enough to build a working mental model, not so much that it reads like annotated source code.

Before delegating, explicitly read `.pstack-capy/models.json` if it exists. Read entries under `roles`; a missing entry or JSON `null` means inherit. Use the relevant role settings only when they match the current tool schema and exposed model IDs. Otherwise omit `model` to inherit and report an unavailable configured override; ask if the user requires that exact model. A model override is an object with `model_id`, optional `reasoning_mode`, and optional `modes`; never encode reasoning or speed in the ID. Do not substitute a different model after a refusal without checking the permitted choices.

Create subagents with `tools.subagent.create({ tasks: [{ title, prompt }], start: { machine: "shared" } })`, or draft them and call `tools.subagent.start({ indices, machine: "shared" })`. These explorers and explainers only read; state that restriction in each prompt. Pass the full question, scope and entry points, reference text, and evidence contract because children do not inherit the conversation. Inspect `rejected` after every start. Use the returned dotted paths with `message_agent({ to: "1", state: "working", text: "..." })` for follow-ups. Collect final reports before synthesis; use `tools.subagent.get({ path: "1" })` when a report is incomplete. Batch independent readers, respecting the active subagent limit.

Use role settings `how-explorer` and `how-explainer` when configured. Use `tools.capy.read` to inspect files and `tools.capy.bash` for symbol searches and git. Do not modify code for an explanation.

## 1. Assess complexity

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

- **Simple** (a single module, a small utility, a narrow question such as "how does function X work"): no explorers. Spawn one explainer that explores and explains in one pass, built from `references/explainer-prompt.md` without the explorer-findings section. Go to step 4.
- **Complex** (a subsystem spanning multiple files or services, a cross-cutting feature, a full architectural overview): go to step 2.

When in doubt, take the simple path.

## 2. Explore (complex only)

Decompose the question into 2 to 4 angles, each a distinct slice of the subsystem. Create/start all explorers together on `machine: "shared"`, each with `references/explorer-prompt.md` and its angle filled in.

## 3. Synthesize (complex only)

Once all explorers have returned, create/start one explainer on `machine: "shared"` with `references/explainer-prompt.md` and every explorer's findings filled in.

## 4. Present

Present the explainer's output. Light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.

## Output format

The explanation uses the sections defined in `references/explainer-prompt.md`, dropping any that do not apply: Overview, Key Concepts, How It Works, Where Things Live, Gotchas.
