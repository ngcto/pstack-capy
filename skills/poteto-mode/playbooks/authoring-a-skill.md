### Authoring or modifying a skill

Own a reusable workflow's correctness and voice.

1. Read the built-in `$capy-docs` skills page and inspect nearby bundled conventions. A plugin skill lives at `skills/<name>/SKILL.md`. Use name and description frontmatter, a description that identifies when to invoke it, and `$name` in user-facing invocations.
2. Keep prose that changes a decision. Point at types, config, and repository docs rather than restating them. Put long examples in references, executable proof in scripts, and role briefs in docs. Read the shared Capy runtime before writing delegation, waits, configuration, or PR mechanics.
3. Validate frontmatter, relative references, bundled skills, scripts, and current tool schemas. A model object separates ID, reasoning, and supported modes; inherited models are the default. Never claim a file is automatically loaded when the workflow must read it.
4. Add positive behavior tests for structural scripts or runtime behavior. Subjective wording needs review, not a negative-string test. Test representative invocation paths when the workflow materially changes.
5. Apply bundled `$unslop` and `$technical-writing`. Use Opening a PR only under publishing authority. A new shared or personal Drive installation or scope instruction requires the user's request.

**Reply:** the skill's intended trigger, important workflow choices, validation evidence, and remaining limitations.

