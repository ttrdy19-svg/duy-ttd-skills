# Rule 06 — Resilient Automation & Cost Guardrails

> Compatible with `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, and `.cursor/rules/`.

## Concurrency & Lock Safety
- **Atomic Resource Locks:** Every shared GPU, browser profile, or cloud worker slot must acquire an atomic lockfile (`wx` exclusive create with PID + timestamp liveness validation) before starting, and release it inside a guaranteed `finally` cleanup block.
- **Zero Deadlock Flags:** Never write permanent halt/freeze flags on transient network errors—use bounded retry escalation (e.g., max 3 attempts with diagnostic state), then cleanly advance the queue to the next eligible job.
- **Provider Spacing:** Enforce minimum cooldown gaps between consecutive video/image generation jobs on the same provider account and clean up temporary web sessions once output integrity is verified.

## Local / Cloud Workload Isolation & Cost Caps
- **Respect Local Workstation Priority:** When the operator is actively working on the local machine, stop heavy GPU/CPU tasks (local rendering, video muxing, local 3D baking) to keep local GPU at `0%`, while keeping lightweight cloud/API orchestrator daemons running.
- **Dual-Weight Portability:** Always keep both cloud GPU and local-workstation execution profiles maintainable so production never breaks when free cloud credits expire.
- **Strict Spend Caps:** Enforce explicit budget ceilings on metered cloud APIs and GPU sandboxes; stop idle metered GPUs immediately when queues are paused.
