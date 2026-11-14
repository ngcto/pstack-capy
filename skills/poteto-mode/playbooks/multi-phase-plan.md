### Multi-phase or multi-PR plan

Own the plan, not implementation. A plan is a checklist whose boxes name evidence an owner can produce and an operator can audit.

1. For one or two obvious files, explain why a separate program plan is unnecessary and stop.
2. Resolve empirical forks with Prototype before writing. Save branch/head or local-tree identity and artifacts for Appendix A. Ask only for product or preference calls an experiment cannot settle.
3. Use scoped readers when exploration spans subsystems. Create native subagents with explicit shared placement for local read-only work and inherited models by default. Return file pointers, contracts, test commands, and entry points, not source dumps.
4. Copy the skeleton below and fill every placeholder. Write at the user-requested path or `~/.capy/work/<run>/docs/plan.md`. Keep its headings and sub-block order. One PR owns one independently verifiable change. Name Autopilot-full only when the run has explicit merge authority; otherwise use Autopilot-stack. A standing program uses Orchestrate.
5. Apply `$technical-writing` and `$unslop`. Keep the body a how-to and the appendices explanation/reference.
6. Run `node <absolute-skill-path>/scripts/check-plan.mjs <plan.md>` and fix the reported structural problems. The checker validates the template, not implementation correctness or authority.
7. Hand back the path, dependencies, review gates, and checker output. Do not implement until the user's go.

**Verification.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

Every verification block starts with that rule. This rigorous program template has ten concrete live lanes per PR, including a regression lane against trunk. Schedule lanes in batches within the active slot limit; ten lanes does not mean ten simultaneous workers. Each uses the inherited model unless a currently available override is justified or requested. A genuinely inapplicable gate records the reason and evidence rather than a fabricated run. Do not invent a live interaction or performance claim for a static artifact.

A lane drives the real browser, desktop, command-line, or repository-specific surface. Browser uses `tools.capy.browser`, desktop uses `tools.capy.computer` after reading `$computer-use`, and CLI uses `tools.capy.bash`. Name the exact harness for mobile or other surfaces. A PR spanning surfaces has lanes on each.

The regression lane runs the same load-bearing scenario at trunk and head. If trunk lacks the feature, record that and gate the added behavior plus the end state the user waits for. Performance uses the same metric on both sides with a baseline measured first and interleaved probes. If scenarios differ, use absolute budgets for the added work and end-to-end state, not a misleading ratio. An interaction change is operator-review-gated with screenshots and a video before merge. A non-interaction PR states that its review gate is None.

````markdown
# <Program> plan

<Under ten lines. What changes, for whom, enforced contract, and PR ids in order.>

## How to read this

One box is one unit of work and names the evidence. Check a box only when its evidence exists, such as a file, log, screenshot, test run, or SHA. Nested boxes are sub-steps. The body is a how-to and appendices explain.

Run `<absolute-skill-path>/playbooks/<execution-playbook>.md`. <State publishing authority, who may merge, and operator-owned items. A workflow name grants none of these.>

Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

## Program checklist

### Arm the program

- [ ] State the protocol and this plan to the operator. Start only on the explicit go.
- [ ] Read the execution playbook, shared Capy runtime, relevant role brief, swarm skill, Opening a PR, and every leaf skill used. Record paths and versions.
- [ ] Establish native wake sources. Child completions and enabled PR callbacks resume the owner. Use external-operation waits only where callback coverage is absent.
- [ ] Record each meaningful status message in the decision trail. An unchanged automatic wake posts nothing.
- [ ] On hold or stop, send every owner a zero-writes instruction and stop the relevant subagent branches.

### Spawn owners

- [ ] Create one owner per PR with `tools.subagent.create` and explicit placement. Inherit the model by default.
- [ ] Inspect started and rejected lists. Queue work beyond the slot limit.
- [ ] Follow this dependency graph. <Independent PRs first; dependent PRs consume the exact parent branch/head.>
- [ ] Hold these file boundaries. <PR id and owned globs.>
- [ ] Hold these review gates. <Interaction-changing PR ids and operator evidence.>
- [ ] Record owner path, machine, branch, head, authority, phase, evidence, and next gate under `~/.capy/work/<run>/`.

### PR mechanics

- [ ] Preserve unrelated edits. Keep one git writer per tree and one push owner per branch.
- [ ] Use built-in `$gh-stack` when available for dependent PR mechanics.
- [ ] Open only authorized PRs with `tools.pr.create`, an explicit title/body/base, and `draft: false` for reviewable work.
- [ ] Apply bundled `$unslop` and `$no-comments`. Run repository checks for touched paths with hooks enabled.
- [ ] Triage current comments and Capy findings with native PR tools and the review rubric.
- [ ] Test the intended base. Avoid repeated rebases unless conflicts, base failures, or overlapping changes require them.

### Verdict and merge

- [ ] Run a full independent swarm at the code-ready head. Include repository gates, ten live lanes, relevant performance, and focused diff audits. Batch within capacity.
- [ ] Inspect the evidence, not only summaries. Block introduced bugs, failed gates, and wrong shipped docs.
- [ ] Refresh affected proof after behavioral changes. Use Shipping's patch-id and base-dependency rule after restacks.
- [ ] Read native overview/checks/comments/findings before handoff or landing. Pending reviews and missing required approvals are not clean.
- [ ] <Apply the execution playbook's explicitly authorized merge or no-merge handoff rule.>

### Boot recipe

Each lane uses the exact intended head in an isolated tree where writes are needed. Fresh machines require pushed state; device worktrees may use local branches.

- [ ] <Fetch/check out the exact branch and SHA without touching another worker's tree.>
- [ ] <Start backend and surface. Name readiness evidence and required safe environment.>
- [ ] <Deliver input through native browser/computer/bash or the named repository harness.>
- [ ] Save screenshots and logs under `~/.capy/work/<run>/lanes/<pr-id>/<lane>/`. Transfer or attach evidence across machines explicitly.

## <Task as a verb phrase> (<PR id>)

**Depends on.** <PR id or None.>

**Files.**

- [ ] <Edit, create, or delete a named path.>

**Build.**

- [ ] <One change with the symbol and file.>

**You see.**

- [ ] <Observable result with an exact output or screen state.>

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] <Test file, case, and runnable command.>

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `inherit` at the PR head.

- [ ] Lane 1. Regression lane against trunk. Run <same scenario> on trunk and head. Record absent trunk behavior honestly. Save `regression.png`. Pass when <predicate>.
- [ ] Lane 2. <Scenario.> Save `lane-2.png`. Pass when <predicate>.
- [ ] Lane 3. <Scenario.> Save `lane-3.png`. Pass when <predicate>.
- [ ] Lane 4. <Scenario.> Save `lane-4.png`. Pass when <predicate>.
- [ ] Lane 5. <Scenario.> Save `lane-5.png`. Pass when <predicate>.
- [ ] Lane 6. <Scenario.> Save `lane-6.png`. Pass when <predicate>.
- [ ] Lane 7. <Scenario.> Save `lane-7.png`. Pass when <predicate>.
- [ ] Lane 8. <Scenario.> Save `lane-8.png`. Pass when <predicate>.
- [ ] Lane 9. <Scenario.> Save `lane-9.png`. Pass when <predicate>.
- [ ] Lane 10. <Scenario.> Save `lane-10.png`. Pass when <predicate>.

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. <Same metric on both sides, plus diff-added work and user-visible end state if needed.>
- [ ] Probe. <Command/procedure with interleaved trunk/head runs, work/errors, and noise.>
- [ ] Baseline. <Record trunk value before changes.>
- [ ] Rule. <Numeric failure threshold or justified absolute budgets for unlike scenarios.>

**Review gate.** The operator reviews before merge.

- [ ] Save final screenshots under <media path>.
- [ ] Record a 30 to 60 second video of the changed interaction.
- [ ] Attach screenshots and video for the operator. Stop at merge-ready until the review gate is explicitly cleared.

**Merge.**

- [ ] Independent clean verdict at the intended head.
- [ ] Review triage complete, checks green, required approvals present, and clean native mergeability.
- [ ] <Explicit merge grant for these PRs, or no-merge operator handoff.>

## Close the program

- [ ] Every box has evidence or an honest inapplicability explanation.
- [ ] Account for all workers and cancel redundant external watches.
- [ ] Deliver the execution playbook's report.

## Appendix A. Prototype evidence

<Questions settled, exact artifact identity, evidence links, and remaining uncertainty.>

## Appendix B. Alternatives rejected

<Options weighed and why they lost.>

## Appendix C. Risks

<Each risk, owning PR, detection signal, and responsible owner.>

## Appendix D. Links and reading list

<Relevant docs, absolute skill and role paths, decision trail, and acceptance artifacts.>
````

**Reply:** plan path, ordered PR dependencies, operator-review-gated set, prototype findings and uncertainty, and checker output.

