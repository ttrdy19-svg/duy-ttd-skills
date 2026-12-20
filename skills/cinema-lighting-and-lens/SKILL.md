---
name: cinema-lighting-and-lens
description: Reference matrix for 35mm Hollywood cinematography lighting setups, focal length selection by shot size, composition geometry, and multi-scene character identity locking in AI video production.
---

# Cinema Lighting, Lenses & Character Locking

Standardize lighting, focal length, and character identity anchors so generated frames look like one continuous 35mm feature film rather than disconnected AI clips.

## 1. Focal Length & Shot-Size Matrix

| Shot Size | Focal Length | Aperture | Primary Use Case |
|---|---|---|---|
| **ECU / Detail** | `85mm–100mm Macro` | `f/2.0–f/2.8` | Hands, tear drop, keepsake prop, guitar strings, rain on glass |
| **CU / MCU (Face Lock)** | `50mm–85mm Prime` | `f/1.8–f/2.2` | Primary singing/emotional beats; keeps face distortion-free and sharp |
| **MS / Cowboy** | `35mm–50mm Prime` | `f/2.0–f/2.8` | Character posture, wardrobe silhouette, two-shot dialogue |
| **OTS (Over-the-Shoulder)** | `50mm Prime` | `f/2.0` | Connecting two characters across space while preserving shallow depth |
| **Wide / Establishing (Back/Scenic)** | `24mm–28mm Anamorphic` | `f/4.0–f/5.6` | Rear silhouette, architecture scale, weather and landscape atmosphere |

## 2. Three-Axis Lighting Recipe

Write every lighting directive using three concrete elements instead of vague words like "cinematic lighting":
1. **Key Light (Direction & Quality):** Soft window side-key `45°`, warm practical lantern glow, or overcast diffused skylight.
2. **Rim / Backlight (Separation):** Warm amber rim separating hair and shoulders from dark backgrounds (`Gold Obsidian` palette), or cool moonlight edge.
3. **Atmosphere & Contrast Ratio:** Subtle volumetric mist, rain specular reflections on wet stone, gentle shadow roll-off with preserved dark detail (avoid crushed black silhouettes unless intentional).

## 3. Character Identity Locking Protocol

- **Master Character Sheet:** Lock one clean, front/three-quarter neutral-lit reference portrait (no text overlays, no watermarks, `>= 1024px` short edge) per protagonist.
- **Anti-Plastic-Skin Directive:** Specify natural skin pores, fine hair strands, matte fabric weave, and natural 35mm film grain. Avoid over-smoothed beauty filters or high-gloss CGI reflections.
- **Consistency Audit Checklist:** Before rendering full video sequences, verify across keyframes:
  1. Hairline, brow shape, eye spacing, and nose bridge match the master sheet.
  2. Costume color, collar cut, and sleeve geometry do not morph between scenes.
  3. Color temperature matches the scene's lighting act.
