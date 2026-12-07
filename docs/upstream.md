# Upstream sync

pstack-capy is a port of the `pstack` plugin published from [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack). Upstream owns the workflows, playbooks, and principles. This repository owns their Capy adaptation: tool names, machine placement, turn and waiting rules, roles, and the guide.

## Pinned upstream

- Repository: `https://github.com/cursor/plugins`, directory `pstack`
- Synced commit: `aa9d1df` (3 Dec 2026), the upstream HEAD when this sync started
- Previous sync point: `c742dd6` (27 Oct 2026)

## Adaptation rules

Every refresh applies these rules instead of copying upstream text verbatim.

- Frontmatter keeps `name` and `description` only. Drop `disable-model-invocation`, `icon`, and `color`, which Capy does not read, and rewrite the description to invite `$<skill>`.
- Add the runtime link line to each skill body: `Read the Capy runtime link (../../docs/capy-runtime.md) before applying this workflow.` Skills that delegate add `before delegating` or `before using tools` instead.
- Replace Cursor command syntax with Capy skill invocation: `/skill` and `/pstack:skill` become `$skill`.
- Replace Cursor task tooling with Capy delegation: `Task`, `subagent_type`, `run_in_background`, and `readonly` become `tools.subagent.create` and `tools.subagent.start` with an explicit `machine` of `shared`, `fresh`, or `device`, plus `message_agent` for reporting. A read-only brief is an instruction in the prompt, not a tool flag.
- Replace Cursor model routing with the runtime contract: roles live in `.pstack-capy/models.json`, models inherit unless the person asks, and a model object is `{model_id, reasoning_mode, modes}`. Drop model slugs, `~/.cursor/rules/pstack-models.mdc`, effort ladders, and speed variants.
- Replace Cursor commands and features with Capy equivalents: `/loop` becomes `wait` and `tools.capy.subscribe`, Projects become a Captains crew or a subagent program, `control-ui` and `control-cli` become `tools.capy.browser` and `tools.capy.computer` after reading the built-in computer-use skill, and `AskQuestion` becomes a decision request or a direct question to the person.
- Replace `CLAUDE.md`, `.cursor/rules/**`, and `.cursor/skills/**` with `AGENTS.md`, scoped Drive instructions, `.agents/skills/**`, and plugin skills.
- Replace `cursor-team-kit` skills (`/deslop`, `bugbot-triage`) with the bundled equivalents: `$no-comments` before review and [review triage](../skills/poteto-mode/references/review-triage.md) for review findings.
- Keep upstream's file layout inside a skill folder, and keep prose terse. Do not add Capy-only explanation the skill's own steps do not need.

## Local-only structure

These differ from upstream on purpose and a refresh must preserve them.

- `skills/setup-pstack-capy/` is the renamed `setup-pstack`, because Capy already has a `setup-pstack` name in the shared skill list.
- `docs/capy-runtime.md`, `docs/roles/`, and `docs/guide/` are Capy writing. Upstream's `docs/harness/claude-code.md` and `agents/` are replaced by the role briefs and the runtime contract.
- `reproduce-and-fix-issues`, `setup-benny`, and `triage-issue-reports` are top-level skills here, so the plugin can discover them. Upstream keeps copies under `automations/benny/skills/`.
- `scripts/validate-plugin.mjs`, `tests/`, and the root `package.json` scripts are Capy tooling with no upstream counterpart.
- The `$statechart` scripts carry a local `typecheck` script and its type fixes, which upstream does not have.

## Refreshing

1. Clone or fetch `cursor/plugins` and read the commits that touch `pstack/` since the pinned commit: `git log --oneline <pin>..HEAD -- pstack`.
2. Diff the pinned commit against HEAD for the files that changed, and port each change by the rules above. A three-way merge (`git merge-file local pinned head`) resolves the parts Capy did not adapt; resolve the rest by hand.
3. Copy upstream additions wholesale when they carry no harness assumptions, such as `skills/statechart/scripts/`. Re-apply the local deltas listed above.
4. Add or delete whole skills to match upstream, then update the README table and `skills/poteto-help/SKILL.md`.
5. Run `npm run check`, `npm test`, `npm run test:tools`, and `npm run test:statechart`.
6. Update the pinned commit and date in this file in the same change.
