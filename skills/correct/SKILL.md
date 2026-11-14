---
name: correct
description: "Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, then types, then a lint whose error names the fix, then a test, and write docs last. Prove each check fails on a real past mistake. Repeat this each time the operator corrects you. Use for $correct."
---

Read [Capy runtime](../../docs/capy-runtime.md) before using tools. Invoke this skill as `$correct`.

# Correct

The operator keeps correcting agents in this repo for the same mistakes. Change the repo so the next agent can't make them.

Assume every contributor is an agent that sees only the files it opened, copies the nearest example, and takes the shortest path that compiles. Design the repo so a change that looks right from one file is right for the whole repo.

## Find the mistake classes

First, use `tools.capy.bash` to inspect recent commits, reverts, and workaround comments; use `tools.capy.read` for applicable `AGENTS.md` and repository conventions. Use `tools.pr.getComments` and `tools.pr.getFindings` for linked review evidence, and `tools.thread.get` transcript pages with `tools: true` for the user's corrections. Discover any connected service tool with `search` and inspect its schema with `describe` before calling it. Group the mistakes into classes. A class counts once it has happened twice.

## Fix each class at the highest level that works

1. **Eliminate it with architecture.** Give each piece of state one owner and each task one supported way. Hide internals so the wrong import fails. Replace hand-synced lists with one source of truth. Delete old ways and dead code an agent would copy.
2. **Enforce it with types so the bad state can't be written.** If bad code still compiles, add a lint or CI check whose error names the file, type, or function to use instead. If the pattern is already common, fail only when a change adds more.
3. **Test the behavior.** Add regression coverage that fails when the intended behavior breaks and remains stable across internal refactors. Do not weaken or delete an existing test to make the change pass; changing an incorrect test requires evidence that its expected behavior contradicts the user's contract.
4. **Write docs or agent rules last, only for judgment calls.** Nothing fails when an agent skips them.

## Fix and prove

Apply focused edits with `tools.apply.patch` and run the repository's checks with `tools.capy.bash`. For a historical bad example, use an isolated scratch copy or worktree and prove the check fails there; never reset or overwrite the user's working tree. Show the negative control and the fixed pass.

Then fix the most frequent classes now as separate reviewable units. Leave changes uncommitted unless the user explicitly authorized commits. Prove each new check fails on a real past mistake. Run the same command locally and in CI. Exceptions go on the offending line with a reason, an expiry date, and a human's approval.

## Keep the rule table

Last, include a table pairing each rule with what enforces it in the reply or the requested implementation artifact. Edit repository `AGENTS.md` or a Drive scope's instructions only when the user explicitly asks for that instruction update and scope; do not infer permission from a correction. When the operator corrects you, fix the mistake and update the enforcement table in the authorized artifact. If the rule was already there and nothing enforces it, that's a repeat, so fix it at the highest level in the same change. Drop a prose rule once the mechanism makes its mistake impossible, but keep the enforcement evidence in the change summary.

**Reply:** each class with its evidence, the level you picked, and why a higher level didn't work.
