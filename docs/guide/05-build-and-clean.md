# Build and clean the change

Start from the chosen data shape and the observed behavior. Keep validation at boundaries, make illegal states difficult to express, and delete dead paths as callers move. Match the repository's conventions instead of introducing a new framework for one task.

Use `$tdd` when the person asks for a failing test or a cheap, clear regression target exists. Observe the failure before implementing the fix. Never weaken an existing test to hide a defect. When a test harness is expensive or unrelated, choose the smallest check that could catch an error in the changed path.

Load `$typescript-best-practices` for TypeScript changes. Its guidance covers domain types, external data, exhaustiveness, and avoiding unsafe escapes. Type checks complement behavioral proof; they do not replace it.

Use `$no-comments` to inspect narration, commented-out code, and comments hiding structural problems. Keep legal notices and genuine external constraints. A confusing internal symbol should be redesigned or renamed rather than explained with a paragraph.

Use `$unslop` and `$technical-writing` for user-facing copy, docs, and delivery notes. Explain the observable outcome and the maintainer's consequence without restating every implementation detail.

Before delivery, inspect the actual diff. Remove scratch files, check for secrets, preserve unrelated changes, and rerun the checks covering the last edit. Leave changes uncommitted unless a commit or PR was requested.
