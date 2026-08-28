-- Run this in the Supabase SQL editor (or via `supabase db push`)
-- to set up the schema for the portfolio project.

-- ── Projects ────────────────────────────────────────────────
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,              -- must match the MDX filename under pages/projects/
  title text not null,
  short_description text,
  thumbnail_url text,
  tech_stack text[] default '{}',         -- e.g. {'React','ASP.NET Core','Kafka'}
  role text,                              -- e.g. 'Frontend Developer'
  github_url text,
  demo_url text,
  featured boolean default false,
  display_order int default 0,
  created_at timestamptz default now()
);

-- ── Project views ───────────────────────────────────────────
create table if not exists project_views (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  viewed_at timestamptz default now()
);

-- ── Contact messages ────────────────────────────────────────
create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now(),
  is_read boolean default false
);

-- ── Row Level Security ──────────────────────────────────────
alter table projects enable row level security;
alter table contact_messages enable row level security;
alter table project_views enable row level security;

-- Public can read the project list (it's a public portfolio).
create policy "Public can view projects"
  on projects for select
  using (true);

-- Anyone can submit a contact message, but nobody can read them back
-- from the client — read via the Supabase dashboard or an authed admin page.
create policy "Anyone can send a message"
  on contact_messages for insert
  with check (true);

-- Anyone can log a view, nobody can read view rows from the client.
create policy "Anyone can log a view"
  on project_views for insert
  with check (true);

-- ── Seed data (optional — edit to match your real projects) ──
insert into projects (slug, title, short_description, tech_stack, role, github_url, featured, display_order)
values
  ('grabfood', 'GrabFood Delivery App', 'Full-stack food-delivery platform with real-time order/delivery event streaming.', array['React','ASP.NET Core','Kafka','MS SQL Server'], 'Full-stack Developer', 'https://github.com/', true, 1),
  ('discord-music-bot', 'Discord Music Bot', 'A Discord bot that plays music in voice channels.', array['Node.js','discord.js'], 'Developer', 'https://github.com/', false, 2)
on conflict (slug) do nothing;
