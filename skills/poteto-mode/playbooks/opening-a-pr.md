### Opening a PR

Run this only when the user authorized publishing. Otherwise leave scoped edits uncommitted and report the diff and verification.

1. **Protect the workspace.** Inspect status, branch, base, and any linked PR before changing git state. Preserve unrelated edits. Never reset a shared tree or sweep another worker's files into a commit. Use an isolated writer when needed and keep one git writer per tree. Confirm an existing PR is open before pushing; never recreate or push to a closed or merged PR.
2. **Prepare a reviewable diff.** Apply bundled `$unslop` to prose and `$no-comments` to code. Delete dead code and speculative guards. Run the repository's checks for touched paths with hooks enabled. Keep commits small and ordered when commits are authorized, staging exact paths rather than all files.
3. **Choose the base.** Independent work targets the intended trunk. Dependent work follows the built-in `$gh-stack` skill when available. A single follow-up can target an explicit parent branch. Record the exact parent head. A fresh worker must start from pushed state; local device branches need device placement.
4. **Create with `tools.pr.create`.** Read its current schema. Supply a concrete title, complete body, intended repository and base, and `draft: false` for reviewable work. Use the native tool rather than a CLI so the PR is linked to its owner and callbacks. For a delegated branch, the parent can create with the child's index. Re-read `tools.pr.getOverview` before reporting status.
5. **Report and continue the authorized phase.** Opening a PR does not authorize a merge. Native checks and configured reviews return to their owner automatically; when waiting only on those callbacks, end the turn. If callback coverage is absent, perform an explicit status check or register a supported subscription. Babysit is a distinct requested phase, not an excuse to stall building the rest of a queue.

**Title.** Use `type(scope): subject`, an imperative subject without a trailing period. Types include feat, fix, docs, refactor, test, chore, and perf. Name a real symbol only when it carries the change.

**Body.** Apply `$technical-writing`. Write a one-minute briefing, normally under 40 lines. Use these headings and omit only empty optional sections.

- `## Why` opens with the user's problem and the approach in one to three sentences.
- `## What changed` has one to three bullets on substantive changes.
- `## Scope` always states what is covered and what is deliberately left out.
- `## Tradeoffs` records alternatives a reviewer would reasonably ask about.
- `## Blast Radius` names affected users or systems and the remaining risk.
- `## Verification` lists actual commands or real-surface runs and their outcomes. A performance claim gives its unit and before/after value.

Attach screenshots or recordings when they prove behavior. Upload only public-safe media with `tools.pr.uploadAsset` and use its returned embedding instructions. Keep full SHAs, raw logs, and per-lane receipts in a linked artifact. Do not invent a URL.

**Reply:** the PR link, scope, checks actually run, evidence, and outstanding review or access limitations.

