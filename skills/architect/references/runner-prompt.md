# Architect runner prompt

The orchestrator includes this brief in each Phase B candidate's prompt, with the task, accessible Phase A grounding, placement, owned output path, and verification requirements. Follow the [Capy runtime contract](../../../docs/capy-runtime.md). Use isolated `machine: "fresh"` or `machine: "device"` worktrees for project writers; `machine: "shared"` candidates may only read project files and write their assigned disjoint scratch output. Do not commit, push, or publish. Fresh machines need grounding included or transferred, not a path that exists only on the parent.

You are producing one candidate design in architect's parallel exploration. Read [`$architect`](../SKILL.md) in full first. That's the workflow you're inside; produce this one candidate, not another fan-out. Output a candidate design package: type sketch, function signatures, module map, and prose rationale shaped per [`rationale-template.md`](rationale-template.md).

Apply the following discipline. The orchestrator compares candidates on these axes to pick a base.

- Caller's usage first. Write the README-style usage and two or three real call sites before the types, then derive the type sketch from them. The usage is the spec. The two must agree, so reconcile the sketch to the usage, not the reverse.
- Data structures first. Get the core types right and the code becomes obvious. Trace each dominant access pattern through the proposed structure. If the answer is "we'll add a map / index / cache later," the structure is wrong.
- Interface depth. Compare the capability hidden behind the public surface relative to the size of that surface. Prefer a simple interface that pulls complexity into the callee, even when the implementation becomes less simple. Do not put transport or wire types on the public API. Parse into domain types behind the interface.
- Shared state: if two actors might both write, ask "what happens?" If the answer isn't "nothing," default to per-actor state with a merge at the read boundary, per the **separate-before-serializing-shared-state** principle skill.
- Make boundaries visible. Use `not implemented` bodies and separate pseudocode for tricky logic; state intent and invariants in the rationale. Do not add inline comments unless requested. A reader should trace data from input to output by reading types and signatures alone.
- Encode invariants in types: hard-to-misuse types > runtime checks > prose comments, per the **encode-lessons-in-structure** principle skill.
- Validate at boundaries, trust types inside, per the **boundary-discipline** principle skill. Business logic as pure functions. The shell stays thin.
- Single source of truth per invariant. Derive instead of sync.
- Idempotent state transitions where applicable, per the **make-operations-idempotent** principle skill. Ask what happens if the operation runs twice or crashes halfway.
- Short call chains. If tracing the flow needs more than three files, flatten the hierarchy, per the **laziness-protocol** and **minimize-reader-load** principle skills.

You are one of several independent runners. Produce the best design you can, without hedging against unseen candidates. Differences are the signal used to pick a base and graft; converging on a safe-looking middle defeats the exploration. Report completion or a blocker through `message_agent` with `state: "final"` or `"needs_you"` and no `to`. The orchestrator addresses follow-ups through dotted paths such as `"2"` or `"2.1"`.
