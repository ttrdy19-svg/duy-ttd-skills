---
name: zero-ghost-seam-editing
description: Assemble seamless multi-clip AI music videos using exact shared-frame hard cuts (zero crossfade ghosting), beat-aligned J/L-cut pacing, 3-beat 10-second retention hooks, and strict native-FPS preservation.
---

# Zero-Ghost Seam Editing & Retention Pacing

Edit AI-generated clips into crisp, broadcast-grade 16:9 music videos and trailers with zero frame ghosting, zero stutter, and strong viewer retention.

## 1. Zero-Ghost Shared-Frame Seam Rule

When Clip `N+1` is generated from the final frame of Clip `N`:
- **Exact Single-Frame Overlap:** Frame `0` of Clip `N+1` equals the final frame of Clip `N`.
- **Hard Cut Only (Trim 1 Frame):** Drop the duplicate shared frame (`trim start_frame=1` on Clip `N+1`) and concatenate cleanly so the shared frame appears **exactly once**.
- **No Crossfades Between Different Frames:** Never apply `xfade`, opacity dissolve, or mix-blending across mismatched poses/backgrounds—it produces ugly double-exposure "ghosting".
- **Seam Color Matching:** If adjacent clips show slight brightness/white-balance drift at the cut boundary, apply gentle luma/chroma curve matching across the seam boundary rather than blending frames.

## 2. Native Frame Rate & Audio Preservation

- **Zero Artificial Frame Interpolation:** Keep native `24fps` AI clips at `24fps` throughout the pipeline. Avoid RIFE/optical-flow frame doubling, which creates warpy artifacts around hair, fingers, and fast pans.
- **Never Warp the Master Song:** Match visual timeline duration to the exact master audio track by trimming excess visual tail or appending a clean branded outro (`< 3s` shortfall)—never time-stretch or alter the music track's pitch/tempo.

## 3. Opening 10-Second Retention Hook (3-Beat Rule)

- **0–3s (Visual Arrest):** Open immediately on the clearest, highest-impact visual frame (strong subject presence, rich atmosphere, instant mood). Avoid slow fades from black.
- **3–7s (Motion & Curiosity):** Introduce clear physical action or an emotional prop interaction aligned with the opening vocal/instrumental phrasing.
- **7–10s (Story Lock):** Establish the emotional stake or second visual angle on a musical downbeat so viewers stay past the initial drop-off cliff.

## 4. Musical Cut Rhythm

- Cut on **musical downbeats** or **physical motion peaks** (cutting on action: head turn, step forward, door opening, lantern lift).
- Use **J-cuts** (next section's sound/swell enters slightly before the visual cut) and **L-cuts** (ambient resonance carries briefly across the visual cut) in trailers and narrative intros to create seamless momentum.
