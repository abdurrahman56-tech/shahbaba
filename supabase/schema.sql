-- Shah Baba Pana Flex & Printers
-- Run this in the Supabase SQL editor.

create extension if not exists pgcrypto;

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null default 'more',
  image_url text not null,
  created_at timestamptz not null default now()
);

alter table public.services enable row level security;

drop policy if exists "Public can read services" on public.services;
create policy "Public can read services"
on public.services
for select
to anon, authenticated
using (true);

insert into storage.buckets (id, name, public)
values ('service-images', 'service-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read service images" on storage.objects;
create policy "Public can read service images"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'service-images');
