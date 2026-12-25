# Design System: Luoyang Studio — Personal Blog & Engineering Portfolio (`blog.yanggenbwebsite.site`)

## 1. Visual Theme & Atmosphere
A restrained, architectural-editorial developer studio and engineering journal. The atmosphere blends warm daylight paper clarity with quiet mechanical precision — opulent in craft, physics, and optical depth, yet completely free of gaudy cyber-neon noise.
- **Density**: 4 / 10 (Gallery Airy — generous architectural whitespace, clear reading columns, high-craft focal stages)
- **Variance**: 7 / 10 (Confident asymmetric split hero, sticky editorial work theater, non-uniform archive rhythm)
- **Motion**: 7 / 10 (Craft Motion — Lenis inertia smooth scroll, GSAP ScrollTrigger sticky showcase, Google Flow subtle optical motion loop, spring-physics micro-interactions, native View Transitions)

## 2. Color Palette & Roles

### Daylight Paper Mode (Default)
- **Paper Canvas** (`#F8FAFC`) — Primary page canvas with ultra-subtle architectural dot/grid micro-texture (`rgba(15, 23, 42, 0.04)`)
- **Pure Studio Surface** (`#FFFFFF`) — Elevated reading cards, project stage frames, command palette dialog
- **Soft Alabaster** (`#F1F5F9`) — Secondary pills, code surface header, subtle hover fills
- **Charcoal Ink** (`#0F172A`) — Primary display headlines, strong contrast body anchors
- **Editorial Slate** (`#334155`) — Relaxed long-form prose body
- **Muted Steel** (`#64748B`) — Metadata, timestamps, technical tags, captions
- **Whisper Border** (`rgba(15, 23, 42, 0.08)`) — Crisp 1px architectural hairline rules
- **Studio Cobalt (Primary Accent)** (`#0958D9`) — Primary CTA, active links, focus rings, interactive spotlight border trace
- **Warm Archive Amber (Semantic Heritage Tag)** (`#B45309`) — Subtle editorial highlight reserved strictly for 2020 graduation milestone / heritage archive markers

### Obsidian Ink Mode (Toggleable)
- **Obsidian Canvas** (`#0B1120`) — Primary dark background (strictly avoids `#000000`)
- **Deep Slate Surface** (`#111827`) — Elevated containers, project frames, modal dialogs
- **Graphite Subtle** (`#1E293B`) — Code blocks, secondary pills, hover surfaces
- **Ivory Ink** (`#F8FAFC`) — Primary display headlines
- **Silver Prose** (`#CBD5E1`) — Long-form reading copy
- **Cool Muted** (`#94A3B8`) — Captions, monospace timestamps
- **Hairline Dark** (`rgba(248, 250, 252, 0.09)`) — Structural 1px borders
- **Luminous Sky Cobalt (Dark Accent)** (`#38BDF8`) — High-contrast primary accent in dark mode
- **Amber Mist (Dark Heritage Tag)** (`#F59E0B`) — Subtle heritage badge contrast in dark mode

## 3. Typography Rules
- **Display**: `Plus Jakarta Sans`, `Noto Sans SC`, sans-serif — Track-tight (`-0.03em`), controlled scale via `clamp(2.25rem, 4.4vw, 3.75rem)`, hierarchy driven by weight and contrast rather than shouty giant sizing.
- **Body**: `Noto Sans SC`, `Plus Jakarta Sans`, sans-serif — Relaxed `1.75` line-height, `65ch` max reading width, optionally toggleable to `LXGW WenKai Screen` for long essays.
- **Mono**: `JetBrains Mono`, monospace — Strictly used for project index numerals (`01 / 2020`), commit metrics, dates, keyboard hints (`Ctrl+K`), code blocks, and `font-variant-numeric: tabular-nums`.
- **Banned**: `Inter`, generic serifs (`Times New Roman`, `Georgia`), decorative script fonts.

## 4. Hero & Portfolio Theater Layout
- **Asymmetric Studio Hero (`min-h-[88dvh]`)**:
  - Left column (~58%): Minimal monospace eyebrow (`FULL-STACK ENGINEER · 2020 — 2026`), tight display headline incorporating **Inline Image Typography** (refined rounded micro-preview badges integrated inline), concise engineer thesis statement, and a single crisp primary CTA (`探索三大代表作`) plus a quiet `Ctrl+K` quick-jump pill.
  - Right column (~42%): Framed **Optical Motion Stage** hosting a 6-second Google Flow seamless ambient glass/paper light-refraction `<video>` loop (compressed WebM/MP4 `< 1.5 MB` with instant WebP poster) paired with a live interactive trajectory readout (`03 Flagship Systems · 2020–2026`).
  - Zero overlapping text-on-video collisions; zero "Scroll to explore" filler text or bouncing arrows.
- **Sticky Editorial Work Theater (`01 / 2020` → `02 / 2025` → `03 / 2026`)**:
  - Rejects generic 3-equal-column cards. Uses an asymmetric 2-column sticky showcase:
  - Left sticky narrative rail: Index numeral, era tag, project title, problem-to-architecture narrative, crisp tech tags, and tactile action cluster (`在线体验` / `GitHub 源码` / `架构深读`).
  - Right visual gallery stage: Subtle 3D perspective tilt browser/desktop frame with interactive screenshot switcher, lightbox zoom, and optional Google Flow 4-second ambient cover motion.
  - **01 · `fur-admin` (2020 毕设)**: Links directly to built-in read-only interactive Mock Sandbox (`/demos/fur-admin/`) + captured live UI gallery.
  - **02 · `AI-Chat-Project` (ERJ Chat + ERJ Code)**: Links to live `https://aichat.yanggenbwebsite.site` + curated 5-screen gallery.
  - **03 · `Cloud-Notes-Software` (囧人云笔记)**: Links to live `https://notes.yanggenbwebsite.site/welcome` + curated 5-screen gallery.
- **Archive Index**: Compact single-row horizontal editorial ledger for `Forum-Web` (2022), `PersonalWebSite` (2024), and `mobile-app` (2020).

## 5. Component Stylings & Craft Motion
- **Spotlight Border Cards**: 1px hairline border with subtle radial cursor-tracking highlight (`rgba(9, 88, 217, 0.22)` in light / `rgba(56, 189, 248, 0.28)` in dark). Zero heavy neon box-shadow glow.
- **Buttons**: Flat solid Cobalt primary with tactile `translateY(-1px)` hover and `scale(0.98)` press; crisp 1px hairline ghost secondary. Minimum `44px` touch target on mobile.
- **Motion Engine**:
  - Lenis inertia scroll synchronized cleanly with GSAP `ScrollTrigger` (auto-disabled under `prefers-reduced-motion`).
  - Native Astro `ClientRouter` (`ViewTransitions`) morphing project thumbnails seamlessly into Case Study heroes.
  - Spring physics (`stiffness: 100, damping: 20`) on interactive drawers, `Ctrl+K` Command Palette, image lightbox, and tab indicators.
  - Strictly GPU-composited (`transform`, `opacity`) — never animate layout properties (`top`, `left`, `width`, `height`).

## 6. Anti-Patterns (Strictly Banned — Enforced by Automated Constitution Test)
- Zero raw UI Emoji characters anywhere in components/pages.
- Zero `#000000` pure black and zero `#7c3aed` cyber-purple neon gradients.
- Zero `Inter` font.
- Zero 3-column equal card grid for flagship projects.
- Zero custom giant cursor circles or scroll-blocking preloader curtains.
- Zero "Scroll to explore" / bouncing chevrons / AI marketing clichés ("赋能", "次世代", "一站式颠覆").
- Zero step-numbered comments (`// 1.`, `// 第一步`) and strict 3-file component/page separation (template + script + styles).
