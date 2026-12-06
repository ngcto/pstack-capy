---
name: setup-pstack-capy
description: Use for $setup-pstack-capy, configuring pstack-capy per-role models, or changing reasoning and speed preferences. Saves explicitly loaded skill runtime settings.
---

# Set up pstack-capy models

Configure `.pstack-capy/models.json` at the active repository root. All roles inherit the parent model until the user chooses an override. The skills read this file explicitly when invoked; it does not configure Capy globally.

Read [Capy runtime](../../docs/capy-runtime.md) and the current `capy-docs` model and subagent pages before proposing options.

## 1. Read the available choices and current settings

Use the model IDs, reasoning levels, and mode flags exposed in the current session as the allowed set. Do not infer entitlement from a public model catalog. If no choices are exposed, offer inheritance or ask for the available IDs. Do not probe models by creating paid workers.

Read the existing JSON if present. Preserve valid user-selected role overrides. Show unknown roles or unavailable choices and ask how to handle them rather than silently substituting a family. An absent role or a JSON `null` means inherit.

## 2. Choose a budget and role mapping

Ask which roles need overrides. Inheritance is the default, including panel members and prose roles. Explain the budget choices as reasoning targets, not model names.

- Small targets the default effort lowered two steps.
- Medium targets the default effort lowered one step.
- Large keeps each role's default effort.
- Unlimited raises it toward the highest level the platform exposes.

A role's default effort comes from this skill's own defaults, so a budget moves the target, not the model. A line whose role no longer appears below, such as `how-explorer` or `why-investigators`, is from a retired role: show it and ask before dropping it.

A budget does not change the parent's model or justify an override by itself. For an explicitly selected model, choose the highest supported effort at or below the target and show the actual result. If none qualifies, ask. Preserve a supported explicit reasoning choice the user wants to keep. Fast mode is separate, opt-in, and offered only when the model exposes it.

Roles include `feature`, `refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, `judgment-and-prose`, `eval-dispatch`, `arena-runners`, `arena-cross-judge-pool`, `swarm-workers`, and `interrogate-reviewers`. A panel value is an array; its length is the number of members, and a null entry still counts as one inherited member. A cross-judge pool is an ordered pool for one independent judge, not a fan-out count. When no configured candidate meets a workflow's independence constraint, use an inherited independent reviewer or ask for a valid choice, without inventing a model.

The optional Benny automation roles are `benny-triage`, `benny-reproduce`, `benny-code`, and `benny-media-review`. Each is a single model object or null. Read `$setup-benny` for how automation pins and worker roles consume them.

Show the proposed mapping and actual supported reasoning/modes before writing. Name any entries that need a user decision.

## 3. Validate and write the runtime file

Use `tools.apply.patch`. Create only the runtime configuration requested. Do not write repository or scoped Drive instructions unless the user explicitly requests instructions.

Shape:

```json
{
  "version": 1,
  "budget": "medium",
  "roles": {
    "feature": null,
    "bug-fix": null,
    "judgment-and-prose": null,
    "arena-runners": [null, null]
  }
}
```

An explicit role value uses the same object shape as native subagent selection:

```json
{
  "model_id": "openai/gpt-6.1-terra",
  "reasoning_mode": "high",
  "modes": { "fast": false }
}
```

This ID is an example, not a default. Save it only if exposed and selected in this session. Validate every non-null entry against the current allowed set, including panel arrays. Do not encode reasoning or speed inside an ID. Re-read and parse the file after writing. Re-running setup converges on the confirmed configuration without duplicating entries.

When spawning, map one selected object to `start.model` or the model field on `tools.subagent.start`. For null or missing roles, omit `model` entirely. A change to a running worker requires `message_agent` with the native `model` object; editing this file does not switch an existing worker or its children.

## 4. Confirm

Report the file path, selected budget, overridden roles, and roles still inherited. Explain that future skill invocations explicitly load it. Offer `$create-verification-skill` if the project lacks a real-surface verifier, and `$create-formal-verification-skill` if a critical invariant would benefit from a proof. Offer each once and act only on acceptance.
