---
name: music-showcase-web-ui
description: Craft high-identity editorial static web interfaces (Gold Obsidian dark-luxury palette, fullscreen dissolve readers, synchronized subtab palettes, zero-backend Cloudflare/GitHub Pages architecture) for music studios and creative portfolios.
---

# Music Showcase & Creative Studio Web UI

Design fast, atmospheric static websites for music studios, artist portfolios, interactive course hubs, and 3D asset catalogs that cost `$0/month` to host globally.

## 1. Visual Identity & Color Cohesion

- **Commit to One Palette:** Avoid mixing clashing neon accents (such as bright cyan/blue pills) onto a warm dark-luxury palette. For a **Gold Obsidian** aesthetic:
  - Canvas layers: `#080706` -> `#110f0d` -> `#181511`
  - Primary accents: Brushed Gold (`#d4a43c`), Champagne Highlight (`#f7d983`), Warm Amber Borders (`rgba(212, 164, 60, 0.24)`)
  - Text hierarchy: Warm Ivory (`#f5efe2`) for headlines, Soft Sand (`#c7bca8`) for body copy, Muted Bronze (`#9b8e78`) for metadata.
- **Typography Discipline:** Pair one expressive display serif for brand marks and editorial headlines with one ultra-clean sans-serif for navigation tabs, data badges, and dense reading views.

## 2. Editorial Navigation & Fullscreen Reading Experience

- **Two-Level Clear IA:** Organize primary navigation into clear domain tabs (`Overview`, `AI Music`, `AI News`, `Courses & Exams`, `AI Resources`, `3D Models`) with synchronized secondary filter subtabs inside each domain.
- **Fullscreen Reader Overlay:** Clicking any article, course, or case-study card should open a full-viewport (`100vw x 100vh`) structured reader with bespoke visual artwork, structured takeaways, author attribution, and explicit outbound primary-source links—closing smoothly with a dissolve transition (`opacity`, slight scale-down, soft blur) on click or `Esc`.
- **Zero-Backend Static Resilience:** Keep core catalogs, courses, quizzes, and resource indices in clean static JSON/JS so the site deploys instantaneously to Cloudflare Pages or GitHub Pages with near-zero TTFB.
