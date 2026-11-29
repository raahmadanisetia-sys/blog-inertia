create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 150),
  content text not null check (char_length(content) between 1 and 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.posts enable row level security;

grant select on table public.posts to anon, authenticated;
grant insert, update, delete on table public.posts to authenticated;

create policy "Anyone can read posts"
on public.posts
for select
to anon, authenticated
using (true);

create policy "Users can create their own posts"
on public.posts
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own posts"
on public.posts
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own posts"
on public.posts
for delete
to authenticated
using ((select auth.uid()) = user_id);
