---
name: why
description: "Use for 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-backed thresholds. Answers from the record, not the code. Use $how for runtime behavior."
---

Read the [Capy runtime](../../docs/capy-runtime.md) before using tools. Invoke this skill as `$why`.

# Why

Answer from the record, not the code: read the commits and PR discussions that introduced the target and each later change, and other sources if the trail is thin. Cite what the authors wrote, mark your own inferences as inferences, and say what the record does not answer.

Search wide enough to find what the authors wrote. Source control and the pull requests and issues around the target come first. When that trail is thin, look in long-form docs, issue trackers, team chat, observability, error tracking, or the analytics warehouse, using whichever integration the thread exposes through `tools.mcp.find`. Report a category you could not search as a gap with its reason, not as a silent skip.

Spawn independent readers with `tools.subagent.create({ tasks: [{ title, prompt }], start: { machine: "shared" } })` when several categories need searching. Each prompt carries the full question, the code anchor, and the evidence it must return, because a child does not inherit this conversation. Read [the delegate brief](../../docs/roles/poteto-agent.md) into each one and inspect the returned `rejected` list.

Keep three layers apart in the answer: what the record says, what you infer from it, and what nobody recorded. If the question is a precursor to changing the code, close with the constraints a change must respect, named as Preserve, Change, Avoid, and Risk.
