-- Run this once in Supabase SQL Editor before using the website form.

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text,
  service text not null,
  budget text,
  message text not null,
  source text not null default 'lappymedia.com'
);

alter table public.enquiries enable row level security;

create policy "Anyone can submit a project enquiry"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- No public SELECT policy is created: enquiries remain private.
