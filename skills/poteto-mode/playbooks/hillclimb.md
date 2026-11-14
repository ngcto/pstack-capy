### Hillclimb

Own the metric and experimental integrity. One hypothesis, one measurement, keep or revert. Never stack untested guesses.

1. Ground architecture with `$how` and name workload dimensions that move the number, such as data size, history, state, and concurrency. Reproduce the complaint first. Fix the harness if it cannot reproduce. Choose one metric, its better direction, and a checkable stop predicate pairing a target with a minimum attempt count when needed. Use the user's numbers; agree genuinely missing product targets.
2. Build and freeze a sensitive harness. Vet it with `$benchmark-checklist`. Compare realistic easy/hard cases, print errors and work completed, and sample enough to clear noise. One repeatable command emits the result. Record the baseline and a green correctness regression gate before edits.
3. Open `decision.tsv` under `~/.capy/work/<run>/` using `$show-me-your-work`. Each row records attempt, mechanism, change, before, after, delta, tests, kept/reverted verdict, and note. Read it before the next attempt.
4. Ground hypotheses in a specific architectural mechanism. For performance, use Perf issue's ordered mechanisms without importing its early-stop rule.
5. Run one attempt at a time. A useful delegate gets a tight scope, explicit machine placement, inherited model by default, the frozen harness, and a prohibition on changing it. Independent hypotheses can run in isolated trees. Measure baseline/head, run regression checks, review the diff, and accept only a noise-clearing improvement with correctness intact. Remove failed experimental edits without touching unrelated work. Commit one accepted unit only when authorized and log rejected attempts too.
6. Push past the first plateau by changing category, testing a shared premise, combining proven near-misses, or rereading the architecture. Correctness and simplicity outrank a number. A simplification that holds performance may be worth keeping.
7. Stop at the predicate or a defensible exhaustion of worthwhile ideas. Never lower the target to declare victory or spin without a new mechanism. Unattended external waits follow Autonomous run's wake rules, not a different stop rule.
8. Use Opening a PR only under publishing authority, with accepted units in evidence order.

**Reply:** metric/target, baseline to final and percent delta, accepted/rejected counts, each accepted mechanism, trail path, and the best remaining idea.

