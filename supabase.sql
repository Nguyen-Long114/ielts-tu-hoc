create table public.progress (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
revoke all on public.progress from anon;
grant select, insert, update on public.progress to authenticated;
create policy "own row: read" on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "own row: add" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own row: change" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
