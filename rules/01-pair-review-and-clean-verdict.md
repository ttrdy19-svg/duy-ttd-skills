# Rule 01 — Independent Pair Review & Clean Verdict Gate

> Compatible with `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, and `.cursor/rules/`.

## Policy
Every non-trivial code change, workflow update, or pipeline refactor MUST pass an **independent two-role loop**:
1. **Maker (Implementer):** Writes the scoped change, adds or updates unit/integration tests, and verifies real execution.
2. **Cross-Reviewer (Read-Only):** Runs in a separate read-only session (`-s read-only` or equivalent read-only agent) inspecting git diffs, full modified files, edge cases, security boundaries, and test coverage.

## Merge / Commit Gate
- **Zero `P0` defects allowed.** Any `P0` (data loss, security/secret leak, broken core path, regression) or valid `P1` blocks commit/merge until fixed by the Maker and re-verified by the Cross-Reviewer.
- **Explicit Verdict Required:** Only proceed to local `git commit` or reporting completion after the Cross-Reviewer returns `VERDICT: CLEAN` AND real tests pass `100%`.
- **Explicit Staging Only:** Always stage modified files explicitly by path (`git add <file1> <file2>`). Never run blind `git add -A` or `git commit --no-verify`.
