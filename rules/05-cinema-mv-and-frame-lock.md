# Rule 05 — Cinema MV Continuity & Anti-Face-Melt Guardrails

> Compatible with `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, and `.cursor/rules/`.

## Pipeline Integrity
- **Pipeline-Only Production:** Every MV must pass through the automated orchestrator end-to-end (ingest -> script -> verified prompt receipt -> clip generation -> stitch -> subtitle -> upscale -> QA). Never hand-patch queue state to skip broken gates—fix the root pipeline code and re-run.
- **Zero-Ghost Shared-Frame Stitching:** Adjacent clips MUST share exactly **one** boundary frame (Clip `N+1` Frame 0 = Clip `N` Final Frame). Cut cleanly so the shared frame appears exactly once. Crossfading (`xfade`/mix) across mismatched frames is strictly forbidden.
- **Native 24fps & Untouched Master Audio:** Keep 24fps AI clips at native 24fps (no optical-flow RIFE distortion) and never time-stretch or degrade the master song audio.

## Anti-Face-Melt Framing Rule (Latent Video Models)
- Front-facing human subjects on sub-1080p latent video models MUST be framed in **Close-Up (CU)**, **Medium Close-Up (MCU)**, or **Medium Shot (MS)** (`face >= 12–15%` of frame height).
- Wide/establishing/drone shots are strictly limited to **rear views (from behind)**, **silhouettes**, **over-the-shoulder (OTS)** angles, or **empty scenery**—never expose a tiny front-facing face at Frame 0, and never dolly-in from a distant wide shot onto a small face.
- When using a single master location (`0` context transitions), enforce a clear 4-act visual story, varied camera angles between consecutive scenes, and lighting progression across acts.
