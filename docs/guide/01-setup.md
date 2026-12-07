# Set up pstack-capy

Install the published plugin from **Settings → MCP & plugins → From GitHub repository** and select the owner and project scope. Use **Sync** on the plugin page for updates. For work in a local repository, follow the [local installation instructions](../../README.md#start-locally). Keep the skills and shared documentation in their documented relative layout.

Run `$setup-pstack-capy` if you want explicit models per role. It reads the models exposed in the current session, asks for a reasoning budget, and records your confirmed choices in `.pstack-capy/models.json`. The mode reads that file explicitly. Inherited roles follow the thread's model; explicit roles use separate model ID, reasoning, and speed fields.

Choose a small or medium budget for routine work and reserve deeper reasoning for uncertain design, concurrency, or hard-to-observe failures. A budget moves each role's effort relative to its default: small lowers it two steps, medium one, and large leaves it alone. Roles you never name keep their defaults, and a rerun converges on the choices you confirm instead of duplicating them. A panel's size affects cost independently of its reasoning level. Keep a diverse panel only when the competing viewpoints earn the extra work.

If the project lacks a repeatable way to drive its real interface, use `$create-verification-skill`. If a bounded safety property deserves exhaustive checking, use `$create-formal-verification-skill`. Neither substitutes for the other.

For your first task, name the expected behavior and keep the scope narrow.

```text
$poteto-mode Find why the task list shows stale items after a refresh.
Reproduce it, fix the cause, and verify the browser flow. Leave edits local.
```

Next: [route the task](02-poteto-mode.md).
