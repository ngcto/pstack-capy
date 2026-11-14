# Explore the design before building it

Use `$architect` when a boundary, data model, or API deserves competing designs. Give each runner the same problem, constraints, and acceptance criteria. Compare the results against the task rather than choosing the longest proposal.

Use `$arena` to compare concrete attempts. Keep competing writers isolated, evaluate against a shared baseline, and inspect any grafted changes before accepting them. Use `$swarm` to partition coverage, explore independent hypotheses, or run a controlled race. Specify what each worker owns so repeated work is deliberate rather than accidental.

Use `$interrogate` when a design needs an adversarial review. Reviewers should trace failure scenarios and distinguish a proven defect from a question that needs an experiment. Model diversity helps only when the chosen models are available and authorized.

Prototype an empirical fork. If a small sketch can settle layout, latency, ordering, or whether an eval separates two approaches, run it instead of asking the person to guess. Reserve clarification for a product decision evidence cannot settle.

For shared code, sketch the caller's experience and public contract before implementation. Then plan work in independently verifiable units, with dependencies beneath their consumers. Do not create a stack merely to divide unrelated changes into arbitrary sizes.

Depth should scale with uncertainty. A simple copy edit needs neither a design panel nor a benchmark. A cross-cutting state transition needs more than a quick approval from another agent.
