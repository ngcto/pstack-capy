import { expect, test } from "bun:test";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

for (const dirty of [false, true]) {
  test(`audits a spaced worktree path and holds ${dirty ? "untracked work" : "usage verification"}`, () => {
    const directory = mkdtempSync(join(tmpdir(), "capy-worktree-audit-"));
    try {
      const main = join(directory, "main");
      const worktree = join(directory, "feature tree");
      mkdirSync(main);
      mkdirSync(worktree);
      writeFileSync(join(directory, "git"), `#!/usr/bin/env bash
if [ "$1" = "-C" ]; then shift 2; fi
case "$1 $2" in
  "worktree list") printf 'worktree %s\\n\\nworktree %s\\n' "$AUDIT_MAIN" "$AUDIT_WORKTREE" ;;
  "rev-parse --git-dir") echo .git ;;
  "rev-parse --verify") exit 0 ;;
  "rev-parse HEAD") echo head ;;
  "log -1") date +%s ;;
  "merge-base --is-ancestor") exit 0 ;;
  "status --porcelain") [ "$AUDIT_DIRTY" = "yes" ] && echo '?? notes.txt'; exit 0 ;;
  "symbolic-ref --quiet") echo feature ;;
  *) exit 1 ;;
esac
`, { mode: 0o755 });
      writeFileSync(join(directory, "gh"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
      const result = spawnSync("bash", [join(import.meta.dir, "worktree-audit.sh"), "-b", "HEAD", main], {
        encoding: "utf8",
        env: {
          ...process.env,
          PATH: directory + ":" + process.env.PATH,
          AUDIT_MAIN: main,
          AUDIT_WORKTREE: worktree,
          AUDIT_DIRTY: dirty ? "yes" : "no",
          CAPY_TRANSCRIPT_DIR: "",
        },
      });
      expect(result.status).toBe(0);
      expect(result.stdout).toContain("LAST_THREAD");
      expect(result.stdout).toContain(worktree);
      expect(result.stdout).toContain(dirty ? "scratch:1" : "clean");
      expect(result.stdout).toContain(dirty ? "hold-untracked" : "verify-usage");
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
}

