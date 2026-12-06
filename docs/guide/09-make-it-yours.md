# Make the workflow yours

`$automate-me` turns a recurring working style into a focused reusable mode. Keep the rules grounded in observed needs, with clear triggers and concrete checks. `$reflect` reviews a session for lessons and proposes where each one belongs. Persist instructions only when the person asks; a correction during a task is not a request to rewrite organization policy.

`$correct` repairs the environment or instruction that caused an avoidable failure. For shared project Setup, read Capy's built-in setup skill, prove commands on the current machine, and test a snapshot before declaring the Setup fixed. Do not change a shared Setup as a side effect of unrelated work.

Author a skill as a narrow workflow with a useful description, a clear entry condition, actionable steps, evidence, and stopping rules. Put repo skills in `.agents/skills/<name>/SKILL.md`. Keep scripts and detailed references beside the skill so the main file stays readable. Read the skill-authoring playbook before changing a bundled skill.

`$no-prose` audits agent-facing markdown top-down: it inventories `AGENTS.md`, skill files, and architecture docs, replaces mechanically enforceable rules with code, types, lints, or tests, deletes dead prose, and prunes whatever survives by blinded ablation. `$correct` starts from a mistake an agent keeps making; `$no-prose` starts from the prose itself.

Use `$technical-writing` for documentation structure and clear instructions. Use the Eval playbook to compare prompt or skill changes against the same tasks. Blind the comparison where possible and define the score before seeing which version wins.

`$make-bot-ui` can present a running workflow through a purposeful interface. Show real state, actual artifacts, and meaningful controls; do not replace evidence with a decorative progress meter.

Keep configuration and policy separate. `.pstack-capy/models.json` configures role defaults. `AGENTS.md` carries authorized repository instructions. Drive holds explicitly requested reusable shared material. None should contain secrets.
