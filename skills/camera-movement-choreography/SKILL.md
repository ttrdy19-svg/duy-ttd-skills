---
name: camera-movement-choreography
description: Library of 12+ cinema camera movement patterns (Push-Orbit, Rack Focus, S-Curve Tracking, Tilt Locked, Distance-Driven Camera) engineered for smooth AI video generation without motion artifacts.
---

# Camera Movement Choreography

Select physically grounded camera movements that AI video diffusion models execute cleanly while elevating emotional storytelling.

## 12 Core Camera Patterns

1. **Slow Lateral Dolly (Truck Left/Right):** Keeps subject distance constant so facial detail stays rock-solid while parallax reveals background depth.
2. **Gentle Pull-Back Reveal (Dolly Out):** Starts on a crisp MCU/CU face lock and slowly pulls back to unveil the room or horizon—far safer for facial fidelity than pushing in from afar.
3. **PF Push + Orbit (Arc Around Subject):** Smooth `15°–30°` arc around a protagonist during a chorus peak; maintain constant focus distance on the eyes.
4. **Rack Focus Transition:** Shifts shallow depth of field from a foreground prop (lantern, teacup, blossom, raindrop) cleanly onto the protagonist's gaze.
5. **Over-the-Shoulder (OTS) Drift:** Subtle handheld breathing behind Character A's shoulder framing Character B in clear MCU.
6. **Tilt Locked Vertical Reveal:** Camera tilts smoothly up from boots/hem/props to torso and face without horizontal drift.
7. **PTF S-Curve Glide:** Gentle S-shaped Steadicam path following a walking subject down a corridor or lantern-lit street from a rear three-quarter angle.
8. **60mm Telephoto Compression Pan:** Long-lens slow pan compressing distant background lights into creamy bokeh around a sharp subject.
9. **Low-Angle Hero Track:** Slightly below eye level tracking beside a moving subject to convey resolve and grandeur.
10. **Distance-Driven Parallax:** Anchors foreground framing elements (pillars, branches, doorway edges) moving faster than midground subjects.
11. **Static Tripod Breathing:** Locked frame with micro-motion solely inside the world (wind in hair, drifting embers, rain ripples)—zero camera wobble.
12. **High-Angle Rear Departure:** Slow crane rise behind the departing protagonist's silhouette for Act 4 closure.

## Prompting Rules for Clean Motion

- Specify **one** primary camera motion per `5–15s` clip; stacking 3 simultaneous movements (zoom + spin + crane) triggers morphing and warped geometry.
- Always state motion speed (`ultra-slow`, `steady gimbal`, `measured pace`) and stabilization (`locked tripod`, `fluid Steadicam`).
- Pair camera direction with physical motion cues (fabric inertia, hair sway, drifting dust/mist) so the scene feels lived-in.
