create extension if not exists pgcrypto;
create schema if not exists private;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text not null,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.user_credits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  credits integer not null default 0 check (credits >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.readings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  question text not null,
  spread_type text not null check (spread_type in ('single', 'three_cards', 'path_block')),
  cards jsonb not null,
  ai_response text not null,
  user_note text,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  amount numeric(10, 2) not null check (amount >= 0),
  credits_purchased integer not null check (credits_purchased > 0),
  status text not null default 'completed' check (status in ('pending', 'completed', 'failed', 'refunded')),
  created_at timestamptz not null default now()
);

create index if not exists user_credits_user_id_idx on public.user_credits(user_id);
create index if not exists readings_user_created_idx on public.readings(user_id, created_at desc);
create index if not exists payments_user_created_idx on public.payments(user_id, created_at desc);

alter table public.users enable row level security;
alter table public.user_credits enable row level security;
alter table public.readings enable row level security;
alter table public.payments enable row level security;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_user_credits_updated_at on public.user_credits;
create trigger set_user_credits_updated_at
before update on public.user_credits
for each row execute function public.touch_updated_at();

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users
    where id = auth.uid()
      and is_admin = true
  );
$$;

create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  should_be_admin boolean;
begin
  select not exists (select 1 from public.users) into should_be_admin;

  insert into public.users (id, name, email, is_admin)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    should_be_admin
  )
  on conflict (id) do update
  set
    name = excluded.name,
    email = excluded.email;

  insert into public.user_credits (user_id, credits)
  values (new.id, case when should_be_admin then 10 else 1 end)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_auth_user();

create or replace function public.create_reading_with_credit(
  p_user_id uuid,
  p_question text,
  p_spread_type text,
  p_cards jsonb,
  p_ai_response text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_reading_id uuid;
begin
  update public.user_credits
  set credits = credits - 1
  where user_id = p_user_id
    and credits > 0;

  if not found then
    raise exception 'Creditos insuficientes para gerar uma tiragem.';
  end if;

  insert into public.readings (user_id, question, spread_type, cards, ai_response)
  values (p_user_id, p_question, p_spread_type, p_cards, p_ai_response)
  returning id into new_reading_id;

  return new_reading_id;
end;
$$;

create or replace function public.simulate_credit_purchase(
  p_user_id uuid,
  p_amount numeric,
  p_credits integer
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.payments (user_id, amount, credits_purchased, status)
  values (p_user_id, p_amount, p_credits, 'completed');

  insert into public.user_credits (user_id, credits)
  values (p_user_id, p_credits)
  on conflict (user_id)
  do update set credits = public.user_credits.credits + excluded.credits;
end;
$$;

create or replace function public.admin_add_credits(
  p_user_id uuid,
  p_credits integer
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_credits (user_id, credits)
  values (p_user_id, p_credits)
  on conflict (user_id)
  do update set credits = public.user_credits.credits + excluded.credits;
end;
$$;

drop policy if exists "Users can read own profile and admins read all" on public.users;
create policy "Users can read own profile and admins read all"
on public.users
for select
to authenticated
using ((select auth.uid()) = id or (select private.is_admin()));

drop policy if exists "Users can update own profile name" on public.users;
create policy "Users can update own profile name"
on public.users
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

drop policy if exists "Users can read own credits and admins read all" on public.user_credits;
create policy "Users can read own credits and admins read all"
on public.user_credits
for select
to authenticated
using ((select auth.uid()) = user_id or (select private.is_admin()));

drop policy if exists "Users can read own readings and admins read all" on public.readings;
create policy "Users can read own readings and admins read all"
on public.readings
for select
to authenticated
using ((select auth.uid()) = user_id or (select private.is_admin()));

drop policy if exists "Users can update own reading notes" on public.readings;
create policy "Users can update own reading notes"
on public.readings
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can read own payments and admins read all" on public.payments;
create policy "Users can read own payments and admins read all"
on public.payments
for select
to authenticated
using ((select auth.uid()) = user_id or (select private.is_admin()));

grant usage on schema public to anon, authenticated;
grant usage on schema private to authenticated, service_role;
grant select on public.users, public.user_credits, public.readings, public.payments to authenticated;
grant update (name) on public.users to authenticated;
grant update (user_note) on public.readings to authenticated;
revoke execute on function public.create_reading_with_credit(uuid, text, text, jsonb, text) from public, anon, authenticated;
revoke execute on function public.simulate_credit_purchase(uuid, numeric, integer) from public, anon, authenticated;
revoke execute on function public.admin_add_credits(uuid, integer) from public, anon, authenticated;
grant execute on function public.create_reading_with_credit(uuid, text, text, jsonb, text) to service_role;
grant execute on function public.simulate_credit_purchase(uuid, numeric, integer) to service_role;
grant execute on function public.admin_add_credits(uuid, integer) to service_role;
grant execute on function private.is_admin() to authenticated, service_role;
