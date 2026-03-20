-- Appointments
create table appointments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  specialty text not null,
  preferred_date date not null,
  preferred_time text not null,
  message text default '',
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz not null default now()
);

-- Blog posts
create table posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS
alter table appointments enable row level security;
alter table posts enable row level security;

-- Anyone can create appointments
create policy "Anyone can create appointments" on appointments for insert with check (true);
create policy "Authenticated can view appointments" on appointments for select using (auth.role() = 'authenticated');
create policy "Authenticated can update appointments" on appointments for update using (auth.role() = 'authenticated');

-- Published posts are public, all posts visible to authenticated
create policy "Published posts are public" on posts for select using (published = true);
create policy "Authenticated can manage posts" on posts for all using (auth.role() = 'authenticated');
