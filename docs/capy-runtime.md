# Capy runtime contract

Use this contract whenever a pstack-capy workflow delegates work, communicates, persists configuration, or ships changes. Read the tool schema exposed in the current session before constructing a call. Session instructions and the person's explicit scope take precedence over a workflow's defaults.

## Skills and instructions

Read bundled skills relative to the active skill's absolute path. A skill's siblings are under `../<name>/SKILL.md`; its own references and scripts remain inside its folder. Pass absolute paths to delegates. Read a principle's leaf skill before citing it.

For repository-local use, install skills under `.agents/skills/`, this plugin's `docs/` under `.agents/docs/`, and `automations/` under `.agents/automations/`. Copy `README.md` and `LICENSE` to `.agents/` as well. Keep that directory relationship when copying. A plugin installation preserves it automatically.

Use root or nested `AGENTS.md` for repository instructions. Use a scoped Drive `AGENTS.md` or Drive skill only when the person asks for shared or personal reusable instructions. Runtime model choices belong in `.pstack-capy/models.json` in the target repository and are read by the mode; they are not implicit platform settings. Do not store credentials there.

## Delegation

Draft and start workers with `tools.subagent.create` and its `start` object, or `tools.subagent.start`. Select placement explicitly. `shared` sees current uncommitted work, `device` creates an isolated worktree on the current paired device, and `fresh` starts from pushed repository state on a cloud machine. A read-only brief is a scope instruction, not a separate tool mode. Never assume a fresh worker can see local files or unpushed commits.

Every kickoff you write starts with `Read <absolute path>/worker.md before anything else.`, naming [worker.md](../skills/poteto-mode/worker.md) beside the mode skill. Pass the goal, file ownership, relevant paths, acceptance criteria, and the applicable role brief from [roles](roles/poteto-agent.md). Inspect the returned `started` and `rejected` lists. An unstaged draft has not started work. Track workers by the dotted paths Capy returns, not machine identifiers.

Omit `model` to inherit. Set `model_id`, `reasoning_mode`, and supported `modes` only when the person requests a model or the role clearly needs a different one. Use model IDs and effort levels actually exposed in the session. Do not encode reasoning or speed into a model ID. If a configured model is unavailable, report it and use the workflow's documented inheritance fallback, unless the person requires that exact model.

Send instructions through `message_agent` with `to` set to the worker's path. Workers report with no `to`; `final` delivers completion and `needs_you` delivers a specific blocker with an `ask`. Ordinary assistant prose does not reach the parent. Read state with `tools.subagent.get` or `tools.subagent.list`. Inspect files and diffs on the worker's machine before shipping. Keep one git writer per tree and one push owner per branch.

Read [the engineering delegate brief](roles/poteto-agent.md) for build workers and [the comment review brief](roles/comment-sicko.md) for comment audits. These are prompt files; include their paths in a native subagent brief.

## Turns and waits

The person sees `message_user`, not ordinary assistant prose. Open substantive work with a short `working` declaration. End a user-requested turn with `final`, or `needs_you` plus the exact `ask` when only the person can unblock it. A worker answers its parent with `message_agent` instead.

Background commands return operation IDs. Register running operations with `wait` before ending the turn. Use detached execution for servers, background execution for commands that finish, and never rely on shell backgrounding. Long-lived servers may stop when the machine sleeps.

Subagent completions and enabled PR callbacks resume the owner automatically. Use `wait` for an external operation or a bounded timer, not a polling loop for platform callbacks. Use `tools.capy.subscribe` for a supported event that otherwise has no callback, such as a pull request owned elsewhere. Cancel subscriptions and stale waits once they are no longer needed. Confirm the current session's callback coverage; a repository without event delivery needs an explicit check or bounded follow-up.

Read another thread with `tools.thread.get`, including transcript pagination when necessary. Reading does not message it. Contact its agent only when coordination is requested. Ordinary parallel task work belongs in subagents, not new threads. Use Captains for long-lived crew coordination when the person requests one.

## Verification and artifacts

Run the smallest checks that can catch mistakes in the changed behavior. Use `tools.capy.browser` for web interfaces, `tools.capy.computer` for supported desktop applications, and `tools.capy.bash` for CLIs. Read the built-in computer-use skill before desktop control. Describe unavailable access honestly; do not claim a screenshot, benchmark, or test ran when it did not.

Attach screenshots and recordings to the user-facing final message. For public-safe PR evidence, use `tools.pr.uploadAsset` and the returned embedding instructions. Keep non-public data out of public attachments. Never print secrets, copy them into prompts, or commit them.

## Git, reviews, and shipping

Leave completed edits uncommitted unless the person asked for a commit or PR. Open authorized PRs with `tools.pr.create`, passing a concrete title, complete body, and the intended repository. Dependent PRs use the built-in gh-stack skill when available; a single follow-up may use an explicit parent branch as its base. Never invent a GitHub repository URL.

Before pushing, confirm the PR remains open. Read metadata with `tools.pr.getOverview`, CI with `tools.pr.getChecks`, external feedback with `tools.pr.getComments`, and Capy review findings with `tools.pr.getFindings`. Recheck feedback against the actual head and diff. Fix valid defects, explain irrelevant comments, and resolve addressed external threads with `tools.pr.updateReviewThread`. Batch finding dispositions with `tools.pr.updateFindings`. A pending review is not a clean review.

Only merge or enable auto-merge when the person explicitly authorizes that merge in the current conversation, or a qualifying standing repository merge grant applies. Workflow names such as Shipping or Autopilot do not grant permission by themselves. Before an authorized merge, require completed checks, independently verified behavior, addressed reviews, a clean mergeable state, and the intended head. Stop at the first unsafe dependency in a stack.

## Recurring work

Use `tools.automation.create` for recurring schedules or event-triggered work. Keep new automations disabled unless the person explicitly asks to enable them. Test with `tools.automation.trigger` and inspect run history with `tools.automation.list`. Read an existing automation before updating it; replacing its triggers replaces the entire set. Use a one-off `wait` for a finite follow-up, not an automation.

Discover integrations with `tools.mcp.find` and request them with `tools.mcp.request`. Use Capy's native GitHub, Slack, or Linear integration when it covers the service. Request credentials through secure environment or connection flows, never chat text.
