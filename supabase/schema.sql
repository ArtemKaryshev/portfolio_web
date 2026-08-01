-- =========================================================
-- Схема БД для портфолио Артема Карышева
-- Выполнить в Supabase SQL Editor (или через supabase db push)
-- =========================================================

create extension if not exists "pgcrypto";

-- ---------- Категории ----------
create table if not exists categories (
  id text primary key,
  name text not null,
  "order" int not null default 0
);

-- ---------- Достижения ----------
create table if not exists achievements (
  id text primary key default ('ach-' || substr(gen_random_uuid()::text, 1, 8)),
  title text not null,
  description text not null default '',
  organization text not null default '',
  category text not null references categories(id) on update cascade,
  subcategory text default '',
  date date,
  location text,
  importance_level smallint not null default 3 check (importance_level between 1 and 5),
  link text,
  image_url text,
  pdf_url text,
  tags text[] not null default '{}',
  skills text[] not null default '{}',
  related_project text,
  show_on_home boolean not null default false,
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists achievements_category_idx on achievements(category);
create index if not exists achievements_date_idx on achievements(date desc);

-- ---------- Проекты ----------
create table if not exists projects (
  slug text primary key,
  title text not null,
  tagline text,
  description text,
  stack text[] not null default '{}',
  architecture text,
  github_url text,
  docs_url text,
  cover_image text,
  featured boolean not null default false,
  "order" int not null default 0
);

create table if not exists project_achievements (
  project_slug text references projects(slug) on delete cascade,
  achievement_id text references achievements(id) on delete cascade,
  primary key (project_slug, achievement_id)
);

-- ---------- Практические платформы (HTB, PortSwigger и т.п.) ----------
create table if not exists platforms (
  id text primary key,
  name text not null,
  username text,
  url text not null,
  stats jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------- Обновление updated_at ----------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists achievements_set_updated_at on achievements;
create trigger achievements_set_updated_at
  before update on achievements
  for each row execute function set_updated_at();

-- =========================================================
-- Row Level Security
-- Публичное чтение — всем. Запись — только администратору
-- (единственный e-mail, задаётся ниже вместо 'admin@example.com').
-- =========================================================

alter table categories enable row level security;
alter table achievements enable row level security;
alter table projects enable row level security;
alter table project_achievements enable row level security;
alter table platforms enable row level security;

-- Чтение — всем, включая анонимных пользователей
create policy "public read categories" on categories for select using (true);
create policy "public read achievements" on achievements for select using (
  archived = false or auth.jwt() ->> 'email' = 'admin@example.com'
);
create policy "public read projects" on projects for select using (true);
create policy "public read project_achievements" on project_achievements for select using (true);
create policy "public read platforms" on platforms for select using (true);

-- Запись — только авторизованный администратор
-- ЗАМЕНИТЕ 'admin@example.com' на свой e-mail во всех политиках ниже.
create policy "admin write categories" on categories for all
  using (auth.jwt() ->> 'email' = 'admin@example.com')
  with check (auth.jwt() ->> 'email' = 'admin@example.com');

create policy "admin write achievements" on achievements for all
  using (auth.jwt() ->> 'email' = 'admin@example.com')
  with check (auth.jwt() ->> 'email' = 'admin@example.com');

create policy "admin write projects" on projects for all
  using (auth.jwt() ->> 'email' = 'admin@example.com')
  with check (auth.jwt() ->> 'email' = 'admin@example.com');

create policy "admin write project_achievements" on project_achievements for all
  using (auth.jwt() ->> 'email' = 'admin@example.com')
  with check (auth.jwt() ->> 'email' = 'admin@example.com');

create policy "admin write platforms" on platforms for all
  using (auth.jwt() ->> 'email' = 'admin@example.com')
  with check (auth.jwt() ->> 'email' = 'admin@example.com');

-- =========================================================
-- Storage: бакет для документов достижений (PDF/изображения)
-- =========================================================
insert into storage.buckets (id, name, public)
values ('achievement-media', 'achievement-media', true)
on conflict (id) do nothing;

create policy "public read achievement-media"
  on storage.objects for select
  using (bucket_id = 'achievement-media');

create policy "admin write achievement-media"
  on storage.objects for all
  using (bucket_id = 'achievement-media' and auth.jwt() ->> 'email' = 'admin@example.com')
  with check (bucket_id = 'achievement-media' and auth.jwt() ->> 'email' = 'admin@example.com');
