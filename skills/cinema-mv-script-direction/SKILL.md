---
name: cinema-mv-script-direction
description: Direct narrative AI music video scripts with 4-act single-location progression, shot-size choreography, anti-face-melt framing for video diffusion models, and strict era/wardrobe continuity.
---

# Cinema MV Script Direction

Design coherent, film-grade music video scripts that stay faithful to the song lyrics while respecting the hard physical constraints of modern AI video generators.

## Core Principles

1. **Lyrics-First Storytelling:** Every scene maps directly to a concrete lyric window. Avoid generic stock visuals ("person walking aimlessly")—anchor each beat to a clear emotional intent and physical prop.
2. **Strict Single-Era Continuity:** Lock the entire MV to **one** historical/aesthetic era (e.g., Contemporary Urban, Ancient Wuxia/Historical, Xianxia Fantasy, Western Folk). Never leak modern items (smartphones, neon LEDs, cars) into period stories.
3. **Single-Location 4-Act Architecture (Preferred for Narrative Ballads):**
   - Limit location switches to `<= 3` across the entire MV; prefer `0` switches (1 master location) when face and costume lock matter most.
   - To avoid visual monotony inside 1 location, enforce a **4-Act Visual Arc**:
     - **Act 1 — Hook & Setup (0–20%):** Immediate visual hook, clear protagonist introduction in crisp medium/close framing.
     - **Act 2 — Development & Prop Interaction (20–55%):** Concrete interaction with a story prop (letter, lantern, umbrella, instrument, keepsake) across varied angles.
     - **Act 3 — Climax & Emotional Turn (55–85%):** Dynamic movement, weather/wind escalation, high-contrast lighting shift.
     - **Act 4 — Resolution & Afterglow (85–100%):** Emotional release, pulling back cleanly to a rear silhouette or quiet evening glow.
   - **No Repeated Framing:** Never repeat the exact same `camera_motion` or shot size on two consecutive scenes.
   - **Lighting Progression:** Shift lighting smoothly across acts (e.g., warm late afternoon -> golden hour rim light -> cobalt twilight -> soft nocturnal lanterns).

## Anti-Face-Melt Framing Rule (Latent Video Generators)

Video diffusion models operating around `960x544`–`1280x720` latent space destroy human facial structure whenever a front-facing character occupies less than `10%` of frame height.

- **Front-Facing Character Shots:** Restrict to **Close-Up (CU)**, **Medium Close-Up (MCU)**, or **Medium Shot (MS)** where the face is `>= 12–15%` of frame height.
- **Forbidden Shot Pattern:** Never open a scene with a distant wide/drone/through-window establishing shot showing a tiny front-facing character (especially never dolly-in from far wide onto a tiny face—the latent melts at Frame 0 and propagates forward).
- **Safe Wide Shots:** Reserve wide/establishing shots strictly for **rear views (from behind)**, **silhouettes**, **over-the-shoulder (OTS)** framing, or **empty atmospheric scenery**.

## Required Output Schema per Scene

Each scene object must specify:
- `scene_idx`: Sequential integer starting at `1`.
- `duration_sec`: Positive integer bounded by the target generator's clean clip length (e.g., `5–15s`).
- `characters`: Explicit cast tags for that scene.
- `location`: Exact normalized location name.
- `visual_brief`: Concrete action, spatial position (`left / center / right`, `foreground / midground / background`), and prop interaction.
- `camera_motion`: Shot size + camera movement + lens feel.
- `lighting`: Key light direction, color temperature, and atmosphere.
- `wardrobe`: Explicit opaque fabric materials and cut details consistent across every scene.
