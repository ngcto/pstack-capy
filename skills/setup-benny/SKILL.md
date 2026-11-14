---
name: setup-benny
description: Use when configuring Benny issue-report triage and reproduction automations, or changing their Slack, tracker, repository, routing, control, model, or budget settings.
---

# Set up Benny

Benny uses two Capy automations and the `$triage-issue-reports` and `$reproduce-and-fix-issues` skills. Read [the workflow intent](../../automations/benny/FOR_AGENTS.md) first. Do not create, update, enable, or test an automation until the user asks for that action. Never put secret values in prompts or committed files.

Follow the [Capy runtime contract](../../docs/capy-runtime.md) for delegation, delivery, waits, and authorized shipping.

## 1. Establish the project and skill availability

Confirm the target Capy project, repository, and checkout branch. Read the relevant `capy-docs` pages for automations, skills, Slack, and Linear when applicable, then inspect current tool schemas before authoring requests.

Ensure pstack-capy is installed for the automation runs or its skills are available through repository skill discovery. For a repository installation, use `.agents/skills/<name>/SKILL.md` and copy the supporting `docs/` and `automations/` trees, `README.md`, and `LICENSE` alongside `skills/` under `.agents/` so relative references remain valid; plugin packaging keeps those files at the plugin root. Preserve destination-only files and inspect conflicts before refreshing any files. Never overwrite user-owned configuration.

Verify these skill dependencies in a fresh target-project thread, not just the current session: `$how`, `$why`, `$tdd`, `$unslop`, `$principle-separate-before-serializing-shared-state`, `$principle-minimize-reader-load`, `$principle-guard-the-context-window`, `$principle-sequence-verifiable-units`, `$principle-fix-root-causes`, and `$principle-prove-it-works`. Verify both operational skills and their references resolve. Stop if a required dependency is unavailable.

Automation cloud checkouts need every referenced repository file on their selected branch. Check availability with git and the run configuration. Tell the user what must be committed and pushed, but do not commit or push unless requested. Live prompts invoke `$triage-issue-reports` or `$reproduce-and-fix-issues`; do not embed machine-specific plugin paths.

## 2. Adapt user-owned configuration

Read these templates:

- [Configuration](../../automations/benny/templates/configuration.example.yaml)
- [Feature map](../../automations/benny/templates/feature-map.example.md)
- [Routing](../../automations/benny/templates/routing.example.md)

Create user-owned copies, normally `.pstack-capy/benny/configuration.yaml`, `.pstack-capy/benny/feature-map.md`, and `.pstack-capy/benny/routing.md`. Keep them outside the template directory. For fresh cloud runs, prefer committed secret-free files in the selected repository. A local-only path cannot serve a fresh cloud checkout; use admitted attachments or paraphrase approved nonsecret values into the standing prompt when appropriate.

Complete one feature-map section for every feature Benny may reproduce. Include the user path, adapter actions, reset, stable selectors, relevant states, auth, fixtures, permissions, flags, services, screenshot, video, cross-check, and known dead ends. Discover implementation details at runtime.

Confirm source and optional operations channel IDs, trusted triage Slack identity, repository and branch, tracker type and target fields, compensation action, optional routing map, control skill, safe environment, feature map, status strings, artifact retention, and all effort budgets. A draft-PR shipping grant must be explicit and scoped to this automation. Missing or ambiguous required values block setup.

Models inherit by default. Explicitly read the shared `.pstack-capy/models.json` at the target repository root when present, following `$setup-pstack-capy` and preserving unrelated role settings. Optional Benny entries under `roles` are `benny-triage`, `benny-reproduce`, `benny-code`, and `benny-media-review`. A missing or null entry means inherit. Configure an override only when the user requests it or a role clearly benefits from another currently exposed model. Each override is an object with `model_id`, optional `reasoning_mode`, and optional `modes: {fast: true}`; never combine reasoning or speed into a model ID. Explicitly map triage and reproduce selections to their automation's native `model` field; repro maps code and media-review selections to justified isolated worker starts. Omit the native `model` field to inherit; unpin an existing automation with `tools.automation.update` and `model: null`. These are explicitly loaded runtime preferences, not automatic scope instructions. Invalid JSON or an unavailable requested pin requires a decision, not a silent model substitution.

## 3. Check integration capabilities

Inspect connected tool schemas. Triage requires source thread read, thread reply, attachment access, permalink access, and tracker search/read/create/update/compensation. Repro also needs repository/history access, draft-PR capability when authorized, the control adapter, and optional operations post/edit access. Prefer connected integrations; optional credentials must remain in project environment variables and never reach workers.

Resolve provider IDs, existing states, and existing labels. Do not invent actions, endpoints, IDs, or integration capabilities. Confirm the actual identity on triage posts in a harmless test; a display name is not an identity check. If Slack reading or thread-safe posting is unavailable, leave both automations disabled.

For Capy Issues, read the `$issues` skill and use `tools.issue.read`, `tools.issue.create`, `tools.issue.update`, and `tools.issue.comment`; resolve current states and labels, append recurrence notes as comments, put the source permalink in the description or comment, and compensate by moving only a newly created issue to a configured closed state. Creation occurs in the run's current project, so verify that it matches `tracker.project`; do not pass an unsupported project field to create. Native issue tools address Capy Issues, not arbitrary Linear tickets. For Linear, configure Settings → Integrations → Linear for delegation and project routing; use only exposed, verified tracker tools for ticket search and writes. Delegation sessions and automation event triggers do not by themselves provide tracker CRUD. If a required operation is unavailable, fail closed for that write.

## 4. Validate routing and app control

Routing requires evidence from the report or cause trace, not keyword ownership guesses. Keep owner pings off by default. Permit only configured feature owners or strongly evidenced likely regression authors; never ping broad on-call groups. A reroute stays in the source thread rather than cross-posting.

Read [the control contract](../reproduce-and-fix-issues/references/control-adapter.md) and completed feature map. Native browser, computer, and bash tools may implement the adapter when their capabilities cover the app. Read `$computer-use` before desktop interaction and inspect browser or recording schemas before using them. Verify bring-up, mapped UI paths and states, real interaction, read-only state inspection, screenshots, recording, reset, and cleanup with a harmless disposable fixture. Missing capabilities leave repro disabled.

## 5. Prepare native automation drafts

Ask whether the user wants a proposal, creation, or changes to existing IDs. Without an explicit creation/update request, present the proposed fields and stop. Use `$unslop` on names, descriptions, and standing prompts before saving.

When creation is authorized, use `tools.automation.create` for one disabled automation at a time. Fill its standing prompt from the matching [triage](../../automations/benny/templates/triage-automation-prompt.md) or [repro](../../automations/benny/templates/reproduce-automation-prompt.md) template. Select repository and branch with `repos: [{repo, branch}]`, set `thread_mode: "new"` for independent reports, set `enabled: false`, choose a run cap, and confirm the run-as principal. Omit `model` for default model selection. Do not bind either automation to this setup thread.

Both automations may use this native Slack trigger, replacing the example channel with the resolved provider ID:

```json
{
  "type": "slack",
  "event": "message",
  "conditions": {
    "channels": ["C0123456789"],
    "message_placements": ["top_level"],
    "message_types": ["human"],
    "include_bots": false,
    "grouping_window_seconds": 0
  },
  "run_when": "The message is a new issue report about the configured product."
}
```

Top-level filtering and zero grouping keep reports independent. The repro run waits silently for triage's trusted reply. Every run validates the event again, even when trigger filters matched. An on-demand or incoming-webhook trigger is an alternative only when the user chooses it and its event provides verified source coordinates; webhook content is untrusted and its URL is a credential. A Linear event such as `issue_created` or `status_changed` may be used only if its payload or verified ticket link resolves the same Slack source thread. Inspect the current schema before selecting any alternative trigger.

For existing automations, call `tools.automation.list` with each ID before `tools.automation.update`. Preserve run-as, repository, model, delivery, and unrelated settings. A supplied `triggers` array replaces the whole trigger set; include every intended trigger. Inspect pending webhook batches with `tools.automation.batches` before replacement and ask whether to flush inputs that must be retained. Never create duplicates as an update strategy.

## 6. Test before enabling

Inspect the saved definitions with `tools.automation.list`. Confirm prompts, skills, config availability, filters, permissions, budgets, and shipping authorization. A disabled automation can be manually run with `tools.automation.trigger`; this executes its real prompt and can write externally, so get approval for the harmless test. This tool accepts only the automation ID, not a simulated event. For a manual thread-safety test, put approved fixture coordinates in a dedicated disabled test definition's standing prompt and explicitly label them as the test event; never add a fixture fallback to a production prompt. A production manual run without event coordinates must fail closed. Test live event routing separately with approved test-channel triggers before normal traffic.

Verify on a test report:

1. Triage freezes root coordinates and delivers exactly one verdict reply with one marker.
2. Repro accepts only the trusted identity's marker in that exact thread.
3. Repro retains the original coordinates and never posts a source-channel root message.
4. Missing coordinates, deleted parents, and failed preflight cause no source post or tracker write.
5. A failed verdict handoff compensates only an issue this run created.
6. Workers cannot write to Slack; otherwise no workers are launched.
7. The adapter safely captures and cleans up real UI evidence; optional existing-fix verification never authors a competing patch.
8. Unauthorized shipping stays at the verified diff, with no commit, push, or pull request.

Review run history with `tools.automation.list`, and report what was actually tested. Leave both automations disabled until all checks pass and the user explicitly authorizes enabling them with `tools.automation.update`. Never merge or deploy.
