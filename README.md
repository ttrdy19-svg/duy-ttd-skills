# Duy TTD Studio — Agent Skills & Engineering Rules

[![Skills](https://img.shields.io/badge/Agent_Skills-19-D4A43C?style=flat-square)](skills/)
[![Rules](https://img.shields.io/badge/Engineering_Rules-6-1F2124?style=flat-square)](rules/)
[![Works With](https://img.shields.io/badge/Compatible-Claude_Code_%7C_Codex_%7C_Antigravity_%7C_Cursor-22C55E?style=flat-square)](#quick-install)
[![License: MIT](https://img.shields.io/badge/License-MIT-3B82F6?style=flat-square)](LICENSE)

> **Bộ thư viện Agent Skills (19 kỹ năng) & Engineering Rules (6 bộ luật kỹ thuật) thực chiến từ Duy TTD Studio** — chưng cất từ dây chuyền sản xuất MV 4K điện ảnh, hậu kỳ âm thanh/phụ đề, tài sản 3D Blender/Three.js, tăng trưởng kênh nhạc YouTube và kỷ luật vận hành AI đa tác tử.
>
> **English:** Production-tested **19 Agent Skills** and **6 Engineering Rules** from **Duy TTD Studio** covering AI cinema music video pipelines, broadcast audio/subtitle mastering, Blender/Three.js 3D workflows, YouTube music growth, and strict multi-agent coding discipline. Built on the open `SKILL.md` standard for **Claude Code**, **OpenAI Codex CLI**, **Google Antigravity**, and **Cursor**.

---

## Repository Layout

```text
duy-ttd-skills/
├── README.md                  # Index, architecture & multi-agent install guide
├── LICENSE                    # MIT License
├── scripts/
│   └── verify-repo.mjs        # Automated frontmatter, link & zero-secret-leak validator
├── rules/                     # 6 universal AI engineering rulebooks (CLAUDE.md / AGENTS.md / GEMINI.md)
│   ├── 01-pair-review-and-clean-verdict.md
│   ├── 02-plan-before-major-edits.md
│   ├── 03-proof-of-execution-and-zero-stubs.md
│   ├── 04-security-secrets-and-safe-cleanup.md
│   ├── 05-cinema-mv-and-frame-lock.md
│   └── 06-resilient-automation-and-cost-guard.md
└── skills/                    # 19 standalone Agent Skills (YAML frontmatter SKILL.md + tools)
```

---

## Agent Skills Catalog (19 Skills)

### 1. AI Cinema & Music Video Production (6 Skills)

| Skill | Focus |
|---|---|
| [`cinema-mv-script-direction`](skills/cinema-mv-script-direction/SKILL.md) | 4-act single-location MV scripting, lyrics-first storytelling, strict era continuity & anti-face-melt framing for video diffusion models. |
| [`cinema-lighting-and-lens`](skills/cinema-lighting-and-lens/SKILL.md) | 35mm Hollywood focal-length matrix (`24mm–100mm`), 3-axis lighting recipes & multi-scene character identity locking. |
| [`camera-movement-choreography`](skills/camera-movement-choreography/SKILL.md) | 12+ cinema camera patterns (Push-Orbit, Rack Focus, S-Curve, Pull-Back Reveal, OTS Drift) tuned for artifact-free AI video generation. |
| [`muse-ai-video-director`](skills/muse-ai-video-director/SKILL.md) | 6-block Muse AI video prompting, Frame-0 anchoring, second-by-second micro-physics timelines & clean negative guardrails. |
| [`zero-ghost-seam-editing`](skills/zero-ghost-seam-editing/SKILL.md) | Exact shared-frame hard-cut stitching (zero crossfade ghosting), native `24fps` preservation, J/L-cut pacing & 10-second 3-beat hooks. |
| [`audio-mastering-and-film-grade`](skills/audio-mastering-and-film-grade/SKILL.md) | Streaming `-14 LUFS` mastering, 3-layer SFX ducking, Kodak 2383 halation grading, evidence-board cards & duration-preserving 12fps accents. |

### 2. Post-Production, Subtitles & Quality Gates (4 Skills)

| Skill | Focus |
|---|---|
| [`karaoke-subtitle-alignment`](skills/karaoke-subtitle-alignment/SKILL.md) | Vocal-stem forced alignment (VAD/SRT/ASS), anti-early-trigger gating, unsung-line pruning & bilingual Pinyin + Vietnamese hard/soft tracks. |
| [`automated-mv-quality-gate`](skills/automated-mv-quality-gate/SKILL.md) | Quantitative video/audio/FPS/freeze/seam/subtitle regression gate (`ffprobe` + `ebur128` + boundary contact sheets) before human approval. |
| [`music-thumbnail-typography`](skills/music-thumbnail-typography/SKILL.md) | High-CTR `1280x720` cover composition (`40–60%` subject-to-title ratio), genre typography & mandatory diacritic spelling QA. |
| [`xoa-logo-sao`](skills/xoa-logo-sao/SKILL.md) | Reverse alpha-blending removal of `✦` star watermarks on generated images/videos with measured opacity masks & re-check verification loop *(includes runnable scripts)*. |

### 3. 3D Game Assets, Blender & Three.js (4 Skills)

| Skill | Focus |
|---|---|
| [`blender-procedural-lookdev`](skills/blender-procedural-lookdev/SKILL.md) | Blender Python procedural modeling & AI 3D mesh surgery (`xatlas` seam welding, floating-island purge, watertight Voxel Remesh/Decimate, PBR baking, GLB QA). |
| [`threejs-scene-and-gltf`](skills/threejs-scene-and-gltf/SKILL.md) | ACES filmic Three.js scenes, PMREM HDRI lighting rigs, Draco/KTX2 glTF pipelines & strict zero-leak GPU resource disposal. |
| [`threejs-shaders-and-postfx`](skills/threejs-shaders-and-postfx/SKILL.md) | Custom GLSL & WebGPU TSL shaders, audio-reactive uniforms, selective HDR bloom & damped skeletal/morph animation blending. |
| [`threejs-interaction-and-perf`](skills/threejs-interaction-and-perf/SKILL.md) | Throttled raycasting, bounded `OrbitControls`, `InstancedMesh` batching & `<= 60` mobile draw-call profiling. |

### 4. Music Channel Growth & Editorial Web UI (2 Skills)

| Skill | Focus |
|---|---|
| [`youtube-music-growth-and-seo`](skills/youtube-music-growth-and-seo/SKILL.md) | 48-hour YouTube launch diagnostics (CTR vs AVD matrix), 1-day release spacing, Official Artist Channel alignment & multilingual SEO/GEO funnels. |
| [`music-showcase-web-ui`](skills/music-showcase-web-ui/SKILL.md) | Gold Obsidian dark-luxury static web architecture, fullscreen dissolve article readers & `$0/month` Cloudflare/GitHub Pages deployment. |

### 5. AI Agent Discipline, Security & Research (3 Skills)

| Skill | Focus |
|---|---|
| [`ai-agent-engineering-discipline`](skills/ai-agent-engineering-discipline/SKILL.md) | Clean context hygiene, uncompromised quality ceilings, adversarial self-review, zero-stub shipping & proof-before-done verification. |
| [`electron-and-cli-security-audit`](skills/electron-and-cli-security-audit/SKILL.md) | Electron IPC/preload hardening, loopback CSRF/SSRF/path-traversal defense, shell-injection-free CLIs & fail-closed OS secret vaults. |
| [`multi-source-fact-verification`](skills/multi-source-fact-verification/SKILL.md) | Parallel primary-source verification with mandatory canonical URLs, check timestamps & honest uncertainty boundaries. |

---

## Engineering Rules (6 Universal Rulebooks)

Drop any subset of `rules/` into your repository's `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, or `.cursor/rules/` to enforce strict production standards across agents:

| Rule | Enforced Standard |
|---|---|
| [`01-pair-review-and-clean-verdict.md`](rules/01-pair-review-and-clean-verdict.md) | Mandatory independent Maker + Read-Only Cross-Reviewer loop (`0 P0`, `VERDICT: CLEAN`) & explicit file staging before commit. |
| [`02-plan-before-major-edits.md`](rules/02-plan-before-major-edits.md) | Inspect real state first and present a clear implementation plan for owner approval before large/UI/architecture edits. |
| [`03-proof-of-execution-and-zero-stubs.md`](rules/03-proof-of-execution-and-zero-stubs.md) | Zero `TODO`/stub shipping; real test & live visual proof in the current turn required before reporting done. |
| [`04-security-secrets-and-safe-cleanup.md`](rules/04-security-secrets-and-safe-cleanup.md) | Zero leaked secrets/emails/keys, Recycle-Bin safe deletion, anti-bot compliance & synchronized 4-layer artifact cleanup. |
| [`05-cinema-mv-and-frame-lock.md`](rules/05-cinema-mv-and-frame-lock.md) | Pipeline-only MV execution, exact shared-frame zero-ghost cuts, native `24fps` & anti-face-melt framing gates. |
| [`06-resilient-automation-and-cost-guard.md`](rules/06-resilient-automation-and-cost-guard.md) | Atomic lockfiles with PID liveness checks, zero deadlock flags, local `0%` GPU workstation priority & strict cloud spend caps. |

---

## Quick Install

```bash
git clone https://github.com/ttrdy19-svg/duy-ttd-skills.git
```

### Claude Code
```bash
# Install all 19 skills into your project or global ~/.claude/skills/
cp -r duy-ttd-skills/skills/* ~/.claude/skills/
```

### OpenAI Codex CLI / Google Antigravity
```bash
# Copy selected skills into your workspace .agents/skills/ directory
mkdir -p .agents/skills
cp -r duy-ttd-skills/skills/* .agents/skills/

# Append rules into AGENTS.md or GEMINI.md
cat duy-ttd-skills/rules/*.md >> AGENTS.md
```

### Cursor
```bash
mkdir -p .cursor/rules
cp duy-ttd-skills/rules/*.md .cursor/rules/
```

## Verify Repository Integrity

Run the built-in validator to verify YAML frontmatter, README cross-links, and zero secret/PII leakage:

```bash
node scripts/verify-repo.mjs
```

## License

Released under the **MIT License** ([`LICENSE`](LICENSE)). Third-party attribution for the star mask dataset inside `skills/xoa-logo-sao/scripts/mat-na/` is preserved in its local MIT license notice.
