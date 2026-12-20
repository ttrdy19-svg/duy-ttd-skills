---
name: muse-ai-video-director
description: Direct high-consistency AI video prompts using a 6-block structure with Frame-0 locking, second-by-second micro-physics timelines, stylistic recipes, and clean negative filters for Muse Video pipelines.
---

# Muse AI Video Director

Structure image-to-video and text-to-video prompts into a deterministic **6-Block Architecture** that maximizes temporal stability, physical realism, and cross-clip continuity.

## The 6-Block Prompt Architecture

1. **Block 1 — Visual Style & Camera Medium:** Declare rendering medium, film stock/lens look, and aspect framing (`35mm anamorphic cinema`, `2D hand-painted cel animation`, `1990s nostalgic 35mm film grain`).
2. **Block 2 — Subject & Identity Lock:** Describe the subject's exact attire, hairstyle, posture, and spatial anchor, referencing the locked Frame-0 input without contradicting it.
3. **Block 3 — Second-by-Second Micro-Timeline:** Divide the clip cleanly across seconds (e.g., `0–2s: subtle exhale and gaze lift; 2–5s: slow turn toward window light; 5–8s: hand touches rain-streaked glass`). Never cram 5 abrupt plot events into 5 seconds.
4. **Block 4 — Micro-Physics & Secondary Motion:** Specify physically plausible secondary motion: wind direction on hair and fabric, steam rising, water ripples, floating embers, blinking cadence, and shoulder breathing.
5. **Block 5 — Camera Path & Lens Physics:** One controlled camera trajectory (`slow lateral gimbal slide left`, `gentle pull-back at 50mm f/2.0`) plus shallow depth-of-field cues.
6. **Block 6 — Lighting, Color Palette & Negative Guardrails:** Key/rim lighting direction, color harmony, and concise exclusion constraints (no morphing limbs, no sudden camera cuts, no watermark text, no extra fingers, no abrupt exposure flicker).

## Frame-0 Continuity Rules

- **Strict First-Frame Anchor:** When chaining clip `N+1` from the exact last frame of clip `N`, describe the opening `0–1s` state so it matches that exact frame's pose, framing, and lighting before transitioning into the new beat.
- **No Mid-Clip Jump Cuts:** Keep every generated clip as a single continuous take; handle editorial rhythm at the NLE/FFmpeg cut stage.
- **Animation Mode Separation:** For stylized 2D/3D animation characters, never mix "photorealistic" or "semi-realistic skin" keywords into the prompt—lock cel shading, clean linework, and consistent palette saturation.
