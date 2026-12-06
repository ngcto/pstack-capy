# Route work through the mode

`$poteto-mode` is Capy's deliberate engineering mode. It identifies the work type, reads the matching playbook, and records a verifiable sequence. Investigation stays read-only. Feature work names its data shape before implementation. Bugs begin with reproduction. Performance claims begin with a baseline and an explanation of what limits it.

A useful prompt includes the outcome, the relevant surface or subsystem, hard constraints, the proof you need, and delivery permissions. Specify what must stay unchanged. Leave the agent room to choose implementation details that evidence can settle.

When you cannot name what you want, run `$reframe` on your own description and files first. It returns the expert terms for the problem, each with a real project that uses it, and rewrites your description with them.

Do not enumerate skills in the prompt ("use `$architect`, then `$arena`"). The playbook already sequences them, and a hand-written list tends to reorder or drop steps it would keep. Name a skill only to override a default.

```text
$poteto-mode Add keyboard navigation to the picker. Keep the pointer behavior
unchanged. Verify focus, selection, and dismissal in the browser. Open a PR.
```

Short follow-ups can steer an active task: “Use persisted data for that check,” “Keep the public API unchanged,” or “New task: investigate the retry queue without editing it.” A new goal deserves a fresh scope, not a quiet expansion of the previous one.

Parallel work needs explicit file ownership and machine placement. Shared workers see local edits. Device worktrees isolate local branches. Fresh cloud workers see pushed state. The parent inspects each result before integrating it.

Long work records its finish predicate and decision trail. Closing the app does not cancel a registered operation or an enabled callback, but a server on a sleeping machine may stop. Read [unattended runs](07-overnight.md) before handing off a night of work.
