# Incident & Postmortem Context

Run these queries only within your assigned evidence source, using the actual connected read tool discovered through `search` and `describe`, or `tools.capy.bash` for git. Do not create incident records, page people, post messages, or change tickets. Return inaccessible sources and retention limits as gaps, distinct from successful empty searches.

- **Linear**: look for tickets labeled `incident`, `sev-*`, `postmortem-action-item`, `reliability`
- **Slack**: search `#sev-*` and `#incident-*` channels around the dates the target code was added
- **Git**: commits with messages like "fix for incident", "add defensive check", "revert" followed by "re-apply with..." are strong signals
