---
name: blender-procedural-lookdev
description: Build procedural 3D game props and repair AI-generated 3D meshes (Hunyuan3D/TRELLIS/Tripo) in Blender Python—fixing xatlas split-vertex seams, floating islands, watertight Voxel Remesh/Decimate, PBR baking, and Godot/Three.js GLB export.
---

# Blender Procedural Lookdev & AI 3D Mesh Repair

Turn raw AI-generated `.glb` scans or procedural Blender Python scripts into watertight, game-ready PBR assets for Godot 4.x, Unity, Unreal, and Three.js.

## 1. Diagnosing & Repairing Raw AI 3D Meshes

AI 3D generators (`Hunyuan3D`, `TRELLIS.2`, `TripoSG`) export glTF meshes with UV-split vertices (`xatlas`), custom split normals, open bottoms, and tiny floating triangles. Never run raw `Decimate` directly on a freshly imported `.glb`—it rips UV seams wide open.

### Mandatory Repair Sequence (`bmesh` / Blender Python)
1. **Duplicate High-Poly Source:** Keep the untouched imported mesh as the PBR bake source (`high_obj`) so original UV projection stays intact.
2. **On the Low-Poly Copy (`low_obj`):**
   - Clear baked `Custom Split Normals` (`bpy.ops.mesh.customdata_custom_splitnormals_clear()`) so `Shade Smooth` actually works.
   - **Merge Split Vertices (`remove_doubles`):** Weld UV seams using `merge_dist = max(1e-5, bbox_diag * 0.0008)`.
   - **Delete Floating Trash Islands:** Run BFS face-island detection and drop disconnected islands `< 1.5%` of primary mesh area (`< 80` faces).
   - **Recalculate Consistent Outside Normals** (`recalc_face_normals`).
3. **Choose Strategy by Asset Category:**
   - **Organic / Solid Props** (characters, creatures, fruits, ceramics, rocks): Apply subtle `Voxel Remesh` (`voxel_size = bbox_diag / 220`) to seal 100% of holes and non-manifold edges -> `Decimate` to budget (`800–2,500 tris`) -> `Smart UV Project` -> `Bake` Albedo/Normal/Roughness from `high_obj`.
   - **Hard-Surface / Architecture** (buildings, spacecraft, mechs, furniture): **Skip Voxel Remesh** (it rounds off crisp corners and seals windows). Use vertex weld + small-hole fill (`sides <= 8`) + `Decimate` with conservative ratio (`2,500–8,000 tris` for hero mecha/ships).
   - **Foliage / Trees:** Never use raw SDF AI clay-blob trees. Build clean trunks/branches procedurally (`Sapling` / `Skin Modifier`) and scatter alpha-clipped PNG/WebP leaf cards via **Geometry Nodes**.

## 2. Game-Ready GLB Export & QA Gate

Before packaging any `.glb`:
- Normalize origin to bottom-center (`Z = 0` resting cleanly on ground plane), apply transforms (`Scale = 1, Rotation = 0`).
- Compress textures to WebP/JPEG (`1024px–2048px`) and inspect `non_manifold_edges`, `boundary_edges`, triangle count, and file size automatically via `bmesh` QA gate.
- Reject assets with severe holes or excessive degenerate triangles into a `_MANUAL_FIX` review bucket.
