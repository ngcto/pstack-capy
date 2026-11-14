# Sentry Error History

## How to search it

Discover connected error tools with `search({ query: "Sentry organizations projects issues events releases analysis" })` inside `execute`, then inspect actual tool schemas with `describe`. Use only reads; no issue status changes, alerts, or release mutations. If the connection is missing or inaccessible, report the coverage gap.

1. **Orient.** Read the accessible organizations and projects when their slugs are unknown. Confirm the target environment before searching.

2. **Search issues related to the target.** Build queries from the exception class names the target handles, its function or class name, the error message strings it checks for, and its file path. Try natural-language search only when the selected tool supports it, for example "errors in PaymentService timeout" or "unhandled exceptions in uploadFile".

3. **Narrow by release and time window.** Read issue events filtered by release, time, environment, trace ID, and tags supported by the connection. Read tag-value distributions across versions, users, and environments. Check first seen and last seen against the ship date, affected releases against the fix release, and the frequency trajectory for spikes and resolution.

4. **Pull the full representative event.** Use its observed issue/event identifier or URL with the actual event-read tool. Does the stack trace pass through the target code? Do the tags and breadcrumbs match the conditions the target defends against?

5. **Check nearby releases.** Read releases around the target commit date and cross-reference their versions with the PR merge date. Do not assume a PR was deployed immediately when merged.

6. **Use automated analysis sparingly.** If the connection exposes Seer or another AI analysis, treat its root-cause output as a hypothesis, not authoritative evidence. Prefer existing analyses. Do not start a paid or state-changing analysis without authorization. The events and stack traces are the primary evidence.

## What to return

For each relevant issue:
- Issue ID and title
- Project and organization
- First seen / last seen timestamps
- Event count (and sampling rate if known)
- Affected releases
- A representative stack trace snippet showing relevance to the target (verbatim excerpt, not summary)
- First/last-seen correlation with the target's ship date
- Link to the issue
- Any author comments or resolution notes
