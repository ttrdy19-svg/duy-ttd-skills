---
name: threejs-interaction-and-perf
description: Optimize interactive Three.js experiences with throttled raycasting, damped OrbitControls, instanced rendering (InstancedMesh), draw-call budgeting, and GPU memory profiling.
---

# Three.js Interaction & Performance Optimization

Deliver 60fps interactive 3D web viewers on both desktop and mid-range mobile devices through disciplined draw-call and event management.

## 1. Smooth Camera & Picking Interaction

- Configure `OrbitControls` with `enableDamping = true`, `dampingFactor = 0.06`, explicit `minDistance` / `maxDistance`, and `maxPolarAngle <= Math.PI * 0.49` (for grounded scenes) so users never clip under the floor.
- **Raycasting Hygiene:** Never run `raycaster.intersectObjects(scene.children, true)` on every `pointermove` across a dense high-poly hierarchy. Restrict raycasting to a dedicated `pickableMeshes` array (or simplified invisible proxy colliders) and throttle pointer checks to animation frames.
- Support both mouse and touch cleanly (`touch-action: none` on the canvas) and pause rendering or drop to on-demand frames (`invalidate()`) when the scene is static or `document.hidden === true`.

## 2. Draw-Call & Geometry Budgeting

- Monitor `renderer.info.render.calls` and `renderer.info.memory.geometries / textures`:
  - Target `<= 60` draw calls on mobile web, `<= 150` on desktop web.
  - Batch repeated props (trees, lanterns, tiles, crates) into `THREE.InstancedMesh` or `BatchedMesh`.
  - Merge static props sharing the same material via `BufferGeometryUtils.mergeGeometries`.
- **Texture Cap:** Keep hero textures `<= 2048px` and secondary props `<= 1024px`; disable mipmaps only when intentional, and verify `anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())`.
