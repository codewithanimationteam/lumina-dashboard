# Roadmap — Next-Gen Learning Dashboard

A 27-step plan to build the Student Dashboard prototype (Next.js + Supabase + Tailwind + Framer Motion + Lucide).

Phases: **Plan & Design (1-3b) → Setup (4-12) → Build (13-23) → Verify (24) → Ship (25-27)**

Progress: **5 / 28 steps complete** (Phase 1 + design done).

> **Research notes (locked decisions):**
> - **Animation library:** Use `framer-motion` (the package name the assignment names explicitly). The library was renamed to `motion` (import `motion/react`) in 2025, but `framer-motion` still publishes and is the same library — chosen to match the brief literally. One-line swap if we change our mind.
> - **Supabase:** Use `@supabase/ssr` `createServerClient` in a Server Component. No auth required by the brief, so the `courses` table is a public read; cookie/session handling is minimal.

---

## Phase 1 — Research & Planning (Steps 1-3b)

### Step 1: Research — ✅ Done
- Read docs for Next.js App Router (Server Components, `loading.tsx`, Suspense), Supabase SSR, Framer Motion (`motion`, `variants`, `layoutId`, spring).
- **Verify:** ✅ Confirmed server->client data flow; confirmed `@supabase/ssr` + `framer-motion` package choices via current docs.

### Step 2: Understand — ✅ Done
- Map each assignment requirement to a rubric weight (Data 30%, Animation 30%, Code 20%, Visual 20%).
- **Verify:** ✅ Rubric mapping captured below.

**Rubric Checklist (Step 2 output):**
- [ ] Data & Next.js (30%): Server Component fetch, secure env vars, Suspense/skeletons
- [ ] Framer Motion (30%): performant spring physics, zero layout shifts
- [ ] Code Quality & Types (20%): logical tree, TypeScript interfaces for Supabase payloads
- [ ] Visual Fidelity & Responsiveness (20%): premium look, graceful mobile degrade

### Step 3: Plan — ✅ Done
- Decide the component tree and the server/client boundary (server fetches, client animates).
- **Verify:** ✅ Full plan written in `architecture.md` (component tree, boundary, data flow, motion tokens).

Proposed structure:
```
src/
  app/
    layout.tsx          (root, dark theme)
    page.tsx            (Server Component - fetches data)
    loading.tsx         (skeleton loaders)
    error.tsx           (error boundary)
  components/
    Sidebar.tsx         (client - layoutId nav)
    BentoGrid.tsx       (client - stagger container)
    HeroTile.tsx        (client - greeting + streak)
    CourseCard.tsx      (client - icon, progress bar, hover)
    ActivityTile.tsx    (client - mock chart)
    ProgressBar.tsx     (client - 0%->value animation)
    DynamicIcon.tsx     (string -> Lucide icon)
    Skeleton.tsx        (pulsing loader)
  lib/
    supabase/server.ts  (server client)
    types.ts            (Course interface)
```

---

### Step 3b: Design System & UI/UX (design.md) — ✅ Decided (file not yet written)
### Step 3b: Design System & UI/UX (design.md) — ✅ Done
Decide the full look and feel **before** writing code, and capture it in `design.md`. Aim for an award-winning ("Awwwards") dark aesthetic. This document drives every visual decision in Phase 3.

Decided and documented in `design.md`:
- **Visual direction:** dark glassmorphism, blue-tinted neutrals (no pure black), elevation-layered surfaces.
- **Color tokens:** `--bg #08080B`, surface-1/2/3, border + glow, accent gradient violet `#7C3AED` -> cyan `#22D3EE`.
- **Typography:** Geist, display/h2/body/label/caption scale with sizes + weights.
- **Spacing & radius:** 8px grid, tile gap 16-24, padding 24, radius xl 24.
- **Bento layout map:** Hero 4×1, Course 1×1, Activity 2×1 with tablet/mobile spans.
- **Award-winning moments:** entrance stagger, hover spring+glow, layoutId pill, progress fill, skeleton pulse — with transitions.
- **Accessibility:** WCAG AA contrast, focus ring, reduced-motion fallback.
- **Verify:** ✅ `design.md` exists; §7 maps every Phase 3 component to its tokens.

---

## Phase 2 — Setup & Database (Steps 4-12)

### Step 4: Setup
- `npx create-next-app@latest` with TypeScript, Tailwind, App Router, `src/` dir.
- **Verify:** `npm run dev` shows the starter page.

### Step 5: Install
- `npm i @supabase/ssr @supabase/supabase-js framer-motion lucide-react`
- **Verify:** All appear in `package.json`.

### Step 6: Supabase Project
- Create a free project at supabase.com, note the Project URL and anon key.
- **Verify:** Project dashboard loads.

### Step 7: Database
- In the SQL editor, create the `courses` table: `id uuid pk default gen_random_uuid()`, `title text`, `progress int`, `icon_name text`, `created_at timestamptz default now()`.
- **Verify:** Table appears in the Table Editor.

### Step 8: Seed
- Insert 3-4 rows (e.g., "Advanced React Patterns" / 75 / "Atom", "TypeScript Deep Dive" / 40 / "Braces").
- **Verify:** `select * from courses` returns the rows.

### Step 9: Env Config
- Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`; create `.env.example` with empty placeholders; confirm `.env*` is gitignored.
- **Verify:** `.env.local` is NOT tracked by git; `.env.example` is.

### Step 10: Supabase Client
- Create `lib/supabase/server.ts` using `createServerClient` from `@supabase/ssr`.
- **Verify:** Imports resolve, no type errors.

### Step 11: Types
- Define `interface Course { id: string; title: string; progress: number; icon_name: string; created_at: string }`.
- **Verify:** Used by the fetch function and card props.

### Step 12: Theme
- Set dark background tones + gradient accents in `globals.css` / Tailwind config; force dark mode.
- **Verify:** Page renders near-black background.

---

## Phase 3 — Build UI (Steps 13-23)

### Step 13: Layout
- Root layout with semantic `<aside>` + `<main>` (no div soup).
- **Verify:** HTML uses `nav/main/section/article`.

### Step 14: Sidebar
- Collapsible nav; active item highlight uses `layoutId` spring animation.
- **Verify:** Clicking items slides the highlight smoothly.

### Step 15: Data Fetch
- In `page.tsx` (Server Component), `await` the Supabase query.
- **Verify:** Rendered output shows real course titles.

### Step 16: Bento Grid
- Responsive CSS grid container, also the Framer Motion stagger parent.
- **Verify:** Tiles sit in a grid at desktop width.

### Step 17: Hero Tile
- Large "Welcome back, [Name]" tile with a streak indicator.
- **Verify:** Spans multiple grid columns, renders streak.

### Step 18: Course Tiles
- Map courses -> `CourseCard` with dynamic icon, title, animated progress bar, subtle gradient mesh background.
- **Verify:** One card per DB row, correct icons.

### Step 19: Activity Tile
- Mock contribution graph (CSS/SVG grid of cells) — hardcoded data is fine.
- **Verify:** Medium tile renders a grid of activity cells.

### Step 20: Animations
- Stagger entrance (fade + translateY), spring hover (scale 1.01-1.02 + glow), progress bar 0->value — all via transform/opacity only.
- **Verify:** DevTools shows no layout-triggering properties animating.

### Step 21: Loading
- `loading.tsx` (or Suspense) with pulsing skeleton tiles matching the grid shape.
- **Verify:** Throttle network -> skeletons show before data.

### Step 22: Error Handling
- Handle a failed Supabase query gracefully (`error.tsx` or inline fallback UI).
- **Verify:** Temporarily break the key -> friendly error, no crash.

### Step 23: Responsive
- Desktop full grid + sidebar; tablet icons-only sidebar + 2-col; mobile bottom-nav/hamburger + single column.
- **Verify:** Resize through 3 breakpoints behaves per spec.

---

## Phase 4 — Verify (Step 24)

### Step 24: Test
- Check zero layout shifts (DevTools Rendering -> "Layout Shift Regions"), animation smoothness, all breakpoints, semantic HTML, and that every rubric item is met.
- **Verify:** No CLS flashes, `npm run build` passes with no type errors.

---

## Phase 5 — Ship (Steps 25-27)

### Step 25: README
- Document architecture, server/client split reasoning, and challenges faced.
- **Verify:** README covers all 3 required topics.

### Step 26: GitHub
- Push to a public repo; confirm `.env.local` is excluded and `.env.example` is present.
- **Verify:** Repo is public, no secrets committed.

### Step 27: Deploy
- Deploy to Vercel, set the two env vars in project settings.
- **Verify:** Live URL loads with real Supabase data.

---

## Highest-Risk Areas
1. **Server/client split** (Steps 13-18) — server fetches, client animates.
2. **Zero layout shifts** (Step 20) — animate transform/opacity only.
3. **Suspense + skeletons** (Step 21) — correct boundary placement.
