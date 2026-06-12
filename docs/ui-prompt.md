# UI/UX Design Prompt — Award-Winning Student Dashboard

A single, reusable prompt that encodes the design direction from `design.md` + `research.md` §5, kept within the scope `AGENTS.md` demands (no speculative features). Paste into an AI design/codegen tool, or use as the design brief for Phase 3.

---

## The Prompt

> Design a single-screen **student learning dashboard**, dark mode only, with a premium "Awwwards / Linear / Raycast" aesthetic. It must feel engineered and calm — not flashy.
>
> **Layout:** A slim left sidebar (nav + user footer) and a main area using an **asymmetric bento grid** (4 columns desktop). Eye flows top-to-bottom: a full-width **hero greeting** ("Welcome back, [Name]" + streak), then a row of **course cards** (icon, title, animated progress bar), then a 2-wide **activity contribution grid**. The grid intentionally breaks symmetry so it feels curated, not auto-generated.
>
> **Color:** Blue-tinted near-black canvas (`#07070A`–`#131319`), never pure black. Neutrals carry ~90% of the surface. A single violet→cyan accent gradient (`#7C3AED`→`#22D3EE`) is reserved only for focal moments: progress fills, the active nav item, hero glow, hover borders. Surfaces are layered by elevation — anything closer to the user is slightly lighter.
>
> **The premium details (do not skip these — they are what win awards):**
> 1. **Grain/noise overlay** at ~3–4% opacity over the whole page to kill gradient banding and add tactile depth.
> 2. **Ambient gradient streamers** — large, soft accent glows bleeding from page corners.
> 3. **Top light-edge** on every tile — a faint white gradient on the upper border, as if light hits the top of glass.
> 4. **Translucent `rgba` white borders** (not solid gray) so edges catch the ambient glow.
> 5. **Glassmorphism** — semi-transparent surfaces with backdrop blur over the glow.
>
> **Motion (Framer Motion, transform/opacity only — zero layout shift):**
> - Tiles **stagger in** on load: fade + translate up (`y:16→0`), 0.08s between tiles.
> - Cards **lift on hover**: `scale 1→1.02` + border brightens + soft drop-glow. Spring: `stiffness 300, damping 20`.
> - Sidebar active highlight **slides** between items via shared-element `layoutId`.
> - Progress bars **fill from 0%** to value via `scaleX` (origin left).
> - Respect `prefers-reduced-motion`: render final state instantly.
>
> **Typography:** Geist (or Inter). Tight tracking (`-0.02em`) on large headings. Clear scale: display 34, h2 22, body 15, label 13, caption 12.
>
> **Spacing:** Strict 8px grid. Tile padding 24, tile radius 22–24, tile gap 18–24.
>
> **Semantics:** Real HTML elements — `<aside>` sidebar, `<nav>`, `<main>`, `<section>`/`<article>` tiles. No div soup.
>
> **Tone:** Restraint over decoration. Generous negative space, one accent, subtle motion. If a senior engineer would call it overcomplicated, simplify it.

---

## Anti-patterns (what makes it look amateur — avoid)
- Pure black `#000` backgrounds and solid `#333` borders (flat, cheap).
- Multiple competing accent colors. One gradient, used sparingly.
- Animating `width`/`height`/`top`/`margin` (causes layout shift — banned by the brief).
- Heavy drop shadows, neon everything, or glow on every element. Glow is a spotlight, not lighting.
- Perfectly symmetrical equal-size grid (defeats the bento concept).

## Acceptance check (ties to rubric)
- [ ] Looks premium at first glance (Visual 20%).
- [ ] All motion is spring-based and shift-free (Animation 30%).
- [ ] Degrades cleanly: 4-col → 2-col → 1-col, sidebar → icons → hidden (Responsive 20%).
- [ ] Built from `design.md` tokens, semantic HTML, reusable tiles (Code Quality 20%).

---

*Reference implementation of the static look: `mockup.html` (v2). This prompt is the spec; the real build happens in Phase 3 with React + Framer Motion.*
