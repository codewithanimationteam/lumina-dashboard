# Design System — Next-Gen Learning Dashboard (Step 3b)

The visual + motion contract. Every Phase 3 component pulls its values from here. Built on the research in `research.md` §5 and focused UI/UX research (sources inline). Goal: a premium, "Awwwards-grade" dark dashboard. Content rephrased for licensing compliance.

**Guiding principles (researched):**
- Dark mode is its own system with an elevation language — surfaces closer to the user are lighter than the background. ([muz.li](https://muz.li/blog/dark-mode-design-systems-a-complete-guide-to-patterns-tokens-and-hierarchy/), [medium.com](https://medium.com/design-bootcamp/cracking-the-code-of-color-tokens-systems-and-styles-in-figma-38e9cc97eeab))
- No pure black — neutrals get a faint blue tint so accent colors sit naturally. ([dribbble.com](https://dribbble.com/shots/21284305-Design-System-Color-Palette-Dark-Mode))
- Near-black base with higher-toned nested surfaces for differentiation. ([aura.build](https://www.aura.build/design-systems/aura-system-01))
- 8px spacing grid (most screen sizes divide by 8). ([medium.com](https://medium.com/design-with-figma/everything-you-need-to-know-as-a-ui-designer-about-spacing-layout-grids-2bc269e12321))

---

## 1. Color tokens

Blue-tinted neutrals, layered by elevation (darkest = background, lighter = closer surfaces).

```
--bg          #08080B   page background (near-black, faint blue)
--surface-1   #0E0E13   sidebar / base tiles
--surface-2   #16161D   elevated tile / card
--surface-3   #1E1E27   hover surface
--border      #26262F   1px hairline borders
--border-glow #3A3A4A   border on hover (subtle)

--text-hi     #F4F4F6   headings / primary
--text-mid    #A0A0AD   body / labels
--text-low    #6B6B78   captions / muted

Accent gradient (glow + progress + highlights):
--accent-from #7C3AED   violet
--accent-to   #22D3EE   cyan
--accent-solid #8B5CF6  single-color accent (icons, active nav)
```

**Usage rules**
- ~90% of the canvas is neutral; accent gradient only for focal moments (progress fill, hero glow, active nav, hover border).
- Glows = low-opacity radial gradients of `--accent-*`, never solid blocks.
- Glass tiles: `--surface-2` at ~70% opacity + `backdrop-blur` over a faint accent glow behind.

---

## 2. Typography

Font: **Geist** (or Inter fallback) — clean, modern, ships with Next.js.

| Token | Size / line-height | Weight | Use |
|---|---|---|---|
| display | 32 / 40 | 600 | Hero greeting |
| h2 | 22 / 28 | 600 | tile titles |
| body | 15 / 22 | 400 | descriptions |
| label | 13 / 18 | 500 | nav, course title |
| caption | 12 / 16 | 500 | streak count, % value |

Tracking: `-0.02em` on display/h2 for a tight, premium feel.

---

## 3. Spacing & radius (8px grid)

```
space: 4 · 8 · 12 · 16 · 24 · 32 · 48   (px)
tile gap:        16px (mobile) → 24px (desktop)
tile padding:    24px
radius: sm 8 · md 12 · lg 16 · xl 24     (tiles use xl=24)
hairline border: 1px solid --border
```

---

## 4. Bento layout map

Grid: 4 columns desktop. Tile spans (col × row):

| Tile | Desktop (lg) | Tablet (md, 2-col) | Mobile (1-col) |
|---|---|---|---|
| Hero | 4 × 1 (full width) | 2 × 1 | 1 |
| Course card | 1 × 1 (×N) | 1 × 1 | 1 |
| Activity | 2 × 1 | 2 × 1 | 1 |

- Sidebar: `~240px` expanded (desktop) → `72px` icons-only (tablet) → bottom nav / hamburger (mobile).
- Hero sits top, course cards flow next, activity tile anchors the grid.

---

## 5. Award-winning moments (motion spec)

All animations use **transform/opacity only** → zero layout shift. Shared tokens live in `lib/motion.ts` (see `architecture.md` §5).

| Moment | Trigger | Animation | Transition |
|---|---|---|---|
| Tile entrance | page load | `opacity 0→1`, `y 16→0` | stagger 0.08s between tiles, spring |
| Card hover | hover | `scale 1→1.02`, border `--border→--border-glow`, glow opacity 0→1 | `spring, stiffness 300, damping 20` |
| Sidebar highlight | nav click | shared pill slides via `layoutId` | spring (same token) |
| Progress fill | on load | `scaleX 0→value%`, origin left | spring, slight delay after entrance |
| Skeleton | loading | opacity pulse 0.5↔1 | 1.5s ease-in-out loop |

**The signature feel:** tiles cascade up on load, lift + glow on hover, the sidebar pill glides between items, and each progress bar fills from zero — all springy, never linear.

---

## 6. Accessibility

- Text contrast: `--text-hi` / `--text-mid` on surfaces target WCAG AA (~4.5:1 body, 3:1 large).
- Visible focus ring: 2px `--accent-solid` outline on interactive elements.
- `prefers-reduced-motion`: disable entrance stagger, hover scale, and progress animation — render final state instantly.

---

## 7. Component → token cheat sheet

| Component | Pulls |
|---|---|
| layout/bg | `--bg`, Geist font |
| Sidebar | `--surface-1`, `--accent-solid` pill, `layoutId` |
| BentoGrid | grid map §4, stagger container |
| HeroTile | `--surface-2` glass, display type, accent glow, streak caption |
| CourseCard | `--surface-2`, accent gradient mesh bg, hover spring, ProgressBar |
| ProgressBar | accent gradient fill, `scaleX` |
| ActivityTile | `--surface-2`, accent cells by intensity |
| Skeleton | `--surface-2`, pulse |
