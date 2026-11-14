---
name: blast-radius
description: "Use $blast-radius to find breakage beyond a diff and prove the safety fact the change depends on by running real code."
---

# Blast radius

Read the [Capy runtime contract](../../docs/capy-runtime.md). Use `$how`, `$why`, and other companion skills from the bundle's root `skills/<name>/SKILL.md` paths; resolve siblings relative to this file when installed.

Find what a change breaks somewhere else, before it ships. Use for "blast radius of X", "what could this break", or reviewing a small diff you don't trust yet.

Companion to `how` and `why`. `how` tells you what the code does. `why` tells you why it's shaped that way. Blast radius tells you what it breaks somewhere else.

Listing the callers is not the job. The agent can grep those in a second. The job is the breakage grep won't show you.

## Don't trust your own writeup

A blast-radius writeup that sounds right is worthless. It reads as convincing whether or not it's true. So don't hand back the writeup. Find the one or two facts the whole thing depends on and prove them by running code.

### How sure are you

For each fact the change's safety depends on, get it as far down this list as is cheap, and say where it stopped.

1. You said so. Worthless on its own.
2. You pointed at the line. A real `file:line`, or the library's own source.
3. You showed the bad case can't happen. You walked the failure step by step and it doesn't reach.
4. You ran it. A script or test that calls the real code and fails loud if you're wrong.
5. You reproduced it in the running app.

Step 4 is usually one small script that imports the same library the app ships and calls the exact function you're worried about.

## Steps

1. Read the change. The diff, the symbols it adds, changes, and deletes, and what it now does differently, including the part the diff doesn't spell out. Use `$why` to trace the PR and commits. For a PR, use `tools.pr.getOverview`, `tools.pr.getChecks`, `tools.pr.getComments`, and `tools.pr.getFindings` for native state and feedback; inspect the exact head diff and local git history for code evidence. Record the base and head SHAs so the proof applies to a known revision. For a dirty tree, record that fact and the exact diff being examined.
2. Find the one fact it's safe because of. Most changes that look risky are safe because of a single fact, like "this call only drops already-dead cache entries and does nothing else". Find that fact. If it holds, most risky cases are cleared at once. Spend your time here, not on a long list of maybes.
3. Look where grep stops. Read the source of the library you call, and check its pinned version and any local patch. Work out when things run: microtasks, unmount and teardown, Solid versus React. Follow what a symbol search misses: the JSON an API returns, a DB column, a wire format, another language reading the same bytes, a feature flag, code three hops downstream.
4. Be honest about each risk. Give it a real chance of happening and a real cost if it does. Keep the risks you confirmed. List the ones you checked and cleared separately. Same rules as `why`. Cite a real `file:line`, a search that finds nothing is still an answer, and never make up a caller or an API.
5. Prove the one fact. Write a script or test that runs the real code, run it, and paste what happened.
6. For a big or wide change, use `$arena` for independent analyses of the same safety question. Each candidate gets the same exact revisions and evidence requirements. Analysis-only children use `tools.subagent.create` with explicit `start: {machine: "shared"}` and a prompt prohibiting edits; use isolated `"fresh"` or `"device"` placement for runnable experiments that modify code. Inherit the model by default and use currently exposed model IDs only when a justified model split is requested. Reconcile claims against real code rather than counting votes.

## What to hand back

- **What it does.** What changed, including the part that isn't obvious.
- **The one fact it's safe because of.** State it, say which step you got it to, and show the proof. If you couldn't prove it, write unproven.
- **Risks.** Each names how it breaks, the `file:line`, how likely and how bad, and how to check. Paste the proof for the ones that matter.
- **Cleared.** What you checked and why it's fine.
- **Before publication.** The cheapest test or repro that catches the real bug, including the script you wrote. A review request is not permission to commit, publish a PR, or merge.

Write it through `unslop`, cite real code, and strip anything private before it goes anywhere public.

**Reply:** the writeup above, with the one safety fact either proven or marked unproven.
