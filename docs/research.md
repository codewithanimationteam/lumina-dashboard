# Research — Next-Gen Learning Dashboard (Step 1)

Research findings that drive every later decision. Sources are linked inline. Content was rephrased for compliance with licensing restrictions.

---

## 1. Next.js App Router — Server vs Client Components

The server/client boundary is the most consequential architectural decision in an App Router app — get it right and you ship less JS and fetch closer to the source; get it wrong and you bloat the client bundle or crash at runtime. ([iamraghuveer.com](https://www.iamraghuveer.com/posts/nextjs-server-vs-client-components/))

**Rules that matter for this project:**
- Use **Server Components** for data fetching, composition, and heavy dependencies; use **Client Components** only when you need interactivity, browser APIs, or hooks/state. ([medium.com](https://medium.com/@vyakymenko/react-server-components-in-practice-next-js-d1c3c8a4971f))
- Server Components can import and render Client Components, **but Client Components cannot import Server Components directly** — they can only receive them as props (e.g. `children`). ([freecodecamp.org](https://freecodecamp.org/news/how-to-share-components-between-server-and-client-in-nextjs))
- Pattern: identify components that need hooks/browser APIs and mark `'use client'`; keep data fetching in Server Components; pass server-rendered children into small client wrappers. ([vercel.com](https://examples.vercel.com/academy/nextjs-foundations/client-server-boundaries))
- Passing data via props from a parent Server Component down to child client/server components is the simplest way to share state. ([medium.com](https://medium.com/@brianonchain/nextjs-server-vs-client-state-management-702fb756682e))

**Applied to our dashboard:**
- `app/page.tsx` = Server Component → `await`s the Supabase query.
- It passes the `Course[]` array as props into client components (`BentoGrid`, `CourseCard`) that own the animation.
- Server keeps the Supabase keys; only plain data crosses the boundary.

**Loading & errors:** App Router gives `loading.tsx` (Suspense fallback) and `error.tsx` (error boundary) per route segment — used for skeletons and graceful DB-failure UI.

---

## 2. Supabase + Next.js Server Components

- The `@supabase/ssr` package provides SSR-compatible clients with separate cookie handling for browser vs server, keeping auth state synced. ([vercel.com](https://examples.vercel.com/academy/subscription-store/supabase-client-utilities))
- For Server Components / Server Actions you create a server client (commonly via a `createServerClient` utility) with cookie-based session storage. ([rapidevelopers.com](http://www.rapidevelopers.com/supabase-tutorial/how-to-set-up-supabase-auth-with-next-js))

**Applied to our dashboard:**
- No auth is required by the brief, so the `courses` table is a **public read**. The cookie/session machinery of `@supabase/ssr` is minimal here — we just need a server client that reads env vars and runs `select`.
- Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`. The anon key is safe to expose; keys stay configured in Vercel for deploy.

---

## 3. Framer Motion (a.k.a. "Motion")

**Naming:** The library was created by Framer as "Framer Motion," became independent in 2025, and was renamed **"Motion"** — package `framer-motion` → `motion`, recommended import `motion/react`. ([refine.dev](https://refine.dev/blog/framer-motion/))
- **Decision:** install `framer-motion` to match the assignment's exact wording. Same library; one-line swap to `motion` if ever needed.

**Core APIs we'll use:**
- **Variants + `staggerChildren`** orchestrate sequenced/staggered entrance animations for grids. ([theswiftk.it.com](https://theswiftk.it.com/blog/framer-motion-app-landing-page-animations), [lobehub.com](https://lobehub.com/skills/mindrally-skills-framer-motion))
- **`whileHover`** for card hover interactions. ([theswiftk.it.com](https://theswiftk.it.com/blog/framer-motion-app-landing-page-animations))
- **`layout` / `layoutId`** automatically animate size/position on layout change; `layoutId` animates **shared elements** across components for seamless transitions between UI states (our sidebar active-highlight). ([motion.dev](https://motion.dev/docs/react-layout-animations))
- **Spring transitions** (`type: "spring"` with `stiffness`/`damping`) give natural, physics-driven motion and are preferred over linear easing. ([lobehub.com](https://lobehub.com/skills/patricio0312rev-skills-framer-motion-animator))

**Applied to our dashboard:**
- Stagger container on the Bento grid; each tile is a variant child (fade + translateY up).
- `whileHover` spring on cards: `{ type: "spring", stiffness: 300, damping: 20 }`, scale ~1.01–1.02.
- Sidebar active pill uses `layoutId` so the highlight slides between nav items.
- Progress bar animates `scaleX` 0→value (transform only).

---

## 4. Zero Layout Shift / Performance

- Animate **transform and opacity only** (GPU-accelerated, no reflow). Never animate width/height/top/margin.
- Progress bar = `transform: scaleX()` with `transform-origin: left`, not animating `width`.
- Hover elevation = `scale`, not box size changes.
- Honor `prefers-reduced-motion` for accessibility.

---

## 5. Visual Direction (Premium / Awwwards-style dark UI)

2026 premium trends: dark-mode-first aesthetics, bento grid layouts, glassmorphism, and subtle animations. ([theswiftk.it.com](https://theswiftk.it.com/blog/app-landing-page-design-trends-2026), [serp.co](https://blocks.serp.co/blog/web-design-trends-2026))
- **Dark glassmorphism:** layers of semi-transparent surfaces over deep gradients, with glass panels blurring what's behind them. ([medium.com](https://medium.com/@developer_89726/dark-glassmorphism-the-aesthetic-that-will-define-ui-in-2026-93aa4153088f))
- **Bento grids** now feel alive through interactive states, real-time data, and personalization rather than being purely decorative. ([peterdraw.studio](https://peterdraw.studio/blog/bento-grid-layou))

These feed directly into `design.md` (Step 3b).

---

## 6. Confirmed Tech Decisions

| Concern | Decision |
|---|---|
| Framework | Next.js App Router, TypeScript, `src/` dir |
| Data | Supabase `@supabase/ssr` `createServerClient`, public read of `courses` |
| Fetch location | `app/page.tsx` Server Component, props down to client tiles |
| Animation | `framer-motion` (variants/stagger, whileHover spring, layoutId) |
| Loading/Error | `loading.tsx` skeletons + `error.tsx` boundary |
| Perf | transform/opacity only; `scaleX` progress bar; reduced-motion fallback |
| Icons | `lucide-react`, string→component map for `icon_name` |

---

## 7. Resolved per the brief
1. **Activity tile** — brief says "mock contribution graph or activity chart." → Hand-build a CSS/SVG contribution grid. No charting library, no extra dependency (simplest thing that meets "mock").
2. **Greeting name + streak** — brief shows "Welcome back, [Name]" + streak indicator but never mentions auth/login. → Use static mock name and streak value. Only the *course data* must come from Supabase.

---

# Understanding the Brief (Step 2)

My full breakdown of what the assignment asks, every requirement extracted and mapped to the grading rubric. This is the contract we build against.

## A. What we're building
A high-fidelity "Student Dashboard" prototype for a futuristic education platform that fetches live course data from Supabase. The feel (smooth, hardware-accelerated, zero layout shift) matters as much as the look.

## B. Hard requirements (every "must" in the brief)

**Layout & Architecture**
- [ ] Dark mode only — near-black/dark-gray backgrounds with subtle glowing gradients.
- [ ] Bento Grid layout.
- [ ] Two main sections: slim collapsible Sidebar (left) + Main Content grid (right).
- [ ] Hero Tile — large "Welcome back, [Name]" greeting + daily learning streak indicator.
- [ ] Course Tiles — dynamic, fetched from DB.
- [ ] Activity Tile — medium tile, mock contribution graph / activity chart.

**Tech stack (no substitutions)**
- [ ] Next.js (App Router).
- [ ] Supabase.
- [ ] Tailwind CSS.
- [ ] Framer Motion.
- [ ] Lucide React or Radix Icons.

**Strict constraints**
- [ ] No "div soup" — semantic HTML (`nav`, `main`, `article`, `section`).
- [ ] Zero layout shifts — transform & opacity exclusively for animations.
- [ ] Component modularity — sensible reusable components.

**Data integration**
- [ ] `courses` table: `id` (uuid pk), `title` (text), `progress` (int), `icon_name` (text), `created_at` (timestamp).
- [ ] Seed 3-4 mock rows.
- [ ] Fetch via Server Components (RSC).
- [ ] Connect via `@supabase/ssr` or `@supabase/supabase-js` from the server.
- [ ] Loading state — `loading.tsx` or Suspense with pulsing skeleton loaders.
- [ ] Error handling — graceful if DB connection fails.

**Animation & interaction**
- [ ] Staggered page load — tiles stagger in (fade + translate up on Y).
- [ ] Card hover — elevate (scale ~1-2%) + border glow / gradient shift.
- [ ] Spring physics — `type: "spring", stiffness: 300, damping: 20`.
- [ ] Micro-interaction — sidebar highlight snaps via `layoutId`.

**Course card spec (each card)**
- [ ] Icon — dynamic from `icon_name`.
- [ ] Title — course name.
- [ ] Progress bar — animates 0% → DB value on load.
- [ ] Background — subtle abstract gradient mesh / grain texture.

**Responsive**
- [ ] Desktop (>1024px) — full bento grid + sidebar visible.
- [ ] Tablet (768-1024px) — sidebar icons-only, grid 2-column.
- [ ] Mobile (<768px) — sidebar → bottom nav / hamburger, grid single column.

**Submission**
- [ ] Public GitHub repo.
- [ ] Deployed on Vercel.
- [ ] `.env.example` included; real `.env` NOT committed.
- [ ] README — architecture, server/client split, challenges.

## C. Requirement → Rubric mapping

| Rubric criterion | Weight | Satisfied by |
|---|---|---|
| Data Architecture & Next.js | 30% | RSC fetch, secure env vars, Suspense/`loading.tsx` skeletons, error handling |
| Framer Motion Proficiency | 30% | stagger entrance, spring hover, `layoutId`, progress fill — all transform/opacity (zero CLS) |
| Code Quality & Types | 20% | logical component tree, `Course` TS interface, modular reusable components, semantic HTML |
| Visual Fidelity & Responsiveness | 20% | dark glassmorphism look, gradient mesh cards, 3 responsive breakpoints |

## D. Key insight
The two 30% blocks (Data + Animation) are 60% of the grade and pull in opposite directions — data lives on the **server**, animation lives on the **client**. The whole architecture hinges on drawing that boundary cleanly: server fetches `courses`, passes plain data as props into client tiles that own all motion. Everything else is execution quality.
