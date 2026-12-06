# Understand before changing code

Use `$how` for the live mechanism. It sends one read-only reader through the code and returns the architecture, the runtime flow, and the non-obvious parts, with file and symbol evidence. Ask for a trace narrow enough to verify.

Use `$why` for the decisions behind that mechanism. It answers from the record, not the code: the commits and PR discussions that introduced the code and each later change, then other sources available to the thread when that trail is thin. A missing record stays unknown; it is not permission to invent intent. `$teach` combines mechanism and rationale into an explanation for a person.

```text
$how Trace a saved search from the submit handler to the next page load.
$why Why does the retry queue use one ordering key per account?
$teach Explain this subsystem and the tradeoffs behind it.
```

Use `$recall` to reconstruct prior work from thread history and current repository state. Session pickup handles an in-flight task: read the actual transcript, check the branch and worktree, inspect open PRs and running operations, and distinguish completed work from promises in the earlier conversation.

An explanation request does not authorize implementation. If the question exposes a bug, the investigation should provide the evidence, the smallest concrete fix, and the tradeoff before asking whether to make it.
