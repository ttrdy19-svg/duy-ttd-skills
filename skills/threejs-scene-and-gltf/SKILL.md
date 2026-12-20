---
name: threejs-scene-and-gltf
description: Architect clean Three.js 3D scenes with physically based materials, HDRI/three-point lighting rigs, Draco/KTX2 glTF asset loading, color management, and disciplined resource disposal.
---

# Three.js Scene Architecture & glTF Pipeline

Build crisp, leak-free Three.js web showcases and interactive 3D viewers with proper color management and fast load times.

## 1. Renderer & Color Management Baseline

- Always configure `renderer.outputColorSpace = THREE.SRGBColorSpace` and filmic tone mapping (`THREE.ACESFilmicToneMapping`, `toneMappingExposure = 1.0–1.2`).
- Cap pixel ratio to `Math.min(window.devicePixelRatio, 2)` to protect mobile GPUs from 4x fill-rate spikes.
- Resize both `camera.aspect` and `renderer.setSize` cleanly via `ResizeObserver` on the container rather than raw `window.innerWidth`.

## 2. Lighting & Lookdev Setup

- Use a prefiltered `PMREMGenerator` HDRI environment (`RoomEnvironment` or compact `.hdr`/`.exr`) so metallic and clearcoat PBR materials reflect realistic highlights instead of rendering pitch black.
- Layer a directional key light with tight shadow frustum (`shadow.mapSize = 1024–2048`, `shadow.bias = -0.0005`, `shadow.normalBias = 0.02`) plus a subtle warm/cool rim light for figure-ground separation.

## 3. glTF Asset Loading & Disposal

- Enable `DRACOLoader` (self-hosted decoders) and `KTX2Loader` when serving heavy `.glb` packs.
- Center and auto-fit loaded models using `new THREE.Box3().setFromObject(root)` so every preview model frames consistently regardless of authoring scale.
- **Zero GPU Memory Leaks:** Whenever switching models or unmounting a viewer, traverse the old scene graph and explicitly `.dispose()` every `geometry`, `material`, and `texture` (`map`, `normalMap`, `roughnessMap`, `metalnessMap`, `emissiveMap`) before removing the object.
