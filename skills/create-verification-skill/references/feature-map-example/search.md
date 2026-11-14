# Search notes

Search lets a user find notes by title or body text, inspect a matching note, and distinguish no matches from an unavailable search.

## Sub-features

- `search-open` opens search from each supported browser entry point.
- `search-match` returns title and body matches without changing note data.
- `search-open-result` opens a result in the note editor.
- `search-empty` shows a complete empty state for a query with no matches.
- `search-clear` removes the query and restores the recent-notes view.
- `search-cli` returns the same matching notes from the terminal.

## How to get to it (user POV)

- Choose the `Search` button in the browser toolbar.
- Press `/` in the browser while focus is outside an editable field.
- Run `notes search <query>` in a terminal.

## Driving it with Capy browser and bash

Preconditions:

- Notes is healthy at `http://127.0.0.1:4173`.
- The disposable data directory contains `Quarterly plan` with body text `Draft budget`.
- The generated skill's Doctor recipe confirms the expected URL, build, and data directory.
- Use the native action shapes and fresh-ref rules in [the map README](README.md). The names and CLI below are illustrative until confirmed against the target app.

- **Toolbar entry.** In `tools.capy.browser`, click the observed button named `Search` using its `ref` and `epoch`. A dialog named `Search notes` appears with focus in its searchbox.
- **Keyboard entry.** Close the dialog with `{type: "key", keys: ["Escape"]}`, observe that focus returned outside editable fields, and send `{type: "key", keys: ["/"]}`. The same dialog appears and the page does not insert a slash.
- **Title match.** Fill the observed searchbox named `Search notes` with `value: "quarterly"`. Wait for the matching text, then inspect the `Search results` list: it contains `Quarterly plan` and does not contain `Grocery list`.
- **Body match.** Resolve the searchbox again and fill it with `value: "budget"`. After search completes, the result `Quarterly plan` remains visible with a body-match excerpt. Capture the new query and excerpt together so a stale result cannot count as a pass.
- **Open result.** Click the observed link named `Quarterly plan`. The dialog closes and the editor heading reads `Quarterly plan`.
- **Empty state.** Reopen search through the `Search` button and fill the observed searchbox with `value: "volcano"`. Use `{type: "wait", until: "text", text: "No matching notes", timeout_ms: 5000}`; verify that status appears after search completes.
- **Clear query.** Click the observed button named `Clear search`. The searchbox is empty and the `Recent notes` region replaces the result list.
- **CLI match.** After confirming this CLI exists, call `tools.capy.bash` with `command: 'notes search "quarterly" --format json'` and a descriptive `description`. Exit code `0` and stdout contain one object whose title is `Quarterly plan`.
- **CLI miss.** Call `tools.capy.bash` with `command: 'notes search "volcano" --format json'` and a descriptive `description`. Exit code `0` and stdout are `[]`.
- **Proof.** Capture accessibility snapshots and screenshots of the populated and empty result states via the README's native actions, at the point each state is reached. The populated artifacts identify Notes, the query, and `Quarterly plan`; retain both CLI outputs and observations of the toolbar, keyboard, open-result, and clear paths with their feature IDs.

## Gotchas

- Pressing `/` while the editor or searchbox has focus inserts text instead of opening search.
- Results update after a short debounce. Wait for the results list or empty status, not a fixed sleep.
- Archived notes are excluded unless the user enables `Include archived`.
- The CLI defaults to human-readable output. Use `--format json` for stable assertions.
- Opening a result changes browser state. Reopen search before proving another query.
