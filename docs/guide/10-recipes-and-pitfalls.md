# Recipes and pitfalls

## Understand an unfamiliar subsystem

Ask `$how` to trace one real request. Ask `$why` for the decisions that affect the change you are considering. Use `$teach` when you need the explanation to make sense without already knowing the code.

## Turn a noisy report into a fix

Use `$in-your-own-words` to restate the outcome and constraints. Use `$blast-radius` to find affected consumers. Start the bug-fix playbook with a reproduction, and use `$tdd` if there is a cheap local regression target. Verify the original surface after the fix.

## Compare designs without duplicating work

Use `$architect` for alternative shapes, `$arena` for competing implementations, and `$interrogate` for adversarial review. Give all candidates the same finish condition. Use `$swarm` for complementary coverage and make overlaps deliberate.

## Verify a risky claim

Use `$benchmark-checklist` for measured performance. Use formal verification for a precise bounded invariant. Use runtime verification for the real user flow. Combining them strengthens evidence only if each checks a different failure mode.

## Keep a long run honest

Record an observable completion predicate and use `$show-me-your-work`. Review the actual head and artifacts before shipping. Use `$ketchup` to catch up and `$ketchup-video` when motion is the evidence the person needs.

## Redirect drift

State the missed constraint and the expected observable behavior. Ask the agent to recheck the disputed claim with fresh evidence. If the request is explanation only, say so. If you want work to stay local, say so; if you want a PR, ask explicitly.

## Avoid common failure modes

Do not use a fresh cloud worker for unpushed local state. Do not let several workers commit in the same tree. Do not confuse a passing check with the intended behavior, a pending review with approval, or a plan with an operation that has actually started. Do not keep polling for a callback already routed to the thread. Do not enumerate skills in the prompt, because the playbook already sequences them and a hand-written list reorders or drops steps.

When the same failure survives several fixes, test the shared premise. When access is missing, name the exact access needed. When a workflow genuinely needs a product decision, ask one concrete question instead of inventing the answer.
