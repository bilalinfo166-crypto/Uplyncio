-- Uplyncio login country tracking (buyer + publisher). Run once in Supabase SQL Editor.
-- Stores country only (code + name), role and time. IP address is NOT stored.
create table if not exists public.login_country_events (
  id bigint generated always as identity primary key,
  user_id uuid,
  email text not null,
  role text not null check (role in ('buyer','publisher')),
  country_code text not null,
  country_name text not null,
  created_at timestamptz not null default now()
);
create index if not exists login_country_events_email_idx on public.login_country_events (lower(email), created_at desc);
create index if not exists login_country_events_country_idx on public.login_country_events (country_code, role, created_at desc);
alter table public.login_country_events enable row level security;
revoke all on public.login_country_events from anon, authenticated;

alter table public.account_activity add column if not exists user_id uuid;
alter table public.account_activity add column if not exists role text;
alter table public.account_activity add column if not exists login_country_code text;
alter table public.account_activity add column if not exists login_country_name text;
alter table public.account_activity add column if not exists login_country_at timestamptz;

create or replace function public.record_login_country(p_country_code text, p_country_name text, p_role text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(coalesce(auth.jwt()->>'email',''));
  v_uid uuid := nullif(auth.jwt()->>'sub','')::uuid;
  v_role text := case when p_role='publisher' then 'publisher' else 'buyer' end;
  v_code text := upper(left(trim(coalesce(p_country_code,'')),2));
  v_name text := left(trim(coalesce(p_country_name,'')),80);
begin
  if v_email='' or v_code !~ '^[A-Z]{2}$' or v_name='' then return jsonb_build_object('ok',false); end if;
  insert into public.login_country_events(user_id,email,role,country_code,country_name)
  values (v_uid,v_email,v_role,v_code,v_name);
  insert into public.account_activity(email,user_id,role,last_login_at,status,login_country_code,login_country_name,login_country_at,updated_at)
  values (v_email,v_uid,v_role,now(),'active',v_code,v_name,now(),now())
  on conflict (email) do update set user_id=excluded.user_id, role=excluded.role,
    last_login_at=now(), login_country_code=excluded.login_country_code,
    login_country_name=excluded.login_country_name, login_country_at=now(), updated_at=now();
  return jsonb_build_object('ok',true,'country_code',v_code,'country_name',v_name,'role',v_role);
end $$;
revoke all on function public.record_login_country(text,text,text) from public, anon;
grant execute on function public.record_login_country(text,text,text) to authenticated;
