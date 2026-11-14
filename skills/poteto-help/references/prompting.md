# Word the prompt

Follow the [Capy runtime contract](../../../docs/capy-runtime.md). Read bundle skills from `skills/<name>/SKILL.md` and invoke them with `$name`; a rewritten prompt does not authorize work until the user sends it.

A prompt states the intent and the check for done. The playbook supplies the steps, so a few plain sentences beat a spec.

## Put in

- The goal. Say what is wrong or what the user wants.
- The done check. It can pass or fail. "Make it better" and a duration are not checks.
- The proof to show. Ask for the real command output, a video of the flow, the stored value, or a before and after number.
- What the user already knows. A symptom, a repro step, a log, or a link saves the agent a search.
- The real constraints. "repro first", "don't change any code yet", "zero behavior change", and "let me review before proceeding" each change what the agent does.

## Leave out

- The how. Say what to achieve, and leave the agent room to find a better way.
- A list of skills or steps. A hand-written order drops or reorders steps the playbook keeps. Name a skill only to override one choice.
- The user's theory of the cause, until the agent restates the problem. A stated guess narrows the search.

## Load the context first

- For a noisy report, ask the agent to restate the underlying issue in its own words and in plain English before it does anything else. A misreading shows up before any code exists.
- In a fresh thread, use `$recall` for earlier work on the topic. Name the relevant threads or project and date range. Read with `tools.thread.get` and its transcript pagination rather than searching private machine-local chat stores.
- Before a change to unfamiliar code, ask `$how` for the mechanics and `$why` for the reasons. An agent with no traced model fixes the symptom at the first plausible spot.
- Ask `$teach` to make the case for a choice, as in "convince me it fixes the cause and not the symptom". A case is easier to check than a summary.

## Design before the plan

- Never take the first design. Ask for prototypes of a few options, with screenshots or videos for UI, and pick from the evidence.
- Let prototypes answer the open questions. Don't review an abstract plan adversarially, because reviewers invent risks that never happen.
- For a shared package or API, ask for the README or a tutorial first, then work back to the code. The doc becomes the target the agent checks itself against.
- Ask for the plan only after the design is settled. Each step of the plan ends in a check.

## Follow up short

- "do it", "continue", and "keep going until done" are whole prompts once the chat holds the task.
- Start with "new task" when the subject changes. Otherwise the mode treats the message as the next step.

## Before stepping away

- Say "I’m stepping away", then specify which decisions the agent may make. Absence is not permission to publish, change persistent instructions, expose services, or merge.
- Write done as checks every iteration can run, with a time or cost budget and a stop condition.
- Name the base revision and placement: isolated `fresh` machines need pushed state, while `device` worktrees can use local branches. Use `shared` for analysis of uncommitted changes, with no project edits.
- Pre-answer genuine stop points: for example, whether commits or PR creation are authorized. Grant merge separately and explicitly, or say "do not merge".
- Ask for a decision log to audit later, kept with the task rather than written to Drive unless requested.
- Use automatic subagent and owned-PR callbacks. Use `functions.wait` for finite external operations or timers; use a disabled-by-default `tools.automation.create` only for a requested recurring schedule or event-driven job.
- Give an exit: "if you are genuinely blocked or reach the budget, stop and report the exact need or remaining gap".

## Steer in one line

- Restate the goal: "i said the goal is to repro. i did not ask for a fix yet."
- Name the principle: "apply prove it works. show me the real output, not the build log."
- A principle name works because the agent already read the rule. Its reply names the decision the rule changed.
