# Rule 03 — Proof of Execution & Zero Stubs

> Compatible with `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, and `.cursor/rules/`.

## Policy
- **Never Claim Unverified Code Works:** If code has not been compiled, executed, or tested in the current turn, state explicitly `"not built"` or `"not yet verified"`.
- **Zero Stubs or Fake Implementations:** Never ship placeholder `TODO` handlers, hardcoded fake API results in production routes, or dead UI buttons wired to no-ops.
- **End-to-End Evidence Required Before Saying Done:**
  1. Syntax & unit/integration test commands executed cleanly (`exit 0`, `0` failures).
  2. Live server/CLI restarted and probed if runtime code changed.
  3. Real visual screenshot inspection for UI or video/3D rendering changes.
  4. Root-cause fixes only—never silence failing tests or patch symptoms while leaving the underlying generator/pipeline broken.
- **Explicit Blocker Reporting:** When blocked by missing credentials, missing OAuth scopes, or external service errors, report the exact failing command/error and exact remediation step without guessing or fabricating success.
