### Perf issue

Own the measurement. Tie every fix to a trace and a realistic workload.

1. Capture a baseline on the affected surface. Read `$benchmark-checklist`, record work count and error count, repeat enough to estimate noise, and save the artifact.
2. Read `$how` to ground hypotheses. Do not claim a ceiling without measuring it. Try these mechanisms in order, cheapest first: stop unused work; avoid repeating it; do it less; defer it; move it off the user's critical path; do it concurrently; make each unit cheaper. Stop when an earlier mechanism meets the target.
3. Plan from the trace. Use `$architect` for a consequential boundary change. Delegate an exact scope when useful, with native placement and inherited models by default. Review the actual diff and verify each attempt before the next.
4. Capture a post-fix trace under the same workload and environment. Reduce large artifacts to queryable data, such as JSON to SQLite. Compare interleaved baseline/head runs, correctness, work completed, and variance. Wrong-surface or inconclusive data is not a pass.
5. Cite one primary before/after metric with its unit and delta. Link raw artifacts and methodology rather than flooding the PR.
6. Run Opening a PR only if publishing is authorized. Use Hillclimb for sustained metric optimization rather than this one-off fix.

**Reply:** realistic workload, baseline, post-fix value, noise and delta, correctness gate, and artifact paths.

