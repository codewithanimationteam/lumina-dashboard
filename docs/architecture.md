# Architecture — Next-Gen Learning Dashboard (Step 3)

The plan for the component tree and the server/client boundary. This is the blueprint Phase 3 builds against. Core principle (from research): **server fetches, client animates.**

---

## 1. Server / Client boundary

```
SERVER (no JS shipped, holds Supabase keys)
└─ app/layout.tsx            root shell, dark theme, fonts
   └─ app/page.tsx           ★ fetches courses from Supabase (await)
      ├─ <Sidebar />         CLIENT — nav state + layoutId highlight
      └─ <BentoGrid>         CLIENT — stagger container
            (receives courses[] as props from server)
         ├─ <HeroTile />         CLIENT — hover spring
         ├─ <CourseCard /> ×N    CLIENT — hover + progress animation
         └─ <ActivityTile />     CLIENT — hover spring
```

**Rule applied:** the Server Component (`page.tsx`) does the data fetch and passes a plain `Course[]` array as props into client components. Client components never import the server client — they only receive serialized data. Supabase keys stay server-side.

**Why each client piece is client:** Framer Motion hooks (`whileHover`, `layoutId`, animated `scaleX`) and local UI state (sidebar collapse, active nav item) require `'use client'`. Everything else stays on the server.

---

## 2. File tree & responsibilities

```
src/
  app/
    layout.tsx          SERVER  root html, dark bg, font, <Sidebar/> + <main>
    page.tsx            SERVER  fetch courses -> render <BentoGrid courses=.../>
    loading.tsx         SERVER  skeleton grid (pulsing) shown via Suspense
    error.tsx           CLIENT  graceful DB-failure fallback ('use client' required)
    globals.css                 Tailwind + theme tokens

  components/
    Sidebar.tsx         CLIENT  collapsible nav, layoutId active highlight
    BentoGrid.tsx       CLIENT  motion stagger parent; lays out the bento grid
    HeroTile.tsx        CLIENT  greeting + streak (mock values)
    CourseCard.tsx      CLIENT  icon + title + ProgressBar + gradient mesh bg + hover
    ActivityTile.tsx    CLIENT  hand-built CSS/SVG contribution grid (mock)
    ProgressBar.tsx     CLIENT  scaleX 0 -> progress animation
    DynamicIcon.tsx     CLIENT  maps icon_name string -> Lucide component
    Skeleton.tsx        (n/a)   pulsing placeholder block, used by loading.tsx

  lib/
    supabase/server.ts  SERVER  createServerClient from @supabase/ssr
    courses.ts          SERVER  getCourses(): Promise<Course[]> (query + error throw)
    types.ts                    Course interface
    motion.ts                   shared motion tokens (spring, stagger, variants)
```

---

## 3. Data flow

```
Supabase (courses table)
   │  select *  (server-only, anon key)
   ▼
lib/courses.ts  getCourses()  ── throws on error ──► error.tsx
   │  Course[]
   ▼
app/page.tsx  (Server Component, await)
   │  props
   ▼
BentoGrid (client)  ── maps ──►  CourseCard × N (client)
```

- **Loading:** `page.tsx` data fetch is wrapped so `loading.tsx` shows the pulsing skeleton grid first.
- **Error:** `getCourses()` throws on a failed query; `error.tsx` catches and renders a friendly fallback.

---

## 4. Types (single source of truth)

```ts
// lib/types.ts
export interface Course {
  id: string;
  title: string;
  progress: number;   // 0-100
  icon_name: string;  // Lucide icon key
  created_at: string;
}
```

---

## 5. Shared motion tokens (consistency + reuse)

```ts
// lib/motion.ts
export const spring = { type: "spring", stiffness: 300, damping: 20 };

export const tileContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const tileItem = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: spring },
};
```
Used by `BentoGrid` (container) and every tile (item) so entrance + hover feel identical everywhere. Transform/opacity only → zero layout shift.

---

## 6. DynamicIcon strategy

Map only the icons we seed (not the whole Lucide set) to keep the client bundle small:
```ts
// DynamicIcon.tsx
const icons = { Atom, Braces, Database, Palette /* ... */ } as const;
// fallback to a default icon if icon_name is unknown
```

---

## 7. Responsive plan (Tailwind breakpoints)

| Breakpoint | Sidebar | Bento grid |
|---|---|---|
| Desktop `lg` (>1024) | full, expanded | multi-column bento (e.g. 4 cols) |
| Tablet `md` (768-1024) | icons only | 2 columns |
| Mobile (<768) | bottom nav / hamburger | single column stack |

Grid uses `grid-cols-*` responsive utilities; Hero spans more columns than course cards.

---

## 8. Build order (maps to roadmap Phase 3)
layout → Sidebar → data fetch → BentoGrid → HeroTile → CourseCard → ActivityTile → animations → loading → error → responsive.
