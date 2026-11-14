---
name: recall
description: "Reconstruct your recent working context from your own chat history, live state, and the shared record (user reports, prior fixes, incidents), then hand back a tight current-state brief. Use for 'recall my work on X', 'catch me up', 'what have I been working on', 'where did I leave off', before starting or resuming work."
---

Read [Capy runtime](../../docs/capy-runtime.md) before using tools. Invoke this skill as `$recall`.

# Recall

**Before you start or resume work, you rebuild the user's recent working context and hand back a tight capsule of where things stand now and what to do next.**

Keep it tight and on-topic. Read only what the in-scope threads need, then stop.

Your context lives in two records. Your own chat history holds what you did and decided. The shared record holds everything that happened around the same code under other names: the symptoms users keep reporting, the fixes that shipped and got reverted, the errors still firing in prod. That second record is what the **why** skill searches, across source control, the issue tracker, chat and issue channels, long-form docs, and error tracking. A feature with a long bug tail keeps most of its story there, so don't reconstruct it from your transcripts alone.

Use `tools.thread.list` to discover in-scope threads, then `tools.thread.get` to read them. The active thread is `thread_id: "this"`; do not infer filesystem transcript paths.

1. Classify, then route. For one specific prior thread, read that thread directly and reconstruct its state. Turning habits into a reusable skill requires an explicit request for that artifact. A human-readable work summary alone is a different task. Recall loads working context across recent chats before you act. If the user already gave you a full state capsule (paths, branch, the change), use it and skip the mining.
2. Lock the scope before searching. Pin the window ("recent" is a real range, default the last 7 days), the topic if named, and the workspace (default the active one. Never read another project's transcripts without being asked). State the scope back. Never quietly turn "all" into "recent N".
3. Search thread metadata first. Use `tools.thread.list({ project: "this", owner: "me", updated_since: "<window-start ISO-8601>", include_archived: true, limit: 100 })`, adding `search` for the topic when useful. Search ranks rather than filters and may widen scope, so reject other-project and out-of-window hits explicitly. Follow list cursors for a full window; order candidates by actual `updated_at`, not IDs. For each relevant thread, use `tools.thread.get({ thread_id, transcript: { limit: 100, tools: true } })` and page with `transcript.beforeCursor` as `transcript.before` to reach the relevant events. Skip the current recall request and irrelevant evaluation or test threads. For one or two threads, read directly. For a larger corpus, explicitly read `.pstack-capy/models.json` if present, then create/start reading subagents with `machine: "shared"`, omitting `model` to inherit unless a valid `roles["judgment-and-prose"]` override applies. A missing role or JSON `null` means inherit; a selected override must be an object with a current exposed `model_id` and separately supported `reasoning_mode` and `modes`. Divide distinct thread IDs among them, pass the scope and pagination rules, inspect start rejections, and prohibit writes. Each returns one block per thread: topic, user's goal, decisions, open work, struggles and corrections, and artifacts (PRs, tickets, branches), citing thread and event IDs. Keep raw transcript pages with the readers and collect their concise final reports via `message_agent`; use returned dotted paths for follow-ups.
4. Sweep the shared record whenever the topic names a feature, file, subsystem, area, or bug. This is the default, not a judgment call, and "my work on X" does not exempt it. Read `$why` and use its source investigators, but steer their question from "why was this built this way" to "what's the current state, what's been tried and didn't hold, and what are users still reporting". Reuse its per-source playbooks, run the investigators in parallel with the chat-history mining, and inherit its posture: one investigator per source, null results are findings, discover tools with `search` and `describe`, record unavailable sources, and say so. Fold what comes back into the brief. Skip this step only for pure activity recall with no named target ("what did I do this week"), where your own history and live state are the entire answer.
5. Verify against live state. Take the PRs, branches, and tickets that the mining and the sweep surfaced and check them using `tools.capy.bash` for git, `tools.pr.getOverview` and `tools.pr.getChecks` for PR state, and the available issue tool for ticket state. Inspect actual schemas before calls; use authenticated `gh` only when needed for missing remote details. When the answer hinges on what an agent actually did (the tools it ran, files it read, errors it hit), read the relevant full `tools.thread.get` transcript pages with `tools: true`, not just the recent summary or a truncated materialization.
6. Write the brief to the contract below. Group by thread. Stay on the named topic.

## Output contract

Lead with the capsule, then the thread status, then the problems, then the next move. Deeper detail goes below or gets cut.

- **Capsule.** At most 5 bullets. What this work is and where it stands overall.
- **Threads.** One line each, prefixed with exactly one status tag: `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[reverted #N]`, or `[planned, not started]`. A thread with no tag is not done yet, so tag it.
- **Problems.** At most 5, the recurring ones. Include the symptoms users keep reporting and any fix that shipped and was reverted, so the next attempt starts where the last one failed.
- **Next move.** The single most useful next action, concrete.

An adjacent feature or ticket stays out unless it blocks this one. When the capsule and thread lines outgrow a screen, cut detail before you cut threads. Write plainly and concisely, cite chat findings by thread and event ID and shared-record findings by their source (PR #, ticket ID, chat permalink, error-tracker issue), and sanitize private context before any public output.

**Reply:** the brief, to the contract above.
