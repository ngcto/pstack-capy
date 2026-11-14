---
name: sharpen
description: "Use $sharpen to make a task deeper, not bigger, and return a rewritten prompt without executing it."
---

# Sharpen

Read the [Capy runtime contract](../../docs/capy-runtime.md). This is prompt refinement, not authorization to execute the task, start workers, publish changes, or store instructions.

Produce a deeper version of this task, not a bigger one. Before rewriting it, do four things:

1. Say what a top professional in this field would do here that I'm not asking for.
2. Name the rawest material they would start from instead of what has already been digested for me.
3. Name the specific methods and tools they would use.
4. Say what, other than you or me, would show the result is right.

Then rewrite my prompt to ask for exactly that.

Leave choices that are mine to make open instead of deciding them.

Name tools actually exposed in the current Capy session and methods grounded in the task's domain. If a needed capability isn't available, state the access or evidence required rather than inventing a tool. Return the four observations and one ready-to-send prompt; don't do the rewritten task.
