-- Mistake tracker: database setup for Supabase.
-- Paste this whole file into Supabase → SQL Editor → New query, and click Run.
--
-- One row per person. Row level security makes sure each signed-in person
-- can only read and change their own row.

create table if not exists public.tracker_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  config     jsonb,                              -- settings (null = use config.js)
  custom     jsonb not null default '[]'::jsonb, -- questions added, edited or deleted
  fixed      jsonb not null default '[]'::jsonb, -- ids of questions fixed in quiz mode
  updated_at timestamptz not null default now()
);

alter table public.tracker_data enable row level security;

drop policy if exists "read own row"   on public.tracker_data;
drop policy if exists "insert own row" on public.tracker_data;
drop policy if exists "update own row" on public.tracker_data;
drop policy if exists "delete own row" on public.tracker_data;

create policy "read own row"   on public.tracker_data for select using (auth.uid() = user_id);
create policy "insert own row" on public.tracker_data for insert with check (auth.uid() = user_id);
create policy "update own row" on public.tracker_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own row" on public.tracker_data for delete using (auth.uid() = user_id);

-- Let signed-in people use the table (newer Supabase projects don't always grant this automatically).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.tracker_data to authenticated;

-- Let each signed-in person delete their own account from the tracker's "Delete my account" button.
-- Deleting the login also deletes their tracker_data row (on delete cascade above).
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
