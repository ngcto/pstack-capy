# Create a note

Create note lets a user save a titled note from the browser or CLI, cancel an unfinished draft, and confirm the saved note from a second user-facing view.

## Sub-features

- `create-open` opens a blank editor from each browser entry point.
- `create-save` persists a title and body.
- `create-cancel` discards an unfinished browser draft.
- `create-cli` creates the same note shape from the terminal.

## How to get to it (user POV)

- Choose the `New note` button in the browser toolbar.
- Press `n` in the browser while focus is outside an editable field.
- Run `notes create --title <title> --body <body>` in a terminal.

## Driving it with Capy browser and bash

Preconditions:

- Notes is healthy at `http://127.0.0.1:4173`.
- No note is titled `Release checklist`.
- The generated skill's Doctor recipe confirms the expected URL, build, and disposable data directory.
- Use the native action shapes and fresh-ref rules in [the map README](README.md). The names and CLI below are illustrative until confirmed against the target app.

- **Open editor.** In `tools.capy.browser`, click the observed button named `New note` using its `ref` and `epoch`. A form named `Note editor` appears with focus in the `Title` textbox.
- **Keyboard entry.** Cancel back to the list, confirm focus is outside editable fields, then send `{type: "key", keys: ["n"]}`. The same blank editor appears. Capture both entry paths separately.
- **Enter content.** Fill the observed textbox named `Title` with `value: "Release checklist"`, then the textbox named `Body` with `value: "Tag and publish"`, resolving fresh refs for each action. The `Save note` button becomes enabled.
- **Save note.** Click the observed button named `Save note`. Wait for text `Note saved`; confirm its status role and the heading `Release checklist` in the resulting observation.
- **Confirm persistence.** Click the observed link named `All notes`, then resolve and click the link named `Release checklist`. The editor shows both saved values. This second user-facing view proves more than the save status alone.
- **Cancel draft.** Click `New note`, fill the `Title` textbox with `value: "Discard me"`, and click the button named `Cancel`, re-observing between actions. The note list returns and has no `Discard me` link.
- **CLI entry.** After confirming this CLI exists, call `tools.capy.bash` with `command: 'notes create --title "CLI note" --body "Created from terminal" --format json'` and a descriptive `description`. Exit code `0` and stdout contain the new note ID and title.
- **Proof.** Reopen both saved notes from `All notes`, capturing an accessibility snapshot and screenshot of each saved note and of the list via the README's native actions. The evidence record identifies `create-save`, `create-cli`, their entry points, the title/body values, and the two list links. Retain the CLI output and the keyboard/cancel observations too.

## Gotchas

- Pressing `n` while a textbox has focus types the character instead of opening a new editor.
- Titles are trimmed on save. Assert the rendered title, not the draft input value.
- A save status alone is insufficient proof. Reopen the note from the list.
- Remove `Release checklist` and `CLI note` during fixture cleanup, but retain their proof artifacts.
