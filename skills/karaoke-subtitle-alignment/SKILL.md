---
name: karaoke-subtitle-alignment
description: Align music video karaoke subtitles (SRT/ASS) strictly against isolated vocal stems using VAD and forced alignment, preventing early-trigger lines, omitting unsung draft lyrics, and formatting bilingual Pinyin + Vietnamese hard/soft tracks.
---

# Karaoke Subtitle Alignment & Bilingual Formatting

Produce frame-accurate music video subtitles anchored to the **actual sung vocal track** rather than unverified text timings.

## Core Alignment Pipeline

1. **Vocal Stem Isolation First:** Separate vocals from instrumental backing (e.g., Demucs / MDX-Net) before running voice activity detection (VAD) or forced alignment (`stable-ts` / `whisperx` / CTC aligner). Running alignment on mixed audio triggers false early timestamps on drum fills and guitar intros.
2. **Strict Anti-Early-Trigger Gate:** Never let a lyric line appear more than `150ms` before actual vocal energy crosses the speech threshold on the vocal stem.
3. **Omit Unsung Lines:** If the final recorded vocal track skips a bridge, ad-lib, or verse present in the draft lyrics, drop those unsung lines from the SRT/ASS file automatically—never display ghost lyrics over instrumental silence.
4. **Sanity Timing Checks:**
   - Reject overlapping cues (`end_i > start_{i+1}`).
   - Clamp minimum readable duration (`>= 0.9s`) and cap lingering tails (`<= 0.4s` past vocal decay).
   - Verify total subtitle span does not exceed master audio duration.

## Bilingual Music Video Subtitles (Mandarin / Vietnamese / English)

For bilingual releases (e.g., Chinese vocals with Vietnamese audience):
- **Burned-In Hard-Sub (ASS, 2-Line Hierarchy):**
  - **Line 1 (Top):** Tone-marked Pinyin (`míng yuè jǐ shí yǒu`) in clean readable weight.
  - **Line 2 (Bottom):** Poetic Vietnamese translation matching the vocal cadence in primary gold/ivory styling with soft dark outline (`Outline=2`, `Shadow=1`) for legibility over bright scenes.
- **Soft Closed Captions (`zh-CN` `.srt`):** Preserve original Simplified Chinese characters as a separate uploadable CC track so viewers can toggle native Hanzi on YouTube.
- **Burn Order Rule:** Always burn subtitles **after** any geometric transform (horizontal flip, crop, scale, color grade) so text is never mirrored or distorted.
