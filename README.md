# pstack

Capy's engineering workflows help you understand a system, choose a design, implement with deliberate parallelism, and prove the result. The goal is less code with stronger evidence.

Start with `$poteto-mode` and describe the outcome. Capy selects a playbook and reads the skills it needs. You can also invoke any skill directly.

```text
$poteto-mode Fix the search results that disappear after changing filters.
Reproduce it in the browser, fix the cause, and verify it with persisted data.
Keep the changes local.
```

## Start locally

This folder is the plugin root. It contains `plugin.json`, `mcp.json`, and one discoverable directory per skill under `skills/`.

For local use in a target repository, copy the skill folders into its `.agents/skills/` directory. Preserve each folder's references and scripts. Also copy this plugin's `docs/`, `automations/`, `README.md`, and `LICENSE` into `.agents/` so runtime, role, guide, and automation references resolve. Review existing files before copying; do not overwrite local skills without checking them. Start a new thread in that repository and select a skill with `$` or **Skills** in the composer.

For plugin installation, use **Settings → MCP & plugins → From GitHub repository** and enter `https://github.com/ngcto/pstack-capy`. Choose who can use it and which projects it covers. Use **Sync** on the plugin page to load a published update. Plugin skills are available on cloud machines; repository skills support work on your own computer.

No service credentials are needed for the plugin itself. Capy uses the integrations available to the thread when a workflow needs GitHub, Slack, Linear, or another service.

## Choose a workflow

| Goal | Skill |
| --- | --- |
| Route a task through a rigorous playbook | `$poteto-mode` |
| Configure role models and reasoning budgets | `$setup-pstack-capy` |
| Find the right workflow or improve a prompt | `$poteto-help`, `$sharpen`, `$reframe`, `$in-your-own-words` |
| Understand behavior, history, or prior work | `$how`, `$why`, `$teach`, `$recall` |
| Explore architecture or compare implementations | `$architect`, `$arena`, `$interrogate` |
| Cover independent slices with parallel workers | `$swarm` |
| Design a task-specific process | `$figure-it-out` |
| Build and maintain runtime verification | `$create-verification-skill`, `$maintain-verification-skill` |
| Prove modeled properties and explain failures | `$create-formal-verification-skill`, `$maintain-formal-verification-skill`, `$statechart` |
| Improve code and writing | `$no-comments`, `$unslop`, `$no-prose`, `$technical-writing`, `$typescript-best-practices` |
| Measure responsibly or build through a failing test | `$benchmark-checklist`, `$tdd` |
| Keep an auditable decision trail | `$show-me-your-work` |
| Learn from a run or create a personal mode | `$reflect`, `$automate-me`, `$correct` |
| Triage reports and reproduce issues | `$setup-benny`, `$triage-issue-reports`, `$reproduce-and-fix-issues` |
| Summarize or present a running task | `$ketchup`, `$ketchup-video`, `$make-bot-ui` |

The mode includes playbooks for investigation, bugs, performance, hillclimbing, runtime and trace forensics, features, refactoring, prototypes, visual parity, skill authoring, evals, PR care, shipping, autonomous runs, orchestration, queues, session pickup, safe pauses, phased plans, cleanup, and opening PRs. Its principle skills provide focused guidance you can invoke by name.

## Work safely in parallel

Use shared-machine subagents for reads and disjoint work that needs the current tree. Use isolated worktrees on your device or fresh cloud machines for concurrent writers. Give every worker its goal, owned files, evidence requirements, and an absolute path to its instructions. Review its actual result before accepting its summary.

Models inherit the thread's selection by default. `$setup-pstack-capy` can save explicit role choices using the models available to your session. Reasoning level and speed are separate settings.

## Finish with evidence

Name the observable finish condition before implementing. Verify the real interface, keep any screenshots or recordings with the result, and report what could not be checked. Opening a PR, committing, pushing, enabling an automation, and merging each follow the person's authorization and Capy's safety rules. A green check is evidence about a check, not proof of the user's outcome.

Read the [guide](docs/guide/README.md), the [Capy runtime contract](docs/capy-runtime.md), or the [Benny automation guide](automations/benny/README.md).

## Development

Use Node.js 24 or newer. Bun runs the PR and plan tools. For the statechart suite's live TLA+ checks, put Java on `PATH` and set `TLA2TOOLS` to the absolute path of a `tla2tools.jar` installation. For its Lean 4 proof checks, put `lean` and `lake` on `PATH`. Without those, the suite reports the skipped live checks separately.

This repository tracks the upstream `pstack` plugin at [cursor/plugins](https://github.com/cursor/plugins). [docs/upstream.md](docs/upstream.md) records the synced commit and the adaptation rules a refresh must follow.

```bash
npm ci
npm run check
npm test
npm run test:tools
npm run test:statechart
```

`check` validates the manifests, skill frontmatter, package limits, file containment, and local Markdown links. Tool suites exercise planning, PR monitoring, and statechart behavior.
