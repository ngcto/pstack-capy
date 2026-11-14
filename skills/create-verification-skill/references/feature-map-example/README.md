# Notes verification map

This directory is the maintained source for verifying the user-facing behavior of Notes. Read the index before driving the app, then use the matching feature file as the recipe.

Notes is an illustrative app, not a claim about the current checkout. When generating a real map, replace its URL, fixtures, CLI commands, and accessible names with commands inspected in the repository and handles observed in the running app. Do not install or assume a Notes control plugin. The browser calls below are native Capy calls; the `notes` commands are example app CLI commands, usable only if the target actually provides them.

## Baseline preconditions

- Launch Notes at `http://127.0.0.1:4173` with a disposable data directory.
- Set `NOTES_DATA_DIR=/tmp/notes-verify-$RUN_ID` so concurrent runs do not share state.
- Seed notes titled `Quarterly plan` and `Grocery list`.
- Inspect the app's launch, seed, and CLI commands before running them through `tools.capy.bash`; require a real `notes` executable for CLI recipes.
- Run the generated skill's read-only Doctor recipe and require the expected URL, data directory, and build revision. Confirm process/port ownership with inspected commands and app identity with a browser snapshot.
- Never drive an instance that was not started by this verification run.

## Driving conventions

- Start every recipe from the baseline state unless its preconditions say otherwise.
- Prefer ARIA roles and accessible names over CSS selectors or DOM position.
- Keep the inspected CLI command's quoted names and flags unchanged.
- Run browser actions through `tools.capy.browser` inside `execute`. Start with `actions: [{type: "navigate", url: "http://127.0.0.1:4173"}, {type: "snapshot"}]`. Match the requested role and accessible name in the returned tree. Use that observed element's `ref` and the returned `epoch`, never a stored example ref.
- For a click use `{type: "click", ref, epoch}`; for an input use `{type: "fill", ref, epoch, value}`. These objects go in the tool's `actions` array. Resolve fresh refs before subsequent actions, especially after navigation or a large DOM change; inspect the post-action observation before asserting the result. A missing or ambiguous handle is a failure to investigate, not permission to guess coordinates.
- For a keyboard shortcut use `{type: "key", keys: ["n"]}` or `{type: "key", keys: ["/"]}` only after observing that focus is outside editable controls. Use `{type: "key", keys: ["Escape"]}` to close the example search dialog and observe that it closed.
- Wait for an expected text state with `{type: "wait", until: "text", text, timeout_ms: 5000}`, then inspect the returned state. Do not replace readiness with a fixed sleep.
- Run terminal actions through `tools.capy.bash({command, description})`, retaining the actual command, stdout, stderr, and exit code. No wrapper executable is required.
- Restore seeded data after a mutation. Do not remove proof artifacts during cleanup.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- UI proof includes the returned accessibility snapshot and a screenshot with the app identity visible. Capture with `actions: [{type: "snapshot"}, {type: "screenshot", clip: "full_page", caption: "Notes verification"}]`. Save the returned tree and screenshot path/file ID in the run's evidence record, and attach the screenshot in the final report; the browser screenshot action takes no output-path flag.
- CLI proof includes the command, stdout, stderr, and exit code.
- Mutation proof includes a read-only second view of the stored value.
- Record the feature ID and entry point used with every artifact.
- Keep proof outside the disposable data directory, for example under `~/.capy/work/notes-proof/<run-id>/`. Copy returned screenshot files there if needed and confirm they survive cleanup. Do not write evidence or scope instructions to Drive unless the user explicitly requests it.
- Report an unreachable path with the attempted command and the unmet precondition.
- Do not report a skipped entry point as verified through a different path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with <driver>` starts with `Preconditions:` and uses labeled bullets that pair each user action with native tool arguments or an inspected app command and an observable result. The examples use `Driving it with Capy browser and bash`; resolve the named browser handles using the conventions above.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

Keep implementation details out of the map. Name only user paths, stable handles, required state, commands, and observable proof.

## Features

- [Create a note](./create-note.md) covers browser and CLI creation, cancellation, persistence, and cleanup.
- [Search notes](./search.md) covers toolbar, keyboard, and CLI search with matching, empty, and clear states.
