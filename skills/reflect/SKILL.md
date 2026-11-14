---
name: reflect
description: Spawn three parallel review subagents over the active transcript, surface learnings, and route each to a concrete edit on an existing skill. Use when the user says reflect.
---

Read [Capy runtime](../../docs/capy-runtime.md) before using tools. Invoke this skill as `$reflect`.

# Reflect

Mine the current conversation for durable learnings, then route them into skill edits.

Invoke when the user says "reflect" or `$reflect`. Skip when the conversation is trivial, off-topic, or already covered by an existing skill the parent followed correctly. One-offs are not learnings.

## 1. Read the active transcript

Use `tools.thread.get({ thread_id: "this", transcript: { limit: 100, tools: true } })`. Follow `transcript.beforeCursor` through `transcript.before` until the relevant session is covered; the recent summary is not the full transcript. Use `materialize: true` if reviewers need a local transcript file, and check whether its size/page limit omitted earlier events. Fetch any omitted relevant pages before forming conclusions. Do not search unrelated threads or private filesystem chat stores.

Give reviewers either the relevant event pages, a verified materialized path on the shared machine, or a tight digest with event IDs and short quotes. Say explicitly when only a digest is available.

## 2. Spawn three reviewers in parallel

Explicitly read `.pstack-capy/models.json` if it exists. Read entries under `roles`; absent or JSON `null` entries inherit. Use the relevant role settings only if their model objects match current exposed IDs and supported reasoning/mode fields. Otherwise omit `model` to inherit; do not invent a fallback ID.

Use `tools.subagent.create` with three `tasks` and `start: { machine: "shared" }`, or draft and then `tools.subagent.start({ indices, machine: "shared" })`. Each reviewer only reads files and connected evidence; no edits or external writes. Inspect `rejected` after starting and report any missing lens. Pass each prompt template with the transcript or digest filled in, the skill paths actually used, and the available evidence tools. Children do not inherit this conversation.

| Lens | Role setting | Prompt template |
|---|---|---|
| Judgment | `reflect-judgment` | `references/judgment-reviewer.md` |
| Tooling | `reflect-tooling` | `references/tooling-reviewer.md` |
| Divergent | `reflect-judgment` | `references/divergent-reviewer.md` |

Reviewers return their findings via `message_agent({ state: "final", text: findings })`, without `to` when reporting to their parent. For follow-ups, address the returned dotted path, such as `message_agent({ to: "1", state: "working", text: question })`.

## 3. Synthesize

After all three reports arrive, create/start one synthesizer on `machine: "shared"`, inheriting unless `roles["reflect-judgment"]` supplies a valid override. Pass `references/synthesizer.md` with all full reviewer outputs. It may spot-check cited evidence using `tools.capy.read`, `tools.capy.bash`, or discovered connected tools, but must not write. It returns an Accepted / Rejected / Backlog list.

## 4. Structural enforcement check

Move any Accepted item that a lint rule, script, metadata flag, or runtime check would enforce more reliably to Backlog. Skill prose is for judgment that a mechanism cannot cheaply enforce.

## 5. Apply only approved edits

Present the full Accepted / Rejected / Backlog output and wait for explicit approval before applying any edit. The user picks the subset and may redirect destinations. Show each exact destination and its audience before approval. Do not change repository or Drive `AGENTS.md`, or install a scope-wide skill, unless the user explicitly requested that scope. Do not silently broaden a local learning to everyone.

For repository skills, use `.agents/skills/<name>/SKILL.md`. For explicitly requested shared or personal skills, use `skills/<name>/SKILL.md` under the chosen Drive mount. Read the existing skill and preserve its references and assets. Do not edit system-managed installed skills; propose an editable destination and ask before copying there. Never open a PR, commit, or push as part of reflection.

Follow each approved row's Routing:

- A trivial existing-skill edit, such as a tightened sentence or stale fact, is applied directly with `tools.apply.patch`.
- A substantive edit gets a draft, a representative test scenario, and an iteration against the result. Keep trigger guidance, workflow, references, and output contract coherent.
- `tune description: <skill path>` changes the description and is checked against both intended triggers and nearby non-triggers.
- `new skill: <kebab-name>` gets a minimal valid `SKILL.md` with matching name and description, concrete steps, and only the references it needs. Test the workflow before calling it ready.

Prepare Backlog items with their evidence and proposed enforcement. File them only when the user authorized tracker writes, using a connected tracker whose schema you inspected. If none is available, include the drafts in the reply rather than claiming they were filed.

If the repository provides a SKILL.md validator, run it on every touched skill. Otherwise verify frontmatter, paths, tool examples, and representative workflow behavior.

## 6. Summarize for the user

Short list, no preamble:

- Edits applied: `<skill path>`. What changed, one line each.
- New skills created: `<skill path>`. One line each (rare).
- Backlog filed or drafted: `<issue title>` (`<tags>`). Include an existing issue link only when filed.
- Dropped: one line per rejected finding and its reason.
