-- Run via Supabase CLI or paste into SQL Editor (Dashboard → SQL).

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text,
  tier text,
  interest text
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null
);

create index if not exists waitlist_signups_created_at_idx on public.waitlist_signups (created_at desc);
create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

alter table public.waitlist_signups enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "anon insert waitlist_signups" on public.waitlist_signups;
create policy "anon insert waitlist_signups"
  on public.waitlist_signups for insert
  to anon
  with check (true);

drop policy if exists "anon insert contact_messages" on public.contact_messages;
create policy "anon insert contact_messages"
  on public.contact_messages for insert
  to anon
  with check (true);
