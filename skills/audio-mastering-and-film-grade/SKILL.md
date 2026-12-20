---
name: audio-mastering-and-film-grade
description: Finalize music videos and trailers with broadcast LUFS/LRA mastering standards, 3-layer SFX ducking, Kodak 2383 halation film grading, evidence-board typography cards, and 12fps stop-motion accents.
---

# Audio Mastering & Cinematic Film Grading

Deliver consistent streaming-ready loudness and cohesive film color pipelines without degrading the original musical master.

## 1. Audio Mastering & SFX Layering

- **Master Track Integrity:** Never re-compress or squash an already-mastered song track when muxing an MV.
- **Streaming Loudness Targets:**
  - Music Videos & Songs: `-14.0 LUFS` integrated (`±0.5 LU`), True Peak `<= -1.0 dBTP`, natural dynamic range (`LRA 6–10 LU` for ballads/folk, `5–8 LU` for pop/rock).
  - Spoken Vlogs / News / Trailers: `-16.0 LUFS` integrated, True Peak `<= -1.5 dBTP`.
- **3-Layer Trailer SFX Architecture:**
  1. **Ambience Bed** (`-28 to -24 LUFS`): Subtle wind, rain, distant room tone.
  2. **Foley & Motion Accents** (`-18 to -14 LUFS`): Footsteps, fabric rustle, wooden creaks, paper turns synchronized to visual frames.
  3. **Risers & Impact Hits** (`-12 to -10 LUFS` peak): Low sub-drops and breathy swells strictly ducked `-6 to -9 dB` whenever vocals enter.

## 2. Three Signature Cinematic Visual Finishes

1. **Kodak 2383 Print Emulation + Subtle Halation:**
   - Warm golden highlights, rich teal/obsidian shadow depth, subtle red-orange glow blooming only around bright specular light sources (lanterns, candle flames, streetlights), plus fine `35mm` organic grain (`2–4%` strength).
2. **Evidence-Board Editorial Cards (Trailers / Documentaries):**
   - Matte charcoal card surface (`#1F2124`), high-contrast gold highlight (`#FACC15`), crisp sans-serif headline hierarchy, subtle drop shadow—readable in 2 seconds on mobile screens.
3. **Stylized 12fps Stop-Motion Accent (Duration-Preserving):**
   - Hold each rendered frame for 2 frames at `24fps` (`fps=12,fps=24` or frame-decimation filter) strictly for intentional artistic flashbacks/montages while keeping exact clip duration unchanged.

## 3. Pre-Delivery Visual & Loudness Check

Verify with `ffprobe` and `ffmpeg -af ebur128`:
- Exact resolution (`1920x1080` or `3840x2160`), `yuv420p`, BT.709 color tags, `24fps` CFR, zero dropped/frozen frames.
- Audio/video duration delta `<= 0.15s`, zero clipping (`True Peak <= -1.0 dBTP`).
