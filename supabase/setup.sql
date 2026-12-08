create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.pdi_owner (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references auth.users (id) on delete cascade
);

alter table private.pdi_owner enable row level security;
revoke all on table private.pdi_owner from public, anon, authenticated;

create or replace function public.is_pdi_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from private.pdi_owner
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_pdi_owner() from public, anon;
grant execute on function public.is_pdi_owner() to authenticated;

create table if not exists public.pdi_settings (
  user_id uuid primary key references auth.users (id) on delete cascade,
  objective text not null default '',
  contract_end_date date,
  goals jsonb,
  improvements jsonb not null default '[]'::jsonb,
  demands jsonb not null default '[]'::jsonb,
  on_calls jsonb not null default '[]'::jsonb,
  daily_notes jsonb not null default '[]'::jsonb,
  closeout_checks jsonb not null default '[]'::jsonb,
  calendar_events jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.pdi_settings
  add column if not exists goals jsonb;

alter table public.pdi_settings
  add column if not exists improvements jsonb not null default '[]'::jsonb;

alter table public.pdi_settings
  add column if not exists demands jsonb not null default '[]'::jsonb;

alter table public.pdi_settings
  add column if not exists on_calls jsonb not null default '[]'::jsonb;

alter table public.pdi_settings
  add column if not exists daily_notes jsonb not null default '[]'::jsonb;

alter table public.pdi_settings
  add column if not exists closeout_checks jsonb not null default '[]'::jsonb;

alter table public.pdi_settings
  add column if not exists calendar_events jsonb not null default '[]'::jsonb;

alter table public.pdi_settings enable row level security;
revoke all on table public.pdi_settings from anon, authenticated;
grant select, insert, update on table public.pdi_settings to authenticated;

drop policy if exists pdi_settings_owner_access on public.pdi_settings;
create policy pdi_settings_owner_access
on public.pdi_settings
for all
to authenticated
using (
  (select public.is_pdi_owner())
  and user_id = (select auth.uid())
)
with check (
  (select public.is_pdi_owner())
  and user_id = (select auth.uid())
);

create table if not exists public.pdi_memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  object_path text not null unique,
  created_at timestamptz not null default now()
);

alter table public.pdi_memories enable row level security;
revoke all on table public.pdi_memories from anon, authenticated;
grant select, insert on table public.pdi_memories to authenticated;

drop policy if exists pdi_memories_owner_select on public.pdi_memories;
create policy pdi_memories_owner_select
on public.pdi_memories
for select
to authenticated
using (
  (select public.is_pdi_owner())
  and user_id = (select auth.uid())
);

drop policy if exists pdi_memories_owner_insert on public.pdi_memories;
create policy pdi_memories_owner_insert
on public.pdi_memories
for insert
to authenticated
with check (
  (select public.is_pdi_owner())
  and user_id = (select auth.uid())
);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'pdi-memories',
  'pdi-memories',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists pdi_memories_storage_select on storage.objects;
create policy pdi_memories_storage_select
on storage.objects
for select
to authenticated
using (
  bucket_id = 'pdi-memories'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and (select public.is_pdi_owner())
);

drop policy if exists pdi_memories_storage_insert on storage.objects;
create policy pdi_memories_storage_insert
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'pdi-memories'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and (select public.is_pdi_owner())
);
