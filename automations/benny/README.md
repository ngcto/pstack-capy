# Benny

Benny is pstack-capy's issue-report workflow: one Capy automation triages Slack reports, and another reproduces confirmed bugs, verifies existing fixes, and may prepare a bounded draft fix.

The three discoverable skills live at the plugin's root skill directory:

- [$setup-benny](../../skills/setup-benny/SKILL.md) validates configuration and prepares disabled automations when requested.
- [$triage-issue-reports](../../skills/triage-issue-reports/SKILL.md) classifies, traces, routes, deduplicates, and delivers one thread-only verdict.
- [$reproduce-and-fix-issues](../../skills/reproduce-and-fix-issues/SKILL.md) requires real UI proof before a fix and verifies existing artifacts without competing changes.

## Set it up

1. Invoke `$setup-benny` and name the target repository and Capy project. Use [the workflow intent](./FOR_AGENTS.md) to confirm the desired behavior.
2. Copy and fill [configuration](./templates/configuration.example.yaml), [feature-map](./templates/feature-map.example.md), and optional [routing](./templates/routing.example.md) examples into user-owned files such as `.pstack-capy/benny/`. Keep secrets in configured integrations or project environment variables.
3. Make the skills and templates available to fresh automation runs through the installed pstack-capy plugin or the selected repository branch. Check that every referenced configuration file is available in that checkout; do not commit unless asked.
4. Review trigger filters, permissions, model inheritance, budgets, draft-PR authorization, and immutable source-thread rules. No automation is created or enabled by reading these files.
5. When explicitly requested, use Capy's automation tools to create disabled drafts or update existing automation IDs. Run a harmless authorized test before enabling traffic with the user's approval.

All source-channel replies stay in the original Slack thread. A separate optional operations channel holds detailed repro evidence and status. Missing context, permissions, or UI capabilities fail closed.
