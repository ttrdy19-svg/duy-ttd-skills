---
name: automated-mv-quality-gate
description: Quantitative pre-delivery QA gate for rendered music videos—measuring freeze frames, FPS stability, resolution upscaling integrity, audio loudness/clipping, subtitle sync, and seam artifacts before human approval.
---

# Automated MV Quality Gate

Run objective, automated measurements **and** human-visible visual frame checks on every rendered video before presenting it for review or publishing.

## Mandatory Automated Checks

| Metric | Pass Threshold | Verification Method |
|---|---|---|
| **Video Stream Resolution** | Exact `1920x1080` (1080p) or `3840x2160` (4K), `yuv420p` | `ffprobe -show_streams` |
| **Frame Rate Consistency** | Constant `24fps` (`r_frame_rate == avg_frame_rate`), zero VFR drift | `ffprobe` |
| **Source Quality Floor** | Every source image/clip `>= 720p` short-edge before upscaling | Pre-render asset probe |
| **Freeze / Black Frames** | `0` unintended freeze segments `>= 1.0s`; `0` mid-video black flashes | `ffmpeg -vf freezedetect,blackdetect` |
| **Seam Boundary Check** | `0` duplicate shared frames, `0` ghosting crossfades, smooth luma delta | Boundary frame extraction + SSIM/PSNR diff |
| **Audio Loudness & Sync** | Integrated `-14 ± 1 LUFS`, True Peak `<= -1.0 dBTP`, A/V delta `<= 0.15s` | `ffmpeg -af ebur128` + `ffprobe` duration |
| **Subtitle Coverage & Sync** | Zero overlapping cues, zero lines beyond audio end, vocal VAD alignment verified | SRT/ASS validator + vocal stem check |

## Visual Spot-Check Protocol

Metrics alone miss anatomical glitches, melted distant faces, and spelling typos. Always extract and visually inspect contact sheets at:
1. **0:00 – 0:03** (Opening hook & face fidelity)
2. **Every clip seam boundary** (`t_seam - 0.1s`, `t_seam`, `t_seam + 0.1s`)
3. **Chorus peak** (fast motion, hands, eyes, subtitle readability)
4. **Final 5 seconds** (clean outro transition & audio fade)

If any `P0` defect appears (melted face, extra limbs, seam ghosting, desynced lyrics, missing audio), fail the gate immediately and fix the root pipeline step rather than shipping a broken render.
