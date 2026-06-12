-- Step 7: create the courses table
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null,
  created_at timestamptz not null default now()
);

-- Allow public read access (no auth in this app; anon key reads only)
alter table public.courses enable row level security;

create policy "Public read access"
  on public.courses
  for select
  using (true);

-- Step 8: seed 4 mock rows (icon_name = Lucide React component names)
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Atom'),
  ('TypeScript Deep Dive',    40, 'Braces'),
  ('Motion & Interaction',    60, 'Sparkles'),
  ('Postgres Fundamentals',   25, 'Database');
