# Rule 02 — Plan Before Major Edits

> Compatible with `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, and `.cursor/rules/`.

## Policy
Before editing code on any **large request, multi-item change list, UI redesign, or architectural shift**:
1. Inspect the real current files and runtime state first (never plan from guesses).
2. Present a clear, concise **Implementation Plan** covering:
   - Exact files / modules to be touched
   - Concrete behavior or visual changes per item
   - Potential risks or trade-offs (stated directly once, with recommended option)
   - Any genuine ambiguity that needs the owner's decision
3. Wait for explicit approval before modifying code—**exceptions**: urgent obvious bugfixes, tasks where the user explicitly gave a direct "execute now" order, or pre-approved autonomous continuation windows.

## Anti-Pattern Blocked
Never silently improvise an unrequested layout, invent unwanted UI tabs, or modify unrelated services just because they live in the same repository.
