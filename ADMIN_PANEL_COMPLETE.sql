-- Uplyncio Admin Panel Complete fix (17 Dec 2026)
-- Run ONCE in Supabase SQL Editor. Safe to re-run.
-- Admins (same list as admin.html):
--   info@uplyncio.com, links.uplyncio@gmail.com, ahmad.bradvertisers@gmail.com
-- Gives ONLY those admin logins full read/manage access to every panel
-- table. Normal buyers/publishers keep their existing policies.

create or replace function public.is_uplyncio_admin()
returns boolean language sql stable as $$
  select lower(coalesce(auth.jwt()->>'email','')) in
    ('info@uplyncio.com','links.uplyncio@gmail.com','ahmad.bradvertisers@gmail.com')
$$;

-- Login country history table (if LOGIN_COUNTRY_TRACKING.sql not run yet)
create table if not exists public.login_country_events (
  id bigint generated always as identity primary key,
  user_id uuid,
  email text not null,
  role text not null check (role in ('buyer','publisher')),
  country_code text not null,
  country_name text not null,
  created_at timestamptz not null default now()
);
create index if not exists login_country_events_email_idx
  on public.login_country_events (lower(email), created_at desc);

-- Ownership claims table (admin Claims section)
create table if not exists public.ownership_claims (
  id bigint generated always as identity primary key,
  domain text not null,
  claimant_email text,
  proof_method text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Payout account columns on users (admin publisher record)
alter table public.users add column if not exists paypal_email text;
alter table public.users add column if not exists binance_id text;

do $$
declare t text;
begin
  foreach t in array array[
    'users','orders','publisher_sites','withdrawals','email_queue',
    'notifications','ownership_claims','link_removal_cases',
    'login_country_events','account_activity','reviews','messages',
    'transactions','wallet_transactions','payments'
  ] loop
    if exists (select 1 from information_schema.tables
               where table_schema='public' and table_name=t) then
      execute format('alter table public.%I enable row level security', t);
      execute format('grant select, insert, update, delete on public.%I to authenticated', t);
      execute format('drop policy if exists uplyncio_admin_all on public.%I', t);
      execute format(
        'create policy uplyncio_admin_all on public.%I
           for all to authenticated
           using (public.is_uplyncio_admin())
           with check (public.is_uplyncio_admin())', t);
    end if;
  end loop;
end $$;

-- Verify: should list every table the admin panel reads
select table_name from information_schema.tables
where table_schema='public'
  and table_name in ('users','orders','publisher_sites','withdrawals',
    'email_queue','notifications','ownership_claims','link_removal_cases',
    'login_country_events','account_activity')
order by table_name;
