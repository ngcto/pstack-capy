---
name: automate-me
description: "Use $automate-me to draft or revise a personal working-style skill from the user's preferences and scoped conversation evidence."
---

# Automate me

A guided flow for turning the user's working conventions into a skill agents will follow. The output is one `-mode` skill tailored to them (e.g. `jay-mode`, `priya-mode`).

Read the [Capy runtime contract](../../docs/capy-runtime.md). Mine scoped evidence, author a native `SKILL.md`, then apply `$unslop` for prose discipline. This produces a reusable skill, not an automation schedule or always-on instructions.

## Flow

### 0. Check for an existing skill

Inspect the available skills and the project's root `skills/*-mode/SKILL.md` files matching the user's handle. Check an explicitly chosen Drive scope only when the user requests a Drive skill or names one already installed there; don't search unrelated private scopes. If a matching skill exists, ask one concise choice in chat unless they already said "update my skill" or similar:

- Update the existing skill (default for repeat runs)
- Start fresh (rare, ask why before doing it)

Update mode changes the rest of the flow:
- Step 1 mines only history since the last recorded revision or the user's chosen cutoff. Use `git log -1 --format=%cI -- <path>` for a tracked skill; don't invent a timestamp when it is untracked or stored in Drive.
- Step 2 asks what's changed or missing, not what to capture from zero.
- Step 4 edits the existing file in place. Preserve sections the user hasn't contradicted. Revise ones with new evidence. Add new sections only for genuinely new rules.

### 1. Mine their history

Define the evidence boundary first: the current thread, user-named threads, or a user-approved project and date range. Use `tools.thread.list` to locate relevant threads within that scope, then `tools.thread.get({thread_id, transcript: {limit: 100}})`. Page older history with the returned `transcript.beforeCursor` in `transcript.before` until the chosen cutoff or a null cursor. The recent-message summary is not the complete history. Use forward `since` pagination for updates when appropriate. Never read machine-local chat stores or unrelated threads merely because they are accessible.

Survey recent conversations for recurring patterns. When there is enough history to benefit from parallelism, divide the approved range into two or three non-overlapping slices. Draft miners with `tools.subagent.create({tasks: [{title, prompt}, ...]})`, then `tools.subagent.start({indices: [...], machine: "shared"})`. Inherit the model unless a requested or clearly justified override uses a currently exposed ID in `{model_id, reasoning_mode, modes: {fast}}`. Each prompt names the allowed thread IDs, date range, transcript pagination method, and required evidence pointers; prohibit edits and unrelated history access. If the child cannot read those threads, provide scoped excerpts rather than expanding access. Child completion callbacks arrive automatically; do not use `functions.wait` for them.

Each miner returns a short structured list of patterns with thread/event references and counterexamples. Default signals worth hunting:

- Response preferences (length, tone, format, "dumb it down" corrections)
- Delegation habits (subagents, models, specialized workflows, parallelism)
- Verification posture (what "done" means, unit tests vs live repro, reviewers)
- Code and prose discipline (style, principles cited, lint/format tools)
- Process conventions (worktrees, commits, PRs, review/merge tooling)
- Meta preferences (fixing skills mid-task, proposing new ones)

Cross-check across slices before elevating a signal. Patterns seen in 2+ slices are high-confidence. Lone signals are weak and usually get dropped.

### 2. Ask the user directly

Mining misses intent that hasn't come up yet. Ask one or two concise choice questions in chat rather than asking the user to type from scratch.

Shape: one or two questions with 4-6 options each, allowing multiple selections for category questions. Start broad ("Which areas matter most?"), then follow up on selected areas with specific options. After those rounds, one free-form question catches anything the options missed. End the turn when waiting for the user's answer; no timer is needed.

Don't dump 20 questions.

### 3. Cluster findings

Group the combined signals into sections. Common ones (use only what applies):

- **Response style**: length, tone, format.
- **Autonomy**: how much to do without asking, MCP tool use.
- **Understand first**: which skills to reach for when scoping or investigating a change.
- **Subagents**: default, parallelism, model-to-task, specialized workflows.
- **Prose / code discipline**: principles, lint tools, style guides.
- **Review and verify**: repro posture, verification skills, live-testing tools.
- **Process**: git worktrees, commits, PRs, review/merge tooling.
- **Skills**: skill-authoring habits, fix-the-skill-first, proposing new skills.

The **poteto-mode** skill shows the shape. Read it for granularity. Don't copy its content. The user's rules are not the same as poteto-mode's.

### 4. Draft the skill

Author the skill directly with the file patch tool. Placement and format:

- Path: use `skills/<handle>-mode/SKILL.md` at this project's root. For a requested installed repository skill, use the repository's discovered `.agents/skills/<handle>-mode/SKILL.md` location. Use `skills/<handle>-mode/SKILL.md` under a named Drive scope only when the user asks for that persistent audience. Keep the scope personal unless the user requests team-wide guidance.
- Handle: the user's first name or chosen identifier.
- Frontmatter: set `name: <handle>-mode`. Make `description` trigger on their chosen name, `$<handle>-mode`, and "work in their style", not generic keywords like "write code" or "review PR". Keep it one valid YAML scalar; quote it or use `description: >-` with indented continuation lines.
- Invocation: explain how to use `$<handle>-mode`. Do not promise that a skill applies on every turn. Only write repository `AGENTS.md` or a Drive root `AGENTS.md` when the user explicitly requests persistent scope instructions; preserve existing content and confirm the audience first.
- Runtime settings: if the user requests model preferences, explicitly load `.pstack-capy/models.json` and use its documented schema rather than duplicating model slugs in prose. Default inheritance omits `model`; overrides must use current IDs and supported reasoning/mode fields. A preference does not authorize commits, PR creation, or merging beyond the user's actual grant.

### 5. Iterate on prose

Apply `$unslop` to every line. Keep each rule actionable, scoped, and tied to a repeated preference or explicit user instruction. Remove generic defaults and unsupported claims about Capy.

Show the draft to the user and take feedback. Expect multiple iterations. Cut ruthlessly. A mode skill is not a manual.

### 6. Deliver it

Verify the YAML frontmatter, relative links, invocation examples, and absence of private transcript excerpts or credentials. Report the changed path and any unresolved preference conflicts. Leave edits uncommitted unless the user explicitly authorized shipping; only then use `tools.pr.create` for a PR. Never push to a base branch or merge without an explicit grant. For a requested Drive skill, confirm the scope and saved path without creating unrelated instructions.

## Guardrails

- **Don't overfit to one conversation.** A preference stated once and contradicted another time is noise. Require multiple instances before codifying it.
- **Don't be clever.** Restating other skills' contents, inventing metaphors, or writing "poetic" prose for an agent reader is cost without benefit. Keep it operational.
- **Reference, don't inline.** Other skills the user relies on should appear as path references, not pasted excerpts. Same for any principle docs they maintain elsewhere.
- **Keep sections minimal.** Only add a section if the user has a specific, non-default rule there. "Communicate clearly" is not a section. "Short paragraphs. Tables when comparing options. Bullets only when items are genuinely parallel." is.
- **Name conventions generic.** Use "the user" or "the human" in imperatives, not the author's first name.
- **Don't force symmetry.** If a user has no process rules worth writing down, skip the Process section entirely.

## Evaluation

A working-style skill is subjective output. Ask whether it reads like the user and whether it missed anything. Check a few representative past tasks against the draft: does it change the decisions the user actually corrected, without imposing rules they never asked for? This is not a benchmark of factual accuracy; evidence and user confirmation decide the content.

Run a description-optimization loop only if the skill's trigger accuracy turns out to be a problem in practice.

## When not to use

- User wants a task-specific skill rather than working conventions: author that workflow directly, with no preference mining.
- User wants to capture one narrow workflow (e.g. "how I write commit messages"). That's a regular skill, not a mode skill.
