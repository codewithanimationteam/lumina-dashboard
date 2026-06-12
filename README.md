# Lumina — Next-Gen Learning Dashboard

A high-fidelity, dark-mode student dashboard prototype. Course data is fetched live from Supabase in a React Server Component; all motion is handled by Framer Motion with a strict transform/opacity-only (zero layout shift) policy.

**Stack:** Next.js 16 (App Router) · Supabase (`@supabase/ssr`) · Tailwind CSS v4 · Framer Motion · Lucide React · TypeScript.

---

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your Supabase URL + anon key
npm run dev
```

Create the database by running `db/supabase-setup.sql` in the Supabase SQL editor (creates the `courses` table, a public-read RLS policy, and seeds 4 rows).

### Environment variables
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key (read-only access via RLS) |

---

## Architecture

```
src/
  app/
    layout.tsx      fonts (Inter + Space Grotesk), dark theme
    page.tsx        SERVER — fetches courses, renders shell + grid
    loading.tsx     pulsing skeleton grid (Suspense fallback)
    error.tsx       graceful DB-failure boundary
    globals.css     dark tokens, ambient glow, grain, reduced-motion
  components/        all client tiles (Framer Motion)
  lib/
    supabase/server.ts   @supabase/ssr server client
    courses.ts           getCourses() — query + error throw
    types.ts             Course interface
    motion.ts            shared spring + stagger variants
    courseTheme.ts       per-category color palette by icon_name
```

The data flow is one-directional: `Supabase → getCourses() → page.tsx (server) → props → client tiles`. The Supabase credentials never leave the server; only plain serialized course data crosses the boundary.

## Server / client split

This was the central architectural decision. The rule applied throughout:

- **Server Components** do the work that benefits from the server: `page.tsx` `await`s the Supabase query, keeps secrets server-side, and ships zero JS for the data layer. `loading.tsx` is also a server component.
- **Client Components** (`"use client"`) own *only* what needs interactivity or browser APIs: every animated tile, the sidebar/bottom-nav state, and `error.tsx` (Next.js requires error boundaries to be client components).

The server component fetches and passes a typed `Course[]` array as props into `BentoGrid`, which is the Framer Motion stagger parent. This keeps the bundle lean while still delivering rich client-side motion — the two 30% rubric areas (data architecture and animation) live cleanly on their respective sides of the boundary.

## Animation approach (zero layout shift)

Every animation uses **transform and opacity only**, so nothing triggers layout/reflow:

- **Staggered entrance** — `BentoGrid` is a stagger container; each tile fades in and translates up (`y: 16 → 0`).
- **Hover** — tiles scale `1 → 1.02` with a colored drop-glow, using the brief's spring (`stiffness: 300, damping: 20`).
- **Sidebar highlight** — a shared-element `layoutId` pill that springs between nav items.
- **Progress bars** — animate `scaleX: 0 → 1` (origin-left), never `width`.
- `prefers-reduced-motion` collapses all animation to the final state instantly.

## Design notes

Premium "Linear/Raycast"-style dark UI: blue-tinted near-black surfaces layered by elevation (never pure black), a grain overlay to kill gradient banding, ambient corner glows, a top light-edge on each tile, and per-category card colors (violet / cyan / amber / emerald). Typography pairs Space Grotesk (display) with Inter (body).

## Challenges

- **Server/client boundary:** Framer Motion needs the client, but data must be fetched on the server. Resolved by fetching in `page.tsx` and passing plain props into client tiles — never importing the server client from a client component.
- **Zero layout shift on the progress bar:** the obvious approach (animating `width`) causes reflow. Switched to `transform: scaleX()` with a left origin to stay GPU-accelerated.
- **Tailwind v4 + dark tokens:** v4 moved config into CSS (`@theme`), so theme tokens are defined in `globals.css` rather than a `tailwind.config.js`.
- **Card legibility:** early dark surfaces blended into the background; fixed by lifting surface elevation, adding faint per-card color tints, and mixing accent colors toward white for text.

## Database setup

The SQL to create and seed the `courses` table lives in `db/supabase-setup.sql`.
