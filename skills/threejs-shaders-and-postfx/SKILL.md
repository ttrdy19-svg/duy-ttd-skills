---
name: threejs-shaders-and-postfx
description: Author custom GLSL and Three.js Shading Language (TSL/WebGPU) shaders, selective bloom and cinematic postprocessing passes, skeletal/morph animation blending, and GPU particle systems.
---

# Three.js Shaders, Postprocessing & Animation

Extend standard PBR rendering with lightweight custom shaders, controlled postprocessing, and smooth procedural motion.

## 1. Shader & Material Authoring

- Prefer extending `MeshStandardMaterial` via `onBeforeCompile` or **TSL (Three.js Shading Language)** node materials over writing raw `ShaderMaterial` from scratch when you still need shadows, IBL reflections, and fog.
- Keep fragment shader branches minimal; precompute time-invariant constants on the CPU and pass compact uniforms (`uTime`, `uAudioEnergy`, `uAccentColor`).
- For music/audio visualizers, feed smoothed FFT frequency bands (`bass`, `mid`, `treble`) as normalized `0..1` uniforms to drive subtle emissive pulses, vertex wave displacement, or ambient embers without visual strobing.

## 2. Cinematic Postprocessing Discipline

- Use `EffectComposer` (or WebGPU `PostProcessing`) sparingly—every full-screen pass adds bandwidth cost.
- **Selective Bloom:** Keep `threshold >= 0.85` with emissive HDR intensities (`> 1.0`) strictly on intentional highlights (gold accents, lanterns, thruster cores) so normal UI and diffuse surfaces never turn hazy.
- **Film Polish:** Combine gentle vignette, subtle chromatic aberration (`<= 0.0015`), and ACES tone mapping as the final output pass.

## 3. Smooth Skeletal & Morph Animation Blending

- Drive all `AnimationMixer` instances with clamped `delta = Math.min(clock.getDelta(), 0.05)` so tab-switching never causes explosive physics jumps.
- Cross-fade state transitions with `nextAction.reset().fadeIn(0.25)` + `prevAction.fadeOut(0.25)` and blend facial/prop morph targets with damped spring interpolation (`THREE.MathUtils.damp`).
