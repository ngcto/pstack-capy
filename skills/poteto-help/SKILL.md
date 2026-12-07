---
name: poteto-help
description: Use $poteto-help for pstack-capy setup, workflow selection, troubleshooting, and a ready-to-send prompt without starting the task.
---

# Poteto help

Read the [Capy runtime contract](../../docs/capy-runtime.md). Skills use `$name` and live at the bundle root under `skills/<name>/SKILL.md`; resolve sibling skills relative to this file when installed.

Answer the user's question about pstack-capy, hand them a prompt they can send, and link the file the answer came from. For a help question, don't start the work. The user asked how, and a pstack-capy run spends real tokens, so let them send the prompt.

A message that asks for work, such as "use pstack-capy to fix this bug", is not a help question. Read [`$poteto-mode`](../poteto-mode/SKILL.md) and do the requested work under it, within the user’s permissions.

This file maps questions to the skills and guide pages that hold the answers. Those files own the details. Read the file you route to before you quote it, and trust it when it disagrees with this map. Link the local skill or guide you actually read. Do not invent a public URL or claim a file is installed when it isn't.

## Find out what they need

Infer the need from the message and the conversation. A named situation, such as "which skill reviews a PR?", goes straight to its section. If the need is still unclear, ask one multiple-choice question with these options, then answer only the section they pick:

- Get set up
- Start a task with `$poteto-mode`
- Pick a skill for a situation
- Fix a run that went wrong
- Make pstack-capy my own

Check the state that changes the answer, and mention it only when it does:

- Explicitly load `.pstack-capy/models.json` from the target repository when present. This is runtime data, not a platform setting or an automatically injected rule. When absent, subagents inherit the thread model by omitting `model`; absence alone does not prove setup never ran.
- Check for a `verify-*` skill, app harness, and the browser/desktop tools actually available. A missing custom skill does not make native browser verification unavailable. Mention `$create-verification-skill` when the question is about proving a change works.
- Check existing formal models and verification tooling before offering a formal verification skill; do not infer a lack of formal checks merely from a missing skill. Mention `$create-formal-verification-skill` when the question is about a race, an invariant, or another case tests rarely hit. When one exists and the code it covers changed after the commit it records as last in sync, mention `$maintain-formal-verification-skill` if the question touches that code.

When model configuration is missing and it matters, ask whether the user wants to pick a model for each role and a reasoning budget now. It matters when the user is new, the question is about setup or cost, or the answer depends on which models run. Ask at most once per chat. If the need is also unclear, ask both questions together. Offer two choices:

- Now: give them `$setup-pstack-capy` to type, and answer their question too.
- Later: answer their question, and add one line saying workers inherit the current thread model unless a valid explicit override is selected.

## Get set up

1. For a repository installation, follow the [README's local layout](../../README.md#start-locally), including its supporting documentation and automation files. For a user-requested shared skill installation, choose the intended Drive scope explicitly. Do not silently write `AGENTS.md` or Drive instructions.
2. Run [`$setup-pstack-capy`](../setup-pstack-capy/SKILL.md) if the user wants model-role preferences. It writes runtime data to `.pstack-capy/models.json`; workflows must explicitly read it before selecting workers. Inspect currently exposed IDs and supported effort/mode fields rather than copying a fixed model list.
3. Start a real task with `$poteto-mode`, a goal, and a check that can pass or fail.

Capy discovers skills by name and description and reads them when relevant; invoke `$name` explicitly when a particular workflow matters. The [README](../../README.md) and [setup guide](../../docs/guide/01-setup.md) cover installation. Offer to word the user's first prompt with them using [`references/prompting.md`](references/prompting.md).

If cost is the worry, explain where work multiplies: independent candidates, review panels, and repeated verification consume extra model calls, while isolated cloud machines have their own runtime cost. Use fewer justified seats, smaller scopes, or a currently available cheaper model suitable for the role. Omit `model` to inherit; this does not make calls free. Explicit model overrides use `{model_id, reasoning_mode, modes: {fast}}`, omitting unused optional fields. Do not promise a configured model is available until the current session exposes it.

## Start a task with `$poteto-mode`

`$poteto-mode` matches the task to a playbook, tracks the playbook’s steps in a short plan, and runs the other skills as the steps need them. A step it skips stays in the list as `skip: <reason>`. A good prompt states the goal and how to tell it's done. It doesn't list skills, because a hand-written sequence tends to drop or reorder steps the playbook would keep. Read [`references/prompting.md`](references/prompting.md) before you help word one. [Guide page 2](../../docs/guide/02-poteto-mode.md) has examples.

Name `$poteto-mode` for each new task that needs this workflow. Do not promise a keyboard shortcut makes it permanent. Mid-thread, "new task" selects a fresh playbook. Persistent repository or Drive instructions are a separate user-requested change to the appropriate `AGENTS.md`.

Subagents receive self-contained briefs, not a magic role type. Read the [engineering role brief](../../docs/roles/poteto-agent.md) and include its relevant instructions in the worker prompt. Use `tools.subagent.create` / `tools.subagent.start` with explicit `machine: "shared"` for analysis of the current tree, `"fresh"` for isolated writers on pushed code, or `"device"` for sibling worktrees on a device thread. Follow up with `message_agent` addressed to the returned dotted path, such as `"2"` or `"2.1"`. Completion callbacks wake the parent automatically.

## Pick a skill

The default answer is `$poteto-mode`, which runs most of the others when its steps need them. Name a skill directly when the user wants more or less of something than the playbook gives. Read the skill before you recommend it, and give one example prompt.

| The user wants to | Skill |
|---|---|
| Do any non-trivial task with rigor | [`$poteto-mode`](../poteto-mode/SKILL.md) |
| Check that the agent understood their goal and the problem before it starts | [`$in-your-own-words`](../in-your-own-words/SKILL.md) |
| Get a prompt rewritten deeper, not bigger, before sending it: what a top professional would add, their raw material and methods, and an outside check. It returns the prompt and doesn't do the task | [`$sharpen`](../sharpen/SKILL.md) |
| Learn the expert words for what they are building, from neighboring fields that solved the same problem, and get their description rewritten with them | [`$reframe`](../reframe/SKILL.md) |
| Know how code works now, or where new code should live | [`$how`](../how/SKILL.md) |
| Know why code is shaped this way, or where a number came from | [`$why`](../why/SKILL.md) |
| Understand a change or subsystem, explained plainly | [`$teach`](../teach/SKILL.md) |
| Catch up on their own recent work on a topic | [`$recall`](../recall/SKILL.md) |
| Catch up on what changed in this chat since their last message, in plain words and small visuals, with every item waiting on them listed and decidable from the reply alone | [`$ketchup`](../ketchup/SKILL.md) |
| Catch up like `$ketchup`, in a short subtitled video of slides, with the waiting calls as text under it | [`$ketchup-video`](../ketchup-video/SKILL.md) |
| Know what a small diff could break outside itself | [`$blast-radius`](../blast-radius/SKILL.md) |
| Settle types and module shape before code that crosses a function boundary | [`$architect`](../architect/SKILL.md) |
| Get several attempts at one brief, merged into the best one | [`$arena`](../arena/SKILL.md) |
| Run parallel checks over slices or race independent workers | [`$swarm`](../swarm/SKILL.md) |
| Have different models review a diff and try to break it | [`$interrogate`](../interrogate/SKILL.md) |
| Fix a bug test-first when a cheap local test exists | [`$tdd`](../tdd/SKILL.md) |
| Apply TypeScript rules to `.ts` or `.tsx` work | [`$typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| Strip comments before review, using a reviewer that didn't write them | [`$no-comments`](../no-comments/SKILL.md) |
| Clean AI tells out of prose | [`$unslop`](../unslop/SKILL.md) |
| Cut agent-facing markdown bloat: replace enforceable rules with code, types, lints, or tests, then prune the rest by blinded ablation | [`$no-prose`](../no-prose/SKILL.md) |
| Write docs, an RFC, a README, a PR description, or a commit message to a standard | [`$technical-writing`](../technical-writing/SKILL.md) |
| Hear the last reply again in plain words | [`$bro`](../bro/SKILL.md) |
| Give agents a scripted way to drive the app and prove behavior | [`$create-verification-skill`](../create-verification-skill/SKILL.md) |
| Bring a verification skill and its feature map back in line with the app | [`$maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| Formally verify a race, invariant, or other property that tests rarely reach | [`$create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| Bring a formal verification back in line after the code it covers changed, and learn whether a failure is drift or a bug | [`$maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| Show a PM or designer what the user sees as a chart checked by a TLA+ model or a Lean 4 proof, with the shortest path to each state that breaks a rule and each step left unproven | [`$statechart`](../statechart/SKILL.md) |
| Vet a performance number before reporting or acting on it | [`$benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| Run a large or cross-cutting change, or one to review after stepping away | [`$figure-it-out`](../figure-it-out/SKILL.md) |
| Keep a decision log during a run, and review it afterward | [`$show-me-your-work`](../show-me-your-work/SKILL.md) |
| Pick a model for each role and a reasoning budget | [`$setup-pstack-capy`](../setup-pstack-capy/SKILL.md) |
| Turn their own working habits into a personal mode skill | [`$automate-me`](../automate-me/SKILL.md) |
| Turn what a finished task taught into skill edits | [`$reflect`](../reflect/SKILL.md) |
| Stop agents from repeating the same mistakes in this repo | [`$correct`](../correct/SKILL.md) |
| Build a page whose buttons trigger a Capy automation through a server-side webhook | [`$make-bot-ui`](../make-bot-ui/SKILL.md) |
| Find their way around pstack-capy | `$poteto-help` |

If a skill directory next to this one is missing from the table, read its frontmatter and route by its description. The `principle-*` directories are covered under principles below.

Close calls:

- `$how` explains what the code does. `$why` explains the reasons. `$teach` runs one or both and explains the result plainly.
- `$arena` gives every worker the same brief and merges the best parts. `$swarm` splits work into slices or a race and returns one report.
- `$architect` implements right after it settles the design. Add "with checkpoint" to review the design before it writes code.
- `$interrogate` reviews the diff. `$blast-radius` looks for breakage outside the diff and proves the one fact that makes the change safe.
- `$recall` rebuilds context across recent chats. `$ketchup` covers only this chat since the user's last message. Resuming one specific chat or branch is the Session pickup playbook.
- `$figure-it-out` designs one rigorous run, including a program that spans days and many PRs. The Autonomous run playbook drives one task to a finish condition.

Use only skills and tools present in this installation. For web interfaces use `tools.capy.browser`; for supported desktop applications read the built-in computer-use skill before using `tools.capy.computer`; for CLI checks use `tools.capy.bash`. A finite external follow-up uses `functions.wait`; recurring schedules or event-driven jobs use `tools.automation.create`, disabled unless the user asked to enable them. Platform callbacks for subagents and owned PRs are automatic, not polling jobs.

## Playbooks and principles

Playbooks are step lists inside `$poteto-mode`, not separate skills, so they have no independent skill invocation. Inside `$poteto-mode`, describing the task picks one, and these phrases name one directly:

- "babysit this pr" or "check on pr 123" runs Babysit. It drives the PR to merge-ready and stops there. It does not merge or enable auto-merge without an explicit grant for that action.
- "land the stack" runs Shipping.
- "take over this branch" runs Session pickup.
- "pause safely" runs Pause safely.
- "full autopilot on this queue" runs Autopilot-full. "autopilot, don't merge" runs Autopilot-stack. Neither label grants publication or merge permission by itself.
- "run the eval playbook" runs Eval.

The Playbooks section of [`poteto-mode`](../poteto-mode/SKILL.md) lists every playbook and when it applies. [Guide page 6](../../docs/guide/06-verify-and-ship.md) covers opening, babysitting, and landing a PR. Read metadata with `tools.pr.getOverview`, CI with `tools.pr.getChecks`, external feedback with `tools.pr.getComments`, and review findings with `tools.pr.getFindings`. A request to check status does not authorize edits or publication; use `tools.pr.create` only when shipping is authorized. For a PR owned elsewhere, use `tools.capy.subscribe` when an event watch is needed.

For work that spans phases or stacked PRs, asking `$poteto-mode` for a plan runs the [Multi-phase plan playbook](../poteto-mode/playbooks/multi-phase-plan.md), which writes the plan and doesn't implement it. For a design question, the Prototype playbook or `$architect` settles it in code first.

Principles are one-rule skills that `$poteto-mode` reads and cites in its replies. The user rarely invokes one. They steer with the names instead, as in "apply prove it works. show me the real output." Typing `$principle-<name>` still loads one on demand. [Guide page 8](../../docs/guide/08-principles.md) lists them.

## Fix a run that went wrong

| Symptom | Fix |
|---|---|
| The workflow stopped applying after a few turns | Invoke `$poteto-mode` for the current task and restate the goal. Request scoped `AGENTS.md` instructions only if persistent behavior is wanted. |
| A question got treated as the next step of the last task | Say "new task", or say the turn doesn't need the mode. |
| A new model choice had no effect | Confirm the workflow explicitly loaded `.pstack-capy/models.json` from the target repository and passed a valid override when starting the intended worker. Existing workers do not change merely because a file was edited. |
| Runs cost more than expected | See the cost paragraph under Get set up. |
| A skill did not load | Check its discovered name, description, and installed path; invoke `$name` explicitly and read its `SKILL.md`. `$poteto-mode` runs only the skills its selected playbook needs. |
| Parallel agents overwrote each other | Give code writers isolated `fresh` or `device` worktrees and disjoint ownership. Use `shared` for analysis, or strictly disjoint scratch outputs; keep one git writer per tree. |
| An overnight run moved but finished nothing | State a finish predicate and a budget. Use automatic callbacks for platform events and `functions.wait` only for external operations or bounded timers, not an activity loop. See [the overnight guide](../../docs/guide/07-overnight.md). |
| The reply claims success from a green build | Ask for the real command, flow, stored value, or profile. That's the prove-it-works principle. |

For a run that drifts, [`references/prompting.md`](references/prompting.md) has one-line steers. [Guide page 10](../../docs/guide/10-recipes-and-pitfalls.md) has more pitfalls and the recipes worth copying.

## Make pstack-capy my own

- [`$automate-me`](../automate-me/SKILL.md) drafts a personal mode skill from the user's own history, to use alongside `$poteto-mode`.
- [`$reflect`](../reflect/SKILL.md) after a session turns its lessons into skill edits the user approves.
- `$poteto-mode write a skill for <workflow>` runs the authoring playbook. The eval playbook tests a skill change blind.
- Keep a misbehaving skill’s fix separate from feature work. Leave edits uncommitted unless the user authorized shipping; use `tools.pr.create` for an authorized PR, never an implicit merge.

[Guide page 9](../../docs/guide/09-make-it-yours.md) covers each of these.

## Reply

Lead with the answer. Give at most one example prompt in a code block, adapted from [`references/recipes.md`](references/recipes.md) when one fits, then the link to that file. Keep it short unless the user asked for the whole map.
