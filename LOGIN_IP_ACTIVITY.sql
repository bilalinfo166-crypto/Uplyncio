-- Uplyncio login IP + country + device history (buyer + publisher).
-- Run once in Supabase SQL Editor. Safe to re-run.
-- Each user can read ONLY their own login history (my_login_history RPC).
-- Admin Logins & Countries page keeps working (existing admin policy untouched).

create table if not exists public.login_country_events (
  id bigint generated always as identity primary key,
  user_id uuid,
  email text not null,
  role text not null check (role in ('buyer','publisher')),
  country_code text not null,
  country_name text not null,
  created_at timestamptz not null default now()
);
alter table public.login_country_events add column if not exists ip_address text;
alter table public.login_country_events add column if not exists device text;
create index if not exists login_country_events_email_idx
  on public.login_country_events (lower(email), created_at desc);
alter table public.login_country_events enable row level security;

-- Record a login: IP + country + device + time. Identity comes from the JWT,
-- so a user can only ever record their own login.
create or replace function public.record_login_country(
  p_country_code text, p_country_name text, p_role text,
  p_ip text default null, p_device text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(coalesce(auth.jwt()->>'email',''));
  v_uid uuid := nullif(auth.jwt()->>'sub','')::uuid;
  v_role text := case when p_role='publisher' then 'publisher' else 'buyer' end;
  v_code text := upper(left(trim(coalesce(p_country_code,'')),2));
  v_name text := left(trim(coalesce(p_country_name,'')),80);
  v_ip text := left(trim(coalesce(p_ip,'')),45);
  v_device text := left(trim(coalesce(p_device,'')),80);
begin
  if v_email='' or v_code !~ '^[A-Z]{2}$' or v_name='' then
    return jsonb_build_object('ok',false);
  end if;
  -- Skip duplicates from refresh/re-login within 10 minutes (same IP + country).
  if exists (select 1 from public.login_country_events
             where lower(email)=v_email and country_code=v_code
               and coalesce(ip_address,'')=v_ip
               and created_at > now() - interval '10 minutes') then
    return jsonb_build_object('ok',true,'duplicate',true);
  end if;
  insert into public.login_country_events(user_id,email,role,country_code,country_name,ip_address,device)
  values (v_uid,v_email,v_role,v_code,v_name,nullif(v_ip,''),nullif(v_device,''));
  return jsonb_build_object('ok',true,'country_code',v_code,'country_name',v_name,'role',v_role);
end $$;
revoke all on function public.record_login_country(text,text,text,text,text) from public, anon;
grant execute on function public.record_login_country(text,text,text,text,text) to authenticated;

-- Own login history only: email is taken from the JWT, never from the client.
create or replace function public.my_login_history(p_limit int default 10)
returns table(country_code text, country_name text, ip_address text,
              device text, role text, created_at timestamptz)
language sql security definer set search_path = public as $$
  select e.country_code, e.country_name, e.ip_address, e.device, e.role, e.created_at
  from public.login_country_events e
  where lower(e.email) = lower(coalesce(auth.jwt()->>'email',''))
    and coalesce(auth.jwt()->>'email','') <> ''
  order by e.created_at desc
  limit least(greatest(coalesce(p_limit,10),1),50);
$$;
revoke all on function public.my_login_history(int) from public, anon;
grant execute on function public.my_login_history(int) to authenticated;

-- Verify: columns present
select column_name from information_schema.columns
where table_schema='public' and table_name='login_country_events'
order by ordinal_position;
