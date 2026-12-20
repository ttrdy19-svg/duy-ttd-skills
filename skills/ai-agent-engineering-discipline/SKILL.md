---
name: ai-agent-engineering-discipline
description: Core operating discipline for autonomous AI coding agents—clean context hygiene, high quality ceilings, adversarial self-critique before irreversible decisions, zero-stub shipping, and mandatory live verification proof before claiming completion.
---

# AI Agent Engineering Discipline

Prevent drift, silent regressions, and unverified "looks good" claims during complex multi-file engineering sessions.

## 1. Context Hygiene & Quality Ceiling

- **Never Quietly Lower the Bar:** When hitting friction (failing test, tricky UI layout, missing edge case), fix the root cause instead of silently downgrading requirements, mocking away real bugs, or commenting out failing assertions.
- **Fresh-Eyes Critique Before Irreversible Actions:** Before schema migrations, destructive cleanup, architecture rewrites, or multi-repo refactors, pause to challenge your own assumptions: *"What breaks if this assumption is wrong? What tests depend on the old contract?"*

## 2. Zero Stubs, Zero Hand-Waving

- Never ship `TODO` placeholders, fake mock returns inside production code, or partially wired buttons.
- Whenever a task touches data flow, verify the entire loop end-to-end (UI click -> API payload -> persistence file/DB -> reload -> UI state).

## 3. Mandatory Proof-Before-Done Gate

Never declare a task complete unless you have **executed and observed real proof in the current turn**:
1. **Syntax & Unit Tests:** Run the actual test suite and verify `0` failures.
2. **Independent Cross-Review:** Have a separate read-only reviewer inspect every modified file for `P0`/`P1` regressions, edge cases, and security leaks (`VERDICT: CLEAN`).
3. **Live Runtime & Visual QA:** Restart the affected service, exercise the real endpoint or UI in a real browser/headless view, and visually inspect screenshots for layout, color, and rendering defects.
4. **Honest Blockers:** If an external permission, missing OAuth scope, or CAPTCHA/WAF blocks a sub-step, state the exact blocker and exact user action required—never fabricate completion.
