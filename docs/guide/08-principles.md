# Steer with principles

Name a principle when it changes a concrete decision. Read its full skill before applying it. Principles should sharpen the task, not inflate the final reply with a checklist.

| Principle | Decision it guides |
| --- | --- |
| Laziness Protocol | Delete or simplify before adding a layer. |
| Foundational Thinking | Choose core structures and shared-state boundaries first. |
| Redesign from First Principles | Make the requirement native to the design. |
| Attack the Premise | Test a shared assumption after repeated failures. |
| Subtract Before You Add | Remove dead weight before extending a system. |
| Minimize Reader Load | Reduce hidden state and unnecessary indirection. |
| Outcome-Oriented Execution | Converge on the target rather than polishing an interim state. |
| Experience First | Judge scope through the person's actual experience. |
| Exhaust the Design Space | Compare concrete candidates when precedent is weak. |
| Build the Lever | Build a repeatable tool when it makes the work provable. |
| Model the Domain | Put state and invariants in the structure. |
| Boundary Discipline | Validate external inputs and keep internal logic clear. |
| Type System Discipline | Express valid states and exhaustive handling. |
| Make Operations Idempotent | Make retries converge after interruptions. |
| Migrate Callers Then Delete Legacy APIs | Move callers and remove redundant paths together. |
| Separate Before Serializing Shared State | Avoid sharing before adding locks or queues. |
| Prove It Works | Test the real observable outcome. |
| Fix Root Causes | Repair the first incorrect transition, not its symptom. |
| Sequence Work into Verifiable Units | End each unit with evidence before depending on it. |
| Test Behavior, Not Implementation | Assert a consumer-visible contract. |
| Explain the Number | Explain what a measurement actually measured. |
| Guard the Context Window | Keep bulk evidence out of the coordinating context. |
| Never Block on the Human | Proceed on reversible work within authorization. |
| Encode Lessons in Structure | Turn repeated guidance into a reliable mechanism. |

For example, “Separate Before Serializing Shared State” can change a design from multiple workers editing one checkout to one worktree per writer. “Prove It Works” changes a final check from compilation alone to exercising the user's saved-data flow.
